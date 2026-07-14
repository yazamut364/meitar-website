# Cyprus & Greece Deferred Sub-Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the four Cyprus/Greece sub-pages deferred during the original static-site rebuild — Cyprus/Limassol, Cyprus/Larnaca, Greece/Chalkidiki, and the "Gazi, Athens" project — and wire them into their parent hub pages' placeholder links.

**Architecture:** Plain static HTML files, one per page, following the exact structure/CSS classes already used by the site's existing market and project pages (`markets/israel/rehovot.html` for a simple market sub-page, `markets/greece/athens/vision-museum.html` for a richer flagship project page). No new CSS, no new JS, no build step — just HTML files served by the existing `python3 -m http.server 8791` static server.

**Tech Stack:** HTML5, the site's existing `assets/css/style.css` (no changes), the site's existing `assets/js/main.js` (nav toggle only, no changes).

## Global Constraints

- Hebrew RTL copy throughout (`<html lang="he" dir="rtl">`), matching every existing page.
- Every page must include the exact shared header, footer, and floating WhatsApp button markup used on every existing page (copy verbatim from `markets/israel/rehovot.html`, byte-for-byte identical except the `<title>`).
- No project photography — no existing market/project sub-page in scope here (`rehovot.html`, `cyprus.html`, `ohio.html`, hub `index.html` pages) uses project imagery, only the shared logo. Content stays text/card-based using the site's existing `.card`, `.card-grid`, `.listing-card`, `.listing-grid`, `.stat-row`/`.stat`, and `.form-grid` classes — all already defined in `assets/css/style.css`, none of which need modification.
- Content is adapted (not scraped verbatim as raw HTML) from the live old site at `https://meitargroup.co.il/`, which remains publicly reachable even though its CMS admin is locked out. Source text for every page below was pulled and verified directly from the live URLs on 2026-07-14.
- No embedded lead-capture form on the three simple market pages (Limassol, Larnaca, Chalkidiki) — they end with the same single `<a class="btn btn-primary" href="/contact.html">מעוניין לשמוע עוד</a>` CTA used by `rehovot.html` and `cyprus.html`. Only the Gazi Athens page gets an embedded form, matching `vision-museum.html`'s pattern (it's the comparable "flagship project" page under Athens).
- Every new page's only test is content-based (curl + grep against the local static server) — no JS behavior is introduced, so no browser automation is needed for verification.

---

### Task 1: Cyprus/Limassol page + wire into the Cyprus hub

**Files:**
- Create: `markets/cyprus/limassol.html`
- Modify: `markets/cyprus.html:37` (replace the "coming soon" placeholder line with a real card-grid section)

**Interfaces:**
- Consumes: `.section`, `.breadcrumb`, `.listing-grid`, `.listing-card` (with nested `dl`/`dt`/`dd`), `.card-grid`, `.card`, `.btn`/`.btn-primary` — all defined in `assets/css/style.css`, unchanged.
- Produces: the URL `/markets/cyprus/limassol.html`, linked from `markets/cyprus.html`'s new "אזורי פעילות" card-grid (and reused as-is by Task 2, which adds the Larnaca card to the same grid).

- [ ] **Step 1: Create the `markets/cyprus/` directory and write the Limassol page**

Create `markets/cyprus/limassol.html`:

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>לימסול | קפריסין | מיתר קבוצה</title>
<link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>

<header class="site-header">
  <div class="container">
    <a class="logo" href="/index.html"><img src="/assets/img/logo.png" alt="מיתר – Real Estate & Investments"></a>
    <nav class="main-nav">
      <a href="/about.html">אודות</a>
      <a href="/investments.html">השקעות</a>
      <a href="/markets/index.html">שווקי פעילות</a>
      <a href="/contact.html">יצירת קשר</a>
    </nav>
    <div class="header-actions">
      <a class="btn btn-primary" href="/contact.html">צור קשר</a>
      <button class="nav-toggle" aria-label="תפריט">☰</button>
    </div>
  </div>
</header>

