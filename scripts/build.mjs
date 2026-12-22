// Builds the static site: node scripts/build.mjs
// Sources live in src/ (layout, page bodies, articles, FAQ, legacy page bodies). The output is the
// folder/index.html files at the repository root, which Vercel serves as-is. Edit src/, then rebuild.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { page, esc, breadcrumbHtml, breadcrumbLd, SITE, creditHtml } from "../src/layout.mjs";
import { landReviewBody, financingBody, creditsBody, LAND_REVIEW_FAQ, FINANCING_FAQ } from "../src/pages.mjs";
import { buildGuides, guidesBand, GUIDES } from "../src/guides.mjs";
import { PROJECTS, homeBody, aboutBody, contactBody, projectsHubBody, projectBody, articleCard, faqItems, faqLd, ctaBand } from "../src/pages.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "src");
const today = new Date().toISOString().slice(0, 10);
const sitemap = [];

/* ---------- image delivery: WebP copies made by scripts/optimize-images.py, served with srcset ---------- */
const variants = (src) => {
  const base = src.replace(/\.(jpe?g|png)$/i, "");
  return [640, 1280, 1920, 600].map((w) => ({ w, url: `${base}.w${w}.webp` })).filter((v) => existsSync(join(ROOT, v.url)));
};
function optimizeHtml(html) {
  let lcp = null;
  html = html.replace(/<img\b([^>]*?)\ssrc="(\/assets\/img\/[^"]+\.(?:jpe?g|png))"([^>]*)>/gi, (m, pre, src, post) => {
    const v = variants(src); if (!v.length) return m;
    const attrs = pre + post;
    if (/class="logo-(dark|light)"/.test(attrs)) return `<img${pre} src="${v[0].url}"${post}>`;
    const best = v.find((x) => x.w === 1280) || v[v.length - 1];
    const srcset = v.filter((x) => x.w !== 600).map((x) => `${x.url} ${x.w}w`).join(", ");
    const sizes = /sizes=/.test(attrs) ? "" : ` sizes="(max-width: 760px) 100vw, 60vw"`;
    return `<img${pre} src="${best.url}" srcset="${srcset}"${sizes}${post}>`;
  });
  // the article cover is the largest element above the fold
  html = html.replace(/(<div class="article-cover"><img )/, '$1fetchpriority="high" ');
  html = html.replace(/url\((['"]?)(\/assets\/img\/[^'")]+\.(?:jpe?g|png))\1\)/gi, (m, q, src) => {
    const v = variants(src).find((x) => x.w === 1280); if (!v) return m;
    if (!lcp && /background-image/.test(html.slice(Math.max(0, html.indexOf(m) - 40), html.indexOf(m)))) lcp = v.url;
    return `url(${q}${v.url}${q})`;
  });
  if (lcp) html = html.replace("</title>", `</title>\n<link rel="preload" as="image" href="${lcp}" fetchpriority="high">`);
  return html;
}

function write(path, html, { priority = "0.6", lastmod = today } = {}) {
  const dir = join(ROOT, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), optimizeHtml(html));
  sitemap.push({ loc: SITE + path, lastmod, priority });
}

/* ---------- content ---------- */
const articles = [];
for (const f of readdirSync(join(SRC, "content/articles")).filter((f) => f.endsWith(".mjs")).sort()) {
  const a = (await import(pathToFileURL(join(SRC, "content/articles", f)))).default;
  if (!a?.slug || !a.body) throw new Error(`Bad article ${f}`);
  articles.push(a);
}
const CATS = ["השקעה בקרקע", "תכנון ובנייה", "מיסוי, משפט ושמאות", "קרקעות לפי אזור"];
articles.sort((a, b) => CATS.indexOf(a.category) - CATS.indexOf(b.category));
const bySlug = Object.fromEntries(articles.map((a) => [a.slug, a]));
const faq = (await import(pathToFileURL(join(SRC, "content/faq.mjs")))).default;

for (const p of PROJECTS) p.data = JSON.parse(readFileSync(join(SRC, "projects", `${p.slug}.json`), "utf8"));

