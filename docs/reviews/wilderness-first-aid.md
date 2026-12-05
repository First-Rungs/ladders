# Review: Wilderness First Aid 0.1.0 (skill ladder, reference, new draft)

Independent Review (did not write the draft). Pull request #380, branch `parallel-01/wilderness-first-aid`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (all pass) and `node site/build.mjs` pass before and after fixes. The branch touches only the allowed paths: `ladders/wilderness-first-aid/`, `docs/dossiers/wilderness-first-aid.md`, `ops/parallel-200/batch-01.md`, and now `docs/reviews/wilderness-first-aid.md`. No new icon; `icon: first-aid` exists in `icons/`.
2. **Format.** Reference skill ladder in the `cpr` and `lifeguarding` format: `kind: reference`, `size: skill`, version 0.1.0, four named rungs (Wilderness First Aid; Wilderness Advanced First Aid; Wilderness First Responder; Wilderness EMT), four providers side by side (NOLS, WMA, SOLO, American Red Cross), level names and links only, no can-dos. Light rung pages (Summary, Evidence, Safety) carry `rung: <order>` for the build, as in `cpr`. Prerequisite chain: First Aid Certified First Aid, CPR and AED, then rungs 1 to 4; next links to Wilderness Skills 60 and 70 and EMS 60. Built pages show no "[object Object]", "undefined" or "NaN"; the standards table fills rung 2 for all three schools after the fix.
3. **Sources opened in review (14 web calls: 11 WebFetch, 1 of them blocked by the site's robots rule; 3 WebSearch; curl to outside hosts is refused by this session's proxy).**
   - NOLS WFA (`courses/wm/wilderness-first-aid-wfa/`): loads; about two days, two-year certificate, no prerequisite; minimum age left to policy.
   - NOLS WFR: loads; about nine to ten days, two-year certificate.
   - NOLS Wilderness Advanced First Aid (WAFA), found by search: loads; about four days; can recertify the responder course. The draft said NOLS has no course at this level. Fixed (below).
   - WMA Wilderness Advanced First Aid (`?p=24730`), found by search: loads; about four days in person in the US; suggests the responder course as the next step.
   - WMA Standard Courses (`?p=7`): loads; lists WFA, WAFA, a WAFA-to-WFR bridge, WFR in several formats, a Wilderness EMS Upgrade and Wilderness Advanced Life Support. No per-course URLs on the page.
   - WMA `courses/standard/wilderness-first-responder/`: could not be opened (robots rule); a search found only dated course listings, no stable WFR description page. Replaced by the Standard Courses page.
   - SOLO WFA, AWFA and WEMT pages: all load. SOLO names its middle course "Advanced Wilderness First Aid (AWFA)", about four days; WEMT is a month-long course ending with the National Registry EMT exam, with a shorter module for EMTs already certified.
   - Red Cross Wilderness and Remote First Aid learner page (LP-00083300), found by search: loads; a learner course for settings where EMS is delayed; asks for current adult CPR and AED certification. Replaces the instructor trainer bridge link.
4. **Links.** Every ways_to_learn URL was opened by the drafter or in this review, except the NOLS book link (REI), reused unchanged from the live, reviewed First Aid ladder and not reopened (unverified here, left to the nightly link check). The NOLS WEMT page and the Red Cross instructor trainer bridge page were opened by the drafter and not reopened.
5. **Originality.** Summaries and notes are in First Rungs' own words; only course names come from the providers. The First Aid merit badge is cited only as a source.
6. **Voice.** "The learner" throughout; no "kid", ages, percentages, points, Patrol Family words, hype or dates. Course lengths appear only in words (about two days, about four days, about nine to ten days, about a month), each from a page opened in review.
7. **Automation check.** Sound: satellite messengers and telehealth are named; the person who assesses, cares for and decides to evacuate stays.

