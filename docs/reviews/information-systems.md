# Review: Information Systems 1.0.0 (field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #531, branch `parallel-06/information-systems`. Technology. Rungs 0 to 100 with finer rungs at 5, 15 and 25 (14 rungs, 56 can-dos). Wave three, batch 06 (row 6 of `catalog/coverage/new-ladders.csv`).

**Verdict: PASS WITH FIXES** (as a Draft). Rung 90 sat above the master-level 100 and is brought down; CompTIA links move to the en-us page; the catalog row gains computer systems analysts (15-1211.00); who_masters now leads with a habit the O*NET data marks as distinctive. No Safety Gate.

## Checks
1. **Build and tests.** The branch was behind main; origin/main was merged normally (one conflict in `catalog/catalog.csv`, both added rows kept). `npm test` (216 pass, 0 fail), `npm run check` (all checks passed) and `node site/build.mjs` (415 ladders, 3138 rung pages) pass before and after fixes. The branch changes `ladders/information-systems/`, `docs/dossiers/information-systems.md`, `docs/reviews/information-systems.md`, `icons/information-systems.svg`, one row of `catalog/catalog.csv` and the one line `api/_ladders.js` needs for the new id (required by `tests/api-guard`). The check notes this field has no row in `catalog/field-interests.csv` (see Follow-ups).
2. **Format and voice.** Every rung has 3 to 5 can-dos with head, hands and heart; IDs `information-systems-<NN>-<facet>-<n>`; every can-do starts with "Can", is yes/no observable and has a mentor check repeated under "How a mentor checks it"; required headings present; three or more kinds of ways to learn on every rung. "The learner" throughout; no ages, percentages, "kid"/"kids", Patrol Family words, hype, exclamation marks or dates. Version 1.0.0, credit "First Rungs", `counts_toward: []` (right for a field ladder).
3. **Catalog row.** Matches its neighbours' format (field, authored, Technology, blank parents, O*NET-SOC codes, CIP codes, `n`, outside programs named under their owners, priority 2, the wave-three note). CIP codes 11.0104, 11.0401, 52.1201, 52.1206, 52.1207 and 52.1299 match new-ladders.csv. The SOC list converts the row's codes to O*NET-SOC, splitting catch-all 15-1299 into 15-1299.08 (computer systems engineers and architects) and 15-1299.09 (IT project managers), which is sensible. The crosswalk left out 15-1211.00 Computer Systems Analysts, the occupation closest to the field's core work and already a source for rungs 60 to 80; added (fixed).
4. **who_masters.** Five habits with plain names and codes from `catalog/work-styles.csv` (digging deeper, noticing what others need, attention to detail, working well with others, honesty in the work), framed as tendencies ("tend to", "usually"), each grown on named rungs; every rung named holds the can-do described. No fixed-gift words. `basis: authored` is stated and explained in the dossier (no field-traits row yet). Running `tools/who-masters.mjs` locally over the row's careers (output not committed) gives distinctive styles Innovation, Intellectual Curiosity, Tolerance for Ambiguity, Adaptability and Initiative, pulled toward the development careers in the CIP crosswalk. The authored choice of user focus and teamwork is defensible for IS (IS2020 dispositions, the 15-1211 profile), but WHO-MASTERS.md asks to lead with a distinctive habit, so digging deeper now leads (fixed).
5. **Links.** Opened this review: CompTIA Tech+ (en-us; no prior experience, six domains), IIBA Core Certification Handbook, CMU Heinz MISM, ABET 2026-2027 CAC criteria, OMG BPMN specification, ITIL 4 Foundation certification profile (My Next Move), FBLA competitive events, IS2020 PDF, ACM IS2020 news release, O*NET 15-1211.00, Open Textbook Library entry, Khan Academy SQL page (resolves; title not shown in the fetch, confirmed by a search for the course name). The other ways to learn (Hello Ruby, Khan Computers and the Internet, 4-H, CS Unplugged, Common Sense Education, LibreOffice Calc, CODAP, Census at School, Colorado 4-H Computer Science, Kaggle Learn, Digital Technology merit badge, JA Company Program, Scrum Guide, MIT OCW 1.040, PMI CAPM, NICE Framework) are already live in two to 110 other ladders and were not reopened (unverified here).

