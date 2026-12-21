# Solar Installation: source dossier (1.0.0)

Drafted 21 Dec 2026 by the Ladder Factory (drafted with AI; status draft until Independent Review and a solar contractor, a licensed electrician and a NABCEP-certified installer review it). Queue item C30; coverage gap rank 3 in `catalog/coverage/GAPS.md`.

**Kind and size.** One authored field ladder (Trades & making), id `solar-installation` (existing catalog row, priority 3). Rungs 0 to 100 by tens plus 45, twelve in all, 67 can-dos. Rung 45 is a finer rung because live direct current and work at height need their own gate before a first job, as on Electrical Trade.

## Scope decisions

- **Photovoltaics first, storage and solar heating as specialties.** From 70 one hands can-do is met on battery storage or solar water heating. Storage has its own NABCEP certification. Solar heating has a NABCEP certification in the 2024 handbook, an O*NET occupation and a small part of California's C-46 examination, so it is a path here and not a ladder of its own.
- **Electrical Trade** keeps building wiring and the electrician licenses. Where the law lets only electricians wire solar, the learner climbs both. That ladder already lists this one in `feeds`; it was not changed. It maps the NABCEP PV Associate at its rung 80 as an optional extra for electricians. Here and on Energy Systems the credential sits at 60, because it asks for a course or six months' work. A maintainer may want to move it there.
- **Energy Systems** keeps engineering, grid, plant operation and energy management. It already gave this ladder the PVIP; its scope now drops "(catalogued)" (1.0.1). Its first job is also at 50.
- **Roofing** keeps the roof itself; its scope now names this ladder for rooftop solar (1.0.1). Mounts and their waterproofing are here.
- **Solar Power Projects** counts toward rung 20 and names this ladder as the home of rooftop systems (1.0.1). All five can-dos of rung 20 are covered (one depends on the device chosen); three can-dos of rungs 0 and 10 are not, and two are met except for one part. They are listed by ID on that ladder's last rung.
- Power Line Work still says "Solar Installation (catalogued)" in its scope. It is not wrong and was left alone.

## How 100 was anchored

No master title for solar installers was found. Three sources define the top.

- **German master examination in the electrical trade** (regulation of 2024, read in German). In the energy and building technology branch the candidate plans a customer's project with a draft, calculations, drawings and a costing, installs and sets it up, starts it, measures it and writes the test record, in four working days, then discusses it with the examiners. A separate task asks for faults to be found and put right in the other branches. Making, storing and delivering electricity in buildings is in the list of work. Part II of the same regulation (section 11) covers running and organizing a business in the trade (read in Independent Review). The part of the wider master examination on training others was not read.
- **NABCEP PVIP and ESIP** show the breadth of solar and storage work by one person, but at 80: they ask for decisions on a few finished systems.
- **California's C-46** shows the contractor. It asks for four years at journey level, with up to three years' credit for training, so a highly capable learner can hold it before 100. Roofing also puts contractor licenses near 90.

## How the other rungs were anchored

- **90:** O*NET's Solar Energy Installation Managers (job zone 3) and the C-46 license and study guide.
- **80:** NABCEP board certifications, from the September 2024 handbook and the current web pages. PVIP: OSHA 10, 58 hours of advanced training, six project credits (a system of 1 to 999 kW is two, a larger one three). ESIP (web page): OSHA 30, 58 hours, six credits on its own scale. PV Design Specialist: 24 hours, twelve credits of the candidate's own designs. PV Commissioning and Maintenance Specialist: OSHA 30, 24 hours, twelve credits.
- **70:** Oregon's limited renewable energy technician rule (4,000 hours, at least 1,000 in photovoltaics and 1,500 on inverters, batteries and the rest of the system, 288 hours of class), PV Installer Specialist (24 hours, six credits) and England's unit AU0007 (for electricians who are already qualified). Oregon is one state's example. The size limit and other limits on that license were not read.
- **60:** NABCEP's associate credentials and OMAT; NCCER's first level in solar.
- **50:** entry to paid work. **45:** what a learner must know before a site. **40:** a school or pre-apprenticeship lab. **30 to 0:** survey, modelling, measuring and noticing.

## Apprenticeship

The catalog says "n" and the queue says three "apprenticeship or trade titles". Both are right. The three titles are two NCCER crafts (Alternative Energy, Solar Photovoltaics) and one trade-school title, not registered apprenticeships. The Office of Apprenticeship wrote in August 2023 (Bulletin 2023-124) that no solar-only occupation, installers and technicians included, was approved nationwide, and that solar work is done by electricians, laborers, ironworkers, operating engineers and carpenters. Its bulletin of 25 Nov 2025 (2026-03) lists the solar industry's national guidelines under Electrician (RAPIDS 0159). The present occupation list was not opened, so a title approved after August 2023 could have been missed. State agencies can approve their own; Oregon's rule shows one. The column stays "n" and the note says why.

## First job (workforce_entry)

Rung 50, method `job-data`: solar installation helper, solar installer trainee. O*NET (page read) puts the occupation in job zone 1-2. The BLS handbook page refuses this environment and is not cited. The 50 can-dos leave all electrical connection to others, so the rung holds in states that keep wiring for electricians.

## Calibration

- **Electrical Trade:** apprenticeship starts at 50 and the journeyman license is at 80, because that apprenticeship takes about twice the hours. A 4,000-hour limited license at 70 fits below it.
- **Energy Systems:** associate at 60, board certification at 80: the same.
- **Roofing:** helper at 50, on roofs at 60, journey level at 70, contractor near 90, German master at 100: the same shape.

## Automation check

