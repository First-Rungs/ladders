# Food Processing: source dossier (1.0.0)

Drafted 21 Dec 2026 by the Ladder Factory (drafted with AI; status draft until Independent Review and a plant operator or supervisor, a food safety lead and a dairy, milling or canning trainer review it). Queue item C28; coverage gap rank 1 in `catalog/coverage/GAPS.md` (4 O*NET, 58 ESCO and 5 apprenticeship titles).

**Kind and size.** One authored field ladder (Food & farming), id `food-processing` (existing catalog row, priority 3). Rungs 0 to 100 every 10, 61 can-dos. No finer rungs: each safety step falls on a rung of its own (stove and oven at 30, boiling-water canner at 40, a pilot plant at 50, a food plant at 60, lockout at 70).

## Scope decisions

- **The plant, not the kitchen and not the laboratory.** The ladder follows a product through a plant: intake, batching, the main processes, filling, cleaning, the safety plan and the people. The shared steps matter more than the product, so a miller, a dairy operator and a chocolate moulder can all climb it with their own examples.
- **One ladder for operators, technicians and engineers.** The operator's path reaches 70 at the end of an apprenticeship; the field's bachelor's degree sits there too. The scope says an operator can climb to 100 without a degree.
- **Neighbours.** Science, analysis and product development: Food Science. Fermentation, brewing, wine and spirits: Fermentation and Brewing (this ladder covers the plant side of cheese, yogurt and malt, following the catalog note of 20 Dec 2026 that kept malt kiln and germination operators here). Bread, cakes, hand-made chocolate and sugar work: Baking and Pastry. Slaughter and cutting: Butchery. Home canning: Food Preservation. Utilities and chemical plants: Process and Plant Operations. Machine repair: Industrial Maintenance. Production lines in general: Manufacturing Technology.
- **Tobacco is outside.** O*NET 51-3091.00 joins food and tobacco; only the food side is claimed. The scope says so.
- **Links.** `builds_on`: kitchen-science, cooking-basics, food-handling, food-preservation, food-science. `feeds`: quality-and-inspection, manufacturing-technology, fermentation-and-brewing. Food Science 1.0.2 and Food Preservation 1.0.1 now list this ladder in `feeds`; no can-do changed in either.

## How 100 was anchored

- **German Industriemeister in food (regulation of 31 January 2017, read at BIBB):** monitoring and improving processes, starting and stopping plant, keeping equipment and materials in good condition, planning, cost, quality and traceability, safety and hygiene rules, and leading, training and assessing people. The examination has a technical, an organisational and a leadership area, and asks for proof of trainer qualification. It is the model for 100-hands-2, 100-hands-3 and the whole of 90.
- **University of Nottingham, Food Process Engineering MSc (read):** a team design of a full process with material and heat balances, control, safety, environment and cost, then individual research. It is the model for 100-hands-1.
- **100 in First Rungs' words:** the trade-offs of a plant (100-head-1); limits for automation (100-head-2); a line designed or rebuilt to steady production (100-hands-1); a season of running a production area or small plant (100-hands-2); training others to a recognised examination (100-hands-3); refusing to ship (100-heart-1). "A production area or a small plant" keeps it within reach of a highly capable 24-year-old; directing a large plant is past 100.

## How the other rungs were anchored

- **70:** the end of a full apprenticeship. New York's dairy processor outline (read): about 6,000 hours over receiving, processing, pasteurizing, cleaning, troubleshooting, records and food safety. England's technical operator, level 3 (version 1.3, read): typically 30 months. Germany's Fachkraft für Lebensmitteltechnik, miller and dairy technologist profiles (read): 36 months each. Kansas State University's milling degree (read) sits here as Food Science's bachelor's degree does on its ladder.
- **60:** England's process operator, level 2 (versions 1.1 and 1.2 read; 1.2 is the live one): typically 12 months, under direct supervision.
- **50:** what those schemes teach first (safety, hygiene, cleaning, following procedures), prepared in a pilot plant or teaching kitchen.
- **0 to 40:** the field's own sequence at a safe size: weighing and packing, turning raw food into product, a packing line with friends, a tested canning recipe, a scaled-up batch and a trace. FFA's Milk Quality and Products page (read) supports 40.
- **80 and 90:** between the technical operator and the Industriemeister: owning a process and its safety plan, then leading people. The step matches Manufacturing Technology at 80 and 90.

