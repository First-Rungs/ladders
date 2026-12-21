# Semiconductor Technology: source dossier (1.0.0)

Drafted 20 Dec 2026 by the Ladder Factory (drafted with AI; status draft until Independent Review and a process or integration engineer, a fab maintenance technician and a semiconductor or nanotechnology educator review it). Queue item C27; coverage gap rank 20 in `catalog/coverage/GAPS.md` (3 O*NET and 11 ESCO occupations).

**Kind and size.** One authored field ladder (Technology), id `semiconductor-technology` (existing catalog row, priority 3). Rungs 0 to 100 every 10, 61 can-dos. No finer rungs: each safety step falls on a rung of its own (battery circuits at 10 and 30, one school lab session at 40, a training cleanroom at 50, a fab at 60).

## Scope decisions

- **Making chips, not designing circuits.** The ladder follows the wafer: device basics, cleanroom practice, lithography, deposition, etching, oxidation and doping, polishing, measurement and yield, tool operation and maintenance, process integration, packaging, test and reliability, MEMS, photonic parts and nanofabrication. Design enters only where it meets the process: a small circuit in a free tool (40), a layout with its design rules explained (70), advising designers (100).
- **One ladder for technicians and engineers.** Both work on the same tools and data. The technician's path reaches 60 as a qualified worker; the engineer's degree sits at 70. The scope says a technician may climb past 60 without a degree by showing the same can-dos.
- **Neighbours.** Circuit design depth: Electrical Engineering. Boards and soldering: Electronics. Materials science: Materials Engineering. Computers as machines: Computer Hardware Engineering (catalogued, not written). Robots and controllers: Mechatronics and Automation. Production lines: Manufacturing Technology. Inspection as a career: Quality Assurance, Inspection and Testing. Optics: Photonics and Optics, listed in `catalog/coverage/new-ladders.csv` as a planned ladder.
- **Links.** `builds_on`: electronics, materials-engineering, chemistry, physics, basic-circuits, lab-safety-and-technique, microscopy. `feeds`: electrical-engineering, quality-and-inspection, manufacturing-technology. Two ladders were touched: Materials Engineering 1.0.1 (its scope called this ladder "catalogued"; it now links and feeds it) and Electronics 1.0.1 (`feeds`). No can-do changed in either.

## How 100 was anchored

- **Rochester Institute of Technology, Microelectronic Engineering MS (read):** graduate work in device physics, thin films, lithography materials and systems, and CMOS manufacturing with yield, statistics and factory performance, then a research project or a thesis with a defence. Its older Master of Engineering in manufacturing (read) no longer takes new students and is not mapped.
- **University of Texas at Austin, M.S. in Semiconductor Science and Engineering (read):** four tracks (manufacturing, circuits and systems, heterogeneous integration, devices), two laboratory courses, independent research and a master's report with a faculty and an industry adviser. It is why packaging, reliability and measurement sit inside 90 and 100.
- **San José State University, MSE Semiconductor Process Engineering outcomes (read):** process control, reliability, device physics, fabrication, and explaining problems to people from other disciplines.
- **100 in First Rungs' words:** the trade-offs across device, process, yield, reliability, package and cost (100-head-1); the rules for automated control and AI tools (100-head-2); a project from specification to tested, packaged parts (100-hands-1); original work defended before experts (100-hands-2); a plan to move a process from a lab towards production (100-hands-3); and responsibility for people, water, energy and warming gases (100-heart-1). It is worded at the level a strong master's graduate reaches, following the calibration of Materials and Marine Engineering, not as a fab manager.
- **Beyond 100:** a doctorate, leading integration of a new chip generation, directing a fab module or shared facility, writing equipment and safety standards. The field has no license, so the licensed-field ruling does not apply.

## How the other rungs were anchored

