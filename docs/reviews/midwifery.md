# Review: Midwifery 1.0.0 (new field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #539, branch `parallel-07/midwifery`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** origin/main (International Relations, #510, which adds `ops/parallel-200/wave3-batch-07.md`) merged in cleanly before the checks; `node tools/ladder-ids.mjs` leaves `api/_ladders.js` unchanged. `npm test` (0 failures), `BASE_REF=origin/main npm run check` and `node site/build.mjs` pass after the fixes. The diff against origin/main touches only the ladder folder, the dossier, this review, `icons/midwifery.svg`, the ladder's own row in `catalog/catalog.csv`, the regenerated `api/_ladders.js` and one row in `catalog/field-traits.csv`.
2. **The `catalog/field-traits.csv` row.** It is the midwifery row only (no other row added, changed or removed). Rerunning `node tools/who-masters.mjs` reproduces it byte for byte (careers 29-1161.00 and 25-1072.00; 29-1299.00 has no Work Styles data in 31.0, as the row's note says). The rerun also rewrote other fields' rows that belong to other PRs; those changes were discarded.
3. **who_masters.** Sound. Five habits drawn from the row's strongest and most distinctive styles (Empathy, Sincerity, Stress Tolerance, Leadership Orientation, Cautiousness), in First Rungs' own words, each tied to real can-dos (every rung it names was checked). No fixed-gift wording. `basis` matches the row.
4. **Format.** Fourteen rungs (0 to 100 by tens, plus 15, 25 and 65), 3 to 6 can-dos each with head, hands and heart, every can-do starting with "Can" and carrying a mentor check. IDs follow the pattern; version 1.0.0; status draft; credits read "First Rungs". Required headings present. No ages, percentages or points in rung text; "Kids" appears only in proper names (Nemours KidsHealth, SciShow Kids, Crash Course Kids), which brand/VOICE.md allows.
5. **Sources opened in review** (web fetch; nine calls in all):
   - NARM, Certification: confirms the CPM routes (Portfolio Evaluation Process, MEAC graduate, state licensed midwife, CNM or CM, UK registered midwife) and the written and skills exams. It does **not** name observe, assist and primary stages or birth counts; the ladder cited it for "the stages of supervised birth attendance at rung 65" (fixed). The drafter's note that the requirements page with counts was unpublished stands; no counts are used.
   - AMCB, Certification: ACME-accredited program, graduate degree (since 2011), active RN license for the CNM. Matches.
   - ACNM, Core Competencies for Basic Midwifery Practice: the page at midwife.org still shows the 2007 text (updated January 2008). The current revision is March 2020 (found by search; copies are hosted by universities and state agencies). The drafter's claim of "gynecologic care" is not in the served text; the ladder now cites only points common to both (fixed).
   - ACNM, Competencies for Master's Education in Midwifery (approved 2014, revised 2022): evidence, policy, quality, equity, teams, leadership, scholarship. Added as the source for 90 and 100.
   - ICM, Essential Competencies for Midwifery Practice: 2024 edition, five categories as the dossier lists. Matches.
   - NMC, Standards of proficiency for midwives: six domains, including "the midwife as colleague, scholar and leader". Matches.
   - AAP, NRP provider: blended course with hands-on simulation for professionals who care for newborns at birth. Matches.
   - **Unverified in review:** the Red Cross, AHA (Heartsaver, BLS), Scouting America, HOSA, Exploring, Explore Health Careers, OpenStax, KidsHealth, CDC, HealthyChildren.org, MedlinePlus, PubMed, YouTube and Safe Sitter links. A bulk curl link check was not permitted in this run; the drafter reports these are already live in Nursing, Medicine, Babysitting and First Aid.
6. **Originality.** Can-dos are written fresh. ICM, ACNM, NMC and NARM are cited by name and category only; no descriptor text is reused. The Health Care Professions merit badge is a crosswalk at 30, not a rung title.
7. **Calibration.** Against Nursing (CNA at 50, skills lab 60, clinical rotations 65, RN 70, master's 100) and Emergency Medical Services (EMR gate 50, paramedic 70). Midwifery has no certified hands-on role a teen can hold before a program, so the first real-client care at 65 (later than Nursing's 50) is right. Base license at 70 (CPM with a state license, or NMC registration after a bachelor's) sits at the same point in schooling as Nursing 70. CNM or CM at 100 fits the scale (a master's degree with master's-level practice), and does not conflict with Nursing placing nurse-midwifery past its own 100: that ladder measures nursing, this one measures midwifery. Rungs 0 to 30 step well (body literacy, infant care with an adult, certified first aid, childbirth education knowledge, non-clinical volunteering). Prerequisite links to `babysitting/parents-helper` and `first-aid/certified-first-aid-cpr-aed` resolve.
8. **Automation check.** Rung 100 asks the learner to judge fetal heart tracing and risk-scoring software (how tested, where it fails, who checks it). Good.

## Findings, ranked
1. **Rung 70 did not fit the United States nurse-midwife route (fixed).** The summary said a CNM-route learner "holds a registered nurse license at this point and is in a graduate midwifery program", but the rung's credential can-do needs a midwifery credential that permits practice, which on that route only comes with AMCB certification after the graduate degree. Rung 70 now names the CNM and CM credential with a state license, and the summary, scope and dossier say a newly certified CNM or CM meets 70 and reaches 100 once the practice of 80 and 90 is in place.
2. **NARM cited for something its page does not say (fixed).** The source note and rung 65's link title claimed NARM's page gave the stages of supervised birth attendance. It does not; both are corrected.
3. **ACNM Core Competencies version (fixed).** The page at the cited address shows the 2007-08 text; the current revision is March 2020. The source note says so, the unsupported "gynecologic care" claim is dropped, and ACNM's Competencies for Master's Education in Midwifery now supports rungs 90 and 100 (and replaces the older page in rung 100's ways to learn).
4. **Questionnaire and breadth rows missing (not blocking; follow-up).** No `catalog/field-interests.csv` row (the build reports midwifery left out of questionnaire matches) and no `catalog/breadth.csv` row. Drafting threads may not touch these files.
5. **Cosmetic.** Rung pages 65 to 100 end their Safety section with a double blank line. Left as is.

## Fixes made
- `ladders/midwifery/ladder.yaml`: scope sentence on the CNM and CM routes; NARM and ACNM source notes corrected; ACNM master's competencies source added.
- `rungs/070.md`: credential can-do names the CNM and CM credential; summary rewritten for the nurse-midwife route.
- `rungs/090.md`: summary allows for a learner whose route already gave a master's.
- `rungs/065.md`: NARM link retitled "Certification routes (NARM)".
- `rungs/100.md`: ways to learn points to ACNM's master's competencies.
- `docs/dossiers/midwifery.md` and `CHANGELOG.md`: record the above.

## Safety Gate
Agree with the drafter's gate at rung 65 as written: the first births a learner attends, and any hands-on care of a pregnant person or newborn, only as a student in an accredited or approved midwifery program's clinical placement, at sites it arranges, with a qualified licensed preceptor present who stays responsible, with the client's consent, and with the program, site and law setting any minimum ages. It follows the Nursing 65 clinical-rotation pattern and the Nursing, EMS and Medicine first-patient-care gates. Below it, every rung page repeats the limit; rungs 0 to 60 have only home infant care with an adult in the room, manikin CPR and BLS from certified instructors, comfort measures with people not in labour, non-clinical volunteering through a volunteer office, classmate and manikin skills under a qualified adult, and simulators. Birth doula work and informal shadowing are explicitly not a route to 65. No can-do gives a technique, dose or count.

## Ready to merge
Yes, as a Draft, with the rung 65 Safety Gate pending with Jordan.
