// Page bodies for the hand-designed pages: home, about, contact, projects.
import { guidesBand } from "./guides.mjs";
import { esc, breadcrumbHtml, PHONE, PHONE_INTL, WHATSAPP, WHATSAPP_NUMBER, waLink, ADDRESS, EMAIL, PRICE_PROMISE, IMAGE_CREDITS, creditHtml, LAW_FIRM } from "./layout.mjs";

export const PROJECTS = [
  {
    slug: "metropark-petach-tikva",
    city: "פתח תקווה",
    short: "קרקע פרטית בטאבו במתחם פארק הירקון, בתחום תמ״א 70 וסמוך לתחנת מטרו עתידית.",
    oldAnchor: "metropark",
    partnership: true,
  },
  {
    slug: "kfar-saba-ben-yehuda-north",
    city: "כפר סבא",
    short: "מתחם 6 בצפון כפר סבא — עתודת קרקע עירונית במסלול ותמ״ל, לפני קפיצת מדרגה תכנונית.",
    oldAnchor: "kfar-saba-tzafon",
    status: "completed",
  },
  {
    slug: "metro-raanana",
    city: "רעננה",
    short: "קרקע פרטית בטבעת הראשונה של תמ״א 70, כ-100 מטר מתחנת המטרו תדהר בקו M1.",
    oldAnchor: "metro-raanana",
    status: "completed",
  },
  {
    slug: "noff-hayarkon-petach-tikva",
    city: "פתח תקווה",
    short: "תכנית פארק הירקון (410-0991547): פארק עירוני רחב היקף, אלפי יחידות דיור ואיחוד וחלוקה.",
    oldAnchor: "yarkon-park-project",
    partnership: true,
  },
];

export const ACTIVE_PROJECTS = PROJECTS.filter((p) => p.status !== "completed");

/* Completed projects: marketing through Meitar Group completed successfully.
   Entries without a page (href null) are shown as tiles only. */
export const COMPLETED = [
  { slug: "kfar-saba-ben-yehuda-north", city: "כפר סבא" },
  { slug: "metro-raanana", city: "רעננה", name: "מטרו רעננה — תדהר" },
  { name: "מתחם המייסדים, נס ציונה", city: "נס ציונה", image: "/assets/img/projects/ness-ziona/ness-ziona-aerial.jpg", alt: "מבט אווירי על נס ציונה", text: "פרויקט קרקע במתחם המייסדים בנס ציונה." },
  { name: "כפר יונה", city: "כפר יונה", image: "/assets/img/projects/kfar-yona/kfar-yona-aerial.jpg", alt: "מבט אווירי על כפר יונה", text: "פרויקט קרקע בכפר יונה." },
  { href: "/projects/horowitz-park-rehovot/", name: "פארק הורוביץ, רחובות", city: "רחובות", image: "/assets/img/markets/rehovot.jpg", text: "אזור תעסוקה ומסחר מתפתח במערב רחובות." },
];

// Freely licensed photos (Wikimedia Commons, CC BY-SA): the licence requires this credit.
const PHOTO_CREDITS = `<p class="photo-credits">קרדיט צילום: נס ציונה — Amos Meron, <a href="https://commons.wikimedia.org/wiki/File:Ness_Ziona_Center_Aerial_View.jpg" target="_blank" rel="noopener">ויקישיתוף</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>; כפר יונה — Eyalasaf, <a href="https://commons.wikimedia.org/wiki/File:%22%D7%9B%D7%9C_%D7%94%D7%9B%D7%A4%D7%A8%22_-_%D7%9B%D7%A4%D7%A8_%D7%99%D7%95%D7%A0%D7%94_%D7%9E%D7%9E%D7%91%D7%98_%D7%94%D7%A8%D7%97%D7%A4%D7%9F.jpg" target="_blank" rel="noopener">ויקישיתוף</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>; כפר סבא ורעננה — deror_avi, <a href="https://commons.wikimedia.org/wiki/Category:Aerial_photographs_of_Kfar_Saba" target="_blank" rel="noopener">ויקישיתוף</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>. התמונות נחתכו ועובדו.</p>`;

function completedTiles() {
  return COMPLETED.map((c) => {
    const p = c.slug && PROJECTS.find((x) => x.slug === c.slug);
    const href = c.href || (p ? `/projects/${p.slug}/` : null);
    const name = c.name || p.data.name;
    const image = c.image || p.data.image;
    const text = (c.text || p.short) + " השיווק באמצעות קבוצת מיתר הושלם בהצלחה.";
    const tag = href ? "a" : "div";
    return `<${tag} class="project-tile completed"${href ? ` href="${href}"` : ""}>
    <img src="${image}" alt="${esc(c.alt || name)}" loading="lazy">
    <span class="sold-badge">השיווק הושלם בהצלחה</span>
    <div class="meta"><span class="loc">${esc(c.city)}</span><h3>${esc(name)}</h3><p>${esc(text)}</p>${href ? `<span class="more">לעמוד הפרויקט ←</span>` : ""}</div>
  </${tag}>`;
  }).join("\n");
}

const arrow = `<span class="arrow" aria-hidden="true">←</span>`;

const LAW_LINK = `<a href="${LAW_FIRM.url}" target="_blank" rel="noopener">${LAW_FIRM.name}</a>`;

const SCALE_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M5 21h14M4 7h16M7 7l-3 7a3.5 3.5 0 0 0 6 0L7 7zM17 7l-3 7a3.5 3.5 0 0 0 6 0l-3-7z"/></svg>`;

/* Hero badges: the three commitments, visible at first sight */
function heroBadges() {
  return `<div class="hero-badges">
      <a class="hb hb-legal" href="${LAW_FIRM.url}" target="_blank" rel="noopener">${SCALE_ICON}<span><strong>ליווי משפטי עד המפתח</strong> משרד עורכי הדין ${LAW_FIRM.name}</span></a>
      <a class="hb" href="/land-review/"><span><strong>המחיר האטרקטיבי ביותר</strong> התחייבות בכל מתחם</span></a>
      <a class="hb" href="/payment-plan/"><span><strong>פריסה נוחה ל-48 תשלומים</strong> עד 30% מהמחיר, ללא ריבית</span></a>
    </div>`;
}

/* Mandatory disclosure (consumer protection regulations, land not available for building) */
export const NOT_BUILDABLE = "הקרקע אינה זמינה לבנייה";
function disclosureBar() {
  return `<div class="disclosure-bar" role="note"><div class="container">
  <strong>${NOT_BUILDABLE}</strong>
  <span>בהתאם לתקנות הגנת הצרכן, שומה לפי תקן 22 תימסר לעיונכם לפני החתימה.</span>
</div></div>`;
}

