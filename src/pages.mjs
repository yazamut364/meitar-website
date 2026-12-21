// Page bodies for the hand-designed pages: home, about, contact, projects.
import { esc, breadcrumbHtml, PHONE, PHONE_INTL, WHATSAPP, ADDRESS } from "./layout.mjs";

export const PROJECTS = [
  {
    slug: "metropark-petach-tikva",
    city: "פתח תקווה",
    short: "קרקע פרטית בטאבו במתחם פארק הירקון, בתחום תמ״א 70 וסמוך לתחנת מטרו עתידית.",
    oldAnchor: "metropark",
  },
  {
    slug: "kfar-saba-ben-yehuda-north",
    city: "כפר סבא",
    short: "מתחם 6 בצפון כפר סבא — עתודת קרקע עירונית במסלול ותמ״ל, לפני קפיצת מדרגה תכנונית.",
    oldAnchor: "kfar-saba-tzafon",
  },
  {
    slug: "metro-raanana",
    city: "רעננה",
    short: "קרקע פרטית בטבעת הראשונה של תמ״א 70, כ-100 מטר מתחנת המטרו תדהר בקו M1.",
    oldAnchor: "metro-raanana",
  },
  {
    slug: "noff-hayarkon-petach-tikva",
    city: "פתח תקווה",
    short: "תכנית פארק הירקון (410-0991547): פארק עירוני רחב היקף, אלפי יחידות דיור ואיחוד וחלוקה.",
    oldAnchor: "yarkon-park-project",
  },
];

const arrow = `<span class="arrow" aria-hidden="true">←</span>`;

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
  <div class="answer"><p>${esc(f.a)}</p>${f.link ? `<p><a href="${f.link}">להרחבה ←</a></p>` : ""}</div>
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

