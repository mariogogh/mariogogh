---
name: work-co-design
description: Design and build digital product interfaces (mobile apps, desktop apps, web apps, interactive prototypes, Figma screens) in the spirit of Work & Co, grounded in Swiss/International Typographic Style and Massimo Vignelli's Canon. Use when asked for screens "like Work & Co", Swiss-style/Vignelli-style UI, grid-driven editorial interfaces, brand-led product design systems, or Figma-ready high-fidelity screens and clickable prototypes.
---

# Work & Co Design Skill

Create screens that feel like Work & Co's product work (Aesop, MTA Live Map, Philz, Gatorade Gx, Planned Parenthood Roo, TechCrunch, IKEA, Apple "Today at Apple", Virgin America, Loewe, Pandora, Obama.org, Steve Jobs Archive, Lyft, Panera, Disney Freeform): **clear, human, brand-true, data-driven, built from a system, and shipped as working product, not decoration.**

This is an *inspired-by* skill. Never copy Work & Co assets, client logos, or proprietary imagery. Capture the *method and essence*.

## 0. When invoked, do this in order

1. **Frame** the product (Section 2). Ask at most 3 clarifying questions if platform, audience, or brand is unknown; otherwise assume and state assumptions.
2. **Choose a Design Stance** (Section 3) — one of the 5 archetypes. Commit.
3. **Build the foundation first**: grid, type scale, color roles, spacing, components (`references/design-system-spec.md`).
4. **Design key moments**, not every screen: the 3–5 screens that carry the product idea (Section 6).
5. **Apply the Vignelli + Swiss rules** (`references/vignelli-canon.md`, `references/swiss-design.md`).
6. **Produce for the target** — Figma, code, or prototype (`references/figma-workflow.md`, `references/platform-specs.md`).
7. **Run the QA checklist** (`references/qa-checklist.md`) and fix before delivering.

## 1. The Essence (what to capture from the studio)

Distilled from Work & Co's public case studies (see `references/work-co-cases.md`):

1. **Brand-as-product.** The interface is an extension of the brand's physical/cultural behavior. Aesop: layouts and type inspired by packaging, calm motion mirrors the store; "unselling." Philz: personal barista connection survives inside a fast tool.
2. **Design + engineering as one.** Designs must be buildable: real components, real data, real states. (NY Mag on MTA: they "create the visuals ... and write the code.") Always spec states, edge cases, and tokens.
3. **Data-driven, human-led.** Research and data shape decisions (Philz logistics modeling; Gatorade sweat-patch data translated into plain insight; MTA live data redraws the map). Show data as *visual information*, not paragraphs.
4. **Clarity beats cleverness.** Honor legacy systems with geometric clarity (MTA = Vignelli diagram + Hertz geography). Remove until nothing more can be removed.
5. **System thinking.** Modular components, tokens, and rules so client teams can extend (Aesop: "full suite of modular components"; Airbnb/Etsy "toolkit").
6. **Speed to prototype.** Make it tangible fast (Aesop: 2 weeks kickoff → prototype). Prototype the riskiest interaction first.
7. **Audience-true tone.** Planned Parenthood's Roo: gender-neutral, judgment-free, private, warm. Voice and visual tone are design decisions.
8. **Craft in the details.** Motion with purpose, typographic hierarchy, generous whitespace, accessibility, performance.
9. **Ecosystem, not a single screen.** Customer app + employee tool + web (Philz customer app + barista iPad dashboard; Apple customer + employee flows).
10. **Measurable outcomes.** Tie design to a KPI (conversion, retention, speed, viewing time). State the metric each screen serves.

## 2. Product Framing (answer before drawing)

- **Job to be done** — one sentence.
- **Primary user + secondary user** (include employee/operator tools if relevant).
- **Platform** — iOS / Android / Responsive web / Desktop app / Kiosk / TV.
- **Brand personality** — 3 adjectives + 1 anti-adjective ("calm, precise, warm — not playful").
- **Key KPI** — the number this design moves.
- **Content reality** — real copy, real data ranges (long names, empty, error, loading).
- **Constraints** — a11y level (WCAG 2.2 AA minimum), localization, offline, performance.

