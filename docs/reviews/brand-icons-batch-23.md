# Independent Review: icons batch 23

Reviewed Fri 25 Dec 2026 by an Independent Review subagent that did not draw the icon. Branch `brand/icons-batch-23` (uncommitted changes on `HEAD`), compared with `HEAD`: 1 redrawn icon (`sustainability-practices`), a new `brand/sheets/batch-23.png` and a new top entry in `ops/LOG.md`. No new ladders, so `brand/ICON-MAP.csv` is unchanged. Checked against `brand/ICONS.md` and the ladder's row in `catalog/catalog.csv` (Sustainability Practices, a skill under Environmental Science and Conservation and Natural Resources; youth sources are the Sustainability merit badge and AHG Sustainable Living). Rendered and viewed at 64 px and 24 px beside the batch sheet's neighbours, the old icon and 14 likely lookalikes (sustainability-and-esg, environmental-science, composting, conservation-and-natural-resources, waste-and-hazardous-materials, environmental-engineering, energy-systems, ecology-and-wildlife-biology, horticulture-and-gardening, plumbing, water-and-wastewater-treatment, ui/next, ui/arrow-up, ui/feed); also at 480 px for detail. A grep of `icons/` for recycle, cycle or arrow found only bicycle-mechanics and waste-and-hazardous-materials. Padding measured from the path geometry with stroke and arrowhead wings included. No web use.

## Verdict: PASS WITH FIXES

The redraw is a clear improvement. The old icon (a green drop in an ink house) looked like Plumbing, Water and Wastewater Treatment and Conservation and Natural Resources, which all use a green drop. It also looked like the five at-home house icons (energy-auditing, pet-sitting, family-life, home-repairs). Three chasing arrows around a green leaf says "reduce, reuse, recycle" at once, and no other icon in the set uses it. One fix was needed, and the reviewer applied it.

## Fix applied by the reviewer

1. **Sat low and small, and ran into the bottom padding.** The drawing spanned `y` 11.4 to 46.1 with stroke. The bottom arrow's wings reached `y = 44.94`, so the padding was left 6.4, top 11.4, right 5.6, bottom 1.9. The triangle filled only about 35 units of the canvas, so at 24 px the arrows were thin and the leaf crowded the left and bottom arrows. The reviewer redrew the same idea on a larger triangle that sits centred on the canvas. Each arrow runs 10% to 80% along its side, so the three still chase clockwise with clear gaps at the corners. Each arrowhead is 5 units long, with wings at 32°. The leaf is the same shape, a little larger (12 units across), and sits at the triangle's centre with a 1.95-unit clear gap to every arrow (edge to edge). Padding is now left 4.9, top 4.0, right 4.9, bottom 4.0. The picture is unchanged.

`brand/sheets/batch-23.png` was re-rendered after the fix (same 12 icons).

## Icon

**Style.** `viewBox="0 0 48 48"`, stroke `#14181F` at 2.25, round caps and joins, `fill="none"`. Only `#14181F` and `#0B7A53` are used. No fills, no text, no opacity. One green idea, the leaf (what is being looked after). `<title>` is "Sustainability Practices", matching the catalog.

| Icon | Smallest padding (after fix) | Reads as | Closest icons in the set | Better than old? | Result |
|---|---|---|---|---|---|
| sustainability-practices | 4.0 | Three arrows chasing round a triangle with a green leaf inside: recycling, sustainable habits | Sustainability and ESG (ink building plus the same green leaf). Waste and Hazardous Materials (bin with a green circular arrow). Environmental Science (globe with a leaf). Each is distinct: this is the only icon with three ink arrows and no building, bin or globe | Yes. The old one read as plumbing or a home icon at 24 px | **Fix 1.** Pass |

**At 24 px.** The triangle of arrows and the green leaf both hold. The arrowheads shrink to small chevrons, but the loop still reads as a cycle. That makes two ideas (the cycle and the leaf), within the rule. The arrows do not read as `ui/next` or `ui/arrow-up`: those are single upright arrows, and UI icons never sit in a ladder's slot.

**Off-limits.** The three chasing arrows are the public-domain recycling symbol (Gary Anderson, 1970). Here it is drawn as three plain straight arrows on an open triangle: no Möbius twist, no resin code number, no wordmark or enclosing shape. It is not any company's logo, and it does not copy the Green Dot or any certification mark. No weapon, character, religious symbol or flag. No Patrol Family words, colours or marks.

## Log entry

The new top entry in `ops/LOG.md` is accurate. It reports 1 icon redrawn and describes the old icon's problem and the new drawing correctly (both still true after the fix). All "viewed and left" icons exist (health-informatics, logo-and-poster-design, casa-advocacy, linguistics, pet-sitting, family-life, home-repairs, energy-auditing). 728 / 728 covered matches `brand/ICON-MAP.csv`. The weekly-cadence question is still open in `ops/FOR-JORDAN.md`. No Patrol Family words. Before committing, the drafter should replace the placeholder `REVIEW_RESULT` with the result, in the same form as earlier entries: "PASS WITH FIXES (docs/reviews/brand-icons-batch-23.md: drawing enlarged and recentred; padding was 1.9 at the bottom and 11.4 at the top)".

## Watch items (not blocking)

- **Icon count.** The entry carries "621 ladder icons + 17 family icons" from earlier entries. `brand/ICON-MAP.csv` points to 622 distinct icons, all of which exist: 619 plain ladder files plus family-caregiving, family-history and family-life, which are ladder icons with a `family-` prefix. This was not introduced here, since a redraw changes no counts, but the next Brand run should recount and correct it.
- **Leaf shared with Sustainability and ESG.** Both use the same green leaf with a vein. Today the arrows and the building keep them apart. If either is redrawn, keep that difference or change one leaf.
- **The fix is this reviewer's geometry.** It enlarges and recentres the drafter's drawing without changing it. A re-check can confirm it, but that would not be an independent review of it.
