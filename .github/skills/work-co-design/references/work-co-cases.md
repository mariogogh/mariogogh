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
