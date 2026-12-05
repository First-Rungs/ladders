# Review: CPR and AED 0.1.0 (skill ladder, reference, new draft)

Independent Review (did not write the draft). Pull request #136, branch `parallel-01/cpr`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (70 ladders, all pass) and `node site/build.mjs` (70 ladders, 676 rung pages) pass before and after fixes. The branch touches only the allowed paths: `ladders/cpr/`, `docs/dossiers/cpr.md`, `ops/parallel-200/batch-01.md`, and now `docs/reviews/cpr.md`. No new icon; `icon: first-aid` exists in `icons/`.
2. **Format.** The repo's first reference skill ladder: `kind: reference`, `size: skill`, version 0.1.0, four named rungs (Hands-Only CPR; Certified CPR and AED; Basic Life Support; CPR and AED Instructor), four standards side by side (AHA, American Red Cross, HSI, National Safety Council), level names and links only, no can-dos. The light rung pages (Summary, Evidence, Safety; prerequisites, next and ways to learn; no can-dos) follow `templates/reference-ladder/`, which allows optional rung files. Each has at least two kinds of ways to learn (course, program, website). Prerequisite chain: First Aid Call for Help, rungs 1 to 4; rung 2 points on to EMS 30 and Aquatics 30, rung 3 to EMS 50.
3. **Sources opened in review (9 fetches: 8 WebFetch, 1 WebSearch; curl to outside hosts is refused by this session's proxy).**
   - AHA `cpr.heart.org/en/training-programs`: loads, but it is a workforce training page with no instructor content. Replaced (below).
   - AHA "How to Become an AHA Instructor" (found by search, then opened): a current provider card in the discipline, a Training Center, the instructor course with its monitoring portion, an instructor eCard. Confirms the rung 4 summary.
   - NSC course pages `courses/cpr-aed`, `courses/fa-cpr-aed`, `courses/basic-life-support`: all load; names shown "NSC CPR and AED Training", "NSC First Aid, CPR and AED Training", "Basic Life Support Training for Healthcare and Professional Rescuers". NSC "Training at a Glance" (reopened) gives the mapped names exactly ("NSC CPR & AED", "NSC First Aid, CPR & AED", "NSC Basic Life Support for Health Care & Professional Rescuers") and adult, child and infant coverage for all three. No NSC instructor course is listed, so leaving it unmapped is honest.
   - Red Cross Hands-Only CPR page: loads ("Hands-Only CPR for Adults").
   - HSI programs page and `hsi.com/cpr`: list "First Aid | CPR AED", "Pediatric First Aid | CPR AED", "Basic Life Support (BLS)" and "Instructor Development Course"; the brands shown are "ASHI | Medic" and EMS Safety. There is no stand-alone HSI "CPR AED" program. Fixed (below).
4. **Links.** Every new URL was opened by the drafter or in this review. Links reused unchanged from live, reviewed ladders (AHA Hands-Only CPR, Heartsaver First Aid CPR AED, BLS, CPR in Schools; Red Cross CPR, Adult and Pediatric First Aid/CPR/AED, instructor training; First Aid merit badge) were confirmed present in First Aid, Swimming, Aquatics or Medicine and not reopened: unverified here, left to the nightly link check. The drafter opened the AHA Heartsaver CPR AED, CPR and ECC Guidelines, ILCOR and Red Cross BLS pages; not reopened.
5. **Originality.** Summaries and notes are in First Rungs' own words; only level names are taken from the publishers. The First Aid merit badge is cited only as a source.
6. **Voice.** "The learner" throughout; no "kid", ages, percentages, points, Patrol Family words, hype or dates in new text.
7. **Automation check.** Sound: AEDs and dispatcher coaching are named; the person who recognises, calls, acts and later teaches stays.

## Points checked hardest
- **The build workaround renders cleanly and is schema-valid.** `site/build.mjs` matches `level_mapping.rung` to each rung file's `rung` field in the ladder's standards table and each rung's "Standards and credentials" table, so the drafter gave each skill rung file `rung: <order>` beside `slug` and `order`. In the built `ladders/cpr/` pages there is no "[object Object]", "undefined" or "NaN"; the ladder table shows rungs 1 to 4 linked to their slug pages, and every filled cell holds the right level names. The only "no level here" cells are true gaps (HSI and NSC at rung 1, NSC at rung 4). `npm run check` validates the rung files. The build fix is a Site & Repo task, not a ruling: moved from "Held for Jordan" to "Follow-ups for the consolidation pass" in `ops/parallel-200/batch-01.md`, with the note that the `rung` lines can go once the build matches skill rungs by `order`.
- **counts_toward EMS 30 and Aquatics 30: kept, made explicit (fixed).** Neither field rung is met in full by any CPR ladder: Aquatics 30 also asks for strokes, drowning recognition and lookout work; EMS 30 asks for first aid, EMS levels and outing plans. The repo's practice, already reviewed and merged, reads counts_toward as the rung where the skill counts: Swimming and Lifesaving both count toward Aquatics 30 without supplying its CPR can-do. The CPR ladder fully meets the CPR can-do at both rungs (`aquatics-30-hands-2`; `emergency-medical-services-30-hands-1` with a combined card), and its higher levels (BLS at EMS 50, instructor at Aquatics 80) are named there only beside larger credentials, so 30 is the honest place. Rung 2's summary now says plainly which part of each field rung it meets and that both ask for more than CPR.
- **No technique anywhere.** No rates, depths, ratios, hand positions or AED steps in the ladder, rung pages or dossier; every rung says skills are learned and judged in a certified course on manikins and training AEDs.
- **Safety Gate kept for Jordan.** "Certified course only, manikin practice" is a Safety Gate in substance even with no can-dos, so it stays under Held for Jordan in the FOR-JORDAN format, follows the EMS 30 pattern it names (checked against `emergency-medical-services/rungs/030.md`), matches the rung pages, and carries the review's agreement with (a).

## Findings, ranked
1. **AHA instructor level linked to a training-programs page with no instructor content (fixed: now the AHA "How to Become an AHA Instructor" page, opened; added to sources).**
2. **HSI rung 2 level "CPR AED (adult, child and infant)" is not an HSI program name; HSI offers it only with first aid (fixed: "First Aid | CPR AED (adult, child and infant)", with the same first-aid note as the other combined courses; the standard's note says HSI names no CPR-only course).**
3. **HSI brands written as "ASHI and MEDIC First Aid"; hsi.com shows "ASHI | Medic" (fixed in the standard's name, note, source and dossier).**
4. **Rung 2 did not say that it meets only the CPR part of the two field rungs (fixed: one sentence in the summary).**
5. **Build workaround filed as a ruling for Jordan (fixed: moved to the consolidation follow-ups as a Site & Repo item).**
6. **NSC instructor level not mapped; no NSC instructor page opened by drafter or review (not blocking; honest as written).**
7. **Reused links not reopened in this review (unverified here; reused from live, reviewed ladders).**

Ready to merge as Draft once checks pass on the pull request.
