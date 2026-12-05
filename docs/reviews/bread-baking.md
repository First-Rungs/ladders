# Review: Bread Baking 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #167, branch `parallel-04/bread-baking`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test`, `npm run check`, `node site/build.mjs`. Before fixes, check 9 failed on the dossier ("Kids recipes" outside the exempt name "America's Test Kitchen Kids"); after fixes, 117 tests pass, all checks pass, 101 ladders and 898 rung pages build.
2. **Format.** Five named rungs, 27 can-dos, 5 or 6 per rung, head, hands and heart on every rung. IDs use the rung order (`bread-baking-<order>-<facet>-<n>`). Every can-do starts with "Can" and has a mentor check, repeated in "How a mentor checks it". No ages, digits with percentages, dates or Patrol Family words; "baker's percentages" appears only as the name of the method. Shares the Baking and Pastry icon, as brand/ICONS.md names this pair.
3. **Sources opened (WebFetch).** FDA Handling Flour Safely; CDC Raw Flour and Dough; King Arthur "How to tell if bread is done", Bake for Good and Sourdough starter troubleshooting; NDSU Baking 3 (University of Idaho host); Wisconsin 4-H Cooking curriculum; the rung 2 book page (wrong book, replaced) and its replacement.
4. **Unverified (not opened in this review):** https://www.americastestkitchen.com/kids/recipes, https://www.youtube.com/@americastestkitchen, https://www.nfpa.org/education-and-research/home-fire-safety/cooking, https://www.redcross.org/take-a-class/first-aid/first-aid-training/first-aid-online, https://www.dol.gov/agencies/whd/fact-sheets/58-child-labor-cooking-baking (all reused from live ladders whose reviews checked them).
5. **Originality.** Can-dos and pages are First Rungs' own wording; no 4-H, NDSU, FDA or King Arthur text is copied or closely reworded.

## Points checked hardest
- **Raw flour and dough (rung 1).** FDA: flour is a raw food, milling does not kill germs, do not taste raw dough or batter, no raw dough for play or crafts, wash hands and surfaces. CDC says the same. 1-head-1 and the rung 1 "Not yet" match; CDC added as a source.
- **Oven in adult hands at rung 1.** Yes: 1-hands-2 says an adult runs the oven, and its safety entry has the adult preheat, load and unload; no knife or stove at rung 1.
- **Gate pattern.** Oven and knives at rung 2, mixer at rung 3, each with a safety entry that follows the Baking and Pastry rung 15 wording (qualified adult present until a mentor has watched it several times; home mixers only, commercial mixers under youth-labor rules). Stovetop flatbreads at rung 4 follow the Culinary Arts rung 15 stove gate. The preheated pot or stone at rung 5 and teaching a newer baker carry their own entries. Gap found: melting butter at rung 4 can be stovetop work and had no entry (fixed).
- **Doneness temperatures.** The ladder gives no numbers and checks the thermometer against the recipe's own target. King Arthur's article confirms the thermometer as a second check beside colour, sound and feel, and cooling completely before slicing; NDSU Baking 3 gives no internal temperature. Sound choice.
- **Yeast and rising.** "Liquid that is too hot can kill it" matches NDSU's warning; the fingertip test for a doubled dough matches its method.
- **Sourdough starter.** Throw out for mould or pink or orange streaks matches King Arthur's troubleshooting page (liquid on top only means it needs feeding). Added as a source.
- **Baker's percentages.** "Each ingredient as a share of the flour weight" is correct, and the scaling check is a fair yes/no observable.
- **counts_toward Baking and Pastry 20.** Rung 20's five can-dos: leaveners and eggs (2-head-1 lacked eggs, fixed), quick bread to doneness (2-hands-2), even pans and spacing (2-hands-2, 4-hands-1), melting butter without scorching (4-hands-2), sharing and planning a change (4-heart-1). The rung 15 gate is met across rungs 2 and 3 except its head can-do (why a wet mitt burns, why nobody reaches into a running mixer), now asked in the rung 2 and 3 mentor checks. Rung 30 also needs pie crust, layer cake and allergen baking, so 20 is honest and matches the Baking and Pastry scope note (Bread Baking at 20 to 30).
- **counts_toward Culinary Arts 10.** Read and gather (1-head-2), measure (1-hands-1), clean up (1-heart-1), make food alone (rungs 2 to 5, baked, which goes beyond no-cook) and serve someone (4-heart-1). Honest. Culinary 15 needs chef's-knife and stovetop cooking the ladder does not teach, so 15 is rightly the `next`.
- **Calibration.** Each rung is a real step: mixed batter with help, quick breads alone, a yeasted loaf, many shapes from one dough, then sourdough, formulas, fault-finding and teaching. The top sits well under Baking and Pastry 30's breadth, as a skill ladder should. Automation check sound (rung 5 catches faulty recipes from apps or AI and diagnoses real loaves).

## Findings, ranked
1. **Rung 4 butter melting had no safety entry (fixed).** Melting butter in a pan is stovetop work, gated at Culinary Arts 15. The can-do now says low heat or short microwave bursts, and a safety entry applies the stove gate to the stovetop route.
2. **counts_toward Baking and Pastry 20 not fully met (fixed).** Rung 20's leaveners can-do includes eggs; rung 15's head can-do had no match. Eggs added to 2-head-1; the damp-mitt and running-mixer questions added to the rung 2 and 3 mentor checks.
3. **Wrong book link (fixed).** The Penguin Random House link for "The Complete Cookbook for Young Chefs" opens a different book (My Tiny Atlas). Replaced with America's Test Kitchen Kids' "The Complete Baking Book for Young Chefs", which includes breads. Smoothie Making uses the same broken link (follow-up in the side file).
4. **Check 9 failed on the dossier (fixed).** "Kids recipes" reworded to the full exempt name.
5. **Source note overstated NDSU Baking 3 (fixed).** It covers rolls, not braids or "novelty shapes"; ladder.yaml and dossier corrected.
6. **CDC and starter sources not cited (fixed).** Both opened and added.

## Fixes made
- `ladders/bread-baking/rungs/quick-breads.md`: eggs in 2-head-1; damp-mitt question in 2-hands-1 mentor check; book replaced.
- `ladders/bread-baking/rungs/yeasted-loaf.md`: running-mixer question in 3-hands-1 mentor check.
- `ladders/bread-baking/rungs/rolls-and-flatbreads.md`: 4-hands-2 wording and new safety entry.
- `ladders/bread-baking/ladder.yaml`: CDC and King Arthur starter sources; NDSU note corrected.
- `ladders/bread-baking/CHANGELOG.md`, `docs/dossiers/bread-baking.md`: the above, and the check 9 wording.

## Ready to merge
Yes, as a Draft. No new Safety Gate: the ladder leans on the pending Baking and Pastry rung 15 and Culinary Arts rung 15 gates, which do not block a Draft merge.
