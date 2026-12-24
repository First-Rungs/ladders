# Nuclear Engineering: source dossier (1.0.0)

Drafted 23 Dec 2026 by the Ladder Factory (drafted with AI; status draft until Independent Review and nuclear engineers review it, ideally a reactor engineer, a licensed senior reactor operator and a health physicist). Queue item C39; coverage gap rank 12 in `catalog/coverage/GAPS.md` (3 O*NET, 4 ESCO and 2 apprenticeship or trade titles with no live field ladder).

**Kind and size.** One authored field ladder (Technology), id `nuclear-engineering` (existing catalog row, priority 3; plain id because no skill ladder holds the name). Rungs 0 to 100 by tens plus 35, twelve in all, 58 can-dos. Rung 35 is a finer rung because the first work near a radioactive source (sealed check sources and a Geiger counter in a school lab) needs its own Safety Gate.

## Scope decisions

- **One field, two paths from rung 60.** The catalog row joins nuclear engineers (17-2161.00) and nuclear technicians (19-4051.00), and the coverage files point reactor operators and radiation monitors here too. The research supports one ladder with two paths: engineering (ABET degree, FE, staff engineer, safety analysis, master's) and operations and technician (nuclear technology associate degree in the Nuclear Uniform Curriculum Program, or the Navy's nuclear training, then technician or non-licensed operator work and NRC Reactor Operator and Senior Reactor Operator licenses). Head and heart can-dos are shared at every rung; from 70 one hands can-do per rung names both paths ("Can either ... or, on the operations path, ..."), as Translation and Interpreting names its paths.
- **Nuclear Science Basics counts toward rung 20.** Its scope said it counted toward no field rung because no Physics rung was fully met. Rung 20 here was written so that its five can-dos restate that ladder's four rungs (isotopes, radiation types, background sources and dose units; fission, chain reaction and the plant; the half-life model and the cloud chamber; the domino chain reaction; the no-sources rule and checking claims). Nuclear Science Basics moves to 1.1.0: `counts_toward: [{ladder: nuclear-engineering, rung: 20}]` and two scope sentences; no can-do changed. Rung 20 lists its top rung as a prerequisite beside rung 10.
- **Neighbours.** Physics keeps nuclear physics as a science (its scope already sends reactors here) and its rung 35 sealed-source gate is reused. Medical Imaging keeps nuclear medicine. Energy Systems names this ladder as owning nuclear power. Process and Plant Operations keeps non-nuclear plants; its 51-8011 coverage row now lists this ladder first. Occupational Safety keeps general workplace safety; radiation protection technicians sit here.
- `builds_on`: nuclear-science-basics, physics, mathematics, chemistry, mechanical-engineering, engineering-design-process. Physics' `feeds` does not list this ladder; a consolidation pass could add it.

## How 100 was anchored

- **Master's programs.** MIT's Master of Science in Nuclear Science and Engineering (catalog read: general knowledge of the field as a base for work or further study, specializations in fission technology, applied plasma physics, nuclear materials, nuclear security and nuclear science and technology, about eighteen months, thesis). Rung 100 head-1 names the specialties in First Rungs' words.
- **NCEES PE Nuclear specification** (effective October 2021, the current file for the 2027 exam, read): four areas (radiological analysis and consequences; the fuel cycle; nuclear systems and components; reactor physics and criticality safety). It defines what a practising nuclear engineer knows and was used to set the content of 80 to 100 (license basis and codes and standards, shielding, criticality safety, reactor kinetics, risk and reliability, advanced reactor concepts including SMRs, MSRs and fusion).
- **Operations path.** A power reactor Senior Reactor Operator license at 100: the NRC licenses everyone who operates or directs operation of a power or research reactor's controls (NRC operator licensing page read). A degreed candidate can reach the senior license in the first years of work, so a highly capable 24-year-old can stand here; this matches the ruled placement of master-level practice at 100 in licensed fields.
- **Rung 100's five can-dos:** master's depth in one specialty tied to the safety case (head-1), judging new methods such as machine-learning surrogates and autonomous control against validation data and regulators (head-2), original thesis work or directing licensed activities as an SRO (hands-1), a safety case section that holds up under independent review (hands-2), leading safety culture and explaining risk honestly (heart-1).

## Licensing: why the PE sits beyond 100

