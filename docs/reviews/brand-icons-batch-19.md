# Independent Review: icons batch 19

Reviewed Mon 21 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-19` at `796a45e4`, compared with `origin/main`: 4 new icons (`esthetics-and-nail-technology`, `photonics-and-optics`, `regulatory-affairs-and-compliance`, `veterinary-technology`), 4 rows in `brand/ICON-MAP.csv` and `brand/sheets/batch-19.png`. Checked against `brand/ICONS.md` and each ladder's `notes` in `catalog/catalog.csv` (there are no ladder folders yet). Rendered and viewed at 64 px and 24 px, at 24 px enlarged beside lookalikes, and against every icon in `icons/`. Padding measured from a rendered image with stroke included. `node tools/check.mjs` passes. No web use.

## Verdict: PASS WITH FIXES

Three icons pass as drawn. Esthetics needs one change because it looks too much like Manga Drawing.

## Required fix

1. **esthetics-and-nail-technology: confusable with `manga-drawing`.** Both are a front-facing ink face with a pointed chin, a dark mass on top and two green ovals for eyes. At 24 px the towel becomes hair, the cucumber slices become wide green eyes, and the two are nearly the same picture. Robotics and Ecology and Wildlife Biology (an owl) also use two green eyes on a face. Close the eyes in ink and move the green to the spa towel. Same head, same towel outline; this goes after the unchanged `<title>`:
   `<g stroke="#0B7A53"><path d="M12 22C8 13 14 8 22 8c1-4 8-4 8 0 6 2 8 8 6 14-7-4-17-4-24 0z"/><path d="M22 8c2 4 6 6 11 6"/></g><path d="M12 22v5c0 9 6 16 12 16s12-7 12-16v-5"/><path d="M21 37c2 1.3 4 1.3 6 0"/><path d="M15.5 28c1.3 1.8 3.7 1.8 5 0M27.5 28c1.3 1.8 3.7 1.8 5 0"/>`
   Rendered at 64 px and 24 px beside Manga Drawing and Makeup and Costume: the green cap and resting eyes separate it from both. Smallest padding 3.85 units, the same as now. The drawer may solve it another way.

Re-render `brand/sheets/batch-19.png` after the fix.

## Icons

**Style (all 4).** Correct viewBox, stroke width, caps and joins; only `#14181F` and `#0B7A53`; no fills or text. One green idea each (the cucumber slices, the light, the stamped line, the recovery cone). Every `<title>` matches the catalog name, including "Veterinary Nursing and Technology" on `veterinary-technology`. Nothing off-limits, and no Patrol Family words, colors or marks.

| Icon | Smallest padding | Reads as | Closest icons in the set | Result |
|---|---|---|---|---|
| esthetics-and-nail-technology | 3.85 (top, bottom) | A facial at 64 px; a face with big green eyes at 24 px | Manga Drawing (too close), Makeup and Costume | **Fix 1.** |
| photonics-and-optics | 3.85 (all sides) | Light rays bent to a focus by a lens; the standard picture of optics | Archery (bow and one green arrow), Kayaking. Distinct: three rays that cross, and a closed lens | Pass |
| regulatory-affairs-and-compliance | 4.85 (top) | A rubber stamp and its mark | Food and Beverage Service (a dome over a green line), Mock Trial (a gavel and a green line). Distinct: tall handle and square block | Pass |
| veterinary-technology | 3.85 (top) | A cat in a recovery cone | Veterinary Medicine (paw with a cross), Pet Care (fishbowl), Animal Training and Care (dog). The only cat in the set | Pass |

**Weakest at 24 px:** esthetics as drawn. Of the three that pass, photonics is the weakest: the middle ray falls between pixels and softens, and the crossing point thickens. The lens and the crossing rays still read.

**Contact sheet and map.** The sheet is byte-identical to a fresh render of the four SVGs. The four `brand/ICON-MAP.csv` rows are right: each ladder points to its own icon, and no `ladder_id` is repeated. Nail Art keeps its own icon, which fits the sharing rule because its bottle and nail differ from a facial.

## Watch items (not blocking)

- **Esthetics shows skin care only, not nails.** Acceptable: skin care comes first in the scope, Nail Art already has the nail, and a second object would crowd 24 px.
- **With the fix, the towel could be taken for a hat or a head wrap at 24 px.** The knot and closed eyes help, and it is still far clearer than the present drawing.
- **Veterinary technology shows the patient, not the technician.** The cone does say care after treatment. A person unfamiliar with cones may see a hood or a lampshade.
- **The suggested geometry is this reviewer's own.** A re-check can confirm it was applied correctly, but it will not be an independent review of the design.
