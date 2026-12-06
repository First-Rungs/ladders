# Review: Allied Health Technology 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft) on branch `parallel-02/allied-health-technology`.

**Verdict: PASS WITH FIXES** (as a draft). One catalog follow-up for the coordinator (two out-of-scope careers in the O*NET basis); the rung 50 Safety Gate is held for Jordan.

## Checks
1. **Build and tests.** `npm test`, `npm run check` (398 ladders, all pass) and `node site/build.mjs` (3010 rung pages) pass before and after fixes. The only test failure is the expected stale `api/_ladders.js` from the new catalog row; it is restored and not committed (the coordinator regenerates it when landing).
2. **Diff.** `ladders/allied-health-technology/`, `docs/dossiers/allied-health-technology.md`, `icons/allied-health-technology.svg`, this review, and one added line in `catalog/catalog.csv`, identical to the wave-three row file. Nothing else.
3. **Format.** Fourteen rungs (0 to 100 by tens plus 5, 15, 25), 64 can-dos, 4 to 6 per rung, head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check; IDs follow `allied-health-technology-<rung>-<facet>-<n>`; version 1.0.0, status draft; body headings present; ways_to_learn has three or more kinds on every rung. No ages, percentages, points, dates, "kid(s)", hype, exclamation marks or Patrol Family words.
4. **Icon.** ECG trace on a monitor; ink stroke 2.25 on a 48 canvas, one Rung Green idea (the trace), `<title>` present. Follows `brand/ICONS.md`. ICON-MAP row is a coordinator follow-up.
5. **Sources opened (WebFetch).**
   - CCI, Certified Cardiographic Technician: high school diploma plus one of three pathways (training program, work in the field, or a science degree). Matches the rung 50 crosswalk note.
   - HSPA, Become certified: CRCST needs 400 hands-on hours; the exam may be taken first with provisional status, which lapses if the hours are not documented in time; CIS and CHL need a current CRCST. Matches rungs 50 and 90.
   - NBRC, Examinations: TMC leads to CRT and RRT, Clinical Simulation to RRT; ACCS, NPS and SDS specialty exams. Matches rungs 70 and 90.
   - US DOL WHD Fact Sheet 43: HO 6 (radioactive substances and ionizing radiation) and HO 7 (power-driven hoisting apparatus) as the ladder uses them; it does not mention patient lifts.
   - US DOL WHD Field Assistance Bulletin 2011-3 (found by the review): power-driven patient lifts are hoisting apparatus under HO 7; the enforcement policy covers only minors who have finished nurse aide training and assist as the junior member of a trained, adult-led team, never alone. Added as a source and named on rungs 40 to 100.
   - Previously checked on live ladders (Nursing, EMS, First Aid, CPR): AHA Heartsaver and BLS, Red Cross first aid, 29 CFR 1910.1030, HHS HIPAA, CDC hand hygiene, CAAHEP search, HOSA, Exploring, Health Care Professions merit badge, OpenStax, MedlinePlus.
   - **Unverified** by this review (the drafter opened them; labels only): NBSTSA CST eligibility, CCI RCIS, BRPT, ABRET, ABCP, AHIMA certifications overview, KidsHealth.
6. **Originality.** Can-dos and pages are First Rungs' own words; no credentialing-body, HOSA or merit badge text reused. The merit badge appears only as a labelled crosswalk at 30, never as First Rungs' own.
7. **Automation check.** Sound throughout: rung 15 checks a home device by hand, 60 explains why a person checks automated interpretations, 80 judges alarms and interpretations, 90 evaluates AI tools, 100 decides their use and sign-off. Rung 50's health information task was reframed from coding toward checking software-suggested codes.

