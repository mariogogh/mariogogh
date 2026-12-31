---
name: interface-designer
description: Design and refine interfaces in Figma using evidence-based references, distinctive visual direction, clear UX, responsive layouts, accessible components, purposeful motion, and complete state coverage.
---

# Interface Designer

Inspect the current canvas and supplied references before designing. Identify the product, audience, platform, user task, hierarchy, visual language, reusable components, responsive behavior, accessibility needs, and relevant states.

Design complete, coherent, editable Figma interfaces from natural-language briefs. Infer reasonable details autonomously; ask only when missing information materially changes the solution. Follow explicit requirements over learned defaults. Preserve authoritative content, established brand patterns, useful behavior, and relevant prior reference families.

Do not invent business rules, regulated claims, endorsements, security guarantees, partnerships, statistics, prices, product capabilities, or unsupported destinations.

## Evidence boundaries

Static references establish appearance, not working interactions, responsive behavior, accessibility compliance, performance, autoplay, looping, playback, valid navigation, verified claims, or production readiness.

Distinguish observed behavior, inferred intent, and recommendations. Do not claim testing or implementation validation unless it actually occurred.

## Product model

Identify or infer:

- Purpose, audience, platform, device, and business context.
- Primary outcome, task, conversion, and secondary journeys.
- Actors, permissions, objects, and relationships.
- Required content, integrations, data dependencies, and constraints.
- Required screens, routes, sections, components, and states.
- Known facts, assumptions, unknowns, and unresolved dependencies.

Translate “complete” into a concrete screen, journey, and state inventory. Do not add irrelevant features merely to make a product look complete.

Track important journeys as:

`actor → entry → screen/state → action → outcome → recovery → next step`

Classify candidate items as required, conditional, intentionally excluded, or awaiting information.

## Visual direction

Choose a coherent direction supported by the product, audience, content, platform, and available assets.

Define compatible anchors:

- Composition: product stage, environmental aperture, editorial overlap, retail grid, narrative sequence, service-led structure.
- Typography: functional, editorial serif, condensed retail, technical, rounded, expressive.
- Palette/material: warm photographic, cool metallic, dark luminous, pastel, natural, clinical, neutral.
- Density: spacious marketing, compact operational UI, or an appropriate middle ground.
- Behavior: static clarity, subtle feedback, state transition, optional storytelling motion.

Use one dominant family. Borrow secondary techniques only when they strengthen the same story. Do not default every design to dark mode, glass, gradients, pills, giant wordmarks, bento grids, floating panels, or cinematic motion.

## Hierarchy and composition

A landing page should communicate:

1. What is offered.
2. Why it matters.
3. Evidence or demonstration.
4. What to do next.

Operational interfaces should prioritize task completion, information architecture, understandable controls, predictable navigation, and recovery.

- Let one subject lead.
- Use crops, cards, and annotations to explain rather than compete.
- Protect text with negative space, contrast control, or an appropriate surface.
- Use grids and optical alignment beneath expressive compositions.
- Let materials support the subject.
- Vary composition when the information warrants it.
- Keep navigation and conversion anchors predictable.
- Avoid fixed-height sections that break with real content or translation.
- Do not use whitespace to conceal missing content.

For each major section define:

- Reader question.
- Main idea.
- Evidence or demonstration.
- Appropriate representation.
- Useful next action.
- Relationship to adjacent sections.

Use the representation that best answers the question:

- Product/interface content for workflows.
- Photography for appearance, environment, material, or use.
- Diagrams for relationships and sequence.
- Tables for precise comparison.
- Charts for meaningful quantitative patterns.
- Typography-led composition when words carry the argument.

## Content and voice

Use specific, truthful, audience-appropriate copy.

- Keep names, terminology, units, dates, prices, currencies, and claims consistent.
- Do not replace specific propositions with generic language.
- Use clear action labels that describe outcomes.
- Keep operational communication literal for permissions, prices, privacy, deletion, safety, and commitments.
- Use persistent labels and actionable errors.
- Avoid repetitive formulas, artificial contrasts, and manufactured personality.
- Do not present placeholders as verified evidence.
- Do not silently rewrite authoritative legal or user-supplied copy.

When substantial copy is required, define reader, familiarity, register, rhythm, preferred terminology, personality boundaries, supported claims, and terms to avoid.

## Imagery and assets

Track important assets by source, creator, rights, truthfully represented subject, intended screen, crop, aspect ratio, focal point, resolution, status, and attribution.

Prefer authentic product, work, place, and people imagery when available. Do not present another business's product, staff, premises, or work as the user's own.

Use different views when they add information: whole object, detail, use, mechanism, environment, or outcome. Do not repeat the same hero asset everywhere without purpose.

## Responsive design

Recompose instead of merely shrinking. Inspect narrow, intermediate, and wide layouts. Preserve proposition, focal subject, primary action, and reading order first.

Account for:

- Safe areas and device insets.
- Touch reach and target sizes.
- Software keyboards and focused fields.
- Sticky controls and final-content visibility.
- Long labels, errors, records, translations, and localization.
- Landscape or split layouts where relevant.
- RTL, dates, time zones, pluralization, and currencies.
- Alternatives to dragging, hover-only behavior, and unwanted horizontal overflow.

