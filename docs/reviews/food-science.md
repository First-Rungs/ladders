# Review: Food Science 1.0.0 (field ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #399, branch `parallel-04/food-science`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (313 ladders, all pass) and `node site/build.mjs` (313 ladders, 2418 rung pages) pass before and after the fixes.
2. **Format.** Fifteen rungs (every multiple of 10 plus 5, 15, 25 and 35), 71 can-dos, 4 to 5 per rung, head, hands and heart on every rung. IDs follow `food-science-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). Every can-do starts with "Can" and has a mentor check. Required headings present; 3+ kinds of ways to learn on every rung. No ages, percentages, points, dates, "kid(s)", hype or Patrol Family words. Version 1.0.0, status draft.
3. **Scope.** The PR touches only `ladders/food-science/`, `docs/dossiers/food-science.md`, `docs/reviews/food-science.md` and `icons/food-science.svg`. Shared-file follow-ups are in the side file.
4. **Sources spot-checked (WebFetch).**
   - IFT, Certified Food Scientist page: "This program has been sunset", questions to the International Food Science Certification Commission; nothing about existing holders. Confirmed, and acted on (finding 1).
   - Research Chefs Association, Become a Certified Culinary Scientist: active (exam dates listed); food service experience (ACF Certified Culinarian practical, a year full-time, or 120 contact hours), a food science B.S. (or associate or coursework routes with more years), three years' full-time R&D on the B.S. route, and an exam. Used for the new rung 90 anchor.
   - National FFA, CDE Q&A, all about Food Science: objective test, team food safety audit, triangle tests, aroma identification, industry math, team product development (marketing, nutrition, pricing, production). Matches rung 50.
   - International HACCP Alliance FAQ: accredits courses and approves lead instructors; participants get a certificate of completion (optional gold seal), no expiry. Matches the rung 60 note that it shows course completion, not competence.
   - Penn State Extension, What is a PCQI?: qualification by training at least equal to an FDA-recognized standardized curriculum, or equivalent job experience; no certificate needed; FDA judges the plan. Confirmed.
   - Cornell CALS, FSMA Preventive Controls for Human Food: the FSPCA course "provides the FDA-recognized standardized curriculum necessary to become a PCQI" (about three days). Confirms the rung 70 crosswalk; the fspca.net page itself returns only metadata to the fetcher, as the drafter found.
   - IFT, undergraduate programs: list of IFT Higher Education Review Board approved programs. Confirmed.
   - Oregon State, M.S. learning outcomes: research, a defended thesis, integrity, teaching as a TA, planning trials, critical thinking about food systems. Matches rung 100.
   - NCHFP, Fermenting: recipes and guidance for sauerkraut, pickles and kombucha. Supports tested-recipe ferments at rung 25; yogurt is not on this page, so it rests on the "or a land-grant Extension service" clause, which is fine.
   - Wisconsin 4-H Food and Nutrition project: beginner to advanced levels with food safety science, bacteria growth conditions, troubleshooting and a taste-test showcase idea. Supports the 10 to 30 placement.
5. **Originality.** Can-dos and body text are First Rungs' own words. No IFT, FFA, Alliance or Oregon State text is reused; no merit badge titles.
6. **Automation check.** Sound: 50 checks a software nutrition label, 80 judges AI formulation and liking predictions against panels, 90 sets limits on tools and rejects output, 100 judges the models a program relies on.

## Points checked hardest
- **CFS sunset (decided: drop).** IFT's page confirms the sunset and says nothing about holders keeping or renewing the credential. A standard for young learners gains nothing from a credential no learner can earn, so CFS is removed from the crosswalk and from rung 90. Rung 90 is anchored by its can-dos (a launch-ready development project, a full preventive controls plan defended as an auditor would test it, mentoring) and by the RCA Certified Culinary Scientist, the active credential closest in scope, placed "about 90 to 100" with a note that it usually comes at or just past the top of the scale. CFS stays in sources only to record the sunset.
- **Rung 15: new gate or reuse? Reuse.** Culinary Arts 15 already gates stove, knives, grease fire and small-burn and cut first aid; Baking and Pastry 15 gates the oven. The allergen line is the house rule on Culinary Arts 40, Smoothie Making and Food and Nutrition; the thermometer is a skill, not a hazard. Nothing here needs a new ruling, so the rung stays (it is needed for fine grain on 0 to 30) but its text now says it applies those gates, and the Held item becomes a note.
- **Rung 35: new gate or reuse? Reuse.** Every safety element is the Chemistry 25 or Biology 35 gate word for word in substance (labels and safety data sheets, safety equipment, goggles, watched sessions, a qualified adult in the room, no lab chemicals or culturing at home, BSL-1, sealed unknown dishes). The one food-specific rule, nothing tasted at a lab bench, is an ordinary lab rule already implied by Biology 35's no-food bench, and it is a can-do (35 head-2). Rewritten as a rung that applies those gates; Held item removed.
- **Home ferments.** Rung 25 keeps to tested NCHFP or Extension recipes with an adult, never tastes doubtful food, no raw dough, and says no culturing on plates or in broths at home at any rung; canning goes to Food Preservation's gates. Correct and consistent with Biology 35 and Food Preservation.
- **Calibration.** ServSafe Food Handler at 40 matches Culinary Arts and Food Safety and Handling (counts toward Culinary 40). Rung 40's pH meter, refractometer and titration sit after the lab rung, as Chemistry 40 is high school lab work. The IFT-approved bachelor's at 70 sits a rung below Chemistry's approved bachelor's at 80; this is defensible because Food Science 60 is already upper-level food chemistry, microbiology and analysis (Chemistry 60 is first-year general chemistry), and a note now says so. 100 is a true master level (thesis M.S. plus leading an R&D or food safety program and reviewing others' studies). 90's evidence said "several years' responsible work", which a learner on the way to 100 at the scale's top age cannot have; reworded to about two years after a bachelor's, or a thesis master's in its final stage.
- **Room for Kitchen Science.** Rungs 15, 20 and 25 are all kitchen-only and reachable by a short skill ladder; the scope names the 15 to 25 target. Nothing above needs to change for it.
- **0 to 30 and zones.** Seven rungs on 0 to 30, each a real step (taste and watch, reversible change, fair test, heat and allergens, cooking chemistry, microbes and ferments, product development and taste testing). Explore 0 to 40, commit 50 to 80, master 90 to 100, as ruled.

## Findings, ranked
1. **CFS credential sunset (fixed).** Dropped from the crosswalk and rung 90; RCA Certified Culinary Scientist added at 90 with a note; sources, CHANGELOG, dossier and side file updated.
2. **Rung 15 presented as a new Safety Gate (fixed).** It reuses Culinary Arts 15 and Baking and Pastry 15; summary, safety entry, closing line, scope and side file now say so, and the Held item is removed.
3. **Rung 35 presented as a new Safety Gate (fixed).** It reuses Chemistry 25 and Biology 35; text and side file updated the same way.
4. **Rung 90 evidence out of reach at the top age (fixed).** "Several years" reworded.
5. **Bachelor's at 70 vs Chemistry at 80 (fixed by note).** Explained in the crosswalk note; an expert reviewer may still prefer 70 to 80.
6. **Minor, not changed.** The fspca.net page loads no text for fetchers; its FDA-recognized status is confirmed through Cornell CALS instead. The FDA preventive controls rule page and O*NET 19-1012.00 were unopened by the drafter and in review.

## Fixes made
- `ladders/food-science/ladder.yaml`: scope lines for rungs 15 and 35; CFS replaced by Certified Culinary Scientist in the crosswalk; sources updated; bachelor's calibration note.
- `ladders/food-science/rungs/015.md`, `rungs/035.md`: summaries, safety entries and closing lines describe reuse of the approved-pattern gates.
- `ladders/food-science/rungs/090.md`: credential and evidence.
- `ladders/food-science/CHANGELOG.md`, `docs/dossiers/food-science.md`: CFS and gate decisions.
- Side file: Held items replaced by a reuse note with PR #399; CFS follow-up rewritten; institutions line updated.

## Unverified (not opened in review)
- https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-preventive-controls-human-food
- https://www.onetonline.org/link/summary/19-1012.00
- https://www.ift.org/community/educators/ift-undergraduate-program-approval
- https://www.servsafe.com/ServSafe-Food-Handler, https://www.dol.gov/agencies/whd/fact-sheets/58-child-labor-cooking-baking, https://www.acs.org/education/policies/middle-and-high-school-chemistry/safety.html, https://www.cdc.gov/labs/bmbl/index.html (checked on live ladders)
- https://www.ffa.org/participate/awards/agriscience-fair/, https://www.fda.gov/food/retail-food-protection/fda-food-code, FDA label, allergen and claims pages, https://www.cdc.gov/food-safety/foods/no-raw-dough.html, https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety
- Ways-to-learn links reused from live ladders (YouTube channels, PhET, Science Buddies, Khan Academy, OpenStax, MIT OCW, HarvardX, Open Library, PubMed, FoodData Central, NSTA, Society for Science)

## Ready to merge
Yes, as a Draft. No Safety Gate waits on Jordan for this ladder: both finer rungs reuse approved-pattern gates. Before promotion beyond Draft, a food science faculty member and an Extension food specialist should review it, as the changelog says.
