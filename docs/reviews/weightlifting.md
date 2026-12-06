# Review: Olympic Weightlifting 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #693, branch `skills-wave/weightlifting`, skills wave batch 04, line 4.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` merged into the branch with a normal merge. `npm run check` passes locally (all checks passed). Local `npm test` and `node site/build.mjs` runs were killed (SIGKILL) by memory pressure from many parallel jobs on this machine, so the GitHub `checks` run (npm test, check, build) is the record and must be green before landing.
2. **Format.** Five named rungs, 24 can-dos (5, 5, 5, 4, 5), Head, Hands and Heart on every rung, IDs by rung order, every can-do starts with "Can" and is yes/no observable. Required headings and three or more kinds of ways to learn on every rung.
3. **Calibration and step sizes.** Dowel positions and platform rules, empty-bar lifts to the coach's sign-off, first loaded lifts, a training block with a self-check, a first local meet. Entry prerequisite: Strength Training's top rung. **Top rung fully meets Fitness and Strength Training rung 30** (plan and log with a self-check repeated, sleep and food over products, no supplements, body talk about what it can do, bringing a partner in safely: 4-head-1, 4-hands-1, 4-hands-2, 4-heart-1, 5-head-2, 5-heart-2). Rung 35 (the general barbell sign-off) is not claimed, which is right: this ladder covers the Olympic lifts, not the squat, deadlift and presses as a set.
4. **Accuracy.** Two competition lifts, hook grip, bumper plates and platform, missing safely, weigh-in and weight classes, anti-doping pointed to USADA. Correct; no rules restated.
5. **Voice.** "The learner" throughout; "children" only in an AAP title, allowed. No ages, percentages, hype or Patrol Family words. No weight-cutting or body-shape goals.
6. **Originality.** Spot-checked against USA Weightlifting's coach development page and the AAP HealthyChildren resistance training page: no shared seven-word run. Rungs 4 and 5 deliberately track the field's own rung 30 can-dos (First Rungs text, not a source).
7. **Links.** Every URL curled. `usaweightlifting.org/coaching-education` returned 404 (fixed below). 403 from bot blocks on nsca.com and cdc.gov; reused or primary pages, marked unverified.
8. **Icon.** `icon: fitness-and-strength`, the parent's icon, also used by Strength Training.
9. **Safety.** Dowel work and the training plan are `tier: note`; the snatch, clean and jerk (empty and loaded) and the meet are `tier: gate`. **No new gate:** it follows the ratified Fitness and Strength Training rung 35 barbell gate (a qualified strength coach watches several unloaded sessions and signs off each lift; a coach present at every barbell session), which already names the clean, snatch and jerk. The draft's extra condition, that the coach has taught these lifts, narrows the same rule. Nothing added to FOR-JORDAN.

## Fixes made
- Dead link: `https://www.usaweightlifting.org/coaching-education` (404) replaced with `https://www.usaweightlifting.org/usaw-coach-development` (200; Level 1 and Level 2 coaching certification) in `ladder.yaml`, all five rungs and the dossier.
- Dossier "Held for Jordan" note marked as covered by the ratified Fitness and Strength Training rung 35 gate.

## Held for Jordan
None.

## Follow-ups (consolidation pass)
- `feeds` back-link on Fitness and Strength Training; ICON-MAP row `weightlifting,fitness-and-strength`.
- The same dead USA Weightlifting link is on main in `ladders/fitness-and-strength` (ladder.yaml, rungs 40 and 90) and its dossier; replace it there in a separate PR.
