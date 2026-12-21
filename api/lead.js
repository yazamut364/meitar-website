// Vercel serverless function: takes a lead from the site's forms and passes it to the CRM's lead intake
// (/api/v1/leads). Set two environment variables in the Vercel project:
//   CRM_LEADS_URL  the CRM intake address, e.g. https://<crm-domain>/api/v1/leads
//   CRM_API_KEY    an intake key (mk_...) created on the CRM's /intake screen
// The key stays on the server; the browser never sees it.
//
// Every lead is also emailed to Dror (LEAD_EMAIL_TO, default dror@meitargroup.co.il):
//   - through Resend, if RESEND_API_KEY and LEAD_EMAIL_FROM (a sender on a verified domain) are set;
//   - otherwise through FormSubmit (formsubmit.co), which needs no key: the first lead triggers
//     a one-time activation email to the recipient, who must click "Activate".
// The form succeeds if the lead reached the CRM or the email.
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

  const [crm, mail] = await Promise.all([sendToCrm(lead), sendEmail(lead)]);
  if (crm || mail) return res.status(200).json({ ok: true, crm, mail });
  return res.status(502).json({ ok: false, error: 'The lead could not be delivered' });
};

async function sendToCrm(lead) {
  const url = process.env.CRM_LEADS_URL;
  const key = process.env.CRM_API_KEY;
  if (!url || !key) {
    console.error('[lead] CRM_LEADS_URL or CRM_API_KEY is not set; the lead was not sent to the CRM');
    return false;
  }
  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify(lead),
    });
    if (!r.ok) console.error('[lead] CRM answered', r.status, await r.text().catch(() => ''));
    return r.ok;
  } catch (err) {
    console.error('[lead] could not reach the CRM', err);
    return false;
  }
}

const LABELS = {
  name: 'שם', phone: 'טלפון', email: 'דוא״ל', project: 'נושא / פרויקט', message: 'הודעה', source: 'מקור',
  page: 'עמוד', consent: 'אישור דיוור', utm_source: 'utm_source', utm_medium: 'utm_medium',
  utm_campaign: 'utm_campaign', utm_content: 'utm_content', utm_term: 'utm_term',
};

async function sendEmail(lead) {
  const to = process.env.LEAD_EMAIL_TO || 'dror@meitargroup.co.il';
  const subject = `ליד חדש מהאתר: ${lead.name}${lead.project ? ' — ' + lead.project : ''}`;
  const rows = Object.keys(LABELS).filter((k) => lead[k]).map((k) => [LABELS[k], lead[k]]);
  try {
    let r;
    if (process.env.RESEND_API_KEY && process.env.LEAD_EMAIL_FROM) {
      const html = `<div dir="rtl" style="font-family:Arial,sans-serif"><h2>${esc(subject)}</h2><table cellpadding="6" style="border-collapse:collapse">${rows
        .map(([k, v]) => `<tr><td style="border:1px solid #ddd;font-weight:bold">${esc(k)}</td><td style="border:1px solid #ddd;white-space:pre-wrap">${esc(v)}</td></tr>`)
        .join('')}</table></div>`;
      r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.RESEND_API_KEY}` },
        body: JSON.stringify({ from: process.env.LEAD_EMAIL_FROM, to: [to], subject, html, reply_to: lead.email || undefined }),
      });
    } else {
      const data = { _subject: subject, _template: 'table', _captcha: 'false' };
      for (const [k, v] of rows) data[k] = v;
      if (lead.email) data._replyto = lead.email;
      r = await fetch(`https://formsubmit.co/ajax/${to}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', Referer: 'https://www.meitargroup.co.il/', Origin: 'https://www.meitargroup.co.il' },
        body: JSON.stringify(data),
      });
    }
    const text = await r.text().catch(() => '');
    // FormSubmit answers 200 with success:"false" while activation is pending
    const ok = r.ok && !/"success"\s*:\s*"?false/.test(text);
    if (!ok) console.error('[lead] email not sent', r.status, text.slice(0, 300));
    return ok;
  } catch (err) {
    console.error('[lead] could not send email', err);
    return false;
  }
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function clean(v, max) {
  if (typeof v !== 'string') return undefined;
  const s = v.trim().slice(0, max);
  return s || undefined;
}

function safeJson(s) {
  try { return JSON.parse(s); } catch { return {}; }
}
