# Review: Food Preservation 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #196, branch `parallel-04/food-preservation`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (117 pass, 0 fail), `npm run check` (119 ladders, all pass) and `node site/build.mjs` (119 ladders, 1029 rung pages) pass before and after the fixes.
2. **Format.** Five named rungs, 27 can-dos (5, 5, 6, 6, 5). Head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check, IDs use the rung order (`food-preservation-3-hands-2`). Required headings present; each rung has 3+ ways-to-learn kinds. No ages, percentages, dates, "kid(s)", hype or Patrol Family words. Version 1.0.0, status draft.
3. **Scope.** The PR touches only `ladders/food-preservation/`, `docs/dossiers/food-preservation.md`, `docs/reviews/food-preservation.md` and `icons/food-preservation.svg`. Shared-file follow-ups (back-links, ICON-MAP, institutions) are in the side file, not made here.
4. **Sources spot-checked (WebFetch).**
   - NCHFP, Equipment and Methods Not Recommended: open-kettle; oven, microwave and dishwasher processing; dry canning of vegetables (botulism risk); canning powders. Confirmed. The page does not name multicookers.
   - NCHFP, Can I Can in a Multi-Cooker? (blog): NCHFP does not recommend canning in electric multicookers (no USDA thermal process testing with jars). Confirms rung 5 head-2 and the scope line. The dedicated Ball automatic acid-food canner is an exception but is not a multicooker, so the ladder's wording stays right.
   - NCHFP, Using Pressure Canners (UGA publication): vent 10 minutes; start timing at pressure; if pressure drops, restart the full time; never force-cool (no cold water, no opening the vent early); wait for zero, remove the weight, wait 10 minutes, lift the lid away from the face; dial gauges tested at least once a year before use, replaced if more than 2 lb off; higher pressure at higher elevation per tested instructions. Confirmed, and wording tightened (see Fixes).
   - NCHFP, Using Boiling Water Canners: at least 1 inch of water over jars; time from a full boil and restart if the boil stops; lift jars upright with a jar lifter onto a towel; cool 12 to 24 hours undisturbed; unsealed jars refrigerated or reprocessed. Confirmed.
   - NCHFP, Identifying and Handling Spoiled Canned Food: never taste from an unsealed or spoiled jar; treat suspect low-acid jars as holding botulinum toxin; sealed jars bagged, leaking jars detoxified, gloves and bleach clean-up. Confirmed; the ladder rightly leaves disposal to an adult.
   - NCHFP, Find Your Elevation; How do I dry?; Connect With Local Experts (dial-gauge testing at extension offices): pages resolve and support the rung text.
   - Clemson HGIC, Drying Fruits: ascorbic acid or lemon juice dip for light fruit, dryness test, condition 7 to 10 days shaking daily. Confirms rung 2.
   - Utah State University Extension, Master Food Preserver: Preserve the Harvest online series includes pressure canning and dehydrating; volunteer path after the course. Confirmed.
5. **Originality.** Can-dos and body text are First Rungs' own words; NCHFP facts are restated, not copied. No merit badge titles used.

