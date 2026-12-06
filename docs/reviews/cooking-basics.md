# Review: Cooking Basics 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #411, branch `parallel-04/cooking-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (122 pass, 0 fail), `npm run check` (324 ladders, all pass) and `node site/build.mjs` (324 ladders, 2484 rung pages) all pass before and after the fixes.
2. **Format.** Five named rungs, 28 can-dos (4, 6, 6, 6, 6). Head, hands and heart on every rung; IDs use the rung order (`cooking-basics-3-hands-1`); every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, points, "kid(s)" (America's Test Kitchen Kids appears only as a publisher name), Patrol Family words, hype or dates in rung text. The ladder shares the Culinary Arts icon (`icon: culinary-arts`), so no new SVG. Scope is clean: only the ladder folder, the dossier and this review.
3. **Sources opened.** FoodSafety.gov Safe Minimum Internal Temperatures: poultry 165 °F, ground meat and sausage 160 °F, beef, pork, veal and lamb steaks, roasts and chops 145 °F with a 3-minute rest, fish 145 °F, egg dishes 160 °F, leftovers 165 °F. All match the dossier, and rung text sends the learner to the chart rather than writing numbers. USDA FSIS Kitchen Thermometers: thickest part, away from bone, fat or gristle; ice-water check. Confirmed. The page text that loaded does not say to wash the probe between uses. That is ordinary cross-contamination practice and is kept. NFPA cooking safety: only the page metadata loaded ("the leading cause of fires in the kitchen is unattended cooking"). The pan-fire steps were checked on the Indiana Department of Homeland Security tip sheet, which credits NFPA: slide a lid over the pan, turn off the stovetop, leave the lid on and do not carry the pan, never water. Confirmed. Wisconsin 4-H Cooking curriculum: Cooking 101 covers MyPlate, germs, measuring and mixing, testing baked goods for doneness, browning meat and setting the table for a family meal. Cooking 201 covers foodborne illness, thawing, knife technique, Nutrition Facts labels, soups, rice and pasta. The crosswalk notes match, with one fix (below). FoodSafety.gov Leftovers: two hours, one hour above 90 °F, shallow containers, reheat to 165 °F. Confirmed, with one fix. Scouting America Cooking badge page: loads, and it is cited only as a youth source. No badge title or wording is used as ours.
4. **Originality.** Can-dos, summaries and scenes are First Rungs' own words. Nothing is copied or closely reworded from FoodSafety.gov, FSIS, 4-H or the badge.

## Points checked hardest
- **counts_toward culinary-arts 20: honest.** Rung 5 meets every Culinary Arts 20 can-do. Germs from raw meat: 5 head-1. A meal of two or three parts ready together: 5 hands-1. Thermometer: 4 hands-3 and 4 hands-4. Raw meat apart: 5 hands-2. Tasting and seasoning: 5 heart-1. Culinary Arts 20 also stands on rung 15. Its stove half (handles in, lid within reach, pan fire, small burn first aid, asking when unsure) is met by rung 3. Its knife half (chef's knife, claw grip, dull-knife reasoning) is not taught here, but rung 4 lists Culinary Arts 15 as a prerequisite, so no learner reaches rung 5 without it. Culinary Arts 30 is correctly not claimed.
- **Rung 1 is genuinely easy.** Point to the hot and sharp things, wash up, make a parfait or fruit plate beside an adult with a table knife, help clean up, taste. No heat, no sharp knife, no blender, no new equipment. It matches Culinary Arts 0, and rung 2 matches Culinary Arts 10. That gives the fine-grained 0 to 20 breadth wave two asks for.
- **Overlap: a fair on-ramp.** Knife technique is left to Knife Skills, weekly menus and budgets to Meal Planning, bread to Bread Baking, blended drinks to Smoothie Making, allergens and labels to Food and Nutrition, and spices and stir-fry to World Cuisines. Rung 5 `next` points to Culinary Arts 30, Meal Planning, Knife Skills (basic-cuts) and World Cuisines (pantry-rice-and-spices). All of these slugs exist. Two small overlaps remain. Stovetop rice (rung 3) repeats World Cuisines rung 2, and the two-hour leftovers rule repeats Food and Nutrition rung 2. Both are basic and belong in a general on-ramp, so I kept them.
- **Safety: no new gate, correctly.** Rungs 3 to 5 follow the approved Culinary Arts 15 knife-and-stove pattern. Under it, an adult is in the kitchen until a mentor has watched safe stove work several times, and an adult drains heavy pots. An adult also cuts until the learner is cleared for a chef's knife, and oven sessions are watched. A qualified adult is defined on rung 3. Deep and shallow frying are excluded and wait for Culinary Arts 50. Allergy label checks are made with an adult. None of this needs a new ruling.

## Findings, ranked
1. **Dead link (fixed).** The Penguin Random House URL for The Complete Cookbook for Young Chefs (`/books/576387/...`) now opens a different book ("My Tiny Atlas"). It appeared in the sources and in four rungs. It is replaced with America's Test Kitchen's product page for the book. The same dead URL is on live Smoothie Making (`first-blend`, `own-recipe`), which is noted as a follow-up and not touched here.
2. **Pan-fire step incomplete (fixed).** Rung 3 head-1 said lid, heat off, never water, but not "leave it covered; do not carry the pan". The NFPA-credited sheet stresses that step, and carrying a burning pan is the classic injury. It is added to the can-do, and the mentor check now asks about it.
3. **Leftovers rule imprecise (fixed).** Rung 5 hands-3 said "within two hours" and "until steaming hot". FoodSafety.gov gives one hour in heat and 165 °F with a thermometer. The can-do now says "or one hour on a hot day" and reheats "to the leftovers temperature on the food-safety chart", and the mentor check watches a thermometer reheat.
4. **4-H Cooking 201 note contradicted itself (fixed).** It listed safe thawing as matching rung 5, but no can-do covers thawing. The note now says thawing and Nutrition Facts work are not on this ladder.
5. **Side file (fixed).** "Held for Jordan" held a "None / reuse" explanation. It now reads "None", and the reuse explanation moved to Follow-ups.

## Fixes made
- Book URL replaced in `ladder.yaml` and rungs 1, 2, 4 and 5. Dossier updated with the replacement and the NFPA-credited tip sheet.
- Rung 3 head-1 and its mentor check (leave the lid on, do not carry the pan).
- Rung 5 hands-3 and its mentor check (one hour in heat, reheat to the chart temperature).
- 4-H Cooking 201 crosswalk note.

## Unverified
- https://www.americastestkitchen.com/kids/recipes (robots-blocked for the fetch tool)
- https://www.cdc.gov/clean-hands, https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety, https://4-h.org/programs/, https://www.youtube.com/@americastestkitchen, https://www.youtube.com/@JacquesPepinFoundation, https://www.redcross.org/take-a-class/first-aid/first-aid-training/first-aid-online (reused from live, reviewed ladders; not reopened)

## Ready to merge
Yes, as a Draft. There is no new Safety Gate. The safety entries reuse the approved Culinary Arts 15 pattern.