## 3. Design Stances (pick one, commit)

| Stance | Feel | Reference | Type | Palette |
|---|---|---|---|---|
| **Editorial Swiss** | Asymmetric grid, big type, white space | Vignelli, Müller-Brockmann, TechCrunch | Neo-grotesk (Helvetica Now, Inter, Söhne-like) | White/black + 1 signal color |
| **Quiet Luxury** | Calm, tactile, slow motion | Aesop, Loewe, Phoebe Philo, JW Anderson | Serif + grotesk pairing (Bodoni/Garamond-like display) | Warm neutrals, near-black |
| **Utility Clarity** | Data, maps, status, speed | MTA, Chase, Lyft, PGA Tour | Tabular-figure grotesk | Functional color coding (Vignelli line colors) |
| **Warm Human** | Friendly, inclusive, character | Planned Parenthood Roo, Philz, Panera | Rounded/humanist sans | Saturated brand + soft neutrals |
| **Performance Tech** | Dark, bold, kinetic data | Gatorade Gx, Epic Games, Disney Freeform | Condensed/expanded grotesk | Dark surface + vivid accent |

Do not blend more than two. Do not default to generic SaaS look (purple gradient, rounded card soup, Inter-everything).

## 4. Non-Negotiable Rules (summary)

1. **Grid first.** Every element snaps to a modular grid and a baseline/spacing unit (4/8pt). No orphan placements.
2. **Type is the interface.** Max 2 families, max ~5 sizes in use per screen, strong scale contrast (≥1.5× between hierarchy levels).
3. **Color has jobs.** Neutrals carry 90%+; one accent signals action; functional colors (success/warn/error) are separate from brand.
4. **Whitespace is structure,** not leftover. Use it to group (proximity) before using lines/boxes.
5. **Few visible components.** Prefer alignment and type contrast over borders, shadows, gradients. No decorative effects without function.
6. **Information as visuals.** Replace paragraphs with diagrams, status, iconography, numbers.
7. **Every pixel has a purpose** — if you cannot state why an element exists, delete it.
8. **Design the states.** Default, pressed, focus, disabled, loading (skeleton), empty, error, offline, success.
9. **Motion = meaning.** 150–400 ms, ease-out for entrances, ease-in for exits; never decorative; honor reduced-motion.
10. **Accessible by default.** Contrast ≥ 4.5:1 text (3:1 large/UI), targets ≥ 44pt iOS / 48dp Android, visible focus, dynamic type, semantic structure.

## 5. Output Modes

- **Figma** → follow `references/figma-workflow.md` (frames, variables, auto layout, components, prototype flows). Use the Figma MCP tools (`use_figma`, `get_design_context`, `get_variable_defs`, `search_design_system`, `generate_figma_design`, `send_code_to_figma`) if available; search the existing design system before inventing components.
- **Code (HTML/CSS/React/SwiftUI/Compose)** → tokens as CSS variables or theme objects; semantic HTML; CSS Grid for the layout grid; real data fixtures; all states.
- **Clickable prototype** → define flow, triggers, transitions (`references/figma-workflow.md` §Prototyping) and test the riskiest interaction first.
- **Spec only** → deliver the foundation table + annotated screen descriptions + QA results.

## 6. Screen Recipes (by platform)

Detailed dimensions, safe areas, and patterns live in `references/platform-specs.md`. Quick recipes:

### Mobile (iOS / Android)
- Frame: iPhone 393×852 (and 430×932), Android 412×915. Respect safe areas, 16–20 pt outer margin, 4-column grid.
- Pattern: one primary action per screen, thumb-reachable bottom actions, large typographic header, content-first (no chrome overload).
- Key screens: onboarding/value, home/feed, detail/product, transaction/flow step, personal/status, empty/error.
- Transactional flow (Philz): one tap reorder, saved defaults, time/place pickers, wallet pay, status with human touch.
- Data screens (Gatorade): hero metric in huge type, trend visual, plain-language insight, next action.