<section class="section">
  <div class="container">
    <div class="breadcrumb"><a href="/markets/index.html">שווקי פעילות</a> / <a href="/markets/cyprus.html">קפריסין</a> / לימסול</div>
    <h1>לימסול</h1>
    <p>לימסול, הממוקמת על החוף הדרומי של האי, היא האזור העירוני השני בגודלו בקפריסין, עם כ-170 אלף תושבים. לימסול מציעה מגוון אטרקציות כמו הקזינו הגדול באירופה, קניון גדול ומפואר, אתרים ארכיאולוגיים חשובים ונמל שמרכז סביבו סצנה תרבותית וקולינרית מרתקת.</p>

    <h2>שוק הנדל"ן בלימסול</h2>
    <p>הנדל"ן בלימסול נמצא במגמת עלייה חדה, ובשנים האחרונות מחירי הדירות הוכפלו. רק בנמל הושקעו לאחרונה 80 מיליון יורו כדי שיוכלו לעגון בו ספינות תיירים גדולות. המיסוי הנוח מביא חברות בינלאומיות גדולות, אשר פותחות בעיר סניפים ומרכזים המושכים עובדים איכותיים.</p>

    <h2>פרויקטים בשיווק</h2>
    <div class="listing-grid">
      <div class="listing-card">
        <h3>Owl Residence</h3>
        <p>בניין בוטיק יוקרתי ברובע Agios Athanasios המודרני, בקרבת בתי ספר וחנויות, בסביבה ירוקה עם עיצוב פנים מינימליסטי ופנטהאוז בעל גג ונוף מרהיב לים.</p>
        <dl>
          <dt>מבנה</dt><dd>2 דירות דו-מפלסיות</dd>
          <dt>דירת גן</dt><dd>239 מ"ר (2 מפלסים)</dd>
          <dt>דירת קומה א'</dt><dd>94 מ"ר + גג כ-97 מ"ר + מרפסות 14 מ"ר</dd>
        </dl>
      </div>
      <div class="listing-card">
        <h3>DNA Villa</h3>
        <p>וילה בגודל 500 מ"ר בנוי על פני 4 מפלסים, עם נוף פתוח לים, מעלית, בריכת שחייה פנימית מחוממת, סאונה, ג'קוזי חיצוני, חדר כושר, חימום תת-רצפתי, מערכת בית חכם, חדר משחקים וחדר קולנוע עם מקרן 4K.</p>
        <dl>
          <dt>גודל</dt><dd>500 מ"ר, 4 מפלסים</dd>
          <dt>חניה</dt><dd>3 מקומות מקורים</dd>
          <dt>חדרי שינה</dt><dd>5 (3 סוויטות)</dd>
        </dl>
      </div>
      <div class="listing-card">
        <h3>Mockingbird Residence</h3>
        <p>6 דירות ייחודיות ושני פנטהאוזים בלב האזור היוקרתי אגיוס ניקולאוס בלימסול, במרחק הליכה מהים — עיצוב מודרני, חומרים איכותיים, תקרות גבוהות ותאורת לד סמויה.</p>
        <dl>
          <dt>דירות</dt><dd>6 × 2 חדרים, 83 מ"ר (כולל חניה)</dd>
          <dt>פנטהאוזים</dt><dd>2 × 3 חדרים, 83 מ"ר + גג 33 מ"ר</dd>
          <dt>אכלוס</dt><dd>ספטמבר 2024</dd>
        </dl>
      </div>
    </div>

    <p style="margin-top:32px"><a class="btn btn-primary" href="/contact.html">מעוניין לשמוע עוד</a></p>
  </div>
</section>

<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-logo"><img src="/assets/img/logo-white.svg" alt="מיתר"></div>
      <div><div>מגדל משה אביב, ז'בוטינסקי 7, רמת גן, קומה 39</div></div>
    </div>
    <div class="footer-bottom">
      <span>© מיתר קבוצה 2026</span>
      <nav>
        <a href="/about.html">אודות</a> ·
        <a href="/investments.html">השקעות</a> ·
        <a href="/markets/index.html">שווקי פעילות</a> ·
        <a href="/contact.html">יצירת קשר</a>
      </nav>
    </div>
  </div>
</footer>

<a class="floating-whatsapp" href="https://wa.link/fh7lgw" aria-label="וואטסאפ" target="_blank" rel="noopener">💬</a>

<script src="/assets/js/main.js"></script>
</body>
</html>
```

- [ ] **Step 2: Wire the Limassol card into the Cyprus hub**

In `markets/cyprus.html`, replace this line (currently line 37):

```html
    <p class="text-muted">יעדים נוספים בקפריסין: לרנקה, לימסול (בקרוב)</p>
```

with:

```html
    <h2>אזורי פעילות</h2>
    <div class="card-grid">
      <a class="card" href="/markets/cyprus/limassol.html">
        <h3>לימסול</h3>
        <p>פרויקטים בשיווק בלימסול, קפריסין.</p>
      </a>
      <div class="card"><h3>לרנקה</h3><p class="text-muted">בקרוב</p></div>
    </div>