## Credential placements

Read: the seven training and degree pages above; the IAOM course page (eight units, a certificate for each, a diploma for all); Penn State's Better Process Control School page (several days, for supervisors of acidified and low-acid canning, required by federal rules); Wisconsin's license page (tests for makers and pasteurizer operators arranged at the dairy plant; the experience required is not on the page; review read ATCP 69: up to 18 months for cheesemakers and 24 for buttermakers, less with approved courses or a degree).

Placed from neighbouring ladders, status checked only: FFA Food Science and Technology (50), accredited HACCP course (60), preventive controls training (70) as on Food Science and on Fermentation and Brewing; PMMI's first tests (50) as on Mechatronics. The FSPCA page loads its text by script, so only its title was seen.

Not placed:
- **RAPIDS 0211 (Freezer Operator, dairy) and 0333 (Miller, wet process):** no current federal work process for either was found, so they stay in the catalog and coverage rows and are not in the crosswalk.
- **Müllermeister, Molkereimeister and the Industriemeister in confectionery:** BIBB lists Molkereimeister as further training for dairy technologists and a confectionery Industriemeister for food technology operators; their regulations were not read. The Müllermeister and the Süßwarentechnologe apprenticeship were not looked up. All would sit near 100.
- **SQF Practitioner and BRCGS courses:** SQF's training address answered 404; only the two home pages were checked. They are ways to learn at 90.
- **Specialty Coffee Association roasting courses:** the course page could not be opened. The association's education page is a way to learn at 60.
- **Wisconsin's Master Cheesemaker program:** not opened; probably past 100, because it is for makers with long experience.
- **3-A and EHEDG:** hygienic design standards bodies; home pages only, linked at 80.
- **WorldSkills:** no food processing contest was looked for beyond the skills index, which was not read.
- **Scouting merit badges:** none is about food production; Cooking belongs to Culinary Arts.

## First job (workforce_entry)

Rung 50, method `job-data`: food production operator trainee, batching operator trainee, dairy processor apprentice. O*NET 51-3092.00 (read) puts food batchmakers in its Job Zone 1-2 band; 38 in a hundred respondents say a new hire needs a high school diploma, the most common answer, with some college (27) and a post-secondary certificate (22) next. `catalog/career-data.csv` lists moderate-term on-the-job training for all four occupations. The Bureau of Labor Statistics page refused scripts and is not cited. Manufacturing Technology puts its first production job at 40; 50 here is higher because a food plant trainee is trusted with hygiene and allergens from the first shift, and a reviewer may argue for 40. First plant work is described at 60, after 50's "ready to be hired", following docs/FIRST-JOB.md.

## Calibration

- **Food Science:** preventive controls training and the bachelor's degree at 70 match. Its first job is at 70 because its technologists need a degree; here the operator is the largest occupation.
- **Process and Plant Operations:** first job at 50 and field operator at 60 match. Its control room operator at 70 matches the leader of a process here.
- **Manufacturing Technology:** its lockout can-do is at 50 and here at 70, because operators in a food plant work as affected employees until they are trained and authorized. (Corrected by review: stripping a machine to clean it, at 60, is servicing under 29 CFR 1910.147, so the learner is trained, authorized and uses their own lock for that machine there; 70 is lockout for finding and fixing faults.) Its team leader sits at 70; here leading a shift is 90, after owning a process and a safety plan. That difference is an open question.
- **Industrial Maintenance and Mechatronics:** apprenticeship completion at 70 matches; the Industriemeister at 100 matches both.