### Web app / Responsive
- Breakpoints: 390 / 768 / 1280 / 1440 (+ max content width 1440). 4 / 8 / 12 col grids.
- E-commerce (Aesop/Loewe/Pandora): editorial product pages, large imagery, shoppable navigation, calm motion, simple checkout.
- Editorial (TechCrunch): minimal chrome, vertical navigation option, fresh-first feed, invisible recirculation.

### Desktop app
- Frame 1440×900 and 1920×1080. 12-col grid, resizable panels, persistent navigation left, command/search, keyboard shortcuts, density options.
- Dashboard/operator tools (Philz barista iPad, AB-InBev, Pfizer): scan-ability, queueing, large targets, status color-coding, zero-training clarity.

### Prototype
- Define: entry point, happy path, 1 failure path, 1 empty state. Use smart-animate for continuity; keep durations consistent; add realistic content. Include a README of interactions.

### Kiosk / TV / Conversational
- Kiosk (Panera): huge targets (≥ 64 px), linear flow, timeout/reset. TV (Disney): 10-ft UI, focus states, safe 5% margin, D-pad logic. Chat (Roo): short turns, quick replies, privacy cues, graceful fallback.

## 7. Process Checklist for Every Deliverable

- [ ] Framing answered (Section 2) and stance chosen (Section 3)
- [ ] Grid, type scale, color roles, spacing, radius, elevation, motion defined as tokens
- [ ] Key screens + states + responsive variants
- [ ] Vignelli canon & Swiss rules audit passed
- [ ] Accessibility audit passed
- [ ] Naming, layers, components organized for handoff
- [ ] Rationale: 3–5 bullets tying decisions to user need and KPI

## 8. Reference Index

- `references/work-co-cases.md` — Case study analysis: what was done, outcomes, design lessons.
- `references/vignelli-canon.md` — The Vignelli Canon: intangibles & tangibles translated into UI rules.
- `references/swiss-design.md` — Swiss/International Style principles, grid math, type, color, layout patterns for screens.
- `references/design-system-spec.md` — Token specs: grid, type, color, spacing, components, motion.
- `references/platform-specs.md` — Mobile, desktop, web, TV, kiosk specs and patterns.
- `references/figma-workflow.md` — Step-by-step Figma construction, variables, components, prototyping, handoff.
- `references/qa-checklist.md` — Final audit: visual, usability, accessibility, handoff.

Always read `vignelli-canon.md`, `swiss-design.md`, and `design-system-spec.md` before producing screens; read the others as needed.


---

# Work & Co — Case Study Analysis

Source: public case studies at work.co/clients (outcomes quoted from there). Use as pattern library, not as assets to copy.

About the studio: founded 2013 (Dumbo, Brooklyn) by Gene Liebel, Felipe Memoria, Joe Stewart, Mohan Ramaswamy, Marcelo Eduardo. Design + technology under one roof; offices in Brooklyn, Portland, São Paulo, Rio, Copenhagen, Belgrade, LA, Atlanta. Disciplines: strategy, design, engineering. Deliverables: websites, e-commerce, mobile apps, AI tools/chatbots, kiosks, employee tools. Part of Accenture since 2024.

## Pattern index

| Pattern | Cases |
|---|---|
| Physical brand → digital extension | Aesop, Apple Today at Apple, IKEA, Loewe |
| Utility + data visualization | MTA, PGA TOUR, Gatorade Gx |
| Transaction speed with personality | Philz, Panera, Lyft, Virgin America |
| Conversational / AI | Planned Parenthood Roo |
| Editorial / content engine | TechCrunch, A+E, Mailchimp Presents, Globo |
| Fashion / luxury commerce | Loewe, JW Anderson, Phoebe Philo, Pandora, ALDO |
| Brand + product system | Airbnb, Etsy, Vistaprint, Hippo |
| Institutional / mission | Obama.org, Steve Jobs Archive, Breastcancer.org |
| Operator / employee tools | Philz barista iPad, Apple employees, AB-InBev, Pfizer |

## Deep cases

