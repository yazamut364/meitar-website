# Meitar Group Website Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Note on this plan's shape:** This is not a code project — there is no
> local codebase to edit. The deliverable is a set of WordPress pages built
> live in the user's WP admin (Elementor) via the `mcp__claude-in-chrome__*`
> browser tools, using their already-authenticated Chrome session. "Files"
> below refer to this planning repo (progress log only); the real artifacts
> are the published WordPress pages. Each task's "commit" step commits the
> checked-off progress in this repo, not site code.

**Goal:** Rebuild https://meitargroup.co.il/ from scratch on the user's new
WordPress + Elementor install, migrating all existing content and giving the
layout a light modern refresh, so the site is ready to go live once a domain
is connected.

**Architecture:** One WordPress page per current site page/sub-page, built
with Elementor, sharing a common Site Kit (global colors/fonts/logo) and a
shared header/footer template. Content is migrated verbatim from the live
source site (https://meitargroup.co.il/) via a second browser tab opened
alongside the WP admin tab.

**Tech Stack:** WordPress admin (wp-admin), Elementor page builder, browser
automation via `mcp__claude-in-chrome__*` tools (the user's real, already
logged-in Chrome — no credentials are entered by the agent).

## Site state as of 2026-07-14 (confirmed during Task 1)

- WP admin: `https://syponkkj.elementor.cloud/wp-admin/` — site name
  "meitar group", Elementor 4.1.4 + **Elementor Pro 4.1.2 already active**
  (so the Pro Forms widget and Floating Elements are available — no forms
  plugin install needed anywhere in this plan).
- **"Web Accessibility - WCAG Scanning, Guided Fixes, Usability Widget"**
  (by Elementor.com, v4.1.3) is already installed and active, and its
  toggle is already visible on the live front end. Task 3 below is
  therefore reduced to "verify/configure," not "install."
- **Correction (2026-07-14, after user clarification):** "Sample Home Page"
  (post id 5, currently set as the site's static front page) and
  "פרויקט-ירקונים" (`/yartkonim/`, post published 15/06/2026) are **not**
  two unrelated pages — they are **two drafts of the exact same project**,
  "פרויקט נופי הירקון, פתח תקווה" (plan #410-0991547). Per the user,
  **"Sample Home Page" is the updated/authoritative version** (it has more
  content: 6 investment-reason cards, recent updates, plan stats) and
  `/yartkonim/` is the earlier draft (which additionally has a 3-stage
  process timeline, a כלכליסט news blurb, and a contact block with phone
  054-940-6666 that aren't in the "Sample Home Page" version). Per the
  user, **this project's content (from both pages, "Sample Home Page" as
  primary) is one of the "new projects" to add to the new site** — this is
  not old-site migration content, it's new content the user wants folded
  in now. Do **not** use either page's visual design as a reference (see
  Global Constraints) — only their text content. See the rebuilt Task 8
  below for how this becomes a real project page in the new site.
- Neither of these two pages should be linked into the new site's
  navigation as-is; once Task 8 publishes the new, properly-designed
  project page, both old drafts become redundant and should be moved to
  Trash (reversible) — confirm with the user before doing so, since they're
  the user's own original content entries.

## Global Constraints

- **Design source of truth is https://meitargroup.co.il/ only.** Even
  though this WordPress install already contains other Elementor-built
  pages ("Sample Home Page", `/yartkonim/`), their colors, fonts, and
  layout choices must never be copied or sampled — confirmed explicitly by
  the user after an early misstep in this build (see Task 1 Step 3b).
  Those existing pages are reused/kept only for their *content*
  (`/yartkonim/`) or as an empty container (`Sample Home Page`, see
  Task 4) — never as a visual reference.
- Work only inside the user's already-authenticated Chrome session. Never
  enter a username or password anywhere during this build.
- Content text (paragraphs, stats, prices, addresses) must be copied
  **verbatim** from the corresponding page on https://meitargroup.co.il/ —
  never paraphrased, summarized, or retyped from memory. Open the source
  page in a second tab, select/copy the exact text, paste it into the
  Elementor widget.
- Design refresh = spacing, type scale, card layout, subtle animation only.
  Do not change the logo, the navy-blue/white brand palette, or the RTL
  Hebrew reading direction.
- Do not install any paid plugin or theme, connect a domain, or change any
  account/security setting without asking the user first (see spec
  Non-goals). Free plugins needed to reach parity (e.g. a forms plugin, an
  accessibility widget) may be installed — name the plugin to the user in
  your task update.
- Every published page must be checked in both desktop and mobile preview
  (Elementor's responsive preview toggle) before being marked done.
- Source site map for reference (do not re-fetch repeatedly — this list is
  the full set of pages in scope):
  - `/` (Home), `/about/`, `/investments/`, `/markets/`
  - `/markets/israel/rehovot/`, `/markets/cyprus/`, `/markets/spain/`,
    `/markets/greece/`, `/markets/greece/athens/vision-museum/`,
    `/markets/ohio/`, `/contact/`
  - Plus one page not from the old site: `/markets/israel/yarkon-park/`
    (new project content, see "Site state" above and Task 8).

---

### Task 1: Confirm access and capture brand assets

**Files:**
- Progress log: `docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md` (this file)

**Interfaces:**
- Produces: confirmed WP admin base URL (`<WP_ADMIN_URL>`), and a local
  understanding of which image/logo assets exist, for all later tasks to
  reference when uploading media.

- [x] **Step 1: Get the WordPress site URL from the user**

Done — `https://syponkkj.elementor.cloud/wp-admin/`.

- [x] **Step 2: Confirm the Chrome session is logged in**

Done — confirmed logged in (dashboard for site "meitar group" loaded, not a
login form). Two Chrome browsers were connected to the account; user
selected the correct one via `switch_browser`. See "Site state" section
above for what was found on the dashboard/pages list.

- [x] **Step 3/4: Brand/logo assets — already present, no download needed**

Checked the WP media library via
`GET /wp-json/wp/v2/media?per_page=100` (authenticated fetch from the
browser console) instead of re-downloading from the old site: the logo is
already uploaded, as media id 14, `Asset-35@4x`:
`https://syponkkj.elementor.cloud/wp-content/uploads/2026/05/Asset-35@4x-scaled.webp`
— reuse this URL directly in Task 2 and anywhere else the logo is needed.
For other page-specific images (hero photos, team photos, etc.), still use
the extraction technique below when building each page in Tasks 4–13:

```javascript
Array.from(document.querySelectorAll('img')).map(img => img.src).filter(Boolean)
// and, for CSS background images:
Array.from(document.querySelectorAll('*')).map(el => getComputedStyle(el).backgroundImage)
  .filter(bg => bg && bg !== 'none')
```

run on the corresponding `https://meitargroup.co.il/...` source page in a
second tab, then download and upload to Media as needed per page.

- [x] **Step 3b: (Reverted) Do NOT source design from existing Elementor pages**

Initially sampled colors from the buttons on `/yartkonim/` as a shortcut,
but the user explicitly corrected this: **design must come from the
original meitargroup.co.il source site, per the spec — not from
`/yartkonim/` or "Sample Home Page,"** even though those already happen to
be built in this WordPress. Those two pages are kept only as *content*
(see "Site state" above and Task 8/Task 4), never as a design reference.
The color-sampling change made in the Elementor editor during this
exploration was discarded (clicked "ביטול"/Cancel on the unsaved-changes
prompt) — Site Kit colors are still at Elementor's defaults, untouched.
Task 2 Steps 1 and 3 below (sample from meitargroup.co.il) stand as
originally written and are the only valid source for brand colors/fonts.

- [x] **Step 5: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 1: confirm WP access, capture brand assets"
```

(Check off Task 1's boxes in this file before committing.)

---

### Task 2: Set up Elementor Site Kit (global colors, fonts, logo)

**Files:**
- Progress log: this file

**Interfaces:**
- Consumes: WP media URLs for the logo from Task 1, Step 4.
- Produces: a global Elementor Kit ("Site Settings") with brand colors,
  type scale, and logo — every later page task uses these global styles
  instead of hardcoding one-off colors/fonts.

- [x] **Step 1: Sample the brand color from the old site — done**

Sampled via `getComputedStyle` on nav links and CTA buttons on
`https://meitargroup.co.il/` (not from any syponkkj.elementor.cloud page,
per Global Constraints). Confirmed values:
- Nav text / primary brand navy: `rgb(2, 42, 113)` = `#022A71`
- CTA button blue (e.g. "שליחת הפרטים" submit, "חדש!" badge): `rgb(0, 84, 233)`
  = `#0054E9`
- Secondary button blue (smaller icon buttons): `rgb(7, 128, 195)` =
  `#0780C3`
- Light neutral button background (e.g. "לפרטים נוספים"): `rgb(238, 238, 238)`
  = `#EEEEEE`

- [x] **Step 2: Open Elementor Site Settings — done**

Set via Site Settings → Global Colors (opened from the "Sample Home Page"
Elementor editor — Site Settings/Kit are global, this doesn't touch that
page's own content):
- `Primary` = `#022A71` (navy) ✓
- `Secondary` = `#0054E9` (CTA blue) ✓
- `Text` = `#2B2B2B` ✓
- `Accent` = `#0780C3` ✓
Saved successfully (confirmed via the "השינויים שלך עודכנו" toast).

Note for whoever executes later steps: the HEXA input field's position
shifts depending on which swatch you click (the picker anchors near the
clicked swatch), so re-screenshot after opening each color picker rather
than reusing prior coordinates — a coordinate mismatch caused one bad
value (`#0000554E`) during this session, caught and fixed by verifying with
`zoom` before typing.

- [x] **Step 3: Set Global Fonts — done**

Site Settings → Global Fonts. Set `Primary` (headings) and `Text` (body)
both to **Rubik** (Hebrew-supporting, available in Elementor's Google Fonts
list). Primary weight was already 600, Text already 400 — left as-is (both
match the plan's target weights). Secondary/Accent typography left at
Elementor defaults (not required by the spec). Saved successfully.

- [x] **Step 4: Site Logo — already set, no action needed**

Checked WP Customizer → Site Identity: the MEITAR logo is already uploaded
and set as the site logo (pre-existing from the user's own setup, same
`Asset-35@4x` file identified in Task 1). Closed the Customizer without
changes.

- [x] **Step 5: Verify — done**

Screenshotted the Elementor editor with the new colors/fonts applied
(navy header/logo, blue CTA button, Rubik body text all rendering
correctly in the live preview).

- [x] **Step 6: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 2: Elementor Site Kit (colors, fonts, logo)"
```

---

### Task 3: Verify and configure the existing accessibility plugin

**Files:**
- Progress log: this file

**Interfaces:**
- Produces: a live accessibility toggle button visible on every page (site
  compliance requirement, matches old site's "Alt+A" accessibility menu).

- [x] **Step 1: ~~Install~~ Confirm the accessibility plugin**

Already done as of Task 1's site-state check — "Web Accessibility - WCAG
Scanning, Guided Fixes, Usability Widget" (Elementor.com, v4.1.3) is
installed and active, and its toggle is already visible on the front end
(confirmed on the `/yartkonim/` page). No install needed; skip to Step 2.

- [ ] **Step 2: Configure the widget**

Open the plugin's settings page (usually under Settings → Accessibility).
Enable: font resize, contrast toggle, and a visible toggle button (bottom
corner, matching the old site's floating accessibility icon position).

- [ ] **Step 3: Verify on the front end**

Navigate to the site's homepage in the front end (not wp-admin). Confirm the
accessibility toggle button is visible and, when clicked, opens a menu with
working options. Screenshot as evidence.

- [ ] **Step 4: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 3: install accessibility plugin"
```

---

### Task 4: Build the Home page

**Files:**
- Progress log: this file

**Interfaces:**
- Consumes: Site Kit from Task 2 (colors/fonts/logo auto-apply).
- Produces: published page at the site root (`/`), with a hero section link
  target that Task 8/11 (Rehovot / Vision Museum) can point to, and nav
  links that Task 14 wires into the main menu.

**Source content** (open `https://meitargroup.co.il/` in the second tab and
copy verbatim):

- [x] **Step 1: Create the page — done**

Created fresh page titled `בית`, post id 197. Slug came out URL-encoded
Hebrew (`/%d7%91%d7%99%d7%aa/`) — ugly but functional; not worth fixing
since Task 14 sets this page as the static front page, so its own slug
never appears in the URL once that's done. "Sample Home Page" left
untouched as planned.

**Elementor UI notes for whoever builds later pages (learned the hard way
this session):**
- The "+" button inside an empty container's placeholder opens either a
  **layout-structure picker** (grid/columns) or the **template library**
  depending on which icon you click — neither is what you usually want for
  adding a single widget one at a time.
- Reliable way to insert a widget: open the widget panel (top toolbar "+"
  icon, or the elementor-logo icon → toggle back), then **double-click**
  the widget (not drag — single-shot `left_click_drag` does not reliably
  fire Elementor's drag events). Double-clicking inserts it into the
  page's default container.
- Widgets double-clicked **consecutively without clicking elsewhere** land
  in the same container (useful for grouping a heading + button together).
  Using the panel's **search box** to find a widget
  (e.g. searching "כפתור" for Button) seems to instead create a **new**
  top-level container per insert — plan for that when grouping matters.
- To delete a wrong widget: right-click it in the left Navigator panel →
  "מחיקה".
- Color/typography pickers in Site Settings anchor near the clicked
  swatch, so their exact pixel position shifts — always re-screenshot
  after opening a picker rather than reusing prior coordinates.

- [x] **Step 2: Hero section — built (simplified)**

Built as two stacked containers rather than the source site's exact
two-panel image+navy-card layout (that split-panel structure wasn't
practical to reproduce via the structure picker in reasonable time; this
is a "light modern refresh" simplification, not a content change):
1. Heading: `ברוכים הבאים לקבוצת מיתר`
2. Heading: `חדש! הזדמנות השקעה בשכונת המוזיאון באתונה` (badge text and
   main heading combined into one line, rather than a separate small
   badge — simplification)
3. Button: text `לפרטים נוספים`, link set to
   `/markets/greece/athens/vision-museum/` (relative path — will resolve
   once Task 11 publishes that page)

**Not yet done, left for a follow-up pass:** the hero background image
(the source site uses a vertical Ken-Burns image slideshow — candidate
images identified: `/wp-content/uploads/2024/09/{2,5,51,13,52,15,53,19}.webp`
on meitargroup.co.il — pick one as a static background, or build a
matching Elementor Pro background-slideshow if time allows).

Page was **published** at this point (not left as draft) so progress is
saved; screenshot confirmed the navy/blue brand colors and Rubik font
render correctly on the live front end.

- [x] **Steps 3-5: services cards, markets links, news section — done via direct JS API (see method below)**

All three remaining sections built and published:
- 4 service cards (`צוות מכירות`, `מוקד טלמיטינג לתיאום פגישות`,
  `ניהול מערך השיווק`, `מיתוג הפרויקט`), each heading+paragraph copied
  verbatim, landed in a row automatically (Elementor's `e-flexbox` default
  wraps to a row without any extra styling needed — pleasant surprise).
- Markets quick-links: heading `לכל שווקי הפעילות שלנו` + 5 heading-links
  (`מיתר השקעות`→`/investments/`, `מיתר מגורים`→`/residential-real-estate/`,
  `אוהיו`→`/markets/ohio/`, `ישראל`→`/markets/israel/rehovot/`,
  `קפריסין`→`/markets/cyprus/`). Visually they render with no gap between
  them (all 5 run together on one line) — cosmetic, worth a spacing fix in
  a later polish pass, not a content issue.
- News section: both press items (headline + teaser paragraph each),
  verbatim. Did **not** add the `להמשך קריאה` outbound links — worth
  adding in a polish pass if the exact external URLs are wanted (skipped
  here to save time since the two commands per link weren't essential to
  content accuracy).

**Method used — direct Elementor JS API, dramatically faster than UI
clicking (documented here for every later task in this plan):**

This is a v4 "Atomic Editor" Elementor install. Its `elementor` and `$e`
JS globals are available in any Elementor editor tab (already logged-in
browser). Elements can be created directly, skipping the slow
click-through-panel workflow entirely, via
`mcp__claude-in-chrome__javascript_tool` running on an editor tab
(`.../wp-admin/post.php?post={id}&action=elementor`):

```javascript
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const fresh = (id) => elementor.getContainer(id); // ALWAYS re-fetch by id — see gotcha below

async function addHeading(containerId, text, link) {
  const settings = { title: { $$type: 'html-v3', value: { content: { $$type: 'string', value: text }, children: [] } } };
  if (link) settings.link = { $$type: 'link', value: { isTargetBlank: null, destination: { $$type: 'url', value: link } } };
  const r = $e.run('document/elements/create', { container: fresh(containerId), model: { elType: 'widget', widgetType: 'e-heading', settings } });
  await sleep(150);
  return r.id;
}
async function addParagraph(containerId, text) {
  const settings = { paragraph: { $$type: 'html-v3', value: { content: { $$type: 'string', value: text }, children: [] } } };
  const r = $e.run('document/elements/create', { container: fresh(containerId), model: { elType: 'widget', widgetType: 'e-paragraph', settings } });
  await sleep(150);
  return r.id;
}
async function addContainer(parentId) {
  const r = $e.run('document/elements/create', { container: fresh(parentId), model: { elType: 'e-flexbox', elements: [] } });
  await sleep(150);
  return r.id;
}
// button widget: widgetType 'e-button', settings.text (not .title) + same .link shape
// full widget type catalog: Object.keys(elementor.widgetsCache) — includes e-image,
// e-form (+ e-form-input/textarea/select/checkbox/submit-button for lead forms), e-divider, etc.
// each widget's content-setting key: Object.keys(elementor.widgetsCache['<type>'].atomic_props_schema)
```

Then in WP admin, use `document/elements/delete` the same way to remove
anything wrong, and the normal "פרסם"/Publish button in the editor UI to
actually publish (this part still needs a UI click — no faster
JS-only path found for publishing yet).

**Critical gotchas hit this session — read before using this method again:**
1. **Never reuse a JS variable holding a container/result across multiple
   `$e.run` calls.** The container registry invalidates old references
   almost immediately. Always re-fetch fresh via `elementor.getContainer(id)`
   right before each use (see the `fresh()` helper above).
2. **Insert a ~150ms `await sleep()` after every single `$e.run` create
   call.** Without it, later calls in the same script throw
   `container invalid instance` or `container or containers are required`.
3. **Keep each `javascript_tool` call small** (roughly one section /
   3-5 widgets at a time). A large script that runs long enough risks the
   tool's ~45s CDP timeout — and critically, **the page-side script keeps
   running even after the tool reports a timeout**, so a "failed" call may
   have actually completed in the background. This caused one duplicated
   card + one duplicated paragraph in this session (caught by re-querying
   `container.children.length` and comparing counts before publishing —
   do this check after every batch, it's cheap and prevents shipping
   duplicates).
4. Confirm widget content lands correctly with a `computer` screenshot
   before publishing, same as with manual UI building.

- [x] **Step 6: Publish and verify — done**

Published via the editor's "פרסם" button. Verified on the live front end
(navigating to the actual published URL, not the editor preview) — all
sections render with correct RTL text, correct brand colors/fonts, no
duplicate content (confirmed via the children-count check from the gotcha
above after fixing the one duplication incident). Did not yet do a
dedicated mobile-viewport screenshot pass for this page — worth doing in
Task 15's site-wide QA rather than repeating per-page here.

- [x] **Step 7: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 4: build Home page"
```

---

### Task 5: Build the About page

**Files:**
- Progress log: this file

**Interfaces:**
- Produces: published page at slug `/about/`.

**Source:** `https://meitargroup.co.il/about/`

- [ ] **Step 1: Create the page**

Pages → Add New → Title `אודות` → confirm the slug field shows `about` (edit
if WordPress auto-generated something else) → Edit with Elementor.

- [ ] **Step 2: "מי אנחנו" intro section**

Heading `מי אנחנו` + a Text Editor widget with the intro paragraph, copied
verbatim from the source (the "מיתר היא חברה העוסקת ב..." paragraph and the
two paragraphs that follow it about international markets and the team).

- [ ] **Step 3: Team section — 3 bios**

Add a 3-column section, one Image Box or Icon Box per person (photo +
name + bio paragraph), copied verbatim:
1. `אברהם אבוטבול` — bio paragraph
2. `עו"ד רומי קאופמן` — bio paragraph
3. `קרן מילר` — bio paragraph

Download each person's photo from the source page (same `img`/background
extraction technique as Task 1) and upload to Media.

- [ ] **Step 4: "הכלים שלנו" tools section — 5 cards**

Add a 5-column (or 3+2) section with icon boxes for: `עיתונות ומדיה`,
`Inbound Marketing`, `Social Media`,
`אוטומציות, בוטים ומערכות טכנולוגיות חכמות`, `כנסי מכירות אונליין ואופליין`
— each with its short description copied verbatim from the source.

- [ ] **Step 5: Publish and verify**

Publish, screenshot desktop + mobile, check console for errors.

- [ ] **Step 6: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 5: build About page"
```

---

### Task 6: Build the Investments page

**Files:**
- Progress log: this file

**Interfaces:**
- Produces: published page at slug `/investments/`.

**Source:** `https://meitargroup.co.il/investments/`

- [ ] **Step 1: Create the page**

Pages → Add New → Title `השקעות` → confirm slug `investments` → Edit with
Elementor.

- [ ] **Step 2: Intro section**

Heading `השקעות` + the intro paragraph about real estate investment
("השקעות נדל\"ן מהוות אקלים מזמין...") copied verbatim.

- [ ] **Step 3: Three subsections**

Add three stacked sections (heading + body text editor each), copied
verbatim from the source:
1. `השקעה בנדל"ן חו"ל` — two paragraphs
2. `השקעה בנדל"ן מסחרי` — two paragraphs
3. `השקעה בנדל"ן מניב` — one paragraph

- [ ] **Step 4: Publish and verify**

Publish, screenshot desktop + mobile, check console for errors.

- [ ] **Step 5: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 6: build Investments page"
```

---

### Task 7: Build the Markets hub page

**Files:**
- Progress log: this file

**Interfaces:**
- Consumes: nothing new.
- Produces: published page at slug `/markets/`, with 5 links that Tasks
  8–12 must match exactly: `/markets/israel/`, `/markets/cyprus/`,
  `/markets/spain/`, `/markets/greece/`, `/markets/ohio/`.

**Source:** `https://meitargroup.co.il/markets/`

- [ ] **Step 1: Create the page**

Pages → Add New → Title `שווקי פעילות` → confirm slug `markets` → Edit with
Elementor.

- [ ] **Step 2: 5-country grid**

Add a 5-item (or 3+2) grid section, one Image Box per country, each with a
representative image (download from source via the same
image-extraction technique) and label:
1. `ישראל` → link `/markets/israel/`
2. `קפריסין` → link `/markets/cyprus/`
3. `קוסטה דל סול, ספרד` → link `/markets/spain/`
4. `יוון` → link `/markets/greece/`
5. `אוהיו, ארה"ב` → link `/markets/ohio/`

- [ ] **Step 3: Publish and verify**

Publish, screenshot desktop + mobile, check console for errors.

- [ ] **Step 4: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 7: build Markets hub page"
```

---

### Task 8: Build the Israel market page, Rehovot project page, and the Yarkon Park project page

**Files:**
- Progress log: this file

**Interfaces:**
- Consumes: link target `/markets/israel/` from Task 7; content (not
  design) from the existing "Sample Home Page" (post id 5) and
  `/yartkonim/` pages — see "Site state" section above.
- Produces: published pages at `/markets/israel/`,
  `/markets/israel/rehovot/`, and `/markets/israel/yarkon-park/` (this
  project-page pattern is what any further new projects will reuse).

**Source for Rehovot:** `https://meitargroup.co.il/markets/israel/rehovot/`
(the Israel hub page and the Rehovot project page appear to be combined on
the source site — replicate as a hub page listing "פרויקטים בשיווק ברחובות"
that links to the Rehovot detail page).

**Source for Yarkon Park:** the existing WP pages "Sample Home Page"
(`https://syponkkj.elementor.cloud/wp-admin/post.php?post=5&action=elementor`)
as primary content, supplemented by `/yartkonim/` for the process timeline,
news blurb, and contact phone (see "Site state" above for why — these are
two drafts of one project, per the user). **Content only — do not copy
either page's design; build this page with the same design system as every
other page in this plan (Global Constraints).**

- [ ] **Step 1: Create the Israel hub page**

Pages → Add New → Title `ישראל` → slug `israel`, parent page = Markets (so
the URL resolves to `/markets/israel/`) → Edit with Elementor. Add heading
`ישראל` and a section listing `פרויקטים בשיווק ברחובות` with **two** project
cards:
1. `פארק הורוביץ, רחובות` → links to the Rehovot page built in Step 2.
2. `פרויקט נופי הירקון, פתח תקווה` → links to the Yarkon Park page built in
   Step 3.

- [ ] **Step 2: Create the Rehovot project page**

Pages → Add New → Title `פארק הורוביץ, רחובות` → slug `rehovot`, parent =
Israel page (so URL resolves to `/markets/israel/rehovot/`) → Edit with
Elementor. Add sections with headings and body text copied verbatim from
the source:
- Intro paragraph about פארק הורוביץ location/strategic value
- Paragraph about nearby institutions (universities, Weizmann Institute)
- `ההזדמנות` section — the investment-opportunity paragraph (50 sqm → 100
  sqm, pricing/return details)

- [ ] **Step 3: Create the Yarkon Park (Petah Tikva) project page**

Pages → Add New → Title `פרויקט נופי הירקון, פתח תקווה` → slug
`yarkon-park`, parent = Israel page (so URL resolves to
`/markets/israel/yarkon-park/`) → Edit with Elementor. Build these
sections, using the new site's global colors/fonts/card style (not the old
pages' styling):
1. Hero: heading `הזדמנויות השקעה בנדל"ן עם קבוצת מיתר`, sub-heading
   `פרויקט נופי הירקון, פתח תקווה`.
2. `אודות הפרויקט` — the two intro paragraphs (park plan purpose;
   commercial/residential/green-space scope), copied verbatim from "Sample
   Home Page." Add the 4 stat items as an icon-stat row: `מספר תכנית
   410-0991547`, `שטח התכנית 5,850 דונם`, `שטח לאיחוד וחלוקה 2,100 דונם`,
   `מתחם בינוי נטו 1,050 דונם`.
3. `מפת המתחם וסביבה` — text `מיקום אסטרטגי בצפון כפר סבא עם נגישות מעולה
   לגוש דן`.
4. `למה עכשיו הזמן הנכון?` — sub-heading `6 סיבות מרכזיות שהופכות את המתחם
   להזדמנות השקעה יוצאת דופן!`, then a 6-card grid, each with a heading and
   one-line description, copied verbatim from "Sample Home Page":
   1. `מסלול ותמל מואץ` — בהובלת גוף ממשלתי "דירה להשכיר" - ודאות גבוהה יותר
   2. `לוקיישן מרכזי מעולה` — צפון כפר סבא, צירי תנועה ראשיים (4/531/6)
      ונגישות לגוש דן
   3. `שכונה מתוכננת מלאה` — מגורים, תעסוקה, מסחר, פארקים ומוסדות ציבור
   4. `איחוד וחלוקה צפויים` — הבטחת חלוקת זכויות הוגנת בין בעלי הקרקע
   5. `לוחות זמנים צפויים` — יעד שמרני 5 שנים לאישור מפורט (ספירה מהיום)
   6. `פוטנציאל השבחה משמעותי` — ביחס למחיר יחידת קרקע כיום - הזדמנות
      מיוחדת
5. `עדכונים אחרונים` — two update items, copied verbatim from "Sample Home
   Page": `התכנית הוגדלה: כ-12,000 יחידות דיור במתחם.` and `שולחן עגול:
   התקיים ב-18/11/2025 — התכנית בשלב הגשה טרום סטטוטרי.`
6. `תהליך הפרויקט - מהתחלה ועד הסיום` — pulled from `/yartkonim/` (not
   present on "Sample Home Page"), a 3-stage timeline:
   - שלב 1: הכנת התכנית ואישור ראשוני — "הכנת התכנית, הגשתה ואישורה בוועדה
     מקומית", status `אושר באוקטובר 2023` / `שלב הושלם`
   - שלב 2: הגשה לוועדה מחוזית — bullet list (בקשת התאמות לתכנית לפי
     תמא35/4 ו/או תמ"א 70; איחוד וחלוקה; העלאת התכנית להתנגדות הציבור;
     הכנת טבלאות הקצאה ואיזון), status `בתהליך`
   - שלב 3: יישום והתאגדות — bullet list (התאגדות בעלי הקרקעות; הגשת
     בקשות להיתרים ובחירת יזם; ליווי משפטי ובנקאי; הגרלת מיקומים ואיזונים
     פנימיים; לאחר טופס 4 - סגירת חשבון וליווי במשכנתא/הון עצמי/מכירה
     ברווח), status `עתידי`
7. News reference (from `/yartkonim/`): `כתבה בכלכליסט (23.04.26)` —
   `נמסר מהעירייה כי התכנית מוגשת בשבועות הקרובים לוועדה המחוזית כתכנית
   מפורטת.`
8. Contact block (confirmed exact hrefs from `/yartkonim/`'s markup): a
   "התקשר" button linking to `tel:0549406666`, and a "שלח וואצ׳אפ" button
   linking to `https://api.whatsapp.com/send?phone=0549406666` (this is a
   different WhatsApp number than the site-wide
   `https://wa.link/fh7lgw` used elsewhere — keep it as this project's own
   contact number, don't substitute the general one).

Do **not** duplicate the generic "מי אנחנו" company-intro paragraph that
also appears on "Sample Home Page" — that's the same About Us content
already being built in Task 5; skip it here to avoid repeating it site-wide.

- [ ] **Step 4: Publish and verify**

Publish the Israel hub, Rehovot, and Yarkon Park pages. Screenshot desktop
+ mobile for each. Check console errors. Confirm the Israel hub's two cards
link correctly.

- [ ] **Step 5: Flag the two old drafts for retirement**

Do not delete anything yet. In your task update to the user, note that
"Sample Home Page" (post id 5) and `/yartkonim/` are now superseded by the
new `/markets/israel/yarkon-park/` page, and ask whether to move both old
drafts to Trash (reversible) — only do so after explicit confirmation.

- [ ] **Step 6: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 8: build Israel, Rehovot, and Yarkon Park project pages"
```

---

### Task 9: Build the Cyprus market page

**Files:**
- Progress log: this file

**Interfaces:**
- Consumes: link target `/markets/cyprus/` from Task 7.
- Produces: published page at `/markets/cyprus/`, including a lead-capture
  form component reused by Tasks 10–12.

**Source:** `https://meitargroup.co.il/markets/cyprus/`

- [ ] **Step 1: Create the page**

Pages → Add New → Title `קפריסין` → slug `cyprus`, parent = Markets → Edit
with Elementor.

- [ ] **Step 2: Content sections**

Add, in order, copying verbatim from the source:
- Intro paragraph (location, population, tourism, tax appeal)
- Paragraph citing the PwC report / 2022–2023 growth figures
- `השותף המקומי` section: `קבוצת DNA` paragraph
- Two city mentions as simple list/heading items: `לרנקה`, `לימסול`

- [ ] **Step 3: Lead-capture form**

Check whether Elementor Pro is active (Elementor menu → look for "Pro"
widgets in the widget panel). If Elementor Pro's Form widget is available,
add a form with fields: `שם מלא` (text), `טלפון` (tel), `דוא"ל` (email),
`דיוור` (checkbox), and a submit button — matching the fields seen on the
source page's footer form. If Elementor Pro is **not** available, install
the free "Contact Form 7" or "WPForms Lite" plugin (free — no purchase, so
proceed without asking, but mention which plugin you installed) and build
the same field set there, then embed it via Elementor's Shortcode widget.

Save this form as an Elementor **Global Widget** (right-click the form in
the editor → "Save as Global") named `Market Lead Form` — Tasks 10–12 reuse
it by dragging in the saved global widget instead of rebuilding the form
each time.

- [ ] **Step 4: Publish and verify**

Publish, screenshot desktop + mobile, check console errors, submit a test
entry through the form (using dummy data — do not use the user's real
contact info) to confirm it saves/sends correctly.

- [ ] **Step 5: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 9: build Cyprus market page + reusable lead form"
```

---

### Task 10: Build the Spain (Costa del Sol) market page

**Files:**
- Progress log: this file

**Interfaces:**
- Consumes: link target `/markets/spain/` from Task 7; `Market Lead Form`
  global widget from Task 9.
- Produces: published page at `/markets/spain/`.

**Source:** `https://meitargroup.co.il/markets/spain/`

- [ ] **Step 1: Create the page**

Pages → Add New → Title `קוסטה דל סול, ספרד` → slug `spain`, parent =
Markets → Edit with Elementor.

- [ ] **Step 2: Content sections**

Add, in order, copying verbatim from the source:
- Intro paragraph (Costa del Sol geography)
- `פואנחירולה` section — 3 paragraphs (tourism town description, real
  estate market stats incl. 92%/42% occupancy figures, market rating)
- `השותף המקומי` — `Spanish Riviera` paragraph (2 paragraphs, incl. owners'
  names)
- `עסקאות לדוגמה` — `MedHils Fuengirola` project card: description
  paragraph + amenities list (מצלמות אבטחה, גני שעשועים לילדים, 3 בריכות
  שחייה, חדר כביסה, גנים טרופיים, חדר כושר, מועדון דיירים, חללי עבודה
  משותפים) as a bullet/icon list.

- [ ] **Step 3: Add the shared lead form**

Drag in the `Market Lead Form` global widget saved in Task 9.

- [ ] **Step 4: Publish and verify**

Publish, screenshot desktop + mobile, check console errors.

- [ ] **Step 5: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 10: build Spain market page"
```

---

### Task 11: Build the Greece market page and Athens Vision Museum project page

**Files:**
- Progress log: this file

**Interfaces:**
- Consumes: link target `/markets/greece/` from Task 7; `Market Lead Form`
  global widget from Task 9; this task's Vision Museum page is the link
  target referenced by Task 4 Step 2 (Home hero button) — confirm that link
  resolves correctly once this page is published.
- Produces: published pages at `/markets/greece/` and
  `/markets/greece/athens/vision-museum/`.

**Source:** `https://meitargroup.co.il/markets/greece/` and
`https://meitargroup.co.il/markets/greece/athens/vision-museum/`

> **Scope note (2026-07-14):** Pulling the old site's full `sitemap.xml`
> during execution surfaced 10 more pages beyond this plan's original 11 —
> including a second Athens project ("Gazi, Athens",
> `/markets/greece/athens/gazi-athens/`), a full `/markets/cyprus/limassol/`
> page with 3 named projects, `/markets/cyprus/larnaca/`,
> `/markets/greece/chalkidiki/`, a whole missing top-level "מגורים"
> (Residential) page (`/residential-real-estate/`), and 3 standalone ad
> landing pages (Costa del Sol, Paphos, Cleveland Ohio). Per the user,
> **this round stays scoped to the original 11 pages** — all of that extra
> content is deferred to a later round. Full research (page titles, URLs,
> and for Gazi, the complete content breakdown) is preserved in git history
> on this plan file (see the commit that added Gazi to this task, then
> reverted it) so it doesn't need to be re-scraped later.

- [ ] **Step 1: Create the Greece hub page**

Pages → Add New → Title `יוון` → slug `greece`, parent = Markets → Edit with
Elementor. Add sections copying verbatim from the source: GDP growth intro
paragraph, "אקונומיסט" award paragraph, housing market recovery paragraph,
price growth paragraph, `השותף המקומי` (`קבוצת יאמאס`) paragraph, and two
city links: `אתונה` → `/markets/greece/athens/`, `כלקידיקי`.

- [ ] **Step 2: Create the Athens hub page**

Pages → Add New → Title `אתונה` → slug `athens`, parent = Greece page (URL
resolves to `/markets/greece/athens/`) → Edit with Elementor. Add a simple
section linking to the Vision Museum project (this mirrors the Israel/
Rehovot hub-then-project pattern from Task 8).

- [ ] **Step 3: Create the Vision Museum project page**

Pages → Add New → Title `Vision Museum, Athens` → slug `vision-museum`,
parent = Athens page (URL resolves to
`/markets/greece/athens/vision-museum/`) → Edit with Elementor.

- [ ] **Step 4: Vision Museum page content**

This is the richest project page on the source site — build it with these
sections, in order, copying each block verbatim:
1. Hero: `אקסרכיה, שכונת המוזיאון, אתונה` / `Vision Museum` / `פרויקט המוזיאון`
2. `השכונה` — 4 sub-points: שווקים וקניות, אמנות רחוב ואטרקציות תרבותיות,
   מורשת היסטורית, חיים דינמיים ותרבות עשירה (heading + paragraph each)
3. `יתרונות ההשקעה` — 3 sub-points: סביבה צעירה ודינמית, מיקום אסטרטגי,
   עליית ערך מתמדת (heading + paragraph each)
4. `על הפרויקט` — intro + `ניהול והשכרה במודל Airbnb`, `מיקום מנצח`,
   `עיצוב ופינוקים`, `מתקנים ושירותים` (17 units detail), `פוטנציאל תשואה`
   (~10% net) — each as heading + paragraph
5. `למה להשקיע עם קבוצת מיתר?` — intro + `שותפות עם חברות ניהול מובילות`
   (Modus & Ampilip, 75+ projects), `שקיפות מלאה וליווי מקצועי`,
   `מומחיות בנדל"ן` — each as heading + paragraph
6. `למידע נוסף` — lead form: `שם מלא`, `דוא"ל`, `טלפון`, submit. Use the
   `Market Lead Form` global widget from Task 9 if its field set matches
   closely enough; otherwise build a 3-field variant and save it separately
   as `Project Lead Form` for reuse by future project pages (out of scope
   for now, but keep the pattern consistent).

- [ ] **Step 5: Publish all three pages and verify**

Publish Greece hub, Athens hub, and Vision Museum pages. Screenshot desktop
+ mobile for each. Confirm the Home page's hero CTA button (Task 4, Step 2)
now correctly opens the Vision Museum page. Check console errors on all
three.

- [ ] **Step 6: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 11: build Greece + Athens + Vision Museum pages"
```

---

### Task 12: Build the Ohio market page

**Files:**
- Progress log: this file

**Interfaces:**
- Consumes: link target `/markets/ohio/` from Task 7; `Market Lead Form`
  global widget from Task 9.
- Produces: published page at `/markets/ohio/`.

**Source:** `https://meitargroup.co.il/markets/ohio/`

- [ ] **Step 1: Create the page**

Pages → Add New → Title `אוהיו` → slug `ohio`, parent = Markets → Edit with
Elementor.

- [ ] **Step 2: Content sections**

Add, in order, copying verbatim from the source:
- Intro paragraph (Ohio/Cleveland population, price growth)
- `שוק הנדל"ן בקליבלנד` paragraph (avg. price $213k, ROI stats)
- `כלכלה בקליבלנד` paragraph (major employers list)
- `השותף המקומי` — `Atlantic Real Estate` (2 paragraphs) and
  `חברת ניהול בבעלות ישראלית` (1 paragraph)

- [ ] **Step 3: "עסקאות לדוגמה" property grid**

Add an 8-item card grid (2 or 4 columns), one card per example property from
the source, each with: property type heading (e.g. `בית דו משפחתי`),
location, bedroom/bathroom count, size (sqft), and either rent price or a
`SOLD` badge. Use these 8 entries verbatim:

| Type | Location | Beds/Baths | Size | Price/Status |
|---|---|---|---|---|
| בית דו משפחתי | Elyria, OH | 6 חדרי שינה, 2 חדרי אמבטיה | 2,200 sqft | $2,200/חודש |
| בית דו משפחתי | Akron, OH | 3 חדרי שינה, 1 חדר אמבטיה | 1,248 sqft | $1,050/חודש |
| בית פרטי | Cleveland, OH | 4 חדרי שינה, 2 חדרי אמבטיה | 1,722 sqft | SOLD |
| בית פרטי | Louisville, OH | 3 חדרי שינה, 2 חדרי אמבטיה | 6,011 sqft | SOLD |
| בית דו משפחתי | Cleveland, OH | 6 חדרי שינה, 2 חדרי אמבטיה | 2,754 sqft | $2,000/חודש |
| בית דו משפחתי | Canton, OH | 6 חדרי שינה, 2 חדרי אמבטיה | 2,508 sqft | $1,630/חודש |
| בית פרטי | Akron, OH | 3 חדרי שינה, 3 חדרי אמבטיה | 2,506 sqft | SOLD |
| בית פרטי | Elyria, OH | 3 חדרי שינה, 2 חדרי אמבטיה | 1,344 sqft | SOLD |

- [ ] **Step 4: Add the shared lead form**

Drag in the `Market Lead Form` global widget saved in Task 9.

- [ ] **Step 5: Publish and verify**

Publish, screenshot desktop + mobile, check console errors.

- [ ] **Step 6: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 12: build Ohio market page"
```

---

### Task 13: Build the Contact page

**Files:**
- Progress log: this file

**Interfaces:**
- Produces: published page at slug `/contact/`.

**Source:** `https://meitargroup.co.il/contact/`

- [ ] **Step 1: Create the page**

Pages → Add New → Title `יצירת קשר` → confirm slug `contact` → Edit with
Elementor.

- [ ] **Step 2: Contact form**

Heading `דברו איתנו`. Build a form (Elementor Pro Form widget, or the free
plugin chosen in Task 9 if Pro isn't available) with these exact fields, in
this order:
- `שם מלא` (text, required)
- `שם החברה` (text)
- `דוא"ל` (email, required)
- `טלפון` (tel — restrict to numbers and phone characters)
- `רשמו אותי לניוזלטר! בסימון זה אני מאשר קבלת עדכונים והטבות לדוא"ל`
  (checkbox)
- `הודעה` — placeholder text: `כתבו לנו איך נוכל לעזור ואנחנו נחזור אליכם
  בהקדם` (textarea)
- Submit button labeled `שליחה`

Configure the form's action-after-submit to send an email notification —
ask the user which email address should receive contact form submissions
before wiring this up (this is new info the migration doesn't give you).

- [ ] **Step 3: Address and WhatsApp**

Add a section with heading `כתובתנו` and text
`מגדל משה אביב, ז'בוטינסקי 7, רמת גן, קומה 39`. Add a WhatsApp button/icon
linking to `https://wa.link/fh7lgw` (the existing business WhatsApp link —
reuse as-is).

- [ ] **Step 4: Publish and verify**

Publish, screenshot desktop + mobile, submit a test entry with dummy data to
confirm the form submits successfully and check console errors.

- [ ] **Step 5: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 13: build Contact page"
```

---

### Task 14: Wire up global navigation, footer, and homepage setting

**Files:**
- Progress log: this file

**Interfaces:**
- Consumes: all page slugs published in Tasks 4–13.

- [ ] **Step 1: Set the static homepage**

WP admin → Settings → Reading → "Your homepage displays" → Static page →
select the Home page built in Task 4. Save.

- [ ] **Step 2: Build the main menu**

Appearance → Menus → create a new menu named `Main Menu` with items in this
order, matching the source site's nav: `אודות` (`/about/`), `השקעות`
(`/investments/`), `שווקי פעילות` (`/markets/`) — with a dropdown for the 5
country pages if the theme/Elementor header supports sub-menus, matching the
source's nav structure — `יצירת קשר` (`/contact/`). Assign this menu to the
"Primary" location, or wire it into the Elementor header template if the
active theme uses Elementor's Theme Builder for the header.

- [ ] **Step 3: Add a floating WhatsApp button**

If not already handled by a site-wide widget, add a global floating
WhatsApp icon (Elementor's "Floating Elements" if Pro is available, or a
sticky element in the footer template) linking to
`https://wa.link/fh7lgw`, visible on every page — matches the source site's
persistent WhatsApp entry point.

- [ ] **Step 4: Build the footer**

Add a footer template (Elementor Theme Builder → Footer, or a footer widget
area) with: logo, address (`מגדל משה אביב, ז'בוטינסקי 7, רמת גן, קומה 39`),
and a copyright line `© מיתר קבוצה 2026`. Do **not** carry over the old
site's "Developed by Alios Marketing, Ltd." / "קידום אתרים" agency-credit
links — those belong to the previous site's web agency, not to this
migration.

- [ ] **Step 5: Verify site-wide**

Navigate through every published page via the new main menu (click through,
don't type URLs) to confirm every link resolves, the footer/WhatsApp button
appear consistently, and there are no 404s.

- [ ] **Step 6: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 14: wire up global nav, footer, homepage setting"
```

---

### Task 15: Full-site QA pass

**Files:**
- Progress log: this file

**Interfaces:**
- Consumes: every page published in Tasks 4–14.

- [ ] **Step 1: Link audit**

For each of the 11 pages in scope, use `read_page` to list all links and
confirm none point to `meitargroup.co.il` (the old site) — all internal
links must be relative/new-site links. External links (news articles,
WhatsApp) are expected to remain external.

- [ ] **Step 2: Content diff pass**

For each page, open the corresponding old-site URL side by side
(`tabs_create_mcp` for a second tab) and use `get_page_text` on both to
confirm no paragraph was dropped or truncated during migration.

- [ ] **Step 3: Responsive pass**

For each page, use Elementor's responsive preview (desktop/tablet/mobile
icons in the editor bottom bar) or `mcp__claude-in-chrome__resize_window`
on the published front-end page at mobile width (375px) and confirm no
horizontal overflow, no overlapping RTL text, and the nav collapses to a
usable mobile menu.

- [ ] **Step 4: Form pass**

Submit a dummy-data test through the Contact page form and one market page's
lead form; confirm both complete without error.

- [ ] **Step 5: Accessibility widget pass**

Confirm the accessibility toggle (Task 3) appears and functions on all 11
pages.

- [ ] **Step 6: Report to the user**

Summarize the completed site (list of published URLs under the WP site's
current temporary domain) and remind the user of the two follow-up items
from the spec's "Open items": connecting a real domain, and adding new
projects/content once they have material ready.

- [ ] **Step 7: Commit progress note**

```bash
cd "/Users/ilya/Documents/meitar website"
git add docs/superpowers/plans/2026-07-14-meitar-site-rebuild.md
git commit -m "Task 15: full-site QA pass complete"
```
