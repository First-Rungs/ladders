# Wave three, batch 03: field ladders from the coverage list

Owner: parallel drafting thread 03, the same thread that owns `batch-03.md` and `wave2-batch-03.md`. Only this thread edits this file. Work top to bottom.

Why these: `catalog/coverage/new-ladders.csv` lists 79 proposed ladders that close the last gaps in degree coverage (`catalog/coverage/DEGREES.md`) and career coverage. Wave three splits them across the ten drafting threads by row: batch 03 takes data rows 3, 13, 23, 33, 43, 53, 63 and 73. The catalog rows for all eight were added first, in the pull request that added this file. Families follow the twelve current families, so two rows differ from the coverage file's older category (Rail Operations is filed under Transportation & logistics, Intelligence and National Security under Public safety & law).

8 field ladders. Follow the same loop as `README.md` and `WAVE-2.md`: Draft only, independent review, Safety Gates held for Jordan. Every field ladder carries a `who_masters` block (`docs/WHO-MASTERS.md`) and a `workforce_entry` (`docs/FIRST-JOB.md`), and adds its rows to `catalog/breadth.csv`, `catalog/field-interests.csv` and `catalog/field-traits.csv`. Licensed fields follow the 4 Dec 2026 ruling in `ops/PACKET.md`: 100 is master-level practice and the base license sits around 70 to 80.

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held (review failed twice, or PR left unmerged; reason on the line). Add the PR link and review verdict to the line when you tick it.

## Ladders

1. [x] `special-education` Special Education (field, authored; Education; new-ladders row 3; licensed field: the initial special education teaching license near 70; **likely Safety Gate:** working with children with disabilities, including physical assistance, under a licensed teacher) · PR https://github.com/First-Rungs/ladders/pull/717 · Independent Review PASS (docs/reviews/special-education.md); merged as Draft, gates 25 to 60 held for Jordan
2. [x] `health-informatics` Health Informatics (field, authored; Technology; new-ladders row 13; health information management, medical coding and clinical informatics; sits beside health-administration; **likely Safety Gate:** none expected; patient privacy rules as notes) · PR https://github.com/First-Rungs/ladders/pull/721 · Independent Review PASS WITH FIXES (docs/reviews/health-informatics.md: RHIT moved to 60 to match Health Administration, which gets a 1.0.1 scope cross-link); merged as Draft, gate at 50 held for Jordan
3. [x] `soil-science` Soil Science (field, authored; Food & farming; new-ladders row 23; soil science and agronomy; **likely Safety Gate:** soil pits and trenches, field equipment, lab chemicals) · PR https://github.com/First-Rungs/ladders/pull/733 · Independent Review PASS WITH FIXES (docs/reviews/soil-science.md: APSS stays at 70 here and 80 on Conservation, each the ladder's bachelor's rung; crosswalk note corrected); merged as Draft, gates at 25, 40 and 50 held for Jordan
4. [x] `intelligence-and-national-security` Intelligence and National Security (field, authored; Public safety & law; new-ladders row 33; analysis from open sources only below adult rungs; **likely Safety Gate:** none expected; legal limits on collecting information about people) · PR https://github.com/First-Rungs/ladders/pull/759 · Independent Review PASS WITH FIXES (docs/reviews/intelligence-and-national-security.md: rung 100 recalibrated to a small team and a workshop); merged as Draft, gate at 60 held for Jordan
5. [x] `building-maintenance-and-services` Building Maintenance, Cleaning and Facility Services (field, authored; Trades & making; new-ladders row 43; **likely Safety Gate:** cleaning chemicals, ladders, power equipment, youth-labor rules) · PR https://github.com/First-Rungs/ladders/pull/760 · Independent Review PASS WITH FIXES (docs/reviews/building-maintenance-and-services.md: youth-labor wording at 40 and 50 matched to 29 CFR 570, rung 100 recalibrated, SMA link); merged as Draft, gates at 25, 30, 40, 50 and 60 held for Jordan
6. [ ] `rail-operations` Rail Operations (field, authored; Transportation & logistics; new-ladders row 53; **likely Safety Gate:** railroad property and track, Operation Lifesaver rules)
7. [ ] `appliance-and-equipment-repair` Appliance and Equipment Repair (field, authored; Trades & making; new-ladders row 63; **likely Safety Gate:** mains electricity, refrigerants, gas appliances)
8. [x] `sustainability-and-esg` Sustainability and ESG (field, authored; Business & money; new-ladders row 73; **likely Safety Gate:** none expected) · PR https://github.com/First-Rungs/ladders/pull/807 (drafted 7 Dec 2026 by stream wave-left) · review: PASS WITH FIXES

