# Swiss / International Typographic Style → Screens

Origins: Basel & Zurich, 1950s. Josef Müller-Brockmann (*Grid Systems in Graphic Design*, 1981), Emil Ruder (*Typographie*), Armin Hofmann, Max Miedinger/Eduard Hoffmann (Helvetica, 1957), Adrian Frutiger (Univers), Karl Gerstner (*Designing Programmes*), Wim Crouwel (Netherlands). In the US: Vignelli, Unimark.

## Principles
1. **Objectivity** — information first; no ornament. Photography over illustration; facts over rhetoric.
2. **Grid** — mathematical order. Layout is constructed, not arranged by eye.
3. **Sans-serif, flush-left, ragged-right** typography.
4. **Asymmetry** — dynamic balance with tension and white space.
5. **Hierarchy through scale and weight** — contrast, not decoration.
6. **Whitespace as active element**.
7. **Minimal palette** — black, white, a vivid accent (often red).
8. **Universality** — legible across languages and cultures.

## Grid Construction for UI
### Column grid
| Viewport | Columns | Margin | Gutter | Max width |
|---|---|---|---|---|
| Mobile 360–430 | 4 | 16–20 | 16 | fluid |
| Tablet 768–1024 | 8 | 32 | 24 | fluid |
| Desktop 1280–1440 | 12 | 64 | 24 | 1280–1440 |
| Wide 1920 | 12 | auto | 32 | 1600 |

### Modular grid (Müller-Brockmann)
- Split the frame into modules (e.g., 4×6 on mobile, 12×8 on desktop) separated by a gutter equal to one baseline multiple.
- Images/text occupy whole modules or spans of modules.
- Baseline grid: 4px (8px for rhythm). Text line-heights are multiples of 4.

### Spacing scale
`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`. Gutter between related items = 8–16; between groups = 24–48; between sections = 64–128.

### Alignment rules
- All left edges align to column starts. Pick one left axis per screen.
- Optical alignment for large type (shift display type 1–3% left to compensate side bearing).
- Use hanging labels: small caps label in left column, content in right columns (classic Swiss "label/content" split).

## Typography
- Neo-grotesque (Helvetica/Akzidenz/Univers analogues) or contemporary grotesks (Söhne, Aktiv Grotesk, Inter, Geist, Suisse Int'l).
- Hierarchy via 3–4 levels: Display / Title / Body / Caption. Contrast ratio between levels ≥ 1.5.
- Large headlines (40–120 px on desktop) with tight leading (1.0–1.1) and negative tracking.
- Body 16–18 px, line-height 1.5. Captions 12–14 px with +2–4% tracking.
- Uppercase micro-labels (11–12 px, +8% tracking) for categories/eyebrows.
- Use numerals large for data (Swiss tradition of numeric emphasis).
- Rules (1px hairlines) to separate list rows or sections instead of boxes.

## Color
- 60/30/10: 60% neutral (white/off-white/black), 30% secondary neutral/tone, 10% accent.
- Accent = action + status. Swiss red (#E30613 / #FF2D2D), International blue (#0057B8), signal yellow (#FFD400) are classic.
- Dark mode: true off-black (#0B0B0C) surface, elevated #141416 / #1C1C1F, text #F5F5F5, secondary #A1A1A6. Keep accent saturation but reduce luminance slightly.

## Imagery & Graphics
- Full-bleed or grid-aligned photography; crops anchored to modules.
- Duotone/threshold treatments only when brand-appropriate.
- Diagrams: geometry at 45°/90°, uniform stroke (2 px), circles/rounded squares for nodes, consistent icon grid (24×24, 2px stroke, 2px corner radius).
- Avoid stock-photo clichés, 3D blobs, mesh gradients, emoji as UI.

## Layout Patterns (use as starting points)

### 1. Label-Content Split (desktop)
`[Col 1–2: small label] [Col 3–12: content]` Rules between sections.

### 2. Hero Statement
Huge flush-left headline spanning 8 of 12 columns; subtext in columns 9–12 aligned to the headline's baseline or cap-height; CTA as text link with arrow or a single solid button.

### 3. Index List
Rows with hairlines: `Number — Title — Meta — Arrow`. Hover shifts to accent/inverts background. Great for navigation, case lists, settings.

### 4. Data Spread
Large metric (96 px) + unit (20 px) + trend sparkline + 3 small stats in a 3-col row. Rules above and below.

### 5. Product Detail (editorial commerce)
Asymmetric split: 7-col media (full-height) / 5-col sticky info; accordions for details; single add-to-bag CTA.

### 6. Mobile Card-less Feed
Items separated by whitespace and hairlines, not shadowed cards. Thumbnails align to a 4-col grid; titles 2 lines max.

### 7. Map/Diagram First
Canvas fills screen; controls float as minimal chips; details in sheet/panel.

### 8. Form
Single column, labels above, 56 px inputs (mobile), hairline underline or 1 px border, inline validation, one primary button full width.

## Components in Swiss Voice
- **Buttons**: rectangular or very small radius (0–6 px), 48–56 px high, uppercase or sentence case, solid for primary / 1 px outline secondary / text tertiary. No shadows.
- **Inputs**: bottom-rule or thin outline; labels persistent.
- **Chips/Badges**: circular glyph + text (MTA bullet style); height 24–32.
- **Navigation**: text-first; active state by weight or accent underline; bottom tab bar with 4–5 items, icon + label.
- **Cards**: avoid unless truly container-like; if used, no shadow, 1 px rule or tone shift.
- **Modals/sheets**: simple, rule-separated, one primary action.
- **Tables**: left-aligned text, right-aligned numbers (tabular), hairline rows, sticky headers.
- **Charts**: minimal axes, direct labels, 1 highlight color, grey rest.

## Anti-Patterns
- Centered everything; justified text; many font families.
- Drop shadows everywhere; glassmorphism; gradient buttons.
- Over-rounded pills for everything.
- Icon-only controls without labels.
- Decorative illustrations unrelated to content.
- Random margins and "close enough" alignment.
- Walls of text where a diagram would do.
