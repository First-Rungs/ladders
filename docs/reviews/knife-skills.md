# Review: Knife Skills 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #175, branch `parallel-04/knife-skills`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (117 pass, 0 fail), `npm run check` (107 ladders, all pass) and `node site/build.mjs` (107 ladders, 934 rung pages) pass before and after the fixes.
2. **Format.** Five named rungs, 26 can-dos (5, 5, 5, 6, 5), head, hands and heart on every rung. IDs use the rung order (`knife-skills-3-hands-1`). Every can-do starts with "Can", is yes/no observable and has a mentor check. No ages, percentages, points, "kid(s)", hype or Patrol Family words. Each rung has three or more kinds of ways to learn. Version 1.0.0, status draft, founding maintainer credit as on other ladders.
3. **Scope.** The PR touches only `ladders/knife-skills/`, `docs/dossiers/knife-skills.md`, `docs/reviews/knife-skills.md` and `icons/knife-skills.svg`. The Safety Gate is in the side file, not in `ops/`.
4. **Sources opened (9 web fetches, 1 search).** OSHA Young Worker Safety in Restaurants, Standards (14 and 15 may not operate, set up or clean power-driven food slicers, grinders, choppers or cutters; under 18 barred from power-driven meat-processing machines under Hazardous Occupations Order 10; state rules may be stricter): confirmed, and the rung 5 and scope wording match. University of Illinois Extension cutting-tools page (claw, damp towel under the board, cut only on a board, no index finger along the spine): confirmed. America's Test Kitchen chef's-knife guide (pinch grip where blade meets handle, claw with knuckles guiding the blade, steel tip on the counter, honing realigns while sharpening removes metal): confirmed; added as a source. Wisconsin 4-H cooking curriculum (101 to 401; knife technique in 201): confirmed. ACF Certified Fundamentals Cook (no experience required, diploma or continuing-education hours plus two courses): confirmed; used for calibration only. Jacques Pépin Foundation channel, Complete Cookbook for Young Chefs product page, Red Cross First Aid online: live.
5. **Unverified.** America's Test Kitchen Kids recipes (https://www.americastestkitchen.com/kids/recipes; the site blocks automated fetches; it is live on Culinary Arts 10), America's Test Kitchen YouTube channel (https://www.youtube.com/@americastestkitchen), Scouting America merit badge: Cooking (https://www.scouting.org/merit-badges/cooking/), First Rungs Culinary Arts page (in-repo, checked as files). The Red Cross page does not list its modules, so "covers small cuts" rests on the course's general scope.

## Points checked hardest
- **Knife technique.** Pinch grip (thumb and bent index finger on the blade just ahead of the handle), the claw with knuckles guiding the flat of the blade, a flat side on round food before slicing, a steel held tip-down on a towel, and honing (straightens) versus sharpening (grinds a new edge) are all correct and match the America's Test Kitchen and Illinois Extension guidance in the drafter's own words. The cuts (small, medium and large dice, mince, julienne, chiffonade) are named without the textbook sizes, so nothing is copied from a culinary text, and the mentor judges against the learner's own description and a sample.
- **Safety entries on gated can-dos.** Rungs 1 to 3 had entries on every knife can-do. Rungs 4 and 5 relied on "the gate still applies" in the body: 4-hands-1 (dicing onion and potato with a chef's knife) and 5-hands-1 (no-cook dish with all the knife work) had no entry. Both added.
- **The speed can-do (5-hands-2).** Sound. It asks for "a steady pace with even cuts and no slips", never a time or a count; the safety entry says speed comes only after evenness and slows again on a new food; Not yet names "fast but ragged". It does not reward unsafe speed.
- **Automation check (5-head-2).** Sound: judge when a food processor or bought pre-cut produce serves as well and when hand cutting is better, and say why.
- **counts_toward culinary-arts 10: honest after one fix.** Culinary Arts 10 asks for reading a recipe and gathering (5-head-1), a no-cook dish on their own (5-hands-1), accurate measuring of dry and liquid ingredients with cups and spoons, cleaning up (2-hands-3, 5-hands-2) and serving someone (5-hands-1). Measuring was only "measuring the ingredients" with no check; 5-hands-1 now names dry and liquid ingredients with cups and spoons and the mentor checks a level fill. Rung 5 also covers the knife half of Culinary Arts 15 (dull-knife question, claw on a steady board, small-cut first aid, asking for help) but not the stove or burn first aid, so `counts_toward` stays at 10 with `next` pointing to 15. That is right.
- **The Safety Gate (rung 3).** Follows the Culinary Arts 15 pattern (qualified adult beside the learner until a mentor has watched the grip and claw on several foods on several occasions, mentor signs off) and is stricter on technique. The rung page said a learner cleared at Culinary Arts 15 "has already met the knife half of this gate", but 15 does not check the pinch grip or the flat side; reworded so cross-clearance covers supervision only.
- **Icon.** One green idea (three diced cubes) under an ink chef's knife, no fills, title set, padding kept. At 24 px the original knife was thin and squeezed into the top third; the knife is now larger (taller blade and handle) and reads at 24 px beside the Culinary Arts toque, with no confusion with any food-family icon.

## Findings, ranked
1. **Missing safety entries on two chef's-knife can-dos** (4-hands-1, 5-hands-1) (fixed).
2. **Culinary Arts 10 measuring not fully met** by rung 5 (fixed: dry and liquid ingredients, cups and spoons, a mentor check).
3. **Cross-clearance with Culinary Arts 15 overstated** on the rung 3 page (fixed).
4. **Icon knife too small to read at 24 px** (fixed: redrawn larger, same idea).
5. **No source for grip and honing technique** (fixed: America's Test Kitchen guide added to sources and dossier).
6. **Minor.** Rung 1 "a block of cheese" is firm for a table knife (now "a soft cheese"); rung 2 cited 4-H Cooking 101 only, though knife technique is in 201 (now "101 and 201").
7. **Open, not blocking.** Shared-file follow-ups already in the side file: ICON-MAP row, a `feeds` back-link and an optional note on Culinary Arts 15.

## Fixes made
- `ladders/knife-skills/rungs/basic-cuts.md`, `speed-with-control.md`: safety entries on 4-hands-1 and 5-hands-1; 5-hands-1 text and mentor check for measuring.
- `ladders/knife-skills/rungs/chefs-knife.md`: cross-clearance sentence.
- `ladders/knife-skills/rungs/first-cuts.md`, `paring-and-serrated.md`: soft cheese; 4-H 101 and 201.
- `ladders/knife-skills/ladder.yaml`, `docs/dossiers/knife-skills.md`: America's Test Kitchen chef's-knife guide added.
- `icons/knife-skills.svg`: knife enlarged.
- Side file: PR number and Independent Review note on the Held-for-Jordan entry.

## Ready to merge
Yes, as a Draft. The rung 3 Safety Gate waits on Jordan with the other Culinary Arts 15 pattern gates; a pending gate does not block a Draft merge.