## Held for Jordan

Safety Gates and rulings from this batch, each as a concrete question with 2 to 3 options and a recommendation, in the ops/FOR-JORDAN.md format.

Ruled by Jordan 6 Dec 2026, 8:46 AM: every gate below that was held after the earlier approvals is approved as written (option (a)), and has moved out of this section. Record: `ops/ratified/held-safety-gates-2026-12-06.csv`. Items: Special Education, Health Informatics, Soil Science, Intelligence and National Security, Building Maintenance, Cleaning and Facility Services.

## Follow-ups for the consolidation pass

- `special-education`: ICON-MAP row `special-education,special-education`; `feeds: [special-education]` back-links on teaching and disability-awareness (consider disability-awareness `counts_toward` special-education rung 20); institutions: Council for Exceptional Children, CEEDAR Center, National Center on Intensive Intervention, BACB, NBPTS, Special Olympics, Best Buddies; expert check of the rung 50 restraint wording against current federal guidance.
- `health-informatics`: ICON-MAP row `health-informatics,health-informatics`; `feeds: [health-informatics]` on data-science; Health Administration's scope could point here for coding, standards and informatics depth, and Allied Health Technology's health information strand likewise; institutions: AHIMA, AAPC, CAHIIM, HL7 International, AMIA, HIMSS.
- `soil-science`: ICON-MAP row `soil-science,soil-science`; `feeds: [soil-science]` on earth-science-and-geology; consider composting `counts_toward` soil-science rung 10 or 20; Crop Farming could name this boundary; calibration: APSS at 70 here and 80 in Conservation and Natural Resources (reviewed: both right, each at its ladder's bachelor's rung; a catalog-wide rule for where a bachelor's degree sits, 70 or 80, would settle such pairs); institutions: Soil Science Society of America, American Society of Agronomy, USDA NRCS, GLOBE, ISRIC.
- `intelligence-and-national-security`: ICON-MAP row `intelligence-and-national-security,intelligence-and-national-security`; `feeds: [intelligence-and-national-security]` back-links on international-relations and geography; Law Enforcement could list the IALEIA CICA credential too; institutions: IALEIA, IAFIE, INSA, CIA Center for the Study of Intelligence, NSLI-Y; the ICD 203 analytic standards page (dni.gov) was blocked from this network and should be opened by the reviewer.
- `building-maintenance-and-services`: ICON-MAP row `building-maintenance-and-services,building-maintenance-and-services`; `feeds: [building-maintenance-and-services]` back-link on home-repairs (consider home-repairs and painting-a-room `counts_toward` this ladder at rung 15 or 20); institutions: IFMA, BOMI International (BOMA), ISSA Cleaning Management Institute, Pool & Hot Tub Alliance; the ISSA and BOMI requirement pages were blocked from this network and should be opened by the reviewer.

## Log

- `special-education`: PR #717, Independent Review PASS, merged as Draft, field ladder, 14 rungs, 58 can-dos, gates at 25, 30, 40, 50 and 60
- `health-informatics`: PR #721, Independent Review PASS WITH FIXES, merged as Draft, field ladder, 14 rungs, 52 can-dos, gate at 50
- `soil-science`: PR #733, Independent Review PASS WITH FIXES, merged as Draft, field ladder, 14 rungs, 52 can-dos, gates at 25, 40 and 50
- `intelligence-and-national-security`: PR #759, merged as Draft after Independent Review PASS WITH FIXES, field ladder, 14 rungs, 52 can-dos, gate at 60, parent notes at 15, 25 and 30
- `building-maintenance-and-services`: PR #760, merged as Draft after Independent Review PASS WITH FIXES, field ladder, 14 rungs, 51 can-dos, gates at 25, 30, 40, 50 and 60, parent notes at 10 and 15
- `sustainability-and-esg`: PR #807, merged as Draft after Independent Review PASS WITH FIXES, field ladder, 11 rungs, 36 can-dos, no gates
