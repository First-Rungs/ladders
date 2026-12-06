# Review: Wheelchair Basketball 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #696, branch `skills-wave/wheelchair-basketball`. Reviewed 6 Dec 2026.

**Verdict: PASS WITH FIXES** (one new Safety Gate held for Jordan; the ladder merges as a Draft meanwhile, per `ops/parallel-200/README.md`: "A pending gate never blocks the merge of a Draft ladder")

## Checks
1. **Build and tests.** `origin/main` (27 commits ahead) merged in with a normal merge, no conflicts. `npm run check`: all checks passed. Local `npm test` and `node site/build.mjs` runs were killed for memory on a shared review machine (as on #694 and #704); the GitHub `checks` run gates the merge.
2. **Format and calibration.** Five named rungs, 28 can-dos (5 or 6 each), head, hands and heart on every rung, IDs by rung order, every can-do starts with "Can", yes/no observable, mentor checks present. Steps are even: chair parts, strapping and first pushes; court, falls and close shots; the push-and-dribble rule; shooting and team play from the chair; whole games, guarding and classification. Rung 2's title ("Falling, Getting Up and the Court") undersells its shooting and passing can-dos; acceptable.
3. **Top rung and counts_toward.** Basketball 15, every can-do of Basketball 0, 5, 10 and 15 met in chair form (checked against the rung files: bag and hoop rule, stationary bounce, shot to the rim, whistle; court lines, dribbling the length each hand, bank shot, two-hand pass, water and speaking up; rules, dribble with stop, layup, guarding one opponent, sharing; concussion and heat, spacing, beating a passive defender, set shots and free throws, passing to a moving teammate, reporting a knock). Basketball 20 (full-game rules, active defenders, rebounding) not claimed. Basketball's scope invites this ("wheelchair basketball may share these rungs where a coach confirms the fit"). Kept.
4. **Can-do quality.** Genuine head (chair parts, the hoop rule, how chairs tip, the push rule, concussion and heat signs, classification and who decides it), hands (strapping, pushing and stopping, dribbling within the push rule, shots and passes from the chair, guarding within the rules, whole games) and heart (speaking up, reporting a fall in a close game, welcoming new players with respectful words, accepting officials' calls). Written in the chair's own terms.
5. **Accuracy.** Two pushes without a dribble is travelling and lifting out of the seat is a foul (IPC, opened); NWBA Junior Division guidelines (opened) cover junior eligibility; the ladder points to the rule books rather than restating them, and leaves classification to trained classifiers. Correct.
6. **Voice.** "The learner"; "children" not used where "the learner" is meant; no "kid"/"kids", ages, hype or Patrol Family words.
7. **Originality.** Highest difflib match against Basketball, Basketball Shooting and Ball Handling is 0.65 (the drafter's rewrite of eight close matches holds). Spot-checked: IPC "What is not allowed in wheelchair basketball" and the NWBA Junior Division Guidelines PDF; no text copied.
8. **Icon.** `icon: basketball`, the field's icon, per brand/ICONS.md (the natural chair form of the same sport). ICON-MAP row is a consolidation follow-up.
9. **Safety.** Gates (`tier: gate`) on chair play (1-hands-2, 3-hands-2, 3-hands-3, 4-hands-3: coach-run sessions, checked chair, straps and anti-tip caster), practice falls (2-hands-1) and games (5-hands-1, 5-hands-2: officials, contact within the rules, concussion rule). A note (`tier: note`) on chair fit by the coach or the learner's own seating team. Tiers correct under ops/PACKET.md (contact sport and impact). The chair and game gates follow the ratified Basketball contact and Goalkeeping going-to-ground rulings. The practice-falls gate is new (not in `ops/ratified/held-safety-gates-2026-12-06.csv`).

## Links (curl, 6 Dec 2026)
200: NWBA Junior Division Guidelines PDF, NWBA junior division and player eligibility pages, IWBF rules, IPC feature, Move United, USOPC Find a Club, Korey Stringer Institute. 403 to automated requests (CDC, live on many ladders): CDC HEADS UP youth sports.

## Fixes made
- The PR did not touch `ops/skills-wave/batch-04.md`. Line 5 ticked with the PR and verdict; the practice-falls gate written under "Held for Jordan" there and under "Safety Gates" in `ops/FOR-JORDAN.md`, with options and a recommendation; follow-ups and a log line added.

## Held for Jordan
- **Rung 2, practising falls in a sports chair (`wheelchair-basketball-2-hands-1`).** Options: (a) approve as written; (b) teach only the fall position and getting up from the floor, no deliberate tipping; (c) practice falls only for everyday wheelchair users with their seating team's agreement. Recommendation: (a), agreed by this review.

## Follow-ups (consolidation)
- `feeds` on Basketball; ICON-MAP row `wheelchair-basketball,basketball`; institutions.csv rows for NWBA, IWBF and Move United if missing.
