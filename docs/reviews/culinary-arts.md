# Review: Culinary Arts 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #27, branch `ladder/culinary-arts`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (9 ladders, all pass), `node site/build.mjs` (9 ladders, 78 rung pages) all pass, before and after fixes.
2. **Format.** Twelve rungs (every multiple of 10 plus 15), 62 can-dos, 4 to 6 per rung, head, hands and heart on every rung. IDs follow `culinary-arts-<rung>-<facet>-<n>` (plain id, since no skill ladder holds the name). Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "children" or borrowed brand words; "kids" rule respected. No kid data. Founding maintainer credit matches the other ladders.
3. **Links.** All 39 URLs checked. 32 return 200. Open Library IDs confirmed by its API (all titles match). scouting.org, dol.gov, foodsafety.gov, mass.gov and prla.org return 403 to scripts and harvardonline 429; scouting.org, dol.gov and prla.org opened and confirmed by fetch.
4. **Sources spot-checked.** ACF Certified Sous Chef (two years supervising a shift or station; five routes including associate degree plus three years, or the 4,000-hour ACFEF apprenticeship; 30-hour nutrition, food safety and supervisory management courses): confirmed. ACF Certified Culinarian (associate degree or ACFEF apprenticeship qualifies with no work experience): confirmed. ProStart (two-year high school program; certificate needs two national exams and 400 mentored work hours): confirmed via PRLA. Wisconsin 4-H Cooking 101 to 401 topics: confirmed. Cooking merit badge (first aid for cuts and burns, cross-contamination, allergen labels, home meals, camp meals for a patrol of up to eight, trail meals): confirmed. DOL Fact Sheet #58 (younger workers barred from power slicers, grinders, choppers, mixers; fryers only with automatic baskets; meat saws and commercial mixers barred for all minors): confirmed and accurately reflected without stating ages. chooserestaurants.org could not be fetched in this run (permission timeout); it resolves (200).
5. **Originality.** Can-dos, summaries and pages are First Rungs' own wording. No merit badge, 4-H, ACF or CIA text is reused; sources are cited, not paraphrased line by line.
6. **Automation check.** Sound: rung 80 corrects a software or AI prep forecast; rung 100 judges a costed menu draft from a cook, software or AI. Tasting, rescuing, training and leading stay human.

