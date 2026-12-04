# Independent Review: icons batch 2 (PR #17)

Reviewer: Independent Review thread (did not draw these icons or write this copy). Date: 4 Dec 2026.
Checked against `brand/ICONS.md`: 25 new icons (11 field-family icons, 14 ladder icons) rendered at 64 px, 24 px and 160 px, and alongside all 58 icons in the set. Also checked `brand/ICON-MAP.csv`, the `brand/ICONS.md` additions, `tools/icon-sheet.mjs` and `brand/VOICE.md`.

## Verdict: PASS WITH FIXES

All 25 match the style: 48 viewBox, ink #14181F, stroke 2.25 and nothing else, round caps and joins, no fills or text, only ink and Rung Green, one green idea each (the drone's four rotors, the car's two wheels and the flask's liquid and bubbles each count as one idea). Secondary opacity is .55 only. Measured on the actual path geometry, every icon stays inside about 4 units of padding. Every ladder title matches the catalog `name`, and every family title matches the catalog `family` spelling (Health & care and Food & farming follow the 4 Dec ruling). All read as their field at 24 px. Nothing is off-limits: no weapons, logos, characters, religious symbols or flags.

`brand/ICON-MAP.csv`: all 21 new rows point to icon files that exist, and every `ladder_id` is in the catalog. The eight shared rows are all skill ladders sharing with a field listed in their `parent_field` (drone-safety-test to drone-operations, teaching-a-skill and tutoring to teaching, automotive-maintenance to automotive-technology, sewing-basics to tailoring-and-sewing, bread-baking to baking-and-pastry, 3d-printing to 3d-fabrication). rc-aircraft-building has its own icon, as the new ICONS.md rule says.

`brand/VOICE.md`: plain and original, says "kids" throughout ("children" only in the Not column), does not name the founding maintainer, and has none of that organization's words, colors or marks. The fixed lines match the ruled wording exactly. Scale, kinds, sizes, statuses and the "Can" rule match README.md and ops/PACKET.md.

## Changed by the reviewer
- welding: removed a stray segment drawn inside the torch handle (`M0 -17v3`), closed the handle as one shape, and started the cable at the top of the handle instead of inside it. The drawing is otherwise unchanged.
- family-trades-and-making: moved the crossed wrench and hammer down 2.5 units so they sit in the middle of the tile (they ran 4.8 to 38.5 top to bottom).
- brand/VOICE.md: wrote out the ruled lockup word for word (it was named but not shown); allowed "master level" and an institution's own levels in the "level" row (the Not column banned a word the Say column and README use); corrected the Separation line, which said the founding maintainer is named once in the README and nowhere else. The README is mirrored on the site's About page and every ladder.yaml credits the maintainer under the ruled file format, so it now says "credited only as founding maintainer" in those places.
- brand/ICONS.md: says what a family icon's `<title>` holds (the family name, with `&amp;` escaped).
- tools/icon-sheet.mjs: finds the repo root with `fileURLToPath`, so paths with spaces work.
- brand/sheets/batch-2.png re-rendered after the fixes.

## Notes, no change needed
- **Close pairs, accepted:** family-leadership-and-service (two people, green heart) and leadership (two people, green flag) are the nearest pair in the set. The heart and flag tell them apart at 24 px, and a family icon always sits next to its name. family-food-and-farming (sprout on the ground) and family-history (tree with green nodes) are both upright stems with green on top; the leaf shapes and ground line separate them.
- family-technology uses the `< >` code brackets that software-development is built on. It reads as Technology because of the laptop, but it leans toward software. Worth a broader picture if the family set is revised.
- machining is a hex nut. It is a machined part and reads cleanly at 24 px, but it says "hardware" more than "CNC". A later batch could try a cutter over a block.
- baking-and-pastry's loaf on a line could read as a serving dome without its green score marks; with them it reads as bread.
- **Name clash to watch:** `icons/family-history.svg` is a ladder icon (Family History) but matches the `family-<slug>` pattern used for family icons. No family slug is "history", so nothing breaks today; any script that picks out family icons by prefix must use the eleven family slugs, not `family-*`.
- **For the Coordinator:** ops/PACKET.md says the founding maintainer is mentioned only once, but the ruled ladder.yaml format puts it in every ladder's `contributors_and_reviewers`, and the site's About page repeats the README line. That is outside this PR; the rule or the format needs one wording that agrees.
- catalog/catalog.csv still uses nine family names; Health & care and Food & farming are ruled and have icons but no catalog rows use them yet.