/* ---------- home, about, contact ---------- */
write("/", page({ path: "/", hero: true, title: "קבוצת מיתר | השקעה בקרקעות פרטיות בטאבו בישראל", description: "קבוצת מיתר משווקת ומלווה השקעות בקרקעות פרטיות בטאבו באזורי ביקוש בישראל, עם מסמכי תכנון, גילוי נאות ובדיקת נאותות משפטית לכל פרויקט.", body: homeBody({ articles, faq }) }), { priority: "1.0" });
write("/about/", page({ path: "/about/", hero: true, title: "אודות קבוצת מיתר | שיווק וייעוץ נדל״ן", description: "הכירו את קבוצת מיתר: שיווק וליווי השקעות בקרקעות פרטיות בטאבו בישראל, צוות מקצועי עם ליווי משפטי ובדיקת נאותות לכל פרויקט.", body: aboutBody(), schema: [breadcrumbLd([["/", "דף הבית"], ["/about/", "אודות"]])] }), { priority: "0.8" });
write("/land-review/", page({ path: "/land-review/", hero: true, title: "בחינת קרקע והתחייבות למחיר האטרקטיבי ביותר במתחם | קבוצת מיתר", description: "קיבלתם הצעה לקרקע? התייעצו עם קבוצת מיתר על כל קרקע שבחנתם. מיתר מתחייבת למחיר האטרקטיבי ביותר בכל מתחם — שלחו את ההצעה ונציע מחיר אטרקטיבי יותר.", body: landReviewBody(), waText: "שלום, קיבלתי הצעה לקרקע ואשמח שתבחנו אותה", schema: [breadcrumbLd([["/", "דף הבית"], ["/land-review/", "בחינת קרקע"]]), faqLd(LAND_REVIEW_FAQ)] }), { priority: "0.9" });
write("/payment-plan/", page({ path: "/payment-plan/", hero: true, title: "פריסת תשלומים נוחה ל-48 תשלומים, ללא ריבית | קבוצת מיתר", description: "קבוצת מיתר מאפשרת לכל רוכש לפרוס עד 30% ממחיר העסקה ל-48 תשלומים: ללא ריבית, ללא הצמדה, ללא בנקים ובאישור מיידי. בדקו כמה שווה ההטבה.", body: financingBody(), waText: "שלום, אשמח לשמוע על פריסת התשלומים של קבוצת מיתר", schema: [breadcrumbLd([["/", "דף הבית"], ["/payment-plan/", "פריסת תשלומים"]]), faqLd(FINANCING_FAQ)] }), { priority: "0.9" });
write("/photo-credits/", page({ path: "/photo-credits/", title: "קרדיט צילומים | קבוצת מיתר", description: "קרדיט לצילומים מוויקישיתוף שבהם נעשה שימוש באתר קבוצת מיתר.", body: creditsBody() }), { priority: "0.2" });
write("/contact/", page({ path: "/contact/", hero: true, title: "צור קשר | קבוצת מיתר", description: "השאירו פרטים לשיחת היכרות עם קבוצת מיתר, התקשרו או שלחו וואטסאפ. משרדינו בגלובל טאוור, דרך רבין 1, פתח תקווה.", body: contactBody(), schema: [breadcrumbLd([["/", "דף הבית"], ["/contact/", "צור קשר"]])] }), { priority: "0.7" });

