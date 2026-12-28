# Independent Review: icons batch 20

Reviewed Tue 22 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-20` at `16bfa5a8` with uncommitted changes, compared with `main`: 5 redrawn icons (`solar-installation`, `medical-assisting`, `midwifery`, `wood-products-manufacturing`, `electric-motors`) and an untracked `brand/sheets/batch-20.png`. No new ladders, so `brand/ICON-MAP.csv` is unchanged and still points each ladder to its own icon. Checked against `brand/ICONS.md` and each ladder's row in `catalog/catalog.csv`. Rendered and viewed at 64 px and 24 px, at 24 px enlarged beside lookalikes, beside the old drawings from `main`, and against every icon in `icons/` (641). Padding measured from a rendered image with stroke included. `node tools/check.mjs` passes. No web use.

## Verdict: PASS WITH FIXES

All five redraws are better than the icons they replace. Two had padding problems, which the reviewer fixed in place; the other three pass as drawn.

## Fixes applied by the reviewer

1. **electric-motors: shape ran off the right edge and sat low.** The green rotation arc reached x = 45 (padding 1.8 on the right, 4.8 on the left) and the drawing sat 4 units below centre (top 12.8, bottom 8.8). Housing narrowed from 24 to 23 units, everything moved 0.5 to 1 unit left and 2 units up, and the arc radius cut from 8 to 7.5. Now:
   `<rect x="5.5" y="12" width="23" height="18" rx="3"/><path d="M11 12v18M17 12v18M23 12v18" opacity=".45"/><path d="M8.5 30l-2 6h21l-2-6"/><path d="M28.5 21h6.5"/><g stroke="#0B7A53"><path d="M35 13.5a7.5 7.5 0 0 1 0 15"/><path d="M35 28.5l3.5-2.5M35 28.5l3.5 2.5"/></g>`
   Padding is now 4.3 left and right and 10.8 top and bottom. The picture is unchanged.
2. **solar-installation: roof eaves at 2.8 padding.** Roof shortened by one unit at each end on the same slope: `M4 30L24 13l20 17` became `M5 29.15L24 13l19 16.15`. The top sun ray moved down half a unit (`M11 4.5v1` became `M11 5v1`). Smallest padding is now 3.8 (top, left, right), up from 2.8.

`brand/sheets/batch-20.png` was re-rendered after the fixes.

## Icons

**Style (all 5).** Correct viewBox, stroke width, caps and joins; only `#14181F` and `#0B7A53`; no fills or text. One green idea each: the panel, the gauge needle, the baby, the boards, the rotation. Secondary elements use `.45` and `.55` opacity only. Every `<title>` matches the catalog name. Nothing off-limits, and no Patrol Family words, colours or marks.

| Icon | Smallest padding (after fixes) | Reads as | Closest icons in the set | Better than old? | Result |
|---|---|---|---|---|---|
| solar-installation | 3.8 | A house with a green panel on the roof under the sun | Solar Power Projects (green sun over a flat panel, no house), Habitat Building (house with a board on the roof), Energy Auditing, Home Repairs. Distinct: the only house with a panel and a sun | Yes. The old one had a door and a small panel, and looked like Habitat Building at 24 px | **Fix 2.** Pass |
| medical-assisting | 3.8 | A blood-pressure cuff with gauge and bulb: taking vitals | Nursing (stethoscope), Health Administration (clipboard and cross), First Aid, Pharmacy, Nuclear Science Basics (box with a gauge). Distinct: the only cuff | Yes, clearly. The old clipboard with a green cross was almost the same picture as Health Administration | Pass |
| midwifery | 3.8 | Two hands holding a swaddled newborn | Becoming a Mother and Parenting (adult holding a green baby), Babysitting, Physiology and Pharmacology (diagonal capsule). Distinct: hands only, no adult figure, and the baby fills the frame | Yes, a little. The baby is bigger and its hood and face show; the old horizontal bundle read as a sausage at 24 px | Pass |
| wood-products-manufacturing | 3.8 | A log above two green sawn boards: log to lumber | Logging and Forestry Operations (three log ends), Forestry (stump), Cabinetmaking, Polymer Clay (cylinder with a round end), Video Editing (two stacked bars), Personal and Household Services (hanger over a stack). Distinct: the stacked green boards under the log | Yes. The old one was a crate in a circle, which read as a menu button | Pass |
| electric-motors | 4.3 | A finned motor on feet with its shaft turning (green arrow) | Boilermaking (tank on legs, green gauge), Energy Systems (battery), Small Engine Repair, Electrical Engineering. Distinct: cooling fins and the rotation arrow | Yes. The old one was a box with two bars and a shaft, close to Energy Systems' battery | **Fix 1.** Pass |

**Weakest at 24 px:** midwifery. The green bundle with a ring at one end can read as a capsule or a cocoon in a bowl until you know what it is. The hands and hood carry it, and it is still better than the old drawing. Medical Assisting is a close second: four small parts (cuff, tube, gauge, bulb) are more than the "two or three shapes" rule asks, though the gauge holds the read.

## Watch items (not blocking)

- **Midwifery vs Physiology and Pharmacology.** Both have a green rounded capsule on a diagonal. They lean opposite ways, and midwifery's sits in an ink bowl, so they are not confusable side by side; watch if either is redrawn.
- **Wood Products vs Polymer Clay.** Both have a short horizontal cylinder with a ringed round end at top left. The green stack below separates them. Do not give a future icon a log or roller on its side without checking both.
- **Medical Assisting shows one clinical task.** Medical assistants also do front-office work and draw blood (the catalog notes phlebotomy). Vitals is the task a child would draw; acceptable.
- **Solar Installation and Solar Power Projects both use a sun and a panel.** They differ in the house and in which part is green. A third solar icon would need a different idea.
- **The fixes are this reviewer's geometry.** They move and trim lines but do not change any drawing; a re-check can confirm them, but it would not be an independent review of them.