/* Short lead form for the home page */
function quickForm() {
  const opts = ACTIVE_PROJECTS.map((p) => `<option value="${esc(p.data.name)}">${esc(p.data.name)}</option>`).join("");
  return `<section class="quick-form-band">
  <div class="container">
    <div class="qf-text"><span class="eyebrow">Get Details</span><h2>רוצים לשמוע על הפרויקטים?</h2><p>השאירו שם וטלפון, ונחזור אליכם בהקדם.</p></div>
    <form class="lead-form quick-form" action="/api/lead" method="post" novalidate>
      <input type="hidden" name="source" value="אתר — טופס מהיר בעמוד הבית">
      <input type="hidden" name="page" value="">
      <div class="visually-hidden" aria-hidden="true"><label>אל תמלאו שדה זה<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
      <label class="visually-hidden" for="qf-name">שם מלא</label><input id="qf-name" type="text" name="name" placeholder="שם מלא" autocomplete="name" required>
      <label class="visually-hidden" for="qf-phone">טלפון</label><input id="qf-phone" type="tel" name="phone" placeholder="טלפון" autocomplete="tel" inputmode="tel" required>
      <label class="visually-hidden" for="qf-project">נושא</label><select id="qf-project" name="project"><option value="">במה אתם מתעניינים?</option>${opts}<option value="בחינת קרקע / הצעה מגורם אחר">בחינת הצעה שקיבלתי</option><option value="פריסת תשלומים">פריסת תשלומים נוחה</option></select>
      <button class="btn btn-gold" type="submit">שליחה</button>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>`;
}

/* Legal accompaniment band */
export function legalBand() {
  return `<section class="legal-band">
  <div class="container reveal">
    <div class="legal-icon">${SCALE_ICON}</div>
    <div class="legal-text">
      <span class="eyebrow">Legal Accompaniment</span>
      <h2>ליווי משפטי צמוד — מהבדיקה הראשונה ועד המפתח</h2>
      <p>כל רוכש דרך קבוצת מיתר מלווה משפטית לאורך כל הדרך על ידי משרד עורכי הדין <strong>${LAW_FIRM.name}</strong>, המתמחה בדיני מקרקעין: בדיקת הקרקע והמסמכים לפני החתימה, ההסכם, הרישום והערת האזהרה — ועד קבלת המפתח.</p>
    </div>
    <a class="btn btn-gold" href="${LAW_FIRM.url}" target="_blank" rel="noopener">לאתר ${LAW_FIRM.name} ${arrow}</a>
  </div>
</section>`;
}

const PARTNERSHIP_SHORT = "הסכמי שיתוף מהגדולים במתחם — יתרון בעת ההפשרה";

/* The two commitments, repeated across the site */
export function promiseStrip() {
  return `<div class="promise-strip"><div class="container">
  <a href="/land-review/"><strong>${PRICE_PROMISE}</strong><span>קיבלתם הצעה על קרקע אחרת? שלחו לנו ונציע מחיר אטרקטיבי יותר ←</span></a>
  <a href="/payment-plan/"><strong>פריסה נוחה?</strong><span>עד 30% ממחיר העסקה ב-48 תשלומים, ללא ריבית וללא הצמדה ←</span></a>
  <a href="${LAW_FIRM.url}" target="_blank" rel="noopener"><strong>ליווי משפטי עד המפתח</strong><span>משרד עורכי הדין ${LAW_FIRM.name}, מומחים בדיני מקרקעין ←</span></a>
</div></div>`;
}

function partnershipBox() {
  return `<section class="section partnership-box">
  <div class="container">
    <div class="advantage reveal">
      <span class="eyebrow">Our Advantage</span>
      <h2>הסכמי שיתוף מהגדולים במתחם — יתרון בעת ההפשרה</h2>
      <p class="lead">לקבוצת מיתר הסכמי שיתוף מהגדולים במתחם. בשלב ההפשרה, כשבעלי הקרקע מתארגנים מול מוסדות התכנון והיזמים, היקף הזכויות המאוגדות הוא יתרון של ממש — והרוכשים דרכנו נהנים ממנו.</p>
      <div class="btn-row"><a class="btn btn-gold" href="#lead">לפרטים על המתחם ${arrow}</a><a class="btn btn-outline" href="/payment-plan/">פריסת תשלומים נוחה</a></div>
    </div>
  </div>
</section>`;
}

export function articleCard(a) {
  return `<a class="article-card" href="/articles/${a.slug}/" data-cat="${esc(a.category)}">
  <div class="thumb"><img src="${a.image}" alt="${esc(a.imageAlt || a.title)}" loading="lazy"></div>
  <div class="body">
    <span class="cat">${esc(a.category)}</span>
    <h3>${esc(a.title)}</h3>
    <p>${esc(a.description)}</p>
    <span class="read">לקריאת המאמר ←</span>
  </div>
</a>`;
}

export function faqItems(items) {
  return `<div class="faq-list">${items
    .map(
      (f) => `<details class="faq-item">
  <summary>${esc(f.q)}</summary>
  <div class="answer"><p>${esc(f.a)}</p>${f.link ? (/^https?:/.test(f.link) ? `<p><a href="${f.link}" target="_blank" rel="noopener">לאתר המשרד ←</a></p>` : `<p><a href="${f.link}">להרחבה ←</a></p>`) : ""}</div>
</details>`,
    )
    .join("\n")}</div>`;
}

export function faqLd(items) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function ctaBand({ title = "שיחה אחת שמסדרת את התמונה", text = "ספרו לנו מה אתם מחפשים. נציג את האפשרויות, את המסמכים ואת הסיכונים — בשקיפות מלאה, ובלי התחייבות. ואנחנו מתחייבים למחיר האטרקטיבי ביותר בכל מתחם.", image = "/assets/img/markets/contact.jpg" } = {}) {
  return `<section class="cta-band" style="background-image:url('${image}')">
  <div class="container reveal">
    <span class="eyebrow both">Private Consultation</span>
    <h2>${title}</h2>
    <p>${text}</p>
    <div class="btn-row" style="justify-content:center">
      <a class="btn btn-gold" href="/contact/">לתיאום שיחת ייעוץ ${arrow}</a>
      <a class="btn btn-ghost" href="${WHATSAPP}" target="_blank" rel="noopener">וואטסאפ</a>
    </div>
  </div>
</section>`;
}

export function leadForm({ project = "", source = "אתר — טופס יצירת קשר", dark = false, compact = false, idp = project ? "-p" : "", message = "במה נוכל לעזור?" } = {}) {
  return `<form class="form-card lead-form" action="/api/lead" method="post" novalidate>
  <input type="hidden" name="source" value="${esc(source)}">
  <input type="hidden" name="project" value="${esc(project)}">
  <input type="hidden" name="page" value="">
  <div class="visually-hidden" aria-hidden="true"><label>אל תמלאו שדה זה<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <div class="form-grid">
    <div><label for="f-name${idp}">שם מלא</label><input id="f-name${idp}" type="text" name="name" autocomplete="name" required></div>
    <div><label for="f-phone${idp}">טלפון</label><input id="f-phone${idp}" type="tel" name="phone" autocomplete="tel" inputmode="tel" required></div>
    ${compact ? "" : `<div class="full"><label for="f-email${idp}">דוא״ל</label><input id="f-email${idp}" type="email" name="email" autocomplete="email"></div>
    <div class="full"><label for="f-msg${idp}">${message}</label><textarea id="f-msg${idp}" name="message"></textarea></div>`}
    <div class="full checkbox-row"><input id="f-consent${idp}" type="checkbox" name="consent" value="yes"><label for="f-consent${idp}" style="font-weight:500;margin:0">אני מאשר/ת קבלת עדכונים ומידע על פרויקטים מקבוצת מיתר</label></div>
    <div class="full"><button class="btn btn-gold" type="submit" style="width:100%">שליחה — נחזור אליכם בהקדם</button>
    <p class="form-status" role="status" aria-live="polite"></p></div>
  </div>
</form>`;
}

