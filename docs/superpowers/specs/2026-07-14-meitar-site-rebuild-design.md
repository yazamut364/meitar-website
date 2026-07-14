# Meitar Group Website Rebuild — Design

## Background

Meitar Group (מיתר) is a real-estate marketing/investment company. Their current
site (https://meitargroup.co.il/) is locked out of its own admin panel, so the
CMS can no longer be managed. The goal is to rebuild the site from scratch on a
new WordPress install the user already has hosting for, carrying over the
existing content and visual identity, refreshed lightly. A domain is not yet
connected; that step and new project/content additions come in a later phase.

## Goals

- Recreate the current site's pages and content on a new WordPress + Elementor
  build, so the user has a fully working, editable site ready to go live as
  soon as they connect a domain.
- Preserve brand identity (logo, color palette, Hebrew RTL) while giving the
  layout, spacing, and typography a light modern refresh.
- Keep the build directly editable going forward (Elementor, no custom code
  the user can't touch themselves).

## Non-goals (this phase)

- Purchasing or connecting a new domain — the user will do this once ready.
- Adding new projects/markets or new content beyond what exists on the current
  site — planned as a follow-up round once the user has that material.
- Any account, security, or plugin-purchase changes on the user's WordPress
  install.

## Site map

> **Update (2026-07-14, during execution):** The target WordPress install
> already has two draft pages ("Sample Home Page" and `/yartkonim/`) that
> turned out to be two versions of the same new project, "פרויקט נופי
> הירקון, פתח תקווה" — not part of the meitargroup.co.il source site, and
> not disposable demo content. Per the user, this project's **content**
> (not its existing design) is one of the "new projects" to fold into the
> new site now, as a third project page under Israel alongside Rehovot, at
> `/markets/israel/yarkon-park/`. Its design must still come only from
> meitargroup.co.il, matching every other page (see Global Constraints in
> the implementation plan). See the plan's "Site state" section and Task 8
> for the full breakdown.

Pages to rebuild, mirroring the current site's structure:

1. **בית (Home)** — hero banner (currently featuring the Athens "Museum
   neighborhood" investment opportunity), 4 service cards (sales team,
   telemarketing hub, marketing management, project branding), quick links to
   the 5 markets, a news/press feed section.
2. **אודות (About)** — "who we are" intro, 3 team bios (אברהם אבוטבול, עו"ד
   רומי קאופמן, קרן מילר), "הכלים שלנו" — 5 service-tool cards (press/media,
   inbound marketing, social media, marketing automation/bots, sales events).
3. **השקעות (Investments)** — intro copy + 3 subsections: נדל"ן חו"ל
   (foreign RE), נדל"ן מסחרי (commercial RE), נדל"ן מניב (income-producing RE).
4. **שווקי פעילות (Markets)** — hub page linking to 5 country pages: ישראל,
   קפריסין, ספרד (קוסטה דל סול), יוון, אוהיו. Each country page keeps its
   existing project sub-pages (e.g. Israel/Rehovot, Greece/Athens "Vision
   Museum") as a template pattern that can be duplicated for new projects
   later.
5. **יצירת קשר (Contact)** — form (full name, company name, email, phone,
   newsletter opt-in checkbox, message, submit), office address (מגדל משה
   אביב, ז'בוטינסקי 7, רמת גן, קומה 39), WhatsApp link/button.

## Design & branding approach

- Keep the existing navy-blue "M" logo, blue/white palette, and RTL Hebrew
  layout — this is a refresh, not a rebrand.
- Modernize: more whitespace between sections, card-based layouts for
  services/team/projects, a clean Hebrew-friendly sans-serif type pairing,
  subtle Elementor scroll/hover animations.
- Images and renders are reused from the current site (the user's own
  company assets) — downloaded and re-uploaded into the new WordPress media
  library.
- Install a WordPress accessibility plugin equivalent to the widget on the
  current site, to keep the new site compliant with Israeli accessibility
  regulations (תקנות נגישות).

## Build process

- Work directly in the user's live WordPress admin via their already
  logged-in Chrome session (Claude in Chrome), using Elementor to build each
  page.
- Build and content-migrate page by page, following the site map above.
- No custom PHP/theme code — everything stays editable through Elementor so
  the user (or anyone else) can maintain it going forward.
- No domain purchase/connection, no new content beyond migration, no account
  or security settings changes — flag anything in those categories to the
  user before acting.

## Open items for a later round

- New projects/markets and additional content to add once the user has that
  material ready.
- Domain purchase/connection once the user has a domain.
- **10 pages found on the old site's full `sitemap.xml` that are out of
  scope for this round**, per the user (2026-07-14) — build the original
  11-page site map first, add these later:
  - A whole missing top-level page: `/residential-real-estate/` ("מגורים")
  - `/markets/cyprus/limassol/` (3 named projects: Owl Residence, DNA Villa,
    Mockingbird Residence)
  - `/markets/cyprus/larnaca/`
  - `/markets/greece/chalkidiki/`
  - `/markets/greece/athens/gazi-athens/` (second Athens project, alongside
    Vision Museum)
  - 3 standalone ad-campaign landing pages (separate from the main nav):
    `/costad-del-sol-01/`, `/paphos/` (Luxury Apartment, Paphos),
    `/elementor-landing-page-4260/` (Cleveland Ohio)
