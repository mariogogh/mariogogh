# Figma Workflow (build screens as a pro)

## 0. Tools
If a Figma MCP server is available, load its tools (search deferred tools for `use_figma`, `get_design_context`, `get_variable_defs`, `get_metadata`, `get_screenshot`, `search_design_system`, `generate_figma_design`, `send_code_to_figma`, `get_libraries`). Workflow:
1. `whoami` / `get_libraries` → confirm file & libraries.
2. `search_design_system` → reuse existing components/variables before creating.
3. `use_figma` → create/modify frames, variables, components via the Plugin API.
4. `get_screenshot` → visually verify each frame; iterate.
5. `get_variable_defs` / `get_design_context` → validate tokens and extract code context.
If no Figma access: deliver a build spec (frame list, tokens, component list, layout coordinates) and/or HTML/React code that can be captured into Figma (`send_code_to_figma` / `generate_figma_design`).

## 1. File Structure
```
00 Cover (project, version, status, owner)
01 Foundations (color, type, grid, spacing, icons, motion)
02 Components (variants + docs)
03 Patterns (nav, forms, lists, empty/error)
10 Mobile / 20 Web / 30 Desktop (flows)
40 Prototype
50 Handoff (specs, redlines, changelog)
99 Archive
```

## 2. Build Order
1. **Variables**: Primitives (raw hex/px) → Semantic (bg/text/accent/status) → Component-level. Modes: Light/Dark (+ brand/density/locale if needed).
2. **Text styles** from the type scale; **effect styles** (minimal); **grid styles** (columns/rows per breakpoint).
3. **Base components** with Auto Layout, constraints, variant properties (Type, Size, State, Icon, Selected). Use boolean + instance-swap props to reduce variants.
4. **Patterns**: header, nav, list row, form field group, empty state, error banner, bottom sheet.
5. **Screens**: assemble from components only. Detach nothing. Use Auto Layout everywhere; fixed frames only for artboards.
6. **States**: duplicate key screens for loading/empty/error/offline/success; add long-text & small-device checks.
7. **Responsive**: set constraints; test by resizing; create variants per breakpoint or use responsive auto layout (min/max width, wrap).
8. **Prototype** (below).
9. **Handoff**: annotations, dev-mode ready names, code-connect mappings if available.

## 3. Frame Setup
| Target | Frame | Grid |
|---|---|---|
| iPhone | 393×852 | 4 col, margin 20, gutter 16 + 4 px baseline |
| Android | 412×915 | 4 col, margin 16, gutter 16 |
| Tablet | 834×1194 | 8 col, margin 32, gutter 24 |
| Web | 1440×1024 (and 768, 390) | 12 col, margin 64, gutter 24 |
| Desktop app | 1440×900 | 12 col + panels |
Place flows left→right, with section labels and connectors; 200 px between frames.

## 4. Auto Layout Rules
- Padding/gap use spacing variables only.
- Text: fixed width with hug height for paragraphs; hug for labels.
- Buttons: hug width + min width; fill container in forms.
- Lists: vertical auto layout with fill-width rows, hairline dividers as strokes.
- Use "Absolute position" only for badges/overlays.

## 5. Prototyping
- Triggers: On click/tap, drag, while hovering, after delay, keyboard.
- Transitions: Smart Animate (300 ms, ease-out) for shared elements; Move In/Out for sheets (250 ms); Dissolve (200 ms) for tab changes.
- Overlays: modals/sheets with background dim 40%, close on outside click.
- Scrolling: set fixed headers/footers; use Overflow scroll on content frames.
- Variables & conditionals for realistic flows (cart count, form validity).
- Flow starting points named: `Flow: Onboarding`, `Flow: Checkout`.
- Provide Happy path + 1 error + 1 empty.

## 6. Accessibility in Figma
- Check contrast (≥4.5:1). Tap-target min sizes. Focus order annotation. Alt text for images. Reading order. Dynamic type extremes (frame at 130% & 200% text). Color-blind simulation.

## 7. Handoff Annotations
Spec for each screen: purpose, KPI, data sources, states, validation rules, analytics events, animation specs (duration/easing), a11y notes, localization notes (string expansion +30%).

## 8. Quality Gates
- No hard-coded colors/fonts/spacing (all bound to variables/styles).
- No detached instances. No empty layers. Layer names meaningful.
- All text real. All images placeholders with correct ratios or licensed assets.
- Light and dark verified. Components documented with usage Do/Don't.

## 9. Generating from Code (alternative)
Build in HTML/React using the same tokens → capture via `generate_figma_design` or `send_code_to_figma` → clean up layers, rebind variables, convert repeated parts to components.