- **70:** RIT's Microelectronic Engineering BS (read): students design, make and test their own devices, learn simulation and design of experiments, do a two-course final project and four blocks of paid work; the university describes it as the nation's only ABET-accredited program in microelectronic engineering.
- **60 and 50:** U.S. Department of Labor Bulletin 2025-43 (read, with its embedded work process schedule): RAPIDS 3096, 2,700 to 4,000 hours, nine job functions from tool operation and fault data to wafer handling, and an outline of related instruction (electronics, cleanrooms, the industry, production). Its related instruction shaped 50; its job functions shaped 60.
- **0 to 40:** the field's own sequence brought down to safe materials: tape and a magnifier for contamination, sun paper for masks and exposure, layered film for alignment, a battery circuit for the transistor, then one supervised patterning session. SEMI Foundation's High Tech U (read) supplies classroom kits on circuits, sensors and coding.

## Credential placements

- **Semiconductor Fabrication 101 certificate (Purdue with Intel and UT Austin): 40.** Page read: free, self-paced, eleven to fifteen hours, with a virtual cleanroom. Knowledge only.
- **SEMI Foundation credentials: cleanroom micro-credential at 50, Fab Maintenance, Tools and Metrology micro-credential and EMT Certification at 60.** The SEMI Foundation page (read) names all three. SEMI's own announcement refused scripts; I-Connect007 published the same announcement and that was read for the format (multiple-choice tests run by NOCTI, and a practical test for EMT whose sites were still to be announced). These are new, and how employers value them is not known.
- **SEMI Semiconductor Technician Certification: 50.** Store page (read): twenty-two online courses and an exam, valid three years, sold for new hires as well as working staff. A technician may argue for 60.
- **RAPIDS 3096: start at 50, completion at 60.** The term is about one and a half to two years, shorter than the mechatronics apprenticeships that sit at 70.
- **A.A.S. in Semiconductor Manufacturing Technology, Hudson Valley Community College: 60,** as one example of many two-year programs (page read; the course list loads separately and was not read).
- **Penn State's Nanofabrication Manufacturing Technology Capstone Semester: 60** (page read): open to students of partner two-year, four-year and certificate programs.
- **Mikrotechnologe: 60.** The 1998 regulation (read, BIBB): three years, a semiconductor or microsystems focus, including setting process parameters, improving the process and planned maintenance. The end of that training leans towards 70, where Mechatronics places the Mechatroniker (three and a half years). A German trainer should judge.
- **Master's degrees at 100:** RIT, UT Austin and San José State.
- **Not placed.** ASTM E3059 and its companion guides: they tell colleges what a nanotechnology program should teach and are not certificates a person holds, so E3059 is only a source. Maricopa Community Colleges' ten-day Quick Start: every college page tried refused scripts, so it was not read. Tiny Tapeout: a way to learn, not a credential. The Electronics merit badge: it belongs to Electronics. NSF's National Nanotechnology Coordinated Infrastructure: search results show NSF now funding a successor network, so its site was dropped as a link. Southampton's MSc Micro and Nanotechnology: closed for 2026 entry when read. TU Dresden's Nanoelectronic Systems master's: the DAAD page answered 503. IEEE Electron Devices Society: its site refuses scripts.

## First job (workforce_entry)

Rung 50, method `job-data`: wafer fab operator trainee, semiconductor technician apprentice, cleanroom technician trainee. O*NET 51-9141.00 (read) puts the occupation in its Job Zone 1-2 band, and 84 in a hundred respondents say a new hire needs a high school diploma or equivalent. The bulletin sets no education requirement of its own. Electronics and Mechatronics also place their first technician job at 50. O*NET rates Nanotechnology Engineering Technologists and Technicians higher (Job Zone 4 in `catalog/career-data.csv`), which fits 60 to 70 here. First production work is described at 60, after 50's "ready to be hired", following docs/FIRST-JOB.md.

## Calibration

