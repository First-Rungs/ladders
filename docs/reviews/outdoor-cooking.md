# Review: Outdoor Cooking 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft) on branch `parallel-02/outdoor-cooking`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111 pass, 0 fail), `npm run check` (all checks passed, 66 ladders) and `node site/build.mjs` (66 ladders, 660 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/outdoor-cooking/`, `docs/dossiers/outdoor-cooking.md`, `icons/outdoor-cooking.svg` and this review.
2. **Format.** Five named rungs, 29 can-dos (6, 6, 6, 5, 6), head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. IDs use the rung order (`outdoor-cooking-2-hands-1`). Body headings present. Version 1.0.0, status draft. No ages, percentages or points in rung text. ways_to_learn has three or more kinds on every rung.
3. **Voice.** "The learner" throughout; no "kid(s)", exclamation marks, emoji, hype, Patrol Family words or idiom, dates, months or years.
4. **Icon.** Own icon, correctly: the ladder counts toward Culinary Arts and feeds Wilderness Skills and belongs to neither picture (chef's hat; tent and tree). Ink line, one green idea (the flame), `<title>` is the ladder name. At 24 px the flame touched the pot and read as a small drop; redrawn with a gap and a larger flame (see Fixes). Not confusable with Culinary Arts, Wilderness Skills or Chemistry on the contact sheet.
5. **Sources.** Opened at review: University of Idaho BUL-0938 (the 4-H Dutch Oven Cooking Unit 1 manual; names lifting heavy ovens and handling hot coals, and sets a minimum age, which the crosswalk note rightly gives without a number); University of Maine Bulletin 4279 (cooler below 40 °F, the danger zone, the two-hour limit, raw meat well wrapped and sealed, handwashing, a meat thermometer, leftovers only if kept cold; it does not say "bottom of the cooler"); CPSC Portable Heaters and Camping Equipment (CO mistaken for a cold or flu; its "never" rule names heaters and lanterns in tents, campers and vehicles while sleeping, not stoves); Smokey Bear campfire safety (drown, stir, drown, feel with the back of the hand; "too hot to touch, too hot to leave"; water, bucket and shovel; existing fire rings; check restrictions first). Previously checked on live ladders (grep): Scouting America Camping (Wilderness Skills) and Cooking (Culinary Arts, Baking and Pastry) merit badge pages; FoodSafety.gov temperature chart (Culinary Arts 20) and 4 Steps (Nutrition); NPS Leave No Trace (Climbing, Wilderness Skills); Wisconsin 4-H Cooking (Baking and Pastry); Red Cross First Aid online (Culinary Arts 15); REI and America's Test Kitchen channels (Climbing, Baking and Pastry). Nothing is unverified.
6. **Originality.** Can-dos and bodies are First Rungs' own words. Merit badges appear only as cited credentials and programs with "requirements only" notes, never as rung names. The one near-quotation, Smokey Bear's "too hot to touch, too hot to leave", is now attributed.

## Points checked hardest
- **counts_toward Culinary Arts 30: agree.** Rung 5 meets each rung 30 can-do in a camp setting: a multi-day, every-meal group menu and list within a budget (30-head-1; fewer dinners than "a week", but more meals and for a larger group), allergens on labels (30-head-2), a full dinner with two or more methods (30-hands-1), leftovers cooled and reheated or thrown out (30-hands-2), cooking for others' diets (30-heart-1, via 5-head-2 and 5-heart-1). Rung 20's germs, thermometer and separation can-dos are met at rung 3. Rung 5 arguably meets all five Culinary Arts 40 can-dos too (40-hands-1 says "indoors or at camp"), but 40 is where Culinary Arts places the whole Cooking merit badge and a five-rung taster should not claim it; 30, with `next` pointing to 40, is the honest fit.
- **counts_toward Wilderness Skills 30: dropped.** Rung 5 fully meets one of rung 30's five can-dos (the stove) and two of rung 20's five (food storage, chores); it never touches tents, water treatment, navigation, weather or Leave No Trace speaking-up. Map and Compass at least meets the navigation strand that names Wilderness Skills 30; this ladder meets a side can-do of it. With `counts_toward` meaning the top rung fully meets the field rung, neither 20 nor 30 qualifies. Wilderness Skills stays in `feeds`, and rung 5's `next` now points to Wilderness Skills 20 (was 40, which a learner without Wilderness Skills 30 is not ready for).
- **Calibration.** Rung 1 is welcoming and concrete (cooler, handwashing, a no-cook meal, chores), with adults on every heat source. The steps between rungs are real: stove (2), adult-lit coals (3), Dutch oven baking (4), feeding a group (5).
- **Safety.** Every heat source has a named adult; fire building is kept off the ladder; CO, lighter fluid, put-out-cold and animal-proof storage are covered. The stove gate at rung 2 is earlier than Culinary Arts 40's camp-stove line and Wilderness Skills 30's stove can-do, but both of those keep a qualified adult present, and so does this ladder after sign-off; consistent.
- **Automation.** Menu and list apps are acknowledged; the top rung asks the learner to judge quantities, budget and allergies against a real group. Agree.

## Findings, ranked
1. Wilderness Skills 30 `counts_toward` does not meet the rule (above). Fixed: dropped; CHANGELOG and dossier updated.
2. Rung 5 `next` pointed to Wilderness Skills 40, skipping 20 and 30. Fixed: now 20.
3. CPSC `used_for` overstated the source (it names heaters and lanterns while sleeping, not stoves). Fixed in ladder.yaml and dossier: the source is cited for what it says, and the stricter no-stove-in-or-near-a-tent rule is marked as First Rungs' own. The rule itself is right and stays.
4. UMaine `used_for` claimed "sealed raw meat at the bottom"; the bulletin says wrapped and sealed only. Fixed in `used_for` and dossier; rung 1's "at the bottom" is common practice and stays.
5. Smokey Bear slogan reused unattributed on rung 3. Fixed: attributed.
6. Icon: flame touched the pot and was small at 24 px. Fixed: redrawn.

## Fixes made
All inside `ladders/outdoor-cooking/`, `docs/dossiers/outdoor-cooking.md` and `icons/outdoor-cooking.svg`, as listed above.

## Safety Gate
The proposed gate (rung 2, camp stoves and fuel) is sound, its options are real, and recommendation (a) matches the Culinary Arts rung 15 pattern and the Baking and Pastry and Robotics gates that recommend the same. Amended only to name lanterns and heaters with the CO rule and to point Jordan to the Culinary Arts 40 and Wilderness Skills 30 stove entries, so all three are ruled together.

## Follow-ups for shared files
- Catalog lists Wilderness Skills as a parent of Outdoor Cooking; consolidation should show it as related (`feeds`) only, not a counts-toward parent.
- Wilderness Skills and Culinary Arts `feeds` back-links to `outdoor-cooking` (consolidation pass).
- `brand/ICON-MAP.csv`: `outdoor-cooking,outdoor-cooking`.
- If more skills meet only one strand of a field rung, a per-strand mapping in the schema would help (already noted at Map and Compass).

## Ready to merge
Yes, as a Draft, after the fixes above. The pending Safety Gate does not block merge.
