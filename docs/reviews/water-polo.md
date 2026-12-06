# Review: Water Polo 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #690, branch `skills-wave/water-polo`, skills wave batch 04, line 3.

**Verdict: PASS**

## Checks
1. **Build and tests.** `origin/main` merged into the branch with a normal merge. `npm run check` passes locally (all checks passed). Local `npm test` and `node site/build.mjs` runs were killed (SIGKILL) by memory pressure from many parallel jobs on this machine, so the GitHub `checks` run (npm test, check, build) is the record and must be green before landing.
2. **Format.** Five named rungs, 22 can-dos (4, 4, 5, 5, 4), Head, Hands and Heart on every rung, IDs by rung order, every can-do starts with "Can" and is yes/no observable. Required headings and three or more kinds of ways to learn on every rung.
3. **Calibration and step sizes.** Splashball and the program's swim test, eggbeater and head-up swimming, passing, shooting and goal, rules and contact, a full club or school match: even steps from USA Water Polo's Splashball into club play. **Top rung, with the Swimming Deep-Water Swimmer entry prerequisite, fully meets Aquatics rung 20** (swim test and treading from the prerequisite, sizing up an unfamiliar pool in 5-head-1, buddy checks in 1-heart-1), the reading used for Snorkeling and Triathlon. Aquatics 30 not claimed.
4. **Accuracy.** Splashball as USA Water Polo's non-contact entry program; eggbeater; dry and wet passes; ordinary foul, exclusion and penalty; rules pointed to (USA Water Polo for club, NFHS as adopted by the state for school), never restated. Correct.
5. **Voice.** "The learner" throughout; "kids" only inside a Red Cross URL. No ages, percentages, hype or Patrol Family words.
6. **Originality.** Spot-checked against the USA Water Polo Splashball program page (no shared seven-word run); the Splashball manual and NFHS uniform PDFs did not open through the proxy (unverified).
7. **Links.** Every URL curled; 200 except `cdc.gov/heads-up` (403, bot block; reused from live ladders), marked unverified.
8. **Icon.** `icon: swimming`, the icon Aquatics uses. A water polo ball icon is optional later.
9. **Safety.** Deep-water play is a `tier: gate` (a lifeguard on duty, or a coach on deck holding a current lifeguard or water safety certificate, watching throughout; the program's own swim test before deep-water play). Contact is a `tier: gate` (coach-run practice and games only, no technique taught, cap with ear guards, concussion rule). **No new gate:** the first follows the ratified Swimming gate ("a lifeguard or qualified adult present" for all deep water; the certificate makes the draft stricter, not looser), and the second follows the ratified coach-run contact gates (Goalkeeping, Basketball, Soccer). The dossier's held question is answered by those rulings; nothing added to FOR-JORDAN.

## Fixes made
- Dossier "Held for Jordan" note marked as covered by the ratified Swimming and coach-run contact rulings.

## Held for Jordan
None.

## Follow-ups (consolidation pass)
- `feeds` back-link on Aquatics; ICON-MAP row `water-polo,swimming`.
