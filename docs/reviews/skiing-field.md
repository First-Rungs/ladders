# Review: Alpine Skiing (skiing-field) 1.0.0 (field ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #82, branch `ladder/skiing-field`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (all pass), `node site/build.mjs` all pass, before and after fixes and after merging main.
2. **Format.** Field ladder, 12 rungs (0 to 100 by tens plus a finer rung 35), 56 can-dos, four to six per rung, head, hands and heart on every rung. IDs use `skiing-field-<rung>-<facet>-<n>`, as ruled (the skill ladder holds the plain name). Every can-do starts with "Can", is yes/no observable and has a mentor check. No percentages, points, "children"/"child" (only PSIA-AASI's own certificate name, "Children's Specialist") or borrowed brand words; no kid data. One age phrase the automatic check cannot catch ("in their mid-twenties", rung 100) was removed. Version 1.0.0 is right for a first release. `icon: skiing` points at the existing `icons/skiing.svg`.
3. **Rungs 10 to 40 against the ratified Skiing skill ladder: exact.** Compared field and facet and text for every can-do, by script: First Day to 10 (5 of 5), Green Runs to 20 (5 of 5), Blue Runs to 30 (5 of 5), Steeper and Variable to 35 (4 of 4), Whole Mountain to 40 (4 of 4). All identical word for word, in the same order, under field IDs. The two ratified Safety Gates sit on the same can-dos (`-20-hands-2` lift; `-40-hands-1` trees, powder and steeps), restated in fuller wording with the same substance. `git diff origin/main...HEAD -- ladders/skiing/` is empty: the skill ladder is unchanged, and its `counts_toward: skiing-field rung 40` matches.
4. **Links.** 200 by curl: all four PSIA-AASI Intermountain pages, AIARE Avalanche Rescue, AIARE 1, AIARE 2, American Avalanche Association, NSP Start Here, KBYG, Colorado Mountain College, both NSAA pages, OpenSnow, all three YouTube channels. Refused scripts (403): thesnowpros.org, usskiandsnowboard.org, scouting.org. Open Library timed out (reused from the ratified ladder; for the nightly link check).
5. **Originality.** Can-dos and pages are First Rungs' own words. Rung 70 hands-1 restates PSIA-AASI Intermountain's Level 2 terrain line in a short paraphrase; no assessment descriptors or standards text are copied.

## Sources checked (curl, 4 Dec)
- **PSIA-AASI level names: confirmed** on the Intermountain pages as "Alpine Level 1", "Alpine Level 2", "Alpine Level 3". Level 1: e-learning course, then a two-day exam; 25 recommended on-snow hours. Level 2: Level 1 plus an online Professional Knowledge Exam before on-snow assessments; teaches adults and kids through the Intermediate Zone; participants ski all green and blue terrain (including bumps and ungroomed snow) and groomed moderate blacks. Level 3: three assessments (Ski, Teach, Technical) after an online Professional Knowledge Exam; skis green, blue and black terrain (double black where available) in most conditions; teaches through the Advanced Zone; 500 recommended hours. The 90/100 split (ski and technical at 90, teach at 100) matches the three separate assessments.
- **Children's Specialist: confirmed.** CS1 needs current Level 1 or higher and a two-day on-snow assessment; CS2 needs current Level 2 or higher and CS1. Placement at 70 and 80 follows.
- **AIARE: confirmed.** AIARE 1 is a three-day, 24-hour introduction; Avalanche Rescue is a one-day course AIARE recommends retaking at least every other year; AIARE 2 asks for AIARE 1, Avalanche Rescue and at least a year of backcountry travel (a winter of practice highly recommended). The AIARE 2 crosswalk note now says this (fixed).
- **American Avalanche Association: confirmed** that A3 sets national standards for recreational courses, with Awareness, Level 1 and Avalanche Rescue as the start of the path.
- **National Ski Patrol: confirmed** that candidates train in first aid, Outdoor Emergency Care, toboggan handling and risk management, and register for OEC courses through NSP.
- **Unverified:** thesnowpros.org (level names checked on the regional pages instead); U.S. Ski & Snowboard coaching levels (that it runs coach education is confirmed only by Wikipedia; no can-do depends on it alone, since each offers PSIA-AASI as the other route, and the crosswalk already asks a maintainer to map levels); Snow Sports merit badge (crosswalk entry removed, see below). The dossier now marks each "unverified".

## Points checked hardest
- **PSIA Level 1 at 50: agree.** Level 1 is an entry teaching credential (two-day exam, 25 recommended hours); 50 puts it beside expert in-bounds skiing and first teaching, which fits a strong teen in a ski school.
- **AIARE 1 + Avalanche Rescue at 60, same rung as Wilderness Skills: agree, with one structural note.** The placement matches Wilderness Skills (Avalanche Level 1 and Rescue at 60, Level 2 at 90). But because 60 is a full rung on the main line, every learner must hold AIARE 1 and Rescue to climb to 70, so a resort-only instructor or patroller cannot pass 60 without avalanche training, and rung 80 hands-3 then asks everyone to plan and lead a backcountry day. That is a defensible definition of a master skier (mountain judgment is part of the craft, and ski areas prefer avalanche-trained staff), but an expert reviewer should confirm it. Snowboarding's draft avoids it with a finer rung 65 (see below).
- **OEC at 80: agree.** OEC is one of three options for rung 80's working path, not required, which is right; patrolling sits with advanced professionals. An NSP reviewer may place it at 70.
- **PSIA Level 3 split 90/100: agree** (see the three assessments above).
- **Rung 100 "one more way to serve": fixed.** As drafted, the options were OEC patroller, AIARE 1 trained backcountry partner, or coach. AIARE 1 is already required by the rung 60 gate and rung 80 already asks every learner to plan and lead a backcountry day, so every learner at 90 met the option automatically and the can-do added nothing. The backcountry option now asks for AIARE 2 ("an AIARE 2 trained backcountry partner who plans and leads tours with others"); credentials, ways to learn, evidence, crosswalk notes, dossier and changelog follow. This departs from the option list in the queue instruction; flagged for the Coordinator.
- **Rung 60 Safety Gate in ops/FOR-JORDAN.md: consistent.** Option (b) adds a party of at least three and a satellite messenger where phones have no signal, the same two additions Review proposed for Wilderness Skills rung 60. Review's note added to the entry: agree with (b); Wilderness Skills asks for Wilderness First Aid at its rung 60 and this gate only for the certified first aid and CPR rung, so Review suggests WFA before any tour without a qualified adult; and one ruling should cover the Snowboarding gate at 65. The gate itself is well framed (trained companions, rescue gear for everyone, forecast-based plan left at home, nobody alone, qualified adult and parent approval while a minor, rescue practice on buried transceivers only). Later rungs (80, 90, 100) point back to it.

## Mismatches with Snowboarding field (PR #79), for the Coordinator
| | Alpine Skiing (#82) | Snowboarding field (#79) |
|---|---|---|
| Finer rung | 35 (maps all five skill rungs) | 65 (holds the gate); no 35 |
| Backcountry gate | rung 60, on the main line | rung 65, finer rung |
| Level 1 instructor | 50 | 60 |
| CS1 | 70 (with Level 2) | 70 (with FS 1) |
| Level 2 instructor | 70 | 80 |
| CS2 | 80 | 90 |
| Level 3 | ski + technical 90, full 100 | modules may pass at 90, full 100 |
| Level naming | Alpine Level 1/2/3 | Level I/II/III |
| Avalanche at 100 | AIARE 2 as one option (after fix) | AIARE 1 held from 65 to 100 |
| First aid | certified first aid rung at 60; OEC option at 80 | Wilderness First Aid at 80 |
| Coaching credential | U.S. Ski & Snowboard, unmapped | club coach certification at 100 |

The draft dossier said Snowboarding should mirror this ladder's structure; it does not yet. Skiing's teaching credentials sit one rung lower than Snowboarding's at Level 1 and Level 2. One of the two should move so the parallel ladders calibrate alike; Review leans toward this ladder's placements (L1 50, L2 70) for credentials and toward Snowboarding's finer gate rung, which keeps the main line open to resort-only professionals. Not blocking for either draft.

## Findings, ranked
1. **Rung 100 backcountry option vacuous (fixed: AIARE 2).**
2. **Snow Sports merit badge crosswalk entry rested only on an unopened page (fixed: removed; dossier asks a maintainer to add it back once confirmed).**
3. **Age phrase "in their mid-twenties" on rung 100 and in the dossier (fixed).**
4. **Unverified sources not labelled "unverified" (fixed in dossier and ladder.yaml `used_for`).**
5. **AIARE 2 note understated its prerequisites (fixed).**
6. **AIARE 1 required for everyone above 60 (open, expert reviewer; see Snowboarding comparison).**
7. **Skiing terrain reads as stepping down at 70.** Rung 50 hands-1 asks for double-black steeps, bumps, trees and powder; rung 70 hands-1 names green, blue and groomed blacks (the Level 2 assessment terrain), asking for accuracy, not harder terrain. Readers may see a step down. Expert reviewer; not blocking.
8. **Minor overlap:** rung 0 head-1 (dressing for snow) and rung 10 heart-1 (ratified, "dress for the cold without reminders") cover close ground; acceptable, since one is knowing and the other habit.

## Fixes made
- `ladders/skiing-field/rungs/100.md`: hands-3 backcountry option to AIARE 2; credentials, ways to learn, evidence and credential note follow; age phrase removed.
- `ladders/skiing-field/ladder.yaml`: Snow Sports crosswalk entry removed; AIARE 1 and AIARE 2 notes corrected; unverified sources labelled.
- `docs/dossiers/skiing-field.md`, `ladders/skiing-field/CHANGELOG.md`: matching updates; unverified section.
- `ops/FOR-JORDAN.md`: Review's view added to the Alpine Skiing rung 60 gate; all entries kept.
- `ops/LOG.md`, `ops/QUEUE.md`: verdict recorded.

## Ready to merge
Yes, as a Draft, once `checks` pass. The rung 60 Safety Gate waits on Jordan, as other gates do, and does not block merging a draft. Status stays `draft` until a PSIA-AASI Level 3 instructor or examiner and an AIARE instructor review it.
