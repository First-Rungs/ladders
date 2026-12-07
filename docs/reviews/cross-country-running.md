# Review: Cross Country Running 1.0.0 (skill ladder)

Written by the Independent Review for stream Parallel leftovers (did not write the draft), on branch `wave-left/cross-country-running`, 7 Dec 2026.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes after the fixes; the full `npm test` and site build run in CI `checks`, which must be green before merge.
2. **Scope of the change.** `ladders/cross-country-running/`, one LOG line and the ticked batch line. Catalog row and own icon were already on main.
3. **Format.** Four named rungs with 3, 4, 4 and 3 can-dos (14); head, hands and heart on every rung; every can-do starts with "Can" and is yes/no observable; IDs use the rung order; required headings present; three kinds of ways to learn on every rung. Version 1.0.0, draft, credit to First Rungs. No ages, numeric targets, "kid(s)", borrowed idiom or hype words.
4. **Sources and links.** All seven URLs return 200 on 7 Dec 2026 (NFHS cross country and its rules page, USATF youth programs and YouTube, Korey Stringer Institute heat acclimatization, NFHS Learning Center heat illness course, Runner's World training). Race and scoring rules are pointed to in the current rulebook and never restated. Heat illness signs are general and in First Rungs' words.
5. **Originality.** Rung text is First Rungs' own.

## Points checked hardest
- **Safety Gate on `cross-country-running-3-hands-2`: no new gate, once aligned.** The draft said it "applies two existing gates", but restated the approved Running and Athletics rung 25 gate (`running-and-athletics-25-hands-1`, approved by Jordan 6 Dec 2026, `ops/ratified/held-safety-gates-2026-12-06.csv`) loosely ("routes the coach and parent approve", "in a group") and counted the program's heat plan as a second gate, which it is not. Rewritten to apply the approved gate in its own terms (parent and mentor follow the learner on the real routes first; parent-approved routes, daylight, a partner where the parent asks, no headphones in traffic, cancelled in storms, heavy heat or poor air), with the coach named as the qualified adult on team runs and the heat plan as part of the coach's job. Nothing goes to Jordan.
- **Parent note on rung 1: right tier.** A parent picks a loop away from traffic and runs or rides along; nothing is done without an adult, so a note, not a gate.
- **counts_toward running-and-athletics 30: agree.** Field rung 30 names "a cross-country race" as one way to compete, with own warm-up and cool-down (met by `-3-hands-1`), a coach's season plan with easy days (`-2-heart-1`, `-3-hands-2`), heat and overuse signs (`-2-head-1`, `-2-heart-1`), and encouraging a teammate (`-3-heart-1`). The field's "rules of two events" can-do is met in spirit by cross country scoring and race rules (`-3-head-1`).
- **Follow-up (not done here):** the builder suggests adding `cross-country-running` to `feeds` on the Running and Athletics ladder; that is a change to a live ladder and is left for a later patch.

## Findings, ranked (all fixed on the branch)
1. Gate text did not match the approved rung 25 gate and called the heat plan a gate (fixed as above; scope and CHANGELOG lines aligned).
2. Mentor checks said "Ask them" and "Run the loop with them"; now name "the learner", per brand/VOICE.md.
3. Rung 4's example said the learner leads "the freshmen"; now "newer runners", which fits club and school teams alike.
