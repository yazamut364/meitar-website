import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
// Version stamp per asset, so browsers fetch the new file after every change (assets are cached for 7 days)
const ROOT = new URL("../", import.meta.url);
const v = (f) => createHash("md5").update(readFileSync(new URL(f.slice(1), ROOT))).digest("hex").slice(0, 8);
const asset = (f) => `${f}?v=${v(f)}`;
// Shared page shell: <head>, header, footer. Every generated page goes through page().
export const SITE = "https://www.meitargroup.co.il";
// Measurement: fill an ID (or set the env var at build time) to switch the tag on. Empty = no tracking code on the site.
export const ANALYTICS = {
  gtm: process.env.GTM_ID || "",        // e.g. GTM-XXXXXXX
  ga4: process.env.GA4_ID || "",        // e.g. G-XXXXXXXXXX
  metaPixel: process.env.META_PIXEL_ID || "2183123245647831", // Meta pixel "אתר קבוצת מיתר" (ad account המרכז להשקעות בקרקע)
};
/* Measurement loads only after the visitor accepts the cookie notice (Privacy Protection Law, amendment 13).
   The choice is kept in localStorage "mg-consent" ("yes" / "no"); the notice can be reopened from the footer
   link with data-cookie-settings. Self-contained, so it also runs on the standalone guide pages. */
export function analyticsHead() {
  const { gtm, ga4, metaPixel } = ANALYTICS;
  if (!gtm && !ga4 && !metaPixel) return "<script>window.dataLayer=window.dataLayer||[];</script>\n";
  let load = "";
  if (gtm) load += `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`;
  if (ga4) load += `(function(){var s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id=${ga4}';document.head.appendChild(s);})();window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config','${ga4}');`;
  if (metaPixel) load += `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixel}');fbq('track','PageView');`;
  return `<script>window.dataLayer=window.dataLayer||[];(function(){var K='mg-consent',done=false;function load(){if(done)return;done=true;${load}}
function get(){try{return localStorage.getItem(K)}catch(e){return null}}function set(v){try{localStorage.setItem(K,v)}catch(e){}}
function banner(){if(document.getElementById('mg-cookie'))return;var d=document.createElement('div');d.id='mg-cookie';d.setAttribute('role','dialog');d.setAttribute('aria-label','הודעת עוגיות');d.setAttribute('dir','rtl');
d.innerHTML='<p>אנחנו משתמשים בעוגיות ובכלי מדידה (Google ו-Meta) כדי להבין איך משתמשים באתר ולשפר את הפרסום. אפשר לאשר או לדחות, ולשנות את הבחירה בכל עת מתחתית העמוד.</p><div><button type="button" data-c="yes">אישור</button><button type="button" data-c="no">דחייה</button></div>';
d.addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b)return;set(b.dataset.c);d.remove();if(b.dataset.c==='yes')load();});document.body.appendChild(d);}
document.addEventListener('click',function(e){if(e.target.closest('[data-cookie-settings]')){e.preventDefault();banner();}});
if(get()==='yes')load();else if(get()!=='no'){if(document.body)banner();else document.addEventListener('DOMContentLoaded',banner);}})();</script>
<style>#mg-cookie{position:fixed;z-index:9999;inset-inline:16px;bottom:16px;max-width:560px;margin-inline-start:auto;background:#07152B;color:#fff;border:1px solid rgba(201,169,110,.5);padding:16px 18px;box-shadow:0 12px 40px rgba(0,0,0,.35);font:15px/1.6 Assistant,Arial,sans-serif}#mg-cookie p{margin:0 0 12px;color:#E8ECF3}#mg-cookie div{display:flex;gap:10px}#mg-cookie button{font:700 15px Assistant,Arial,sans-serif;padding:9px 22px;border:1px solid #C9A96E;cursor:pointer}#mg-cookie [data-c=yes]{background:#C9A96E;color:#07152B}#mg-cookie [data-c=no]{background:transparent;color:#E3C995}@media(max-width:600px){#mg-cookie{inset-inline:10px;bottom:84px}}</style>
`;
}

export const PHONE = "052-235-3744";
export const PHONE_INTL = "+972522353744";
export const EMAIL = "dror@meitargroup.co.il";
export const WHATSAPP_NUMBER = "052-235-3744";
export const WHATSAPP_INTL = "972522353744";
export const waLink = (text = "שלום, הגעתי מהאתר של קבוצת מיתר ואשמח לקבל פרטים") => `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(text)}`;
export const WHATSAPP = waLink();
export const ADDRESS = "דרך רבין 1, גלובל טאוור, קומה 4, פתח תקווה";

