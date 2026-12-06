# Wave three, batch 03: field ladders from the coverage list

Owner: parallel drafting thread 03, the same thread that owns `batch-03.md` and `wave2-batch-03.md`. Only this thread edits this file. Work top to bottom.

Why these: `catalog/coverage/new-ladders.csv` lists 79 proposed ladders that close the last gaps in degree coverage (`catalog/coverage/DEGREES.md`) and career coverage. Wave three splits them across the ten drafting threads by row: batch 03 takes data rows 3, 13, 23, 33, 43, 53, 63 and 73. The catalog rows for all eight were added first, in the pull request that added this file. Families follow the twelve current families, so two rows differ from the coverage file's older category (Rail Operations is filed under Transportation & logistics, Intelligence and National Security under Public safety & law).

8 field ladders. Follow the same loop as `README.md` and `WAVE-2.md`: Draft only, independent review, Safety Gates held for Jordan. Every field ladder carries a `who_masters` block (`docs/WHO-MASTERS.md`) and a `workforce_entry` (`docs/FIRST-JOB.md`), and adds its rows to `catalog/breadth.csv`, `catalog/field-interests.csv` and `catalog/field-traits.csv`. Licensed fields follow the 4 Dec 2026 ruling in `ops/PACKET.md`: 100 is master-level practice and the base license sits around 70 to 80.

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held (review failed twice, or PR left unmerged; reason on the line). Add the PR link and review verdict to the line when you tick it.

## Ladders

1. [ ] `special-education` Special Education (field, authored; Education; new-ladders row 3; licensed field: the initial special education teaching license near 70; **likely Safety Gate:** working with children with disabilities, including physical assistance, under a licensed teacher)
2. [ ] `health-informatics` Health Informatics (field, authored; Technology; new-ladders row 13; health information management, medical coding and clinical informatics; sits beside health-administration; **likely Safety Gate:** none expected; patient privacy rules as notes)
3. [!] `soil-science` Soil Science (field, authored; Food & farming; new-ladders row 23; soil science and agronomy; **likely Safety Gate:** soil pits and trenches, field equipment, lab chemicals) · PR https://github.com/First-Rungs/ladders/pull/733 · needs review: #733 (no reviewer subagent in this run)
4. [ ] `intelligence-and-national-security` Intelligence and National Security (field, authored; Public safety & law; new-ladders row 33; analysis from open sources only below adult rungs; **likely Safety Gate:** none expected; legal limits on collecting information about people)
5. [ ] `building-maintenance-and-services` Building Maintenance, Cleaning and Facility Services (field, authored; Trades & making; new-ladders row 43; **likely Safety Gate:** cleaning chemicals, ladders, power equipment, youth-labor rules)
6. [ ] `rail-operations` Rail Operations (field, authored; Transportation & logistics; new-ladders row 53; **likely Safety Gate:** railroad property and track, Operation Lifesaver rules)
7. [ ] `appliance-and-equipment-repair` Appliance and Equipment Repair (field, authored; Trades & making; new-ladders row 63; **likely Safety Gate:** mains electricity, refrigerants, gas appliances)
8. [ ] `sustainability-and-esg` Sustainability and ESG (field, authored; Business & money; new-ladders row 73; **likely Safety Gate:** none expected)

## Held for Jordan

Safety Gates and rulings from this batch, each as a concrete question with 2 to 3 options and a recommendation, in the ops/FOR-JORDAN.md format.

- **Safety Gate: Soil Science (draft, field ladder, branch parallel-03/soil-science), rungs 25 (soil pits), 40 (lab chemicals) and 50 (paid field and lab work). Patterns: Chemistry 25 and Biology 35 (labs), Crop Farming and Occupational Safety for youth farm work, excavation safety for pits.** Should a learner who is a minor dig and describe soil pits only with an adult present, after an adult has called the utility locating service (811) for any hole deeper than a spade's blade, and never climb into a pit deeper than knee height unless a qualified instructor has sloped or shored its sides (25)? Lab analyses only in a school or college lab under the instructor (40). Paid field work only under the employer's training, with machinery, ATVs and power probes as trained and allowed by federal and state youth employment rules (including the agricultural hazardous occupations rules), and no unprotected trenches (50). Options: (a) approve as written; (b) no entering any pit while a minor, describing from the edge only; (c) as (a), and also require a qualified adult (instructor, soil scientist or agency staff), not just any adult, at every pit dig at 25. Recommendation: (a). Knee height is the shallow limit soil judging events already work within, and the utility call and no-entry rule cover the real hazards; (c) is the cautious choice if adopters expect home pits. (Independent Review: not yet run.)

## Follow-ups for the consolidation pass

- `soil-science`: ICON-MAP row `soil-science,soil-science`; `feeds: [soil-science]` on earth-science-and-geology; consider composting `counts_toward` soil-science rung 10 or 20; Crop Farming could name this boundary; calibration: APSS at 70 here and 80 in Conservation and Natural Resources; institutions: Soil Science Society of America, American Society of Agronomy, USDA NRCS, GLOBE, ISRIC.

## Log

- `soil-science`: PR #733, needs review, field ladder, 14 rungs, 52 can-dos, gates at 25, 40 and 50