## Points checked hardest
- **The core rules are right.** Tested recipes only (NCHFP, USDA guide, So Easy to Preserve, extension) on every canning rung and in scope; low-acid foods only in a pressure canner (rungs 3, 4, 5); oven, open-kettle, microwave, dishwasher and dry canning named as unsafe; elevation for time (rung 3) and pressure (rung 5); headspace, rim wiping and fingertip-tight bands; seal checks after a day; refrigerator pickles kept refrigerated and not called canned; meat jerky and meat, poultry and fish canning left out of the ladder (jerky's added heating step is stated correctly, without a recipe). Inversion canning is not taught anywhere.
- **Pressure canning steps now match NCHFP exactly.** The draft omitted restarting the time after a pressure drop (it was only in Not yet), the wait after zero before opening, and the "more than 2 lb off" replacement rule. Added.
- **Unsealed jar rule was ambiguous.** Rung 4 head-1 and its mentor check could be read as "refrigerate and use any unsealed jar". NCHFP allows that only for a jar that fails to seal after processing; a jar found unsealed in storage is never tasted. Reworded to separate the two.
- **counts_toward is honest.** Culinary Arts 10: read the recipe through and gather (1-hands-2), no-cook dish from a recipe (refrigerator pickles), measure dry and liquid with cups and spoons (vinegar, water, salt, sugar), clean-up (1-hands-3, same wording), make food for someone and give it (4-heart-1). Nutrition 10: missing food group (4-head-3), two-group snack (2-hands-3), rinse fruit (1-hands-1), taste and describe a new food (2-heart-1). Both parents are live. Culinary Arts 15 is correctly not claimed (no chef's knife, no pan-cooking).
- **Both gates against Culinary Arts 15.** Rung 3 matches it in form (several watched sessions, mentor signs off, small-burn first aid, ask when unsure, adult moves the full canner). Rung 5 is stricter, with an adult beside the learner for every batch and no solo pressure canning on this ladder; that is right for botulism risk. Both are in the side file with options and a recommendation; review agrees with (a) on each.

## Findings, ranked
1. **Pressure canning steps incomplete (fixed).** Restart-the-time rule and wait-before-opening added to rung 5 hands-1 and What it looks like; force-opening a lid and opening the vent early added to Not yet; gauge replacement and retest-after-drop added to the safety line.
2. **Unsealed-jar ambiguity at rung 4 (fixed).** Can-do and mentor check now separate a freshly unsealed jar from a doubtful stored jar.
3. **Rung 5 Safety body contradicted the gate (fixed).** It said the adult stands beside the learner "until" a mentor has watched several batches, while the safety entry and side file say every batch at this rung. Now consistent.
4. **Rung 3 inconsistency and undefined qualified adult (fixed).** Summary said "without an adult beside them" while the gate is "in the kitchen"; qualified adult now defined as a parent or other adult who has canned by tested recipes before. Restart-if-the-boil-stops added to hands-2 and Not yet.
5. **Minor, not changed.** Atmospheric steam canners (NCHFP now allows some with controls) are not mentioned; leaving them out is the cautious choice. Culinary Arts 10 hands-1 says "on their own" while rung 1 keeps knife work with an adult; the learner may cut with a table or paring knife per Knife Skills, so the claim holds.

## Fixes made
- `ladders/food-preservation/rungs/pressure-canning-gate.md`: hands-1 text, safety line for the dial gauge, What it looks like, Not yet, Safety section.
- `ladders/food-preservation/rungs/preserving-the-harvest.md`: head-1 text and mentor check.
- `ladders/food-preservation/rungs/water-bath-gate.md`: Summary, hands-2 text, Not yet, qualified adult defined in Safety.
- `docs/dossiers/food-preservation.md`: notes that the elevation, venting, cool-down and dial-gauge points were confirmed in review.
- Side file: PR number and review notes on both Held-for-Jordan entries.

## Unverified (not opened in review)
- https://nchfp.uga.edu/how/freeze
- https://nchfp.uga.edu/how/make-jam-jelly
- https://nchfp.uga.edu/how/ferment
- https://nchfp.uga.edu/resources/category/usda-guide and https://nchfp.uga.edu/resources/entry/guide-part-4-vegetables-and-vegetable-products (opened by the drafter)
- https://nchfp.uga.edu/resources/entry/so-easy-to-preserve and https://nchfp.uga.edu/how/can (opened by the drafter)
- https://4h.extension.wisc.edu/opportunities/projects/family-home-health/food-and-nutrition-project/
- https://extension.oregonstate.edu/4h/family-consumer-science-projects, https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety, https://www.redcross.org/take-a-class/first-aid/first-aid-training/first-aid-online (checked on live ladders)

## Ready to merge
Yes, as a Draft. Both Safety Gates wait on Jordan through the side file; as with earlier drafts, a pending gate does not block merging. Before promotion beyond Draft, an extension food safety specialist or Master Food Preserver should review it, as the changelog says.