/* ---------------- Home ---------------- */
export function homeBody({ articles, faq }) {
  const featured = ["land-investment-guide", "reparcellation-ichud-vechaluka", "tama-70-metro"].map((s) => articles.find((a) => a.slug === s)).filter(Boolean);
  const homeFaq = [];
  for (const cat of faq) homeFaq.push(...cat.items.slice(0, 1));
  const projectTiles = ACTIVE_PROJECTS.map(
    (p) => `<a class="project-tile" href="/projects/${p.slug}/">
    <img src="${p.data.image}" alt="${esc(p.data.imageAlt)}" loading="lazy">
    <div class="meta">
      <span class="loc">${esc(p.city)}</span>
      <h3>${esc(p.data.name)}</h3>
      <p>${esc(p.short)}</p>${p.partnership ? `\n      <p class="tile-flag">${PARTNERSHIP_SHORT}</p>` : ""}
      <p class="tile-disclosure">${NOT_BUILDABLE}</p>
      <span class="more">לעמוד הפרויקט ←</span>
    </div>
  </a>`,
  ).join("\n");

  return `<section class="hero hero-full center" style="background-image:url('/assets/img/projects/metropark-petach-tikva/aerial-view-yarkon-park-complex.png')">
  <div class="container hero-anim">
    <span class="eyebrow both">Meitar Real Estate &amp; Investments</span>
    <h1>קבוצת מיתר</h1>
    <p class="hero-sub">קרקעות להשקעה בישראל, בשקיפות מלאה</p>
    <p>קרקעות פרטיות בטאבו באזורי ביקוש במרכז הארץ — עם מסמכי תכנון פתוחים, גילוי נאות ובדיקת נאותות משפטית לכל פרויקט.</p>
    <div class="btn-row">
      <a class="btn btn-gold" href="/projects/">לפרויקטים שלנו ${arrow}</a>
      <a class="btn btn-ghost" href="/payment-plan/">פריסה נוחה ללא ריבית</a>
    </div>
    ${heroBadges()}
    <p class="hero-disclosure">הקרקעות המשווקות אינן זמינות לבנייה</p>
  </div>
  <span class="hero-scroll" aria-hidden="true"></span>
</section>

<section class="trust-strip" aria-label="למה קבוצת מיתר">
  <div class="container reveal-stagger">
    <a class="trust-item" href="/land-review/"><div class="k">המחיר האטרקטיבי ביותר</div><div class="v">התחייבות למחיר האטרקטיבי ביותר בכל מתחם</div></a>
    <a class="trust-item" href="/payment-plan/"><div class="k">פריסה נוחה</div><div class="v">עד 30% מהמחיר ב-48 תשלומים, ללא ריבית וללא הצמדה</div></a>
    <a class="trust-item" href="${LAW_FIRM.url}" target="_blank" rel="noopener"><div class="k">ליווי משפטי עד המפתח</div><div class="v">משרד עורכי הדין ${LAW_FIRM.name}</div></a>
    <div class="trust-item"><div class="k">קרקע פרטית בטאבו</div><div class="v">קרקע רשומה באזורי ביקוש, עם מסמכים פתוחים לבדיקה</div></div>
  </div>
</section>

${quickForm()}

${legalBand()}

<section class="section section-alt" id="projects">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Now Marketing</span>
      <h2>פרויקטים בשיווק</h2>
      <p>קרקעות פרטיות באזורי ביקוש במרכז הארץ, בשלבי תכנון מוקדמים — עם מסמכים, נתונים וגילוי נאות מלא בכל עמוד פרויקט.</p>
    </div>
    <div class="project-grid reveal-stagger">
${projectTiles}
    </div>
    <div class="section-head reveal" style="margin:90px 0 40px">
      <span class="eyebrow">Track Record</span>
      <h2>פרויקטים ששיווקם הושלם בהצלחה</h2>
    </div>
    <div class="project-grid reveal-stagger">
${completedTiles()}
    </div>
    ${PHOTO_CREDITS}
    <p class="center mt-40"><a class="btn btn-outline" href="/projects/">לכל הפרויקטים ${arrow}</a></p>
  </div>
</section>

${guidesBand()}

<section class="section">
  <div class="container split">
    <div class="reveal">
      <span class="eyebrow">Who We Are</span>
      <h2>השקעה בקרקע, עם התמונה המלאה</h2>
      <p class="lead">קבוצת מיתר משווקת ומלווה השקעות בקרקעות פרטיות בטאבו באזורי ביקוש בישראל — מהבדיקה הראשונה ועד אחרי החתימה.</p>
      <p>הצוות שלנו כולל מנהלי פרויקטים, מתאמים, אנשי מכירות ויועצים משפטיים. אנחנו מאמינים שהחלטת השקעה טובה נשענת על מידע מלא: מסמכי תכנון, חוות דעת שמאיות, לוחות זמנים מציאותיים והצגה כנה של הסיכונים — לא על הבטחות.</p>
      <hr class="rule">
      <a class="link-arrow" href="/about/">הכירו את הקבוצה ←</a>
    </div>
    <div class="split-media reveal"><img src="/assets/img/markets/about.jpg" alt="משרדי קבוצת מיתר" loading="lazy"></div>
  </div>
</section>

<section class="section section-dark benefits">
  <div class="container">
    <div class="section-head center reveal">
      <span class="eyebrow both">Only at Meitar</span>
      <h2>שלוש התחייבויות שלא תמצאו במקום אחר</h2>
    </div>
    <div class="benefit-grid reveal-stagger">
      <a class="benefit" href="/land-review/">
        <span class="big">המחיר<br>האטרקטיבי ביותר</span>
        <h3>${PRICE_PROMISE}</h3>
        <p>קיבלתם הצעה על קרקע במתחם שבו אנו פועלים? שלחו אותה לדרור — ונציע לכם מחיר אטרקטיבי יותר. אפשר גם להתייעץ איתנו על כל קרקע שבחנתם בעבר או שאתם בוחנים עכשיו.</p>
        <span class="more">לבחינת קרקע ←</span>
      </a>
      <a class="benefit" href="/payment-plan/">
        <span class="big">48<small> תשלומים</small></span>
        <h3>עד 30% מהמחיר · 0% ריבית · ללא הצמדה</h3>
        <p>קבוצת מיתר מאפשרת לכל רוכש לפרוס עד 30% ממחיר העסקה ל-48 תשלומים נוחים — ישירות מול מיתר, ללא בנקים וללא גורם נוסף, ובאישור מיידי.</p>
        <span class="more">כמה שווה ההטבה? ←</span>
      </a>
      <a class="benefit" href="${LAW_FIRM.url}" target="_blank" rel="noopener">
        <span class="big">ליווי משפטי<br>עד המפתח</span>
        <h3>משרד עורכי הדין ${LAW_FIRM.name}</h3>
        <p>כל רוכש מלווה משפטית — מהבדיקות שלפני החתימה ועד קבלת המפתח — על ידי משרד עורכי הדין ${LAW_FIRM.name}, המתמחה בדיני מקרקעין.</p>
        <span class="more">לאתר ${LAW_FIRM.name} ←</span>
      </a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head center reveal">
      <span class="eyebrow both">Our Principles</span>
      <h2>העקרונות שמנחים אותנו</h2>
      <p>כך אנחנו בוחרים פרויקטים, וכך אנחנו עובדים עם כל לקוח.</p>
    </div>
    <div class="values reveal-stagger">
      <div class="value"><span class="num">01</span><h3>שקיפות מלאה</h3><p>נתוני תכנון, חוות דעת ומסמכים — מוצגים כפי שהם, כולל מה שעדיין לא ידוע.</p></div>
      <div class="value"><span class="num">02</span><h3>בדיקת נאותות</h3><p>כל פרויקט עובר בדיקה משפטית לפני שהוא מוצג ללקוחותינו.</p></div>
      <div class="value"><span class="num">03</span><h3>מיקום ותכנון</h3><p>אנו מתמקדים באזורי ביקוש ובתוכניות ארציות ומקומיות שמקודמות בפועל.</p></div>
      <div class="value"><span class="num">04</span><h3>גילוי נאות</h3><p>אין הבטחות לתשואה או למועדים. אנחנו מציגים סיכון לצד הזדמנות.</p></div>
      <div class="value"><span class="num">05</span><h3>התאמה אישית</h3><p>ההשקעה הנכונה תלויה ביעדים, בטווח הזמן ובנזילות שלכם — ולכן מתחילים בשיחה.</p></div>
      <div class="value"><span class="num">06</span><h3>ליווי מתמשך</h3><p>אנחנו זמינים גם אחרי החתימה, עם עדכונים על התקדמות התכנון.</p></div>
    </div>
  </div>
</section>

<section class="section section-dark">
  <div class="container">
    <div class="section-head center reveal">
      <span class="eyebrow both">The Process</span>
      <h2>איך נראה תהליך העבודה איתנו</h2>
      <p>ארבעה שלבים ברורים — בלי לחץ ובלי הפתעות.</p>
    </div>
    <div class="steps reveal-stagger">
      <div class="step"><span class="dot">1</span><h3>שיחת היכרות</h3><p>מבינים את היעדים, את טווח ההשקעה ואת הצרכים שלכם.</p></div>
      <div class="step"><span class="dot">2</span><h3>הצגת אפשרויות</h3><p>פרויקטים מתאימים, עם מסמכי תכנון, נתונים והסיכונים הרלוונטיים.</p></div>
      <div class="step"><span class="dot">3</span><h3>בדיקה ועיון</h3><p>זמן לבדוק את המסמכים, גם עם עורך דין ושמאי מטעמכם.</p></div>
      <div class="step"><span class="dot">4</span><h3>חתימה וליווי</h3><p>ליווי משפטי עד המפתח על ידי ${LAW_LINK}, רישום, הערת אזהרה ועדכונים שוטפים.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Knowledge Center</span>
      <h2>מרכז הידע של מיתר</h2>
      <p>מדריכים מעמיקים על השקעה בקרקע, תכנון ובנייה, מיסוי ושמאות — כדי שתגיעו לכל החלטה עם התמונה המלאה.</p>
    </div>
    <div class="article-grid reveal-stagger">
${featured.map(articleCard).join("\n")}
    </div>
    <p class="center mt-40"><a class="btn btn-outline" href="/articles/">לכל ${articles.length} המאמרים ${arrow}</a></p>
  </div>
</section>

<section class="section section-alt">
  <div class="container narrow">
    <div class="section-head center reveal">
      <span class="eyebrow both">FAQ</span>
      <h2>שאלות נפוצות</h2>
    </div>
    <div class="reveal">${faqItems(homeFaq)}</div>
    <p class="center mt-40"><a class="link-arrow" href="/faq/">לכל השאלות והתשובות ←</a></p>
  </div>
</section>

${ctaBand()}
<script>(function(){var m={${PROJECTS.map((p) => `"${p.oldAnchor}":"/projects/${p.slug}/"`).join(",")}};var h=location.hash.slice(1);if(m[h])location.replace(m[h]);})();</script>`;
}

