# Review: Gymnastics 0.1.0 (reference field ladder)

Written by the Independent Review (did not write the draft) on branch `parallel-02/gymnastics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (all pass, 225 ladders) and `node site/build.mjs` (225 ladders) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/gymnastics/`, `docs/dossiers/gymnastics.md`, `icons/gymnastics.svg` and this review.
2. **Reference-ladder rules.** `kind: reference`, `size: field`, version 0.1.0, `external_standard` a list of five columns (women's Development Program as the spine, Xcel, men's Development Program, elite pathway, NFHS high school proposal), `credential_crosswalk`, no can-dos. Rungs 0 to 100 with finer rungs 5, 15 and 25, each justified (rung 5 a first recreational class; Levels 2 and 4 a rung each). Same light page as the live Skating reference ladder (Summary, Evidence, Safety; credentials and ways to learn in front matter), option B of the pending reference-page ruling; the dossier says the pages can be dropped if the ruling goes to A.
3. **Voice.** "The learner" throughout; no "kid(s)", exclamation marks, emoji, Patrol Family words or dates (the only years sit inside USA Gymnastics PDF URLs, as on Piano and Skating). No named adviser.
4. **Icon.** `icons/gymnastics.svg`: 48 viewBox, ink `#14181F`, 2.25 round stroke, no fill, `<title>Gymnastics</title>`. A split handstand in ink on a green beam: one green idea, reads as gymnastics, distinct from Dance and Skating.
5. **Links.** All https, `sponsor: false`, three kinds per rung.

## Points checked hardest
- **Xcel order (flagged unverified by the drafter).** The Xcel page names the six divisions without an order, and the Development Program update names them only in its judging-panel lines. USA Gymnastics' Xcel program rules list Bronze, Silver, Gold, Platinum and Diamond with rising minimum ages and with Gold and Platinum scores as the entry to Platinum and Diamond; its Sapphire announcement calls Sapphire a division "for athletes who want to advance beyond Diamond". The order used is now confirmed; both sources added. Placements beside Development levels stay First Rungs' proposals, as USA Gymnastics states no equivalence.
- **Development Program grouping.** The update PDF confirms Level 1 to 5 as the compulsory program and Level 6 to 10 as the optional program.
- **Men's program.** Confirmed as the yaml says: Levels 1 and 2 under the essential-elements curriculum, 4 to 6 basic compulsory routines in two divisions, 7 the bridge to optionals, 8 to 10 optional; Junior National Team for Levels 8 and 9, Junior Elite Team for Level 10. Level 3 appears only in passing; leaving it unmapped is right.
- **Elite pathway.** Elite 101 confirms TOPs and Hopes as early talent identification programs, the elite compulsory and optional qualifiers, junior and senior elite, national teams as the goal, and the Development Program and elite as two distinct tracks. It does not mention Level 10 or college.
- **Level 10 to college note (flagged unverified).** Not found on any USA Gymnastics page opened; reworded to "many college gymnasts come from Level 10 (First Rungs' reading, unverified)". Harmless as a placement aid, but must be sourced before promotion.
- **Coach credentials.** The team coach kit lists background check, U100, U101 and U110 under membership requirements and W200 to W400 as coursework with no required label; the crosswalk says exactly that.
- **Calibration.** 100 = Senior Elite and senior national teams, which meets wave-two note 4 (a highly capable 24-year-old national-team athlete). Level 3 at 20 and Level 5 at 30 match Skating's end of Learn to Skate (Basic 6 at 20, first test at 30). Low rungs are concrete and welcoming (rolls, balances, landing on two feet, waiting a turn) and accept a coach's report as evidence. Xcel Gold at 30, Platinum 40, Diamond 50, Sapphire 60 sit where clubs commonly compare them. Note 5 (governing-body pathways named, not copied) is met: only level and course names are used, attributed to USA Gymnastics.
- **Originality.** Summaries and notes are in our own words; no routine, skill list, judging or course text is used.

## Findings, ranked
1. **Safety lines that belong at rung 0 sat at 25 and 50 (fixed).** Recreational classes use trampolines and tumble tracks and see falls from the first class, so "one gymnast at a time on a trampoline or tumble track", "tell the coach about lasting pain", "never learned from a video alone" and return after a blow to the head only with a health professional's clearance now sit on every rung from 0. A parent's check that the coach meets USA Gymnastics' requirements before a first class is added at 0 (the draft had a parent ask only from 50). Rung 25 keeps the release, salto and twist gate; rung 50 keeps training load, return after injury and coach safeguarding training.
2. **Xcel order unverified (fixed).** Confirmed on two USA Gymnastics sources; yaml note, mapping note, dossier and changelog updated.
3. **Level 10 to college (labelled).** Kept as First Rungs' reading, marked unverified.
4. **Officiating not placed (open).** Wave-two note 4 asks where officiating grades sit. The Xcel page names a J110 judges' course, but no rating structure was opened; added to the dossier's open questions.
5. **Not reopened by the review:** men's elite track, NFHS story and the T&T overview (opened by the drafter only; unverified by the review).

## Fixes made
- `ladders/gymnastics/rungs/*.md`: Safety sections rebuilt (rung 0 base with the moved lines; 25 and 50 additions as above).
- `ladders/gymnastics/ladder.yaml`: Xcel note states the confirmed order; Sapphire and Level 10 notes reworded; two sources added (Xcel program rules, Sapphire announcement).
- `docs/dossiers/gymnastics.md`: Xcel paragraph, Safety paragraph, open questions, and a "Checked by the Independent Review" section.
- `ladders/gymnastics/CHANGELOG.md`: a line for the review fixes.

## Follow-ups (shared files)
- Safety Gate for ops/FOR-JORDAN.md (text in the hand-off), pattern Dance acrobatics plus Skiing/Snowboarding jumps.
- ICON-MAP row for `gymnastics`; institutions.csv row for USA Gymnastics if absent; `feeds` back-links once Tumbling, Trampoline and Parkour merge.
- Before promotion: source the Level 10 to college note, men's Level 3, judge ratings, and T&T, rhythmic and acrobatic columns.

## Ready to merge
Yes, as a Draft. The reference rung page ruling (option B) and the Safety Gate are pending and do not block.