## Points checked hardest
- **counts_toward Wilderness Skills 60: kept, made explicit (fixed).** No Wilderness Skills rung has a first aid can-do that a wilderness medicine certificate meets. Rung 60's can-dos are all travel (off-trail navigation, avalanche terrain, winter camping, stream crossings, turning back); but rung 60 is the first and only rung that asks for the WFA certificate, both as a prerequisite (`first-aid` Wilderness First Aid) and in its Evidence ("an avalanche course and wilderness first aid certificate (credentialed)"), and lists NOLS and WMA WFA among its credentials. No lower Wilderness Skills rung asks for it (rungs 20 to 50 ask only that a qualified adult with first aid training is along), so there is no honest lower rung for the batch line's target. This matches the CPR reading in `docs/reviews/cpr.md`: counts_toward names the rung where the skill supplies the certificate part, and here the certificate part is the prerequisite and evidence, not a can-do, which is weaker than CPR's case but the same kind. 70 would overstate it: rung 70's injury-response can-do needs leadership the certificate does not give, and a skill ladder should not count that high. EMS was considered and not added: EMS 30 asks for a general first aid, CPR and AED card, which the First Aid ladder (this ladder's prerequisite) supplies, and a WFA certificate is not that card; WFR is not a state EMR certificate (EMS 50); the wilderness EMT's EMT credential is already reached by the next link to EMS 60. Rung 1's summary now says plainly that the certificate is the only part of Wilderness Skills 60 it meets and that the travel is learned on Wilderness Skills.
- **Unopened links (fixed).** WMA WFR now links to WMA's Standard Courses page (opened) instead of an unopened, robots-blocked URL; WMA advanced first aid now links to its own course page (opened) instead of the general course list; NOLS WFA, SOLO WFA, AWFA and WEMT opened; the Red Cross level now links to its learner page instead of the instructor trainer bridge.
- **Rung order (supported).** Every provider's lengths opened in review agree: first aid about two days (NOLS, SOLO), advanced first aid about four days (NOLS, WMA, SOLO), responder about nine to ten days (NOLS) and longer than the advanced course at WMA, which offers a bridge from advanced first aid to the responder course, wilderness EMT about a month (SOLO). Rung 2 and rung 3 summaries say this in words.
- **No technique, no ages.** No assessment, splinting, wound, medication or evacuation steps anywhere; no minimum age stated (the Red Cross and SOLO pages give some; not repeated).
- **Safety Gate for Jordan.** Kept under Held for Jordan in the FOR-JORDAN format. The rung pages' "follows the adult trip leader" became "follows the trip leader and the group's emergency plan, and gives care only up to the level of the certificate they hold": a responder or wilderness EMT is often the trip leader, and the care limit follows Wilderness Skills rung 70. The gate text matches and carries the review's agreement with (a).

## Findings, ranked
1. **NOLS Wilderness Advanced First Aid exists; the draft said NOLS has no course at this level (fixed: mapped at rung 2, added to sources and ways to learn; NOLS note, rung 2 summary and dossier corrected).**
2. **Red Cross level linked to an instructor trainer bridge page (fixed: learner page LP-00083300, opened; its CPR and AED entry requirement noted; bridge page kept as a source only for the entry courses it accepts).**
3. **WMA WFR linked to an unopened, robots-blocked URL (fixed: WMA Standard Courses page, opened, with a note).**
4. **WMA advanced first aid linked to the general course list (fixed: its own course page, opened).**
5. **SOLO's middle course written "Wilderness Advanced First Aid (AWFA)"; SOLO names it "Advanced Wilderness First Aid (AWFA)" (fixed in the standard and ways to learn).**
6. **counts_toward 60 not explained on the rung pages (fixed: rung 1 summary says it meets only the certificate part of Wilderness Skills 60; reasoning logged in the batch follow-up).**
7. **Safety line "follows the adult trip leader" did not fit the responder and EMT rungs (fixed on all four rungs, dossier and gate).**
8. **WEMT summary cited an unopened NOLS course length (fixed: SOLO's month-long course and National Registry exam, opened). NOLS mapping note rephrased to what the course title says.**
9. **WMA lists a Wilderness EMS Upgrade, not a wilderness EMT course (not blocking: named in the WMA note as unmapped).**
10. **NOLS book link (REI) reused from the First Aid ladder (unverified here).**

Ready to merge as Draft once checks pass on the pull request.
