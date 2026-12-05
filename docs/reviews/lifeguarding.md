# Review: Lifeguarding 0.1.0 (skill ladder, reference, new draft)

Independent Review (did not write the draft). Pull request #150, branch `parallel-01/lifeguarding`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (82 ladders, all pass) and `node site/build.mjs` (82 ladders) pass before and after fixes. The branch touches only the allowed paths: `ladders/lifeguarding/`, `docs/dossiers/lifeguarding.md`, `icons/lifeguarding.svg`, `ops/parallel-200/batch-01.md`, and now `docs/reviews/lifeguarding.md`.
2. **Format.** Reference skill ladder modelled on `ladders/cpr/`: `kind: reference`, `size: skill`, version 0.1.0, four named rungs (Pre-Lifeguard; Certified Pool Lifeguard; Waterfront and Open-Water Lifeguard; Lifeguard Instructor), six standards side by side, level names and links only, no can-dos. Light rung pages carry `rung: <order>`, Summary, Evidence and Safety, and three distinct kinds of ways to learn each. Chain: Swimming Lifeguard-Ready, rungs 1 to 4; rung 2 points to Aquatics 40 and EMS 30, rung 4 to Aquatics 80.
3. **Sources opened in review (14 fetches: 12 WebFetch, 2 WebSearch; curl to outside hosts is refused by this session's proxy).**
   - Red Cross Lifeguard Preparation: a preparation page with the swimming prerequisites, not a course; confirms the two-year certificate with CPR/AED for Professional Rescuers and First Aid.
   - Red Cross Lifeguard Test: loads; it describes the course's swimming prerequisite and its final skills and written tests, not entry tests alone. Link title fixed.
   - Red Cross Lifeguard Certification: loads; names Lifeguarding (including Deep Water) and its two-year certificate.
   - Red Cross Lifeguarding data sheet: core courses Aquatic Attraction Lifeguarding (the shallowest water), Lifeguarding (Including Deep Water), Shallow Water Lifeguarding, Lifeguarding Instructor; Waterfront Skills and Waterpark Skills listed as add-on modules or standalone courses.
   - Ellis ILTP page and its Lifeguard Training and Lifeguard Instructor Training class pages: all load (class tables need scripts). Course types confirmed; Shallow Water Attraction Lifeguard is a separate, newer certification for very shallow water, with state approvals still being sought.
   - Lifesaving Society Bronze Cross and National Lifeguard: both load. Bronze Cross is the prerequisite for National Lifeguard; National Lifeguard has Pool, Waterpark (after Pool), Waterfront and Surf (after Waterfront) options and a National Lifeguard Instructor level.
   - YMCA of San Francisco lifeguard page: loads; names the YMCA Lifeguard course with ASHI and AHA cards.
   - StarGuard ELITE services: names the StarGuard lifeguard program, StarGuard SURF and instructor certification in its risk prevention program, with no level names or course pages; CAMP is a conference.
   - USLA home page: lists "Junior Lifeguards" in its menu with no address shown; a search and one guessed page found no USLA page for junior lifeguards.
4. **Links.** Every ways_to_learn URL new in this ladder was opened by the drafter or in this review and loads. Links reused unchanged from live, reviewed ladders (Red Cross Lifeguarding Instructor fact sheet, Red Cross instructor training, YMCA of Greater Seattle aquatics career page, Scouting America BSA Lifeguard retirement post) were not reopened: unverified here, left to the nightly link check. The USLA Open Water Lifeguard card page was opened by the drafter, not reopened.
5. **Originality.** Summaries and notes are in First Rungs' own words; only course and level names are taken from the publishers.
6. **Voice.** "The learner" throughout; no "kid", ages, percentages, points, Patrol Family words, hype or dates in new text.
7. **Automation check.** Sound: camera drowning detection is named as an aid that codes do not let replace a guard.
8. **Icon.** Own icon, a lifeguard stand under a green umbrella; rendered at 64 and 24 px, reads clearly, house style, distinct from Lifesaving and Swimming.

## Points checked hardest
- **Aquatic Attraction Lifeguarding and Waterpark Skills at rung 2, not 3 (kept, split and noted).** Rung 3 is natural water (currents, waves, distance); waterparks and attractions are built, pool-type facilities, so rung 2 is the honest place. But the draft joined a standalone core course for the shallowest water with an add-on module in one row. Now two rows: Aquatic Attraction Lifeguarding (noted as the narrowest Red Cross course) and Waterpark Skills (noted as an add-on module, beside pool lifeguarding while Waterfront Skills sits at rung 3).
- **Red Cross Lifeguard Preparation at rung 1 (kept, made explicit).** It is a page of prerequisites, not a course or award. The Red Cross has no confirmed pre-lifeguard course page (a search for Junior Lifeguarding returned a generic lifeguard page), so this is the nearest item; the row's level name now says "not a certificate" and its note says it shows the step, not a completed level. Honest with that wording.
- **Shallow-water certificates at rung 2 (kept, noted).** Red Cross Shallow Water Lifeguarding, Aquatic Attraction Lifeguarding, the Ellis shallow water course type and Ellis Shallow Water Attraction Lifeguard each carry a note that they cover less than a deep-water certificate; rung 2's summary now says so, and its Safety section already limits shallow-water cards to shallow water.
- **Partial mapping of StarGuard and the Lifesaving Society.** Lifesaving Society: fixed, National Lifeguard Pool or Waterpark at 2, Waterfront or Surf at 3, National Lifeguard Instructor at 4, all linked to the opened National Lifeguard page; rungs 3 and 4 name them. StarGuard: only the lifeguard program is mapped, which is honest, because SURF and instructor certification have no level names on any page opened; the note now says that.
- **USLA Junior Lifeguards linked to the USLA home page (not blocking, noted).** No USLA page exists that could be found; junior lifeguard programs are run by beach agencies. The row's note now says so. A maintainer may later link one agency's program as an example.
- **Retired BSA Lifeguard in the crosswalk (kept, note tightened).** No new cards are issued; the note now says the row is only for a card not yet expired and that a lapsed holder certifies again with another agency. Same retirement post as the live Aquatics ladder.
- **YMCA Lifeguard on a YMCA of San Francisco page (not blocking).** No national YMCA course page was found by drafter or review; the page loads and names the YMCA Lifeguard course. The standard's note now says both YMCA links are single associations' pages and that the cards taught with the course differ by association.
- **Build renders the reference table cleanly.** No "[object Object]", "undefined" or "NaN" in any built `lifeguarding` page; the ladder table shows rungs 1 to 4 with each agency's levels, and "no level here" only in true gaps.
- **Calibration.** Rung 2 meets `aquatics-40-hands-1` and the card of `emergency-medical-services-30-hands-1`; the summary says both field rungs ask for more. Top at instructor, with the instructor work named at Aquatics 80. Consistent with CPR and AED, Lifesaving and Aquatics.
- **Safety Gate.** Held for Jordan in the FOR-JORDAN format, naming the Swimming and Aquatics water pattern and the CPR and AED item, matching the rung pages; review agreement with (a) added.

## Findings, ranked
1. **Red Cross Lifeguard Test link described as "what the course entry tests cover"; the page covers the swimming prerequisite and the final course tests (fixed: title corrected).**
2. **Aquatic Attraction Lifeguarding and Waterpark Skills merged in one row although one is a standalone shallow course and the other an add-on module (fixed: split, each with a note).**
3. **Shallow-water and attraction certificates at rung 2 without saying they cover less (fixed: notes on four rows and a sentence in rung 2's summary).**
4. **Lifesaving Society National Lifeguard mapped at rung 2 only; its options and instructor level are on the page (fixed: mapped at rungs 2 to 4, sources added, rung 3 and 4 summaries name them).**
5. **Rung 3 said "the pool certificate comes first", which does not hold for USLA academies or National Lifeguard Waterfront (fixed: "most learners hold a pool certificate first").**
6. **BSA Lifeguard crosswalk note did not say that no new cards are issued (fixed).**
7. **USLA Junior Lifeguards and YMCA links point to a home page and a local association page (not blocking; notes added).**
8. **StarGuard partial mapping and dossier's "camp" item, which is a conference (fixed in note and dossier; partial mapping not blocking).**
9. **Reused links not reopened in this review (unverified here; reused from live, reviewed ladders).**

Ready to merge as Draft once checks pass on the pull request.