## Automation check

`catalog/automation-exposure.csv` rates batchmakers, cooking machine operators and roasting and drying operators "higher" overall, driven by robots, and lower for AI. First-line supervisors rate higher for AI. No can-do from 50 up asks only for loading, watching or stacking: 50 reads a trend and an alert, 60 names what automation cannot see and does the changeover and cleaning it cannot, 70 finds causes, 80 tests a camera or a model on unseen product, 100 decides what may run alone. 60-hands-1 (running a line) is kept because running one is still how people learn to judge it.

## Who masters this field

New `field-interests.csv` row, code RCE from the profile (R 5.61, C 4.80, E 3.40): Food Batchmakers, Food Cooking Machine Operators, Food Roasting, Baking and Drying Machine Operators, Food Science Technicians, First-Line Supervisors of Production and Operating Workers, Industrial Production Managers. O*NET has no scores for 51-3099.00. Strongest styles: Dependability (2.44), Attention to Detail (2.35), Cautiousness (1.93), Integrity (1.41). Most distinctive: Leadership Orientation (+0.23), Cautiousness (+0.19), Attention to Detail (+0.01). Values: Support, Relationships, Independence. The two occupations new to the questionnaire were added to `careers.csv`, `career-interests.csv` and `career-traits.csv`. The two tools were run; rows they rewrote for other fields were put back as on main.

## Safety

- 30-hands-1: the ratified Culinary Arts rung 15 stove gate and Baking and Pastry rung 15 oven gate, word for word, with a closing passage. 40-hands-2 applies it to a larger kitchen and keeps minors off commercial mixers, slicers and grinders.
- 40-hands-1: the ratified Food Preservation rung 3 gates for the canner and for hot jars, word for word. The closing passage allows acid foods by an unchanged tested recipe only.
- 50-hands-1: the ratified Process and Plant Operations rung 40 lab gate, word for word, for a pilot plant or teaching kitchen.
- 60-hands-1: **new**, paid work in a food plant, held for Jordan; applied at 60-hands-3, 70-hands-2, 80-hands-2, 90-hands-1 and 100-hands-1.
- 60-hands-2: **new**, cleaning and sanitation, held for Jordan; applied at 80-hands-2, 90-hands-1 and 100-hands-1.
- 70-hands-1: the ratified Manufacturing Technology rung 50 lockout and tagout gate, word for word.
- Parent notes: 10-hands-1, 20-hands-1, 30-hands-3, 40-hands-3. In all, 12 gate entries (2 new, 4 reused, 6 that apply one of them) and 4 parent notes. No Head or Heart can-do carries one.
- **Canning.** 30-head-2 teaches why nobody invents a canning process; 40-hands-1 cans acid foods only; the 70 gate leaves commercial processes to a qualified process authority. The filing rule and the definition of low-acid food rest on the FDA page read; the trained-supervisor rule on Penn State's page. eCFR refused scripts, so the regulation itself was not read.
- **Youth labor.** The gate's lines rest on Fact Sheet #43 (read). It names no ages, following the writing rules. "Running production machinery is adult work" is First Rungs' choice and goes further than the law, which leaves some packing machines open to older teens.
- **Dust.** The Chemical Safety Board's page on the 2008 sugar refinery explosion was read. OSHA's combustible dust page refused scripts.
- The lines on ammonia, cleaning chemicals, confined spaces and compressed air rest on wording already in the repository and general knowledge, not on a fresh reading of a safety standard. A plant safety officer should check both new gates.

## Icon

