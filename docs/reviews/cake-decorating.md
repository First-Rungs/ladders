# Review: Cake Decorating 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #427, branch `parallel-04/cake-decorating`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (130 pass), `npm run check` (all pass), `node site/build.mjs` (341 ladders, 2608 rung pages), before and after fixes.
2. **Format.** Five named rungs, 5 or 6 can-dos each, head, hands and heart on every rung, each with a mentor check repeated under "How a mentor checks it". Every can-do starts with "Can" and is observable. No ages, percentages, dates, "kids" or Patrol Family words. No brand is the subject; King Arthur Baking and America's Test Kitchen appear only as publishers of sources and ways to learn, with no endorsement (wave-two note 7).
3. **Sources opened (WebFetch).** FDA advice on non-edible decorative products; CDC MMWR on luster dust poisonings; Purdue Extension Dubois County 4-H cake decorating rules; FoodSafety.gov 4 Steps; FDA Food Allergies; King Arthur crumb coat article; the Penguin page for The Complete Baking Book for Young Chefs (right book, covers cakes and cupcakes); Iowa State Extension AnswerLine "Royal Icing Made Safe" (found in review, added).
4. **Unverified (not opened in this review):** https://4h.extension.wisc.edu/4h-resources/4-h-cooking-project-curriculum/, https://www.dol.gov/agencies/whd/fact-sheets/58-child-labor-cooking-baking, https://www.americastestkitchen.com/kids/recipes, https://www.youtube.com/@americastestkitchen, https://www.nfpa.org/education-and-research/home-fire-safety/cooking, https://www.redcross.org/take-a-class/first-aid/first-aid-training/first-aid-online (all reused from live ladders whose reviews checked them).
5. **Originality.** Wording is First Rungs' own; no FDA, CDC, 4-H or King Arthur text copied or closely reworded. No merit badge title used.
6. **Icon.** Own icon (piping bag, green swirl) fits brand/ICONS.md: a distinct activity a child would draw differently from Baking and Pastry's loaf; one green idea; reads at 64 px and, more thinly, at 24 px.

## Points checked hardest
- **counts_toward Baking and Pastry 20.** Rung 20 asks for "cookies, muffins or a quick bread" baked to doneness. Cupcakes are a creamed cake batter baked in a muffin tin and tested the same way (tester, light press); the rung's point is a simple bake done alone from a recipe, and a cupcake is at least as demanding as a muffin. Judged honest on substance, not by name; 2-hands-1 now says "from a recipe" to match. The other four rung 20 can-dos are met (leaveners and eggs 2-head-1, even pans 2-hands-1, chocolate melted without scorching 3-hands-3, sharing and changing 2-heart-1). Rung 30 needs yeast bread and pie crust, so 30 is rightly `next`, not a claim.
- **Baking and Pastry 15 gate items.** Oven (2-hands-1), mixer (2-hands-2), serrated and paring knives (3-hands-1), first aid (2-hands-4) are met with matching safety entries. The head can-do (wet mitt, running mixer) is asked in the rung 2 mentor checks, as the Bread Baking review accepted. Gap: asking for help covered the oven and mixer but not the knife (fixed in 3-heart-1).
- **Non-edible glitter and dust.** Matches FDA: "non-toxic" or "for decorative purposes only" with no ingredient list is not for food; look for "edible" and an ingredient list; remove non-edible decorations before serving. The CDC MMWR is cited correctly (copper in Rhode Island, lead in Missouri, labels said non-toxic).
- **Perishable fillings.** Rung 3 keeps cream cheese, whipped cream and custard cold and points to the perishable limit; FoodSafety.gov's chill step gives two hours (one above 90 °F). No number in the ladder, which is fine.
- **No raw-egg icing.** The draft cited no source for it (the FDA page in the dossier was background only). Iowa State Extension confirms the Salmonella reason and the meringue powder or pasteurized white swap; added.
- **Allergen labels.** Rung 5 labels every major allergen and follows organizer and health department rules, matching FDA's allergen page and Baking and Pastry 30 and 40.
- **Stacked cakes.** Each tier on its own board with level dowels or straws, an adult cuts wooden dowels and helps lift and move, supports removed before serving, tall tiered and carved cakes left to Baking and Pastry 70. Matches the 4-H rule (dowels and plates for stacked tiers). Not a new gate.
- **Hot sugar.** Cooked sugar, isomalt and cooked-syrup buttercreams are out of scope; ganache cream uses the microwave by default, with the Culinary Arts rung 15 stove gate for the stovetop.
- **4-H and fair claims.** The Dubois County rules match the dossier on divisions, skills sheet, diagram for cut or tiered cakes, dowels and plates, fondant at the advanced level, and buttercream softening. But every exhibited cake there sits on a foam or solid form, and the draft's rung 5 summary said the learner can "judge" a class. Fixed (below).
- **Calibration.** Each rung is a real step: frosting bought or adult-baked cupcakes, own bake and piping, layer cake, classic piping and fondant, designed two-tier event cake. Breadth at the bottom suits wave two. Automation check sound (rung 5 judges whether a shown or generated design can be built).

## Findings, ranked
1. **Rung 15 ask-for-help did not cover knives (fixed).** 3-heart-1 now includes stopping to ask when unsure with a knife or hot cream; its mentor check asks the adult.
2. **Fair exhibit claims overstated (fixed).** 5-hands-4 now follows each class's own rules, on a real cake or the foam form the class calls for, with any skills sheet or diagram it asks for. Summary says the learner scores cakes against the judging points, not that they judge a class. Source note on foam forms corrected in ladder.yaml and the dossier.
3. **No source for the raw-egg icing rule (fixed).** Iowa State Extension's royal icing page added to sources and rung 4 ways to learn.
4. **Rung 2 bake wording (fixed).** Says "cupcakes or a single-layer cake from a recipe", to line up with Baking and Pastry 20.

## Fixes made
- `ladders/cake-decorating/rungs/layer-cake.md`: 3-heart-1 text and mentor check.
- `ladders/cake-decorating/rungs/bakes-and-pipes.md`: 2-hands-1 wording.
- `ladders/cake-decorating/rungs/designed-cake.md`: 5-hands-4 wording; summary.
- `ladders/cake-decorating/rungs/piping-and-fondant.md`: Iowa State ways to learn.
- `ladders/cake-decorating/ladder.yaml`: Iowa State source; 4-H source note.
- `ladders/cake-decorating/CHANGELOG.md`, `docs/dossiers/cake-decorating.md`: the above.

## Ready to merge
Yes, as a Draft. No new Safety Gate: the ladder relies on the pending Baking and Pastry rung 15 and Culinary Arts rung 15 gates, which do not block a Draft merge. Nothing held for Jordan.
