# Review: Dental, Optical and Prosthetic Technology 1.0.0 (new field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #584, branch `review/dental-and-optical-technology` (from the draft commit 5eca6ef).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** origin/main merged in first with no conflicts; `node tools/ladder-ids.mjs` leaves `api/_ladders.js` unchanged (it already lists this id). `npm test` (223/223), `BASE_REF=origin/main npm run check` and `node site/build.mjs` pass before and after the fixes.
2. **Files touched.** Only this ladder's folder, dossier, review and icon, the regenerated `api/_ladders.js`, and this ladder's shared rows: one row each in `catalog/catalog.csv`, `catalog/field-traits.csv` and `catalog/field-interests.csv`; titles for 29-2081.00 and 51-9083.00 in `catalog/careers.csv`; `catalog/career-traits.csv` rows for 29-2081.00, 51-9061.00 and 51-9083.00; `catalog/career-data.csv` rows for 29-2081.00 and 51-9083.00. All are additions for the six careers (51-9081, 51-9083, 29-2081, 51-9071, 51-9061, 51-1011); no existing row changed. A scratch rerun of `tools/who-masters.mjs` (O*NET 31.0 and 30.2 in `data/onet`) and of `tools/career-data.mjs` (the `data/career-sources` branch) reproduced every one of these rows byte for byte. The Holland code RCI follows from the averaged interests (R 5.66, C 4.57, I 2.87, ahead of E 2.48).
3. **Format.** Fourteen rungs (0 to 100 by tens plus 15, 25 and 35), each with 4 or 5 can-dos, head, hands and heart present, every can-do starting with "Can" and carrying a mentor check. IDs follow the pattern. Version 1.0.0, status draft. No ages, percentages or points in rung text; no "kid" or Patrol Family words. `who_masters` has five habits with valid work-style codes that match the field-traits row (Attention to Detail, Cautiousness, Dependability, Perseverance, Integrity), framed as habits the rungs grow, with `basis: onet-careers` over the six careers.
4. **Scope.** Sound. Dental laboratory technology and ophthalmic laboratory technology and opticianry only. Artificial limbs and braces (29-2091, 51-9082) stay with Prosthetics and Orthotics, which holds those codes; care in the mouth stays with Dentistry; eye examinations with Optometry and Vision Care. The scope says plainly that "prosthetic" in the catalog name means dental prosthetics.
5. **Sources.** curl was refused by the proxy for every host (all 33 URLs returned no response), so the key pages were opened with WebFetch:
   - NBC, CDT application and exam process: three exams (written comprehensive or Recognized Graduate, written specialty, practical in the same specialty), seven specialties (ceramics, complete dentures, crown and bridge, digital workflow, implants, orthodontics, partial dentures), all passed within four years of the first. Matches the draft.
   - NBC, Recognized Graduate: for students of an NBC-recognized accredited program, taken within a year of graduation, a designation renewed yearly; it replaces the comprehensive exam only if the CDT follows within four years of graduation. The draft linked the CDT page for this; now linked to the RG page with an exact note.
   - NBC, Enhance your CDT: added specialties need the written and practical exams; it also describes CDT Technologist and Master CDT (five of seven specialties), which the draft did not map. Added.
   - ABO-NCLE Basic: ABO (eyeglasses) and NCLE (contact lenses) are separate exams; age eighteen and a diploma, no experience required. ABO-NCLE Advanced: Basic held through one three-year recertification period, experience and advanced study. Both match the draft's notes.
   - California State Board of Optometry: ABO-NCLE certification is not a license; the board registers spectacle and contact lens dispensers, who must pass the ABO-NCLE exams. This drove the calibration fix below.
   - BLS Occupational Outlook Handbook: on-the-job training is common, programs preferred, 3D printing and automated lens equipment reduce demand. Matches the automation note.
   - OSHA dentistry hazard control: covers beryllium in dental laboratories and silica; it does not mention hydrofluoric acid, which the ladder cites it for only generally.
   - QMUL MSc Dental Technology: a one-year master's for dentists, technicians and scientists covering materials, CAD-CAM, implantology, occlusion and research. A fair anchor for rung 100.
   - Unverified by review: CODA, COA, ADA careers, CDC dental infection control, NIOSH Talking Safety, DOL youth jobs, OSHA silica and outreach, Utah EHS, ACS, NIDCR, NEI, OpenStax, Khan Academy, Tinkercad, FreeCAD, HOSA, SkillsUSA, Scouting America, the O*NET summary and certification-finder links, and the ABO-NCLE "Why be certified" page. Most are already live on other ladders.
