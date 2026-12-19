# Independent Review: icons batch 17

Reviewed Sat 19 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-17` at `852509b9`, compared with `origin/main`: 7 changed icons, `brand/sheets/batch-17.png` and 334 added rows in `brand/ICON-MAP.csv`. Checked against `brand/ICONS.md` and each ladder's `scope`. Rendered and viewed at 64 px and 24 px beside the old versions, beside likely lookalikes, at 24 px enlarged, and against all 635 icons in `icons/`. Padding measured from a rendered image with stroke included. `node tools/check.mjs` passes. No web use.

## Verdict: PASS (after fixes)

First verdict: PASS WITH FIXES. Five icons and the ICON-MAP rows passed, and two icons needed a redraw; both are now fixed (see Re-check). The sections from Required fixes to ICON-MAP describe the first round.

## Required fixes

Each suggestion was rendered at 64 px and 24 px beside its lookalikes and keeps at least 3.8 units of padding. The drawer may solve it another way.

1. **terrain-park: the rider has no legs, and the board is not under the feet.** One short line joins the shoulders to the middle of the green board, which hangs up and behind the rider. At 24 px it reads as someone diving at a box while holding a stick. The old icon had a clear crouch, so this is not yet better than what it replaces. Keep the single-kicker idea, shrink the kicker to make room, and draw a crouched rider with the board under the feet, past the lip:
   `<path d="M5 42.5h38M5 42.5c8 0 13-3 15-11v11"/><circle cx="33" cy="8.5" r="3.5"/><path d="M31 13.5l-6 6 6.5 2.5-2 5.5M31 13.5l8 4"/><path d="M19 24.5l21 6.5" stroke="#0B7A53"/>`
2. **becoming-a-father: it repeats Gerontology's picture.** Gerontology is already a tall stick adult on the left holding hands with a small stick child on the right; only a cane and the colours differ, and at 24 px the two read as the same scene. Babysitting (adult with a green child at lower right) is close too. The walking child also misses the ladder's centre, which is newborn care and "the first years of a child's life". Draw a father with a baby in a chest carrier:
   `<circle cx="24" cy="9.5" r="4.5"/><path d="M8 43V29c0-6 4-10 10-10h12c6 0 10 4 10 10v14"/><g stroke="#0B7A53"><circle cx="24" cy="25.5" r="3.5"/><path d="M15.5 31h17v4a7 7 0 0 1-7 7h-3a7 7 0 0 1-7-7z"/></g>`
   Compared with Fatherhood's neighbours (Becoming a Mother, Parenting, Babysitting, Gerontology, Midwifery, Special Needs Caregiving), it is distinct at both sizes.

Re-render `brand/sheets/batch-17.png` after the fixes.

## Icons

**Style (all 7).** Correct viewBox, stroke width, caps and joins; only `#14181F` and `#0B7A53`; no fills or text. One green idea each. Every `<title>` matches the ladder `name`. Nothing off-limits.

| Icon | Smallest padding | Result |
|---|---|---|
| grandparenting | 4.6 | Pass. A rocking chair with a green heart: clear at 24 px and unlike every other icon. The old adult and child matched Babysitting and Mentoring. |
| terrain-park | 3.4 | **Fix 1.** |
| social-media-safety | 4.9 | Pass. A shield in a speech bubble; one picture instead of the old three. Distinct from Cybersecurity, Law Enforcement and Know Your Rights. Watch item below. |
| photo-and-document-preservation | 5.9 | Pass. A photo held by green mounting corners; far cleaner than the old one. Distinct from Art History (hanging frame, green scene) and Photo Editing (crop marks). |
| becoming-a-father | 3.4 | **Fix 2.** Easier to read than the old one, which was not recognizable as two people. |
| psychology | 3.4 | Pass. Smaller, so padding is now about right. Distinct from Mental Math and Storytelling. |
| hair-braiding | 3.0 | Pass, with a watch item. Better centred, same drawing. |

The sheet shows the same seven drawings as the SVG files.

## ICON-MAP

Checked by script; all correct.

- 723 rows, no duplicates. Every ladder in `ladders/` (668) and every id in `catalog/catalog.csv` appears exactly once, with no extra rows.
- For every ladder, the icon equals its `icon:` or else its id, which is what `iconFor` in `site/build.mjs` shows. Every SVG exists.
- The 389 existing rows are unchanged and in the same order; the 334 new rows follow them.

## Re-check

Both redrawn icons were viewed at 64 px, 24 px and 24 px enlarged beside their lookalikes. **Both use the geometry this reviewer suggested, unchanged.** This pass confirms that the drawn result works and was applied correctly, but it is not an independent review of the design.

- **terrain-park:** Pass. A crouched rider over a green board, past the lip of a kicker. It now has legs and reads better than both earlier versions. Distinct from Water Skiing and Wakeboarding, Parkour, Cross-Country Skiing, Snowboarding and Skateboarding. Padding is at least 3.8. The rider is still small at 24 px; the board and kicker carry it.
- **becoming-a-father:** Pass. A father with a baby in a chest carrier, which fits the ladder's newborn focus. Distinct from Gerontology, Babysitting, Becoming a Mother, Parenting, Midwifery and Special Needs Caregiving. Padding is at least 3.8. At 24 px the carrier is a simple green pouch with the baby's head above it.

Titles are unchanged. `brand/sheets/batch-17.png` is byte-identical to a fresh render of the seven SVGs, the ICON-MAP script still finds no errors, and `node tools/check.mjs` passes. The fixes were uncommitted at the time of this check.

**Final verdict: PASS.** No required fixes remain.

## Watch items (not blocking)

- **hair-braiding** is still a dark, narrow knot at 24 px and keeps 3.0 to 3.4 units top and bottom. A later batch should simplify it to two or three larger crossings.
- **social-media-safety** joins a crowded shape: eleven language icons, Linguistics and CASA Advocacy are also one bubble with a green mark inside. The shield separates it; do not add another.
- **photo-and-document-preservation** no longer shows a document. The photo alone carries the idea.
- **The map is checked by hand.** Add the comparison with `icon:` to `tools/check.mjs` so new ladders cannot drift.
- **Outside this batch:** `catalog/catalog.csv` on `origin/main` lists `hospitality-management` and `search-and-rescue-basics` twice, and has no row for the ladder `special-needs-caregiving`.