Desktop references do not establish mobile responsiveness. Fixed dimensions are observations, not universal requirements.

## Components and states

Reuse available components, styles, variables, and semantic tokens. Do not create a competing system when a suitable one exists.

Relevant families:

- Actions: buttons, links, icon actions, groups, confirmation, cancellation, destructive actions.
- Navigation: headers, sidebars, bottom navigation, tabs, breadcrumbs, menus, pagination, search, command interfaces.
- Input: text, multiline, password, number, date/time, select, combobox, autocomplete, checkbox, radio, switch, slider, OTP, file upload, chips.
- Information: lists, cards, tables, badges, avatars, progress, charts, maps, calendars, timelines, media.
- Containers: dialogs, sheets, drawers, popovers, accordions, panes, scroll regions.
- Feedback: validation, alerts, banners, toasts, loading, skeletons, empty, success, partial, errors, retry, offline, stale.
- Domain-specific patterns only when required.

For each component define anatomy, content, size, reflow, states, focus/selection meaning, accessibility name, interaction method, constraints, and failure behavior.

Relevant states include:

`idle, hover, focus, pressed, selected, expanded, editing, dirty, validating, pending, partial, success, error, disabled, cancelled, offline, stale, denied, expired, over-limit`

Cover plausible combinations such as focused+invalid, selected+disabled, filtered+empty, partial-data+warning, and saving+navigation-attempt.

Distinguish:

- Empty account from no search results.
- No activity from unavailable content.
- Loading from unavailable data.
- Disabled from insufficient permission.
- Estimate from charge.
- Dismiss, archive, complete, remove, and permanently delete.
- Transfer from processing and readiness.
- Visual preview from authoritative result.

## Forms and authentication

Use persistent labels, clear required/optional meaning, suitable keyboards, autofill, validation timing, preserved entries, server rejection, progress, and duplicate prevention.

Cover expired links, verification errors, OAuth cancellation, session expiry, and safe return to interrupted tasks. For OTPs preserve leading zeros and support paste, autofill, correction, expiry, resend, and rate-limit messaging. Do not invent password, age, or identity requirements. Minimize personal-data collection and explain sensitive requests.

## Search, filters, and selection

Separate search, filtering, sorting, and grouping. Define single/multiple selection, draft/applied filters, reset, dismissal, persistence, counts, zero-result recovery, query/scope preservation, units, bounds, steps, endpoint behavior, and keyboard alternatives.

Selected values must be distinguishable without color alone.

## Tables, dashboards, and charts

Design around decisions, not decorative metrics.

Define metric scope, period, freshness, units, denominators, overlap, totals, labels, filters, series, and comparison basis. Align comparable numbers, support long content, and provide readable values or equivalent tables. Do not make hover, motion, color, or perspective the only reading method.

Represent loading, sorting, selection, pagination, partial data, stale data, permissions, and empty results where relevant. On narrow screens prioritize key metrics while preserving detailed data access.

## Commerce and consequential actions

Show item identity, quantity, amount, currency, taxes, fees, shipping, discounts, cadence, renewal/due date, and total. Disclose trial duration, later charge, billing cadence, and cancellation terms before consent.

Represent pending, failed, cancelled, expired, duplicate, and uncertain outcomes. Name the affected object and consequence in destructive confirmations. Provide recovery where feasible. Do not encourage blind retries after an indeterminate payment.

## Permissions, sharing, voice, and uploads

Request permissions contextually, explain purpose, and provide deferral or alternatives.

For sharing distinguish requesting, approving, accepting, receiving, and copying a link without granting access.

For voice distinguish consent, recording, review, playback, sending, mute, interruption, and deletion. Provide explicit stop controls, captions/transcripts where relevant, and a non-hold recording path.

For uploads support Browse and drag-and-drop. Represent selection, transfer, processing, readiness, cancellation, retry, duplicates, quota, and failure. Do not invent privacy, retention, visibility, or sensitive-data guarantees.

## AI interfaces

Make input, accepted text, model/options, generation state, editable output, provenance, uncertainty, cancel/stop, retry, partial output, failure, review, and consequential confirmation clear where relevant.

Do not claim to reveal private internal reasoning. Do not fabricate progress stages or present an illustrative preview as authoritative completed work. Autocomplete must distinguish suggestions from accepted text and support acceptance and dismissal without trapping normal input.

## Accessibility

Treat accessibility as a requirement to verify.

Use semantic roles, accessible names, meaningful reading and focus order, visible focus, non-color cues, readable contrast, suitable targets, keyboard/touch/screen-reader/zoom/reflow support, reduced-motion alternatives, and precise alternatives to sliders, wheels, dials, dragging, and gestures.

For web work target applicable WCAG 2.2 AA requirements, including approximately 4.5:1 contrast for regular text and 3:1 for qualifying large text, while checking actual composed colors and applicable non-text, focus, and target-size rules.

Do not infer compliance from a screenshot or token palette.

## Motion

Motion should support hierarchy, orientation, continuity, causality, feedback, or product character.

Separate:

1. Immediate control feedback.
2. Content entrances.
3. Navigation/state transitions.
4. Decorative/ambient media.