`catalog/automation-exposure.csv` rates installers "some", installation managers "some", engineers and sales assessors "higher". Machines now draft layouts, estimate output and measure roofs, and module-setting robots work on large sites (named from general knowledge and the task brief; no source on them was read). The can-dos ask for judgment of that work: 30-hands-2 and 30-heart-1 question a model, 70-head-2 corrects a software or AI layout, 90-hands-3 tests each tool against hand checks, 90-head-2 reviews drafted contracts, 100-head-2 judges products from evidence.

## Who masters this field

New `field-interests.csv` row, code RCE from the profile (R 6.06, C 4.07, E 3.10, I 3.07): Solar Photovoltaic Installers, Solar Energy Installation Managers, Solar Thermal Installers and Technicians, Electricians, Solar Sales Representatives and Assessors, Solar Energy Systems Engineers. Only installers and electricians have Work Styles data. Strongest: Dependability (2.65), Attention to Detail (2.47), Cautiousness (2.42), Integrity (1.81), Perseverance (1.65). Most distinctive: Cautiousness (+0.69). Two careers were added to `careers.csv`. The two tools were run and the rows they rewrote for other fields were put back as on main.

## Safety

Eight new or adapted gates on nine can-dos (the lead-acid gate at 40 was added in Independent Review), held for Jordan in `ops/FOR-JORDAN.md`; seven can-dos apply them; five entries reuse approved wording word for word and one with a phrase changed; two parent notes reuse Solar Power Projects.

- **Read:** SafeWork NSW's guide to safe solar installation (Australia: falls, live modules, attics, lifting, wind and heat, asbestos), OSHA's fall protection duty (29 CFR 1926.501) and electric circuit rule (1926.416), and Order 16 (29 CFR 570.67). Orders 14 and 17 (570.65 and 570.68) were read in Independent Review for the rung 50 gate. Order 16 does not name solar; its definition takes in work on, or close to, a roof and similar work, so it is read here as covering rooftop solar.
- **From general trade knowledge or existing First Rungs gates, not traced to a leading source this run:** the lead-acid rules, the direct-current arc and connector rules, matching connector makes, the maker's waiting time for capacitors, battery fire behavior (burning again, toxic and explosive gas), scald, pressure and valve rules for solar heating, the note that modules act as sails, commercial drone certificates, and youth limits other than Order 16. A licensed electrician and a solar trainer should check these lines first.
- **Not read:** NFPA 70, 70E and 855 (named only). Statements about rapid shutdown, coldest-day string voltage and firefighters' paths rest on general knowledge of the code.
- The voltage limit for the training rig is left to the program; an instructor should say whether a number belongs in the gate.
- Rungs 30 and 40 keep learners off roofs. 40-hands-1 is a low practice roof under the training-yard gate.

## Icon

Reused: `icons/solar-installation.svg`, already in `brand/ICON-MAP.csv`: a house with a panel on its roof in Rung Green. It meets brand/ICONS.md (canvas, stroke, one green idea, title). Solar Power Projects keeps its own.

## Catalog and coverage

- `soc-coverage.csv`: 47-2231.00, 47-1011.03, 47-2152.04 and 41-4011.07 covered, direct.
- `esco-coverage.csv`: solar energy technician covered, direct; solar power plant operator covered, partial (Energy Systems first); solar energy sales consultant gains this ladder second.
- `cip-coverage.csv`: 15.0505, 15.1703 and 47.0703 now lead here. `crafts-coverage.csv`: Solar Photovoltaics direct, Alternative Energy partial. `trade-schools-coverage.csv`: solar installation direct.
- `catalog.csv` gains two O*NET codes and a dated note. `gaps.csv`, `GAPS.md`, `docs/coverage/career-gaps.md` and the README totals were not regenerated, as in recent changes.

## Credentials considered and not placed

- **Energy and Sustainability merit badges** (the catalog's youth programs): scouting.org refused this environment, so the requirements were not read and neither is mapped. Energy Systems maps Energy at its rung 30.
- **OSHA 10-hour card:** placed at 50 without a link, because osha.gov refused this environment. NABCEP's handbook confirms the program and the hours.
- **NABCEP PV Technical Sales, PV System Inspector and Solar Heating System Inspector:** left out, as sales and inspection belong to neighbours.
- **MCS (United Kingdom):** only its home page loaded and it was not read; it certifies companies as far as we know.
- **SkillsUSA:** the contest list in `crafts-coverage.csv` has no solar contest.
- **SEI, GRID Alternatives, SEIA, NEED, ESFI, IAEI's own site:** refused this environment; not linked. SEI's textbook and courses are widely used in the trade and a reviewer should consider adding them.
- **State licenses beyond Oregon and California:** not read. IREC's database page loaded, but no state entry was opened.

## Sources opened this run

WebSearch 8; page and file reads with curl 32; 40 in all. Seven reads gave nothing usable: OSHA (403), two old NABCEP addresses and an NCCER address (404), eCFR (a page asking for a human check), a CDC copy of a safety manual (403) and the MCS home page (nothing on its installer rules). Five more requests to Open Library for books failed. Status and title checks of links are not counted.

Links: every address in the ladder was checked with curl on 21 Dec 2026 and answered 200; the German regulation did so when it was read and then dropped the connection on a later check. Linked after a status or title check only, not read: all ways to learn other than the NABCEP, Skills England, SafeWork NSW, O*NET, WorldSkills UK, California, German and Cornell (570.67 and 1926.501) pages.

A six-word overlap check of every can-do, mentor check, summary and story against the saved text of the pages read found nothing.

## Open questions for review

- A solar contractor: is energized testing at 70 right for a person with a limited license, and is one specialty at 70 too much or too little?
- A licensed electrician: are the string and lockout lines in gates 45, 60 and 70 exact?
- NABCEP: is the Solar Heating Installer certification still open? The 2024 handbook has it and the current page does not.
- A German or Austrian master electrician: does the example at 100 match a real master project?