**NCEES still offers the PE Nuclear exam** (page read 23 Dec 2026: computer-based, once a year, next date 29 September 2027, 85 questions, for engineers with about four years of experience). As on the other engineering ladders, the FE exam and engineer in training status sit at 70 and the PE beyond 100. NCEES has no FE exam named for nuclear engineering; the FE page lists seven disciplines, and nuclear graduates usually take Other Disciplines.

## How the other rungs were anchored

- **90:** graduate coursework and research at a university reactor or national laboratory; leading a criticality safety, transient or shielding analysis with peer review; on the operations path, the senior reactor operator class directing crews in simulator emergency scenarios. Advanced reactors and fusion; probabilistic risk assessment with defense in depth; security and international safeguards (IAEA, named in text only). NRRPT for the technician path (registry home page opened; its experience requirement is stated in general terms only).
- **80:** first years under a plant license: the safety analysis report, technical specifications, change screening, corrective action and operating experience; checking codes and AI tools against hand calculations and plant data (automation check); reviewed engineering tasks; on the operations path, a power reactor RO license after a utility's accredited licensed operator training, or a research reactor SRO license. O*NET 51-8011.00 opened.
- **70:** the ABET-accredited bachelor's (program criteria summarized by topic; the ABET page refused automated requests in this run, as it did for Environmental Engineering), the FE exam, a capstone design; on the operations path, a Reactor Operator license at a research reactor. Reed College's reactor program (page read) trains first- and second-year students of any major, and its license candidates sit the NRC's Reactor Operator exam (a three-hour written exam and a four-hour facility exam). Navy nuclear qualification after Nuclear Field A School, Nuclear Power School and prototype training (navy.com page read: three six-month stages; the NUPOC program pays college students).
- **60:** the fundamentals plants expect of every new technician and operator (reactor theory, heat transfer and fluid flow, plant systems, instruments, radiation protection), error-prevention tools, first supervised work. The Bismarck State College page on the NEI Uniform Curriculum Program (read) says the program is managed by NEI and that graduates receive a National Academy for Nuclear Training certificate that may let them skip fundamentals training once hired. INPO's own site answered 429 (rate limit) and is not linked.
- **50:** ready for the degree: reactor heat-removal problems with school calculus, criticality and delayed neutrons, a university camp (NC State pre-college programs read: rising juniors and seniors, labs, field trips, PULSTAR reactor visits; Missouri S&T Nuclear Engineering Camp read: radiation detection, shielding and reactor operations activities and a tour of the research reactor; Purdue's Atoms at Work page loads), an original investigation and a talk with a professional.
- **40:** binding energy, careers and routes, a small simulation checked by hand, a lab notebook, and the questioning attitude learned from real accidents. MIT OpenCourseWare 22.01 linked.
- **35:** the finer rung: Geiger counter work with sealed check sources in a school lab (background subtraction, counting statistics, inverse square, shielding), under the Physics rung 35 gate.
- **30:** half-life arithmetic and graphs, inverse square and time, distance and shielding, how a reactor is controlled and why decay heat needs cooling, a personal dose estimate, and a fair case for and against nuclear power. Engineering merit badge at 30, as on the other engineering ladders.
- **20:** Nuclear Science Basics (above). Nuclear Science merit badge and Get to Know Nuclear patch at 20, as that skill ladder places them at its top.
- **10:** an atom model and the parts of an atom; the ways electricity is made; the path from a plant to a plug; looking up a question with an adult.
- **0:** "Before the first atom model", naming rung 10's first achievement: electricity comes from somewhere, things are made of atoms, sorting what needs electricity, leaving outlets and warning signs alone.

## First job (workforce_entry)

Rung 60, roles "nuclear technician trainee", "radiation protection technician trainee" and "non-licensed plant operator trainee", method job-data. The field's own paid, supervised entry work (technicians and non-licensed operators, O*NET 19-4051.00 opened) begins after a nuclear technology associate degree, the Navy's training or a research reactor's trainee program; this is lower than Environmental Engineering's 70 because this catalog row includes the technician occupation, and First Job's rule takes the lowest rung at which an employer pays for the field's core work under supervision. Junior nuclear engineers at 70 are named in the note. The BLS Occupational Outlook Handbook page refused automated requests and is not cited.

## Calibration

- **Engineering ladders (Civil, Environmental, Mining, Materials):** ABET bachelor's and FE at 70, master's at 100, PE beyond 100 — matched. Engineering merit badge at 30 — matched.
- **Medical Imaging:** the registry credential at 70 and accredited clinical training at 60, with minors kept out of ionizing radiation work by the same federal youth-labor rule — consistent with 60 and 70 here.
- **Physics:** sealed school sources at 35 — matched (same gate). Nuclear Science merit badge: Physics places it at 30 and Nuclear Science Basics at its top rung; here it sits at 20 because the badge covers the content of the skill ladder that counts toward 20, not Physics rung 30's motion and waves. A reviewer may prefer 30 for consistency with Physics.
- **Process and Plant Operations:** first paid plant work at 50 with the employer's training, against 60 here, because nuclear plants expect the NANT fundamentals or Navy training first.
- `tools/calibration.mjs` not run separately; `npm test` (which includes the calibration tests) passes.

## Automation check

Core monitoring, reactor physics and shielding codes, thermal-hydraulic system codes and parts of procedure writing are heavily automated, and machine-learning surrogates and autonomous control are being studied. The can-dos ask the learner to check a simulation against hand calculation (40 hands-1), check codes and AI answers against benchmarks and plant data (80 head-2), and judge new methods against validation data and regulators (100 head-2). Operator work stays procedure- and judgement-based (60 hands-2, 80 hands-2, 90 hands-1).

## Who masters this field

From `catalog/field-traits.csv` (O*NET 31.0; the row was regenerated with `tools/who-masters.mjs` and only this ladder's row, plus one new career row for 19-4051.02, was kept, because a full rerun rewrites many other ladders' rows). Six careers, all with Work Styles data: nuclear engineers, nuclear technicians, nuclear power reactor operators, nuclear monitoring technicians, physicists, architectural and engineering managers. Strongest styles: attention to detail, dependability, integrity, cautiousness; most distinctive: intellectual curiosity, cautiousness, integrity, stress tolerance and self-control. Habits chosen: digging deeper, thinking before acting, honesty in the work, steady under pressure, attention to detail.

## Safety

- **New, held for Jordan (3):**
  1. `nuclear-engineering-50-hands-1`, university camps and research reactor visits: program staff in charge, the facility's radiation safety briefing, dosimeters as issued, sealed or exempt sources only for a minor, never unsealed material, any touch of reactor controls only where the facility's license and procedures allow it, under the direction and in the presence of a licensed operator; the NRC's occupational dose limit for minors (a tenth of the adult limits, 10 CFR 20.1207) and the lower limit for members of the public restated. 10 CFR 55.13(a)(1) lets a student manipulate a research or training reactor's controls as part of their training, under the direction and in the presence of a licensed operator. The drafter could not open the NRC's regulation pages (bot check); Independent Review confirmed both sections and 29 CFR 570.57 (Hazardous Occupations Order 6) on 23 Dec 2026.
  2. `nuclear-engineering-60-hands-1`, radiological and plant work as a trainee, intern or Navy trainee: site training, dosimeter and radiation work permit, never alone in a controlled area, written procedures, federal youth-labor rules (Hazardous Occupations Order 6: no work with ionizing radiation above 0.5 rem a year, and none in workrooms with airborne radioactive material, for workers under 18), with all paid radiological work treated as adult work on this ladder. Applied at 60-hands-2 and 70-hands-2; an applying gate entry for engineering work in a facility at 80-hands-1, 90-hands-1 and 100-hands-2 adds senior-engineer approval under quality assurance.
  3. `nuclear-engineering-70-hands-1`, operating a reactor's controls: only with the NRC license or as a trainee under the direction and in the presence of a licensed operator, within technical specifications and procedures; Navy under its own rules. Applied at 80-hands-2 and 100-hands-1.
- **Reused word for word, each with a closing sentence:** 20-hands-1 (Nuclear Science Basics rung 3 cloud chamber gate), 35-hands-1 and 35-hands-2 (Physics rung 35 sealed-source gate), 90-hands-2 (Physics rung 70 research-lab entry).
- **Parent notes:** 10-hands-1 (simulations), 30-hands-2 (dose calculator), 40-hands-1 (coding accounts), 50-heart-1 (talks with professionals).
- **Decided not to gate:** 0 to 10 (pictures, craft atoms, drawings), 20-hands-2 and 30 (dominoes, coins and dice, calculations), 40-hands-2 (notebook), and the head and heart can-dos that only explain hazards. The heart can-do at 20 (the no-sources rule) is a rule kept, not a risky act.

## Icon

`icons/nuclear-engineering.svg` already exists (Brand batch 7, passed in docs/reviews/brand-icons-batch-7.md: a cooling tower with a green steam cloud and a faint outbuilding) and `brand/ICON-MAP.csv` already maps it. Checked against brand/ICONS.md: 48 viewBox, ink stroke 2.25 with round caps and joins, one green idea (the steam cloud), a secondary element at opacity .45, a title, no text or fills. The ladder sets `icon: nuclear-engineering`. Nothing redrawn.

## Catalog and coverage

- `catalog/catalog.csv`: youth programs and notes filled in; O*NET and CIP codes unchanged.
- `catalog/careers.csv`: two careers added (19-4051.00 Nuclear Technicians, 19-4051.02 Nuclear Monitoring Technicians). `catalog/field-interests.csv`: new row, IRC (R and I tie at 5.02; I leads because nuclear engineers score highest on Investigative), six careers. `catalog/field-riasec.csv` (new row), `catalog/career-interests.csv` (two rows), `catalog/career-traits.csv` (one row) and the `catalog/field-traits.csv` row, from the tools.
- `soc-coverage.csv`: 17-2161.00, 19-4051.00 and 19-4051.02 planned → covered; 51-8011.00 gains this ladder first. `esco-coverage.csv`: nuclear engineer, nuclear technician, radiation protection technician (direct) and dismantling engineer (partial) planned → covered. `apprenticeship-coverage.csv`: RADIATION MONITOR (1007) planned → covered. `trade-schools-coverage.csv`: Nuclear Technology planned → covered. `cip-coverage.csv`: 14.2301, 15.1401 and 41.0205 now have this ladder as their live ladder. `hecos-coverage.csv`: 100172 likewise. `gaps.csv` and `GAPS.md` left for the coverage refresh, as previous ladder PRs did.

## Credentials considered and not placed

- **NCEES PE Nuclear, Certified Health Physicist (American Board of Health Physics), shift manager, doctorate:** beyond 100.
- **Navy NUPOC:** named in sources as a route that pays college students; not a capability credential.
- **INPO accreditation (ACAD) of utility training programs:** named in text (a utility's accredited licensed operator training), not linked, because INPO's site refused automated requests.
- **Regeneron ISEF categories:** not mapped; nuclear projects fall across several categories.

## Sources opened this run

Read: NCEES PE exam page, PE Nuclear page and specification (PDF); NCEES FE exam page; NRC operator licensing page; Reed Research Reactor home and incoming students pages; Bismarck State College NUCP page; navy.com Nuke Smart; MIT Nuclear Science and Engineering catalog; Missouri S&T Nuclear Engineering Camp; NC State pre-college programs. Checked for loading: O*NET 17-2161.00, 19-4051.00, 51-8011.00; ANS careers, students, scouts, classroom and Navigating Nuclear high school pages; Scouting America Nuclear Science merit badge; MIT OpenCourseWare 22.01, 22.05, 22.06, 22.312; NRC Student Corner and Non-Power Facilities; NRRPT; Health Physics Society; Purdue summer camp. Refused automated requests (cited where already cited elsewhere in the standard, not used as a sole source for a new claim): ABET criteria, DOL child labor page, BLS handbook, INPO (429), NAVSEA NNPTC (403), IAEA (403), NRC regulation pages (bot check). Other links (PhET, OpenStax, EPA RadTown, NRC radiation basics, ANS dose chart and lower-grade Navigating Nuclear pages, AACT half-life simulation, CERN cloud chamber, HPS Ask the Experts, Crash Course Kids, Scouting America Engineering merit badge) are already in the standard and pass its link check. Web use: 42 (3 searches, 39 fetches or load checks).

## Open questions for review

- Is one ladder with two paths right, or should Nuclear Reactor Operations become its own field ladder later, with this ladder keeping engineering?
- Is the first job at 60 (technicians and non-licensed operators) right for a ladder named for engineering, against Environmental Engineering's 70?
- Should the Nuclear Science merit badge sit at 20 (as here) or 30 (as on Physics)?
- Should a minor touch a research reactor's controls at a university camp under a licensed operator (the rung 50 gate allows it where the facility's license does), or should that wait for adulthood (option (b) in FOR-JORDAN)?
- Should Physics add `feeds: [nuclear-engineering]` in a consolidation pass?
