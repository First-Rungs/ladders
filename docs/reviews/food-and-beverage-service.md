# Review: Food and Beverage Service 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review for the career gaps stream (did not write the draft). Pull request #802, branch `gaps/food-and-beverage-service`. Career gaps queue item G1. Hospitality & tourism. Rungs 0 to 100 by tens, 44 can-dos.

**Verdict: PASS WITH FIXES** (as a Draft). Rungs 90 and 100 were set too high and are recalibrated; the catalog row now lists every career the ladder maps. Two new Safety Gates are held for Jordan and do not block a Draft.

## Checks
1. **Queue line.** G1 allows a new id or widening `hospitality-management`. The builder chose a new id and says why in scope and CHANGELOG (front-of-house service is its own working life; management stays with Hospitality and Food Service Management). Easy to undo; agreed.
2. **Careers mapped (docs/coverage/career-gaps.md).** All five careers listed for this candidate (Fast Food and Counter Workers; Waiters and Waitresses; Hosts and Hostesses; Dining Room and Cafeteria Attendants and Bartender Helpers; Food Servers, Nonrestaurant) now carry `food-and-beverage-service` in `live_ladders`, status covered, fit direct. Baristas and Bartenders also move to this ladder first, with Culinary Arts second; reasonable. Dishwashers and "Food Preparation and Serving Related Workers, All Other" stay with Culinary Arts (partial), which fits kitchen support.
3. **Format.** Every rung 0 to 100 has a file; 3 to 6 can-dos with head, hands and heart; IDs follow the pattern; every can-do starts with "Can" and has a mentor check; required headings present; three or more kinds of ways to learn per rung. Rung 0 and 100 titles follow the 6 Dec ruling. No ages, percentages, "kid"/"kids", borrowed idiom or hype.
4. **Catalog rows.** Catalog, breadth (30/30, between Culinary Arts and Retail and Customer Service), field-interests (RCS, six careers), field-riasec, field-traits, careers, career-interests and career-traits rows present. who_masters uses `onet-careers` with the same six careers; habits are framed as practised, with rung references that match the rung text.
5. **First job.** `workforce_entry` at 30 (busser, host, counter worker) matches the rung text and the BLS entry description.
6. **Links.** Checked by curl: ServSafe (four pages), ProStart, SCA education, WSET qualifications, FDA Food Code, FARE, O*NET 35-3031.00, 4-H, Emily Post and the two Open Library works (titles confirmed through the Open Library API) all resolve. BLS, CDC, DOL, YouthRules!, FoodSafety.gov and the Court of Master Sommeliers return 403 to curl (bot blocking); they are long-standing official URLs, several already live in other ladders, and are marked unverified here. No web searches.

## Calibration
- **Rung 90 was too high (fixed).** "Directs service across several restaurants through their managers" is a director-of-operations role after many years. Now: directs service in a large or celebrated dining room through its captains and floor managers, and develops them. Advanced Sommelier removed from 90; evidence names Certified Sommelier, WSET Level 3 or equal.
- **Rung 100 was too high (fixed).** The Master Sommelier diploma is held by a few hundred people worldwide, mostly well past their mid-twenties, and a curriculum used across a hospitality school is a career's work. Now: director of service for a celebrated restaurant who writes its service curriculum, trains the captains who teach it and runs its beverage program, with Advanced Sommelier, the WSET Level 4 Diploma in Wines or a master's degree in hospitality management. Master Sommelier and directing a restaurant group move to "Beyond 100" in scope.
- **0 to 80** are realistic and evenly spaced: family meal (0, 10), community meal with an adult in charge (20), first supervised shifts with a food handler card (30), a section (40), every station and training a new hire (50), lead server and banquets (60), person in charge with the food protection manager credential and Certified Sommelier (70), service design (80).
- **Neighbours.** Culinary Arts covers the kitchen; Hospitality and Food Service Management (catalogued, not live) the business. Scope keeps can-dos out of both lanes.

## Automation
Ordering kiosks and AI reservation tools take routine steps. Rung 70 hands-2 reviews system reports and changes service; rung 80 heart-1 decides where screens help and where a person serves. No can-do asks for work a screen now does routinely.

## Safety
- 20-hands-1 applies the ratified Community Volunteering gate and the Culinary Arts rung 15 heat pattern; not new.
- **New, held for Jordan (already in ops/FOR-JORDAN.md):** 30-hands-1 (first food service shifts: training first, a named supervisor, youth-labor rules, no slicers or fryers unless trained and allowed) and 50-hands-1 (alcohol only where state law allows, after responsible beverage service training, a manager on duty). Both are sound and defer to the law and employer, following Wood Products Manufacturing 45. Gates are ratified with the ladder, so they do not block the Draft.

## Originality
Can-dos, summaries and examples are First Rungs' own words. ServSafe, ProStart, SCA, WSET and the Court are named as issuers and linked; none of their text is reused.

## Fixes made
- `ladder.yaml`: scope calibration and Beyond 100; crosswalk (Advanced Sommelier moved from 90 to 100 with the WSET Diploma or a master's; Master Sommelier past 100); source note.
- `rungs/090.md`: title, head-1, hands-1 and its check, summary, example, evidence; credential removed.
- `rungs/100.md`: hands-2 wording, credential, summary, example, evidence.
- `catalog/catalog.csv`: onet_codes now list 35-9011.00, 35-3041.00, 35-3023.01 and 35-3011.00, the other careers the ladder maps.
- `CHANGELOG.md` and the dossier updated.

## Ready to merge
Yes, as a Draft, after the checks pass. Two new Safety Gates held for Jordan.
