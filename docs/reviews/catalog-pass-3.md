# Independent Review: Catalog third pass (PR #70)

Reviewer: Independent Review thread (did not write this pass). Date: 4 Dec 2026.
Branch `catalog/queue-44-63`. Not a ladder: checked the family re-file, the `skiing-alpine` to `skiing-field` rename and queue items 45–64 against ops/PACKET.md, the 4 Dec rulings (eleven families; field-ladder IDs) and main.

## Verdict: PASS WITH FIXES

## 1. Re-file into the eleven families
- Row count 416 on main and on the branch. Ids identical except `skiing-alpine` → `skiing-field`; no duplicates; every `parent_field` id exists.
- Exactly 38 rows changed family (19 to Health & care, 19 to Food & farming), matching catalog/NOTES.md; nursing had already moved. Family counts in NOTES match the file (Health & care 20, Food & farming 19, total 416).
- Spot-checked 10 rows: medicine, dentistry, wilderness-medicine, emergency-medical-services, counseling-and-social-work, early-childhood-and-childcare and babysitting (Health & care); animal-science, farm-mechanics and horticulture-and-gardening (Food & farming). All sensible under the stated rules. Keeping fire, law enforcement, psychology, landscaping, forestry, pet care and animal training where they were is also sensible.
- Judgment calls, acceptable, no change: early-childhood-and-childcare and babysitting under Health & care ("caring for people") rather than Leadership & service beside teaching; nutrition under Health & care while its kitchen skills (smoothie-making, meal-planning) sit in Food & farming. Both cross-link by `parent_field`, so nothing is lost.

## 2. skiing-alpine → skiing-field
- `grep -r skiing-alpine` on the branch: only the renamed row's note, catalog/NOTES.md, ops/LOG.md history and an older review (docs/reviews/icons-batch-1.md, historical). Updated everywhere else: skiing, action-camera-filming and terrain-park parents; both snowsports rows in reference-standards.csv; the PACKET example; the stale ICON-MAP row removed (skiing-field was already mapped).
- ladders/skiing and ladders/snowboarding already `counts_toward` skiing-field 40 and snowboarding-field 40. The site does not read catalog.csv; build output (feed `skiing.json`) shows skiing-field.
- Other open branches still carry `skiing-alpine` only in their inherited copies of ops/PACKET.md and brand/ICON-MAP.csv from main; none edits those lines, so they will merge cleanly.

## 3. Queue items 45–64
- Main's queue ends at 44 (illustration); main has not moved since the branch was cut. Numbering 45–64 is continuous, 20 items, no duplicates.
- All 20 ids exist in catalog.csv with the kind and size stated (piano, french, american-sign-language are `reference`; gardening is the one skill). None is a live ladder and none appears earlier in the queue.
- Reasons are given in catalog/NOTES.md for each; queue lines carry the right Safety Gate pointers (EMS, medicine following the nursing pattern; welding hot work; cybersecurity ethics and legal limits). New ICON-MAP rows (early-childhood-and-childcare → babysitting, gardening → horticulture-and-gardening) share with a field or skill they connect to by `parent_field`, as ICONS.md allows.
- Cosmetic: branch name says 44–63, items are 45–64. No change.

## Format and separation
No ages, percentages or points added; "kids" used; no borrowed brand words; no kid data.

## Checks
`npm ci`, `npm test` (42 pass), `node tools/check.mjs` (41 ladders, all checks passed), `node site/build.mjs` (41 ladders, 400 rung pages) all pass.

## Changed by the reviewer
- catalog.csv: medicine's note still said "Health fields placed here pending family ruling" and crop-farming's said "Agriculture placed in Outdoors pending family ruling"; both now say they were re-filed under the 4 Dec ruling.

## Blocks merging
Nothing.
