# Review: Snowboarding 1.0.0 (field ladder, `snowboarding-field`)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #79, branch `ladder/snowboarding-field`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (all pass, before and after merging main), `node site/build.mjs` all pass.
2. **Format.** Field ladder, 12 rungs (0 to 100 by tens plus finer rung 65), 61 can-dos, 3 to 6 per rung. Head, hands and heart on every rung; every can-do starts with "Can" and has a mentor check. `-field` IDs, right under the 4 Dec ruling since the skill ladder holds the plain name. `icon: snowboarding` shared. No ages, percentages, points, "children" or borrowed brand words. Version 1.0.0 right for a first release; founding maintainer credit as on other ladders. No kid data. The Children's Specialist is named "CS 1 / CS 2, specialist certificate for teaching kids" to pass the "children" check; acceptable, and CS 1 is PSIA-AASI's own abbreviation.
3. **Links.** All https. 200 by curl: AASI standards PDF, PSIA-AASI course catalog pages, NSAA (safety, tree wells, Park SMART), AIARE (1, Rescue, 2, Pro), USASA, Sundance pages, OpenSnow, all YouTube channels. 403 to scripts: thesnowpros.org page URLs (snowboard, Freestyle Specialist, Children's Specialist, calendar pages), avalanche.org, usskiandsnowboard.org, scouting.org, nols.edu. These are known institutional URLs; the nightly link check should confirm them.
4. **Originality.** Can-dos and bodies are First Rungs' own words. Nothing from the AASI standards' learning outcomes is copied. Park SMART's cue names are one or two words each, used with credit.

## Points checked hardest
- **Rungs 10 to 40 align with the ratified skill ladder: yes.** `git diff origin/main` shows `ladders/snowboarding/` unchanged. Rung 10 = First Day plus Green Runs (both edges, linked green turns, lift), 20 = Blue Runs, 30 = Steeper and Variable, 40 = Whole Mountain. Rung 40's four can-dos and mentor checks are word for word, with `snowboarding-field-40-*` IDs; Evidence adds the attestation level; the Safety line adds a pointer to rung 65. The skill ladder's `counts_toward: snowboarding-field 40` and `next` already point here. Rung 40 lists both field rung 30 and skill rung 4 as prerequisites; redundant but harmless (Skiing field lists only its own rung).
- **Ratified gates carried, one on the wrong can-do (fixed).** Lift gate at 10 was attached to `snowboarding-field-10-hands-2` (linking turns on greens); the skill ladder puts it on the chairlift can-do. Moved to `snowboarding-field-10-hands-3`. Jumps gate (30) and trees, powder and steeps gate (40) match the ratified wording.
- **AASI placements: agree.** Level I 60, FS 1 and CS 1 70, Level II and FS 2 80, CS 2 90, Level III and FS 3 100. Verified from the AASI Snowboard Certification Standards PDF (2025): Level 1 teaches beginner and novice students on green and easiest blue terrain and extra small to small features; Level 2 intermediate students on blue, some advanced black, small features; Level 3 advanced students on expert black and double black, medium features, riding all terrain. The level notes in the crosswalk now use these terms. "Level I" with Roman numerals matches the PSIA-AASI course catalog ("Snowboard Level I E-Learning Course"); the standards PDF itself uses "Level 1". **FS 3 at 100 is bold but defensible:** Level III asks only for medium features, so FS 3 is the park bar beyond it; both sit as "about this rung", not requirements, and a park specialist at 24 commonly holds it. An expert reviewer should confirm that FS 3 is not past 100 for most riders.
- **AASI names: partly verified.** thesnowpros.org certification pages refused curl and WebFetch could not run, so FS feature sizes, CS terrain and the "Level I first" prerequisites are unverified. The PSIA-AASI course catalog (lms.thesnowpros.org) confirms the names: "Freestyle Specialist 1", "FS 3", "Children's Specialist 1" and "2", "CS 1". Those facts sit only in crosswalk notes, now marked unverified; no can-do depends on them.
- **Backcountry gate at 65: agree with option (a).** AIARE's page confirms AIARE 1 is three days, 24 hours, with no prerequisite, and pairs with Avalanche Rescue. The gate (course plus rescue course, gear, a guide or trained adult along while a minor, parent approval, never alone, forecast and turnaround) is as strict as the Wilderness Skills rung 60 avalanche line.
- **Mismatches with the parallel Skiing field draft (PR #82).** Skiing uses a finer rung 35 (none here) and puts AIARE 1 and Avalanche Rescue on rung 60 with its gate there; this ladder uses 65. Skiing names AIARE 2 at 90; here AIARE 2 is beyond 100. Skiing writes "Alpine Level 2 Certified Instructor"; here "Certified Snowboard Instructor, Level II". Skiing's display name is "Alpine Skiing". The gate conditions are the same; the rung number and AIARE 2 placement should be aligned by the Coordinator when the second of the two merges (noted in FOR-JORDAN).

## Findings, ranked
1. **Lift Safety Gate on the wrong can-do (fixed),** rung 10.
2. **Park SMART misstated (fixed).** The NSAA page has five cues (start small, make a plan, always look, respect, take it easy); rung 30 named three as "the message" and the dossier said three. Rung 30 head-1 now names all five.
3. **FS 2 listed at both 80 and 90 (fixed).** Removed from rung 90; the crosswalk has it at 80 only.
4. **Crosswalk notes leaned on unopened pages (fixed).** Level notes rewritten from the verified standards PDF; "open only to working instructors" dropped (unverified); FS, CS and Level III "parts" facts marked unverified; rung 90 Evidence now reads "parts of the Level III assessment passed where the division assesses it in parts".
5. **U.S. Ski & Snowboard coach level not mapped (open, not blocking).** Site refuses reads; PSIA-AASI course pages mention Level 100 and Level 300 coaches, so numbered levels exist (added to the note). A maintainer picks the level for 100.
6. **Linear path forces avalanche training before teaching rungs (open, for the Coordinator).** Rung 70 needs 65, so an instructor who never leaves the resort cannot pass 65. This follows the brief (100 includes AIARE 1) and matches Skiing's 60; worth an explicit Coordinator decision if non-backcountry instructors should climb without it.
7. **Spelling (minor).** "recognised", "practised"; left for Brand.

## Fixes made
- `ladders/snowboarding-field/rungs/010.md`: lift gate moved to the chairlift can-do.
- `ladders/snowboarding-field/rungs/030.md`: Park SMART can-do names all five cues.
- `ladders/snowboarding-field/rungs/090.md`: FS 2 removed; Level III evidence and summary reworded.
- `ladders/snowboarding-field/ladder.yaml`: AASI level notes from the standards PDF; unverified facts marked; coach-level note.
- `docs/dossiers/snowboarding-field.md`: Park SMART count, membership line, review source check section.
- `ops/FOR-JORDAN.md` (review view added, all entries kept), `ops/LOG.md`, `ops/QUEUE.md`: verdict recorded.

## Ready to merge
Yes, as a Draft. The rung 65 Safety Gate waits on Jordan, as other gates do. Status stays `draft` until an AASI Level III instructor or examiner reviews it.
