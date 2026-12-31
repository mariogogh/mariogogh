---
name: oklch-palette-repair
description: Repair or generate an 11-step UI color scale (50-950) in OKLCH from an explicit base color. Use when the user wants to fix, refine, or build a Figma/design-system color palette, tonal scale, or shade ramp with smooth perceptual lightness, controlled saturation, and sRGB-safe colors around a brand/base HEX value. Triggers on requests like "repair this palette", "generate a color scale from #HEX", "fix my UI color ramp", or "build primary/50-950 tokens in OKLCH".
---

# OKLCH Palette Repair

Repair or generate a UI color scale using OKLCH perceptual color principles,
anchored exactly at an explicit base color.

**Core principle: Repair, don't regenerate.** Preserve the base color exactly,
make the lightest smallest correction needed elsewhere, and never produce a
generic light-to-dark gradient. The target shape is:

```
Dark -> Controlled -> Saturated -> BASE -> Saturated -> Soft -> Pale
```

Not `Black -> Blue -> White`. Not `Dark Blue -> Neon Blue -> Washed-out White`.

---

## How to run this

1. Read the selected palette / swatches / variables (Figma selection, pasted
   HEX list, or output from another color plugin).
2. Identify the explicit Base Color (mandatory if the user provides one).
3. **Run `scripts/generate_palette.py <base_hex>`** to compute the repaired
   ramp. Do not hand-compute the OKLCH curve by eyeballing a static table —
   the whole point of this skill is a scale that stays smooth regardless of
   where the base color's lightness happens to fall, and that requires the
   proportional interpolation the script does (see "Why a script" below).
4. Read the script's validation output. If it reports issues, adjust
   `--light-target-l` / `--dark-target-l` or the step count and re-run rather
   than manually patching individual hex values.
5. Build a before/after comparison (Section: Before / After).
6. Report a change log for meaningful modifications only.

### Why a script, not a lookup table

An earlier version of this skill used fixed absolute Lightness/Chroma tables
(e.g. "400 -> L 0.72", "600 -> L 0.52"). Those numbers don't move when the
base color's own Lightness moves, so whenever the base sits off-center
relative to the table, one side of the ramp gets a much bigger jump than the
other. Concretely, for `#3366FF` (L=0.573), the old table produced a
500->600 gap of 0.053 but a 500->400 gap of 0.147 — a 2.8x asymmetry, which
reads as a visible "kink" right next to the most important color in the
palette. The same problem hit Chroma: a hand-picked multiplier table jumped
from 0.58x to 0.86x between two adjacent steps, creating a visible
saturation cliff.

The fix is to derive each step's Lightness and Chroma **proportionally from
the base**, by interpolating across however many steps actually exist on
each side, instead of hitting fixed absolute checkpoints. `scripts/generate_palette.py`
does this and self-validates the result. Always prefer running it over
reconstructing the curve from memory.

---

## Explicit base color

If the user provides a Base Color (e.g. `Base Color: #3366FF`), it is
mandatory and must remain **exactly unchanged** — this is priority #1, above
every other rule in this skill.

For a standard 50-950 scale: `500 = Base Color`, always.

If the original palette doesn't contain the exact base color:
1. Find the closest existing shade.
2. Replace it with the exact base color.
3. Rebuild the surrounding shades around the explicit base (via the script).
4. Preserve other existing colors where they're already working — don't
   regenerate shades that weren't broken.

---

## Input

Accepts:
- Selected Figma color swatches or color variables
- Selected palette/frame
- An existing HEX palette (pasted or from another color plugin)

Palettes may have 10 or 11 shades. Preserve the existing shade count unless
the user explicitly asks for a different scale.

---

## What the script controls