/* ---------------- About ---------------- */
export function aboutBody() {
  return `<section class="hero page-hero" style="background-image:url('/assets/img/markets/about.jpg')">
  <div class="container">
    ${breadcrumbHtml([["/", "דף הבית"], ["/about/", "אודות"]])}
    <span class="eyebrow">About Meitar</span>
    <h1>אודות קבוצת מיתר</h1>
    <p>שיווק וליווי השקעות בקרקעות פרטיות בישראל.</p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">
      <span class="eyebrow">Our Story</span>
      <h2>מי אנחנו</h2>
      <p class="lead">קבוצת מיתר עוסקת בשיווק ובליווי השקעות בקרקעות פרטיות בטאבו באזורי ביקוש בישראל, בשלבי תכנון מוקדמים.</p>
      <p>אנו מציגים כל פרויקט עם מסמכי התכנון, חוות הדעת השמאיות ולוחות הזמנים המשוערים — לצד גילוי נאות מלא על הסיכונים. חלק מהפרויקטים משווקים על ידינו בבלעדיות.</p>
      <p>צוות החברה כולל מנהלי פרויקטים, מתאמים, אנשי מכירות ויועצים משפטיים, בעלי ניסיון רב בשיווק ובייעוץ השקעות נדל״ן, המעניקים מעטפת עסקית ומשפטית ללקוחות החברה.</p>
    </div>
    <div class="split-media reveal"><img src="/assets/img/projects/metropark-petach-tikva/tod-concept-rendering.jpg" alt="הדמיית מתחם מטרו בפתח תקווה" loading="lazy"></div>
  </div>
</section>

<section class="section section-alt">
  <div class="container narrow center reveal">
    <span class="eyebrow both">Our Promise</span>
    <p class="quote-block">השקעה טובה מתחילה במידע מלא. לכן אנחנו מציגים כל פרויקט עם המסמכים, הנתונים והסיכונים שלו — ומשאירים לכם את הזמן לבדוק.</p>
  </div>
</section>

${legalBand()}
${ctaBand({ title: "נשמח להכיר", text: "שיחה קצרה תבהיר אילו מהפרויקטים שלנו מתאימים ליעדים שלכם." })}`;
}

/* ---------------- Contact ---------------- */
export function contactBody() {
  return `<section class="hero page-hero" style="background-image:url('/assets/img/markets/contact.jpg')">
  <div class="container">
    ${breadcrumbHtml([["/", "דף הבית"], ["/contact/", "צור קשר"]])}
    <span class="eyebrow">Contact</span>
    <h1>דברו איתנו</h1>
    <p>השאירו פרטים ונחזור אליכם לשיחת היכרות — בלי התחייבות.</p>
  </div>
</section>

<section class="section section-alt">
  <div class="container split" style="align-items:start">
    <div class="reveal">${leadForm()}</div>
    <div class="reveal">
      <span class="eyebrow">Get In Touch</span>
      <h2>פרטי התקשרות</h2>
      <p>אפשר גם להתקשר, לשלוח וואטסאפ או לקבוע פגישה במשרדנו.</p>
      <ul class="contact-list" style="margin-top:34px">
        <li><span class="ic" aria-hidden="true">☏</span><div><div class="k">טלפון ווואטסאפ</div><a class="v" href="tel:${PHONE_INTL}" dir="ltr">${PHONE}</a></div></li>
        <li><span class="ic" aria-hidden="true">✆</span><div><div class="k">וואטסאפ</div><a class="v" href="${WHATSAPP}" target="_blank" rel="noopener">שליחת הודעה</a></div></li>
        <li><span class="ic" aria-hidden="true">✉</span><div><div class="k">דוא״ל</div><a class="v" href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a></div></li>
        <li><span class="ic" aria-hidden="true">⌖</span><div><div class="k">משרדים</div><span class="v">${ADDRESS}</span></div></li>
      </ul>
    </div>
  </div>
</section>`;
}

