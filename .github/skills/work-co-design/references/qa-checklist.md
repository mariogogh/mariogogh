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
