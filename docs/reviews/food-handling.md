# Review: Food Safety and Handling 0.1.0 (skill ladder, reference, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #182, branch `parallel-04/food-handling`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (113 ladders, all pass) and `node site/build.mjs` (113 ladders, 979 rung pages) pass before and after fixes. The built ladder page shows the standards table with no "[object Object]" or "undefined"; Food Code roles and 4-H levels land on the right rungs. The branch touches only `ladders/food-handling/`, `docs/dossiers/food-handling.md`, `icons/food-handling.svg`, and now `docs/reviews/food-handling.md`.
2. **Format.** Same shape as the live reference skill ladders CPR and AED and Lifeguarding: `kind: reference`, `size: skill`, version 0.1.0, three named rungs (Safe Food at Home; Food Handler Certificate; Certified Food Protection Manager), six standards side by side, level names and links only, no can-dos. Light rung pages (Summary, Evidence, Safety; credentials, three kinds of ways to learn each) with the `rung: <order>` build workaround, as in CPR, Lifeguarding, French and Mandarin Chinese. Chain: rung 1 points to Culinary Arts 20, rung 2 to Culinary Arts 40, rung 3 to Culinary Arts 80.
3. **Sources opened in review (12 web calls: 10 WebFetch, 2 WebSearch; curl to outside hosts is refused by this session's proxy).**
   - ANAB "Certification versus certificate": confirms ANAB accredits food handler certificate programs separately from CFP manager certification; certifications are time-limited, renewed and can be withdrawn by the certifying body, certificates belong to the learner. Matches the ladder's notes.
   - ANAB Food Protection Manager certification body directory: loads as the ANAB-CFP accreditation directory; the list of bodies does not render in a fetch, so naming none is honest.
   - FoodSafety.gov four steps: clean, separate, cook, chill; USDA, FDA and CDC as partners; managed by HHS. Matches.
   - FDA Food Code page: a model for jurisdictions, complete editions every four years, 2026 the latest. Matches.
   - FDA "Summary of Changes in the FDA Food Code 2017" (found by search): uses the defined terms "food employee" and "person in charge", and states the person in charge shall be the certified food protection manager. Confirms the role names the drafter wrote from memory; added as a source.
   - ServSafe Manager: ANAB-CFP accredited, exam given under a registered ServSafe proctor, administered by the National Restaurant Association. Matches.
   - ServSafe Manager and Food Handler difference: Manager for managers or persons in charge; Food Handler for employee-level work, ANAB accredited under ASTM 2659, with an exam. Matches.
   - ServSafe Food Handler page: returned only a site-maintenance notice (stored copy); facts confirmed through the difference page above. Link kept.
   - Wisconsin 4-H Food and Nutrition project: Beginner, Intermediate, Advanced. Food safety at Beginner; the science behind it at Intermediate; bacterial growth at Advanced. The draft put "the science" at Advanced (fixed).
   - CDC raw dough page: live, titled "Raw Flour and Dough" (link title fixed).
4. **Originality.** Summaries and notes are First Rungs' own words; only level and role names come from the publishers. No merit badge titles used.
5. **Voice and rules.** "The learner" throughout; no "kid", ages, percentages, dates, hype or Patrol Family wording. No temperature, time or procedure appears anywhere, which is the right call for food safety.

## Points checked hardest
- **counts_toward Culinary Arts 40: kept, wording made honest (fixed).** Culinary Arts 40 ("Cooks for a crew") has five can-dos: scale a recipe, cook for eight or more, cook outdoors with fuel, keep hot food hot and cold food cold while serving and say when to throw it out, lead helpers. A food safety ladder supplies only the knowledge behind the fourth. That is above the batch's usual 10 to 30 range, but it follows the parent: Culinary Arts itself lists ServSafe Food Handler at rung 40 "for food-safety knowledge only", and the merged precedent (CPR to EMS 30 and Aquatics 30, Lifeguarding to Aquatics 40) reads counts_toward as the field rung where the credential counts, not one the skill ladder meets in full. A lower rung would contradict the parent's own credential placement; a higher one (80, ServSafe Manager) would overclaim far more. The draft's rung 2 summary said the card "meets" the food-holding can-do; a card shows knowledge, while the can-do asks the learner to do it while serving a group. Rung 2's summary and the dossier now say the card supplies the knowledge and the learner still shows it in practice, and name the rest of the rung.
- **Food Code role names.** Verified on an FDA page (above). Mapping the model code by its two roles, with no course or card, is a fair way to put it in the table, and the note says so.
- **ANAB as its own standard beside ServSafe.** Correct and useful: it lets any accredited provider count without naming them.
- **Safety.** No new Safety Gate needed: a reference ladder with no can-dos, a credential that is a course and test, and rung 1 defers knives and the stove to the existing Culinary Arts rung 15 gate (checked: a qualified adult beside the learner for knives; an adult in the kitchen for the stove). Rung 2's youth-labor line describes federal and state limits without giving legal advice and matches Culinary Arts 60 and 70.
- **Icon.** Own icon (dial thermometer, green check) follows the 48-grid stroke style; reasonable, since the chef's hat is cooking, not food safety.

## Findings, ranked
1. **4-H level placement note wrong: "the science behind food safety" is the Intermediate level, not Advanced (fixed: notes moved; Advanced now notes how germs grow; standard note and dossier reworded).**
2. **Rung 2 claimed the card "meets" Culinary Arts 40's food-holding can-do (fixed: "supplies the knowledge behind"; the rest of the rung named).**
3. **Food Code role names unverified in the draft (verified; FDA 2017 summary of changes added as a source; dossier updated).**
4. **CDC link titled "Say no to raw dough"; the page is "Raw Flour and Dough" (fixed).**
5. **ServSafe Food Handler page served a maintenance notice in fetch (not blocking; facts confirmed on the ServSafe difference page; left to the nightly link check).**

## Fixes made
`ladders/food-handling/ladder.yaml` (4-H note and level notes; new FDA source), `rungs/food-handler-certificate.md` (summary), `rungs/safe-food-at-home.md` (CDC title), `docs/dossiers/food-handling.md` (role-name check, counts_toward wording, 4-H levels).

## Unverified
Not opened in this review: https://www.servsafe.com/ (home page); the ServSafe Food Handler page itself (maintenance notice only). Everything else the ladder links was opened.

## Ready to merge
Yes, as Draft, once checks pass on the pull request. No Held-for-Jordan entry; the side file's follow-ups (Culinary Arts `feeds`, ICON-MAP row, hospitality-management, the rung-page ruling, the build workaround, institutions rows) stand as written.