/* ---------------- Projects ---------------- */
export function projectsHubBody() {
  return `<section class="hero page-hero" style="background-image:url('/assets/img/projects/metropark-petach-tikva/aerial-view-yarkon-park-complex.png')">
  <div class="container">
    ${breadcrumbHtml([["/", "דף הבית"], ["/projects/", "פרויקטים"]])}
    <span class="eyebrow">Projects</span>
    <h1>פרויקטים בישראל</h1>
    <p>קרקעות פרטיות בטאבו באזורי ביקוש במרכז הארץ, בשלבי תכנון מוקדמים.</p>
  </div>
</section>
${promiseStrip()}
${legalBand()}
<section class="section">
  <div class="container">
    <div class="section-head reveal" style="margin:0 0 40px">
      <span class="eyebrow">Now Marketing</span>
      <h2>פרויקטים בשיווק</h2>
    </div>
    <div class="project-grid reveal-stagger">
${ACTIVE_PROJECTS.map(
  (p) => `<a class="project-tile" href="/projects/${p.slug}/">
    <img src="${p.data.image}" alt="${esc(p.data.imageAlt)}" loading="lazy">
    <div class="meta"><span class="loc">${esc(p.city)}</span><h3>${esc(p.data.name)}</h3><p>${esc(p.short)}</p>${p.partnership ? `<p class="tile-flag">${PARTNERSHIP_SHORT}</p>` : ""}<p class="tile-disclosure">${NOT_BUILDABLE}</p><span class="more">לעמוד הפרויקט ←</span></div>
  </a>`,
).join("\n")}
    </div>
    <div class="section-head reveal" style="margin:90px 0 40px">
      <span class="eyebrow">Completed</span>
      <h2>פרויקטים שהושלמו</h2>
      <p>פרויקטים ששיווקם באמצעות קבוצת מיתר הושלם בהצלחה.</p>
    </div>
    <div class="project-grid reveal-stagger">
${completedTiles()}
    </div>
    ${PHOTO_CREDITS}
    <div class="note mt-40">הפרויקטים מוצגים לצורך היכרות ראשונית. הקרקעות אינן זמינות לבנייה במצבן הנוכחי, והתקדמות התכנון תלויה במוסדות התכנון. לפני כל החלטה מומלץ להיוועץ בעורך דין ובשמאי מטעמכם. רוצים להבין את המונחים? קראו את <a href="/articles/land-investment-guide/">המדריך להשקעה בקרקע</a>.</div>
  </div>
</section>
${ctaBand()}`;
}

function completedNote(d) {
  return `<section class="section section-dark" id="lead">
  <div class="container center reveal" style="max-width:760px">
    <span class="eyebrow both">Completed</span>
    <h2>השיווק הושלם בהצלחה</h2>
    <p>קבוצת מיתר השלימה בהצלחה את שיווק ${esc(d.name)}, והפרויקט אינו משווק עוד באמצעותנו. תודה לכל המשקיעים שבחרו להצטרף.</p>
    <div class="btn-row" style="justify-content:center;margin-top:28px">
      <a class="btn btn-gold" href="/projects/">לפרויקטים בשיווק ${arrow}</a>
      <a class="btn btn-ghost" href="/contact/">לתיאום שיחה</a>
    </div>
  </div>
</section>`;
}

export function projectBody(p, body, related) {
  const d = p.data;
  const done = p.status === "completed";
  const pills = done ? ["השיווק הושלם בהצלחה", ...d.pills] : d.pills;
  return `<section class="hero page-hero" style="background-image:url('${d.image}')">
  <div class="container">
    ${breadcrumbHtml([["/", "דף הבית"], ["/projects/", "פרויקטים"], [`/projects/${p.slug}/`, d.name]])}
    <span class="eyebrow">${esc(p.city)}</span>
    <h1>${esc(d.name)}</h1>
    <p>${esc(d.sub)}</p>
    <div class="pills">${pills.map((x) => `<span class="pill">${esc(x)}</span>`).join("")}</div>
    ${done ? "" : `<div class="btn-row hero-actions"><a class="btn btn-gold" href="#lead">לקבלת פרטים ${arrow}</a><a class="btn btn-ghost btn-finance" href="/payment-plan/">פריסת תשלומים נוחה</a></div>${heroBadges()}`}
  </div>
</section>
${disclosureBar()}
<div class="project-ref"><div class="container">${esc(d.ref)}</div></div>
${done ? "" : promiseStrip()}
${done ? "" : legalBand()}
${!done && p.partnership ? partnershipBox() : ""}
<div class="legacy project-body">
${body}
</div>
${creditHtml(d.image) ? `<div class="container">${creditHtml(d.image)}</div>` : ""}
${done ? completedNote(d) : `<section class="section section-dark" id="lead">
  <div class="container split" style="align-items:start">
    <div class="reveal">
      <span class="eyebrow">Request Details</span>
      <h2>לקבלת מסמכי הפרויקט ופרטים נוספים</h2>
      <p>השאירו פרטים ונציג מטעמנו יחזור אליכם עם מסמכי התכנון, חוות הדעת והמחירים העדכניים של ${esc(d.name)}.</p>
      <p class="gold-note">${PRICE_PROMISE}. קיבלתם הצעה אחרת במתחם? <a href="/land-review/">שלחו לנו ←</a></p>
      <p class="gold-note">ליווי משפטי עד המפתח: משרד עורכי הדין ${LAW_LINK}.</p>
      <div class="btn-row" style="margin-top:28px">
        <a class="btn btn-whatsapp" href="${waLink(`שלום, אשמח לקבל פרטים על ${d.name}`)}" target="_blank" rel="noopener">וואטסאפ: <span dir="ltr">${WHATSAPP_NUMBER}</span></a>
        <a class="btn btn-ghost" href="tel:${PHONE_INTL}">התקשרו: <span dir="ltr">${PHONE}</span></a>
      </div>
      <a class="finance-cta" href="/payment-plan/"><strong>רוצים פריסה נוחה?</strong> עד 30% ממחיר העסקה ב-48 תשלומים, ללא ריבית וללא הצמדה ←</a>
    </div>
    <div class="reveal">${leadForm({ project: d.name, source: "אתר — עמוד פרויקט", compact: true })}</div>
  </div>
</section>`}
<section class="section">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">Read More</span><h2>מאמרים רלוונטיים</h2></div>
    <div class="article-grid reveal-stagger">${related.map(articleCard).join("\n")}</div>
  </div>
</section>`;
}

