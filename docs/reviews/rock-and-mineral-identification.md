# Review: Rock and Mineral Identification 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Working tree in `/home/user/ladders`, uncommitted.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (178 ladders, all checks passed), `node site/build.mjs` (178 ladders built). `npm run calibration` reports nothing for this ladder (no credentials mapped).
2. **Format.** 4 named rungs (First Rocks; Scratch, Streak and Shine; Rock Types and the Rock Cycle; Keys and a Catalogued Collection), 4 to 6 can-dos per rung, head, hands and heart on every rung. IDs use the rung order (`rock-and-mineral-identification-4-heart-1`). Every can-do starts with "Can", is observable and has a mentor check. No ages, points, percentages, "kid(s)" (the only hits are the proper name Crash Course Kids and the NPS `/kids/` URL, both already live on the field ladder), Patrol Family idiom, hype or company or app promotion. Required headings present; ways to learn have 3+ kinds on every rung. Credit is "First Rungs".
3. **Rung logic.** Sorting pebbles and a labelled set → mineral versus rock and the simple property tests in a table, with the app's answer treated as a guess → the three rock types, the rock cycle and field-visit safety → keyed minerals and local rocks, a catalogued collection and collecting rules. Each is a real step up.
4. **Sources (6 fetches).** WSU Extension 4-H Geology: live and on topic (rocks, minerals, fossils, rock cycle, mineral properties, recording a collection, four levels). CFMS "Join the FRA": live; confirms Future Rockhounds of America is the AFMS youth program, joined through an affiliated club, with badge areas including rocks and minerals and field trips. Scouting America Geology merit badge: live; rock classes, mineral properties and identifying specimens are among its topics; cited only. National 4-H Council STEM page: live but names no geology project (the rung 2 title claimed one; fixed). NPS Junior Rangers: live. Utah Geological Survey: live, summary only (color, streak, hardness, cleavage, specific gravity, crystal form); luster and magnetism are carried by the MSA key the drafter opened. Unverified in this review: MSA key (opened by the drafter), Mindat, Physical Geology 2e, NPS permits, BLM "Can I Keep This?", NPS Geology, Smithsonian NMNH, Crash Course Kids (all live on the Earth Science and Geology ladder).
5. **Originality.** Rungs 1 to 3 are First Rungs' own wording. Rung 4's six can-dos reuse Earth Science and Geology rung 20's own CC BY text, as Plant Identification does with Botany 20. No merit badge text; no merit badge title used as a ladder or rung name; the badge is not mapped as a credential.
6. **Automation check.** Sound: an app's suggestion is a guess to check against the learner's tests (rung 2), and rung 4 records the tests that settled each identification rather than an app's guess.

## Points checked hardest
- **Top rung fully meets Earth Science and Geology 20: yes.** All six rung 20 can-dos appear on rung 4 word for word (head-1 rock cycle, head-2 mineral versus rock and the properties, hands-1 ten minerals with a key, hands-2 local rocks by type and origin, hands-3 ten numbered specimens with a matching catalog, heart-1 collecting rules and field safety); hands-1 adds only the written tests. The three rung 20 safety entries are carried on the same can-dos, with "below rung 35" restated for this skill. Rung 25 (relative dating, plate motion evidence, a cross-section, the earthquake map) is not taught, so 20 is the right target and `next` points to Earth Science and Geology 25.
- **Safety: consistent with the field ladder; no new Safety Gate (agreed).** Vinegar only at home; dilute hydrochloric acid only by a teacher in a school lab and never at home while a minor; rock hammer or chisel only with a qualified adult beside the learner and glasses on everyone nearby; cliffs and quarry faces from a distance; mines never entered; road cuts only where a vehicle can pull fully off; no collecting in national parks; vertebrate fossils and artifacts left and reported. The MSA kit's acid and flame tests are rightly left out. The field ladder's rung 35 gate is not reached. No hazardous instructions; mineral examples (pyrite scratching glass, a coin-soft grey cube) are mineralogically sound.
- **Icon: passes.** Three crystals (green) on a rock base (ink). Rendered at 64 and 24 px beside Earth Science and Geology (volcano with sunrise lines), Chemistry, Emergency Management, Construction Management, Hiking, Skiing and the Sciences and math family flask: nothing confusable; one green idea; style rules met; reads at 24 px as a crystal cluster. Own icon (rather than sharing the field's) is justified: a child draws a crystal for this skill.

## Findings, ranked
1. **Rung 2 program link overclaimed (fixed).** "4-H STEM programs, including geology ... projects" pointed to a National 4-H page that names no geology project. Replaced on rung 2 with the WSU Extension 4-H Geology page, opened and on topic. (The same link and title are live on Earth Science and Geology 20; outside this ladder's files, so left for the Coordinator.)
2. **Cited-unopened links (fixed).** WSU 4-H Geology, the FRA page and the merit badge page were opened; all three resolve. Dossier and `ladder.yaml` source note updated.
3. **`brand/ICON-MAP.csv` has no `rock-and-mineral-identification` row (open, for the Coordinator).** Outside this ladder's files.
4. **Rung 4 has six can-dos and repeats much of rung 3 (minor, not changed).** Intended, so the top rung alone meets the field rung, as in Plant Identification.

## Fixes made
- `rungs/scratch-streak-and-shine.md`: program link swapped from National 4-H STEM to WSU Extension 4-H Geology.
- `ladder.yaml`: merit badge source note now says the review opened it.
- `docs/dossiers/rock-and-mineral-identification.md`: records the pages the review opened and the link swap.

## Ready to merge
Yes, as a Draft. No Safety Gate to send to Jordan. Findings 1 (field ladder's 4-H title) and 3 go to the Coordinator.