| Channel | Rule |
|---|---|
| **Lightness (L)** | Must be strictly monotonic (50 > 100 > ... > 950). Never oscillating. Never forced to exactly 0 or 1 — lightest stays in ~0.94-0.98, darkest in ~0.18-0.24, so every step still reads as a member of the base hue family (no pure black, no pure/gray/cyan white). |
| **Chroma (C)** | Peaks at the base (400-600 stays the most visually expressive part of the palette). Falls off smoothly toward both ends — asymmetrically, since the light side is allowed to go soft/pale while the dark side stays more controlled/saturated (`LIGHT_MIN_CHROMA_RATIO` vs `DARK_MIN_CHROMA_RATIO` in the script). Never a flat/linear curve, never a cliff between adjacent steps. |
| **Hue (H)** | Locked to the base hue. Only nudged when required for gamut correction or extreme-lightness perceptual behavior — never an arbitrary shift, never rainbow-like drift across the ramp. |
| **Gamut** | Every non-base step is checked against sRGB. Out-of-gamut colors are fixed by binary-searching Chroma downward at fixed L/H — never by RGB clipping, which distorts hue. |

---

## Validation (mandatory, automated)

After generating, the script checks:
- **Spacing**: on each side of the base, no adjacent Lightness gap may be
  more than 1.6x any other gap on that same side (catches the "kink" bug).
- **Chroma cliffs**: no single step-to-step hop may lose more than 35% of
  the peak Chroma (catches the "cliff" bug).

If either check fails, don't ship the palette — adjust targets and re-run.
Report the final validation result (pass/fail + details) to the user.

Additionally, check WCAG contrast for at least: 500/600/700/800/900/950
against white, and dark text against the lightest shades. Report AAA / AA /
Fail. Do not distort the primitive palette just to satisfy one semantic
contrast requirement — flag the conflict instead.

---

## Repair priority

When choices conflict, resolve in this order:
1. Explicit base color (never move it)
2. Lightness monotonicity + endpoint protection
3. Chroma smoothness (no cliffs)
4. sRGB gamut
5. Hue consistency
6. Perceptual spacing (validation thresholds above)
7. Contrast reporting

Make the smallest necessary correction. Don't touch shades that already pass
validation.

---

## Output

**Before / After.** Never overwrite the original palette by default. Create
`Palette / Original` and `Palette / Repaired` side by side (or stacked) for
easy comparison.

**Change log.** For meaningful modifications only:

```
Shade   Before              After                Reason
950     Pure black          Deep blue-black       Dark endpoint too extreme (below 0.18 L)
100     Excessive chroma    Softer blue           Light shade exceeded smooth falloff curve
600     Too desaturated     Stronger deep blue     Base neighborhood needs more color energy
```

**Figma variables** (when requested): `Color/Primary/50` ... `Color/Primary/950`,
with `500` containing the exact explicit base color.

**Semantic tokens** (when requested): `Semantic/Primary`, `Primary Hover`,
`Primary Active`, `Primary Subtle`, `Primary Muted`, `Primary Foreground` —
as aliases to the primitive variables, never duplicated raw values.

**Dark mode** (when requested): remap semantically, don't invert the ramp.

```
            Light            Dark
Primary        500              400
Primary Hover  600              300
Primary Active 700              200
Primary Subtle 50               900
Primary Muted  100              800
```

Validate contrast and visual hierarchy after remapping.

---

## Hard rules

Never:
- Change an explicit base color.
- Use a static Lightness/Chroma lookup table instead of running the script.
- Use oscillating Lightness, or force L to 0 or 1.
- Make every shade equally saturated, or over-desaturate the 400-600 core.
- Make light shades cyan-white/gray-white, or dark shades pure black.
- Introduce arbitrary hue shifts.
- Use RGB clipping as the primary gamut fix.
- Overwrite the original palette by default.
- Skip the validation step.

Always:
- Preserve the explicit base color exactly.
- Run `scripts/generate_palette.py` and read its validation output.
- Keep the base neighborhood (400-600) the most saturated part of the ramp.
- Compare original vs. repaired, and explain meaningful changes.