/* ---------- projects ---------- */
write("/projects/", page({ path: "/projects/", hero: true, title: "פרויקטים להשקעה בקרקע בישראל | קבוצת מיתר", description: "קרקעות פרטיות בטאבו באזורי ביקוש: מטרופארק פתח תקווה ונופי הירקון בשיווק, ופרויקטים ששיווקם הושלם בכפר סבא, רעננה, נס ציונה, כפר יונה ורחובות — עם נתוני תכנון וגילוי נאות.", body: projectsHubBody(), schema: [breadcrumbLd([["/", "דף הבית"], ["/projects/", "פרויקטים"]])] }), { priority: "0.9" });
const projectRelated = ["reparcellation-ichud-vechaluka", "how-to-check-land-before-buying", "land-investment-risks"];
const projectExtra = {
  "metropark-petach-tikva": ["tama-70-metro", "transit-oriented-development"],
  "kfar-saba-ben-yehuda-north": ["vatmal-fast-track", "appraisal-standard-22"],
  "metro-raanana": ["tama-70-metro", "allocation-balance-tables"],
  "noff-hayarkon-petach-tikva": ["expropriation-public-needs", "landowners-association-developer"],
};
for (const p of PROJECTS) {
  const body = readFileSync(join(SRC, "projects", `${p.slug}.html`), "utf8");
  const related = [...projectExtra[p.slug], ...projectRelated].map((s) => bySlug[s]).filter(Boolean).slice(0, 3);
  const path = `/projects/${p.slug}/`;
  write(path, page({
    path, hero: true, image: p.data.image, waText: p.status === "completed" ? undefined : `שלום, אשמח לקבל פרטים על ${p.data.name}`,
    title: `${p.data.name} | השקעה בקרקע | קבוצת מיתר`,
    description: `${p.data.sub}. ${p.data.ref}. נתוני תכנון, לוחות זמנים, תחשיב לדוגמה וגילוי נאות.`.slice(0, 300),
    body: projectBody(p, body, related),
    schema: [breadcrumbLd([["/", "דף הבית"], ["/projects/", "פרויקטים"], [path, p.data.name]])],
  }), { priority: "0.9" });
}

/* ---------- articles ---------- */
const catButtons = ["הכל", ...CATS.filter((c) => articles.some((a) => a.category === c))];
write("/articles/", page({
  path: "/articles/", hero: true,
  title: "מרכז ידע: מדריכים להשקעה בנדל״ן ובקרקע | קבוצת מיתר",
  description: "מאמרים ומדריכים מקצועיים על השקעה בקרקע, איחוד וחלוקה, תמ״א 70, ותמ״ל, מיסוי ושמאות — מבית קבוצת מיתר.",
  schema: [breadcrumbLd([["/", "דף הבית"], ["/articles/", "מרכז ידע"]]), { "@type": "CollectionPage", name: "מרכז הידע של קבוצת מיתר", url: `${SITE}/articles/`, hasPart: articles.map((a) => ({ "@type": "Article", headline: a.title, url: `${SITE}/articles/${a.slug}/` })) }],
  body: `<section class="hero page-hero" style="background-image:url('/assets/img/projects/metro-raanana/raanana-kfar-saba-aerial.jpg')">
  <div class="container">
    ${breadcrumbHtml([["/", "דף הבית"], ["/articles/", "מרכז ידע"]])}
    <span class="eyebrow">Knowledge Center</span>
    <h1>מרכז הידע של מיתר</h1>
    <p>${articles.length} מדריכים מעמיקים — כדי שתגיעו לכל החלטת השקעה עם התמונה המלאה.</p>
  </div>
</section>
${guidesBand({ dark: false })}
<section class="section">
  <div class="container">
    <div class="filter-bar" role="group" aria-label="סינון לפי נושא">${catButtons.map((c, i) => `<button type="button" data-filter="${i ? esc(c) : ""}" aria-pressed="${i ? "false" : "true"}">${esc(c)}</button>`).join("")}</div>
    <div class="article-grid filterable">
${articles.map(articleCard).join("\n")}
    </div>
  </div>
</section>
${ctaBand({ title: "יש לכם שאלה שלא מצאתם עליה תשובה?", text: "עיינו ב<a href=\"/faq/\" style=\"color:#fff\">שאלות והתשובות</a>, או דברו איתנו ישירות." })}`,
}), { priority: "0.9" });

