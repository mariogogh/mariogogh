# Portfolio — Architecture & Audit Summary

## Theme and intro highlight

- The glass theme control appears when the neutral work area enters the viewport. It saves the selected theme in `localStorage` and restores it before styles load; dark remains the default.
- Light mode remaps neutral colors within `.theme-surface`, leaving the hero, intro, About, and project imagery in their original colors. Shared glass-control styles live in `styles/components/_theme-toggle.css`.
- `styles/text_reveal.js` preserves the introductory text and highlights `.intro-statement__highlight` after the text entrance finishes by dimming the surrounding words. The highlight remains active below the intro and reverses when scrolling back; reduced motion leaves all text white.

> Updated after Phase 3 refactor (2026-11-30). Single-file site: `index.html` + inlined footer (formerly `footer.html` via `<iframe>`), all styles through `styles/global.css` (`@import` chain).

## Structure (current)

- `index.html` — full page: skip link → `<header>` (navbar, logo only) → `<main id="main-content">` (hero, intro, tabs, 7 project carousels, Archive grid, footer) → scripts
- `<footer class="site-footer">` — inlined and outside `.GlobalPadding`/`.theme-surface`; it is sticky to the viewport bottom at `min-height:100svh`, with the hero color in either theme. The Archive section has an opaque, higher stacking layer so scrolling reveals the footer.
- `footer.html` — kept on disk, no longer referenced by index.html
- `styles/global.css` — CSS-only `@import` list (JS `@import`s removed — they never executed)
- `depreciated/`, `projects/` — legacy pages, out of scope, untouched
- `assets_depreciated/` — archived media and unused component styles keep their original paths under `images/` and `styles/`; they are not loaded by the live site.

## Landmarks & headings (fixed)

- One `<h1>`: "Mário Gogh". Hero role + intro lede are `<p class="display-h1">` (class replicates h1 metrics — see `tipografia.css`)
- `<h2 class="sr-only">Selected work</h2>` + `<h2>Archive</h2>`; project names are `<h3 class="name_project">` (carousels) and `<h3 class="display-h1">` (archive)
- Footer email is `<h2 class="footer-display">` (replicates legacy `<h100>`)
- Skip link `.skip-link` → `#main-content`; the floating navbar reappears for keyboard navigation when Tab is pressed in its active sections

## Design tokens (`styles/root.css`)

Single `:root` block: fonts, neutral/brand colors, spacing scale (`--space-1…5` = 24/50/100/200/300px), layout (`--page-padding-x`), radius/shadow/motion, z-index (`--z-base/content/nav/toggle`), theme vars + `[data-theme="dark"]` overrides.

- **Breakpoints cannot be CSS vars** (invalid in `@media`) — canonical set documented here and applied literally:
  `375 / 480 / 600 / 768 / 1024 / 1200 / 1440px` (legacy files still contain stray values; consolidate opportunistically)
