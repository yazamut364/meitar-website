# קבוצת מיתר — אתר התדמית

Static site served by Vercel (meitargroup.co.il). The HTML pages at the repository root are **generated**:
edit the sources in `src/`, then rebuild.

```bash
node scripts/build.mjs
```

## Where things live

| What | File |
| --- | --- |
| Header, footer, `<head>`, SEO tags, structured data | `src/layout.mjs` |
| Home, about, contact, projects pages | `src/pages.mjs` |
| Project details (Israel) | `src/projects/<slug>.html` + `.json` |
| Knowledge-center articles | `src/content/articles/<slug>.mjs` (format: `src/content/ARTICLE_FORMAT.md`) |
| Q&A page | `src/content/faq.mjs` |
| Country/market pages, investments, accessibility | `src/legacy/*.html` |
| Styles / scripts | `assets/css/style.css`, `assets/js/main.js` |

To add an article, add a file in `src/content/articles/` and rebuild; it appears on `/articles/`, in the
sitemap and with Article + FAQ structured data automatically.

## Contact forms → CRM

Forms post to `/api/lead` (`api/lead.js`, a Vercel function), which forwards the lead to the CRM's
`/api/v1/leads`. Set in the Vercel project's environment variables:

- `CRM_LEADS_URL` — e.g. `https://<crm-domain>/api/v1/leads`
- `CRM_API_KEY` — an intake key (`mk_...`) from the CRM's /intake screen

Until they are set, a form shows the phone number and WhatsApp link instead of confirming.