New: `icons/food-processing.svg`, a hopper over a conveyor belt with a green bun on it. One green idea, three shapes, ink stroke 2.25, no fill. Rendered at 64 and 24 px beside Food Science (beaker and fork), Food Preservation (jar), Food Safety and Handling (pot and thermometer), Manufacturing Technology (factory and gear), Baking and Pastry (loaf) and Paper and Packaging (roll and box); a first version with a smaller drop of food was redrawn because it did not read as food. Added to `brand/ICON-MAP.csv`.

## Catalog and coverage

- `soc-coverage.csv`: 51-3091.00, 51-3092.00, 51-3093.00 and 51-3099.00 covered, direct. This ladder is added behind the present first ladder on 51-9012.00, 51-9111.00 and 51-9193.00; their status and fit are unchanged.
- `esco-coverage.csv`: 55 of the 58 planned rows covered, 49 direct and 6 partial (food production engineer, coffee taster, distillery worker, farm milk controller, food grader, liquor blender). **Three tobacco rows (curing room worker, leaf sorter, leaf tier) were left `planned`, because this ladder does not serve them;** Catalog & Taxonomy should choose another home. Two covered rows gained this ladder: dairy processing technician (now first) and packaging and filling machine operator.
- `apprenticeship-coverage.csv`: 0054 Buttermaker, 0065 Candy Maker, 0078 Cheesemaker, 0211 Freezer Operator (Dairy) and 0333 Miller, Wet Process covered, direct.
- `cip-coverage.csv`: 01.1002 and 01.0401 now lead here. `hecos-coverage.csv`: 100526 food and beverage production now leads here, direct; 101388 cereal science lists it second.
- `isco-coverage.csv`, `gaps.csv`, `GAPS.md` and the README totals were not regenerated, as in recent changes. CRLF kept in every coverage file.

## Sources opened this run

WebSearch 11; page and file reads 31 with curl, 42 in all, a little over the budget of about 40. WebFetch 0. Twelve of the 31 gave nothing usable: eCFR 21 CFR 113.10 (refused automated access), a Michigan State course page (empty), gesetze-im-internet.de, docs.legis.wisconsin.gov and education.sca.coffee (no connection), an Illinois Tech page, an older Nottingham page, a PMMI page, SQF's training page and a Skills England page for a version that does not exist (404), OSHA's combustible dust page and the BLS handbook page (403); the FSPCA page showed its title only. Link and title checks are not counted.

Links (21 Dec 2026): all 66 distinct addresses in the ladder were checked. 61 answered 200 on the last pass. Discover Dairy answered 200 on the first pass and 403 on the second. The four First Rungs addresses refused this environment. Google Books pages were matched by title.

Linked after a status or title check only, not read: every way to learn that is not named above as read, among them Food Processing Technology, Introduction to Food Engineering, the Dairy Processing Handbook, the National Center for Home Food Preservation pages, ServSafe, MSSC, IGP's Basic Milling Principles, the Center for Dairy Research, 3-A, EHEDG, IFTPS, SQF, BRCGS, EPA and Factory I/O.

A six-word overlap check of the ladder against the saved text of the pages read found only names of documents, occupations, agencies and credentials. The same check against every other ladder's can-dos led to three can-dos and one mentor check being reworded (50-head-1, 60-heart-1, 100-head-2).

## Open questions for review

- A plant supervisor: is 50 or 40 the fairer first job, is 60 fair after about a year on a line, and should leading a shift (90) come before owning a process (80)?
- A food safety lead: does a preventive controls course belong at 70 while writing the plan alone is 80, and are the validation lines at 80 right?
- A dairy, milling or canning trainer: does "a plant's key process" (70-hands-2) work for each, and are the Wisconsin licenses at 70 or nearer 60, given what ATCP 69 asks?
- A plant safety officer: the two new gates (see Safety).
- A German trainer: Fachkraft für Lebensmitteltechnik at 70 or 60, given that Mikrotechnologe sits at 60 on Semiconductor Technology and Mechatroniker at 70?
- Whether youth apprentices run packing machines in food plants in the United States (option (b) of the FOR-JORDAN item).
