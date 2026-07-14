# Cyprus & Greece Deferred Sub-Pages — Design

## Background

The static HTML rebuild ([[2026-07-14-meitar-site-rebuild-design.md]]) shipped
the original 11-page site map plus the new Yarkon Park project. Four sub-pages
were deferred at the time because their content hadn't been pulled yet:
Cyprus/Limassol, Cyprus/Larnaca, Greece/Chalkidiki, and a second Athens
project ("Gazi, Athens"). This round builds those four.

Still out of scope (per the user, unchanged): the "מגורים" (Residential)
top-level nav page, and the 3 standalone ad-campaign landing pages (Costa del
Sol 01, Paphos, Cleveland Ohio).

## Content source

The old site (meitargroup.co.il) is still publicly reachable even though its
CMS admin is locked out, so all four pages' copy is pulled live from there
during implementation (verified reachable 2026-07-14, HTTP 200 on all four
URLs). No images are carried over — see Design approach below.

## Current placeholders being replaced

- `markets/cyprus.html` has a muted-text line: "יעדים נוספים בקפריסין: לרנקה,
  לימסול **(בקרוב)**" — no links.
- `markets/greece/index.html` has a card-grid with a real link to Athens and
  a non-linked placeholder card: "כלקידיקי — **בקרוב**".
- `markets/greece/athens/index.html` has a card-grid with one real card
  (Vision Museum) and room for a second.

## File structure

- **`markets/cyprus.html`** (edited in place, stays at this path — no rename,
  no nav-link updates needed elsewhere) — restructured to match the
  `markets/greece/index.html` hub pattern: keep the existing intro/local
  partner copy, replace the muted placeholder line with a proper "אזורי
  פעילות" card-grid section linking to the two new pages below.
- **`markets/cyprus/limassol.html`** (new directory) — Cyprus + Limassol
  market overview copy, then the 3 named projects (Owl Residence, DNA Villa,
  Mockingbird Residence) as `.listing-card` entries in a `.listing-grid`
  section (the pattern already used for Ohio's 8 property listings), each
  with a `<dl>` spec list (size, rooms, notable features, occupancy date
  where known).
- **`markets/cyprus/larnaca.html`** (same directory) — Cyprus + Larnaca
  market overview copy, then its named projects as the same
  `.listing-grid`/`.listing-card` pattern. Exact project list/copy is
  re-verified against the live source during implementation (the scoping
  fetch showed a likely duplicate "Casa Jaguar" entry that needs resolving,
  not assumed to be two distinct projects).
- **`markets/greece/chalkidiki.html`** (sibling to `greece/index.html`,
  matching how `israel/rehovot.html` sits next to `israel/index.html`) —
  market/economic overview copy only; no named projects were found on the
  source page.
- **`markets/greece/athens/gazi-athens.html`** (sibling to
  `vision-museum.html`) — single project page following the Vision Museum
  page's structure: neighborhood/location section, building spec, architect,
  unit features, payment terms, contact form.

## Nav / hub wiring

- `markets/cyprus.html`: muted placeholder line → real card-grid linking to
  `cyprus/limassol.html` and `cyprus/larnaca.html`.
- `markets/greece/index.html`: the non-linked "כלקידיקי (בקרוב)" card becomes
  a real `<a class="card">` to `greece/chalkidiki.html`.
- `markets/greece/athens/index.html`: add a second `<a class="card">` for
  Gazi, Athens alongside the existing Vision Museum card.
- No other pages link to Cyprus/Greece sub-content today (confirmed:
  `index.html` and `markets/index.html` only link to `markets/cyprus.html`
  itself, which is unchanged), so no site-wide link sweep is needed.

## Design approach

- No project photos. Confirmed no existing page (Israel, Greece, Ohio, etc.)
  uses project imagery — only the shared logo — so these four pages stay
  consistent with the rest of the site: text- and card-based, using the
  existing `.card`, `.card-grid`, `.listing-card`, and `.listing-grid`
  classes/components already defined in `assets/css/style.css`. No new CSS
  components are introduced.
- Same header/footer/WhatsApp-button boilerplate as every other page, same
  breadcrumb pattern (`שווקי פעילות / קפריסין / לימסול`, etc.).
- Hebrew RTL copy, same tone/register as the existing market pages (adapted
  from the source site's copy, not a verbatim scrape dump).

## Non-goals (this round)

- The "מגורים" residential top-level page.
- The 3 standalone ad-campaign landing pages.
- Contact form backend wiring (tracked separately, still open from the prior
  round).
- Any image sourcing/hosting for the new project cards.