## Sources verified
- **IIBA:** ECBA, no work history and 21 development hours; CCBA, 3,750 hours of business analysis work in seven years and 21 hours; CBAP, 7,500 hours in ten years and 35 hours. The ladder's placements (ECBA 60, CCBA 90, CBAP past 100) follow from these.
- **CompTIA Tech+:** "no prior experience necessary"; domains tech concepts, infrastructure, applications and software, software development concepts, data and database fundamentals, security. Matches the note.
- **ITIL 4 Foundation:** issued by PeopleCert; an exam; no experience requirement. Matches.
- **FBLA:** Introduction to Information Technology is an individual objective test for early high school members; Management Information Systems is a role play with an objective test. Matches.
- **ABET Information Systems program criteria:** the [IS] outcome on supporting the delivery, use and management of information systems; IS coursework including systems analysis, data, infrastructure, project management and the role of IS in organizations; an IS environment component; a required integrating major project. Matches rung 70.
- **IS2020:** ten required competency areas, as the dossier lists; the news release's six realms. Matches.
- **CMU MISM:** sixteen months, a required internship, client capstone projects, graduate roles including business analyst, technology consultant, IT manager and digital transformation leader. Matches rung 100.
- **O*NET 15-1211.00:** Job Zone Four (bachelor's, usually with experience). Fits rungs 70 to 80.

## Points checked hardest
- **Calibration, bottom (0 to 30).** Finely stepped and reachable: adding to a family list (0), sorting and drawing a routine and keeping a week's record (5), tracing a lunch order and a sort-and-filter spreadsheet (10), a tracker built from a user's need with cleaning (15), a flowchart and a tested sign-up form (20), two or three linked tables and simple queries (25), a small working system a club uses, with requirements and a guide (30). Each step is a real one; 25 is the steepest, but linked tables and simple queries are a common early secondary project.
- **Calibration, 70 and 100.** 70 (business case, fit-gap and migration analysis on an internship, a systems project plan, privacy law and ethics) matches a strong ABET-criteria bachelor's with capstone and the IS2020 core. 100 (framing across people, processes, data and technology; leading a client transformation to measured results; governing a new technology; stewardship; developing analysts) matches a top MISM graduate with a client capstone.
- **Rung 90 inverted against 100 (fixed).** It described leading digital services for a university's student-facing offices, ranking a portfolio with deans and leading a large project, which is director work above a 24-year-old master. It is now one area of an organization, as a strong master's student or senior analyst a few years in: a roadmap for that area, ranking its projects with its leaders, a small team and its controls. "Older staff will need it" in the example also became "some staff will need more support".
- **Credential placements.** Tech+ and FBLA Intro to IT at 30, FBLA MIS at 50, ECBA and ITIL 4 Foundation at 60, bachelor's at 70, CCBA at 90, master's at 100, CBAP past 100: sensible. CCBA at 90 is right on judgement: its 3,750 hours are about two years of full-time analysis, which puts a bachelor's graduate near 90 by the time they qualify, and the master-level 100 does not require it. Tech+ sits below IT Support and Networking's A+ at 50, which is the right order.
- **Scope against live neighbours.** No heavy duplication. Computer Science holds computation and theory; IS never asks for algorithms. IT Support and Networking holds devices, servers and networks; IS asks only for infrastructure knowledge at 60 and ITSM as a service concept. Data Science (SQL joins at 50) and IS (joins at 60) overlap lightly, which the dossier justifies as the IS-degree level of data management. Cybersecurity is touched only as controls and access at 60 and 90. Management (people and operations) and Project Management (CAPM at 40) are respected: IS 70-hands-2 asks for a systems project plan and status reports, which IS2020 and ABET both list as IS project management; it stays IS-specific and CAPM is only a way to learn. Acceptable.
- **Privacy and online safety.** Rungs 15 to 30 carry the approved online-activity pattern (own or made-up records, or a group's records with the adult in charge's approval; accounts within the platform's own rules, managed by a parent, teacher or adviser; sharing settings the adult checks), the same wording basis as Esports and Game Development. Rungs 40 and 50 limit an organization's records to its privacy rules and the access a supervisor grants. No can-do puts the learner in contact with strangers online, publishes anything, or handles money or logins for the public. No Safety Gate is needed.
- **Icon.** `icons/information-systems.svg` is valid SVG in the house style (48 by 48, #14181F stroke, one #0B7A53 accent): two process boxes joined to a data store. Distinct from the it-and-networking and data-science icons (computer-science has no icon file).
- **Links.** CompTIA en-au replaced by the en-us page, which exists (fixed). The BPMN link is OMG's specification page (version 2.0.2); kept.

## Originality
Can-dos, summaries and examples are First Rungs' own words. IIBA, ABET, IS2020 and CMU are summarised in the dossier, not copied. The Digital Technology merit badge, FBLA events, JA and 4-H appear only under their owners' names as ways to learn.

## Automation
Rung 50 asks the learner to test and fix AI-drafted forms, formulas and automations; rung 80 to judge AI- or junior-drafted requirements and set the checks they must pass; rung 100 to evaluate and govern an emerging technology. Routine data entry and report writing are not can-dos. Sound.

## Findings, ranked
1. **Rung 90 set above the master-level 100 (fixed).** Recalibrated to one area and a small team; title, three can-dos, summary and example changed (IDs unchanged).
2. **Catalog row left out computer systems analysts (fixed).** 15-1211.00 added to the row's O*NET-SOC codes.
3. **who_masters did not lead with a distinctive habit (fixed).** Digging deeper (distinctive in the O*NET average) now leads; summary order matches.
4. **CompTIA links on the Australian page (fixed).** Moved to `https://www.comptia.org/en-us/certifications/tech/` in the crosswalk, sources and rungs 30 and 50.
5. **Light overlap with Data Science (SQL joins) and Project Management (project plan at 70) (open, minor).** Justified by IS2020 and ABET; recheck when Databases and Data Engineering is drafted.
6. **No `catalog/field-interests.csv` row (open; follow-up).**

## Fixes made
- `catalog/catalog.csv`: 15-1211.00 added to the information-systems row.
- `ladders/information-systems/ladder.yaml`: who_masters order and summary; CompTIA URLs; one source note.
- `rungs/090.md`: title, head-1, hands-1, hands-2 and its mentor check, summary and example.
- `rungs/030.md`, `rungs/050.md`: CompTIA URLs.
- `CHANGELOG.md` and `docs/dossiers/information-systems.md`: review changes recorded; dossier points to this review.

## Follow-ups
- `catalog/field-interests.csv` and `catalog/breadth.csv` rows for this field (shared files, consolidation pass).
- Regenerate `catalog/field-traits.csv` and `catalog/career-traits.csv` with this row, then consider rebuilding `who_masters` with `basis: onet-careers`.
- `brand/ICON-MAP.csv` row for the new icon (consolidation pass).
- `catalog/institutions.csv` rows for IIBA, PeopleCert and ABET if not present.
- When Databases and Data Engineering (row 7 of the same batch) is drafted, check its rungs against rungs 25 and 60 here.

## Ready to merge
Yes, as a Draft, after the checks pass on this commit. No Safety Gate or ruling is held for Jordan.