```

- [ ] **Step 3: Verify against the local static server**

Run (from the repo root):

```bash
python3 -m http.server 8791 &
sleep 1
curl -s http://localhost:8791/markets/cyprus/limassol.html | grep -c "Owl Residence"
curl -s http://localhost:8791/markets/cyprus/limassol.html | grep -c "DNA Villa"
curl -s http://localhost:8791/markets/cyprus/limassol.html | grep -c "Mockingbird Residence"
curl -s http://localhost:8791/markets/cyprus.html | grep -c '/markets/cyprus/limassol.html'
kill %1
```

Expected: all four `grep -c` counts print `1` (or higher), confirming the new page renders its three projects and the hub links to it.

- [ ] **Step 4: Commit**

```bash
git add markets/cyprus/limassol.html markets/cyprus.html
git commit -m "Add Cyprus/Limassol page and wire it into the Cyprus hub"
```

---

### Task 2: Cyprus/Larnaca page + wire into the Cyprus hub

**Files:**
- Create: `markets/cyprus/larnaca.html`
- Modify: `markets/cyprus.html` (the card-grid added in Task 1 — replace the "לרנקה (בקרוב)" placeholder card with a real link)

**Interfaces:**
- Consumes: same shared CSS classes as Task 1, plus the card-grid markup Task 1 introduced into `markets/cyprus.html`.
- Produces: the URL `/markets/cyprus/larnaca.html`.

- [ ] **Step 1: Write the Larnaca page**

Create `markets/cyprus/larnaca.html`:

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>לרנקה | קפריסין | מיתר קבוצה</title>
<link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>

<header class="site-header">
  <div class="container">
    <a class="logo" href="/index.html"><img src="/assets/img/logo.png" alt="מיתר – Real Estate & Investments"></a>
    <nav class="main-nav">
      <a href="/about.html">אודות</a>
      <a href="/investments.html">השקעות</a>
      <a href="/markets/index.html">שווקי פעילות</a>
      <a href="/contact.html">יצירת קשר</a>
    </nav>
    <div class="header-actions">
      <a class="btn btn-primary" href="/contact.html">צור קשר</a>
      <button class="nav-toggle" aria-label="תפריט">☰</button>
    </div>
  </div>
</header>

<section class="section">
  <div class="container">
    <div class="breadcrumb"><a href="/markets/index.html">שווקי פעילות</a> / <a href="/markets/cyprus.html">קפריסין</a> / לרנקה</div>
    <h1>לרנקה</h1>
    <p>העיר לרנקה ממוקמת בדרום-מזרח קפריסין, וחיים בה כ-90 אלף תושבים. בלרנקה נמצאים שדה התעופה הראשי של המדינה ונמלה השני בחשיבותו, וכלכלת העיר מתבססת על תיירות ומסחר. הפיתוח של המרינה והנמל החדש, בשווי 1.2 מיליארד אירו, הוא פרויקט ההשקעה המשמעותי ביותר בקפריסין — שמטרתו להגביר את התיירות, ליצור מקומות עבודה חדשים ולהביא הזדמנויות השקעה נוספות.</p>

    <h2>שוק הנדל"ן בלרנקה</h2>
    <p>ההשקעה בנכסים בלרנקה פורחת הודות למגוון הנכסים הזמינים להשקעה ולפרויקטי הפיתוח רחבי ההיקף שמבטיחים מודרניזציה של העיר. האקלים, הביטחון והמיסוי הנוח מושכים משקיעים זרים ונוודים דיגיטליים להשקיע בנדל"ן בקפריסין.</p>
    <p>עסקאות הנדל"ן בלרנקה עלו ב-23.4% לעומת השנה שעברה והגיעו ל-682 מיליון אירו. מחירי הדיור להשכרה עלו ב-10.9% ודירות הנופש עלו ב-8%. הביקוש הרב מצד רוכשים מקומיים וזרים חזק, ועלויות הבנייה המוגברות ימשיכו לדחוף את מחירי הדירות כלפי מעלה בעתיד הקרוב.</p>

    <h2>פרויקטים בשיווק</h2>
    <div class="listing-grid">
      <div class="listing-card">
        <h3>Casa Jaguar</h3>
        <p>20 דירות ופנטהאוזים בבניין בעיר ליבידיה, בצמידות למרינה החדשה של לרנקה ומרכז העיר. בריכת שחייה משותפת ומגרש משחקים מאובזר, כל הדירות כוללות מחסן וחניה.</p>
        <dl>
          <dt>אכלוס</dt><dd>מאי 2025</dd>
          <dt>תשואה צפויה</dt><dd>7%–11% שנתי</dd>
          <dt>סטטוס</dt><dd>משווק במחיר פריסייל</dd>
          <dt>סוגי דירות</dt><dd>12×1 חדר (71.7 מ"ר) · 6×2 חדרים (114 מ"ר) · 2×3 חדרים (כ-264 מ"ר)</dd>
        </dl>
      </div>
      <div class="listing-card">
        <h3>Lorelei</h3>
        <p>בניין חסכוני באנרגיה בן 9 דירות (חדר שינה אחד או שניים), עם מרפסות גדולות, חניה פרטית מקורה ומחסן. ממוקם באזור מגורים שקט בפרברי העיר, סמוך לוויאדוקט קמארס.</p>
        <dl>
          <dt>יחידות</dt><dd>9</dd>
          <dt>ממרכז העיר</dt><dd>10 דקות</dd>
          <dt>משדה התעופה</dt><dd>9 דקות</dd>
        </dl>
      </div>
      <div class="listing-card">
        <h3>Casa Jaguar</h3>
        <p>פרויקט בעיצוב חדשני ועתידני, עם מטבח איטלקי משיש גרניט, חניה מקורה ומחסן לכל דירה — בניין חסכוני אנרגיה מסוג A עם אפשרות שדרוג לבית חכם. ממוקם באזור מגורים שקט בפרברי לרנקה, קרוב לקניון מטרופוליס ולרשת הכבישים המהירים.</p>
        <dl>
          <dt>יחידות</dt><dd>6×2 חדרים (83 מ"ר) · 3×1 חדר (50 מ"ר)</dd>
          <dt>דירוג אנרגטי</dt><dd>Class A</dd>
        </dl>
      </div>
      <div class="listing-card">
        <h3>Harmony II</h3>
        <p>בניין בן 9 דירות (חדר שינה אחד או שניים), חסכוני אנרגיה ברמת Class A, עם מחסן וחניה מקורה לכל דירה. ממוקם באזור וורגינה, סמוך לאצטדיון, לקניון מטרופוליס החדש ולבית החולים החדש של לרנקה.</p>
        <dl>
          <dt>יחידות</dt><dd>9</dd>
          <dt>סוגי דירות</dt><dd>2 חדרים + 2 אמבטיות (83 מ"ר) · חדר + אמבטיה (50 מ"ר)</dd>
          <dt>דירוג אנרגטי</dt><dd>Class A</dd>
        </dl>
      </div>
      <div class="listing-card">
        <h3>Ivory</h3>
        <p>בניין בן 12 דירות חסכוני אנרגיה (Class A), על מגרש פינתי מול פארק ירוק בלב ליבאדיה, קרוב לבתי ספר, סופרמרקטים ובתי קפה. נשארו יחידות אחרונות של 2–3 חדרים.</p>
        <dl>
          <dt>יחידות</dt><dd>12</dd>
          <dt>חדרים</dt><dd>1–3 (נשארו יחידות אחרונות של 2–3 חדרים)</dd>
          <dt>דירוג אנרגטי</dt><dd>Class A</dd>
        </dl>
      </div>
    </div>

    <p style="margin-top:32px"><a class="btn btn-primary" href="/contact.html">מעוניין לשמוע עוד</a></p>
  </div>
</section>

<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-logo"><img src="/assets/img/logo-white.svg" alt="מיתר"></div>
      <div><div>מגדל משה אביב, ז'בוטינסקי 7, רמת גן, קומה 39</div></div>
    </div>
    <div class="footer-bottom">
      <span>© מיתר קבוצה 2026</span>
      <nav>
        <a href="/about.html">אודות</a> ·
        <a href="/investments.html">השקעות</a> ·
        <a href="/markets/index.html">שווקי פעילות</a> ·
        <a href="/contact.html">יצירת קשר</a>
      </nav>
    </div>
  </div>
</footer>

<a class="floating-whatsapp" href="https://wa.link/fh7lgw" aria-label="וואטסאפ" target="_blank" rel="noopener">💬</a>

<script src="/assets/js/main.js"></script>
</body>
</html>
```

