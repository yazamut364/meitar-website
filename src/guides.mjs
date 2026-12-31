// Interactive visual guides (standalone pages kept in src/guides/<slug>/: page.html plus img/ and audio/).
// The build copies each folder to /guides/<slug>/ and adds site meta, analytics and links back to the site.
import { readFileSync, writeFileSync, mkdirSync, cpSync } from "node:fs";
import { join } from "node:path";
import { esc, SITE, analyticsHead } from "./layout.mjs";

export const GUIDES = [
  {
    slug: "land-rezoning",
    title: "מסלול הפשרת קרקע: מקרקע חקלאית ועד שכונה",
    short: "תשעה שלבים, הדמיה לכל שלב, שווי לדוגמה ולוח זמנים — כסרט עם קריינות או בקצב שלכם.",
    description: "מדריך אינטראקטיבי של קבוצת מיתר: תשעת השלבים מקרקע חקלאית ועד שכונה מאוכלסת, עם הדמיות, קריינות בעברית, שווי לדוגמה לפי הערכות שמאי ומשכי זמנים ממקורות רשמיים.",
    image: "img/f.webp",
  },
  {
    slug: "ichud-vechaluka",
    title: "איחוד וחלוקה בהמחשה",
    short: "איך שמונה חלקות הופכות לשכונה: המערבל, מגורים, מסחר ומשרדים — והקצאה אקוויוולנטית.",
    description: "מדריך אינטראקטיבי של קבוצת מיתר: איך עובד איחוד וחלוקה — כל השטחים נכנסים למערבל, הזכויות מחולקות לפי השטחים המקוריים, והשווי שמתקבל אקוויוולנטי במגורים, במסחר ובמשרדים.",
    image: "img/t4.webp",
  },
  {
    slug: "agricultural-land",
    title: "קרקע חקלאית: מה קונים ואיך מתכננים",
    short: "הוועדות, תמ״א 35 ותמ״א 70, שכונה שיש בה הכול ודוגמאות מהשנים האחרונות — בקריינות ובהנפשה.",
    description: "מדריך אינטראקטיבי של קבוצת מיתר: מה המשמעות של רכישת קרקע חקלאית, מי מחליט — ועדות מקומיות, מחוזיות וארציות — מה ההבדל בין תוכניות ארציות, מחוזיות ומפורטות, ואיך קרקע חקלאית צוברת פוטנציאל.",
    image: "img/g4.webp",
  },
  {
    slug: "tama-70",
    title: "תמ״א 70 בהמחשה: המטרו, הטבעות והקרקע בסגולה",
    short: "מה קובעת תוכנית המטרו, מה זה רח״ק, ולמה הזכויות ליד תחנת א.ת סגולה מוגברות.",
    description: "מדריך אינטראקטיבי של קבוצת מיתר על תמ״א 70: מרחב הליבה, הטבעת הראשונה והשנייה, טבלאות הרח״ק, ותחנת המטרו א.ת סגולה (M2) בפתח תקווה, עם נתוני שומה מבוססת הנחה.",
    image: "img/m3.webp",
  },
];

const CROSS = { "land-rezoning": "ichud-vechaluka", "ichud-vechaluka": "agricultural-land", "agricultural-land": "tama-70", "tama-70": "land-rezoning" };

