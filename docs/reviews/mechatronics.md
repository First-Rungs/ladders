# Review: Mechatronics and Automation 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/mechatronics`, 15 Dec 2026. Queue item C14.

**Verdict: PASS WITH FIXES** (two small fixes made in the tree: a redirected Siemens source and the bachelor's degree placement; three new or adapted Safety Gates held for Jordan)

## Checks
1. **Build and checks.** `node site/build.mjs`: 657 ladders, 5278 rung pages. `npm test`: 390 tests, 390 pass, 0 fail. `npm run check`: 657 ladders, all checks passed. `node tools/internal-links.mjs`: 383,983 links on 8,446 pages, none broken. `node tools/outbound.mjs`: no third-party requests. All were run again after the fixes, and all still pass.
2. **Scope of the change.** The changes are:
   - the ladder (11 rungs, 49 can-dos), its CHANGELOG and the dossier
   - two careers rows (17-2199.05, 47-4021.00) with their career-interests rows, and one career-traits row (47-4021.00)
   - new rows in field-interests (RCI, six careers) and field-riasec
   - a rebuilt `mechatronics` row in field-traits (six careers)
   - the catalog row's note
   - coverage moves: 3 SOC, 8 ESCO, 22 apprenticeship, 6 crafts and 2 trade-school rows
   - one new FOR-JORDAN item

   Every coverage row that was changed had `mechatronics` as its planned ladder. CRLF line endings are kept in all five coverage files: the carriage-return counts match HEAD (1,482, 206, 3,044, 1,017 and 152). The other CSVs were LF and are still LF. `ops/LOG.md` was not touched.
3. **Format.** The checks below all pass:
   - Rungs 0 to 100 at every 10, with 3 to 5 can-dos per rung.
   - Head, hands and heart are on every rung.
   - IDs follow the pattern.
   - All 49 can-dos start with "Can".
   - Each can-do has a one-line mentor check, and the body lists match.
   - There are no ages, points, percentages or "kid"/"kids". The only match is the proper name "Crash Course Kids".
   - Rung 0 is "Before the first machine that moves on command", and rung 10 builds one.
   - Rung 100 is "Engineers and leads automated production systems" (six words, without "master level").
4. **Catalog rows.** All six field-interests careers have titles in careers.csv and rows in career-interests and career-traits. Elevator and Escalator Installers (47-4021.00) is marked partial, which is honest: the scope says its union apprenticeship and licenses are not mapped. SkillsUSA Mechatronics is marked direct even though skillsusa.org is not linked (403 to automated requests). That is fine for a coverage row. Instrumentation rows (NCCER, Red Seal I&C, trade-school Instrumentation and Process Control) are partial, which fits: process loops belong more to Process and Plant Operations.
5. **First job.** `workforce_entry` is at 50 (mechatronics apprentice, automation technician trainee), method `job-data`, with O*NET 17-3024.00, the RAPIDS 2014CB work process schedule and the apprenticeship finder as sources. This matches Industrial Maintenance, Welding and Process and Plant Operations, which are all at 50.
6. **who_masters.** The five habits use the plain names in catalog/work-styles.csv (1.D.1.c, 1.D.1.a, 1.D.3.a, 1.D.3.b, 1.D.3.c). They lead with the two most distinctive styles in the rebuilt field-traits row. Each `how_it_grows` line names rungs that really hold the step. The values in the summary (support, working conditions, independence) match the row. There is no fixed-gift language.
7. **Icon.** `icons/mechatronics.svg` (icons batch 7, #912) uses viewBox 0 0 48 48, ink `#14181F` at 2.25, round caps and joins, `fill="none"`, and the `<title>` "Mechatronics and Automation". It has one green idea (the gripper) and two shapes (arm on a base, gripper). It meets brand/ICONS.md and is mapped in brand/ICON-MAP.csv (`mechatronics,mechatronics`).
8. **Links.** `tools/linkcheck.mjs` was run on a copy of the ladder: 54 unique links, all resolving (after the fix). One run after the fix reported one broken link, and an immediate rerun passed with all 54 resolving. The cause was a transient proxy failure. The Siemens PDF answers 200 to curl. Before the fix the old SMSCP URL "resolved" only because it redirects (301) to Siemens's general training page, which no longer describes SMSCP. Hosts noted by the drafter as refusing automated requests (skillsusa.org, osha.gov, vexrobotics.com and others) are not linked. The Skills England ST1326 page loads with curl, but a WebFetch permission request for it timed out again this run.

## Points checked hardest
- **Calibration of 100.** At 100 the learner leads automated production systems. They decide where automation, robots and AI belong and how people check them, model a system and tune its controller to a specification, deliver a whole system from concept to handover, and train and examine apprentices. This matches the Geprüfter Industriemeister, Fachrichtung Mechatronik: system integration, costs and planning, safety, leading people and trainer aptitude. It also matches a master's graduate with a led project (KTH). The ladder follows the Industrial Maintenance precedent: a German master anchor, because the United States has no master license. 100 does not restate a neighbour's 100:
  - Manufacturing Technology 100 designs whole plants and trains plant leaders.
  - Robotics 100 is autonomous robots at research depth.
  - Industrial Maintenance 100 is maintenance and reliability strategy.

  The step sizes are even:

  | Rung | What it holds |
  |---|---|
  | 0 | notices machines that sense and move |
  | 10 | kit machine on blocks |
  | 20 | sensor, driver and motor on a battery board; syringe hydraulics |
  | 30 | team robot wiring, air diagrams, disable and vent |
  | 40 | electro-pneumatic and PLC trainers, lockout explained, NIMS Level I |
  | 50 | planted-fault troubleshooting, drives, first trainee job, PMMI first tests, SMSCP Level 1 |
  | 60 | apprentice: lockout repair, robot teach, small PLC changes, full PMMI set |
  | 70 | journey level: RAPIDS 2014 or 0167 completion, Mechatroniker final examination, ST1326, SMSCP Level 2, CCST Level 1 |
  | 80 | integrator: sizing, safety functions from a risk assessment, designed improvements, WorldSkills |
  | 90 | specifications, virtual commissioning judged against the real machine, ISA/IEC 62443, acceptance tests, CCST Level 2 |
  | 100 | master |

  Two placements were checked against the neighbours:
  - **The bachelor's degree was at 80 (fixed).** The dossier justified this as "consistent with Electrical Engineering, where the accredited bachelor's degree sits at 70 to 80". In the repo, Electrical Engineering, Electronics, Mechanical Engineering and Robotics all place the accredited bachelor's at 70. Electronics adds that an engineering technology bachelor's sits about 70 for practice. The degree is moved to 70 (see Fixes). Rung 80's summary now names a graduate "with several years of integration work" in place of "a strong graduate of a bachelor's program".
  - **SMSCP Level 3 at 90 (open, not changed).** Siemens's own overview describes all three levels as student certifications taken through partner schools, Level 3 on system design, customer requirements and project management. With the bachelor's at 70, Level 3 at 90 now looks high, and 80 is likely. The dossier already lists this as an open point. It is left for a maintainer, because it is a judgment on the credential, not a contradiction.
  - **ST1326 at 70.** The Skills England page text read with curl does not show the level. Make UK's programme list, Bedford College Group's ST1326 document and several Find an Apprenticeship listings name it Level 3. Level 3 at 70 (journey level) is plausible and matches how England's Level 3 engineering maintenance standards are used.
  - **ISA CAP Associate.** It is still unmapped, as the dossier says. Not needed for Draft.
  - **CCST.** Levels 1 and 2 at 70 and 90 (five and seven years of education and experience), with Level 3 and CAP beyond 100, are consistent with Process and Plant Operations.
- **Can-do quality.** The can-dos are concrete and observable. Head can-dos are knowledge and judgment:
  - input, controller and output
  - what each sensor misses
  - PLC scan and ladder logic
  - kinds of hazardous energy
  - drives
  - failure modes of network and safety parts
  - checking suggested code
  - sizing
  - safety functions from a risk assessment
  - specifications
  - judging simulations
  - deciding where automation belongs
  - modelling and control

  Heart can-dos are genuine:
  - fingers clear and telling an adult
  - checking before power-on
  - changing one thing at a time
  - disabling and venting every time
  - stopping to ask
  - honest records and reporting mistakes
  - refusing unsafe entry
  - owning a night breakdown and the handover
  - teaching without taking over
  - holding a handover back under pressure
  - training and examining apprentices

  Minor and not changed: 80-hands-2 (finding the largest cause of stoppages from network data) leans toward head, but it ends in removing the cause on the line, so hands stands. 70-heart-1 mixes judgment with ownership, as Industrial Maintenance 70-heart-1 does; the precedent review kept it.
- **Automation.** Routine code writing and alarm reading are never the goal. At 70 the learner checks PLC logic, robot programs and AI-suggested fixes against drawings and safety functions before loading (70-head-2, with a hidden-error mentor check). At 80 they check machine data against the floor. At 90 they judge virtual commissioning against the real machine. At 100 they decide where automation and AI belong and how people check them. Passes.
- **Safety.** Gates sit only on hands can-dos that do the risky thing. No head can-do is gated. The one heart entry (30-heart-1) is the Robotics rung 35 parent note, at the same tier as its source. Tiers match their sources: the Microcontroller rung 1 note, rung 4 gate, Robotics 35 gates and note, Building Maintenance 30 gate, and Manufacturing Technology 50 and 60 gates. Each reused `why` was compared by script, without its closing attribution sentence, against the source ladder's `why`. All eight are verbatim:
  - 10-hands-1 (microcontrollers-1-heart-1)
  - 20-hands-1 (microcontrollers-4-hands-1)
  - 30-hands-1, 30-hands-2 and 30-heart-1 (robotics-35-hands-2, -hands-1, -heart-1)
  - 40-hands-2 (building-maintenance-and-services-30-hands-1, including its "This follows ..." sentence)
  - 60-hands-1 (manufacturing-technology-50-hands-2)
  - 60-hands-2 (manufacturing-technology-60-hands-1)

  The three new or adapted gates are sensible:
  - 40 lab: exhaust to zero and read the gauge, isolate before rewiring, never inside a mains cabinet.
  - 50 first paid work: affected-employee lockout until trained. It states the youth-labor limits correctly: younger teens are kept out of manufacturing workrooms and maintenance and repair, Hazardous Occupations Order 7 has no exemption, and Order 8 has its apprentice and student-learner exemptions.
  - 70 energized controls: a qualified person under NFPA 70E, first runs with everyone clear and at reduced speed, no bypass of safety functions, and licensed wiring left to electricians.

  Every `why` names the hazard and the adult. The real hazards are all gated: shop tools and lithium at 30, the lab and mains at 40, first paid work at 50, lockout and robot cells at 60, and energized controls and first runs at 70. The FOR-JORDAN item gives a concrete question, three options and a recommendation. Its counts are right: 3 gates on 3 can-dos, 6 can-dos that apply them, and 8 reused entries. `git diff ops/FOR-JORDAN.md` shows only the new item appended after Public Administration. I agree with recommendation (a).
- **Originality.** I compared the ladder, rungs and dossier with sources by 6-word overlap, after downloading them with curl:
  - KTH MSc Mechatronics page: 2 shared runs, both in the dossier's list of disciplines that KTH combines ("mechanics, electronics, sensing, control and software"). This is a factual list in a source note, not ladder text, so it was not changed.
  - WorldSkills Mechatronics standard: 0 shared runs.
  - Siemens SMSCP student overview: 1 shared run, the programme's name.
  - Skills England ST1326 page: 0 shared runs.

  The can-dos and summaries are in First Rungs' own words. The German regulation is paraphrased in English. Institutions are credited, and no credit is claimed.
- **Neutrality.** None of "patrol", "troop", "expedition", "adventure", "quest" or "mission" appears as a word in the ladder, dossier, icon, catalog rows or FOR-JORDAN item (the only matches are inside "commission", "question" and "request"). The diff has no "bold agency", no hype words and no Patrol Family wording.

## Findings, ranked
1. **SMSCP source URL redirected to a general page (fixed).** `https://www.siemens.com/en-us/training/sitrain/smscp/` returns 301 to `https://www.siemens.com/en-us/training/`, which does not describe SMSCP. The link checker passed it only because the redirect ends in 200. It was used 9 times: 4 in ladder.yaml, plus credentials and ways to learn at 50, 70 and 90. All now point to Siemens's own SMSCP student certification overview (PDF on assets.new.siemens.com), which names the three levels. The Level 1 and Level 3 crosswalk notes were reworded to what that PDF says, and the ways-to-learn titles say it is a PDF overview.
2. **Bachelor's degree at 80, against neighbours and the dossier's own reasoning (fixed).** It is moved to 70 in ladder.yaml (with a note naming the four neighbours), in rung 70's credentials, Evidence and Credentials list, and in the CHANGELOG. It is removed from rung 80's credentials, Evidence and summary, and the dossier's 80 bullet, calibration line and open questions are updated.
3. **SMSCP Level 3 at 90 (open, not changed).** See Calibration. Likely 80. For a maintainer.
4. **ST1326 level (not changed).** It is confirmed as Level 3 by secondary listings only. The Skills England page could not be read through WebFetch.
5. **80-hands-2 facet and 70-heart-1 mix (minor, not changed).** See Can-do quality.

## Fixes made
- `ladders/mechatronics/ladder.yaml`:
  - SMSCP URL replaced (crosswalk ×3, sources ×1).
  - SMSCP Level 1 and Level 3 notes reworded to the Siemens overview. The Level 3 note records the open 80-or-90 question.
  - The bachelor's crosswalk entry moved to rung 70, with a calibration note.
- `ladders/mechatronics/rungs/050.md`, `070.md`, `090.md`: SMSCP URL replaced in credentials and ways to learn, and the ways-to-learn title now says "student certification overview (PDF)".
- `ladders/mechatronics/rungs/070.md`: bachelor's degree added to credentials, Evidence and the Credentials list.
- `ladders/mechatronics/rungs/080.md`: bachelor's degree removed from credentials, Evidence and the Credentials list. The summary now reads "or of a mechatronics or engineering technology graduate with several years of integration work".
- `ladders/mechatronics/CHANGELOG.md`: the 70 credential list now includes the bachelor's degree.
- `docs/dossiers/mechatronics.md`: the bachelor's placement and the calibration sentence are corrected. The SMSCP Level 3 open question now records the redirect and the student-certification point.

No can-do text, ID, safety entry or FOR-JORDAN text was changed.

## Safety Gates for Jordan
There are three new or adapted gates on three can-dos (40-hands-1, 50-hands-2, 70-hands-1). Six more can-dos apply them, and eight entries reuse approved wording word for word. They are held in ops/FOR-JORDAN.md. I agree with recommendation (a). Gates (1) to (3) share wording with the held Industrial Maintenance gates, so one ruling can settle both. Gates ratify with the ladder and do not block a Draft.

## Ready to merge
Yes, as a Draft, once the `checks` run passes. Follow-ups, not part of this change:
- A journey-level mechatronics technician, an automation or controls engineer and a mechatronics instructor should confirm placements at 50 to 90. Specifically:
  - SMSCP Level 3 at 90 or 80.
  - The bachelor's degree at 70.
  - CCST Level 2 at 90.
- Confirm ST1326's level from the Skills England page when it can be read.
- Decide whether to map ISA's CAP Associate.
- Other ladders that cite `siemens.com/.../sitrain/smscp/`: none found in the repo. If one is added, use the PDF.

## Web use
- 2 web searches: SMSCP levels, and ST1326's level.
- 1 WebFetch: Skills England ST1326. The permission request timed out, and it was not retried.
- curl only for the rest:
  - downloads of the Siemens SMSCP old page and its redirect chain, the Siemens SMSCP student PDF, the Skills England ST1326 page, the KTH MSc Mechatronics page and the WorldSkills Mechatronics standard, for the originality and placement checks
  - HEAD checks on three Siemens SMSCP URLs
  - the linkcheck runs (54 URLs, run three times)