Note: the source page genuinely lists "Casa Jaguar" twice with two different unit breakdowns (verified directly against the raw page source on 2026-07-14, not a scraping artifact) — both are preserved as separate cards, matching the source's own listing order (Casa Jaguar, Lorelei, Casa Jaguar, Harmony II, Ivory).

- [ ] **Step 2: Wire the Larnaca card into the Cyprus hub**

In `markets/cyprus.html`, replace the placeholder card added in Task 1:

```html
      <div class="card"><h3>לרנקה</h3><p class="text-muted">בקרוב</p></div>
```

with:

```html
      <a class="card" href="/markets/cyprus/larnaca.html">
        <h3>לרנקה</h3>
        <p>פרויקטים בשיווק בלרנקה, קפריסין.</p>
      </a>
```

- [ ] **Step 3: Verify against the local static server**

```bash
python3 -m http.server 8791 &
sleep 1
curl -s http://localhost:8791/markets/cyprus/larnaca.html | grep -c "Casa Jaguar"
curl -s http://localhost:8791/markets/cyprus/larnaca.html | grep -c "Ivory"
curl -s http://localhost:8791/markets/cyprus.html | grep -c '/markets/cyprus/larnaca.html'
curl -s http://localhost:8791/markets/cyprus.html | grep -c "בקרוב"
kill %1
```

