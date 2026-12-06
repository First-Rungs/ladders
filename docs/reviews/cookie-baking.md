# Review: Cookie Baking 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #440, branch `parallel-04/cookie-baking`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (138 pass), `npm run check` (all pass), `node site/build.mjs` (348 ladders, 2647 rung pages), before and after fixes. A first fix pushed rung 2 to seven can-dos and the check caught it; resolved by folding doneness into the oven can-do.
2. **Format.** Five named rungs, 5 or 6 can-dos each, head, hands and heart on every rung, each with a mentor check repeated under "How a mentor checks it". Every can-do starts with "Can" and is observable. No ages, percentages, dates, "kid(s)", Patrol Family words or merit badge titles. "The learner" throughout. King Arthur Baking and America's Test Kitchen appear only as publishers of sources and ways to learn, never as the subject (wave-two note 7).
3. **Sources opened (WebFetch, 9 fetches and 1 search).** FDA Handling Flour Safely; CDC Raw Flour and Dough; FDA Food Allergies; University of Minnesota Extension cottage food labelling; Purdue 4-H 791A Cookies score sheet; Nebraska Extension 4-H Foods Judging Guide (cookie section); King Arthur "Why are my cookies spreading?"; Wisconsin 4-H Cooking curriculum; Kansas State University "Mailing food gifts" (found in review, added).
4. **Unverified (not opened in this review):** https://www.kingarthurbaking.com/blog/2016/03/14/cookie-chemistry (opened by the drafter), https://www.dol.gov/agencies/whd/fact-sheets/58-child-labor-cooking-baking, https://www.americastestkitchen.com/kids/recipes, https://www.youtube.com/@americastestkitchen, https://www.nfpa.org/education-and-research/home-fire-safety/cooking, https://www.redcross.org/take-a-class/first-aid/first-aid-training/first-aid-online, https://www.penguin.com.au/books/the-complete-baking-book-for-young-chefs-9781492677697 (all but the first reused from live ladders whose reviews checked them).
5. **Originality.** Wording is First Rungs' own; no FDA, CDC, extension or King Arthur text copied or closely reworded.
6. **Icon.** Own icon (round cookie with a bite, chips in green) follows brand/ICONS.md: ink line, one green idea (the chips), reads at 64 px and 24 px on a rendered contact sheet, and is a clearly different object from Baking and Pastry's loaf and Cake Decorating's piping bag. A skill a child draws differently, so its own icon is right.

## Points checked hardest
- **counts_toward Baking and Pastry 20 and the rung 15 gate.** Gate: head (damp mitt, running mixer: 2-head-1), oven (2-hands-1), mixer (2-hands-2), first aid (2-hands-4), asking for help with oven, mixer or knife (2-heart-1) are met. The knife item was not: the draft's knife work was tucked into a doneness can-do and only chopped chocolate or sliced bars, while the gate asks for two knives on several foods. Fixed (own can-do: chef's knife on chocolate or nuts, paring knife on fruit). Judged on substance, not by name: a serrated bread knife is not required for a cookie ladder, as the gate's safety note asks for safe cutting on several different foods. Rung 20: leaveners and eggs were asked only for cookies while the can-do names muffins or quick bread; 3-head-1 now asks the learner to carry the same jobs across to a muffin. Doneness (2-hands-1), lined and evenly filled pans and spaced cookies (1-hands-2, 3-hands-3), melting without scorching (3-hands-1, microwave), sharing and changing (4-heart-1) are met. With the fixes the claim of 20 is honest; rung 30 needs yeast bread, pie crust and a layer cake, so 30 is rightly `next`. Same placement as Bread Baking and Cake Decorating.
- **Overlap.** Cake Decorating (now live) sends cookies and cookie decorating here; this ladder keeps piping, writing and detailed royal icing in Cake Decorating and stops at a glaze or a flooded coat. Consistent both ways, and both use meringue powder or pasteurized whites and edible-only decorations. Rung 1 parallels Bread Baking rung 1 (raw flour, spoon-and-level), in its own words for cookies; acceptable for a self-contained on-ramp. Cooking Basics does not bake cookies. Pointer follow-ups go to the side file.
- **Raw flour and dough.** 1-head-1 matches FDA (flour is a raw food; never taste raw dough; raw eggs; wash hands, utensils, counters) and CDC (raw flour and eggs can carry E. coli and Salmonella; wash hands and bowls).
- **Allergens and "made without".** The nine allergens, ingredient list or Contains statement, and naming the tree nut match FDA (the tree-nut naming was added to 5-hands-1). FDA's page says advisory statements are voluntary and must be truthful and not misleading; it says nothing about "free from" or "made without". The ladder does not attribute its "made without, not free from" rule to FDA; it is a house rule for a shared home kitchen, which is sound.
- **Cottage food pointer.** Minnesota's page asks for name, registration, baking date, a homemade-and-not-inspected statement, ingredients and allergens. The ladder cites it only as one state's example, says rules differ by state and gives no legal advice. Correct.
- **Mailing.** The draft had no source for posting cookies. Kansas State University's page (firm, chewy and bar cookies post well; avoid cream cheese and dairy-heavy fillings; back to back in a tin inside a cushioned box) added; 5-hands-2 now says to leave such fillings out of posted cookies.
- **Fair score sheet.** Purdue 791A scores outside characteristics, inside characteristics, appearance and aroma, and the recipe card, matching the dossier. It is a judge's sheet; the ladder has the learner score their own plate with "the fair's score sheet" and compare with a mentor, which is a fair use and claims nothing about Purdue. The Nebraska guide's cookie kinds and faults (spread, dark bottoms, tough or dry, uneven bars) match 3-head-2 and the dossier.
- **Safety.** No new Safety Gate needed; Held for Jordan rightly empty. Rung 1 keeps the oven with the adult; stovetop melting points to the Culinary Arts rung 15 gate; teaching keeps a qualified adult in the kitchen.

## Findings, ranked
1. **Rung 15 knife item not fully met (fixed).** New 2-hands-3 (chef's and paring knives on several foods); safety entry follows; doneness folded into the oven can-do 2-hands-1 to keep six can-dos; first aid is 2-hands-4.
2. **Rung 20 leaveners can-do met only for cookies (fixed).** 3-head-1 and its mentor check now cover muffins or quick bread.
3. **No source for mailing cookies (fixed).** Kansas State University page added to sources and rung 5 ways to learn; 5-hands-2 tightened.
4. **Minor (fixed).** 5-hands-1 names the tree nut; 2-hands-2 locks a stand mixer's bowl, as the gate says.

## Fixes made
- `ladders/cookie-baking/rungs/batch-on-their-own.md`: knife can-do split out, doneness joined to oven, mixer bowl wording, safety entries.
- `ladders/cookie-baking/rungs/cookie-science.md`: 3-head-1 and mentor check.
- `ladders/cookie-baking/rungs/bake-sale-and-fair.md`: 5-hands-1, 5-hands-2, K-State way to learn.
- `ladders/cookie-baking/ladder.yaml`: K-State source.
- `ladders/cookie-baking/CHANGELOG.md`, `docs/dossiers/cookie-baking.md`: the above.
- Side file: two follow-ups (Bread Baking and Cooking Basics scope pointers; agreement that no gate is held).

## Ready to merge
Yes, as a Draft. No new Safety Gate: the ladder relies on the pending Baking and Pastry rung 15 and Culinary Arts rung 15 gates, which do not block a Draft merge. Nothing held for Jordan.
