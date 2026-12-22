# Collision Repair: source dossier (1.0.0)

Drafted 21 Dec 2026 by the Ladder Factory (drafted with AI; status draft until Independent Review and a collision repair technician, a refinish technician and an estimator or shop owner review it). Queue item C31; coverage gap rank 4 in `catalog/coverage/GAPS.md`.

**Kind and size.** One authored field ladder (Trades & making), id `collision-repair` (existing catalog row, priority 3). Rungs 0 to 100 by tens plus 35 and 45, thirteen in all, 67 can-dos. Rung 35 is a finer rung because a school collision shop (sanders, grinders, filler, heat tools) needs its own gate before light repair at 40; rung 45 because spraying isocyanate paints in a booth and welding the coated steel of car bodies are the two largest safety steps before a first job, as Automotive Technology uses 35 and 45 for its shop and customer-car gates.

## Scope decisions

- **Two paths from rung 60.** Body repair and refinishing are separate trades in Canada (two Red Seal trades) and England (two Level 3 standards), and O*NET's job titles for 49-3021.00 include both body and refinish technicians. Below 60 every learner does both; from 60 one hands can-do names a body path and a refinish path, and the mentor checks the path practised, as on Roofing and Masonry.
- **Automotive Technology** keeps mechanical and electrical service and diagnosis. It already says collision repair and refinishing are their own trade; it was not changed. Its ratified gates (rung 35 shop tools, rung 45 customer cars, the airbag entry, the high-voltage rule and the rung 80 high-voltage gate) are reused here, and its placements (first job 50, ASE Master at 80, master technician at 100) are matched.
- **Painting and Finishing** already names this ladder for car refinishing; not changed.
- **Welding** keeps welding as a trade; here only car-body joining by the maker's method. Welding Basics is linked as a way to learn at 35, not wired: it welds only clean mild steel, and car bodies are coated.
- **Glazing** keeps auto glass; **Insurance and Risk** keeps claims work. Estimating for the repair is here at 90.
- **Building new bodies, trailers and caravans** is part of the German trade (two of the three master project choices) but not of the U.S., Canadian or English collision trades; it is named in the scope and not climbed.
- **Skill ladders.** Scale Model Building counts toward rung 20 (1.0.3): four of five can-dos met (filling and sanding, priming and painting to a line with colour matched to references, fixing flaws before the next coat, and how an airbrush works and why it needs a booth and respirator); the layers of a car's finish are not. Car Washing and Detailing, Car Care and Maintenance and RC Cars were considered: none meets a whole rung here, so they are linked as ways to learn or `builds_on` only, with no version change.

## How 100 was anchored

No U.S. or Canadian "master" title in collision repair asks for more than certification tests and experience. ASE uses "Master Collision Repair Technician" for B2 to B5, which is journey level here, as ASE Master Automobile Technician is on Automotive Technology. The top follows the **German master examination in the Karosserie- und Fahrzeugbauer trade** (KaFbMstrV 2020, read in German):