Expected: the first three counts are `1` or higher (Casa Jaguar appears twice, so that count will be `2`); the last count is `0` — confirming no "coming soon" placeholder remains on the Cyprus hub.

- [ ] **Step 4: Commit**

```bash
git add markets/cyprus/larnaca.html markets/cyprus.html
git commit -m "Add Cyprus/Larnaca page and complete the Cyprus hub card-grid"
```

---

### Task 3: Greece/Chalkidiki page + wire into the Greece hub

**Files:**
- Create: `markets/greece/chalkidiki.html`
- Modify: `markets/greece/index.html:45` (replace the "כלקידיקי (בקרוב)" placeholder card with a real link)

**Interfaces:**
- Consumes: same shared CSS classes as Tasks 1–2.
- Produces: the URL `/markets/greece/chalkidiki.html`.

- [ ] **Step 1: Write the Chalkidiki page**

Create `markets/greece/chalkidiki.html`:

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>כלקידיקי | יוון | מיתר קבוצה</title>
<link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>

<header class="site-header">
  <div class="container">
    <a class="logo" href="/index.html"><img src="/assets/img/logo.png" alt="מיתר – Real Estate & Investments"></a>
    <nav class="main-nav">
      <a href="/about.html">אודות</a>
      <a href="/investments.html">השקעות</a>
      <a href="/markets/index.html">שווקי פעילות</a>
      <a href="/contact.html">יצירת קשר</a>
    </nav>
    <div class="header-actions">
      <a class="btn btn-primary" href="/contact.html">צור קשר</a>
      <button class="nav-toggle" aria-label="תפריט">☰</button>
    </div>
  </div>
</header>

<section class="section">
  <div class="container">
    <div class="breadcrumb"><a href="/markets/index.html">שווקי פעילות</a> / <a href="/markets/greece/index.html">יוון</a> / כלקידיקי</div>
    <h1>כלקידיקי</h1>
    <p>כלקידיקי הוא חצי אי בצפון יוון, מזרחית לסלוניקי במחוז מקדוניה, עם כ-100 אלף תושבים. אחד האזורים המפותחים ביותר במדינה, המשלב שירותים מודרניים, ארכיטקטורה היסטורית, תרבות יוונית ויופי טבעי יוצא דופן. מאז 2013 מתרחשת באזור התעוררות כרייה, לצד היותו יעד מבוקש לתיירים מכל העולם המבקרים באתרי המורשת והטבע שלו.</p>

    <h2>שוק הנדל"ן בכלקידיקי</h2>
    <p>לפי חברת ההשקעות הבריטית Astons, כלקידיקי נמצאת בראש טבלת ההשקעות בנדל"ן ביוון, עם שווי נכס ממוצע של 142,128 אירו ושכר דירה ממוצע של 2,520 אירו לחודש — כך שהתשואה השנתית הממוצעת עשויה להגיע לעד 21.3%.</p>
    <p>אחת המשקיעות הגדולות בענף התיירות באזור היא בנק ההשקעות גולדמן זאקס, שהשקיע כ-200 מיליון אירו בשלושה אתרי נופש על חוף הים, וצפוי להרחיב את פעילותו במאות מיליוני יורו נוספים בשנים הקרובות.</p>

    <p style="margin-top:32px"><a class="btn btn-primary" href="/contact.html">מעוניין לשמוע עוד</a></p>
  </div>
</section>

<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-logo"><img src="/assets/img/logo-white.svg" alt="מיתר"></div>
      <div><div>מגדל משה אביב, ז'בוטינסקי 7, רמת גן, קומה 39</div></div>
    </div>
    <div class="footer-bottom">
      <span>© מיתר קבוצה 2026</span>
      <nav>
        <a href="/about.html">אודות</a> ·
        <a href="/investments.html">השקעות</a> ·
        <a href="/markets/index.html">שווקי פעילות</a> ·
        <a href="/contact.html">יצירת קשר</a>
      </nav>
    </div>
  </div>
