# Review: Volleyball Passing and Setting 1.0.0 (skill ladder)

Written by the Independent Review for stream Parallel leftovers (did not write the draft), on branch `wave-left/volleyball-passing-and-setting`, 7 Dec 2026.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** After the fixes: `npm test` (329 pass, 0 fail), `node tools/check.mjs` (all checks passed, 559 ladders) and `node site/build.mjs` (559 ladders, 4448 rung pages).
2. **Scope of the change.** Only `ladders/volleyball-passing-and-setting/`, one LOG line and the ticked line in `ops/parallel-200/wave2-batch-01.md`. The catalog row and the icon mapping (shared Volleyball icon) were already on main.
3. **Format.** Four named rungs, four can-dos each (16), head, hands and heart on every rung; every can-do starts with "Can" and is yes/no observable; IDs use the rung order; mentor checks repeated in the body; required headings present; each rung has three kinds of ways to learn. Version 1.0.0, draft, credit to First Rungs. No ages, numeric targets, "kid(s)", borrowed idiom or hype words.
4. **Sources and links.** All seven URLs return 200 (USA Volleyball coach resources, Coach Academy, Try Volleyball, membership, YouTube channel; NFHS volleyball rules; NCAA page). USA Volleyball and NFHS are pointed to, never quoted; handling faults are named and the learner is sent to the current rulebook, with no rule text restated.
5. **Originality.** Rung text is First Rungs' own; no drill or lesson-plan text copied.

## Points checked hardest
- **counts_toward volleyball 15: agree.** The passing and setting strand of field rungs 5, 10 and 15 (partner pass and push-set; free-ball pass to a target and setting a teammate; pass a served ball to the target and set a ball near the net high enough to attack) is met by skill rungs 1 to 3. Skill rung 4 reaches toward field 20's passing and setting can-do (hard-driven serves, setting the hitter called), so 15 is the conservative mapping, as for Soccer Ball Skills and Basketball Shooting.
- **No Safety Gate: agree.** Digging floor moves (sprawls, rolls, dives) are excluded from every rung and left to the coach on the field ladder; the field ladder carries heat and head-injury content at 5 and 15. Nothing in this skill involves a gated hazard.
- **Calibration.** Rung 1 is reachable in a driveway with a parent; rungs 2 and 3 need a coach-run practice; rung 4 a season of matches. Each is a real step.

## Findings, ranked (all fixed on the branch)
1. Rung 4's "What it looks like" gave the hitter a gender ("a ball she can attack"); now "a ball the hitter can attack".
2. Rung 4 head-1 used slang ("which hitter is hot"); now "which hitter is scoring". Its mentor check "After a set of play" was ambiguous; now "After a set in a match".
3. Mentor checks said "Ask them"; changed to "Ask the learner", per brand/VOICE.md.
4. Rung 4 listed the NCAA Division I scores page as a video; it is a scores and news page. Replaced with the USA Volleyball YouTube channel, keeping three kinds (program, video, course).