## Points checked hardest
- **Version (fixed).** Shipped as 0.1.0; PACKET gives `version: 1.0.0` for a first release (as RC Airplane Flying and Smoothie Making). Set to 1.0.0 in ladder.yaml, CHANGELOG, dossier, LOG and QUEUE.
- **Rung 50 = ServSafe Food Handler and ProStart (partly fixed).** ProStart's Certificate of Achievement at 50 fits well: two years of high school culinary training, national exams and 400 mentored hours line up with stocks, sauces, methods, knife cuts and frying under direction. ServSafe Food Handler does not: it is a short course with no prerequisite whose content (hygiene, cross-contact, cooking, cooling and holding temperatures) is what rungs 20 to 40 already ask. Moved to rung 40 as "food-safety knowledge only", with a note that most kitchens ask for it before a cook starts, which rung 50 assumes. Rung 50 Evidence now names ProStart or a culinary program's equivalent.
- **Is the top half reachable?** Yes, on the trades scale. 100 is a highly capable 24-year-old, and a sous chef at that point is realistic (associate degree at about 20, three years' cooking, two supervising). Rungs 60 to 100 need real service, which is right for a trade, but they do not need a paid job: ProStart work hours, ACFEF apprenticeships and culinary school externships are all routes. Rung 60 Evidence now says the kitchen can be a restaurant, a school-run or community restaurant, a camp or hotel dining room, or a catering or banquet crew. Consistent with Leadership placing a strong youth leader at 50 to 55.
- **Cooking merit badge at 40 above all 4-H Cooking (10 to 30): fair.** The badge asks for a planned shopping list with costs, at least five cooking methods, camp meals for a patrol of up to eight and trail meals over a fire or stove. 4-H 301 and 401 add bread, grilling, herbs and spices, other cuisines and pastry, but stay at household scale; much of 401 belongs to Baking and Pastry. Rung 40's "group of eight or more" is a step past the badge's "up to eight"; both are proposals, so fine. Noted (fixed by note) that 4-H Cooking 101 includes adult-helped browning and baking, so it reaches into the rung 15 gate rather than sitting wholly at the no-heat rung 10.
- **CC and associate degree at 70, completed apprenticeship at 90: sound.** CC is open to associate graduates and ACFEF apprentices with no further experience, so it marks the same point as graduation. A three-year registered apprenticeship (New York outline, about 6,000 hours with supervisory work processes) is clearly past that, and still short of CSC's two years supervising, so 90 is right.
- **Knife, heat and allergen safety.** Knife and stove gated at 15; blender at 10; oven at 30; camp stoves and fuel at 40; hot oil and fast knife work at 50; commercial power equipment pointed to federal youth-labor rules at 60 and 70; responsibility for others' safety at 90 and 100. Allergens were taught (30, 50) and handled at service level (90), but rung 40, the first time a kid cooks for a group, had no allergen safety line. Fixed: safety entry on 40 hands-1 (ask every guest beforehand, keep allergen-free portions and tools apart, serious allergies confirmed with the guest or their adult), matching Smoothie Making rung 3.
- **Rung 15 Safety Gate in FOR-JORDAN.md (added).** It was missing. Added under Safety Gates with three options and a recommendation (approve as written).
- **Smoothie Making counts toward rung 10: confirmed.** Culinary rung 10 is no-heat, no-knife: read and gather a recipe, make a no-cook dish (a smoothie is named), measure, clean up, serve someone, with the blender safety line. Smoothie Making's top rung covers all of it and more (allergen checks, written recipes, teaching). No change to `counts_toward` or rung 4 `next`.

## Findings, ranked
1. **Version 0.1.0 instead of 1.0.0 (fixed).**
2. **ServSafe Food Handler placed too high at 50 (fixed: moved to 40).**
3. **Rung 15 Safety Gate not in FOR-JORDAN.md (fixed).**
4. **No allergen safety at rung 40 group meals (fixed).**
5. **Top half read as paid work only (fixed by Evidence wording at 60 and a dossier note).**
6. **4-H Cooking 101 spans rung 10 and the 15 gate (fixed by crosswalk note).**
7. **Smoothie Making rung 4 lists ServSafe Food Handler as a proposal (open, for the Coordinator).** With Food Handler now at culinary 40, its listing on a skill ladder that counts toward culinary 10 is high. Suggest dropping it there or labelling it "a next step" in Smoothie Making's next minor version. Not blocking.
8. **Spelling (minor, not changed).** "neighbour" at rung 70 and "labeled" at rung 60 mix spellings; no house rule yet; leave for Brand.

## Fixes made
- `ladders/culinary-arts/ladder.yaml`: version 1.0.0; Food Handler crosswalk to rung 40 with note; 4-H 101 note; ServSafe source note.
- `ladders/culinary-arts/CHANGELOG.md`, `docs/dossiers/culinary-arts.md`: version and Food Handler placement; dossier placement note on reachability.
- `ladders/culinary-arts/rungs/040.md`: allergen safety entry; Food Handler credential.
- `ladders/culinary-arts/rungs/050.md`: Food Handler removed from credentials; summary and Evidence reworded.
- `ladders/culinary-arts/rungs/060.md`: Evidence names non-restaurant kitchens.
- `ops/FOR-JORDAN.md`: rung 15 Safety Gate.
- `ops/LOG.md`, `ops/QUEUE.md`: "needs review" replaced with this verdict.

## Ready to merge
Yes, as a Draft. The rung 15 Safety Gate waits on Jordan in `ops/FOR-JORDAN.md`; as with Skiing and Smoothie Making, gates are ratified with the ladder, so this does not block merging a draft. Finding 7 goes to the queue as a follow-up.
