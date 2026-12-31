---
name: visual-consistency
description: Enforce visual consistency across UI layouts, components, styles, and design assets using project tokens and existing patterns.
---

# Visual Consistency Skill

## When to Use
Use this skill whenever creating, modifying, or reviewing UI components, pages, stylesheets, or visual assets.

## Workflow
1. **Load the Source of Truth:** Read the project's `DESIGN.md`, design tokens, theme variables, or existing component/style files before making edits.
2. **Match Existing Patterns:** Reuse established components, spacing scales, typography roles, and surface/border treatments instead of introducing ad-hoc values.
3. **Preserve Hierarchy & States:** Keep visual hierarchy clear and ensure interactive elements include consistent hover, focus, active, and disabled states.
4. **Run a Consistency Audit:** Before finishing, verify:
   - Colors, font sizes/weights, line heights, and spacing match defined tokens or scales.
   - No duplicate or near-identical components were created unnecessarily.
   - Alignment, padding, and visual density match neighboring sections.
5. **Report Deviations:** If a new token, exception, or component is genuinely needed, call it out briefly and explain why existing patterns were insufficient.