export function buildGuides(ROOT, write) {
  for (const g of GUIDES) {
    const src = join(ROOT, "src/guides", g.slug), out = join(ROOT, "guides", g.slug);
    mkdirSync(out, { recursive: true });
    cpSync(join(src, "img"), join(out, "img"), { recursive: true });
    cpSync(join(src, "img"), join(out, "img"), { recursive: true, force: true });
    cpSync(join(src, "audio"), join(out, "audio"), { recursive: true });
    const url = `${SITE}/guides/${g.slug}/`, other = GUIDES.find((x) => x.slug === CROSS[g.slug]);
    const head = `<meta name="description" content="${esc(g.description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#06122A">
<link rel="icon" type="image/png" href="/assets/img/favicon.png">
<link rel="canonical" href="${url}">
<meta property="og:locale" content="he_IL"><meta property="og:type" content="article"><meta property="og:site_name" content="קבוצת מיתר">
<meta property="og:title" content="${esc(g.title)}"><meta property="og:description" content="${esc(g.description)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${url}${g.image}">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "LearningResource", name: g.title, description: g.description, url, inLanguage: "he-IL", learningResourceType: "interactive explainer", publisher: { "@type": "Organization", name: "קבוצת מיתר", url: `${SITE}/` } })}</script>
${analyticsHead()}
<style>.mg-nav{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;padding:28px 16px;background:#06122A;border-top:1px solid rgba(201,169,110,.25);font:600 15px Assistant,sans-serif}.mg-nav a{color:#E3C995;border:1px solid rgba(201,169,110,.5);padding:10px 18px;text-decoration:none}.mg-nav a:hover{background:#C9A96E;color:#06122A}a.brand{color:inherit;text-decoration:none}</style>`;
    const tracking = `<script>(function(){var G=${JSON.stringify(g.slug)};function t(n,p){p=Object.assign({guide:G,page:location.pathname},p||{});try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:n},p));if(window.gtag&&!window.google_tag_manager)gtag('event',n,p);if(window.fbq)fbq('trackCustom',n,p)}catch(e){}}var seen={};document.addEventListener('click',function(e){var el=e.target.closest('a,button');if(!el)return;if(el.id==='play'){if(!seen.play){seen.play=1;t('guide_play')}return}var h=el.getAttribute('href')||'';if(/land-review/.test(h))t('guide_cta_click',{target:'land-review'});else if(/^\\/guides\\//.test(h))t('guide_next_click',{target:h});else if(el.closest('#nodes,#dnav,#steps')){var k=[].indexOf.call(el.parentNode.children,el)+1;if(!seen['s'+k]){seen['s'+k]=1;t('guide_stage',{stage:k})}}});})();</script>`;
    const nav = `<nav class="mg-nav" aria-label="ניווט באתר"><a href="/guides/${other.slug}/">המדריך הבא: ${esc(other.title.split(":")[0])}</a><a href="/articles/">מרכז הידע</a><a href="/">לאתר קבוצת מיתר</a></nav>`;
    let html = readFileSync(join(src, "page.html"), "utf8")
      .replace(/https:\/\/www\.meitargroup\.co\.il\//g, "/")
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(g.title)} | קבוצת מיתר</title>\n${head}`)
      .replace(/<div class="brand">([\s\S]*?)<\/div>/, '<a class="brand" href="/articles/" aria-label="קבוצת מיתר · מרכז הידע">$1</a>')
      .replace("</body>", `${nav}\n${tracking}\n</body>`);
    write(`/guides/${g.slug}/`, html, { priority: "0.8" });
  }
}

export function guidesBand({ dark = true } = {}) {
  return `<section class="section ${dark ? "section-dark " : ""}guides-band" id="guides">
  <div class="container">
    <div class="section-head center reveal">
      <span class="eyebrow both">Visual Guides</span>
      <h2>להבין את הדרך — בהמחשה</h2>
      <p>ארבעה מדריכים אינטראקטיביים עם הדמיות וקריינות בעברית. אפשר לצפות כסרט או לעבור שלב אחר שלב.</p>
    </div>
    <div class="guide-grid reveal-stagger">
${GUIDES.map((g) => `      <a class="guide-card" href="/guides/${g.slug}/">
        <span class="guide-media"><img src="/guides/${g.slug}/${g.image}" alt="" loading="lazy"><span class="guide-play" aria-hidden="true">▶</span></span>
        <span class="guide-body"><strong>${esc(g.title)}</strong><span>${esc(g.short)}</span><em>לצפייה במדריך ←</em></span>
      </a>`).join("\n")}
    </div>
    <p class="guides-note">ההדמיות נוצרו להמחשה. השווי לדוגמה מבוסס על הערכות שמאי ותלוי מיקום. הקרקע אינה זמינה לבנייה.</p>
  </div>
</section>`;
}