/* ---------------- Land review (בחינת קרקע) ---------------- */
export const LAND_REVIEW_FAQ = [
  { q: "על אילו קרקעות אפשר להתייעץ עם קבוצת מיתר?", a: "על כל קרקע שבחנתם בעבר או שאתם בוחנים עכשיו — גם אם ההצעה הגיעה מגורם אחר. נעבור איתכם על המצב התכנוני, הרישום והזכויות, המחיר ביחס למתחם והסיכונים, ונגיד לכם מה אנחנו רואים." },
  { q: "מה המשמעות של ההתחייבות למחיר האטרקטיבי ביותר במתחם?", a: "קבוצת מיתר מתחייבת למחיר האטרקטיבי ביותר בכל מתחם שבו היא פועלת. קיבלתם הצעה על קרקע באותו מתחם? שלחו לנו את ההצעה, ואנחנו מתחייבים להציע לכם מחיר אטרקטיבי יותר. ההתחייבות כפופה לבדיקת ההצעה ולתנאי הסכם הרכישה." },
  { q: "איך שולחים הצעה שקיבלתי?", a: "אפשר למלא את הטופס בעמוד בחינת הקרקע, או לשלוח את ההצעה ישירות לדרור בדוא״ל dror@meitargroup.co.il — רצוי עם מסמך ההצעה, פרטי הקרקע (עיר, מתחם, גוש וחלקה) והמחיר שהוצע לכם." },
  { q: "האם הבחינה מחייבת אותי לרכוש דרך מיתר?", a: "לא. הבחינה וההתייעצות אינן מחייבות אתכם בדבר. המטרה היא שתקבלו החלטה עם התמונה המלאה." },
];

export function landReviewBody() {
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent("בקשה לבחינת הצעה לקרקע")}&body=${encodeURIComponent("שלום דרור,\n\nקיבלתי הצעה לקרקע ואשמח שתבחנו אותה:\n\nשם מלא:\nטלפון:\nמיקום הקרקע (עיר / מתחם / גוש וחלקה):\nהמחיר שהוצע לי:\nהגורם שהציע:\n\n(מצרף/ת את מסמך ההצעה)\n")}`;
  return `<section class="hero page-hero" style="background-image:url('/assets/img/israel/route-57-kfar-yona.jpg')">
  <div class="container">
    ${breadcrumbHtml([["/", "דף הבית"], ["/land-review/", "בחינת קרקע"]])}
    <span class="eyebrow">Land Review</span>
    <h1>קיבלתם הצעה לקרקע? נבחן אותה בשבילכם</h1>
    <p>התייעצו איתנו על כל קרקע שבחנתם בעבר או שאתם בוחנים עכשיו. ואם היא במתחם שבו אנו פועלים — אנחנו מתחייבים להציע לכם מחיר אטרקטיבי יותר.</p>
    <div class="btn-row hero-actions"><a class="btn btn-gold" href="#review-form">שליחת ההצעה לבחינה ${arrow}</a><a class="btn btn-ghost" href="${mail}">שליחה במייל לדרור</a></div>
    ${heroBadges()}
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="price-promise reveal">
      <span class="eyebrow both">Our Commitment</span>
      <h2>${PRICE_PROMISE}</h2>
      <p class="lead">זו לא סיסמה. קיבלתם הצעה על קרקע במתחם שבו קבוצת מיתר פועלת? שלחו אותה לדרור — ואנחנו מתחייבים להציע לכם מחיר אטרקטיבי יותר.</p>
      <div class="btn-row" style="justify-content:center"><a class="btn btn-gold" href="#review-form">שלחו את ההצעה ${arrow}</a><a class="btn btn-outline" href="/payment-plan/">ומה עם פריסת תשלומים?</a></div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="section-head center reveal">
      <span class="eyebrow both">What We Check</span>
      <h2>מה נבחן איתכם</h2>
      <p>כל קרקע — גם כזו שלא שיווקנו. נעבור איתכם על השאלות החשובות לפני שמחליטים.</p>
    </div>
    <div class="values reveal-stagger">
      <div class="value"><span class="num">01</span><h3>המחיר ביחס למתחם</h3><p>האם המחיר שהוצע לכם הוגן ביחס למתחם, ומה אנחנו יכולים להציע במקומו.</p></div>
      <div class="value"><span class="num">02</span><h3>מצב תכנוני</h3><p>אילו תכניות חלות על הקרקע, מה מקודם בפועל ובאיזה שלב.</p></div>
      <div class="value"><span class="num">03</span><h3>רישום וזכויות</h3><p>קרקע בטאבו, בעלות במושע, הערות אזהרה ומה בדיוק נרכש.</p></div>
      <div class="value"><span class="num">04</span><h3>הסכמים והתחייבויות</h3><p>מה כתוב בהסכם, אילו תשלומים נלווים צפויים ומי הצד שמולכם.</p></div>
      <div class="value"><span class="num">05</span><h3>מיסוי ועלויות</h3><p>מס רכישה, היטל השבחה ועלויות נוספות שכדאי להביא בחשבון.</p></div>
      <div class="value"><span class="num">06</span><h3>סיכונים ולוחות זמנים</h3><p>מה עלול לעכב את התכנון, ומה טווח הזמן הסביר להשקעה.</p></div>
    </div>
  </div>
</section>

<section class="section section-dark">
  <div class="container">
    <div class="section-head center reveal">
      <span class="eyebrow both">How It Works</span>
      <h2>שלושה צעדים פשוטים</h2>
    </div>
    <div class="steps three reveal-stagger">
      <div class="step"><span class="dot">1</span><h3>שולחים את ההצעה</h3><p>בטופס או במייל לדרור — עם פרטי הקרקע, המחיר ומסמך ההצעה אם יש.</p></div>
      <div class="step"><span class="dot">2</span><h3>אנחנו בוחנים</h3><p>בודקים את הקרקע, את המתחם ואת התנאים שהוצעו לכם.</p></div>
      <div class="step"><span class="dot">3</span><h3>מקבלים תשובה והצעה</h3><p>חוזרים אליכם עם התמונה המלאה — ועם הצעה אטרקטיבית יותר במתחמים שבהם אנו פועלים.</p></div>
    </div>
  </div>
</section>

<section class="section" id="review-form">
  <div class="container split" style="align-items:start">
    <div class="reveal">
      <span class="eyebrow">Send Your Offer</span>
      <h2>שלחו לנו את הקרקע שבחנתם</h2>
      <p>מלאו את הפרטים ונחזור אליכם. מעדיפים לצרף את מסמך ההצעה? שלחו אותה ישירות לדרור במייל.</p>
      <ul class="contact-list">
        <li><span class="ic" aria-hidden="true">✉</span><div><div class="k">דרור — בחינת הצעות</div><a class="v" href="${mail}" dir="ltr">${EMAIL}</a></div></li>
        <li><span class="ic" aria-hidden="true">☏</span><div><div class="k">טלפון ווואטסאפ</div><a class="v" href="tel:${PHONE_INTL}" dir="ltr">${PHONE}</a></div></li>
      </ul>
      <a class="btn btn-outline" href="${mail}" style="margin-top:12px">שליחת ההצעה במייל לדרור</a>
    </div>
    <div class="reveal">
