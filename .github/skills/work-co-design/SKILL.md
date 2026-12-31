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