for (const a of articles) {
  const path = `/articles/${a.slug}/`;
  const related = (a.related || []).map((s) => bySlug[s]).filter(Boolean).slice(0, 3);
  const toc = [...a.body.matchAll(/<h2>(.*?)<\/h2>/g)].map((m, i) => ({ id: `s${i + 1}`, text: m[1].replace(/<[^>]+>/g, "") }));
  let n = 0;
  let body = a.body.replace(/<h2>/g, () => `<h2 id="s${++n}">`);
  const GUIDE_FOR = { "reparcellation-ichud-vechaluka": "ichud-vechaluka", "allocation-balance-tables": "ichud-vechaluka", "planning-stages-to-building-permit": "land-rezoning", "land-investment-guide": "land-rezoning", "vatmal-fast-track": "land-rezoning" };
  if (GUIDE_FOR[a.slug]) { const g = GUIDES.find((x) => x.slug === GUIDE_FOR[a.slug]); body = `<a class="guide-callout" href="/guides/${g.slug}/"><span aria-hidden="true">▶</span><span><strong>${esc(g.title)}</strong> — מדריך אינטראקטיבי עם הדמיות וקריינות</span></a>\n` + body; }
  const crumbs = [["/", "דף הבית"], ["/articles/", "מרכז ידע"], [path, a.title]];
  const words = a.body.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(3, Math.round(words / 200));
  write(path, page({
    path, type: "article", image: a.image,
    title: a.seoTitle || `${a.title} | קבוצת מיתר`,
    description: a.description,
    schema: [
      breadcrumbLd(crumbs),
      { "@type": "Article", headline: a.title, description: a.description, image: SITE + a.image, datePublished: a.date, dateModified: a.date, inLanguage: "he-IL", author: { "@id": `${SITE}/#organization` }, publisher: { "@id": `${SITE}/#organization` }, mainEntityOfPage: SITE + path, articleSection: a.category, wordCount: words },
      ...(a.faq?.length ? [faqLd(a.faq)] : []),
    ],
    body: `<header class="article-head">
  <div class="container">
    ${breadcrumbHtml(crumbs)}
    <div class="article-meta"><span class="cat">${esc(a.category)}</span><span>זמן קריאה: כ-${minutes} דקות</span><time datetime="${a.date}">${new Date(a.date).toLocaleDateString("he-IL", { day: "numeric", month: "long", year: "numeric" })}</time></div>
    <h1 style="margin-top:14px">${esc(a.title)}</h1>
  </div>
</header>
<div class="article-cover"><img src="${a.image}" alt="${esc(a.imageAlt || a.title)}">${creditHtml(a.image)}</div>
<section class="section">
  <div class="container article-layout">
    <article class="prose">
      <p class="lead-box">${esc(a.lead)}</p>
${body}
${a.faq?.length ? `<h2 id="faq">שאלות ותשובות</h2>\n${faqItems(a.faq)}` : ""}
    </article>
    <aside class="article-aside">
      ${toc.length ? `<div class="aside-box"><h3>בעמוד זה</h3><ol>${toc.map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join("")}</ol></div>` : ""}
      <div class="aside-box aside-cta"><h3>רוצים לדבר עם מומחה?</h3><p>נשמח לענות על שאלות ולהציג פרויקטים רלוונטיים — בלי התחייבות.</p><a class="btn btn-gold" href="/contact/" style="width:100%">לתיאום שיחה</a></div>
    </aside>
  </div>
</section>
${related.length ? `<section class="section section-alt">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Keep Reading</span><h2>להמשך קריאה</h2></div>
    <div class="article-grid">${related.map(articleCard).join("\n")}</div>
  </div>
</section>` : ""}`,
  }), { priority: "0.8", lastmod: a.date });
}

