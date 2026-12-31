# The Vignelli Canon → UI Rules

Massimo Vignelli (1931–2014; Unimark, Vignelli Associates; NYC subway diagram 1972; American Airlines, Knoll, Bloomingdale's, Lancia). *The Vignelli Canon* (2010, free PDF from RIT Press) is his design manifesto. Work & Co explicitly built on his MTA diagram. Apply the following to screens.

> "If you can design one thing, you can design everything." / "Design is one." / "The life of a designer is a life of fight: fight against the ugliness."

## PART I — THE INTANGIBLES

### 1. Discipline
Design needs rigor. Define rules (grid, type, color) and obey them. *UI:* publish a token set and refuse off-system values. Every new screen is a re-application of the system.

### 2. Appropriateness
The design must fit the problem, audience, and context. *UI:* a clinic app, luxury store, and transit map each need different density, tone and motion. Question: "Is this the right expression for this user and moment?"

### 3. Ambiguity
Vignelli favored clarity and warned against deliberate ambiguity that confuses meaning, while allowing rich, layered meaning. *UI:* one meaning per control, label, color, icon. Never reuse a color for two functions. Icons always paired with labels unless universally understood.

### 4. Design is One
Same discipline across product, brand, signage, packaging, interface. *UI:* app, web, employee tool, kiosk, and email share one system. Avoid platform-specific style drift except for native conventions (nav patterns, gestures).

### 5. Visual Power
Strong, immediate impact with restraint. *UI:* one dominant element per screen (hero number, image, headline); strong contrast in size/weight; bold use of white space.

### 6. Intellectual Elegance
Elegance comes from understanding, not decoration. *UI:* solve with structure and content hierarchy, not with ornament; reduce steps; explain through the interface itself.

### 7. Timelessness
Avoid fashion and trend effects (glassmorphism, neon gradients, novelty fonts) unless the brand demands. *UI:* choose durable typefaces, neutral foundations, restrained accents.

### 8. Responsibility
Designers are responsible to the client, user, and society. *UI:* accessibility, privacy cues, honest copy, no dark patterns, performance, localization, legibility for all ages.

### 9. Equity
Treat all content/users equally; democratic information. *UI:* consistent navigation, equal access to features, inclusive language, no hierarchy that hides critical information from certain users (e.g., a11y, language).

## PART II — THE TANGIBLES

### Semantics (meaning)
- **Context**: understand where the design lives (device, environment, culture). Observe the real setting (e.g., store, subway platform, gym). *UI:* design for glare, one hand, noise, interruptions.
- **Content**: truth before form. Write real copy and use real data first. *UI:* no lorem ipsum; show worst-case lengths.

### Syntax (structure)
- **Grid**: the backbone ("grid is the skeleton, the structure"). All Vignelli work is grid-driven; he used modular grids with horizontal and vertical divisions. *UI:* 4/8/12-col with consistent gutters; modular rows (baseline 4pt); align text, images, and controls to column edges.
- **Paper/Format → Screen formats**: choose a small, fixed set of frame sizes and aspect ratios; reuse.
- **Typography** (see below).
- **Scale and Space**: scale changes create hierarchy; use few sizes at strong ratio. Space is active: leave margins and gutters generous and constant.
- **Texture / Color / Rules**: use rules (hairlines) sparingly to separate; color is functional (MTA line colors).
- **Tidiness**: nothing misaligned, nothing ragged without intent. Pixel-snap.

### Pragmatics (use)
- Design must work in the real world: cost, production, maintenance. *UI:* feasible in engineering; componentized; works at scale; docs for handoff; localization.

## Vignelli's Typography Rules (apply to UI)

**Limited type palette.** He used a handful of faces: Garamond, Bodoni, Century Expanded, Futura, Times Roman, Helvetica. In practice: Helvetica (neo-grotesk) as the default, Bodoni/Didone or Garamond as a serif contrast.

*UI mapping (licensed alternatives):*
| Vignelli face | Safe digital equivalents |
|---|---|
| Helvetica | Helvetica Now, Inter, Neue Haas Grotesk, Instrument Sans, Public Sans, Geist |
| Bodoni | Playfair Display, Bodoni Moda, Libre Bodoni |
| Garamond | EB Garamond, Cormorant Garamond |
| Century Expanded | Source Serif, Charter, Tiempos |
| Futura | Jost, Outfit (geometric) |

**Rules**
1. Max 2 typefaces (1 usually). Hierarchy via size, weight, case, and color, not by adding fonts.
2. Use at most 3 weights (Regular, Medium/Semibold, Bold).
3. Flush-left, ragged-right. No justified text on screens. No centered paragraphs (centered headlines only for short, symmetric brand moments).
4. Line length 45–75 characters (mobile 35–45). Line height 1.4–1.6 body, 1.0–1.2 display.
5. Tight but readable tracking for large display (−1% to −3%); open tracking (+4% to +12%) for small uppercase labels.
6. Avoid italics for long text; avoid underline except links.
7. Numbers: tabular figures for data and prices.
8. Sentence case for UI; uppercase only for tiny labels/eyebrows.
9. Align baselines across columns.

**Scale (Vignelli-style, limited):** 12 · 14 · 16 · 20 · 28 · 40 · 64 (mobile) / 14 · 16 · 20 · 32 · 48 · 72 · 112 (desktop display). Never invent in-between sizes.

## Vignelli's Color Logic
- Black, white, and a strong primary (red/blue) — "the clarity of primary colors." Functional palette: each color has one role.
- MTA: route color families (Red 1-2-3, Green 4-5-6, Orange B-D-F-M, etc.) = wayfinding, never decoration.
- *UI:* base neutrals + 1 brand + 1–2 functional ranges; test in grayscale and for color blindness; always pair color with shape/text.

## Vignelli's Layout Moves
- Strong horizontal bands/rules and big flush-left titles.
- Large blocks of white space; content anchored to the top-left of cells.
- Consistent margins; images cropped to grid modules.
- Symbolic clarity: pictograms and diagrams with 45°/90° geometry.
- Systems for signage: arrows, lozenges, circular badges with bold sans characters.

## Quick Audit (Vignelli lens)
- Could this screen belong to the same family as every other screen? (Design is One)
- Is each color/icon/label single-meaning? (Ambiguity)
- Is there exactly one focal point? (Visual Power)
- Could anything be removed without loss? (Intellectual Elegance)
- Will it still look right in 10 years? (Timelessness)
- Can everyone use it? (Responsibility/Equity)
- Does the grid explain every alignment? (Syntax)
- Is the copy real and meaningful? (Semantics)