export const LAW_FIRM = { name: "שובלי ושות׳", url: "https://shovalilaw.co.il/" };
export const PRICE_PROMISE = "מתחייבים למחיר האטרקטיבי ביותר בכל מתחם";

// Freely licensed photos (Wikimedia Commons). CC BY-SA requires this credit.
const C = (author, file, lic) => ({ author, url: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`, lic, licUrl: `https://creativecommons.org/licenses/by-sa/${lic.split(" ").pop()}/` });
export const IMAGE_CREDITS = {
  "/assets/img/projects/ness-ziona/ness-ziona-aerial.jpg": { place: "מרכז נס ציונה", ...C("Amos Meron", "Ness Ziona Center Aerial View.jpg", "CC BY-SA 3.0") },
  "/assets/img/israel/ness-ziona-hills.jpg": { place: "נס ציונה", ...C("Amos Meron", "Ness Ziona Aerial View.jpg", "CC BY-SA 3.0") },
  "/assets/img/projects/kfar-yona/kfar-yona-aerial.jpg": { place: "כפר יונה", ...C("Eyalasaf", "\"כל הכפר\" - כפר יונה ממבט הרחפן.jpg", "CC BY-SA 4.0") },
  "/assets/img/projects/kfar-saba-tzafon/kfar-saba-aerial.jpg": { place: "כפר סבא", ...C("deror_avi", "Aerial photographs of Kefar Saba IMG 2017.JPG", "CC BY-SA 3.0") },
  "/assets/img/projects/metro-raanana/raanana-kfar-saba-aerial.jpg": { place: "רעננה וכפר סבא", ...C("deror_avi", "Aerial photographs of Raanana and kefar Saba IMG 2014.JPG", "CC BY-SA 3.0") },
  "/assets/img/israel/route-57-kfar-yona.jpg": { place: "כביש 57 וכפר יונה", ...C("אסף שגיא", "WikiAir Flight IL-13-09 016.jpg", "CC BY-SA 3.0") },
  "/assets/img/israel/pardesiya-fields.jpg": { place: "פרדסיה", ...C("אסף שגיא", "WikiAir Flight IL-13-09 014.jpg", "CC BY-SA 3.0") },
  "/assets/img/israel/pardesiya-edge.jpg": { place: "פרדסיה", ...C("Oyoyoy", "WikiAir IL-13-02 017.JPG", "CC BY-SA 3.0") },
};
export const creditHtml = (img) => {
  const c = IMAGE_CREDITS[img];
  return c ? `<p class="photo-credits">צילום: ${c.author}, <a href="${c.url}" target="_blank" rel="noopener">ויקישיתוף</a>, <a href="${c.licUrl}" target="_blank" rel="noopener">${c.lic}</a> (נחתך ועובד).</p>` : "";
};

export const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const NAV = [
  ["/projects/", "פרויקטים"],
  ["/about/", "אודות"],
  ["/land-review/", "בחינת קרקע"],
  ["/payment-plan/", "פריסת תשלומים"],
  ["/articles/", "מרכז ידע"],
  ["/faq/", "שאלות ותשובות"],
  ["/contact/", "צור קשר"],
];

export const ORG = {
  "@type": "RealEstateAgent",
  "@id": `${SITE}/#organization`,
  name: "קבוצת מיתר",
  alternateName: ["מיתר השקעות", "Meitar Real Estate & Investments"],
  url: `${SITE}/`,
  logo: `${SITE}/assets/img/logo-dark.png`,
  image: `${SITE}/assets/img/og-share.jpg`,
  telephone: "+972-52-235-3744",
  email: "dror@meitargroup.co.il",
  contactPoint: [{ "@type": "ContactPoint", contactType: "customer service", telephone: "+972-52-235-3744", availableLanguage: "Hebrew", contactOption: "WhatsApp" }],
  address: { "@type": "PostalAddress", streetAddress: "דרך רבין 1, גלובל טאוור, קומה 4", addressLocality: "פתח תקווה", addressCountry: "IL" },
  areaServed: "IL",
};

export function breadcrumbLd(trail) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([url, name], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + url })),
  };
}

export function breadcrumbHtml(trail) {
  return `<nav class="breadcrumb" aria-label="פירורי לחם">${trail
    .map(([url, name], i) => (i === trail.length - 1 ? `<span aria-current="page">${esc(name)}</span>` : `<a href="${url}">${esc(name)}</a>`))
    .join(" / ")}</nav>`;
}