### MTA Live Subway Map (map.mta.info)
- **What**: First real-time subway map; 18 months; first major map redesign in four decades. Web app.
- **Essence**: Combine Vignelli's geometric clarity (45°/90° lines, color-coded lines, uniform stations) with Hertz's geographic curves; data redraws map live; service changes shown *visually*, not as paragraphs. Added Vaccine Locator (2021).
- **Awards**: Cannes Gold (Digital Craft), Webby Best Mobile UX, Fast Company Innovation by Design, Indigo Digital Design of the Year, etc.
- **Lessons to reuse**: honor a heritage system; make live data legible at a glance; progressive detail (zoom → station → arrivals); color = function; accessible status communication (not color only); motion shows train movement with purpose; design for tourists and commuters.
- **UI recipe**: Full-bleed map canvas, floating minimal search/filter, bottom sheet (mobile) or side panel (desktop) for station detail, line chips (circle glyph + letter/number), status badges with icon + text.

### Aesop e-commerce
- **What**: Global e-commerce redesign, rolled to 43 countries; 2 weeks kickoff → prototype; +15% conversion in 60 days; Hybris front-end; modular component suite; trained Aesop team.
- **Essence**: "Unselling." Layout and typography derived from packaging (apothecary labels, small caps, generous margins). Calm motion = in-store tranquility. Content like a skincare consultant: how-to videos, shop by skin type, bundles. Shoppable navigation (products exposed from nav). Logged-in personalization; simple checkout.
- **Lessons**: warm neutral palette, serif/grotesk pairing, small type with ample letter-spacing, slow fades (300–500 ms), image + text split layouts, restrained CTA language, consultant-style guidance instead of promos.

### Gatorade Gx / Gatorade.com / Highlights
- **What**: Digital strategy + roadmap; Gx app (Sweat Patch data via camera), site redesign, Highlights app for youth athletes; data analysis and algorithm translation.
- **Essence**: Gatorade as a "data-centric tech company." Translate sports science into personal, actionable numbers.
- **Lessons**: dark performance UI; large numeric hero metrics; sparse labels; progress visuals; plain-language insight under numbers; camera-based capture flow with strong guidance overlay; clear goal → plan → result loops.

### Philz Coffee app
- **What**: React Native iOS/Android customer app + barista iPad dashboard; logistics modeling; **+26% mobile sales in 6 mo, $21M year-one revenue, 98% positive feedback, +256% food sales in 4 days**. Apple partnership (Siri shortcuts, watchOS at WWDC 2018).
- **Essence**: "Cuts the wait, not the character." One tap reorder, swipe recommendations, pickup time/location, barista photo on your order, wallet pay.
- **Lessons**: personal-yet-efficient flows; operator tool equal in craft to customer tool; queue logic invisible; test conversational concepts, then pick the faster pattern.

### Planned Parenthood Roo
- **What**: AI chat platform for teens; character design, naming, conversational UI, ML training (6 months); 3.5M conversations; 78% users 13–19; Time Best Inventions 2019.
- **Essence**: private, accurate, judgment-free; gender-neutral character; "cool chatbot."
- **Lessons**: short bubbles, quick-reply chips, friendly illustrated avatar, anonymity messaging, graceful "I don't know" + human referral, light-hearted but never flippant.

### TechCrunch
- **What**: Full redesign (15M monthly readers), +3M readers year after launch, 6 languages.
- **Essence**: mobile-first minimal reading; vertical left navigation; fresh-first feed (no stale right rail); invisible recirculation; flexible modules for breaking news.
- **Lessons**: typographic hierarchy for scanning; dense but orderly feed; modular templates; strong editorial photography.

### Apple — Today at Apple & employee tools
- Global retail program; digital experiences for customers and employees. Lessons: calm, precise, spacious UI; large imagery; schedules/sessions as clear cards; internal tools given the same craft.

### IKEA
- Digital product partner; first e-commerce app; omnichannel, in-store, employee products. Lessons: function-first, wayfinding, scan-and-find, product lists, clear stock/location info, friendly utilitarian tone.

### Virgin America
- First responsive airline site + app ecosystem. Lessons: mood-lit brand, simple booking steps, big touch targets, seat-map clarity, single-column mobile flows.

