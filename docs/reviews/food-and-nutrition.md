# Review: Food and Nutrition 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #377, branch `parallel-04/food-and-nutrition`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (298 ladders, all pass), `node site/build.mjs` (298 ladders, 2305 rung pages) all pass after the fixes.
2. **Format.** 4 named rungs, 21 can-dos (6, 5, 5, 5) after the fix. Head, hands and heart on every rung; IDs use the rung order. Every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, dates, "kid(s)" (only inside the program name Kids Eat Right), Patrol Family words or hype in rung text.
3. **Scope.** Touches only the ladder folder, its dossier, its review and its icon. Scope line sends meal plans, shopping and budgets to Meal Planning, blended drinks to Smoothie Making, knife and stove technique to Culinary Arts and nutrition science to Nutrition and Dietetics.
4. **Sources spot-checked (11 web calls).** Florida 4-H Food Challenge (teams of three or four, an assigned dish from set ingredients and equipment, judged on food safety, teamwork and time and resource management, a five-minute presentation and judges' questions; adult Team Captains coach each team): confirmed. UF/IFAS EDIS 4H440 (scorecard areas MyPlate, nutrition knowledge, preparation, safety, serving size and cost per serving; electric hot plates in the supply box): confirmed. FDA Nutrition Facts label (serving size, added sugars, sodium, fiber; compare with serving sizes matched): confirmed. FDA label claims (health, nutrient content and structure/function claims; health claims authorized by FDA, structure/function claims not pre-approved): confirmed. FDA Food Allergies (nine major allergens including sesame; "Contains" statements): confirmed. AAP HealthyChildren digital ads (influencer endorsements, commercial content in apps and advergames, teach children to think critically about ads): confirmed. realfood.gov is the 2025-2030 Dietary Guidelines and calls for avoiding highly processed food: confirmed. NEDA site is live, current, and has toolkits for parents and caregivers: confirmed. Wisconsin 4-H Food and Nutrition project (food groups, food safety, preparation, food and culture, teaching others): confirmed. Kids Eat Right: youth and family nutrition pages confirmed; see finding 4. MyPlate.gov would not load for the fetcher; news coverage (FoodNavigator, January 2026) confirms it is still online but sidelined by the new pyramid graphic.
5. **Originality.** Can-dos and examples are First Rungs' own wording. Rung 3's nutrient and label can-dos deliberately reuse the Nutrition ladder's own phrasing (our text, not a source's). No merit badge or contest title is used as a rung name.