const waIcon = `<svg viewBox="0 0 24 24" width="28" height="28" fill="#fff" aria-hidden="true"><path d="M17.6 6.32A7.85 7.85 0 0 0 12.02 4c-4.35 0-7.9 3.54-7.9 7.9 0 1.39.36 2.75 1.05 3.95L4 20l4.27-1.12a7.9 7.9 0 0 0 3.75.96h.01c4.35 0 7.9-3.54 7.9-7.9a7.85 7.85 0 0 0-2.33-5.62Zm-5.58 12.16h-.01a6.55 6.55 0 0 1-3.34-.92l-.24-.14-2.53.66.68-2.47-.16-.25a6.56 6.56 0 0 1-1.01-3.5c0-3.63 2.96-6.58 6.6-6.58a6.55 6.55 0 0 1 4.66 1.93 6.55 6.55 0 0 1 1.93 4.66c0 3.63-2.96 6.58-6.58 6.58Zm3.6-4.93c-.2-.1-1.17-.58-1.35-.64-.18-.07-.32-.1-.45.1-.13.2-.51.64-.63.77-.12.13-.23.15-.43.05-.2-.1-.85-.31-1.61-1-.6-.53-1-1.19-1.11-1.39-.12-.2-.01-.3.09-.4.09-.09.2-.23.3-.35.1-.12.13-.2.2-.33.07-.13.03-.25-.02-.35-.05-.1-.45-1.08-.61-1.48-.16-.39-.33-.33-.45-.34-.12 0-.25-.01-.38-.01-.13 0-.35.05-.53.25-.18.2-.7.68-.7 1.66s.72 1.93.82 2.06c.1.13 1.41 2.16 3.42 3.03.48.21.85.33 1.14.42.48.15.92.13 1.26.08.39-.06 1.17-.48 1.33-.94.16-.46.16-.86.12-.94-.05-.09-.18-.14-.38-.24Z"/></svg>`;

function header(path) {
  const nav = NAV.map(([href, label]) => `<a href="${href}"${path.startsWith(href) ? ' aria-current="page"' : ""}>${label}</a>`).join("\n      ");
  return `<a class="skip-link" href="#main">דילוג לתוכן</a>
<header class="site-header">
  <div class="container">
    <a class="logo" href="/" aria-label="קבוצת מיתר — דף הבית"><img class="logo-dark" src="/assets/img/logo-dark.png" alt="קבוצת מיתר" width="900" height="269"><img class="logo-light" src="/assets/img/logo-light.png" alt="" width="900" height="269"></a>
    <nav class="main-nav" aria-label="ניווט ראשי">
      ${nav}
    </nav>
    <div class="header-actions">
      <a class="header-phone" href="tel:${PHONE_INTL}">${PHONE}</a>
      <a class="btn btn-gold" href="/contact/">לתיאום שיחה</a>
      <button class="nav-toggle" aria-label="פתיחת תפריט" aria-expanded="false">☰</button>
    </div>
  </div>
</header>`;
}