6. **Originality.** The can-dos and notes are First Rungs' own. Credential notes state facts (exam counts, windows) without reusing the boards' sentences. The Dentistry merit badge is cited as a credential and ways-to-learn item, never used as our own title.
7. **Voice.** Plain and formal. "Can take a frame measurement ... only in a program clinic" read as a limit rather than an ability; reworded.

## Calibration
- **0 to 30** is well stepped: clay tooth and handling glasses (0), naming teeth, three-view drawing and millimetre measuring (10), soap carving and focal length (15), the prescription-to-product path and 3D modelling (20), the school lab gate (25), hand wax-up and lensmeter verification (30). Nothing needs a lab before 25.
- **50, 60, 80, 90, 100** are anchored well: trainee or student in one specialty (50), graduate producing whole cases (60), advanced certification and training juniors (80), department quality and safety system (90), master-level breadth, teaching and judging evidence (100), matched to QMUL's MSc and now to Master CDT.
- **ABO and NCLE Basic (ruling).** The draft put them at 70 beside the CDT and flagged the difference from Optometry and Vision Care (50). Review moved them to 60. They are written exams open at eighteen with no experience required, like the NBC Recognized Graduate exam at 60; the CDT adds a practical exam, and a state optician license adds a license, so those two sit at 70, the base-license band the licensed-fields ruling sets. Where a state has no license, rung 70 is ABO and NCLE certification with independent dispensing. The gap with Optometry and Vision Care narrows from twenty to ten and is explained by that ladder's base license (OD) at 80. Prosthetics and Orthotics' technician certification at 70 agrees with the CDT at 70.
- **First job.** Rung 50 already describes a paid trainee doing routine cases under a technician's check, so review added `workforce_entry` at 50 (dental laboratory trainee, optical laboratory trainee; method rung-text).

## Findings, ranked
1. **ABO and NCLE Basic placed at the base-license rung (fixed).** Moved to 60; rung 70's credential can-do, evidence and credentials now name the CDT or the state license.
2. **Recognized Graduate described loosely and linked to the wrong page (fixed).** Now the RG page, with eligibility and the four-year condition.
3. **NBC's higher designations missing (fixed).** CDT Technologist at 80 and Master CDT at 100 added to the crosswalk and the rung pages.
4. **Beryllium and hydrofluoric acid line (fixed).** "Stay with the instructor" now says the instructor alone does them while the learner is a minor, recommends keeping teaching labs free of beryllium alloys, and requires calcium gluconate gel and an emergency plan wherever hydrofluoric acid is used.
5. **Small fixes.** Rung 15 focal-length can-do now says never to point the lens at the sun; rung 50 fitting can-do reworded and requires the supervising optician to be present; CHANGELOG said who_masters averaged two careers, it averages six.
6. **Not blocking.** The catalog name keeps "Prosthetic", which the scope must explain; a breadth row and ICON-MAP row are still to add; Dispensing Opticians (29-2081) sits in Optometry and Vision Care's catalog row, not this one.

## Fixes made
- `ladder.yaml`: crosswalk (RG at 60 with the RG URL, ABO and NCLE Basic at 60, state license note, CDT Technologist at 80, Master CDT at 100), scope sentence on rung 70, source notes and an RG source, `workforce_entry`.
- `rungs/015.md`, `050.md`, `060.md`, `070.md`, `080.md`, `100.md`: text and credentials as above; `rungs/035.md`, `040.md`, `050.md`: gate wording.
- `CHANGELOG.md` and `docs/dossiers/dental-and-optical-technology.md`: corrected and brought in line; the dossier lists what review opened.

## Safety Gate note
- **Rung 25, school lab work (Chemistry 25 pattern).** Agree with approving as written: a qualified instructor's walk-through and watched sign-off, lab work only in a school or program lab with a qualified adult present while a minor, and nothing hazardous at home at any rung.
- **Rung 35, tools, heat and chemicals (Robotics 35 and Chemistry 25 patterns).** Agree with approving, with review's tightened line: casting, burnout, porcelain furnaces, hydrofluoric acid etching and beryllium alloys are done only by the instructor while the learner is a minor. OSHA's dental-lab beryllium guidance supports keeping those alloys out of teaching labs.
- **Rungs 50 to 70, work with patients (new pattern, close to Nursing 65 and EMS 50).** Agree with approving as written: never in anyone's mouth at any rung; eyewear measured, fitted or adjusted on a person only in a program clinic or optical shop under a licensed or certified optician, optometrist or ophthalmologist, with consent (the rung 50 can-do now also asks for the supervisor to be present); contact lenses never fitted outside that supervision; state rules and youth employment law apply.

## Ready to merge
Yes, as a Draft, with the three gates and the ABO calibration ruling pending with Jordan.