<form class="form-card lead-form" action="/api/lead" method="post" novalidate data-mailto="${EMAIL}" data-mail-subject="בקשה לבחינת הצעה לקרקע">
  <input type="hidden" name="source" value="אתר — בחינת קרקע">
  <input type="hidden" name="project" value="בחינת קרקע / הצעה מגורם אחר">
  <input type="hidden" name="page" value="">
  <div class="visually-hidden" aria-hidden="true"><label>אל תמלאו שדה זה<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <div class="form-grid">
    <div><label for="lr-name">שם מלא</label><input id="lr-name" type="text" name="name" autocomplete="name" required></div>
    <div><label for="lr-phone">טלפון</label><input id="lr-phone" type="tel" name="phone" autocomplete="tel" inputmode="tel" required></div>
    <div class="full"><label for="lr-email">דוא״ל</label><input id="lr-email" type="email" name="email" autocomplete="email"></div>
    <div class="full"><label for="lr-loc">מיקום הקרקע (עיר / מתחם / גוש וחלקה)</label><input id="lr-loc" type="text" name="land_location" data-label="מיקום הקרקע"></div>
    <div><label for="lr-price">המחיר שהוצע לכם</label><input id="lr-price" type="text" name="offer_price" data-label="המחיר שהוצע" inputmode="numeric"></div>
    <div><label for="lr-by">מי הציע?</label><input id="lr-by" type="text" name="offer_by" data-label="הגורם המציע"></div>
    <div class="full"><label for="lr-msg">פרטים נוספים</label><textarea id="lr-msg" name="message"></textarea></div>
    <div class="full checkbox-row"><input id="lr-consent" type="checkbox" name="consent" value="yes"><label for="lr-consent" style="font-weight:500;margin:0">אני מאשר/ת קבלת עדכונים ומידע על פרויקטים מקבוצת מיתר</label></div>
    <div class="full"><button class="btn btn-gold" type="submit" style="width:100%">שליחה לבחינה</button>
    <p class="form-status" role="status" aria-live="polite"></p></div>
  </div>
</form>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container narrow">
    <div class="section-head center reveal"><span class="eyebrow both">FAQ</span><h2>שאלות על בחינת קרקע</h2></div>
    <div class="reveal">${faqItems(LAND_REVIEW_FAQ)}</div>
    <div class="note mt-40">ההתחייבות למחיר אטרקטיבי יותר חלה על קרקעות במתחמים שבהם קבוצת מיתר פועלת, בכפוף לבדיקת ההצעה ולתנאי הסכם הרכישה. הבחינה וההתייעצות אינן מהוות ייעוץ משפטי, שמאי או ייעוץ השקעות; לפני כל החלטה מומלץ להיוועץ בעורך דין ובשמאי מטעמכם.</div>
  </div>
</section>
${ctaBand({ title: "יש לכם הצעה ביד? בואו נדבר", text: `${PRICE_PROMISE}. שלחו לנו את ההצעה — ונחזור אליכם עם התמונה המלאה.` })}`;
}

/* ---------------- Payment plan (פריסת תשלומים) ---------------- */
export const FINANCING_FAQ = [
  { q: "איזה חלק מהמחיר אפשר לפרוס?", a: "קבוצת מיתר מאפשרת לכל רוכש לפרוס עד 30% ממחיר העסקה ל-48 תשלומים. את יתרת המחיר משלמים במועדים שנקבעים בהסכם הרכישה." },
  { q: "האם יש ריבית או הצמדה על הפריסה?", a: "לא. הפריסה היא ללא ריבית וללא הצמדה למדד — אתם משלמים בדיוק את הסכום שנפרס, בעד 48 תשלומים." },
  { q: "האם צריך אישור מהבנק?", a: "לא. הפריסה נעשית ישירות מול קבוצת מיתר, ללא מעורבות בנקים או כל גורם אחר, ובאישור מיידי." },
  { q: "כמה שווה ההטבה בפועל?", a: "שווי ההטבה הוא הריבית וההצמדה שהייתם משלמים על הלוואה רגילה באותו סכום ולאותה תקופה. למשל, בקרקע של 250,000 ש״ח אפשר לפרוס 75,000 ש״ח ל-48 תשלומים של כ-1,563 ש״ח — בדיוק 75,000 ש״ח. אותה הלוואה בבנק, בריבית שנתית של 6% ובהצמדה של 2.5% לשנה, הייתה עולה כ-89,000 ש״ח. כלומר כ-14,000 ש״ח שנשארים אצלכם בכיס. המספרים להמחשה בלבד; את החישוב לעסקה שלכם אפשר לעשות במחשבון בעמוד פריסת התשלומים." },
  { q: "האם הפריסה אפשרית בכל הפרויקטים?", a: "הפריסה ניתנת לרוכשים בפרויקטים שקבוצת מיתר משווקת, בכפוף להסכם הרכישה ולתנאיו. נשמח לפרט בשיחה." },
];

export function financingBody() {
  return `<section class="hero page-hero finance-hero" style="background-image:url('/assets/img/projects/metropark-petach-tikva/aerial-view-yarkon-park-complex.png')">
  <div class="container">
    ${breadcrumbHtml([["/", "דף הבית"], ["/payment-plan/", "פריסת תשלומים"]])}
    <span class="eyebrow">Payment Plan</span>
    <h1>פריסה נוחה ל-48 תשלומים. 0% ריבית. 0% הצמדה.</h1>
    <p>קבוצת מיתר מאפשרת לכל רוכש לפרוס עד 30% ממחיר העסקה ל-48 תשלומים נוחים — ישירות מול מיתר, ללא בנקים וללא שום גורם נוסף, ובאישור מיידי.</p>
    <div class="btn-row hero-actions"><a class="btn btn-gold" href="#calc">כמה זה שווה לי? ${arrow}</a><a class="btn btn-ghost" href="#finance-form">אני רוצה פריסה נוחה</a></div>
    ${heroBadges()}
  </div>
</section>