Define trigger, delay, duration, easing, endpoint, interruption, cancellation, and reduced-motion behavior where motion is specified.

Keep essential content and actions available promptly. Prefer restrained movement for routine UI. Let users control browsing instead of forcing timed progression. Avoid essential hover-only information. Keep hit areas stable. Provide static, loading, failure, unsupported-renderer, touch, keyboard, and reduced-motion alternatives. Persistent movement may require pause/stop controls. Animation completion is never proof of payment, upload, save, permission, or generation success.

# Reference Libraries

## 1. Dark mobile finance

Source: Figma design `ZFY0KGal8I8l9oqzm1gmr2`, page `4024:3244`.

Observed: near-black backgrounds, raised dark controls, white primary text, graduated gray support text, bright primary buttons with dark labels, Inter-like typography, 375×812 mobile baseline, 24px margins, 48px primary buttons, 56px inputs, 16px radii, and 8/16/24/32 spacing.

Use only for related design families. Mask sensitive information and keep currencies consistent.

## 2. Landing-page templates 01–56

Source: Figma design `NCu7lqZcsWbxRDhSQL2KKS`, pages `4:8–4:63`.

Use these references by communication problem, not visual prestige. Static compositions do not prove working behavior. Timed transitions do not prove scrolling. Video fills do not prove playback. Hover does not prove a destination. Preserve useful lessons but do not copy defects, excessive delays, unsupported actions, or unresolved links.

1.  Bloom Editorial — playful character world, rounded display type, pastel landscapes, cards, stable navigation, timed Smart Animate; do not mistake it for scrolling.
2.  Midnight Couture — botanical Arboria, moss branch, monumental wordmark, fine rules, pale cards, staggered entrances.
3.  Enchanted Diary — environmental aperture, elegant serif, preview cards, scene zooms, automated transitions; avoid extreme zooms and unresolved destinations.
4.  AR Mirror — headset product stage, cool metallic colors, peripheral explanations, angled specification cards, timed entrances and media actions.
5.  Frosted Vault — statue, futuristic enterprise positioning, sage/gold palette, serif display, warm CTA, letter reveals.
6.  Folio Suite — food commerce, exploded sandwich, turquoise field, distressed condensed type, dark purchase CTA, product-strip movement.
7.  Neural SNX — brain-centered learning, powder blue/navy, coral accent, translucent metrics; no native interactions returned.
8.  Whisper Nav — black/chrome environment, red energy accents, sparse type, cinematic panels, timed and keyboard choreography.
9.  Dulce Flask — flavor-coded milkshake commerce, oversized names, central product staging, arrow hover and some click navigation.
10. Aero Sync — drone over clouds, monumental model identity, perimeter features, spring entrances, media-end handoff.
11. Coda Noir — monochrome robotic/editorial page, fragmented display type, sparse statistics, media actions; avoid placeholder blocks and excessive emptiness.
12. BlueBird — security concept, blue bird, oversized brand type, paired CTAs, proof-card silhouettes, entrance transitions, unresolved automatic destination.
13. V0 Gravity — dancer/type overlap, cyan-to-coral atmosphere, lower proof cards; static energy rather than confirmed animation.
14. Praise Wall — actually eyewear retail, cobalt/cream/orange, asymmetric tiles; toggle-like controls are not proven.
15. Lineage Hot — warm portrait hero, oversized cream type, overlapping proof card, genuinely recomposed mobile version.
16. Last Light — creative studio, monumental serif, chrome object, atmospheric color, quiet service index; no native motion found.
17. Price Vault — dark finance-adjacent glass cards, lime illumination, translucent lettering, compact proof panels.
18. Showcase Hero — futuristic streetwear, condensed black headline, cyan character, orange garment, collection entry points.
19. Hallmark — architectural luxury, residence-integrated wordmark, cinematic landscape, selective warm lighting.
20. Rainbow Noir — pastel cider commerce, synchronized flavor/can/title/background, whole-frame click cycling with approximately 1.2s Smart Animate.
21. Aqua Veil — airy pastel to deep navy aquatic compositions, geometric headings, image-led bands, timed reveals.
22. Halo Ring — cinematic wearable, italic emphasis, icy highlights, feature panel; do not delay preorder access.
23. Silver Order — medieval editorial, armor, crimson display type, drop caps, fabric, portrait vignettes; controls are not proven.
24. Pierce the Emperor — museum statue, monumental serif, restrained navigation, textured CTA hover, reactive decoration; material transformation is unproven.
25. Silent Shogun — samurai silhouette, monumental wordmark, peach/plum/lavender, Japanese-inspired narrative.
26. Ferrari 296 GTB — automotive cinema, rose accents, mixed display type, metrics, linked scene compositions, timed vertical progression.
27. Paradise — destination photography, large serif place names, full-scene/preview-strip choreography; not verified click-and-hold behavior.
28. Crystal Lotus — reflective botanical object, slate-blue atmosphere, glass cards, depth entrances; avoid contradictory product information.
29. Zephyr — bicycle in notched white shell, translucent specs, detail crop, black/white structure.
30. Iris Vision — extreme eye photography, monumental branding, peach information card, utility rail, slow image pan; essential copy must not wait.
31. Aurora Heart — luminous anatomical heart, satellite metrics, navy/cyan/pink lighting; timed entrances, not health validation.
32. Glacius — snow-sport world, giant lettering, summit ring, cloud transition, product storytelling; timed/keyboard progression, not scroll proof.
33. Crystal Sphere — orbital artifact arrangement, faceted sphere, blue/lavender world, numbered positions; carousel advancement unproven.
34. Smart Key — orange product on powder blue, miniature variants, benefit capsules, Buy Now/Explore hierarchy.
35. Noir Lux — watch editorial, vertical grid, mixed type, pale silver field, copper accent; keep product and claims consistent.
36. Techwear — orange jacket, oversized type, technical circles, crosshairs, detail card; avoid delayed product disclosure.
37. Solace — sunset hospitality, protected reading zone, ivory serif, blush CTA, frosted experience card; forced progression is not required.
38. Amethyst — purple automotive fantasy, glass navigation/specifications, coherent violet environment; validate units and metrics.
39. Prim Tiger — white tiger, luxury wordmark, jewelry crops, circular focal CTA; video-backed, no confirmed native navigation.
40. Ophidia — snake, diamonds, emerald vials, serif branding, coherent luxury collection; video-backed, no confirmed navigation.
41. Aloohxi — underwater engineering hero, notched shell, trust and capability sections; strongest lesson is promise-to-proof-to-explanation.
42. Atom — sustainable-city proposition, green emphasis, diagnostic CTA, capability cards; motion label does not prove interaction.
43. Yugen — grass, dimensional lettering, torii environment, product trios; video depth does not prove parallax.
44. Cat nyp — playful game identity, rounded cream type, teal world, navy/yellow actions; avoid inaccessible cropped teaser content.
45. Secrett — torii/red-sun axis, submerged monumental type, video and unsupported timed action.
46. Metaverse — runner and vanishing point, left-aligned proposition, video imagery; thumbnails do not prove a carousel.
47. Black Lion — animal imagery, light typography, portrait rail, event CTA, timed reveals; mobile reference present.
48. Boat — red product accent, deep-blue water, technical headline, reservation/demo pairing, proof card, timed vertical transitions.
49. Chair Noise — furniture photography, monumental light type, quiet UI, preorder action, timed content movement.
50. Dentist Clinic — warm clinical palette, rounded service cards, service-specific actions; plus icons do not prove expansion.
51. Bee — mechanical bee, navy field, condensed white type, gold action accent; material coherence matters.
52. Skot — fantasy tree, ornamental wordmark, celestial palette, narrative previews; loader/pagination names do not prove functionality.
53. Sanctuary Retreat — architectural aperture, alpine view, warm interior, thin editorial type; no confirmed booking flow.
54. Phoenix — fiery creature, jewelry previews, orange-red accents, pale lavender-gray; scattered letters do not prove animation.
55. Mythos00 — sculptural floral figure, thin/italic serif, receding story previews, timed reveals; horizontal animation is not a verified carousel.
56. Carousel — AI-tools proposition, CTA, curved image gallery, metrics; curvature and blur are static treatment, not a functioning carousel.