- Previously-undefined vars now defined: `--gold`, `--gold-color` (#D6AA3A), `--links-color100` (→ `--main-100`), theme vars
- Dead duplicate `.theme-toggle`/`.sr-only` blocks removed; `span1/ame/2/5` element selectors KEPT (used by `projects/archive/*.html`)

## Interactive components

- **Tabs** (`.tab-button`): `role="tablist/tab/tabpanel"`, `aria-selected`, `aria-controls`, roving `tabindex` (only the active tab is in the Tab order), arrow-key navigation, and Home/End
- **Carousels** (`.slideshow-container`): prev/next are `<button>` with `aria-label`; 113 progress bars are `<button aria-label="Go to slide N">`; bars keep 4px visual via `::before` inside a 44px hit area; `.prev/.next` min 44px on ≤768px
- Slides still use `onclick` on `.slide` divs (mouse convenience); keyboard path = prev/next buttons
- `.image-preview` hover-follow disabled on `≤768px`/`(hover:none)`
- **Footer**: email hover/focus shows the `Copy email` placeholder and follows the pointer; click copies the address and briefly shows `Copied!`. The two replaceable SVG placeholders are `images/svg/footer-copy.svg` and `images/svg/footer-copied.svg`. While the revealed footer is idle, all catalog stickers appear in random order without sound, are draggable above the content, and reuse the avatar stickers' staggered falling exit when scrolling resumes. Add/remove sticker paths in `styles/stickers.js` to update both the avatar and footer.
- **Mobile typography**: About, Archive, and the portfolio tabs share `--font-size-section-mobile` (24–32px); project names retain the smaller mobile heading scale. Footer stickers use the same 96–180px responsive width as avatar stickers, with randomized positions.
- **Avatar vs. floating navbar**: the avatar is hidden in the hero and shown from the moment the intro enters the viewport; it stays visible while the page is idle or a carousel is used. The floating navbar tracks About, the selected Feed/Works view (including Archive), and Contact from their natural document positions; it independently hides after 1.2 seconds without scrolling or when a carousel is used. Both hide when the footer reaches the navigation line and return immediately on upward scrolling. `styles/navigation_state.js` supplies the shared footer/scroll-direction state and natural scroll target so sticky geometry cannot mark Contact early or break its anchor.
- **Work navigation**: the floating Feed/Works links and the portfolio tabs scroll to `#feed-filters` (24px from the viewport top) or the first case, `#case-itau` (84px desktop / 72px mobile). Direct hashes select the corresponding tab before scrolling.
- **Visual Feed**: three masonry columns on desktop and one on mobile; filters are All, Illustration, Graphic Design, Interface, Made with AI, Photography, and Music. Edit per-item `data-feed-category` (space-separated), `data-feed-title` (caption), `data-feed-description` (accessible description when distinct from the title), and optional `data-feed-href` (original link override) in `index.html`. Each linked item opens its original destination directly on all devices; embedded players keep playback controls and get a separate original link below. Captions use 12px regular text and 14px filled platform icons at 90% opacity, aligned to the right with a 16px inset: set `feed-caption--light` for white text and a dark bottom gradient, `feed-caption--dark` for near-black text and a white gradient, or add `feed-caption--none` to disable the gradient; no class defaults to white. Choose the icon with `feed-platform-instagram`, `feed-platform-behance`, `feed-platform-youtube`, `feed-platform-threads`, `feed-platform-linkedin`, `feed-platform-unsplash`, `feed-platform-spotify`, `feed-platform-soundcloud`, `feed-platform-dribbble`, `feed-platform-figma`, `feed-platform-bandcamp`, or `feed-platform-external`. Shared Phosphor and Simple Icons live in `styles/visual_feed.js` (licenses in `styles/visual_feed_icons.LICENSE`); gallery images and embeds use `--radius-feed` (12px).
- **Selected work cases**: the 12-column case grid collapses to 8/4 columns on tablet/mobile. `styles/case_studies.js` inserts project detail, results, and credits slides without replacing original case media; it moves existing credit content into the last slide and keeps verified Ame/Prism outcomes while leaving unverified metrics as placeholders. Mobile skips detail/credits and the top “The work” column. Case eyebrows, including the summary and “The work” labels, share the 12px caption token; body copy uses 80% opacity, and project details use two six-column text regions on desktop. Cover-derived palettes and cursor assets are editable there and in `images/svg/case-hand-*.svg`; the open hand points inward on each hovered side, while pressing and dragging follow the side or movement. Desktop interaction keeps the carousel at its original size without blur; dragging or clicking reveals the adjacent slide underneath. Click/keyboard transitions move horizontally without rotating the slide; drag retains its separate tilt. The first slide disables Back, and forward Next actions on the last slide advance to the next case. Controls hide on click/drag and return after 2 seconds of inactivity; progress remains visible throughout.
- **Workspace skills**: the supplied design skills are installed under `.github/skills/`; `work-co-design` includes its references and the supplied complete edition as `complete.md`.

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
- **Carousel readout**: the slide count stays in the accessibility tree but is visually hidden; the progress line remains visible and uses theme-aware track and fill colors.
- **Press feedback**: `.button`/`.tab-button`/`.prev`/`.next`/`.progress-bar` get `scale(0.97)`/`scaleY(1.6)` on `:active` (160ms ease-out)
- **Hero images**: `hero-fade-in` 500ms ease-out on `.hero_img_A/AB`
- **Hero stickers**: sit on the right of the hero artwork; they appear in sequence at 2s / 2.25s / 2.5s after loading or returning to the hero top, and fall in randomized order when scrolling starts. The interactive Easter Egg stickers fall independently when scrolling resumes, in randomized order with 160ms spacing (base spread capped at 800ms); direct drag/keyboard dismissal stays immediate.
- **Avatar sticker sound**: each avatar click (mouse, touch, or keyboard) plays a short, dry synthesized click via Web Audio; no asset or autoplay is used, and the visual interaction still works when audio is unavailable.
- All motion collapses under `prefers-reduced-motion` (global rule)

## Dead code (files left on disk per "remove dead imports only")

- Unused JS never loaded: `jquery.js`, `locomotive-scroll.*`, `smooth-slow-scroll.js`, `mansory.js`, `scroll.js`, `script.js`, `script_02.js`, `home-cover.js`, `tab_bar.js`, `content_loading.js`, `slideshow_1.js` (inline script is used instead), and the legacy `depreciated/js/theme-toggle.js` (replaced by `styles/theme_toggle.js`). NOTE: `loading_page.js` IS loaded (`index.html` head) and drives the intro loading screen.
- 0-byte: `mansory.css/.js`, `moreworks.css`; dead CSS: `gallery.css` (`#randomimag` unused)
- `mansory.css`/`moreworks.css`/`gallery.css` imports removed from `global.css`

## Fixed bugs (incidental)

- `id="#top"` → `id="top"` (back-to-top anchor now works)
- `mailto:hello@mariogogh.com.com` → `.com`; `target="blank"` → `_blank` ×7; invalid `href` on tab `<button>` removed
- `<style>` nested in `<script>` removed; entire duplicated head block removed; the third-party cookie widget and obsolete cookie-banner code were removed from the live and legacy pages.
- Duplicate AOS/gtag loads halved; Typekit triple-load deduped to CSS `@import`s

## Media standardization & typography tokens (latest pass)

- **Slide frame**: `.slideshow-container` uses `aspect-ratio: 3200/1864` (matches reference imagery); `.slide` is `position:absolute; inset:0` and only `.slide.active` displays. All media (`img`, `.video`, `.slide_grid .item`) is `width/height:100%` at every breakpoint — image↔video switches produce zero layout shift. Static case images use `contain`; videos and GIFs (including reduced-motion posters) use `cover` and 16px corners. Case wrappers must not use paint containment (`content-visibility: auto`): it clips dragged cards and the progress bar below the frame.
- **Carousel controls**: `.prev`/`.next` are 44px circles — `rgba(18,18,18,.45)` + `backdrop-filter: blur(8px)` + `1px solid rgba(255,255,255,.2)`, thin-stroke (1.5) SVG chevrons via `currentColor`.
- **Type tokens**: full scale in `:root` (`--font-size-*`, `--line-height-*`, `--letter-spacing-*`, `--font-weight-*`); `tipografia.css` consumes them.
- **Font test**: `--font-active` switches all three font tokens. Active = `"InterDisplay","Inter var","Inter","DM Sans",sans-serif` (loaded via `rsms.me/inter/inter.css`, `font-optical-sizing:auto`). Revert = set `--font-active: var(--font-stack-dm-sans)`.
- **Gallery hover**: `.item-gallery` images and local videos zoom to `scale(1.03)`/embeds to `scale(1.02)` after 160ms over 900ms `cubic-bezier(0.22,1,0.36,1)`; leaving restores the media over 600ms without delay. Hover-capable pointers only; reduced motion disables the movement.
- **Cache-busting**: `index.html` links `styles/main.css?v=7` and `styles/visual_feed.js?v=2`; changed local `@import`s in `main.css` carry `?v=N` cache-busters (python http.server heuristic caching was serving stale CSS). Bump `v` on the entry point and changed local imports or scripts after edits.
- **Page scrolling**: the document retains native vertical scrolling and keyboard/anchor navigation; only the root scrollbar is hidden in `styles/base/_base.css` so the preview does not display a separate gutter. Nested scroll areas are unaffected; hero stickers are clipped horizontally at the viewport edge so they cannot create sideways scrolling.

## Copy/a11y/affordance pass (latest)

- Copy fixes: "present in", "21h of interviews and tests", "better use of time in meetings", "Mário Gogh" accent normalization (6 spots + footer), "Strategy direction" (was "Estrategy"), missing colons/spaces/commas across TEAM credit blocks.
- Archive items: each `.work-list` empty `box-L-2collumn` now holds an `.eyebrown` discipline tag (AI · App concept / Brand identity / Web design · UX writing / Product design · Illustration / Web · iOS app / Visual identity) — derived from Behance slugs + legacy project pages; **flagged for author sign-off** (Officeless/Ethera/Novatics disciplines inferred).
- Alts: 112 generic "Slide N" → "<Project> case study — image N"; 27 slide videos got `aria-label`; hero artwork alt → "Selected artwork by Mário Gogh"; Instagram video-link got `aria-label="View Poster Lula on Instagram"`.
- Scroll-to-top: the 64px circle button scrolls to the top (global `:focus-visible` ring, reduced-motion → instant jump). The separate avatar button reveals surprise stickers.

## CSS architecture (7-1 + cascade layers)

- `styles/main.css` is the only stylesheet linked from `index.html`. It declares layers by first-use order: `abstracts < reset < base < layout < components < pages < themes < utilities` and `@import`s every partial with `layer(name)`.
- `abstracts/_variables.css` — all `:root` design tokens (colors, type scale, spacing, radii, z-index, cursor).
- `base/` — `_reset.css` (Eric Meyer), `_base.css` (a11y: skip-link/focus/reduced-motion), `_typography.css` (was tipografia.css), `_keyframes.css` (@keyframes extracted from hero_2/tab_bar).
- `layout/` — `_compo.css`, `_works.css`, `_header.css`.
- `components/` — partials in original cascade order (thumbs, svg, button, links, gallery, theme-toggle, home-cover, masonry, states/hover, moreworks, slideshow, loading, tabs); obsolete empty image and unused feed-viewer styles are archived under `assets_depreciated/styles/components/`.
- `pages/` — `_hero.css`, `_hero_2.css`, `_sections.css`, `_footer.css`.
- `themes/_dark.css` — `[data-theme="dark"]` token overrides. `utilities/_utilities.css` — color/type/bg helpers, loaded last.
- Unused legacy files moved to `depreciated/` (`depreciated/js/`, `depreciated/css/`): 13 unreferenced scripts, dead CSS incl. locomotive-scroll. Only 4 JS files are live: `loading_page.js`, `page_transitions.js`, `section_moreworks.js`, `lazy-load.js`.
- CAUTION: unlayered CSS beats all layers — never link a stylesheet outside `main.css`, and always use `layer()` on `@import`.
- BUGFIX: defined missing `--hero-font-2` token and added missing comma in `body { font-family }` (was invalid → body fell back to Times; now resolves to the active font stack).
