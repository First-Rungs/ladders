# Review: unpaid callings rulings applied (8a, 8b, 8c)

Reviewed 6 Dec 2026 by an Independent Review run (did not write the change). Pull request #525, branch `catalog/unpaid-callings`. The earlier review of the proposal itself is `docs/reviews/unpaid-callings.md`.

**Verdict: PASS WITH FIXES**

## Against Jordan's rulings of 6 Dec 2026
- **8a, build all 50.** `catalog/coverage/unpaid-callings.csv` has 50 rows ranked 1 to 50. `ops/QUEUE.md` lists U1 to U50; each item's id matches the CSV row of the same rank (checked by script, no mismatch).
- **8b, adult callings.** In `ops/PACKET.md` beside the licensed-fields rule and in `catalog/coverage/UNPAID-CALLINGS.md` (Rulings, item 2): 100 is a master practitioner who trains others, at any age; no rung tied to an age.
- **8c, Family & home.** `family-life` moves to Family & home in `catalog/catalog.csv`; its skills stay put (catalog/NOTES.md, sixth pass). The questionnaire's `FAMILIES` list adds "Family & home" in alphabetical order; "seventeen" in the code comment, docs/QUESTIONNAIRE.md and brand/ICONS.md. The catalog now holds exactly the same seventeen category names as `FAMILIES`. The twelve family and home rows of the callings list carry the category.
- **Icon** `icons/family-family-and-home.svg`, checked against brand/ICONS.md: 48 by 48 view box, ink line at 2.25 with round caps and joins, no fill or text, one green idea (the parent and child), three shapes, padding about 5. It shares the house outline with the Family Life icon but holds people rather than a pot, so the category reads broader than the one ladder, as ICONS.md asks. The build inlines it on the homepage tile and /ladders/#family-and-home.

## Fixes made
- Merged current main. Resolved two conflicts by hand: `ops/PACKET.md` keeps main's doctoral-fields exception and light-rung-page rule, with the 8b line added after them; `docs/QUESTIONNAIRE.md` keeps main's new matching method (q2) and says "seventeen".

## Checks
`node tools/check.mjs` passes; questionnaire tests 23 of 23; `node site/build.mjs` builds 533 ladders.

## Notes for later runs (no action now)
- docs/VIDEOS.md's script still says "the sixteen category tiles". The videos are approved, so it is left alone. Change it if the video is recut.
- U50 `civil-air-patrol-service`: check 9 flags "patrol". The drafter needs to add Civil Air Patrol (the organization's name) to `VOICE_ALLOW`.
