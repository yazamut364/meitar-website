// Vercel serverless function: takes a lead from the site's forms and passes it to the CRM's lead intake
// (/api/v1/leads). Set two environment variables in the Vercel project:
//   CRM_LEADS_URL  the CRM intake address, e.g. https://<crm-domain>/api/v1/leads
//   CRM_API_KEY    an intake key (mk_...) created on the CRM's /intake screen
// The key stays on the server; the browser never sees it.
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }
  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body || {};
  if (body.website) return res.status(200).json({ ok: true }); // honeypot: a bot filled the hidden field

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  if (!name || (phone || '').replace(/\D/g, '').length < 9) {
    return res.status(400).json({ ok: false, error: 'Name and phone are required' });
  }

  const url = process.env.CRM_LEADS_URL;
  const key = process.env.CRM_API_KEY;
  if (!url || !key) {
    console.error('[lead] CRM_LEADS_URL or CRM_API_KEY is not set; the lead was not saved', { name, phone });
    return res.status(503).json({ ok: false, error: 'Lead intake is not configured' });
  }

  const lead = {
    name,
    phone,
    email: clean(body.email, 200),
    message: clean(body.message, 2000),
    source: clean(body.source, 120) || 'אתר',
    project: clean(body.project, 120) || undefined,
    page: clean(body.page, 300),
    consent: body.consent === 'yes' ? 'yes' : undefined,
    utm_source: clean(body.utm_source, 120),
    utm_medium: clean(body.utm_medium, 120),
    utm_campaign: clean(body.utm_campaign, 200),
    utm_content: clean(body.utm_content, 200),
    utm_term: clean(body.utm_term, 200),
  };

  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify(lead),
    });
    if (!r.ok) {
      console.error('[lead] CRM answered', r.status, await r.text().catch(() => ''));
      return res.status(502).json({ ok: false, error: 'CRM did not accept the lead' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[lead] could not reach the CRM', err);
    return res.status(502).json({ ok: false, error: 'CRM unreachable' });
  }
};

function clean(v, max) {
  if (typeof v !== 'string') return undefined;
  const s = v.trim().slice(0, max);
  return s || undefined;
}

function safeJson(s) {
  try { return JSON.parse(s); } catch { return {}; }
}