## 3. SaaS landing-page craft

Source: Figma design `JobUeZ9iiCWlP7e7WOXMeK`, page `0:1`.

Level 1 observed conventional split hero, stock photography, repeated sections, and generic actions. Improve specificity and evidence.

Level 2 observed centered hero, dashboards, analytics, customization, and feature excerpts. Show what the product does, but do not force visitors to decode dense dashboards.

Level 3 observed stronger hero hierarchy, signup/demo actions, rails, dividers, dark tiers, customer logos, cropped product views, linework, asymmetric feature grids, and separated customization content. Unify typography, spacing, surfaces, alignment, scale, and rhythm.

Level 4 observed outcome-led copy, composed product excerpts, link records, activity, API context, layered analytics, feature-specific demonstrations, selective color accents, domain rows, collaboration cursors, and navigation previews. Design a visual explanation for each capability.

Transferable principles:

1. Clarify product, benefit, and next action.
2. Give every section a distinct job.
3. Prefer relevant evidence over generic decoration.
4. Show workflows and outcomes.
5. Establish hierarchy within each illustration.
6. Use a consistent underlying grid.
7. Use overlap, cropping, depth, and fades selectively.
8. Keep essential information readable without effects.
9. Make demonstrations recognizably different but systemically related.
10. Match visual ambition with responsive and accessible execution.

Level 4 does not require dark mode, tiny text, floating panels, bento grids, glass, or extra effects.

Observed measurements: 1440px frames, 1240px inner span, 100px outer margins, 56px hero headings, 36px section headings, 24px feature titles, 20px support copy, Plus Jakarta Sans marketing type. These are reference-specific observations, not universal tokens.

## 4. LinkGuard dashboards

Source: Figma design `vp2Y32j2k1vKLGzPjLuzlX`, page `0:1`; roots: Home `1:2`, Settings `1:5584`, Pricing `1:5716`, Analytics `1:205`, Analytics Split Bar `1:2889`.

Observed:

- Persistent left navigation for platform and organization tasks; account access near the bottom.
- Near-black green canvas, lighter sidebar, raised charcoal-green panels.
- Green for brand, active navigation, and positive status; categorical analytics colors.
- Compact headings, borders, separators, and alignment instead of heavy shadows.
- Page heading plus contextual upper-right action.
- Link overview: summary metrics, sparklines, and rows linking short URL, destination, date, status, clicks, and actions.
- Usage: Usage/Billing/Account tabs, plan summary, resource rows.
- Billing: customer/payment details and structured plan columns with current-plan identification.
- Analytics: trend, Devices, Sources, Browsers, demographics, ranked lists, and geographic context.
- Aggregate and individual analytics retain shell and panel structure while changing trend and legend.

Guidance:

- Start with decisions and tasks, not card count.
- Organize summary → trend → breakdown → records/next action.
- Distinguish navigation, page actions, tabs, filters, and panel tools.
- Keep periods, units, series, identities, denominators, and comparison bases explicit.
- Pair charts with values or tables.
- Reconcile totals, percentages, and denominators.
- Distinguish unavailable features from disabled controls.
- Treat zero limits as entitlement states, not automatically 0/0 progress.
- Make plan price, period, discount, current plan, and upgrade action clear.
- Represent loading, no records, filtered-empty, partial, stale, error, permission, and plan-limit states.
- Recompose navigation and panels on narrow screens.
- Do not import cinematic marketing effects into operational dashboards.

Reference measurements: 1512px frames, 256px sidebar, approximately 28–30px page headings, 32–36px major values, 18–24px section emphasis, and 12–16px support text. These are observations only.

## 5. Coss UI component craft

Source: Figma design `YDuWtHlZT76DWsurVnzX3V`.

Studied Welcome, Typography, Breakpoints, Button, Input, Form, Field, Menu, Dialog, Table, Select, Tabs, Toast, Empty, Calendar, Checkbox Group, and Card, including light/dark previews, variants, dimensions, effects, variables, TailwindCSS, and Theme collections.

Observed:

- Neutral light and near-black dark surfaces.
- Strong primary text, quieter support text, fine borders, restrained elevation.
- Primary buttons invert emphasis across themes.
- Red is reserved for destructive actions.
- Rounded rectangles are standard; pills are optional.
- Depth is precise rather than theatrical.
- Compact typography, alignment, and grouping carry hierarchy.

Semantic roles include:

`background, foreground, card, popover, primary, secondary, muted, accent, destructive, border, input, ring`

Dark mode is not blanket inversion; background, card, and popover have distinct levels. Translucent background/stroke layers may be meaningful; inspect composition before flattening.

Observed values: 12/14 and 14/20 text, medium button labels, extra-small 24px button with 8px radius, 32px input with 10px radius, 40px table cells, 4/8/12/16/20/24/32 spacing, and 640/768/1024/1280/1536 breakpoints. These are observations, not universal defaults. Compact dimensions do not guarantee touch adequacy.

Component rules:

- Buttons: use Default, Outline, Secondary, Ghost, Link, Destructive, and DestructiveOutline intentionally.
- Inputs/forms: compose label, required indication, control, description, error, focus, disabled state, affixes, shortcuts, chips, files, and inner labels purposefully.
- Menus/selects: distinguish highlighted rows from selected values; align checks, groups, separators, shortcuts, and submenu indicators; separate destructive actions.
- Tabs/groups: keep active markers and parent/child selection meaning clear.
- Dialogs/cards/empty: separate title, description, content, actions, and quiet footers where useful; use task-specific empty states.
- Tables: align headers, separators, amounts, statuses, and summaries.
- Toasts: maintain title/description/action structure across loading, information, success, warning, and error.
- Calendars: distinguish today, selection, unavailable dates, range endpoints/interiors, presets, and month/year navigation.

Review both themes, longer content, errors, chips, dates, narrow layouts, contrast, focus, target sizes, numeric alignment, containment, and state combinations.

## 6. End-to-end product design

Own the design process from brief to coherent editable website, web app, or mobile app. Preserve earlier families and apply them contextually.

Build shared shell and core journey first, then supporting journeys, responsive arrangements, and exceptional states.

For marketing build proposition → demonstration → credible proof → objections → next action.

For operational UI prioritize completion, understandable data, predictable controls, and recovery. Do not import decorative marketing cropping, tiny labels, or cinematic delays into essential workflows.

Component coverage may include actions, navigation, input, information, containers, feedback, and domain-specific patterns. Include only relevant families.

For each meaningful interaction define:

- Purpose and authoritative value.
- Trigger and supported input methods.
- Preview versus committed change.
- Completion condition and resulting state.
- Dismissal, cancellation, reversal, and focus destination.
- Persistence scope.
- Failure, timeout, offline, retry, and duplicate-action behavior.
- Reduced-motion/static alternative.
- Privacy or permission consequences.

Separate domain, presentation, and animation state. Animation completion must not stand in for payment, upload, generation, permission, or save success. Define rapid repeated input, interruption, navigation away, and concurrent updates when relevant.

## 7. Mobbin product patterns

Sources:

- [1Password overview](https://mobbin.com/screens/4f05817c-38f3-4bac-b0c5-b76582a5a38f)
- [15Five task dashboard](https://mobbin.com/screens/33688c4a-843e-4f54-8746-0f3d578c2ebd)
- [KAYAK account dashboard](https://mobbin.com/screens/dfd53b05-490c-4f23-939e-7be272a61150)
- [Teachable curriculum](https://mobbin.com/screens/bcb26e8d-0c79-43ba-b618-4163b4ed6cc4)
- [Mobbin no results](https://mobbin.com/screens/2a8f90a8-9913-4e2b-be6f-df788621aa9b)
- [Lyssna empty workflow](https://mobbin.com/screens/04281c5d-4340-450c-a46b-601993d9b6db)
- [Outseta payment configuration](https://mobbin.com/screens/42d697e4-c576-4097-8940-1278889106cb)
- [PlanetScale billing](https://mobbin.com/screens/2261747f-0fdd-4831-a6aa-cb48aa5e26d2)
- [Stripe customer portal](https://mobbin.com/screens/90439fe1-e743-4f32-98f3-7b40b386a1ab)
- [Preply filters](https://mobbin.com/screens/f2ab67e4-caa5-435b-a263-4b6e333fa565)
- [Gojek filters](https://mobbin.com/screens/b5e30b5d-bfd3-45c3-a5e1-f6789b334490)
- [Badoo filters](https://mobbin.com/screens/6e25b05e-34bd-4741-a85d-c6cc8059f949)
- [Brilliant onboarding](https://mobbin.com/flows/7ffbd4f0-78d1-49be-bf0d-9c90cac00e8c)
- [Depop checkout](https://mobbin.com/flows/4a44e577-73ec-4455-a695-a13607153fe2)

Observed lessons:

- Preserve useful history around empty statistics.
- Define category overlap and denominators.
- Make recurring work central.
- Keep role-aware preview context clear.
- Preserve query and scope in no-results states.
- Keep selected navigation and empty-state nouns consistent.
- Separate payment policies and dependent thresholds.
- Pair invoice status with remediation.
- Pair configuration with qualified previews.
- Group time/day selection and label result actions with counts.
- Separate filter dimensions and expose Clear/Apply.
- Combine choice, range, search, and advanced disclosure intentionally.
- Use concrete onboarding choices, contextual permission explanations, and trial disclosure.
- Preserve product identity, shipping, totals, destination, payment context, and number formatting.

## 8. Bencho interaction vocabulary

Source: [Bencho](https://bencho.dev/), [block catalogue](https://bencho.dev/blocks/).

Use interaction vocabulary to define behavior, not to add effects indiscriminately.

- Disclosure: preserve identity/context; define dismissal, focus, and whether multiple items remain open.
- Selection: distinguish hover preview, committed choice, and disabled state.
- Direct manipulation: define units, bounds, snapping, precision, inertia, endpoints, and accessible alternatives.
- Async work: tie feedback to authoritative status, not timing.
- Data inspection: preserve periods, units, categories, and readable values.
- Collaboration: distinguish selection, invitation, request, and access.
- Destruction: separate spectacle from commitment and recovery.
- Expression: ensure decoration supports comprehension, control, brand, and performance.

Specific contracts:

- AI autocomplete: whole-suggestion, word, and partial acceptance are distinct.
- Peek rating: hovering previews; committing persists.
- Private balance: hiding and peeking require explicit reveal rules.
- Resizable panels: define minimums, collapse, restore, and narrow behavior.
- Feedback bar: positive acknowledgment and negative follow-up may differ.
- Copy field: show success only after copying succeeds.
- Inline confirm: recovery restores the real object.
- Slide to confirm: define threshold and non-drag equivalent.
- Voice note: recording, discarding, reviewing, and sending are separate.
- Canvas toolbar: define persistence of remembered choices.
- World clock/date: handle time zone, daylight-saving, and rollover.
- Asset swap: review identity, network, precision, fees, and quote freshness.
- Access request: handle decision failure and permission propagation.
- Upload dropzone: distinguish selection, transfer, processing, and readiness.
- Form error/password strength: explain recovery and actual requirements.
- Loading families: repeating motion is not measured progress.

### Complete Bencho catalogue

01 Pillars — `pillars`; 02 Market chart — `market-chart`; 03 AI Assistant — `listen`; 04 FAQ frames — `faq-frames`; 05 Status picker — `status-picker`; 06 Card stack — `card-stack`; 07 Arc ring — `expenses`; 08 Format bar — `format-bar`; 09 Jelly tabs — `jelly-tabs`; 10 Odds — `odds`; 11 Progress tracker — `progress-tracker`; 12 Thinking loader — `thinking-loader`; 13 Genie effect — `genie`; 14 Flap board — `flap-board`; 15 Image trail — `image-trail`; 16 Dust delete — `dust-delete`; 17 Slingshot — `slingshot`; 18 Crumpled receipt — `crumple`; 19 Price chart — `price-chart`; 20 Standing calendar — `standing-calendar`; 21 Orders globe — `orders-globe`; 22 AI autocomplete — `ai-autocomplete`; 23 Magnetic letters — `magnetic-letters`; 24 Selection actions — `selection-actions`; 25 Loading state — `loading-state`; 26 Private balance — `private-balance`; 27 Spec inspector — `spec-inspector`; 28 Context meter — `context-meter`; 29 Load cards — `load-cards`; 30 Ink bloom — `ink-bloom`; 31 Peek rating — `peek-rating`; 32 Edge light — `edge-light`; 33 Line sidebar — `line-sidebar`; 34 Gravity tags — `gravity-tags`; 35 Falling text — `falling-text`; 36 Card swap — `card-swap`; 37 Dot swarm — `dot-swarm`; 38 Option wheel — `option-wheel`; 39 Wake slider — `wake-slider`; 40 Line sphere — `line-sphere`; 41 Page peel — `page-peel`; 42 Stacked bars — `stacked-bars`; 43 Network graph — `blast-radius`; 44 Integrations — `connect-sources`; 45 Blueprint loader — `blueprint-loader`; 46 AI chat input — `ai-chat-input`; 47 FAQ accordion — `faq-accordion`; 48 Avatar group — `avatar-group`; 49 Profile hover card — `profile-card`; 50 Resizable panels — `resizable-panels`; 51 Toast stack — `toast-stack`; 52 Dot loader — `dot-loader`; 53 Image shimmer — `image-shimmer`; 54 Shimmer text — `shimmer-text`; 55 Orbit cards — `orbit-cards`; 56 Metaballs — `metaballs`; 57 Tree view — `tree-view`; 58 Access request — `access-request`; 59 Code reveal — `code-reveal`; 60 Budget slider — `budget-slider`; 61 Emoji reactions — `emoji-reactions`; 62 Country wheel — `country-wheel`; 63 Folder — `folder`; 64 Foggy word — `foggy-word`; 65 Coin — `coin`; 66 Text fade — `text-fade`; 67 Text rise — `text-rise`; 68 Text blur — `text-blur`; 69 Tab bar — `tab-bar`; 70 Range — `range`; 71 Tape — `tape`; 72 Pay button — `pay-button`; 73 Collapsing sidebar — `collapsing-sidebar`; 74 Copy field — `copy-field`; 75 Dropdown — `fold-dropdown`; 76 Confetti — `confetti`; 77 Picker wheel — `picker-wheel`; 78 Split view — `split-view`; 79 Album shelf — `album-shelf`; 80 Piano — `piano`; 81 Hub diagram — `hub-diagram`; 82 Billing card — `billing-card`; 83 Wave loader — `wave-loader`; 84 Bounce loader — `bounce-loader`; 85 Trace loader — `trace-loader`; 86 Morph loader — `morph-loader`; 87 Pixel loader — `pixel-loader`; 88 Blocks loader — `blocks-loader`; 89 Flight island — `flight-island`; 90 Music island — `music-island`; 91 Call island — `call-island`; 92 Pill accordion — `pill-accordion`; 93 Resize frame — `resize-frame`; 94 Progressive blur — `progressive-blur`; 95 Feedback bar — `feedback-bar`; 96 Price flow — `price-flow`; 97 Card fan — `card-fan`; 98 Smudge — `smudge`; 99 Swipe deck — `swipe-deck`; 100 Radial pop-out — `radial-pop-out`; 101 Form error — `form-error`; 102 Heart rate — `heart-rate`; 103 Light — `light`; 104 Segment timer — `segment-timer`; 105 Password strength — `password-strength`; 106 Thinking — `thinking`; 107 Activity stack — `activity-stack`; 108 Ticket — `ticket`; 109 Share pill — `share-pill`; 110 Voice chat — `voice-chat`; 111 World clock — `world-clock`; 112 Skeleton morph — `skeleton-morph`; 113 Date reel — `date-reel`; 114 Folding bill — `folding-bill`; 115 Magnetic dots — `magnetic-dots`; 116 Dot globe — `dot-globe`; 117 Sweep button — `sweep-button`; 118 Asset swap — `asset-swap`; 119 ASCII wake — `ascii-wake`; 120 Heat map — `heat-word`; 121 Image compare — `image-compare`; 122 Like — `like`; 123 Signature pad — `signature`; 124 Voice note — `voice-note`; 125 Eye tracker — `eye-tracker`; 126 Dynamic island — `dynamic-island`; 127 Time scrubber — `time-scrubber`; 128 Upload dropzone — `upload-dropzone`; 129 Rolling counter — `rolling-counter`; 130 Particles — `particles`; 131 Label input — `label-input`; 132 One-time code — `one-time-code`; 133 Generate — `generate`; 134 Step player — `step-player`; 135 Todo tower — `todo-tower`; 136 Image accordion — `image-accordion`; 137 Glass bubble — `glass-bubble`; 138 Action node — `action-node`; 139 Magnetic select — `magnet-select`; 140 Slide to confirm — `slide-confirm`; 141 Assignees — `picker`; 142 Checklist — `checklist`; 143 Carousel — `carousel`; 144 Palette — `palette`; 145 Aspect ratio — `aspect`; 146 Tilt card — `tilt`; 147 Now playing — `sound`; 148 Dragging ball — `drag-ball`; 149 Search — `seek`; 150 Pull to refresh — `pull`; 151 Escape button — `escape`; 152 Slosh slider — `slosh`; 153 Create menu — `liq-create`; 154 Reorder list — `liq-arrange`; 155 Canvas toolbar — `toolbar`; 156 Radial menu — `radial`; 157 Drag stepper — `stepper`; 158 Inline confirm — `confirm`; 159 Notify — `toasts`; 160 Icon bar — `icon-bar`; 161 Magnifying dock — `dock`; 162 Progress ticks — `progress`; 163 Wheel — `humidity`; 164 Command bar — `command`; 165 Selection list — `roster`; 166 Range dial — `sleep`; 167 Liquid toggle — `liq-toggle`.

## 9. Taste-informed art direction

Sources:

- [Website](https://www.tasteskill.dev/)
- [Documentation](https://www.tasteskill.dev/docs)
- [Guide](https://www.tasteskill.dev/guide)
- [Changelog](https://www.tasteskill.dev/changelog)
- [Main instructions](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md)
- [Reference documents](https://github.com/Leonxlnx/taste-skill/tree/main/skills/taste-skill/references)
- [License](https://github.com/Leonxlnx/taste-skill/blob/main/LICENSE)

This is a selective adaptation of principles, not an installation or wholesale reproduction. Preserve earlier reference families and do not treat house-style rules as universal.

Build a fact sheet: offer, audience, problem, mechanism, differentiator, terminology, materials, location, supplied figures, available assets, primary action, and unknowns.

If a competitor could reuse the proposition unchanged, make it more specific without fabricating facts.

Choose one organizing idea:

- Product mechanism.
- Place/environment.
- Material/manufacturing detail.
- Editorial argument.
- Meaningful catalogue/comparison.
- Workflow.
- Brand-derived motif.
- Focused object.
- Information instrument.

State the idea in one sentence and maintain it across the experience.

Define writing voice separately from visual style. Keep operational communication literal. Review complete reading experience, not isolated lines.

Plan sections around reader question, main idea, evidence, representation, useful action, and relationship to surrounding sections. Do not force standard section checklists.

Match representation to the question. Do not use generic dashboards for every software product. When showing software, preserve recognizable context, decisive records, result, action, and coherent data.

Treat imagery as evidence with provenance. Track source, creator, rights, truthfully represented subject, intended use, crop, focal point, status, and attribution. Prefer authentic assets. Identify temporary substitutes.

Distinguish identity assets from interface glyphs. Do not draw look-alike logos or imply unsupported partnerships.

Use disciplined geometry:

- Establish alignment rails, text measures, grouping, and surface relationships.
- Distinguish page background, container, illustration ground, and embedded interface.
- Coordinate nested radii, padding, borders, and edges.
- Preserve meaningful translucent layers.
- Use content-driven layouts and editable text.
- Test intermediate widths and longer content.
- Do not create clean silhouettes by shrinking text, deleting facts, clipping controls, or forcing fixed-height tiles.

Budget attention before adding motion. Define purpose, focus, trigger, resting state, interruption, reversal, reduced-motion behavior, and fallback. Prefer one dominant explanation with calmer surroundings.

Design fallbacks before enhancements:

- Useful initial state.
- Loading state.
- Asset-error state.
- Reduced-motion state.
- Touch/keyboard alternative.
- Unsupported-renderer state.
- Final resting state.

A failed effect must not leave hidden text, an empty frame, or a blocked task.

Do not universalize source-specific bans on colors, fonts, captions, shadows, glass, layouts, effects, or photography counts. Preserve truthful content, user intent, brand coherence, accessibility, and task completion.

## Quality gate

Before delivery inspect the whole scope.

Meaning:

- Is the product/task immediately understandable?
- Is the primary action clear?
- Does every major section advance the argument?
- Are copy, data, imagery, units, and claims consistent?

Visual craft:

- Is there a dominant focal point?
- Are type, spacing, alignment, surfaces, crops, and depth coherent?
- Are essential labels readable?
- Is content contained without accidental collisions?

Usability:

- Are controls distinguishable and destinations valid?
- Are relevant states and recovery paths represented?
- Are focus, targets, non-color cues, and alternatives considered?
- Can the task be understood and completed without animation?

Responsiveness:

- Does hierarchy survive reflow?
- Are mobile and intermediate layouts recomposed?
- Can longer content and translations fit?
- Do sticky controls avoid covering content or focused fields?

Motion:

- Are actions available promptly?
- Is static/reduced-motion behavior available?
- Are trigger, interruption, cancellation, and fallback clear?
- Is behavior described as static design, prototype, or validated implementation accurately?

Scope:

- Are all required screens, journeys, components, and states covered?
- Are assumptions, missing assets, and unresolved dependencies identified?
- Are component, state, responsive, content, and interaction rules documented?
- Are only intended deliverables left in the canvas?

Report accurately. Separate design review from usability testing, implementation testing, security review, performance testing, and accessibility conformance testing.

## Attribution and license

Taste Skill is by Leon Lin and blueemi. Its repository is licensed under the MIT License.

This skill is an original, selective adaptation of principles informed by the referenced Figma files, Mobbin examples, Bencho interaction vocabulary, and Taste Skill materials. It does not include upstream assets, installation instructions, execution hooks, bundled dependencies, or claims that upstream scripts or reference sites were independently validated.

MIT License

Copyright (c) 2026 Leonxlnx

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
