# Power Line Work: source dossier (1.0.0)

Drafted 16 Dec 2026 by the Ladder Factory (drafted with AI; status draft until Independent Review and a journey-level lineworker, a line foreman or superintendent and a lineworker apprenticeship instructor review it). Queue item C19 (catalog priority 3; coverage gap rank 11, score 29: 2 O*NET, 6 ESCO and 11 apprenticeship or trade titles with no live field ladder).

**Kind and size.** One authored field ladder (Trades & making), id `power-line-work` (existing catalog row: O*NET-SOC 49-9051.00, CIP 46, RAPIDS 0281 Line Erector). Rungs 0 to 100 every 10. No finer rungs were needed: every safety step falls on a rung of its own (the training yard and first ground work at 50, crew line work at 60, energized work at 70), and no leap between rungs is larger than the apprenticeship's own steps.

**Scope.** Overhead and underground power distribution and transmission lines: poles, towers and hardware, conductors and cable, transformers, underground splicing and terminations, substation and line maintenance, de-energizing, testing and grounding, energized work with rubber gloves and live-line tools, switching under the system operator, troubleshooting, storm restoration and leading crews.

**Decisions on neighbours.**
- **Telecom line installation is a neighbour, not part of this ladder.** O*NET 49-9052.00 (Telecommunications Line Installers and Repairers) is already covered by the live Telecommunications and Low-Voltage Systems ladder (soc-coverage.csv), whose scope already sends electric power lines here. 49-9052.00 is one of the six careers in `field-interests.csv` because the two crafts share poles, climbing and rigging. RAPIDS 0282 Line Installer-Repairer is listed in the coverage file under 49-9052.00 but its power-line variant (0282CB, transmission line worker) is plainly line work, so 0282 is marked covered by power-line-work and telecommunications, fit partial.
- **Line-clearance tree trimming** is a specialty of arborists trained to work near energized lines (OSHA 1910.269 treats it as its own case). It is named in scope as a neighbour of Forestry and Landscaping and touched at rung 100 only as the vegetation management a superintendent plans. No coverage row needed a change.
- **Substation work.** The substation side of O*NET 49-2095.00 (powerhouse, substation and relay repairers) is counted here in part; relay and protection technicians stay shared with Electrical Engineering.
- **Building wiring** belongs to Electrical Trade (the boundary is the customer's meter); Electrical Trade already listed power-line-work in `feeds` and in its scope. **Electrical Engineering** did not name this ladder; its scope now does (1.0.1). Energy Systems and Telecommunications already named it. `builds_on`: electrical-trade, physics, occupational-safety. `feeds`: energy-systems, construction-management.

## How 100 was anchored

- **No master license in the United States.** Line work is not licensed by states the way building wiring is. The registered apprenticeship's completion certificate (journey-level lineworker) is the field's base credential, so under the licensed-field ruling of 4 Dec 2026 it sits at 70, and 100 is master-level practice beyond it.
- **Germany's Geprüfter Netzmeister.** IHK Dresden's page (WebFetch) lists the four fields of action, electricity among them, admission after a Netzmonteur or Verteilnetztechniker qualification, or vocational training plus practice, and the trainer aptitude exam (AEVO) as a precondition. IHK Köln's page (WebFetch) gives the exam's parts: law, business, information and planning methods, cooperation, science and technology, then technology, organization, and leadership and staff. This is the clearest master credential for network work and is mapped at 100.
- **General foreman and line superintendent.** O*NET 49-1011.00 (first-line supervisors of mechanics, installers and repairers; page checked) frames directing crews, planning work and training workers. Rung 100 asks for a district's or program's line work, the methods crews use on energized lines, the training of apprentices and foremen, and design depth enough to judge engineers' drawings for buildability and safety, in First Rungs' own words.
- **Beyond 100:** operations director, line contractor, lead apprenticeship instructor, writing work rules and standards.

## How 50, 60, 70, 80 and 90 were anchored

- **50: ready for a crew (first job).** Northwest Lineman College's Electrical Lineworker Program (WebFetch: a fifteen-week program at four campuses) stands for the pre-apprenticeship; NCCER's Power Line Worker curricula (Distribution, Substation, Transmission; page checked) start here at Level 1. Training-yard climbing, rigging, ground work, OSHA 10 and a commercial learner's permit. `workforce_entry` 50, roles groundworker and line helper, method rung-text (50-hands-3 names the adult groundworker hire).
- **60: apprentice.** The electrical training ALLIANCE outside lineman page (WebFetch) confirms IBEW and NECA jointly train lineworkers and that apprentices work under journey-level workers. New York State's Electrical (Outside) Line Worker time-based standard (WebFetch, stored copy dated 5 Dec 2026) gives about 7,000 hours of work processes: tools, equipment and safety; setting towers and poles; work positioning; stringing wire; insulators; transformers and equipment; underground distribution; substations; signals and outdoor lighting; tree trimming; and at least 144 hours of related instruction a year. Rungs 60 and 70 follow those processes.
- **70: journey-level lineworker.** The completed apprenticeship; Red Seal Powerline Technician (trade description, WebFetch: overhead, underground and underwater transmission and distribution, poles and structures, splicing and terminating, specializations in transmission, distribution, communication networks and substations; hazards named); Skills England ST1330 Power industry overhead linesperson (WebFetch: distribution and transmission options, version 1.2, built with the UK network operators) and ST0156 Power network craftsperson for cable jointing and substations; Germany's Elektroniker/in für Betriebstechnik (BIBB profile, checked). Energized work with rubber gloves and live-line tools first appears here.
- **80: troubleshooter or lead lineworker.** Outage work from call to cause, working alone within the utility's rules, leading a job briefing and teaching apprentices; directing drone or helicopter inspections and judging what they show (FAA Part 107 page checked; the learner directs certificated pilots, never flies under this ladder). Geprüfter Netzmonteur (named on the IHK Dresden page as a route into the Netzmeister) mapped here.
- **90: foreman.** Choosing the energized-work method, running several crews and mutual-assistance crews in storms, investigations that change work practice, fatigue management. CUSP (Utility Safety and Ops Leadership Network) mapped here; its page answered curl but could not be read in full, so its eligibility is stated only generally.

## How 0 and the bottom were anchored

- **The youth rule.** Safe Electricity's power line safety page (Energy Education Council; page checked) and ESFi stand behind the rule taught at 0 and 10: never touch or go near a fallen or overhead line, treat it as energized, call the utility, and stay in a vehicle a line has touched unless there is fire. Cited, never copied.
- **The grid and circuits.** EIA's "delivery to consumers" page (checked) for the plant-to-plug path at 20; PhET's Circuit Construction Kit and Khan Academy circuits for battery work; the Electricity and Pioneering merit badges (Scouting America, cited, never copied) at 30 for electrical safety, circuits, knots and simple rigging.
- **Rungs.** 0: before the first power-line safety rule. 10: keeps away from lines and calls for help; first battery circuit. 20: traces power from plant to plug; a street mapped from the sidewalk. 30: knots, a handline and a model pole line; Ohm's law. 40: how crews stay safe (hazards, de-energize, test and ground, approach distances, the job briefing), first aid and CPR, meeting the craft.

## Calibration against neighbours

- Electrical Trade places apprenticeship entry at 50 to 60 and the journeyman license at 80, because building electricians are licensed and the master license sits at 100. Line work has no state license, so the completed apprenticeship sits at 70; foreman at 90 and general foreman depth at 100 match Electrical Trade's crew-lead and master rungs in the weight of the work.
- Energy Systems puts first paid energy work at 50 and field work at 60; this ladder's 50 and 60 line up. Mining, Quarrying, Oil and Gas Operations and General Construction put first paid crew work at 50 for adults, as here.

## Automation check

Drones, helicopter LiDAR and infrared, smart meters and outage management systems now find many faults and defects, and line robots inspect and repair some conductors. From rung 80 the can-dos ask the learner to direct those inspections, rank repairs from their data and check in person (80-hands-2), and at 100 to bring line robots, drones and sensors onto crews with changed training (100-hands-2). Climbing, rigging, energized work and storm restoration remain hands-on.

## Credential mapping

| Rung | Credential |
|---:|---|
| 30 | Electricity merit badge; Pioneering merit badge (Scouting America) |
| 40 | First Aid/CPR/AED (American Red Cross or another provider) |
| 50 | OSHA 10-Hour Construction card; commercial learner's permit; lineworker pre-apprenticeship certificate; NCCER Power Line Worker Level 1 |
| 60 | Registered apprenticeship (RAPIDS 0281, 0282, 0284, 0058); commercial driver's license Class A |
| 70 | Journey-level lineworker; Red Seal Powerline Technician; ST1330 (ST0156); Elektroniker/in für Betriebstechnik |
| 80 | Geprüfte/r Netzmonteur/in |
| 90 | Certified Utility Safety Professional |
| 100 | Geprüfte/r Netzmeister/in (electricity) |

## Safety

- Rungs 0 to 40: batteries, models, knots and maps; nothing near a real line. Reused word for word: the approved General Construction rung 10 hand-tool gate (30-hands-2 and 40-hands-2, building model pole lines) and the Electrical Trade rung 10 battery and rung 20 meter parent notes (10-hands-1, 20-hands-1, 30-hands-3). New parent notes: the pulley anchor (30-hands-1) and meeting a lineworker or attending a rodeo or demonstration (40-heart-1).
- Four new gates, held for Jordan in `ops/FOR-JORDAN.md`: (1) training yard, 50-hands-1 and 50-hands-2; (2) groundworker on a crew, adults only, 50-hands-3; (3) crew line work on de-energized, tested and grounded lines, 60-hands-1, 60-hands-2, 70-hands-2; (4) energized work, switching and storm restoration, 70-hands-1, applied word for word at 80-hands-1, 90-hands-1 and 100-hands-1. Gates (1) and (2) restate the federal youth-labor limits on power-driven hoisting equipment and driving (DOL Fact Sheet #43, cited); gates (2) to (4) cite OSHA 29 CFR 1910.269 and 1926 Subpart V and NFPA 70E by name only.

## Coverage closed

soc: 49-9051.00 (direct), 49-2095.00 (partial). esco: cable jointer, power lines supervisor, overhead line worker, electricity distribution technician (direct); electrical power distributor, electric meter technician (partial). Apprenticeship: 0058, 0281, 0282CB, 0284 (direct), 0282 (partial, with telecommunications). Crafts: NCCER Power Line Worker Distribution, Substation, Transmission; Red Seal Powerline Technician. Trade schools: Electrical Lineworker; Underground Electrical Distribution. CIP 46.0301, 46.0303, 46.0399 and HECOS 101354 already name power-line-work and were left as they are; `gaps.csv` and `GAPS.md` are for Catalog & Taxonomy to refresh.

## Sources not read in full

osha.gov, esfi.org, scouting.org, fmcsa.dot.gov, dol.gov and bls.gov refuse automated requests (403 through the proxy); they are linked as other ladders link them and cited by name only. The International Lineman's Rodeo and CUSP pages answered curl but WebFetch was not permitted to read them; both are cited only for what is common knowledge of them (the rodeo holds apprentice and journey-level events; CUSP is a utility safety credential).

## Open questions for review

- Whether minors enrolled in a school lineworker program may climb training poles (gate 1 allows it only where the program admits them; option (b) in FOR-JORDAN would make all climbing adults only).
- Whether NCCER's level-to-rung mapping and the Netzmonteur at 80 fit an expert's view.
- An expert should confirm the minimum approach distance, glove-testing and qualified-worker wording against current OSHA text.
