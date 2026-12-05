# Review: Meal Planning 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #155, branch `parallel-04/meal-planning`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (87 ladders, all pass), `node site/build.mjs` (87 ladders, 800 rung pages) all pass after the fixes.
2. **Format.** 4 named rungs, 19 can-dos (4, 5, 5, 5). Head, hands and heart on every rung; IDs use the rung order. Every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, dates, "kid(s)", Patrol Family words or hype in rung text. Scope lines send cooking technique to Culinary Arts, nutrition science to Nutrition and Dietetics and other household money to Personal Finance.
3. **No calorie counts or body goals.** None anywhere. The scope states the house rule from Smoothie Making in plain words; balance is by food groups and mostly whole foods only.
4. **Sources spot-checked.** FoodSafety.gov "Leftovers, the Gift That Keeps Giving" (refrigerate within two hours, within one hour above 90 degrees F; small, shallow containers; about four days in the refrigerator): confirmed. USDA Food Plans (four plans at rising cost levels, Thrifty, Low-Cost, Moderate-Cost and Liberal, updated monthly with a Monthly Cost of Food report): confirmed. Wisconsin 4-H Food and Nutrition project (MyPlate meal planning, a weekly meal plan and grocery list, a weekly menu budget): confirmed. America's Test Kitchen shop page for The Complete Cookbook for Young Chefs: confirmed. The earlier, interrupted review run also opened the drafter's sources (MyPlate Make a Plan, Illinois Extension, Utah State Extension, SNAP-Ed, Nutrition.gov storage, Wisconsin 4-H cooking curriculum).
5. **Originality.** Can-dos, summaries and examples are First Rungs' own wording. "merit badge: Cooking" appears only as a source title, never as a rung or ladder name.

## Points checked hardest
- **counts_toward nutrition 30: honest.** Nutrition 30 (Reads a food label) asks for the label lines (serving size, added sugars, sodium, fiber), the common allergens in an ingredients list, comparing two foods with serving sizes matched first, and asking before sharing food. Rung 3 head-1 is the label comparison, rung 2 head-1 the allergen reading, and rungs 3 and 4 carry the stronger form of "ask first" (checking every meal with the person or their adult). The rungs below 30 (food groups, clean-separate-cook-chill) are covered at rungs 1 and 2. Nutrition 40 is not met (no can-do on what nutrients do in the body), so 30 is the right rung. A mentor could add "and say what each line tells you" at rung 3 in a minor version.
- **counts_toward culinary-arts 10: not honest; removed.** Culinary Arts 10 asks for reading a recipe through, making a no-cook dish from a recipe, measuring dry and liquid ingredients, cleaning up and serving someone else. This ladder never asks for a recipe, measuring or serving others; only the rung 2 packed lunch and clean-up come near. Culinary Arts stays in `feeds`, and rung 4 `next` now points to Culinary Arts 10 (was 15, which skips the rung the learner has not met).
- **USDA Food Plans claim: accurate.** The plans give published monthly costs at four levels. Small note, not changed: the costs are per person by age and sex, so a household comparison means adding up its members; a mentor can help with that sum.
- **Leftover safety: now matches the source.** The draft gave only the two-hour rule. Rung 4 head-1 now adds one hour above 90 degrees F, from FoodSafety.gov, which is added as a source and a ways-to-learn link. Storage times come from FoodKeeper or a chart, which is how USDA presents them. Not yet names leaving leftovers out overnight.
- **Allergy handling: sound, no gate needed.** Rung 2 reads labels; rung 3 checks every meal for a person with an allergy with that person or their parent or caregiver; rung 4 does the same for a guest and makes sure the household cook keeps the food apart. Safety lines say the plan follows the one the person already has with their doctor. Nothing here is a physical risk that calls for a Safety Gate; the knife and stove line at rung 4 points to Culinary Arts 15 or an adult.
- **Automation can-do: good.** Rung 4 head-2 asks the learner to judge an app, website or AI meal plan against the real household (food groups, budget, schedule, tastes, allergies) and fix it, with a marked-up plan as evidence. That is what a person still adds when the plan itself is generated.
- **Calibration.** Plans a Meal, Plans a Day, Plans a Household Week, Runs the Plan: each is a real step (one meal for oneself, a day with labels and a cold lunch, a week for others within a budget, two weeks run with records that change the next plan). It sits well beside Smoothie Making.

## Findings, ranked
1. **counts_toward culinary-arts 10 overclaimed (fixed).** Removed; CHANGELOG and dossier say why.
2. **Rung 4 next pointed to Culinary Arts 15 (fixed).** Now 10.
3. **Leftover rule missed the one-hour rule above 90 degrees F (fixed).** Text, source and ways-to-learn link added.
4. **4-H source note overstated the cooking curriculum (fixed).** The cooking curriculum runs from MyPlate and hygiene to label reading; the weekly meal plan and grocery list sit in the Food and Nutrition project, now linked at rungs 3 and 4 instead.
5. **Book link (fixed).** The ATK cookbook now links to the publisher's own shop page.
6. **SNAP-Ed materials labelled "course" (fixed).** It is a collection of materials; now "website".
7. **Nutrition 30 "say what each line tells them" is implied, not explicit (minor, not changed).**

## Fixes made
- `ladders/meal-planning/ladder.yaml`: removed culinary-arts 10 from `counts_toward`; added the FoodSafety.gov leftovers source; corrected the Nutrition.gov and 4-H source notes.
- `ladders/meal-planning/rungs/runs-the-plan.md`: one-hour rule above 90 degrees F; `next` Culinary Arts 10; FoodSafety.gov leftovers link; 4-H link to the Food and Nutrition project.
- `ladders/meal-planning/rungs/plans-a-household-week.md`: SNAP-Ed kind; 4-H Food and Nutrition project link.
- `ladders/meal-planning/rungs/plans-a-meal.md`: cookbook link.
- `ladders/meal-planning/CHANGELOG.md` and `docs/dossiers/meal-planning.md`: Culinary Arts placement and leftover rule brought in line.

## Unverified
Opened by the earlier run but not again in this pass: realfood.gov, MyPlate Make a Plan, Illinois Extension Mastering Mealtime, Utah State Extension food waste, SNAP-Ed materials, Nutrition.gov Safe Food Storage, FDA Food Allergies, FDA Nutrition Facts label, FoodSafety.gov 4 Steps, Wisconsin 4-H Cooking Project Curriculum, Scouting America merit badge: Cooking, America's Test Kitchen YouTube.

## Ready to merge
Yes, as a Draft. No Safety Gate and nothing held for Jordan. Follow-ups (in the side file): list Meal Planning on the Nutrition and Culinary Arts parent ladders, and the ICON-MAP row.