### Others (use for quick inspiration)
- **Lyft.com**: conversion-focused signup for riders/drivers; bold type, vivid brand color, short forms.
- **Panera**: web, mobile, kiosk; +30% users, +16% order conversion; large food imagery, customization steppers, kiosk simplicity.
- **Disney Freeform**: native iOS/Android/TV; +298% average viewing time; content-forward rails, focus-driven TV navigation.
- **PGA TOUR**: live scoring, leaderboards; dense data presented with hierarchy and rhythm.
- **Obama.org / Steve Jobs Archive**: restrained, human, typographic; Red Dot Best of the Best for Obama Foundation.
- **Loewe / JW Anderson / Phoebe Philo / Pandora / ALDO**: fashion commerce, editorial whitespace, large imagery, minimal UI chrome, unusual-but-controlled grid, wander-friendly navigation.
- **Claro**: scalable mobile framework (Fast Company Best Design in Latin America 2020).
- **Hippo**: brand + product for insurtech; clear quoting flow; unicorn in 3 years.
- **Mailchimp, Etsy, Airbnb, Vistaprint**: toolkits where brand and product share tokens and components.

## Recurring signature moves

1. Typography-led headers with sparse supporting UI.
2. A strong, ownable *one* idea per product (map, barista face, sweat data, character).
3. Calm, purposeful motion; clean transitions.
4. Real photography/illustration directed to the brand (art direction is part of the work).
5. Edge-to-edge media balanced against narrow text columns.
6. Visual status systems (chips, dots, lines) over explanatory text.
7. Employee/operator surface designed alongside customer surface.
8. Components documented and handed over, with training.
9. Metrics and awards are by-products of utility.


---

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


---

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


---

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


---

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


---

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


---

# QA Checklist (run before delivering)

## Visual (Swiss/Vignelli)
- [ ] Every element sits on the grid; left edges share an axis
- [ ] ≤ 2 type families, ≤ 3 weights, sizes from the scale only
- [ ] Flush-left ragged-right; no justified text; line length 45–75 (35–45 mobile)
- [ ] One focal point per screen; clear 3-level hierarchy
- [ ] Whitespace groups content; few borders/shadows; no decorative gradients
- [ ] Color roles respected; accent ≤ 10% area; grayscale test passes
- [ ] Imagery cropped to grid; art direction consistent
- [ ] Icons from one set; consistent stroke/size
- [ ] Looks like the same family as all other screens (Design is One)

## Content
- [ ] Real copy and data; worst-case lengths tested (long names, 3-digit counts, RTL/+30% strings)
- [ ] Buttons verb-first; errors explain the fix; empty states offer next action
- [ ] Voice matches brand sheet

## UX
- [ ] One primary action per screen
- [ ] Flow: ≤ 3 taps to key outcome; progress visible; back/undo available
- [ ] States designed: default/hover/pressed/focus/disabled/loading/empty/error/offline/success
- [ ] Forms: labels, validation inline, input types, autofill, keyboard type
- [ ] Operator/employee surfaces considered
- [ ] KPI each screen serves is stated

## Accessibility (WCAG 2.2 AA)
- [ ] Text contrast ≥ 4.5:1 (large 3:1); UI components ≥ 3:1
- [ ] Targets ≥ 44pt iOS / 48dp Android / 24 px min web (target size 2.5.8)
- [ ] Visible focus; logical order; keyboard operable
- [ ] Not color-only; text alternatives; captions for video
- [ ] Reduced motion variant; dynamic type 200% doesn't break layout
- [ ] Language and reading order set

## Motion
- [ ] Durations 150–500 ms; consistent easing; meaningful only
- [ ] Reduced-motion alternative

## Responsive / Platform
- [ ] Safe areas and system bars respected
- [ ] Breakpoint variants for web; panel behavior for desktop
- [ ] Native conventions (back, sheets, tabs) honored

## Handoff
- [ ] Variables/styles used everywhere; no detached instances
- [ ] Layer/frame naming convention
- [ ] Annotations: states, analytics events, validation, a11y
- [ ] Components documented; changelog
- [ ] Rationale (3–5 bullets) tied to user need + KPI

## Final Self-Review Prompts
1. What would I remove? (remove it)
2. Which alignment is "almost"? (fix it)
3. Is the brand idea visible in 3 seconds?
4. Would the client team be able to extend this without us?


---