</footer>

<a class="floating-whatsapp" href="https://wa.link/fh7lgw" aria-label="וואטסאפ" target="_blank" rel="noopener">💬</a>

<script src="/assets/js/main.js"></script>
</body>
</html>
```

Note: the source page's "פרויקטים בשיווק" list under Chalkidiki is, verified directly against the raw source, the identical Larnaca listings block (Casa Jaguar/Lorelei/Casa Jaguar/Harmony II/Ivory) reused as a sitewide "latest listings" widget — not Chalkidiki-specific content. It is intentionally not carried over here.

- [ ] **Step 2: Wire the Chalkidiki card into the Greece hub**

In `markets/greece/index.html`, replace this line (currently line 45):

```html
      <div class="card"><h3>כלקידיקי</h3><p class="text-muted">בקרוב</p></div>
```

with:

```html
      <a class="card" href="/markets/greece/chalkidiki.html">
        <h3>כלקידיקי</h3>
        <p>פרויקטים בשיווק בכלקידיקי, יוון.</p>
      </a>
```

- [ ] **Step 3: Verify against the local static server**

```bash
python3 -m http.server 8791 &
sleep 1
curl -s http://localhost:8791/markets/greece/chalkidiki.html | grep -c "Astons"
curl -s http://localhost:8791/markets/greece/chalkidiki.html | grep -c "גולדמן זאקס"
curl -s http://localhost:8791/markets/greece/index.html | grep -c '/markets/greece/chalkidiki.html'
curl -s http://localhost:8791/markets/greece/index.html | grep -c "בקרוב"
kill %1
```

Expected: the first three counts are `1` or higher; the last count is `0` — confirming no "coming soon" placeholder remains on the Greece hub.

- [ ] **Step 4: Commit**

```bash
git add markets/greece/chalkidiki.html markets/greece/index.html
git commit -m "Add Greece/Chalkidiki page and wire it into the Greece hub"
```

---

### Task 4: Gazi, Athens project page + wire into the Athens hub

**Files:**
- Create: `markets/greece/athens/gazi-athens.html`
- Modify: `markets/greece/athens/index.html:32` (add a second card alongside Vision Museum)

**Interfaces:**
- Consumes: same shared CSS classes as Tasks 1–3, plus `.form-grid` (used by `vision-museum.html`'s embedded contact form — same pattern reused here).
- Produces: the URL `/markets/greece/athens/gazi-athens.html`.

- [ ] **Step 1: Write the Gazi, Athens page**

Create `markets/greece/athens/gazi-athens.html`:

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Gazi, Athens | יוון | מיתר קבוצה</title>
<link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>

<header class="site-header">
  <div class="container">
    <a class="logo" href="/index.html"><img src="/assets/img/logo.png" alt="מיתר – Real Estate & Investments"></a>
    <nav class="main-nav">
      <a href="/about.html">אודות</a>
      <a href="/investments.html">השקעות</a>
      <a href="/markets/index.html">שווקי פעילות</a>
      <a href="/contact.html">יצירת קשר</a>
    </nav>
    <div class="header-actions">
      <a class="btn btn-primary" href="/contact.html">צור קשר</a>
      <button class="nav-toggle" aria-label="תפריט">☰</button>
    </div>
  </div>
</header>

<section class="section">
  <div class="container">
    <div class="breadcrumb"><a href="/markets/index.html">שווקי פעילות</a> / <a href="/markets/greece/index.html">יוון</a> / <a href="/markets/greece/athens/index.html">אתונה</a> / Gazi, Athens</div>
    <h1>Gazi, Athens</h1>
    <p style="font-size:20px">גאזי, אתונה</p>

    <h2>חלון הזדמנויות להשקעה ביוון</h2>
    <p>אחרי שנים של משבר, יוון הופכת לאחת המדינות המבטיחות באירופה.</p>
    <div class="stat-row">
      <div class="stat"><div class="stat-value">6%-</div><div class="stat-label">ירידה באינפלציה, מ-9% ל-3% ב-2023</div></div>
      <div class="stat"><div class="stat-value">2026</div><div class="stat-label">צפי לעליית מחירי הנדל"ן עד סוף השנה</div></div>
      <div class="stat"><div class="stat-value">68%+</div><div class="stat-label">עלייה בהשקעות זרות בנדל"ן ב-2022</div></div>
      <div class="stat"><div class="stat-value">30M</div><div class="stat-label">תיירים מבקרים ביוון מדי שנה</div></div>
      <div class="stat"><div class="stat-value">2022</div><div class="stat-label">נבחרה לכלכלה המצטיינת בשיעורי הצמיחה הטובים באירופה</div></div>
    </div>
    <p class="text-muted">בהשוואה לשיאה הכלכלי לפני המשבר, הפוטנציאל עוד רחוק מלהיות ממומש: נכון לתחילת 2023, מחירי הנדל"ן ביוון עדיין נמוכים ב-20% מהשיא של 2008 (מקור: דוח בנק פיראוס).</p>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <h2>הלוקיישן</h2>
    <h3>שכונה ייחודית ותוססת</h3>
    <p>אחת השכונות הטרנדיות באתונה, מקושטת באמנות רחוב וגרפיטי, עם מסעדות, טברנות, ברים ורחובות מלאים באנשים בכל שעות היממה. בעלת מורשת תרבותית, חללי אמנות והופעות חיות, מתפרסת סביב מפעל הגז הישן שמשמש כיום כמוזיאון וחלל מרכזי לתערוכות. ממוקמת כ-1.4 ק"מ משכונת Psirri, הידועה בחיי הלילה התוססים שלה.</p>
    <h3>בקרבת מוקדים תרבותיים ומוסדות השכלה</h3>
    <ul>
      <li>1.8 ק"מ – האקרופוליס</li>
      <li>1.5 ק"מ – רחוב הקניות הראשי Ermou</li>
      <li>1.2 ק"מ – המשולש ההיסטורי</li>
      <li>1.2 ק"מ – האגורה העתיקה</li>
      <li>1.2 ק"מ – שכונת Psirri</li>
      <li>500 מ' – הטכנופוליס, מרכז הופעות חיות</li>
      <li>350 מ' – תחנת מטרו Keramikos</li>
      <li>300 מ' – מוזיאון Benaki</li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    <h2>הבניין</h2>
    <p>בניין פינתי מואר, בן 7 קומות, עם 20 דירות, מרפסת ומחסן לכל דירה, קומת מסחר, חדר כושר, וגג משותף עם נוף לאקרופוליס.</p>
    <h3>האדריכל — Pieris.Architects</h3>
    <p>חברה עטורת שבחים שהוקמה ב-1976 ובסיסה באתונה. המשרד מתמקד בקשר שבין החלל המעוצב לעירוניות, לטבע ולתרבות של סביבת הנכס.</p>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <h2>מפרט טכני</h2>
    <div class="card-grid">
      <div class="card">
        <h3>חדר אמבטיה</h3>
        <p>מקלחון בהתאמה אישית (1.50×0.80 / 1.70×0.80 / 1.80×0.80), ברז אמבטיה Silver, אסלה וכיור בגימור לבן, מראה בהתאמה אישית, מנורת תקרה, מגבות ומדפי עץ.</p>
      </div>
      <div class="card">
        <h3>חדר שינה</h3>
        <p>ריצוף גרניט 60×120, מזגן, מיטה בהתאמה אישית (160×200 / 200×180), ארון בגדים בהתאמה אישית, שידות צד, מראה, מנורות שולחן ותקרה.</p>
      </div>
      <div class="card">
        <h3>סלון</h3>
        <p>ריצוף גרניט 60×120, מזגן, ספה בהתאמה אישית, שולחן קפה, טלוויזיה 50 אינץ', מחיצה עם שולחן עבודה מותאם אישית, ספרייה בהתאמה אישית, וילונות ואביזרי נוי.</p>
      </div>
      <div class="card">
        <h3>מטבח</h3>
        <p>ריצוף גרניט 60×120, מטבח מאובזר עם קלפה עליונה, כיריים קרמיות דו-אזוריות, מקרר 115 ליטר, ברז Black Mat, כיור 54×44.</p>
      </div>
      <div class="card">
        <h3>ריהוט חוץ</h3>
        <p>ריצוף גרניט 60×120, שולחן קפה, כיסאות ועציצים למרפסת.</p>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <h2>תנאי העסקה</h2>
    <div class="stat-row">
      <div class="stat"><div class="stat-value">20% / 80%</div><div class="stat-label">לוח תשלומים: בחתימה / באכלוס</div></div>
      <div class="stat"><div class="stat-value">רבעון 2, 2024</div><div class="stat-label">אכלוס</div></div>
    </div>
    <h3>ניהול הנכס</h3>
    <p>חברת ניהול המנהלת למעלה מ-75 פרויקטים באירופה מלווה את הפרויקט והרוכשים לאורך כל תהליך הרכישה ועד לקבלת המפתח.</p>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <h2>הפוטנציאל הכלכלי</h2>
    <div class="stat-row">
      <div class="stat"><div class="stat-value">7%-9%</div><div class="stat-label">תשואה שנתית צפויה לדירה בפרויקט מ-Airbnb</div></div>
      <div class="stat"><div class="stat-value">10%+</div><div class="stat-label">עלייה שנתית בתפוסת יחידות אירוח באתונה</div></div>
      <div class="stat"><div class="stat-value">75%</div><div class="stat-label">תפוסה שנתית ליחידות תיירות ונופש באתונה (נכון ל-2023)</div></div>
    </div>
  </div>
</section>

<section class="section center">
  <div class="container center">
    <h2>רוצים לדעת עוד על הפרויקט?</h2>
    <p class="text-muted">השאירו פרטים ונחזור אליכם עם הצעה:</p>
    <!-- static site: wire this form to a backend (Formspree/Getform) before go-live -->
    <form class="form-grid" style="max-width:560px;margin:0 auto" action="#" method="post">
      <div class="full"><label for="ga-name">שם מלא</label><input type="text" id="ga-name" name="name" required></div>
      <div><label for="ga-email">דוא"ל</label><input type="email" id="ga-email" name="email" required></div>
      <div><label for="ga-phone">טלפון</label><input type="tel" id="ga-phone" name="phone"></div>
      <div class="full"><button type="submit" class="btn btn-primary">שליחה</button></div>
    </form>
  </div>
</section>

<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-logo"><img src="/assets/img/logo-white.svg" alt="מיתר"></div>
      <div><div>מגדל משה אביב, ז'בוטינסקי 7, רמת גן, קומה 39</div></div>
    </div>
    <div class="footer-bottom">
      <span>© מיתר קבוצה 2026</span>
      <nav>
        <a href="/about.html">אודות</a> ·
        <a href="/investments.html">השקעות</a> ·
        <a href="/markets/index.html">שווקי פעילות</a> ·
        <a href="/contact.html">יצירת קשר</a>
      </nav>
    </div>
  </div>
</footer>

<a class="floating-whatsapp" href="https://wa.link/fh7lgw" aria-label="וואטסאפ" target="_blank" rel="noopener">💬</a>

<script src="/assets/js/main.js"></script>
</body>
</html>
```

