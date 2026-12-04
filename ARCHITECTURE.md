# Portfolio — Architecture & Audit Summary

## Theme and intro highlight

- The glass theme control appears when the neutral work area enters the viewport. It saves the selected theme in `localStorage` and restores it before styles load; dark remains the default.
- Light mode remaps neutral colors within `.theme-surface`, leaving the hero, intro, About, and project imagery in their original colors. Shared glass-control styles live in `styles/components/_theme-toggle.css`.
- `styles/text_reveal.js` preserves the introductory text and highlights `.intro-statement__highlight` after the text entrance finishes by dimming the surrounding words. The highlight remains active below the intro and reverses when scrolling back; reduced motion leaves all text white.

> Updated after Phase 3 refactor (2026-11-30). Single-file site: `index.html` + inlined footer (formerly `footer.html` via `<iframe>`), all styles through `styles/global.css` (`@import` chain).

## Structure (current)

- `index.html` — full page: skip link → `<header>` (navbar, logo only) → `<main id="main-content">` (hero, intro, tabs, 7 project carousels, Archive grid, footer) → scripts
- `<footer class="site-footer">` — inlined from `footer.html`; `.site-footer` is `position:relative; min-height:100vh` and `.section-footer` is `absolute; bottom:0` (replaces the old iframe's fixed positioning)
- `footer.html` — kept on disk, no longer referenced by index.html
- `styles/global.css` — CSS-only `@import` list (JS `@import`s removed — they never executed)
- `depreciated/`, `projects/` — legacy pages, out of scope, untouched

## Landmarks & headings (fixed)

- One `<h1>`: "Mário Gogh". Hero role + intro lede are `<p class="display-h1">` (class replicates h1 metrics — see `tipografia.css`)
- `<h2 class="sr-only">Selected work</h2>` + `<h2>Archive</h2>`; project names are `<h3 class="name_project">` (carousels) and `<h3 class="display-h1">` (archive)
- Footer email is `<h2 class="footer-display">` (replicates legacy `<h100>`)
- Skip link `.skip-link` → `#main-content`; `#navbar:focus-within` reveals off-canvas navbar for keyboard users

## Design tokens (`styles/root.css`)

Single `:root` block: fonts, neutral/brand colors, spacing scale (`--space-1…5` = 24/50/100/200/300px), layout (`--page-padding-x`), radius/shadow/motion, z-index (`--z-base/content/nav/toggle`), theme vars + `[data-theme="dark"]` overrides.

- **Breakpoints cannot be CSS vars** (invalid in `@media`) — canonical set documented here and applied literally:
  `375 / 480 / 600 / 768 / 1024 / 1200 / 1440px` (legacy files still contain stray values; consolidate opportunistically)
- Previously-undefined vars now defined: `--gold`, `--gold-color` (#D6AA3A), `--links-color100` (→ `--main-100`), theme vars
- Dead duplicate `.theme-toggle`/`.sr-only` blocks removed; `span1/ame/2/5` element selectors KEPT (used by `projects/archive/*.html`)

## Interactive components

- **Tabs** (`.tab-button`): `role="tablist/tab/tabpanel"`, `aria-selected`, `aria-controls`, arrow-key navigation
- **Carousels** (`.slideshow-container`): prev/next are `<button>` with `aria-label`; 113 progress bars are `<button aria-label="Go to slide N">`; bars keep 4px visual via `::before` inside a 44px hit area; `.prev/.next` min 44px on ≤768px
- Slides still use `onclick` on `.slide` divs (mouse convenience); keyboard path = prev/next buttons
- `.image-preview` hover-follow disabled on `≤768px`/`(hover:none)`

## A11y status

- `:focus-visible` global ring (`--links-svg`) + component overrides in `hover.css`
- `prefers-reduced-motion`: CSS kills transitions/AOS transforms; JS pauses `[autoplay]`/`[loop]` videos
- `alt` fixed on hero `document.write` images, flag, avatar; decorative SVGs `aria-hidden`; Spotify/SoundCloud/YouTube iframes titled
- Known remaining: ~60 carousel slide images keep generic `alt="Slide N"` (content images — could be enriched per-project later)

## Mobile status

- `100vw` → `100%` for slideshow elements at ≤768px (scrollbar overflow fix)
- `.tab-button`, `.button`, `.prev/.next`, `.progress-bar` meet 44px touch targets on mobile
- Tablet gap (601–1024px) still thin — compo.css covers 1024/1280/1366/1440; audit visually if issues appear

## Animation system (post-audit)

- **Tabs**: `.tab-panel.active` plays `tab-panel-in` (opacity + translateY 8px, 240ms ease-out)
- **Carousels**: single surviving init script (was 8 duplicated copies — 6 removed, 266 dead inline `onclick` attrs stripped + 7 dead `.loading`-class click scripts removed); slides crossfade via `opacity/visibility` 300ms (no display toggling); only the active slide's videos play; arrow keys work when focus is inside the carousel
- **Press feedback**: `.button`/`.tab-button`/`.prev`/`.next`/`.progress-bar` get `scale(0.97)`/`scaleY(1.6)` on `:active` (160ms ease-out)
- **Hero images**: `hero-fade-in` 500ms ease-out on `.hero_img_A/AB`
- All motion collapses under `prefers-reduced-motion` (global rule)

## Dead code (files left on disk per "remove dead imports only")

- Unused JS never loaded: `jquery.js`, `locomotive-scroll.*`, `smooth-slow-scroll.js`, `mansory.js`, `scroll.js`, `script.js`, `script_02.js`, `home-cover.js`, `tab_bar.js`, `content_loading.js`, `slideshow_1.js` (inline script is used instead), and the legacy `depreciated/js/theme-toggle.js` (replaced by `styles/theme_toggle.js`). NOTE: `loading_page.js` IS loaded (`index.html` head) and drives the intro loading screen.
- 0-byte: `mansory.css/.js`, `moreworks.css`; dead CSS: `gallery.css` (`#randomimag` unused)
- `mansory.css`/`moreworks.css`/`gallery.css` imports removed from `global.css`

## Fixed bugs (incidental)

- `id="#top"` → `id="top"` (back-to-top anchor now works)
- `mailto:hello@mariogogh.com.com` → `.com`; `target="blank"` → `_blank` ×7; invalid `href` on tab `<button>` removed
- `<style>` nested in `<script>` removed; entire duplicated head block removed; dead cookie-banner script removed (Elfsight handles consent)
- Duplicate AOS/elfsight/gtag loads halved; Typekit triple-load deduped to CSS `@import`s

## Media standardization & typography tokens (latest pass)

- **Slide frame**: `.slideshow-container` uses `aspect-ratio: 3200/1864` (matches reference imagery); `.slide` is `position:absolute; inset:0` and only `.slide.active` displays. All media (`img`, `.video`, `.slide_grid .item`) is `width/height:100%` + `object-fit:cover` at every breakpoint — image↔video switches produce zero layout shift.
- **Carousel controls**: `.prev`/`.next` are 44px circles — `rgba(18,18,18,.45)` + `backdrop-filter: blur(8px)` + `1px solid rgba(255,255,255,.2)`, thin-stroke (1.5) SVG chevrons via `currentColor`.
- **Type tokens**: full scale in `:root` (`--font-size-*`, `--line-height-*`, `--letter-spacing-*`, `--font-weight-*`); `tipografia.css` consumes them.
- **Font test**: `--font-active` switches all three font tokens. Active = `"InterDisplay","Inter var","Inter","DM Sans",sans-serif` (loaded via `rsms.me/inter/inter.css`, `font-optical-sizing:auto`). Revert = set `--font-active: var(--font-stack-dm-sans)`.
- **Gallery hover**: `.item-gallery` media zooms `scale(105%)`/embeds `scale(1.03)` over 300ms `cubic-bezier(0.23,1,0.32,1)`, hover-capable pointers only, transitions on base elements so un-hover animates back.
- **Cache-busting**: `index.html` links `global.css?v=4` and every local `@import` in `global.css` carry `?v=N` cache-busters (python http.server heuristic caching was serving stale CSS). Bump `v` on the `global.css` link and any changed `@import` after edits.

## Copy/a11y/affordance pass (latest)

- Copy fixes: "present in", "21h of interviews and tests", "better use of time in meetings", "Mário Gogh" accent normalization (6 spots + footer), "Strategy direction" (was "Estrategy"), missing colons/spaces/commas across TEAM credit blocks.
- Archive items: each `.work-list` empty `box-L-2collumn` now holds an `.eyebrown` discipline tag (AI · App concept / Brand identity / Web design · UX writing / Product design · Illustration / Web · iOS app / Visual identity) — derived from Behance slugs + legacy project pages; **flagged for author sign-off** (Officeless/Ethera/Novatics disciplines inferred).
- Alts: 112 generic "Slide N" → "<Project> case study — image N"; 27 slide videos got `aria-label`; hero artwork alt → "Selected artwork by Mário Gogh"; Instagram video-link got `aria-label="View Poster Lula on Instagram"`.
- Scroll-to-top: avatar + circle button are `<a href="#top">` (52px/64px targets, `display:block` hit area, global `:focus-visible` ring, reduced-motion → instant jump via `scroll-behavior:auto !important`).

## CSS architecture (7-1 + cascade layers)

- `styles/main.css` is the only stylesheet linked from `index.html`. It declares layers by first-use order: `abstracts < reset < base < layout < components < pages < themes < utilities` and `@import`s every partial with `layer(name)`.
- `abstracts/_variables.css` — all `:root` design tokens (colors, type scale, spacing, radii, z-index, cursor).
- `base/` — `_reset.css` (Eric Meyer), `_base.css` (a11y: skip-link/focus/reduced-motion), `_typography.css` (was tipografia.css), `_keyframes.css` (@keyframes extracted from hero_2/tab_bar).
- `layout/` — `_compo.css`, `_works.css`, `_header.css`.
- `components/` — 14 partials in original cascade order (thumbs, svg, button, links, gallery, theme-toggle, images, home-cover, masonry, states/hover, moreworks, slideshow, loading, tabs).
- `pages/` — `_hero.css`, `_hero_2.css`, `_sections.css`, `_footer.css`.
- `themes/_dark.css` — `[data-theme="dark"]` token overrides. `utilities/_utilities.css` — color/type/bg helpers, loaded last.
- Unused legacy files moved to `depreciated/` (`depreciated/js/`, `depreciated/css/`): 13 unreferenced scripts, dead CSS incl. locomotive-scroll. Only 4 JS files are live: `loading_page.js`, `page_transitions.js`, `section_moreworks.js`, `lazy-load.js`.
- CAUTION: unlayered CSS beats all layers — never link a stylesheet outside `main.css`, and always use `layer()` on `@import`.
- BUGFIX: defined missing `--hero-font-2` token and added missing comma in `body { font-family }` (was invalid → body fell back to Times; now resolves to the active font stack).
