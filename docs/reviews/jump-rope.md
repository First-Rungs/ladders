# Review: Jump Rope 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/jump-rope`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (all checks passed, 250 ladders) and `node site/build.mjs` (250 ladders, 2018 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/jump-rope/`, `docs/dossiers/jump-rope.md`, `icons/jump-rope.svg` and this review.
2. **Format.** Four named rungs with 6, 5, 5 and 5 can-dos (21). Head, hands and heart on every rung. Every can-do starts with "Can", is yes/no observable and has a mentor check repeated in the body. IDs use the rung order (`jump-rope-3-hands-2`). Required headings present; every rung has three kinds of ways to learn (article, program, website). Version 1.0.0, status draft, credit to First Rungs. No ages, numeric targets, "kid(s)", Patrol Family idiom, hype words, exclamation marks or named advisers. The only years are inside the AAU packet's URL path, which cannot be changed (precedent: several live ladders cite URLs with years).
3. **Sources.** Opened with WebFetch:
   - Popular Science beginner's guide: stand on the rope, hands near the pockets, tight circles, balls of the feet, a toe-catch drill. Confirmed, with two corrections: its sizing is rope ends to the sternum or lower (one foot on the rope), not the armpits, and its turning cue is the elbows, not the wrists. The advice comes from the founder of the rope company whose rope was tested (fixed: sizing range and source notes).
   - IJRU Competition Manual, competitions: single rope speed sprint, speed endurance, triple unders, individual, pair and team freestyle, double unders relay, double dutch speed and freestyle, wheel pair freestyle; junior and senior divisions. Confirmed; labels only.
   - AAU Jump Rope getting started packet: registered club teams; single rope, pairs, double dutch and group routine events; rules follow USA Jump Rope as modified by the AAU; every non-athlete passes a background screening and completes mandatory coach training. Confirmed; supports the coach-screening safety line.
   - American Heart Association elementary schools page: a school well-being program with student fundraising for the AHA, equipment rewards and PE curriculum tools. It does not mention jump rope. Confirmed as the drafter described (fixed: the ways-to-learn title now says it is a fundraising program too).
   - CDC Physical Activity Guidelines: previously checked (cited on the live Fitness and Strength Training ladder).
4. **Originality.** Rung text is First Rungs' own. Field rung 10 wording (talk test, pain that means stop, free-time choice) is echoed from First Rungs' own CC BY field ladder so the mapping is exact. No source sentence copied or closely reworded; no IJRU, AAU or AHA text; no program name presented as First Rungs' own.

## Points checked hardest
- **counts_toward fitness-and-strength 10: agree; not understated.** Checked against `ladders/fitness-and-strength/rungs/010.md`, `015.md` and `020.md`, and against Yoga.
  - Rung 10, all six met after one fix: `-10-head-1` asks for an activity for each part of fitness, and `jump-rope-1-head-1` named only one other activity for "a part it builds least" (fixed: now an activity for each part it builds less). The others map as the dossier says: talk test (`2-head-1`), steady effort with pacing (`2-hands-1`), balance on each foot and slow stretches (`2-hands-2`), pain that means stop (`1-heart-1`), active by choice and invites someone (`4-heart-1`).
  - Rung 15 is not met (squat, hinge, push-up, plank, lunge, step-up; guidelines in own words).
  - Rung 20 is not met: no several-week log, no recorded self-check, no rest, sleep and meals plan, no restart-without-doubling-up or own-self comparison. Only `2-head-2` (device versus hand count) touches `-20-head-2`.
  - Yoga counts at 20 only because its rung 3 was written to field rung 20 word for word. Jump rope spends rungs 3 and 4 on tricks, long rope, double dutch, routines and teaching, which the field does not ask for. That is legitimate skill breadth (wave-two note 3) rather than a calibration gap; claiming 20 would overstate it. A minor version could add a log-and-self-check rung for parity; left as the dossier's open question.
- **American Heart Association wording.** The program's name contains a word the voice check flags, so it is described generically. "School heart-health and physical activity program (often run in PE class)" reads naturally; the rung 4 sentence "a school may hold ... program in PE" was stiff (fixed: "many elementary schools run the American Heart Association's heart-health and fundraising program in PE"). The titles now also say "fundraising", so families are not surprised. Listed with `sponsor: false`; no endorsement implied.
- **The USA Jump Rope domain.** Confirmed it is not linked in any ladder, catalog, site or tool file. The dossier still spelled the domain out in code (fixed: now described in words, no URL). USA Jump Rope stays as an unlinked label on rung 4, which the AAU packet supports (its rules follow USA Jump Rope).
- **No Safety Gate: agree.** Risks are overuse impact, slips, the rope striking others, and strangulation for very young children; each is covered (adult nearby when learning, shoes and surface, others out of reach, never around a neck, stored away from babies and toddlers, gradual build-up, pain referral to a doctor, adult present for long rope and double dutch, no wrapping the rope around a hand). Triple unders, flips, gymnastic entries, partner lifts and wheel routines are out of scope and left to a qualified coach; teaching a beginner is words and demonstration only with an adult present. One gap: bare-wire speed cables, common for double unders, can cut or welt (fixed: rung 3 safety). No water, heat, tool, height or adult-free step remains, so no approved gate pattern applies.
- **Low rungs welcoming.** Rung 1 needs one rope and a safe floor and stops at a short run of basic bounces. Each rung is a real step: steady paced skipping and fair counting, then tricks and long rope, then a routine and teaching.
- **Automation check.** Counting ropes and apps are judged against a hand count (`2-head-2`); counting fairly, turning and teaching stay human. Sound.
- **Sports pathway (wave-two note 5).** IJRU, AAU Jump Rope and USA Jump Rope are named with their event and division labels only; no text copied. Note 4's professional-100 point applies to field ladders, not here.

## Findings, ranked
1. **Field `-10-head-1` was only partly met**: the can-do named one other activity, the field asks for one per part (fixed).
2. **Sizing rule not supported by the cited source**: the source says sternum or lower; the draft said armpits (fixed: a chest-to-armpit range; source notes say what the source actually says, and that the wrist cue is common practice, not from it).
3. **Bare-wire speed ropes not mentioned** in double-under safety (fixed).
4. **The suspicious USA Jump Rope domain was spelled out in the dossier** (fixed: no URL).
5. **AHA program described without its fundraising side, and one stiff sentence** (fixed).

## Fixes made
- `ladders/jump-rope/rungs/first-jumps.md`: `1-head-1` text and mentor check (front matter and body); `1-hands-1` sizing range; body example.
- `ladders/jump-rope/rungs/tricks-and-long-rope.md`: `3-hands-2` safety adds rope type and faces out of the rope's path.
- `ladders/jump-rope/rungs/*.md`: AHA ways-to-learn title adds "fundraising"; rung 4 body sentence reworded.
- `ladders/jump-rope/ladder.yaml`: Popular Science source note.
- `docs/dossiers/jump-rope.md`: domain removed, head-1 mapping, sizing and turning source notes, rope-type safety line, open question.

## Ready to merge
Yes, as a Draft. No Safety Gate. Follow-ups for the consolidation pass: add `jump-rope` to `feeds` on `ladders/fitness-and-strength/ladder.yaml`; ICON-MAP row `jump-rope,jump-rope`; institutions rows for the International Jump Rope Union and AAU Jump Rope; Coordinator to confirm the current US national jump rope organization and its safe link before any link is added.