/* ---------- FAQ ---------- */
const allFaq = faq.flatMap((c) => c.items);
write("/faq/", page({
  path: "/faq/", hero: true,
  title: "שאלות ותשובות על השקעה בקרקע ובנדל״ן | קבוצת מיתר",
  description: `${allFaq.length} תשובות לשאלות הנפוצות על השקעה בקרקע, איחוד וחלוקה, תמ״א 70, מס רכישה ומס שבח.`,
  schema: [breadcrumbLd([["/", "דף הבית"], ["/faq/", "שאלות ותשובות"]]), faqLd(allFaq)],
  body: `<section class="hero page-hero" style="background-image:url('/assets/img/markets/israel.jpg')">
  <div class="container">
    ${breadcrumbHtml([["/", "דף הבית"], ["/faq/", "שאלות ותשובות"]])}
    <span class="eyebrow">FAQ</span>
    <h1>שאלות ותשובות</h1>
    <p>${allFaq.length} תשובות ברורות לשאלות שמשקיעים שואלים אותנו.</p>
    <label class="visually-hidden" for="faq-search">חיפוש שאלה</label>
    <input id="faq-search" class="faq-search" type="search" placeholder="חפשו שאלה, למשל: מס שבח">
  </div>
</section>
<section class="section">
  <div class="container faq-cats">
    <nav class="faq-nav" aria-label="נושאים">${faq.map((c) => `<a href="#${c.id}">${esc(c.title)}</a>`).join("")}</nav>
    <div>
${faq.map((c) => `<div class="faq-group" id="${c.id}"><h2>${esc(c.title)}</h2>${faqItems(c.items)}</div>`).join("\n")}
      <p class="faq-empty" hidden>לא נמצאו שאלות מתאימות. <a href="/contact/">שאלו אותנו ישירות</a>.</p>
      <div class="note">התשובות הן מידע כללי בלבד ואינן מהוות ייעוץ השקעות, ייעוץ משפטי, ייעוץ מס או חוות דעת שמאית. לפני כל החלטה מומלץ להיוועץ באנשי מקצוע מוסמכים.</div>
    </div>
  </div>
</section>
${ctaBand({ title: "לא מצאתם את התשובה?", text: "שלחו לנו את השאלה — נשמח לענות." })}`,
}), { priority: "0.9" });

/* ---------- legacy pages (markets, investments, residential, accessibility) ---------- */
const legacyMeta = JSON.parse(readFileSync(join(SRC, "legacy/meta.json"), "utf8"));
// Israel land only: the market hub, the country pages abroad and the general investments page are not built
// (vercel.json redirects their addresses to /projects/). yarkon-park became /projects/noff-hayarkon-petach-tikva/.
const KEEP = new Set(["accessibility", "markets/israel/rehovot"]);
for (const [p, meta] of Object.entries(legacyMeta)) {
  if (!KEEP.has(p)) continue;
  let body = readFileSync(join(SRC, "legacy", `${p.replace(/\//g, "__")}.html`), "utf8");
  const hero = /^\s*<section class="hero"/.test(body);
  body = body.replace('<section class="hero"', '<section class="hero page-hero"');
  body = body.replace(/<div class="breadcrumb">.*?\/ פארק הורוביץ, רחובות<\/div>/, '<div class="breadcrumb"><a href="/">דף הבית</a> / <a href="/projects/">פרויקטים</a> / פארק הורוביץ, רחובות</div>');
  body = body.replace(/href="\/markets\/israel\/yarkon-park\/"/g, 'href="/projects/noff-hayarkon-petach-tikva/"');
  body = body.replace(/class="btn btn-primary"/g, 'class="btn btn-gold"');
  const path = p === "markets/israel/rehovot" ? "/projects/horowitz-park-rehovot/" : `/${p}/`;
  write(path, page({ path, hero, title: meta.title.replace(/מיתר השקעות/, "קבוצת מיתר"), description: meta.description, body: `<div class="legacy">${body}</div>\n${p === "accessibility" ? "" : ctaBand()}`, bodyClass: "legacy-page" }), { priority: p === "accessibility" ? "0.3" : "0.7" });
}

buildGuides(ROOT, write);

/* ---------- sitemap ---------- */
writeFileSync(join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`).join("\n")}
</urlset>
`);
console.log(`Built ${sitemap.length} pages (${articles.length} articles, ${allFaq.length} FAQ answers).`);
if (articles.length < 18) console.warn(`Only ${articles.length} articles found.`);
void existsSync;
