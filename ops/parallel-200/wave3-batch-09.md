# Wave three, batch 09: field ladders from the coverage list

Owner: parallel drafting thread 09, the same thread that owns `batch-09.md` and `wave2-batch-09.md`. Only this thread edits this file. Work top to bottom.

Why these: `catalog/coverage/new-ladders.csv` lists 79 proposed ladders that close the last gaps in degree coverage (`catalog/coverage/DEGREES.md`) and career coverage. Wave three splits them across the ten drafting threads by row: batch 09 takes data rows 9, 19, 29, 39, 49, 59, 69 and 79. The catalog and breadth rows for all eight were added first, in the pull request that added this file. Families follow the current families, so one row differs from the coverage file's older category: Commercial Maritime Operations is filed under Transportation & logistics, beside Rail Operations, instead of Technology. The rows are not trades, home or civic fields; batch 09 takes them by row position, as every wave-three batch does.

8 field ladders. Follow the same loop as `README.md` and `WAVE-2.md`: Draft only, independent review, Safety Gates held for Jordan. Every field ladder carries a `who_masters` block (`docs/WHO-MASTERS.md`) and a `workforce_entry` (`docs/FIRST-JOB.md`), and adds its rows to `catalog/field-interests.csv`, `catalog/field-riasec.csv` (`node tools/field-riasec.mjs`, docs/QUESTIONNAIRE.md) and `catalog/field-traits.csv`. Licensed fields follow the 4 Dec 2026 ruling in `ops/PACKET.md`: 100 is master-level practice and the base license sits around 70 to 80. The 6 Dec 2026 doctoral exception (100 is the graduating doctor) covers Medicine, Veterinary Medicine and Dentistry, and Podiatry by precedent (Coordinator, 6 Dec 2026; see ops/LOG.md).

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held (review failed twice, or PR left unmerged; reason on the line). Add the PR link and review verdict to the line when you tick it.

## Ladders

