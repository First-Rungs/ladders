# Independent Review: snow field alignment (PR #83)

Snowboarding field 1.0.0 to 2.0.0, Alpine Skiing field 1.0.0 to 1.0.1. Reviewed 4 Dec 2026 on branch `ladder/snow-field-alignment`.

**Verdict: PASS WITH FIXES**

## What was checked
- **Rescale map: complete and correct.** By script against `origin/main`: 61 old Snowboarding field IDs, 61 map rows, every old ID appears exactly once, no unknown old IDs, every `new_id` other than `retired` exists on the branch, and every one of the 57 new IDs is the target of at least one row (no orphan can-dos). Every row whose wording starts with `unchanged` has identical can-do text old and new. Merges follow docs/FEED.md (two old IDs onto one new ID: old 60-head-1 and 60-head-2 onto 50-head-3; old 50-head-2 and 50-hands-3 onto 50-hands-3). `retired` is used only for the two old rung 50 can-dos whose credit no longer meets the rung, each with a reason. `node tools/check.mjs` with `BASE_REF=origin/main` passes after merging main (the ID-permanence check accepts the major bump). `site/dist/feed/v1/ladders/snowboarding-field.json` carries version 2.0.0 and a 61-row `rescale_map`; Skiing field's feed has `rescale_map: null` and 1.0.1, correct for a notes-only patch.
- **Same rungs on both ladders.** Crosswalks read from both `ladder.yaml` files: PSIA-AASI Level 1 / Level I at 50; AIARE 1 and Avalanche Rescue at 60; Level 2 / Level II and CS 1 at 70; CS 2 at 80; AIARE 2 at 90 (option); Level 3 / Level III at 100, with Level 3 preparation at 90. Matches docs/reviews/snow-field-alignment.md.
- **Gate at 60 on both.** Snowboarding rung 65 removed, `rungs:` list updated, rung 70 prerequisite now 60, every rung-65 pointer (rungs 40, 80, scope) now says 60. The two gates now agree in substance (training before the first trip, practised gear, never alone, forecast, plan left at home, qualified adult with Level 1 avalanche training while a minor, parent approval, rescue practice on buried transceivers only).
- **Ratified skill ladders unchanged.** `git diff origin/main` shows nothing under `ladders/skiing/` or `ladders/snowboarding/`; both still `counts_toward` their field ladder's rung 40, and rung 40 on both field ladders is unchanged.
- **FOR-JORDAN.** The two backcountry entries are now one, framed as one ruling for both snow ladders, tied explicitly to the Wilderness Skills rung 60 gate, keeping both earlier Independent Review views and the Wilderness First Aid add-on. All other entries kept, including those added on main since the branch was cut.
- **CHANGELOGs, dossier note, alignment reasoning.** Correct and consistent with the files. The reasoning (one PSIA-AASI structure; Level 1 above Whole Mountain; the gate on 60 because a finer rung 65 excluded nobody; Snowboarding moves because Skiing's placements were stronger) is sound.
- Format: head/hands/heart present, every can-do starts "Can", no ages, percentages or points, "kids" throughout, at most six can-dos per rung, no borrowed brand words, no kid data. `npm ci`, `npm test` (42 pass), checks and `node site/build.mjs` pass. Calibration shows no snow-ladder AIARE or PSIA-AASI drift; Wilderness First Aid drift (Snowboarding 80 vs Wilderness Skills 60) is the open item named in the FOR-JORDAN entry.

## Sources (curl)
- avtraining.org AIARE 1, Avalanche Rescue, AIARE 2 pages: open (200).
- PSIA-AASI LMS course pages (Level I e-learning, Delivering the Beginner Experience): open (200).
- thesnowpros.org snowboard and children's specialist pages: 403 to automated reads (unverified here, as already marked in the 1.0.0 review); no can-do rests only on them.

## Fixes made (Review commit)
- AIARE 2 crosswalk notes on both ladders said AIARE asks for "at least a year of backcountry travel first". AIARE's page requires AIARE 1 (or equivalent Level 1) and an approved Avalanche Rescue course, and only highly recommends a winter of practical experience. Reworded on both; CHANGELOG lines added (Skiing stays 1.0.1, Snowboarding 2.0.0; notes only).
- Merged origin/main (Early Childhood and Childcare, queue update); LOG conflict resolved keeping both sides.

## Not blocking (for a later minor version)
- Snowboarding places CS 2 at 80 (as Skiing does), but its can-do for teaching kids through the advanced zone stays at 90 (`snowboarding-field-90-hands-2`); Skiing ties CS2 to an 80 can-do. Consider a rung 80 can-do or note next time the ladder is revised.
- Snowboarding rung 90 says "preparing for Level III" while Skiing rung 90 asks for passing the Level 3 ski and technical assessments; the alignment table's "parts at 90" holds for Skiing in can-dos, for Snowboarding only in its summary.
- Rescale wording uses `merged:` and `retired:` prefixes; docs/FEED.md says wording "usually" starts with `unchanged` or `reworded`, so this is allowed and clear.