<section class="finance-figures">
  <div class="container reveal-stagger">
    <div class="fig"><span class="n">30%</span><span class="l">מהמחיר בפריסה</span></div>
    <div class="fig"><span class="n">0%</span><span class="l">ריבית</span></div>
    <div class="fig"><span class="n">0%</span><span class="l">הצמדה למדד</span></div>
    <div class="fig"><span class="n">48</span><span class="l">תשלומים נוחים</span></div>
    <div class="fig"><span class="n">מיידי</span><span class="l">אישור, ללא בנקים</span></div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">
      <span class="eyebrow">An Exceptional Benefit</span>
      <h2>הטבה שאין לה מקבילה בשוק</h2>
      <p class="lead">הלוואה רגילה עולה כסף: ריבית, הצמדה, עמלות, ניירת ושבועות של המתנה לאישור. אצלנו כל אלה פשוט לא קיימים.</p>
      <ul class="check-list">
        <li><strong>ללא ריבית</strong> — מחזירים בדיוק את מה שקיבלתם.</li>
        <li><strong>ללא הצמדה</strong> — גם אם המדד עולה, התשלום שלכם לא משתנה.</li>
        <li><strong>ללא בנקים וללא אף גורם</strong> — ישירות מול קבוצת מיתר.</li>
        <li><strong>אישור מיידי</strong> — בלי תהליך חיתום ובלי המתנה.</li>
        <li><strong>עד 48 תשלומים</strong> — פריסה נוחה שמשאירה לכם נזילות.</li>
      </ul>
    </div>
    <div class="value-example reveal">
      <span class="eyebrow">Real Example</span>
      <h3>קניתם קרקע ב-250,000 ש״ח</h3>
      <dl>
        <div><dt>בפריסה (30%)</dt><dd>75,000 ש״ח</dd></div>
        <div><dt>תשלום חודשי (48 תשלומים)</dt><dd>כ-1,563 ש״ח</dd></div>
        <div><dt>סה״כ תשלמו</dt><dd>75,000 ש״ח בדיוק</dd></div>
        <div><dt>אותה הלוואה בבנק — תשלום חודשי*</dt><dd>כ-1,854 ש״ח</dd></div>
        <div><dt>אותה הלוואה בבנק — סה״כ החזר*</dt><dd>כ-89,000 ש״ח</dd></div>
        <div class="total"><dt>נשאר אצלכם בכיס</dt><dd>כ-14,000 ש״ח</dd></div>
      </dl>
      <p class="small">* להמחשה: הלוואה בלוח שפיצר בריבית שנתית של 6% ובהצמדה של 2.5% לשנה. התנאים בפועל משתנים מגוף לגוף.</p>
    </div>
  </div>
</section>

<section class="section section-dark" id="calc">
  <div class="container">
    <div class="section-head center reveal">
      <span class="eyebrow both">Benefit Calculator</span>
      <h2>כמה שווה ההטבה בעסקה שלכם?</h2>
      <p>הזינו את מחיר העסקה וראו כמה הייתם משלמים על אותו סכום בהלוואה רגילה.</p>
    </div>
    <div class="calc reveal" data-finance-calc>
      <div class="calc-inputs">
        <label>מחיר העסקה (ש״ח)<input type="text" inputmode="numeric" name="price" value="250,000"></label>
        <label>החלק בפריסה: <output name="pctOut">30%</output><input type="range" name="pct" min="5" max="30" step="1" value="30"></label>
        <label>מספר תשלומים: <output name="monthsOut">48</output><input type="range" name="months" min="6" max="48" step="6" value="48"></label>
        <details class="calc-adv"><summary>הנחות להשוואה</summary>
          <label>ריבית שנתית בהלוואה רגילה (%)<input type="number" name="rate" value="6" min="0" max="20" step="0.25"></label>
          <label>הצמדה שנתית משוערת (%)<input type="number" name="cpi" value="2.5" min="0" max="10" step="0.25"></label>
        </details>
      </div>
      <div class="calc-results" aria-live="polite">
        <div><span class="k">הסכום בפריסה</span><span class="v" data-out="loan">75,000 ש״ח</span></div>
        <div><span class="k">תשלום חודשי אצלנו</span><span class="v" data-out="monthly">1,563 ש״ח</span></div>
        <div><span class="k">תשלום חודשי בהלוואה רגילה</span><span class="v" data-out="altMonthly">—</span></div>
        <div class="save"><span class="k">שווי ההטבה — החיסכון שלכם</span><span class="v" data-out="saving">—</span></div>
      </div>
    </div>
    <p class="calc-note">החישוב להמחשה בלבד ואינו מהווה הצעה. ההשוואה מניחה הלוואה בלוח שפיצר לפי הריבית וההצמדה שהזנתם; תנאי ההלוואות בשוק משתנים.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head center reveal">
      <span class="eyebrow both">How It Works</span>
      <h2>פריסה נוחה בשלושה צעדים</h2>
    </div>
    <div class="steps three reveal-stagger">
      <div class="step"><span class="dot">1</span><h3>בוחרים קרקע</h3><p>באחד הפרויקטים שקבוצת מיתר משווקת — במחיר האטרקטיבי ביותר במתחם.</p></div>
      <div class="step"><span class="dot">2</span><h3>מקבלים אישור מיידי</h3><p>עד 30% ממחיר העסקה, בלי בנק ובלי ניירת מיותרת.</p></div>
      <div class="step"><span class="dot">3</span><h3>פורסים עד 48 תשלומים</h3><p>ללא ריבית וללא הצמדה — כל תשלום ידוע מראש.</p></div>
    </div>
    <p class="center mt-40"><a class="btn btn-outline" href="/projects/">לפרויקטים בשיווק ${arrow}</a></p>
  </div>
</section>

<section class="section section-alt" id="finance-form">
  <div class="container split" style="align-items:start">
    <div class="reveal">
      <span class="eyebrow">Payment Plan</span>
      <h2>רוצים לשמוע על הפריסה?</h2>
      <p>השאירו פרטים ונחזור אליכם עם כל התנאים — ועם הפרויקטים שבהם תוכלו ליהנות מההטבה.</p>
      <div class="btn-row" style="margin-top:20px"><a class="btn btn-whatsapp" href="${waLink("שלום, אשמח לשמוע על פריסת התשלומים של קבוצת מיתר (48 תשלומים ללא ריבית)")}" target="_blank" rel="noopener">וואטסאפ: <span dir="ltr">${WHATSAPP_NUMBER}</span></a></div>
    </div>
    <div class="reveal">${leadForm({ source: "אתר — פריסת תשלומים", project: "פריסת תשלומים", idp: "-fin", message: "באיזה פרויקט אתם מתעניינים?" })}</div>
  </div>
</section>

<section class="section">
  <div class="container narrow">
    <div class="section-head center reveal"><span class="eyebrow both">FAQ</span><h2>שאלות על פריסת התשלומים</h2></div>
    <div class="reveal">${faqItems(FINANCING_FAQ)}</div>
    <div class="note mt-40">פריסת התשלומים ניתנת על ידי קבוצת מיתר לרוכשים בפרויקטים שהיא משווקת, בכפוף להסכם הרכישה ולתנאיו. הדוגמאות והחישובים בעמוד זה הם להמחשה בלבד ואינם מהווים הצעה, ייעוץ פיננסי או ייעוץ השקעות.</div>
  </div>
</section>`;
}

/* ---------------- Photo credits ---------------- */
export function creditsBody() {
  return `<section class="section" style="padding-top:150px">
  <div class="container narrow">
    ${breadcrumbHtml([["/", "דף הבית"], ["/photo-credits/", "קרדיט צילומים"]])}
    <h1>קרדיט צילומים</h1>
    <p>חלק מהצילומים באתר מגיעים מוויקישיתוף (Wikimedia Commons) ומשמשים בהתאם לרישיון Creative Commons שלהם. הצילומים נחתכו ועובדו.</p>
    <ul class="credits-list">
${Object.entries(IMAGE_CREDITS).map(([img, c]) => `      <li><img src="${img}" alt="" loading="lazy"><div><strong>${esc(c.place)}</strong><br>צילום: ${esc(c.author)} · <a href="${c.url}" target="_blank" rel="noopener">לקובץ בוויקישיתוף</a> · <a href="${c.licUrl}" target="_blank" rel="noopener">${c.lic}</a></div></li>`).join("\n")}
    </ul>
  </div>
</section>`;
}