export function ctaBand({ title = "שיחה אחת שמסדרת את התמונה", text = "ספרו לנו מה אתם מחפשים. נציג את האפשרויות, את המסמכים ואת הסיכונים — בשקיפות מלאה, ובלי התחייבות.", image = "/assets/img/markets/contact.jpg" } = {}) {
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

export function leadForm({ project = "", source = "אתר — טופס יצירת קשר", dark = false, compact = false } = {}) {
  return `<form class="form-card lead-form" action="/api/lead" method="post" novalidate>
  <input type="hidden" name="source" value="${esc(source)}">
  <input type="hidden" name="project" value="${esc(project)}">
  <input type="hidden" name="page" value="">
  <div class="visually-hidden" aria-hidden="true"><label>אל תמלאו שדה זה<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <div class="form-grid">
    <div><label for="f-name${project ? "-p" : ""}">שם מלא</label><input id="f-name${project ? "-p" : ""}" type="text" name="name" autocomplete="name" required></div>
    <div><label for="f-phone${project ? "-p" : ""}">טלפון</label><input id="f-phone${project ? "-p" : ""}" type="tel" name="phone" autocomplete="tel" inputmode="tel" required></div>
    ${compact ? "" : `<div class="full"><label for="f-email">דוא״ל</label><input id="f-email" type="email" name="email" autocomplete="email"></div>
    <div class="full"><label for="f-msg">במה נוכל לעזור?</label><textarea id="f-msg" name="message"></textarea></div>`}
    <div class="full checkbox-row"><input id="f-consent${project ? "-p" : ""}" type="checkbox" name="consent" value="yes"><label for="f-consent${project ? "-p" : ""}" style="font-weight:500;margin:0">אני מאשר/ת קבלת עדכונים ומידע על פרויקטים מקבוצת מיתר</label></div>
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
  const projectTiles = PROJECTS.map(
    (p) => `<a class="project-tile" href="/projects/${p.slug}/">
    <img src="${p.data.image}" alt="${esc(p.data.imageAlt)}" loading="lazy">
    <div class="meta">
      <span class="loc">${esc(p.city)}</span>
      <h3>${esc(p.data.name)}</h3>
      <p>${esc(p.short)}</p>
      <span class="more">לעמוד הפרויקט ←</span>
    </div>
  </a>`,
  ).join("\n");

  return `<section class="hero hero-full center" style="background-image:url('/assets/img/hero-vision-museum.jpg')">
  <div class="container hero-anim">
    <span class="eyebrow both">Meitar Real Estate &amp; Investments</span>
    <h1>קבוצת מיתר</h1>
    <p class="hero-sub">נדל״ן להשקעה, בשקיפות מלאה</p>
    <p>שיווק, ייעוץ וליווי עסקאות נדל״ן בישראל ובחו״ל — ללקוחות פרטיים וליזמים, עם בדיקת נאותות משפטית לכל פרויקט.</p>
    <div class="btn-row">
      <a class="btn btn-gold" href="/projects/">לפרויקטים שלנו ${arrow}</a>
      <a class="btn btn-ghost" href="/contact/">לתיאום שיחה</a>
    </div>
  </div>
  <span class="hero-scroll" aria-hidden="true"></span>
</section>

<section class="trust-strip" aria-label="למה קבוצת מיתר">
  <div class="container reveal-stagger">
    <div class="trust-item"><div class="k">בדיקת נאותות</div><div class="v">כל פרויקט שאנו משווקים עובר בדיקה משפטית מוקדמת</div></div>
    <div class="trust-item"><div class="k">קרקע פרטית בטאבו</div><div class="v">פרויקטים בישראל על קרקע רשומה, עם מסמכים פתוחים לבדיקה</div></div>
    <div class="trust-item"><div class="k">ישראל וחו״ל</div><div class="v">ישראל, קפריסין, יוון, ספרד וארה״ב — תחת קורת גג אחת</div></div>
    <div class="trust-item"><div class="k">ליווי עד הסוף</div><div class="v">משיחת ההיכרות, דרך החתימה ועד העדכונים השוטפים</div></div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">
      <span class="eyebrow">Who We Are</span>
      <h2>בית אחד להשקעת נדל״ן מושכלת</h2>
      <p class="lead">קבוצת מיתר עוסקת בשיווק ובייעוץ לעסקאות נדל״ן — מגורים ומסחר, בישראל ובעולם. אנו פועלים כ-one-stop-shop למשקיעים פרטיים וליזמים.</p>
      <p>הצוות שלנו כולל מנהלי פרויקטים, מתאמים, אנשי מכירות ויועצים משפטיים. אנחנו מאמינים שהחלטת השקעה טובה נשענת על מידע מלא: מסמכי תכנון, חוות דעת שמאיות, לוחות זמנים מציאותיים והצגה כנה של הסיכונים — לא על הבטחות.</p>
      <hr class="rule">
      <a class="link-arrow" href="/about/">הכירו את הקבוצה ←</a>
    </div>
    <div class="split-media reveal"><img src="/assets/img/markets/about.jpg" alt="משרדי קבוצת מיתר" loading="lazy"></div>
  </div>
</section>

<section class="section section-alt" id="projects">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Featured Projects</span>
      <h2>פרויקטים נבחרים בישראל</h2>
      <p>קרקעות פרטיות באזורי ביקוש במרכז הארץ, בשלבי תכנון מוקדמים — עם מסמכים, נתונים וגילוי נאות מלא בכל עמוד פרויקט.</p>
    </div>
    <div class="project-grid reveal-stagger">
${projectTiles}
    </div>
    <p class="center mt-40"><a class="btn btn-outline" href="/projects/">לכל הפרויקטים ${arrow}</a></p>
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
      <div class="step"><span class="dot">4</span><h3>חתימה וליווי</h3><p>רישום, הערת אזהרה ועדכונים שוטפים על התקדמות התכנון.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">For Developers</span>
      <h2>ליזמים: מערך שיווק ומכירה מלא לפרויקט</h2>
      <p>אנו בונים ומפעילים עבור יזמים את כל שרשרת השיווק — מהמיתוג ועד סגירת העסקה.</p>
    </div>
    <div class="card-grid reveal-stagger">
      <div class="card"><span class="num">01</span><h3>מיתוג הפרויקט</h3><p>זהות מותגית ושפה עיצובית שמבדלות את הפרויקט, על בסיס מחקר שוק ואפיון קהלי יעד.</p></div>
      <div class="card"><span class="num">02</span><h3>ניהול מערך השיווק</h3><p>משפך שיווקי מלא בדיגיטל ובאופליין: קמפיינים, תוכן, עיתונות וסושיאל.</p></div>
      <div class="card"><span class="num">03</span><h3>מוקד תיאום פגישות</h3><p>מוקד טלמיטינג ייעודי, עם דו״ח יחסי המרה לכל קמפיין ופלטפורמה.</p></div>
      <div class="card"><span class="num">04</span><h3>צוות מכירות</h3><p>גיוס והכשרת אנשי מכירות, תכנית יעדים וסגירת עסקאות בפועל.</p></div>
    </div>
    <p class="mt-40"><a class="link-arrow" href="/articles/marketing-new-real-estate-project/">איך משווקים פרויקט נדל״ן חדש ←</a></p>
  </div>
</section>

<section class="section section-stone">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Global Markets</span>
      <h2>שווקי הפעילות שלנו</h2>
      <p>לצד הפעילות בישראל, אנו משווקים פרויקטים נבחרים באירופה ובארה״ב.</p>
    </div>
    <div class="markets-grid reveal-stagger">
      <a class="market-tile" href="/markets/israel/" style="background-image:url('/assets/img/markets/israel.jpg')"><span>ישראל</span></a>
      <a class="market-tile" href="/markets/cyprus/" style="background-image:url('/assets/img/markets/cyprus.jpg')"><span>קפריסין</span></a>
      <a class="market-tile" href="/markets/greece/" style="background-image:url('/assets/img/markets/greece.jpg')"><span>יוון</span></a>
      <a class="market-tile" href="/markets/spain/" style="background-image:url('/assets/img/markets/spain.jpg')"><span>ספרד</span></a>
      <a class="market-tile" href="/markets/ohio/" style="background-image:url('/assets/img/markets/ohio.jpg')"><span>אוהיו, ארה״ב</span></a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Knowledge Center</span>
      <h2>מרכז הידע של מיתר</h2>
      <p>מדריכים מעמיקים על השקעה בקרקע, תכנון ובנייה, מיסוי ונדל״ן בחו״ל — כדי שתגיעו לכל החלטה עם התמונה המלאה.</p>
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

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Press</span>
      <h2>עיתונות ותקשורת</h2>
    </div>
    <div class="news-grid reveal-stagger">
      <div class="news-item">
        <img src="/assets/img/markets/news-us-housing.jpg" alt="שכונת מגורים פרטית בארה״ב" loading="lazy">
        <h3>לראשונה: בתים פרטיים מושכרים לסטודנטים יימכרו ב-100,000 דולר בלבד וייצרו כ-9% תשואה נטו</h3>
        <p>ענקית הנדל״ן Atlantic Real Estate, אשר נכנסה לאחרונה לארץ, תציע לישראלים בתים פרטיים שמושכרים לסטודנטים בחוזים של שנה עד כ-3 שנים ב-100,000 דולר בלבד. התשואות משכירות יעמדו על כ-13% תשואה ברוטו (כ-9% נטו לאחר ניכויים). החברה הקצתה כ-20 דירות, כחלק ממבצע השקה בארץ.</p>
      </div>
      <div class="news-item">
        <img src="/assets/img/markets/chalkidiki.jpg" alt="חוף בחלקידיקי, יוון" loading="lazy">
        <h3>״החלום היווני״: וילה עם בריכה פרטית באי חלקידיקי שביוון יימכר מ-300,000 אירו בלבד</h3>
        <p>באחד מהאיים הפופולריים ביותר ביוון, אליו מגיעים מיליוני תיירים מדי שנה מבריטניה, צרפת, הולנד, ישראל ומדינות נוספות, חברת YAMAS הישראלית תציע וילות עם בריכה פרטית לצד חופי הים של האי ב-300,000 אירו בלבד.</p>
      </div>
    </div>
  </div>
</section>

${ctaBand()}
<script>(function(){var m={${PROJECTS.map((p) => `"${p.oldAnchor}":"/projects/${p.slug}/"`).join(",")}};var h=location.hash.slice(1);if(m[h])location.replace(m[h]);})();</script>`;
}

/* ---------------- About ---------------- */
export function aboutBody() {
  const team = [
    ["א״א", "אברהם אבוטבול", "השקעות נדל״ן בחו״ל", 'בעל ניסיון עשיר של מעל 20 שנה בתחום השקעות נדל"ן בחו"ל, עם התמחות בזיהוי הזדמנויות במיקומים אסטרטגיים ברחבי העולם. במהלך הקריירה שלו, עבד במספר חברות מובילות בישראל, וצבר מוניטין של מומחה מקצועי, המשלב בין הבנה מעמיקה של שוקי הנדל"ן הגלובליים לבין מחויבות ליצירת ערך למשקיעים.'],
    ["ר״ק", 'עו"ד רומי קאופמן', "ייעוץ משפטי", 'יועצת משפטית ומומחית בליווי פרויקטי נדל"ן. רומי ליוותה עשרות פרויקטים בארץ ובחו"ל ומעניקה לחברה ליווי מקצועי מקיף בכל היבטי הפן המשפטי. כל פרויקט המשווק על ידינו עובר בדיקת נאותות משפטית קפדנית, תוך שמירה על סטנדרטים גבוהים של שקיפות ואמינות.'],
    ["ק״מ", "קרן מילר", "ניהול פרויקטים וקשרי משקיעים", "מנהלת פרויקטים וקשרי משקיעים. קרן מביאה איתה ניסיון רב בניהול ותפעול פרויקטים מורכבים בארץ ובחו\"ל, לצד התמחות בבניית קשרי משקיעים ארוכי טווח. קרן מלווה את המשקיעים לכל אורך תהליך ההשקעה, תוך דגש על מתן שירות אישי, מקצועי ואמין."],
  ];
  return `<section class="hero page-hero" style="background-image:url('/assets/img/markets/about.jpg')">
  <div class="container">
    ${breadcrumbHtml([["/", "דף הבית"], ["/about/", "אודות"]])}
    <span class="eyebrow">About Meitar</span>
    <h1>אודות קבוצת מיתר</h1>
    <p>שיווק וייעוץ עסקאות נדל״ן בישראל ובחו״ל — למשקיעים פרטיים וליזמים.</p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">
      <span class="eyebrow">Our Story</span>
      <h2>מי אנחנו</h2>
      <p class="lead">מיתר היא חברה העוסקת בשיווק וייעוץ עסקאות נדל״ן (מסחר ומגורים) בארץ ובחו״ל. החברה היא one-stop-shop לאנשים פרטיים וליזמים המעוניינים להשקיע או לשווק פרויקטים בשוק המקומי ובשוק הבינלאומי.</p>
      <p>אנו משווקים פרויקטים של יזמים שונים, במדינות שונות ובבלעדיות, בין היתר בישראל, קפריסין, יוון, ספרד, פורטוגל ועוד. כל הפרויקטים בשוק הבינלאומי מנוהלים על ידי חברות ניהול מובילות.</p>
      <p>צוות החברה כולל מנהלי פרויקטים, מתאמים, אנשי מכירות ויועצים משפטיים, בעלי ניסיון רב בשיווק ובייעוץ השקעות נדל״ן, המעניקים מעטפת עסקית ומשפטית ללקוחות החברה.</p>
    </div>
    <div class="split-media reveal"><img src="/assets/img/markets/investments.jpg" alt="השקעות נדל״ן — קבוצת מיתר" loading="lazy"></div>
  </div>
</section>

<section class="section section-alt">
  <div class="container narrow center reveal">
    <span class="eyebrow both">Our Promise</span>
    <p class="quote-block">השקעה טובה מתחילה במידע מלא. לכן אנחנו מציגים כל פרויקט עם המסמכים, הנתונים והסיכונים שלו — ומשאירים לכם את הזמן לבדוק.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head center reveal">
      <span class="eyebrow both">Our Team</span>
      <h2>הצוות</h2>
    </div>
    <div class="team-grid reveal-stagger">
${team.map(([i, n, r, t]) => `      <div class="team-card"><div class="avatar">${i}</div><h3>${esc(n)}</h3><span class="role">${esc(r)}</span><p>${esc(t)}</p></div>`).join("\n")}
    </div>
  </div>
</section>

<section class="section section-dark">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Our Toolkit</span>
      <h2>הכלים שלנו</h2>
      <p>כך אנחנו מביאים פרויקטים אל הקהל הנכון.</p>
    </div>
    <div class="card-grid reveal-stagger">
      <div class="card"><span class="num">01</span><h3>עיתונות ומדיה</h3><p>כתבות ממומנות באתרי החדשות המובילים בישראל לביסוס מעמד המותג.</p></div>
      <div class="card"><span class="num">02</span><h3>Inbound Marketing</h3><p>יצירת כתבות תוכן, קידום באתרי החדשות המובילים ואיסוף לידים אקטיבי.</p></div>
      <div class="card"><span class="num">03</span><h3>Social Media</h3><p>קידום אורגני וממומן, טירגוט קהלים וניהול הנוכחות ברשתות.</p></div>
      <div class="card"><span class="num">04</span><h3>אוטומציות ובוטים</h3><p>מענה אוטומטי ואנושי, בוט בוואטסאפ, קבוצות פתוחות ורשימות תפוצה.</p></div>
      <div class="card"><span class="num">05</span><h3>כנסי מכירות</h3><p>כנסים אונליין ואופליין, תוך שימוש בדאטה קיימת של הלקוח ובמדיה דיגיטלית.</p></div>
    </div>
  </div>
</section>

${ctaBand({ title: "נשמח להכיר", text: "בין אם אתם משקיעים ובין אם אתם יזמים — שיחה קצרה תבהיר אם ואיך נוכל לעזור." })}`;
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
        <li><span class="ic" aria-hidden="true">☏</span><div><div class="k">טלפון</div><a class="v" href="tel:${PHONE_INTL}" dir="ltr">${PHONE}</a></div></li>
        <li><span class="ic" aria-hidden="true">✉</span><div><div class="k">וואטסאפ</div><a class="v" href="${WHATSAPP}" target="_blank" rel="noopener">שליחת הודעה</a></div></li>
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
<section class="section">
  <div class="container">
    <div class="project-grid reveal-stagger">
${PROJECTS.map(
  (p) => `<a class="project-tile" href="/projects/${p.slug}/">
    <img src="${p.data.image}" alt="${esc(p.data.imageAlt)}" loading="lazy">
    <div class="meta"><span class="loc">${esc(p.city)}</span><h3>${esc(p.data.name)}</h3><p>${esc(p.short)}</p><span class="more">לעמוד הפרויקט ←</span></div>
  </a>`,
).join("\n")}
    </div>
    <div class="note mt-40">הפרויקטים מוצגים לצורך היכרות ראשונית. הקרקעות אינן זמינות לבנייה במצבן הנוכחי, והתקדמות התכנון תלויה במוסדות התכנון. לפני כל החלטה מומלץ להיוועץ בעורך דין ובשמאי מטעמכם. רוצים להבין את המונחים? קראו את <a href="/articles/land-investment-guide/">המדריך להשקעה בקרקע</a>.</div>
    <h2 class="mt-40">פרויקטים בחו״ל</h2>
    <p>לפרויקטים בקפריסין, ביוון, בספרד ובארה״ב — עברו אל <a href="/markets/">שווקי הפעילות</a>.</p>
  </div>
</section>
${ctaBand()}`;
}

export function projectBody(p, body, related) {
  const d = p.data;
  return `<section class="hero page-hero" style="background-image:url('${d.image}')">
  <div class="container">
    ${breadcrumbHtml([["/", "דף הבית"], ["/projects/", "פרויקטים"], [`/projects/${p.slug}/`, d.name]])}
    <span class="eyebrow">${esc(p.city)}</span>
    <h1>${esc(d.name)}</h1>
    <p>${esc(d.sub)}</p>
    <div class="pills">${d.pills.map((x) => `<span class="pill">${esc(x)}</span>`).join("")}</div>
  </div>
</section>
<div class="project-ref"><div class="container">${esc(d.ref)}</div></div>
<div class="legacy project-body">
${body}
</div>
<section class="section section-dark" id="lead">
  <div class="container split" style="align-items:start">
    <div class="reveal">
      <span class="eyebrow">Request Details</span>
      <h2>לקבלת מסמכי הפרויקט ופרטים נוספים</h2>
      <p>השאירו פרטים ונציג מטעמנו יחזור אליכם עם מסמכי התכנון, חוות הדעת והמחירים העדכניים של ${esc(d.name)}.</p>
      <p><a class="link-arrow" style="color:#fff" href="tel:${PHONE_INTL}">או התקשרו: <span dir="ltr">${PHONE}</span></a></p>
    </div>
    <div class="reveal">${leadForm({ project: d.name, source: "אתר — עמוד פרויקט", compact: true })}</div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">Read More</span><h2>מאמרים רלוונטיים</h2></div>
    <div class="article-grid reveal-stagger">${related.map(articleCard).join("\n")}</div>
  </div>
</section>`;
}