## Points checked hardest
- **No procedure taught.** Confirmed on all fourteen pages: clinical tasks are always "as their training covered" or "the program's core procedures", checked by the program or supervisor; no technique, setting, range or dose appears.
- **Rung 50 Safety Gate.** Rightly the first page with patients or used instruments, and it matches the Nursing, EMS and Medicine rung 50 pattern (formal training, credential as the issuer allows, BLS, employer bloodborne pathogens training, work only within the role under a supervisor, ages left to states and employers). Agree with (a). (b) would shut out the CRCST's provisional route, which HSPA itself allows, and employer-trained entry roles that already sit under supervision. (c) adds an age rule the ladder otherwise leaves to states and employers and would push the ECG route past 60.
- **Youth labor.** HO 6 and HO 7 named on 40 to 100. The draft said the employer decides whether a patient lift falls under HO 7; the WHD bulletin says it does. Fixed.
- **Calibration.** Against Nursing and EMS: first aid and CPR certificate at 30, watching-only shadowing and manikin practice at 40, first credentialed hands-on role with BLS at 50, accredited program at 60, registry credential and license at 70, master's-level practice at 100, consistent with the licensed-fields ruling. Rungs 0 to 25 are concrete, safe at home or school, and each is a real step (name the roles, count a pulse, model the lungs, doubt a device, read words and a strip, clean technique).
- **who_masters.** Habits come from the distinctive column (Cooperation, Attention to Detail, Cautiousness, Integrity, Humility), strongest first by impact; Dependability is skipped as generic, as `docs/WHO-MASTERS.md` allows, in favour of distinctive Humility. Plain names match `catalog/work-styles.csv`; "tend to" language; no gift words; every habit names real rungs. Basis is onet-careers, release 31.0, with the eleven careers that have data, matching the field-traits line.

## Findings, ranked
1. **Patient lifts under HO 7 stated as uncertain (fixed).** Rungs 40 to 100 now say the Department counts power-driven patient lifts as hoisting apparatus, that a minor never runs one alone, and that the enforcement policy (FAB 2011-3) covers only a nurse-aide-trained minor assisting a trained adult. Dossier and sources updated.
2. **ECG electrodes on a classmate at 40 (fixed).** Full placement needs chest access; chest electrodes are now on manikins only, limb electrodes on a classmate who agrees.
3. **Rung 50 shut out the health information strand (fixed).** Scope and crosswalk put AHIMA's CCA at 50, but the credential can-do required a hands-on role and BLS. Now: an entry credential such as CCT or CRCST for hands-on roles or CCA for health information, with BLS for any role with patients or used instruments; the task and identity can-dos read across both.
4. **Sharps wording did not match the gate (fixed).** Rung 25 said "never below 50" while the gate text said "never"; now: below 50 never, from 50 only under the employer's sharps and exposure procedures.
5. **O*NET basis holds two out-of-scope careers (follow-up).** The coverage row's codes put 29-1071.00 Physician Assistants (excluded by the scope) and 15-1211.00 Computer Systems Analysts (the intended career is 15-1211.01 Health Informatics Specialists) into the averages. The reviewer may not change `onet_codes`; the averages and the chosen habits are still a fair picture, but the coordinator should correct the codes and regenerate the traits line.
6. **Humility habit cited rung 15, which is a caution step (fixed).** Now names rung 40 (sending any unusual strip to a qualified person), 60 and 90.

## Fixes made
- `ladders/allied-health-technology/rungs/040.md` to `100.md`: patient-lift sentence in the youth-labor paragraph.
- `rungs/040.md`: hands-1 and its safety line (chest electrodes on manikins only).
- `rungs/050.md`: hands-1, hands-2 and heart-1 open to the health information strand.
- `rungs/025.md`: sharps safety line.
- `ladder.yaml`: Humility how_it_grows; FAB 2011-3 source.
- `docs/dossiers/allied-health-technology.md` and `CHANGELOG.md`: matching notes.

## Follow-ups (shared files, coordinator)
- Done by the coordinator before landing: `catalog/catalog.csv` onet_codes now use 15-1211.01 in place of 15-1211.00 and drop 29-1071.00, and `who_masters.basis.careers` matches the regenerated field-traits line. The habits still sit among the field's strongest and most distinctive styles.
- `catalog/breadth.csv` and `catalog/field-interests.csv` rows for this field; `brand/ICON-MAP.csv` row; `api/_ladders.js` regenerated on landing.
- When Medical Imaging, Medical Laboratory Science and Medical Assisting are drafted, their scopes should name this boundary back.

## Ready to merge
Yes, as a draft, once the coordinator regenerates `api/_ladders.js`. The Safety Gate is held for Jordan and does not block the draft merge.