- **Materials Engineering:** bachelor's at 70 and master's at 100 match. Its first job is at 70 because its technicians belong to other ladders; here the technician is the field's own largest occupation.
- **Electronics and Mechatronics:** first job at 50 in all three. Mechatronics' apprentice works under lockout at 60, as here.
- **Chemistry:** its rung 25 lab gate comes here at 40, so the learner meets a chemical only after Chemistry would allow it.
- **50 in the middle** is a school leaver ready for a fab's training; **20** is a careful series of sun prints; **80** is an engineer or senior technician who owns a process.

## Automation check

`catalog/automation-exposure.csv` rates Semiconductor Processing Technicians "higher" overall, driven by robots, and lower for AI; Microsystems Engineers "higher", driven by AI. Overhead transport, recipe control, fault detection and virtual measurement already do most loading, watching and adjusting. No can-do from 50 up asks only for that work: 50 checks a software-made batch plan and decides from a chart; 60 judges fault alarms against evidence and does the maintenance and diagnosis; 80 tests a machine-learning model on wafers it has not seen; 90 judges a recipe optimizer; 100 sets what automation may change alone. 60-hands-1 (running wafers) is kept because certification on tools is still how people learn to judge them, above all in pilot lines and shared labs.

## Who masters this field

New `field-interests.csv` row, code RIC from the profile (R 5.91, I 5.07, C 4.68): Semiconductor Processing Technicians, Nanotechnology Engineering Technologists and Technicians, Microsystems Engineers, Electronics Engineers Except Computer, Manufacturing Engineers and Materials Engineers. Strongest styles: Attention to Detail (2.78), Dependability (2.48), Cautiousness (2.25), Intellectual Curiosity (2.03). Most distinctive: Innovation (+1.00), Intellectual Curiosity (+0.89), Cautiousness (+0.51). Work values: Support, Working Conditions, Achievement. Habits chosen: Digging deeper, Trying new ways, Thinking before acting, Attention to detail, Following through. The three occupations new to the questionnaire were added to `careers.csv` and `career-interests.csv`, and two of them to `career-traits.csv` (51-9141.00 was already there). `tools/field-riasec.mjs` and `tools/who-masters.mjs` were run; rows they rewrote for other fields were put back as on main.

## Safety

- 10-hands-2 and 30-hands-1: the Basic Circuits "series and parallel" battery gate, word for word, with a closing sentence. It is in the repository but not listed in `ops/ratified`.
- 40-hands-1: the ratified Chemistry rung 25 lab gate, word for word; the closing sentence leaves developer and etchant with the teacher, keeps the ultraviolet lamp in a closed box, and rules out strong acids, hydrofluoric acid, TMAH developer and process gases.
- 50-hands-1: **new**, teaching, college and university cleanrooms, held for Jordan. Independent Review added concentrated tetramethylammonium hydroxide (TMAH) to the list kept with trained adults: the University of Pennsylvania fact sheet (read) carries the 25% solution's warning that it is fatal in contact with skin. Applied at 70-hands-1, 90-hands-1 and 90-hands-2.
- 60-hands-1: **new**, paid work in a production fab, assembly plant or test floor, held for Jordan; the rung 50 gate applies as well when the work is in a university or shared research cleanroom. Applied at 80-hands-1 and 80-hands-2.
- 60-hands-2: the ratified Manufacturing Technology rung 50 lockout and tagout gate, word for word, with a closing sentence on vacuum, radio-frequency power, heat and leftover gas.
- 60-hands-3 applies the fab and lockout gates; 70-hands-2 and 100-hands-1 apply the cleanroom or fab gate by where the work is done.
- Parent notes: 10-hands-1 (loose circuit board), 20-hands-1 (sun paper), 40-hands-2 (online accounts, payment and public files).
- In all, 14 gate entries (2 new, 8 that apply them, 4 reused) and 3 parent notes. No Head or Heart can-do carries one; 50-head-2 only explains the dangers.
- Reused wording was compared by script with its sources: all four match.
- Hydrofluoric acid and toxic or self-igniting gases appear only in Head can-dos and in the gates that keep them with trained, authorized adults. OSHA's semiconductor page refused scripts and NIOSH's pocket guide did too, so the hazard lines rest on wording already in the repository and on general knowledge, not on a fresh reading of a safety standard. A fab safety officer should check the gas list, the TMAH line, the calcium gluconate line and the second-person rule.
- That adults-only fab work is First Rungs' choice, not a statement of law; youth-labor rules were not read again this run.

