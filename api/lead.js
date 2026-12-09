// /api/lead — receives the site's lead forms and forwards them to the Meitar CRM (meitarplatform, /api/v1/leads).
// The CRM key stays here on the server: the browser never sees it.
// Vercel environment variables:
//   CRM_LEADS_URL  the CRM's intake address, e.g. https://crm.meitargroup.co.il/api/v1/leads
//   CRM_API_KEY    a key made on the CRM's "קליטת לידים" screen (mk_...), with the source "אתר מיתר"

const FIELDS = [
  'name', 'phone', 'email', 'project', 'source', 'campaign', 'page', 'consent', 'form',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'fbclid', 'gclid', 'referrer', 'answers',
];

function clean(value, max) {
  if (value === undefined || value === null) return '';
  return String(value).replace(/\s+/g, ' ').trim().slice(0, max || 300);
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch (e) { return Object.fromEntries(new URLSearchParams(req.body)); }
  }
  return {};
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'POST only' });
  }

  const body = await readBody(req);

  // honeypot: people don't see this field, bots fill it in. Answer "ok" so the bot moves on.
  if (clean(body.website)) return res.status(200).json({ ok: true });

  const lead = {};
  for (const f of FIELDS) {
    const v = clean(body[f], f === 'page' || f === 'referrer' || f === 'answers' ? 1000 : 300);
    if (v) lead[f] = v;
  }

  if (!lead.phone || lead.phone.replace(/\D/g, '').length < 9) {
    return res.status(400).json({ ok: false, error: 'נא להזין מספר טלפון תקין' });
  }
  if (!lead.source) lead.source = 'אתר מיתר';
  if (!lead.campaign && lead.utm_campaign) lead.campaign = lead.utm_campaign;
  lead.consent = lead.consent === 'on' || lead.consent === 'true' || lead.consent === '1' ? 'true' : 'false';

  const url = process.env.CRM_LEADS_URL;
  const key = process.env.CRM_API_KEY;
  if (!url || !key) {
    console.error('[lead] CRM_LEADS_URL or CRM_API_KEY is not set; the lead was not sent', { phone: lead.phone.slice(-3) });
    return res.status(503).json({ ok: false, error: 'not_configured' });
  }

  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
      body: JSON.stringify(lead),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || data.ok === false) {
      console.error('[lead] the CRM refused the lead', r.status, data.error);
      return res.status(502).json({ ok: false, error: 'crm_refused' });
    }
    if (data.warnings) console.warn('[lead] CRM warnings', data.warnings);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[lead] could not reach the CRM', err);
    return res.status(502).json({ ok: false, error: 'crm_unreachable' });
  }
};
