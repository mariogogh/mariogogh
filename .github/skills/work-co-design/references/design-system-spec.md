# Design System Specification (tokens + components)

Define these *before* screens. Name tokens semantically. Output as Figma variables, CSS custom properties, or a theme object.

## 1. Tokens

### Color (roles, not hues)
```
color.bg.base         #FFFFFF        dark: #0B0B0C
color.bg.subtle       #F5F5F4        dark: #141416
color.bg.inverse      #0B0B0C        dark: #FFFFFF
color.border.hairline #E4E4E2        dark: #2A2A2E
color.border.strong   #0B0B0C        dark: #F5F5F5
color.text.primary    #0B0B0C        dark: #F5F5F5
color.text.secondary  #5F5F63        dark: #A1A1A6   (≥ 4.5:1 on bg)
color.text.disabled   #9A9A9F
color.accent.default  #E30613 (swap per brand)
color.accent.pressed  darken 8%
color.accent.onAccent #FFFFFF
color.status.success  #0F8A4B   warning #B26A00   error #C8102E   info #0057B8
```
Rules: contrast checked; accent used for ≤ 10% of area; status colors never doubled as brand; derive brand accent from the client (e.g., Aesop warm neutrals + amber; Gatorade dark + orange; Philz warm brown/cream).

### Typography (example, desktop / mobile)
| Token | Desktop | Mobile | Weight | Line | Tracking |
|---|---|---|---|---|---|
| display.xl | 112 | 56 | 500 | 1.0 | −3% |
| display.l | 72 | 40 | 500 | 1.05 | −2% |
| title.l | 48 | 32 | 500 | 1.1 | −1.5% |
| title.m | 32 | 24 | 500 | 1.2 | −1% |
| title.s | 20 | 20 | 600 | 1.3 | 0 |
| body.l | 18 | 17 | 400 | 1.5 | 0 |
| body.m | 16 | 16 | 400 | 1.5 | 0 |
| caption | 13 | 13 | 400 | 1.4 | +1% |
| label | 11–12 | 11–12 | 600 | 1.2 | +8% upper |
| number.hero | 96–160 | 64–96 | 500 | 1.0 | −3% tabular |

Fonts: pick from `vignelli-canon.md` table or brand fonts. Provide fallback stack (`system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif`).

### Spacing / sizing
`space: 0,4,8,12,16,24,32,48,64,96,128` · Tap target ≥ 44 (iOS) / 48 (Android) · Input height 48–56 · Button 48–56.

### Radius & elevation
Radius: `0, 4, 8, 16, full`. Default 4–8 (Swiss) or 16 for Warm Human. Elevation: prefer none; if needed, 1 level: `0 1px 2px rgba(0,0,0,.06), 0 8px 24px rgba(0,0,0,.08)` for overlays only.

### Motion
| Token | Duration | Easing | Use |
|---|---|---|---|
| fast | 150 ms | cubic-bezier(.2,0,0,1) | hover, press |
| base | 250 ms | cubic-bezier(.2,0,0,1) | transitions, accordions |
| slow | 400–500 ms | cubic-bezier(.16,1,.3,1) | page, hero, luxury calm |
Exit = 70% of entrance. Respect `prefers-reduced-motion` (fade only).

### Iconography
24×24 grid, 2 px stroke, round caps or square caps consistently, 2 px corner radius; filled variant only for active state. Use a single set (Lucide, Phosphor, SF Symbols, Material Symbols) — never mix.

## 2. Component Library (minimum set)

**Foundations**: Button (primary/secondary/tertiary/destructive; sizes S/M/L; states), IconButton, Link, Input (text, number, password, search), Textarea, Select, Checkbox, Radio, Switch, Slider, Stepper, Segmented control, Chip/Badge, Tag, Avatar.
**Navigation**: Top bar, Tab bar (mobile), Sidebar (desktop), Breadcrumb, Pagination, Command palette.
**Feedback**: Toast/Snackbar, Banner, Dialog, Bottom sheet, Tooltip, Progress (linear/circular), Skeleton, Empty state, Error state.
**Data**: List row, Table, Metric tile, Chart (line/bar/sparkline), Timeline, Map marker/status chip.
**Commerce/content**: Product tile, Media block, Editorial hero, Accordion, Carousel (use sparingly), Price/quantity.
**Conversation**: Message bubble, Quick reply, Typing indicator, Input bar.

Each component documents: anatomy, variants, states (default / hover / pressed / focus / disabled / loading / error), sizing, spacing, a11y notes, motion.

## 3. Naming Conventions
- Figma pages: `00 Cover`, `01 Foundations`, `02 Components`, `03 Patterns`, `10 Mobile`, `20 Web`, `30 Desktop`, `40 Prototype`, `99 Archive`.
- Frames: `Platform / Flow / Screen / State` → `iOS / Checkout / Payment / Error`.
- Components: `Category/Name` with properties `Type`, `Size`, `State`, `Icon`.
- Variables collections: `Primitives`, `Semantic`, `Component`, with modes `Light`, `Dark`, (`Brand A`, `Brand B`).

## 4. Responsive Rules
- Mobile-first. Reflow, don't just scale. Collapse 12→8→4 columns.
- Typography fluid via clamp: `font-size: clamp(2.5rem, 6vw + 1rem, 7rem)`.
- Touch vs pointer: hover effects only with `@media (hover:hover)`.
- Images: aspect-ratio tokens (1:1, 4:5, 3:2, 16:9), art-directed crops per breakpoint.

## 5. Content Rules
- Write real copy; headlines ≤ 8 words; buttons verb-first (2–3 words); error = what happened + how to fix.
- Numbers formatted for locale; dates unambiguous; units explicit.
- Voice sheet: 3 adjectives, do/don't examples (Roo: friendly, non-judgmental, plain; Aesop: measured, literate, quiet).

## 6. Code Mapping (when building code)
```css
:root{
  --space-4:4px; --space-8:8px; --space-16:16px; --space-24:24px; --space-48:48px;
  --font-sans:"Inter","Helvetica Neue",Arial,sans-serif;
  --text-display:clamp(2.5rem,6vw+1rem,7rem);
  --color-bg:#fff; --color-text:#0b0b0c; --color-accent:#e30613;
}
.grid{display:grid;grid-template-columns:repeat(12,1fr);column-gap:24px;max-width:1440px;margin-inline:auto;padding-inline:64px}
@media (max-width:768px){.grid{grid-template-columns:repeat(4,1fr);column-gap:16px;padding-inline:16px}}
```
Use semantic HTML (`header`, `nav`, `main`, `section`), visible `:focus-visible`, `prefers-reduced-motion`, `prefers-color-scheme`.