## Icon

`icons/semiconductor-technology.svg` already existed (a wafer with a flat edge and a grid of chips at opacity .45, one chip in green) and is kept. Checked against `brand/ICONS.md`: 48 by 48 canvas, ink stroke 2.25 with round caps and joins, no fill, one green idea, `<title>` Semiconductor Technology, three shapes. It is listed in `brand/ICON-MAP.csv`.

## Catalog and coverage

- `catalog.csv`: O*NET codes 17-3026.01 and 17-2199.06 added beside 51-9141.00, the apprenticeship, and a note.
- `soc-coverage.csv`: 51-9141.00, 17-3026.01 and 17-2199.06 direct; 17-2199.09 Nanosystems Engineers stays partial and now names this ladder in place of Electrical Engineering (the file holds three ladders at most).
- `esco-coverage.csv`, 11 rows: eight direct; microelectronics designer, integrated circuit design engineer and optoelectronic engineering technician partial, with Electronics or Electrical Engineering first.
- `cip-coverage.csv` 15.0616 and `hecos-coverage.csv` 100168: the live ladder is now this one instead of a neighbour.
- `apprenticeship-coverage.csv` has no row for RAPIDS 3096 (the code postdates the list it is built from), and adding one would change the published totals, so it is left to Catalog & Taxonomy. `gaps.csv`, `GAPS.md` and the README totals were not regenerated, as in recent changes. CRLF kept in every coverage file.

## Sources opened this run

WebSearch 14; page and file reads 29 with curl, 43 in all, a little over the budget of about 40. Seven of the 29 gave nothing: two semi.org pages, a Maricopa and an Estrella Mountain college page and OSHA's semiconductor page (403), a Mesa college page (no answer) and a DAAD page (503). WebFetch 0. Link checks and page-title checks are not counted.

Links (20 Dec 2026): of the 76 distinct URLs in the draft (Independent Review added two sources, both 200), 73 answered 200 at the address given and sunprints.org answered 200 with a trailing slash. The two YouTube videos answered 429 to the bulk check; YouTube's own oEmbed service confirmed both titles and channels. Open Library could not be reached this run, so book links go to Google Books by ISBN, and each page title was matched to the book.

Linked after a status or title check only, not read: the MIT OpenCourseWare courses other than 6.152J, Coursera courses, PhET, SparkFun, All About Circuits, Explain that Stuff, Molecular Expressions, ASML, the Computer History Museum pages, KLayout, OpenROAD, the SkyWater design kit, NandGame, SiliWiz, nanoHUB, IMAPSource, the NIST handbook, BYU Cleanroom, the Berkeley NanoLab, Portland Community College, the Apprenticeship Job Finder, Science Buddies, the RAIN page and the two O*NET pages for 17-2199.06 and 17-3026.01.

A seven-word overlap check of the ladder against the saved text of the pages read found only names of credentials, institutions and documents, and web addresses.

## Open questions for review

- A fab technician or trainer: does 50 match what a new hire is asked to know, is 60 fair for the end of an 18-to-24-month apprenticeship, and does SEMI's technician certification belong at 50 or 60?
- A process or integration engineer: are 80 and 90 the right way round for someone who works in a fab first and studies later, and is 100-hands-3 (a plan to move a process towards production) within reach of a master's graduate?
- A fab safety officer: the two new gates (see Safety).
- An educator: can a school or makerspace run 40-hands-1 often enough to expect it, and is the RAIN remote service still taking school bookings (the page read dates from 2017)?
- A German trainer: Mikrotechnologe at 60 or 70?
- Whether youth apprentices work in fabs anywhere in the United States (option (b) of the FOR-JORDAN item).
