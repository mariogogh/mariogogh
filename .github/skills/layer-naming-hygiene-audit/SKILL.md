---
name: layer-naming-hygiene-audit
description: Audit layer names and file organization against established conventions.
---

# Layer & Naming Hygiene Audit

**Name:** Layer & Naming Hygiene Audit
**Description:** Audits layer names and page/file organization against the file's own established convention and proposes a rename map — never applies renames without confirmation. Run this whenever a file or selection needs a naming/organization cleanup pass.

## When to invoke
Trigger when asked to clean up or audit layer names, page structure, or file organization.

## Steps
1. Study the file's existing naming convention from 3–4 well-organized frames/components as the reference pattern (e.g. `Section/Element-role`).
2. Walk the target selection and flag layers with default names (`Rectangle 47`, `Frame 12`, `Group 3`) or names that don't follow the reference convention.
3. Check page-level organization: are related frames grouped/ordered the way the rest of the file organizes similar content?
4. Propose renamed values matching the convention — do not apply them without confirmation on a first pass.

## Guardrails — do not bend
- Never rename a layer referenced by a component property, variant, or an existing dev handoff note without flagging that dependency first.
- Don't invent a new naming convention — derive it from what's already in the file.

## Output
- Rename map: `Current name → Suggested name`.
- A note on any layers with cross-references that need extra care before renaming.