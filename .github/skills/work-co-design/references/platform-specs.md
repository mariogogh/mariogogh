# Platform Specs & Patterns

## iOS (iPhone)
- Frames: 393×852 (15/16), 430×932 (Pro Max), 375×812 (compact). Status bar 54 (Dynamic Island) / 47 / 44; home indicator 34.
- Safe margins 16–20. Min touch 44×44. Tab bar 49 + safe area. Large title nav (34pt) fits editorial headers.
- Type: SF Pro or brand font; support Dynamic Type; body 17.
- Patterns: sheets (detent medium/large), swipe-back, pull-to-refresh, context menus, haptics on success, Live Activities/Widgets for status (e.g., order pickup), Apple Pay sheet.

## Android
- Frames: 412×915 (Pixel), 360×800 (compact). Status bar 24; nav bar 48 / gesture 24.
- Margins 16; min touch 48×48; Material 3 components as base but re-skin to brand; top app bar, bottom nav (3–5), FAB only for primary creation.
- Back behavior predictive; edge-to-edge; adaptive layouts for foldables (compact/medium/expanded).

## Responsive Web
- Breakpoints: 360/390 · 768 · 1024 · 1280 · 1440 · 1920.
- Header: 64–80 px desktop, 56 mobile; sticky only if useful; mega-menu or shoppable nav for commerce.
- Hero: 100svh or 80vh; headline ≤ 3 lines; one CTA.
- Performance budget: LCP < 2.5 s, CLS < 0.1, INP < 200 ms; images AVIF/WebP, lazy-load below fold; fonts subset + `font-display: swap`.
- SEO/a11y: heading order, landmarks, alt text, skip link, focus ring.

## Desktop App (macOS / Windows / Electron)
- Frames: 1440×900, 1280×800 min, 1920×1080. Title bar 28–40; sidebar 240–280; inspector 320.
- Density: compact (32 px rows), regular (40), comfy (48).
- Features: keyboard shortcuts with visible hints, command palette (⌘K), multi-window/tabs, drag & drop, context menu, resizable panes, persistent state, offline handling, system notifications.
- Layouts: 3-pane (nav · list · detail), dashboard (12-col), canvas (map/diagram + floating tools), table-heavy admin.

## Tablet / iPad Operator Tools (e.g., barista dashboard)
- Landscape 1194×834 / 1366×1024. Targets ≥ 56. Queue columns (New · Preparing · Ready), color-coded timers, one-tap status, audible/haptic alerts, glanceable from 1 m, high contrast, no hover.

## Kiosk
- 1080×1920 portrait or 1920×1080. Targets ≥ 64; font ≥ 24; linear flow; progress; inactivity timeout 60–90 s with reset; large images; clear back/cancel; accessibility mode (lower reach, audio).

## TV (tvOS / Android TV / smart TV)
- 1920×1080 (design), 5% overscan-safe margin (96×54). Focus states: scale 1.05–1.1 + glow/outline; rails with 16:9 tiles; text ≥ 28 px; D-pad navigation logic documented.

## Conversational UI (chat/AI)
- Bubbles max 75% width; ≤ 3 lines per turn; quick replies as chips; typing indicator; persistent privacy line; fallback "Talk to a human"; history; markdown minimal; voice optional; streaming text with stable layout.

## Map / Data-Viz Screens
- Canvas full-bleed; layers toggle; legend persistent but collapsible; labels never rotate beyond 45°; color-blind safe palette; live data states (live / delayed / offline); time-stamp "Updated 12 s ago"; sheet with detail; accessible text alternative.

## Prototype Fidelity
- High fidelity with real content; interactions: tap, drag, scroll, overlay, smart animate; ≤ 3 paths; device preview frames; include loading and error.

## Cross-Platform Consistency
| Element | iOS | Android | Web | Desktop |
|---|---|---|---|---|
| Nav | Tab bar | Bottom nav | Top nav / sidebar | Sidebar |
| Back | Swipe + chevron | System back | Browser + breadcrumb | Toolbar |
| Primary action | Bottom button | Bottom button / FAB | Top-right / inline | Toolbar / inline |
| Modals | Sheet | Bottom sheet/dialog | Dialog | Sheet/dialog |
Keep brand tokens identical; adapt only platform conventions.