Note on the two stat sections: the source page's "financial potential" block uses two adjacent animated counters (`data-to-value="9"` prefixed `%`, and `data-to-value="7"` prefixed `-%`) to display a single combined range, matching the same `"7%-11%"`-style range formatting used elsewhere on the source site (e.g. Larnaca's Casa Jaguar). Verified directly against the raw page source's `data-to-value` attributes on 2026-07-14, not assumed.

- [ ] **Step 2: Add the Gazi Athens card to the Athens hub**

In `markets/greece/athens/index.html`, the current card-grid (lines 31-36) is:

```html
    <div class="card-grid">
      <a class="card" href="/markets/greece/athens/vision-museum.html">
        <h3>Vision Museum</h3>
        <p>פרויקט המוזיאון — אקסרכיה, שכונת המוזיאון, אתונה.</p>
      </a>
    </div>
```

Replace it with:

```html
    <div class="card-grid">
      <a class="card" href="/markets/greece/athens/vision-museum.html">
        <h3>Vision Museum</h3>
        <p>פרויקט המוזיאון — אקסרכיה, שכונת המוזיאון, אתונה.</p>
      </a>
      <a class="card" href="/markets/greece/athens/gazi-athens.html">
        <h3>Gazi, Athens</h3>
        <p>פרויקט גאזי — שכונת גאזי, אתונה.</p>
      </a>
    </div>
```

- [ ] **Step 3: Verify against the local static server**

```bash
python3 -m http.server 8791 &
sleep 1
curl -s http://localhost:8791/markets/greece/athens/gazi-athens.html | grep -c "Pieris.Architects"
curl -s http://localhost:8791/markets/greece/athens/gazi-athens.html | grep -c "Keramikos"
curl -s http://localhost:8791/markets/greece/athens/gazi-athens.html | grep -c 'form-grid'
curl -s http://localhost:8791/markets/greece/athens/index.html | grep -c '/markets/greece/athens/gazi-athens.html'
kill %1
```

Expected: all four counts are `1` or higher, confirming the new project page renders and the Athens hub links to it alongside Vision Museum.

- [ ] **Step 4: Commit**

```bash
git add markets/greece/athens/gazi-athens.html markets/greece/athens/index.html
git commit -m "Add Gazi, Athens project page and wire it into the Athens hub"
```
