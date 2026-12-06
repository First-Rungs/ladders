# Wave three, batch 09: field ladders from the coverage list

Owner: parallel drafting thread 09, the same thread that owns `batch-09.md` and `wave2-batch-09.md`. Only this thread edits this file. Work top to bottom.

Why these: `catalog/coverage/new-ladders.csv` lists 79 proposed ladders that close the last gaps in degree coverage (`catalog/coverage/DEGREES.md`) and career coverage. Wave three splits them across the ten drafting threads by row: batch 09 takes data rows 9, 19, 29, 39, 49, 59, 69 and 79. The catalog and breadth rows for all eight were added first, in the pull request that added this file. Families follow the current families, so one row differs from the coverage file's older category: Commercial Maritime Operations is filed under Transportation & logistics, beside Rail Operations, instead of Technology. The rows are not trades, home or civic fields; batch 09 takes them by row position, as every wave-three batch does.

8 field ladders. Follow the same loop as `README.md` and `WAVE-2.md`: Draft only, independent review, Safety Gates held for Jordan. Every field ladder carries a `who_masters` block (`docs/WHO-MASTERS.md`) and a `workforce_entry` (`docs/FIRST-JOB.md`), and adds its rows to `catalog/field-interests.csv`, `catalog/field-riasec.csv` (`node tools/field-riasec.mjs`, docs/QUESTIONNAIRE.md) and `catalog/field-traits.csv`. Licensed fields follow the 4 Dec 2026 ruling in `ops/PACKET.md`: 100 is master-level practice and the base license sits around 70 to 80. The 6 Dec 2026 doctoral exception (100 is the graduating doctor) names Medicine, Veterinary Medicine and Dentistry only; see Held for Jordan on Podiatry.

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held (review failed twice, or PR left unmerged; reason on the line). Add the PR link and review verdict to the line when you tick it.

## Ladders

1. [ ] `neuroscience` Neuroscience (field, authored; Sciences & math; new-ladders row 9; brain and nervous system from molecules to behavior, between biology, psychology and physiology-and-pharmacology; **likely Safety Gate:** dissection tools, lab chemicals, research with human participants and animals)
2. [!] `engineering-science` Engineering Science (field, authored; Technology; new-ladders row 19; general and integrated engineering across the discipline ladders; FE at 70 and PE beyond 100, as on Mechanical Engineering; Safety Gates reuse Mechanical Engineering 20 to 70) · needs review: PR #ENGSCI (drafted 6 Dec; no Agent tool in this run, so no Independent Review yet)
3. [ ] `podiatry` Podiatry (field, authored; Health & care; new-ladders row 29; licensed doctoral profession (DPM); scale depends on the ruling under Held for Jordan; Safety Gates reuse the Medicine rungs 40 to 100 gates)
4. [ ] `process-plant-operations` Process and Plant Operations (field, authored; Trades & making; new-ladders row 39; chemical, power, gas and water process operators; **likely Safety Gate:** plant visits, pressure, heat, hazardous chemicals, youth-labor rules)
5. [ ] `leather-and-footwear` Leather and Footwear Production (field, authored; Trades & making; new-ladders row 49; production-scale footwear and leather goods, beside the craft ladder leatherwork; **likely Safety Gate:** knives, skiving and stitching machines, tanning chemicals)
6. [ ] `maritime-operations` Commercial Maritime Operations (field, authored; Transportation & logistics, moved from the coverage row's Technology; new-ladders row 59; deck and engine work on commercial vessels, beside seamanship-and-boating; credentials from the U.S. Coast Guard (Merchant Mariner Credential) and STCW; **likely Safety Gate:** water, vessels underway, deck machinery)
7. [ ] `logging-and-forestry-operations` Logging and Forest Operations (field, authored; Food & farming; new-ladders row 69; harvesting work beside forestry; **likely Safety Gate:** chainsaws, felling, logging machinery; logging is a hazardous occupation closed to minors under federal youth-labor rules)
8. [ ] `taxidermy` Taxidermy (field, authored; Trades & making; new-ladders row 79; **likely Safety Gate:** blades, preservation chemicals, wildlife and salvage law (legal risk))

## Held for Jordan

Safety Gates and rulings from this batch, each as a concrete question with 2 to 3 options and a recommendation, in the ops/FOR-JORDAN.md format.

- **Ruling: Podiatry (line 3, not yet drafted): does the 6 Dec 2026 doctoral exception extend to podiatric medicine?** Podiatry is a four-year doctoral school (DPM) after a bachelor's degree, then a three-year residency and a state license, the same shape as Medicine. The ruling names only Medicine, Veterinary Medicine and Dentistry. Options: (a) extend it: 100 is the graduating podiatric physician ready for residency, entry to podiatric medical school at 70, the license past 100, said in the scope note; (b) the 4 Dec licensed-fields rule: 100 is master-level practice and the base license sits around 70 to 80; (c) extend it to every doctoral-entry health profession (podiatry, optometry, pharmacy and the like), so later ladders need no case-by-case ruling. Recommendation: (a). A license that needs a doctorate and residency cannot honestly sit at 70 to 80 on a scale whose 100 is a capable 24-year-old; (c) is the tidier rule if more doctoral health fields are coming.

- **Engineering Science (PR #ENGSCI): nothing new to rule.** Every gate reuses an approved Mechanical Engineering gate: hand saws and drills at 20, shop tools, 3D printers and laser cutters after shop training at 40, large team machines at 50, university labs at 60, prototype tests at 70. Rung 25 is a parent note: low-voltage battery circuits only, nothing on mains power, no lithium charging. The Independent Review should confirm.

## Follow-ups for the consolidation pass

- `engineering-science`: ICON-MAP row `engineering-science,engineering-science` (a gear and a triangle on a green base line); `feeds: [engineering-science]` back-links on physics, mechanical-engineering and electrical-engineering; Engineering Design Process could `counts_toward` engineering-science rung 20; institutions.csv rows if missing: NCEES, ABET, NSPE, Museum of Science (Boston), TeachEngineering, Science Olympiad, Technology Student Association.

## Log

- 6 Dec 2026: file created from rows 9, 19, 29, 39, 49, 59, 69 and 79 of `catalog/coverage/new-ladders.csv` (resumed job 6b), with the eight catalog and breadth rows.