## Points checked hardest
- **counts_toward nutrition 30: honest, after one fix.** Nutrition 30 asks for the label lines and what each tells you (rung 3 head-2), the common allergens in an ingredients list (rung 2 head-2), comparing two foods with serving sizes matched (rung 3 hands-1) and asking before sharing (rung 2 heart-1). Nutrition 10 and 20 are covered at rungs 1 and 2. Nutrition 0's "tell an adult when hungry and when full" was the one rung-0 to rung-30 can-do with no match; added as rung 1 heart-2, which also fits the ladder's no-diets stance. Nutrition 40 is not met (no day planning, budget shopping or planning for different needs), so 30 is right.
- **Overlap with Meal Planning and Smoothie Making: acceptable.** Meal Planning also reaches Nutrition 30 through labels and allergens, so both ladders share that ground; this one goes toward food safety in preparation, claims and ads, presentation and community food access, and leaves planning, shopping and budgets to Meal Planning, as its scope says. Smoothie Making overlaps only on a two-group snack.
- **Rung 2 knives and heat: reuse of the approved Culinary Arts 15 pattern, not a new gate.** The draft let a learner use "a small knife" on soft foods while also saying any sharp knife waits for an adult. A small paring knife is sharp, so the two lines conflicted; it now reads table knife only, with any sharp knife (including a paring knife), stove, oven or microwave step beside a qualified adult until Culinary Arts 15. The "What it looks like" example changed to match. Raw meat with an adult present and allergy checks with the person or their adult are ordinary safety entries, as in Meal Planning and Culinary Arts 40.
- **Rung 4 contest heat.** The Food Challenge uses electric burners; the safety entry now names them and the adult Team Captains (the draft's "team captain" could read as a youth). It points back to the Culinary Arts 15 gate. Public sampling under the organizer and health department rules and pantry work under the organization's youth volunteer rules defer to the bodies that already set them.
- **Wellbeing: a standing house rule, not a Safety Gate.** Nutrition, Smoothie Making and Meal Planning all carry the no-diets, no-weight-goals, no-calorie-counts, no-body-talk rule without a gate or a ruling, and wave-two note 8 already sets "no rung diagnoses; say where a parent goes for help". This ladder follows that: every rung's Safety section now names the learner's doctor and NEDA (rungs 2 and 4 had only the doctor), and rung 3's heart can-do asks the learner only to steer talk away and tell a trusted adult. No physical-risk step to gate.
- **Online.** Rung 3's ads, posts and AI answers follow the approved online pattern (platform rules, parent-managed account and settings, no personal details).
- **Icon.** Own icon is right (a distinct activity from Nutrition's apple). The first draft's half-divided plate read as a crosshair at 24 px and the fork ran past the padding; redrawn as a three-section plate with the green apple in one section and the fork inside the 4-unit margin. One green idea, three shapes, reads at 24 px, not confusable with Nutrition, Meal Planning or Culinary Arts.

## Findings, ranked
1. **Rung 2 "small knife" conflicted with the Culinary Arts 15 gate (fixed).** Table knife only; paring knife named as a sharp knife.
2. **Nutrition 0 hunger and fullness missing below the counted rung (fixed).** Rung 1 heart-2 added.
3. **Rung 4 "team captain" ambiguous; contest heat not named (fixed).** Adult Team Captains and electric burners named, from the Florida 4-H page and 4H440.
4. **Kids Eat Right overclaimed (fixed).** The source note said it sets the no-diets, no-body-talk stance; its page lists articles on putting health ahead of weight but states no such rule. The note now says the rule is First Rungs' own house rule.
5. **NEDA pointer missing on rungs 2 and 4 (fixed).** Now on every rung, as the side file says.
6. **MyPlate now sidelined by the 2025-2030 pyramid (noted, fixed in source note and dossier).** The five groups are unchanged, so the can-dos stand.
7. **4H440 source note thin (fixed).** Now lists the scorecard areas it actually names.

## Fixes made
- `ladders/food-and-nutrition/rungs/knows-the-food-groups.md`: heart-2 hungry/full can-do; summary.
- `ladders/food-and-nutrition/rungs/prepares-simple-dishes-safely.md`: table knife only in the gate; example; NEDA line.
- `ladders/food-and-nutrition/rungs/shares-food-knowledge.md`: adult Team Captains and electric burners; NEDA line.
- `ladders/food-and-nutrition/ladder.yaml`: Kids Eat Right, MyPlate, Food Challenge and 4H440 source notes.
- `docs/dossiers/food-and-nutrition.md`: Nutrition 0 coverage, table knife, Kids Eat Right, MyPlate and Team Captain lines.
- `icons/food-and-nutrition.svg`: redrawn for 24 px and padding.
- Side file: both Held items taken out of Held (reuse of the Culinary Arts 15 gate and of the standing wellbeing rule).

## Unverified
Not opened in this review: MyPlate.gov (fetch refused; status from news coverage), FoodSafety.gov 4 Steps (two-hour and one-hour rules confirmed in the Meal Planning review), Feeding America, 4-h.org, Wisconsin 4-H Cooking Project Curriculum, America's Test Kitchen YouTube, Open Library entries for Gregory, the Terrible Eater and The Omnivore's Dilemma: Young Readers Edition.

## Ready to merge
Yes, as a Draft. No new Safety Gate and nothing held for Jordan: the knife and heat rule reuses the Culinary Arts 15 gate, and the wellbeing rule is the house rule already used by Nutrition, Smoothie Making and Meal Planning. Follow-ups (in the side file): list Food and Nutrition on the Nutrition parent, ICON-MAP row, institutions row for the 4-H Food Challenge.