function footer(wa) {
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="/assets/img/logo-light.png" alt="קבוצת מיתר" width="900" height="269" loading="lazy">
        <p>קבוצת מיתר משווקת ומלווה השקעות בקרקעות פרטיות בטאבו באזורי ביקוש בישראל. כל פרויקט שאנו משווקים עובר בדיקת נאותות משפטית.</p>
        <p class="footer-promise"><a href="/land-review/">${PRICE_PROMISE} ←</a><br><a href="/payment-plan/">פריסה נוחה ל-48 תשלומים, ללא ריבית וללא הצמדה ←</a><br><a href="${LAW_FIRM.url}" target="_blank" rel="noopener">ליווי משפטי עד המפתח — ${LAW_FIRM.name} ←</a></p>
      </div>
      <div>
        <h2 class="footer-h">ניווט</h2>
        <ul>
          <li><a href="/">דף הבית</a></li>
          <li><a href="/projects/">פרויקטים</a></li>
          <li><a href="/about/">אודות</a></li>
          <li><a href="/land-review/">בחינת קרקע</a></li>
          <li><a href="/payment-plan/">פריסת תשלומים</a></li>
          <li><a href="/articles/">מרכז ידע</a></li>
          <li><a href="/faq/">שאלות ותשובות</a></li>
          <li><a href="/contact/">צור קשר</a></li>
        </ul>
      </div>
      <div>
        <h2 class="footer-h">מרכז ידע</h2>
        <ul>
          <li><a href="/articles/land-investment-guide/">מדריך להשקעה בקרקע</a></li>
          <li><a href="/articles/reparcellation-ichud-vechaluka/">מהו איחוד וחלוקה</a></li>
          <li><a href="/articles/tama-70-metro/">תמ״א 70 והמטרו</a></li>
          <li><a href="/articles/land-taxes-overview/">מיסוי בהשקעה בקרקע</a></li>
          <li><a href="/articles/">כל המאמרים</a></li>
          <li><a href="/faq/">שאלות ותשובות</a></li>
        </ul>
      </div>
      <div>
        <h2 class="footer-h">יצירת קשר</h2>
        <ul>
          <li><a href="tel:${PHONE_INTL}" dir="ltr">${PHONE}</a></li>
          <li><a href="${WHATSAPP}" target="_blank" rel="noopener">שליחת הודעה בוואטסאפ</a></li>
          <li><a href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a></li>
          <li>${ADDRESS}</li>
        </ul>
      </div>
    </div>
    <p class="footer-disclaimer">המידע באתר הוא מידע כללי בלבד ואינו מהווה הצעה, ייעוץ השקעות, ייעוץ משפטי, ייעוץ מס או חוות דעת שמאית. השקעה בנדל״ן, ובפרט בקרקע בשלבי תכנון, כרוכה בסיכונים; ביצועי עבר ותחזיות אינם מבטיחים תוצאות עתידיות.</p>
    <div class="footer-bottom">
      <span>© קבוצת מיתר ${new Date().getFullYear()}. כל הזכויות שמורות.</span>
      <nav aria-label="קישורים משפטיים"><a href="/accessibility/">הצהרת נגישות</a><a href="#" data-cookie-settings>הגדרות עוגיות</a><a href="/photo-credits/">קרדיט צילומים</a><a href="/sitemap.xml">מפת אתר</a></nav>
    </div>
  </div>
</footer>
<a class="floating-whatsapp" href="${wa}" aria-label="שליחת הודעת וואטסאפ" target="_blank" rel="noopener">${waIcon}</a>`;
}

/**
 * opts: path ("/about/"), title, description, body (HTML of <main>), hero (true when the page opens with a
 * full-bleed hero, so the header starts transparent), image (og image path), type ("website"|"article"),
 * schema (array of extra JSON-LD nodes), extraHead, bodyClass, noindex
 */
export function page(opts) {
  const { path, title, description, body, waText, hero = false, image = "/assets/img/og-share.jpg", type = "website", schema = [], extraHead = "", bodyClass = "", noindex = false } = opts;
  const url = SITE + path;
  const ogImage = image.startsWith("http") ? image : SITE + image;
  const graph = { "@context": "https://schema.org", "@graph": [ORG, { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "קבוצת מיתר", inLanguage: "he-IL", publisher: { "@id": `${SITE}/#organization` } }, ...schema] };
  const classes = [hero ? "has-hero" : "", bodyClass].filter(Boolean).join(" ");
  return `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}">
<meta name="google-site-verification" content="F6I3szJo4j2bYqRj3VdMXdP-y29nzZ66KXKpxHS4ToM">
<meta name="google-site-verification" content="SZwJfKiqnA_cuHsbshbVAKGuVBTfcOBPasPoXOm84EQ">
<meta name="theme-color" content="#07152B">
<link rel="icon" type="image/png" href="/assets/img/favicon.png">
<link rel="apple-touch-icon" href="/assets/img/favicon.png">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="he-IL" href="${url}">
<meta property="og:locale" content="he_IL">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="קבוצת מיתר">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${ogImage}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Assistant:wght@400;500;600;700&family=Frank+Ruhl+Libre:wght@400;500;700&display=swap" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Assistant:wght@400;500;600;700&family=Frank+Ruhl+Libre:wght@400;500;700&display=swap"></noscript>
<link rel="stylesheet" href="${asset("/assets/css/style.css")}">
<script type="application/ld+json">${JSON.stringify(graph)}</script>
<script>(function(){try{var s=JSON.parse(localStorage.getItem('meitar-a11y')||'{}');var c=document.documentElement.classList;var map={contrast:'a11y-high-contrast',grayscale:'a11y-grayscale',links:'a11y-highlight-links',font:'a11y-readable-font',spacing:'a11y-text-spacing',stop:'a11y-stop-animations',cursor:'a11y-big-cursor',guide:'a11y-reading-guide'};for(var k in map){if(s[k])c.add(map[k]);}if(s.size)document.documentElement.style.fontSize=s.size+'%';}catch(e){}})();</script>
${analyticsHead()}${extraHead}</head>
<body${classes ? ` class="${classes}"` : ""}>
${header(path)}
<main id="main">
${body}
</main>
${footer(waText ? waLink(waText) : WHATSAPP)}
<script src="${asset("/assets/js/main.js")}" defer></script>
<script src="${asset("/assets/js/accessibility.js")}" defer></script>
</body>
</html>
`;
}
