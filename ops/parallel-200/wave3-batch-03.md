# Wave three, batch 03: field ladders from the coverage list

Owner: parallel drafting thread 03, the same thread that owns `batch-03.md` and `wave2-batch-03.md`. Only this thread edits this file. Work top to bottom.

Why these: `catalog/coverage/new-ladders.csv` lists 79 proposed ladders that close the last gaps in degree coverage (`catalog/coverage/DEGREES.md`) and career coverage. Wave three splits them across the ten drafting threads by row: batch 03 takes data rows 3, 13, 23, 33, 43, 53, 63 and 73. The catalog rows for all eight were added first, in the pull request that added this file. Families follow the twelve current families, so two rows differ from the coverage file's older category (Rail Operations is filed under Transportation & logistics, Intelligence and National Security under Public safety & law).

8 field ladders. Follow the same loop as `README.md` and `WAVE-2.md`: Draft only, independent review, Safety Gates held for Jordan. Every field ladder carries a `who_masters` block (`docs/WHO-MASTERS.md`) and a `workforce_entry` (`docs/FIRST-JOB.md`), and adds its rows to `catalog/breadth.csv`, `catalog/field-interests.csv` and `catalog/field-traits.csv`. Licensed fields follow the 4 Dec 2026 ruling in `ops/PACKET.md`: 100 is master-level practice and the base license sits around 70 to 80.

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held (review failed twice, or PR left unmerged; reason on the line). Add the PR link and review verdict to the line when you tick it.

## Ladders

1. [ ] `special-education` Special Education (field, authored; Education; new-ladders row 3; licensed field: the initial special education teaching license near 70; **likely Safety Gate:** working with children with disabilities, including physical assistance, under a licensed teacher)
2. [!] `health-informatics` Health Informatics (field, authored; Technology; new-ladders row 13; health information management, medical coding and clinical informatics; sits beside health-administration; **likely Safety Gate:** none expected; patient privacy rules as notes) · PR https://github.com/First-Rungs/ladders/pull/721 · needs review: #721 (no reviewer subagent in this run)
3. [ ] `soil-science` Soil Science (field, authored; Food & farming; new-ladders row 23; soil science and agronomy; **likely Safety Gate:** soil pits and trenches, field equipment, lab chemicals)
4. [ ] `intelligence-and-national-security` Intelligence and National Security (field, authored; Public safety & law; new-ladders row 33; analysis from open sources only below adult rungs; **likely Safety Gate:** none expected; legal limits on collecting information about people)
5. [ ] `building-maintenance-and-services` Building Maintenance, Cleaning and Facility Services (field, authored; Trades & making; new-ladders row 43; **likely Safety Gate:** cleaning chemicals, ladders, power equipment, youth-labor rules)
6. [ ] `rail-operations` Rail Operations (field, authored; Transportation & logistics; new-ladders row 53; **likely Safety Gate:** railroad property and track, Operation Lifesaver rules)
7. [ ] `appliance-and-equipment-repair` Appliance and Equipment Repair (field, authored; Trades & making; new-ladders row 63; **likely Safety Gate:** mains electricity, refrigerants, gas appliances)
8. [ ] `sustainability-and-esg` Sustainability and ESG (field, authored; Business & money; new-ladders row 73; **likely Safety Gate:** none expected)

## Held for Jordan

Safety Gates and rulings from this batch, each as a concrete question with 2 to 3 options and a recommendation, in the ops/FOR-JORDAN.md format.

- **Safety Gate: Health Informatics (draft, field ladder, branch parallel-03/health-informatics), rung 50: first access to real patient records (legal risk). Pattern: Health Administration rung 50.** Should first access to real patients' records wait until the learner holds a paid or training role, after the employer's HIPAA privacy and security training, with the access that role grants and a supervisor who audits the work, and with nothing put into a personal device, account or AI tool? Rungs 0 to 40 use only the learner's own logs, invented people and public data. Options: (a) approve as written; (b) note tier instead of gate, since the hazard is legal, not physical; (c) as (a), and also require a signed confidentiality agreement at rung 50. Recommendation: (a). It matches Health Administration 50, and the tier rules list real legal risk as a gate. (Independent Review: not yet run.)

## Follow-ups for the consolidation pass

- `health-informatics`: ICON-MAP row `health-informatics,health-informatics`; `feeds: [health-informatics]` on data-science; Health Administration's scope could point here for coding, standards and informatics depth, and Allied Health Technology's health information strand likewise; institutions: AHIMA, AAPC, CAHIIM, HL7 International, AMIA, HIMSS.

## Log

- `health-informatics`: PR #721, needs review, field ladder, 14 rungs, 52 can-dos, gate at 50