- Section 2 (the master's occupational profile): running the business (costs, training, quality, safety law, data protection, environment, digital technology), advising customers and pricing, identifying damage and choosing repair alternatives, testing and adjusting electrical, hydraulic and assistance systems, coding and calibrating electronics, surface treatment with low-solvent products, straightening and joining methods, the makers' requirements, planning with computer systems and simulation, quality control and documentation.
- Section 4 (master project, body repair branch): a customer order over four working days with damage analysis, a computer estimate, repair alternatives compared and the chosen route justified, a work plan; body and chassis measured, the body repaired, the chassis repaired, a replacement part made; results recorded, checked and judged. Weighting 30 planning, 60 execution, 10 documentation.
- Section 5 (technical interview, up to 30 minutes) and section 6 (a six-hour situation task: faults found and fixed in four of the car's systems, which may include high-voltage, assistance and safety systems, or paint work: judging a coating and refinishing a part).
- Sections 8 and 9 (Part II, written): customer requirements, delivering and handing over work, and running the business.

Rung 100's six can-dos follow this breadth in First Rungs' words: plan and justify the route (head-1), judge new tools from evidence (head-2), run the business (head-3), the master repair with a hand-made part (hands-1), system faults after a repair (hands-2) and training others (heart-1). The training of trainers (Part IV) was not read.

The refinish path has no equal German master title for vehicle painters that was read (vehicle painters train in the painters' and varnishers' trade); the refinish path tops out at 90 in its own credentials and reaches 100 through the whole-repair can-dos. A reviewer should say whether that is fair.

## How the other rungs were anchored

- **90:** ASE B6 (for estimators in shops, at insurers and as adjusters; two years as an estimator, ASE work experience page), I-CAR Platinum in the Estimator and Production Management roles, the WorldSkills Competition, and O*NET tasks for estimating and supervising.
- **80:** ASE Master Collision Repair Technician (B2 to B5; B6 not needed; ASE page read), I-CAR Platinum (ProLevels 1 to 3, six course credits a year to keep it; I-CAR page read), the Red Seal trades, England's panel and paint standards (Level 3, typically 36 months; Skills England pages read), the German journeyman examination (training three and a half years; KfbauMechAusbV section 2 read), New York's RAPIDS-linked outline (about 8,000 hours, 144 class hours a year; PDF read), and WorldSkills national finals.
- **70:** single ASE B-series certifications (one to three years' repair experience by test, with formal training able to count for part; certifications last five years) and I-CAR ProLevel 2; structural pulling and sectioning, and hard colours and blends, from New York's outline and the two England standards.
- **60:** I-CAR ProLevel 1 and EPA 6H painter training (topics: spray gun set-up, spray technique, booth and filter care, the rule; within 180 days of hire; refresher every five years; EPA's example form read).
- **50:** entry to paid work. ASE Entry-Level collision tests (five named on the ASE Education Foundation page), accredited programs, SkillsUSA's three collision contests (named in `crafts-coverage.csv`; the contest page shows no text to this environment).
- **45, 40, 35:** a school or pre-apprenticeship collision program. **30 to 0:** home, makerspace and models.

## Apprenticeship

The catalog says "y: Automobile Body Repairer (RAPIDS 0024)". The national RAPIDS listing was not opened; New York's time-based Auto Body Repairer and Painter outline (O*NET 49-3021.00, about 8,000 hours) was read and is cited for length and work processes. `apprenticeship-coverage.csv` now marks 0024 covered (completion at 80), 0598 Truck Body Builder covered in part, and 0381 Painter, Transportation Equipment adds this ladder beside Painting and Finishing.

## First job (workforce_entry)

Rung 50, method `job-data`: collision repair helper, prep technician, apprentice body technician. O*NET (page read) puts 49-3021.00 in job zone 1-2 (high school diploma or less; a few days to a year of training on the job), and `catalog/career-data.csv` gives the BLS training category as long-term on-the-job training. New York's outline begins with shop routine, trim removal and basic metal work, which is what rung 50 holds. Three neighbours (Automotive Technology, Solar Installation, Roofing) also place the first job at 50.

## Calibration

- **Automotive Technology:** shop gate at 35, customer cars at 45, first job at 50, ASE Master and completed apprenticeship at 80, foreman at 90, master technician at 100, high voltage only from 80. Matched here.
- **Electrical Trade and Plumbing:** apprenticeships of about 8,000 hours complete at 80. Matched (New York's outline is the same length).
- **Painting and Finishing:** journey card at 70. Refinish credentials here sit at 70 (ASE B2) and 80 (Red Seal, England), one step later, because a refinisher's apprenticeship is longer and the booth gate sits at 45.

## Automation check

`catalog/automation-exposure.csv` rates body repairers "some" (robots), coating and spraying operators "higher" and auto damage appraisers "higher" (AI). Insurers write estimates from photos with software and AI, measuring systems and spectrophotometers read frames and colours, and robots paint new cars in factories (named from general knowledge; no source on them was read). The can-dos ask for judgment of that work: 30-head-2 tests a colour app against the car, 70-head-2 checks a measuring report and a colour formula against hand measurement and spray-out cards, 90-head-2 checks a photo or AI estimate against the torn-down car, 100-head-2 judges new tools and automated systems from evidence.

## Who masters this field

New `field-interests.csv` row, code RCE from the profile (R 6.21, C 4.2, E 2.5, I 2.28): Automotive Body and Related Repairers; Coating, Painting, and Spraying Machine Setters, Operators, and Tenders (the 2018 home of vehicle painters); Insurance Appraisers, Auto Damage; Automotive Glass Installers and Repairers; First-Line Supervisors of Mechanics, Installers, and Repairers; Automotive Service Technicians and Mechanics. All six were already in `careers.csv` and have Work Styles data. Strongest: Attention to Detail (2.36), Dependability (2.26), Cautiousness (1.83), Integrity (1.45), Perseverance (1.35). Most distinctive: Cautiousness (+0.1), Attention to Detail (+0.03), both slight. Work values: Support, Independence, Relationships. `tools/who-masters.mjs` and `tools/field-riasec.mjs` were run; every row they rewrote for other fields was put back as on main, so only this field's rows changed.

## Safety

Seven new or adapted gates on seven can-dos, held for Jordan in `ops/FOR-JORDAN.md`, and eight more can-dos that apply them; eleven gate entries reuse approved wording word for word; three parent notes (a new parked-car note at 0 and 10, and the Scale Model Building rung 2 paint note at 20).

- **Read:** EPA's 6H pages and example painter-training form; Order 14 (29 CFR 570.65: reciprocating saws and abrasive cutting discs are named, and apprentices and student-learners are exempt under 570.50); the Red Seal descriptions (chemicals, frame equipment, sharp metal, lifting).
- **Named, not read this run:** OSHA's respiratory protection standard (29 CFR 1910.134) and spray finishing standard; the gate states only that a program, a medical check, a fit test and training come first. NIOSH's isocyanate research refused this environment (403). The lines on isocyanate asthma, styrene and peroxide hardeners, zinc fume, aluminium dust, pulling chains and resistance spot welding rest on common trade knowledge and should be checked first by a collision instructor and an industrial hygienist.
- **Choices beyond the law:** frame machines and welding on customer cars are for adults or registered apprentices only (gates at 60 and 70); no isocyanate product below rung 45; no spraying at rung 35; nothing high-voltage below 80. Federal youth-labor rules do not name spray painting or collision work as such; the gates say so and leave stricter state rules in force.
- dol.gov's Fact Sheet 43 and YouthRules pages refused this environment (403), so the younger-teen sentence in the rung 50 gate is the ratified Automotive Technology wording, not re-read.

## Icon

Reused: `icons/collision-repair.svg`, already in `brand/ICON-MAP.csv`: a car outline with a green hammer above the front. `ladder.yaml` names it with `icon: collision-repair`, as Solar Installation does.

## Catalog and coverage

- `catalog.csv`: the row's notes column now dates the draft and names the paths and anchors. No codes changed.
- `soc-coverage.csv`: 49-3021.00 covered, direct; 13-1032.00 and 51-9124.00 gain this ladder.
- `cip-coverage.csv`: 47.0603 now leads here. `crafts-coverage.csv`: two Red Seal trades and three SkillsUSA contests covered. `trade-schools-coverage.csv`: collision repair covered. `esco-coverage.csv`: coachbuilder covered in part; vehicle restoration technician gains this ladder. `apprenticeship-coverage.csv`: as above.
- `field-interests.csv`, `field-riasec.csv` and `field-traits.csv`: this field's rows. `gaps.csv`, `GAPS.md`, `docs/coverage/career-gaps.md` and the README totals were not regenerated, as in recent changes.

## Credentials considered and not placed

- **Collision Repair Education Foundation** (scholarships, tool grants and school support): its site did not answer this environment; not linked. A reviewer should add it at rungs 35 to 50 if it loads.
- **Car makers' certified collision networks and I-CAR Gold Class:** they certify shops, not people. Gold Class is a way to learn at 90 and 100.
- **ASE Education Foundation collision program standards (hours, task lists):** not read; the accreditation page is linked without detail.
- **England's accident repair technician standard (ST0352), the German vehicle painter's training (Fahrzeuglackierer) and the painters' master title:** found, not read.
- **State auto damage appraiser licenses:** not read; Insurance and Risk holds claims work.
- **OSHA 10-hour card:** osha.gov refuses this environment, so it is not placed here.

## Sources opened this run

WebSearch 11; page and file reads with curl 24 (one of them the archive.org search for books); 35 in all. Reads that gave nothing usable: the Collision Repair Education Foundation (no answer, twice), NIOSH's isocyanate study (403) and SkillsUSA's contest page (loaded but shows no contest text). The German training regulation failed once and loaded on the second try. Status checks of links are not counted.

Links: every address in the ladder was checked with curl on 21 Dec 2026. All answered 200 except the two gesetze-im-internet.de regulations, which dropped the connection on most checks; both loaded and were read earlier the same day (the same behaviour Solar Installation's review saw on that site). Linked after a status check only, not read: the ways to learn other than the ASE, I-CAR, EPA, O*NET, New York, Red Seal, Skills England, WorldSkills and Cornell (570.65) pages, and the five Internet Archive books (found by the archive's search, not opened).

A six-word overlap check of every can-do, mentor check, summary, story and note against the saved text of the pages read found only titles, organisation names, a rule citation and the phrase "primer, base coat and clear coat".

## Open questions for review

- A collision instructor: is it right that rung 40 sprays only isocyanate-free primer under the Painting and Finishing rung 30 rules, and that two-part products wait for 45?
- An industrial hygienist: are the respirator lines in the rung 45 gate right, and should the gate name supplied air for isocyanate clear coats?
- A shop owner: are frame machines at 70 for adults and registered apprentices only too strict, given Order 14 exempts apprentices only for saws and cutting discs?
- Is the refinish path's top (90 by credentials, 100 by the whole-repair can-dos) fair to master painters?
