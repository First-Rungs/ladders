# Review: Emergency Management 1.0.0 (new field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #224, branch `parallel-07/emergency-management`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (all pass) and `node site/build.mjs` (144 ladders) pass before and after the fixes. `api/_ladders.js` is unchanged. The diff touches only `ladders/emergency-management/`, `docs/dossiers/emergency-management.md`, `icons/emergency-management.svg` and this review.
2. **Format.** Fifteen rungs (0 to 40 every five, then 50 to 100 by tens), 66 can-dos, head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. IDs follow `emergency-management-NN-facet-n`. Version 1.0.0, status draft, credits read "First Rungs". No ages, percentages, points, "kid" or Patrol Family words in rung text; ages for volunteering are left to each organization's rules, as asked.
3. **Sources checked (WebFetch and WebSearch; the proxy refuses curl).**
   - FEMA course list and overview pages: IS-100.C, IS-120.C, IS-200.C, IS-230.E, IS-235.C, IS-700.B, IS-800.D and IS-2200 are the current versions. Confirmed.
   - FEMA's training site is now branded the National Disaster and Emergency Management University (NDEMU); course pages still credit the Emergency Management Institute as developer. The ladder's wording ("FEMA Emergency Management Institute, now part of the National Disaster and Emergency Management University") is accurate.
   - NFPA 1600: **consolidated into NFPA 1660** (Standard for Emergency, Continuity, and Crisis Management, first edition 2024, which also took in NFPA 1616 and NFPA 1620; ANSI webstore listing). The NFPA 1660 development page opens. Fixed throughout.
   - IAEM initial certification requirements: AEM needs 200 training hours, a supervisor's reference and the 120-question exam, with no degree, experience or contributions requirement; CEM in the United States adds a bachelor's degree, three years of full-time emergency management experience (two with an EM degree), verified exercise or disaster experience and six contribution categories. AEM at 90 and CEM at or after 100 are right. Notes made concrete.
   - FEMA CERT page: describes CERT and Teen CERT (custom programs for teens supporting a school's emergency operations plan). Confirmed and added at 30.
   - Red Cross Youth: K-12 and college clubs, and the Starting a Red Cross Club link, confirmed. The page gives no minimum ages, so leaving ages to the organization's rules is correct.
   - Unverified at review (taken on the drafter's fetches or reused from live ladders): Ready.gov kids pages, KidsHealth 911, Scouting America merit badge pages, the Youth Preparedness Council page, the HOSA PDF, UMBC, Red Cross first aid course and app, YouTube, Open Library, TED, NIST AI RMF.
4. **Originality.** Can-dos are written fresh. Merit badge titles appear only as credentials, never as rung titles; no requirement text is reworded.
5. **Calibration.** 0 to 30 steps well (drills, family plan, kit, alerts, written plan, ICS-100 and tabletop, CERT/Teen CERT with IS-700.B and first aid). First Aid prerequisites (call-for-help at 10, everyday-first-aid at 20, certified-first-aid-cpr-aed at 30) match that ladder's rungs. Emergency Preparedness merit badge and the Red Cross first aid certificate sit at 30, as on EMS and Nursing. `npm run calibration` flags IS-100.C (25 here, 65 on EMS) and IS-700.B (30 here, 65 on EMS); the dossier's reason holds (on EMS they ride with a licensed EMT role; here they are the learner's first field credential), so this is accepted drift. 50 (regular adult volunteer response role plus first college study), 70 (bachelor's-level planner), 90 (deputy head, AEM) and 100 (master's plus leading a program through major activations) sit well against Leadership and EMS. The skill ladders' targets (Emergency Preparedness at 15 to 20, Search and Rescue Basics at 25 to 30) fit the rungs as written.
6. **Safety.** Strong. Practice calls never dialled (10); first aid taught by a class (20); no self-deployment as a heart can-do (25); CERT hands-on skills only with program instructors under the sponsor's age and supervision rules (30); the gate at 35; exercise messaging, adult sponsor and venue permission (40); adult roles at 50; authorized officials only for public alerts (60).
7. **Automation.** 80 directs and checks AI and data tools; 100 sets rules that keep people accountable for every decision and alert.

## Findings, ranked
1. **NFPA 1600 cited as current (fixed).** It was consolidated into NFPA 1660 in 2024. Links, titles and the can-dos at 80 and 100 now name NFPA 1660 (80 notes it took in the former NFPA 1600). IDs unchanged.
2. **AEM and CEM notes vague (fixed).** Now state the checked requirements and cite IAEM's initial certification requirements page.
3. **CERT and Teen CERT named but not linked (fixed).** FEMA's CERT page, which covers Teen CERT, is added at 30 and in sources.
4. **Calibration drift on IS-100.C and IS-700.B against EMS (not blocking).** Explained in the dossier; a maintainer may later want EMS to note the earlier placement here.
5. **4-H Emergency Preparedness project not linked (not blocking).** No 4-H page could be opened; it is named in the dossier only.

## Fixes made
- `rungs/070.md`, `080.md`, `090.md`, `100.md`: NFPA 1600 page replaced by the NFPA 1660 page; can-dos at 80 and 100 name NFPA 1660.
- `rungs/030.md`: FEMA CERT (with Teen CERT) added to ways to learn.
- `ladder.yaml`: NFPA 1660 source; IAEM requirements and FEMA CERT sources added; AEM and CEM crosswalk notes made concrete.
- `docs/dossiers/emergency-management.md`: NFPA caveat resolved; review-added sources listed.

## Safety Gate
Agree with the drafter's recommendation (a) for rung 35: the first real disaster-response role only as a trained, registered member of an organization, within its minimum-age, training and supervision rules, only when assigned, never self-deployed, with youth protection in shelters and reception centers (own team, adult supervisors, never alone with an unknown adult or child, no night shifts or restricted areas unless the rules allow). It reuses the EMS 50 pattern and needs no change.

## Ready to merge
Yes, as a Draft, once Jordan rules on the rung 35 Safety Gate (or the Coordinator merges with the gate pending).