1. [x] `neuroscience` Neuroscience (field, authored; Sciences & math; new-ladders row 9; brain and nervous system from molecules to behavior, between biology, psychology and physiology-and-pharmacology; Safety Gates reuse approved Biology and Physiology and Pharmacology gates) · PR #751, Independent Review PASS (rung 40 kit confirmed a parent note; docs/reviews/neuroscience.md)
2. [x] `engineering-science` Engineering Science (field, authored; Technology; new-ladders row 19; general and integrated engineering across the discipline ladders; FE at 70 and PE beyond 100, as on Mechanical Engineering; Safety Gates reuse Mechanical Engineering 20 to 70) · PR #752, Independent Review PASS WITH FIXES (PE steps per NCEES in the scope note; docs/reviews/engineering-science.md)
3. [x] `podiatry` Podiatry (field, authored; Health & care; new-ladders row 29; licensed doctoral profession (DPM); doctoral exception applied by precedent: 100 is the graduating podiatric physician, school entry at 70, license past 100; Safety Gates reuse the Medicine rungs 40 to 100 gates) · PR https://github.com/First-Rungs/ladders/pull/825 (drafted 7 Dec 2026 by stream wave-left) · review: PASS WITH FIXES
4. [x] `process-plant-operations` Process and Plant Operations (field, authored; Trades & making; new-ladders row 39; chemical, power, gas and water process operators; **likely Safety Gate:** plant visits, pressure, heat, hazardous chemicals, youth-labor rules) · PR https://github.com/First-Rungs/ladders/pull/826 (drafted 7 Dec 2026 by stream wave-left) · review: PASS WITH FIXES
5. [x] `leather-and-footwear` Leather and Footwear Production (field, authored; Trades & making; new-ladders row 49; production-scale footwear and leather goods, beside the craft ladder leatherwork; **likely Safety Gate:** knives, skiving and stitching machines, tanning chemicals) · PR https://github.com/First-Rungs/ladders/pull/827 (drafted 7 Dec 2026 by stream wave-left) · review: PASS WITH FIXES
6. [x] `maritime-operations` Commercial Maritime Operations (field, authored; Transportation & logistics, moved from the coverage row's Technology; new-ladders row 59; deck and engine work on commercial vessels, beside seamanship-and-boating; credentials from the U.S. Coast Guard (Merchant Mariner Credential) and STCW; **likely Safety Gate:** water, vessels underway, deck machinery) · PR https://github.com/First-Rungs/ladders/pull/829 (drafted 7 Dec 2026 by stream wave-left) · review: PASS WITH FIXES
7. [ ] `logging-and-forestry-operations` Logging and Forest Operations (field, authored; Food & farming; new-ladders row 69; harvesting work beside forestry; **likely Safety Gate:** chainsaws, felling, logging machinery; logging is a hazardous occupation closed to minors under federal youth-labor rules)
8. [x] `taxidermy` Taxidermy (field, authored; Trades & making; new-ladders row 79; **likely Safety Gate:** blades, preservation chemicals, wildlife and salvage law (legal risk)) · PR https://github.com/First-Rungs/ladders/pull/831 (drafted 7 Dec 2026 by stream wave-left) · review: PASS WITH FIXES

## Held for Jordan

Safety Gates and rulings from this batch, each as a concrete question with 2 to 3 options and a recommendation, in the ops/FOR-JORDAN.md format.

- None open. The Podiatry scale question was applied by precedent of the 6 Dec doctoral-fields ruling (option A; Coordinator, 6 Dec 2026; Jordan may overrule); see ops/LOG.md.

- **Commercial Maritime Operations (PR #829): three new Safety Gates, rungs 30, 50 and 60 (`maritime-operations-30-hands-1`, `-50-hands-1`, `-60-hands-1`); rungs 10 and 20 reuse the approved Seamanship and Boating gates.** Question, options and recommendation (a) in ops/FOR-JORDAN.md. Merged as Draft with the gate text in place; Independent Review agrees with (a).
- **Leather and Footwear Production (PR #827): three new Safety Gates, rungs 30, 40 and 50 (`leather-and-footwear-30-hands-1`, `-40-hands-1`, `-50-hands-1`); rung 20 reuses the Leathercraft cutting gate.** Question, options and recommendation (a) in ops/FOR-JORDAN.md. Merged as Draft with the gate text in place; Independent Review agrees with (a).
- **Process and Plant Operations (PR #826): three new Safety Gates, rungs 40, 50 and 60 (`process-plant-operations-40-hands-1`, `-50-hands-1`, `-60-hands-1`), and a parent note at 30.** Question, options and recommendation (a) in ops/FOR-JORDAN.md. Merged as Draft with the gate text in place; Independent Review agrees with (a).
- **Taxidermy (PR #831): three new Safety Gates, rungs 30, 40 and 50 (`taxidermy-30-hands-1`, `-40-hands-1`, `-50-hands-1`).** Question, options and recommendation (a) in ops/FOR-JORDAN.md. Merged as Draft with the gate text in place; Independent Review agrees with (a).

## Follow-ups for the consolidation pass

- `neuroscience`: ICON-MAP row `neuroscience,neuroscience` (a brain with a green stem); `feeds: [neuroscience]` back-links on biology, psychology and physiology-and-pharmacology; Psychology's and Biology's scope could name this ladder for the nervous system; institutions.csv rows if missing: Society for Neuroscience (BrainFacts.org), International Brain Bee, Dana Foundation, CITI Program, AALAS, ABRET, Neuromatch, Allen Institute.
- `engineering-science`: ICON-MAP row `engineering-science,engineering-science` (a gear and a triangle on a green base line); `feeds: [engineering-science]` back-links on physics, mechanical-engineering and electrical-engineering; Engineering Design Process could `counts_toward` engineering-science rung 20; institutions.csv rows if missing: NCEES, ABET, NSPE, Museum of Science (Boston), TeachEngineering, Science Olympiad, Technology Student Association.

## Log

- 6 Dec 2026: file created from rows 9, 19, 29, 39, 49, 59, 69 and 79 of `catalog/coverage/new-ladders.csv` (resumed job 6b), with the eight catalog and breadth rows.
