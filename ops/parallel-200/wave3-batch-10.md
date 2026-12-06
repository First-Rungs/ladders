# Wave three, batch 10: new fields from the coverage work

Owner: parallel drafting thread 10. Only this thread edits this file. Rows 10, 20, 30, 40, 50, 60 and 70 of `catalog/coverage/new-ladders.csv` (batch N takes data rows N, N+10, N+20 and so on). Each pull request adds the ladder's row to `catalog/catalog.csv` first, then follows the Ladder Factory loop in `README.md`: draft, independent review, merge as Draft; Safety Gates held for Jordan. Field ladders carry the `who_masters` block (docs/WHO-MASTERS.md).

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held. Add the PR link and review verdict to the line when you tick it.

## Ladders

1. [x] `tourism-recreation-and-sport-management` Tourism, Recreation and Sport Management (field; Business & money) · [#499](https://github.com/First-Rungs/ladders/pull/499), PASS WITH FIXES
2. [x] `arts-and-entertainment-management` Arts and Entertainment Management (field; Business & money) · [#522](https://github.com/First-Rungs/ladders/pull/522), PASS WITH FIXES
3. [x] `prosthetics-and-orthotics` Prosthetics and Orthotics (field; Health & care) · [#532](https://github.com/First-Rungs/ladders/pull/532), PASS WITH FIXES
4. [x] `quality-and-inspection` Quality Assurance, Inspection and Testing (field; Trades & making) · [#541](https://github.com/First-Rungs/ladders/pull/541), PASS WITH FIXES
5. [x] `flooring-and-insulation` Flooring, Insulation and Building Envelope (field; Trades & making) · [#550](https://github.com/First-Rungs/ladders/pull/550), PASS WITH FIXES
6. [x] `postal-and-courier-services` Postal and Courier Services (field; Leadership & service) · [#557](https://github.com/First-Rungs/ladders/pull/557), PASS WITH FIXES
7. [x] `emergency-communications` Emergency Communications and Dispatch (field; Leadership & service) · [#587](https://github.com/First-Rungs/ladders/pull/587), PASS WITH FIXES

## Held for Jordan
Ruled by Jordan 6 Dec 2026: every held Safety Gate and ruling below is approved as recommended (items the Safety Gate tiers already settle are closed). Record: `ops/ratified/held-safety-gates-2026-12-06.csv`.

**Prosthetics and Orthotics (#532): two Safety Gates.** (1) Devices and patient care, from rung 40: devices built before a clinical program are demonstration pieces, worn only through a program following e-NABLE's safety guidelines with parent or guardian consent and medical advice; clinic visits are observation only; no hands-on patient care until enrolled in an accredited program or in a supervised role, under a certified or licensed clinician. Options: (a) approve as written; (b) name the roles that open hands-on care (accredited technician or fitter training, the master's program); (c) no hands-on patient care before the master's. Recommendation: (b), per the Independent Review. (2) Workshop, rungs 50 and 60: plaster, thermoplastics, resins, heat guns, ovens and grinders only in a school, program or lab workshop after an instructor has seen safe use, instructor present while a minor, nothing at home. Options: (a) approve as written; (b) split heat, resins and grinding to a rung 55; (c) make rung 50 its own gate rung. Recommendation: (a), matching Robotics 35 and Chemistry 25.
**Quality Assurance, Inspection and Testing (#541): test labs and the shop floor, rungs 40 to 70.** Precision tools, test rigs and inspection chemicals only in a lab after an instructor or supervisor has seen safe use, a qualified adult in the room while a minor, nothing at home; radiography only by certified, licensed radiographers, never in or near it; on a shop floor the site's rules and youth employment limits, and machines stopped and locked out. Options: (a) approve as written; (b) add a finer gate rung 35 like Physics 35; (c) approve, keeping penetrant work at 60 and above. Recommendation: (a).
**Flooring, Insulation and Building Envelope (#550): tools, materials and old homes, rungs 40 to 60.** Power tools, sanders, nailers, adhesives and finishes only after a qualified adult has watched safe use several times, with protective gear and an adult present while a minor; spray foam beyond small cans only by trained adults; no attic work while a minor; EPA lead-safe practices in pre-1978 homes and never disturbing possible asbestos (tiles, mastic, flooring backing, lagging); federal youth employment limits on paid crews. Options: (a) approve as written; (b) add a gate rung 35; (c) keep pre-1978 homes off the ladder until rung 60. Recommendation: (a), matching Robotics 35 and Horticulture 35.
**Postal and Courier Services (#557): delivering and handling parcels while a minor, rungs 30 to 50.** Deliveries on foot, by bicycle with a helmet or by public transport, in daylight, on a parent-approved route, for family, school, newspaper or neighbourhood jobs; no adult-account delivery apps; never inside homes; no cash without an adult arrangement; away from loose dogs. In paid work, federal and state youth rules: younger teens kept off warehouse floors, truck loading and conveyors; no minor runs a forklift or drives for delivery; mailroom and warehouse work at 50 waits until the learner is old enough. Options: (a) approve as written; (b) a parent walks the first rounds; (c) no cash at all. Recommendation: (a).
Emergency Communications: real emergency lines and dispatch centers, rungs 10 to 60 (practice only with a toy or battery-out phone, never a live number; center visits only as an observer under the agency's rules). Recommend (a) approve as written, matching First Aid and EMS.

## Follow-ups

- All seven: `who_masters` is written with `basis: authored` because `catalog/field-traits.csv` and the O*NET release under `data/onet/` are not in the repository yet and onetcenter.org is not reachable from the drafting environment. Rebuild each block from `catalog/field-traits.csv` with `basis: onet-careers` once the backfill lands.
tourism-recreation-and-sport-management: ICON-MAP row; breadth.csv and field-interests.csv rows; institutions.csv rows for NRPA, The Travel Institute and COSMA; feeds back-links on Event Planning, Hospitality Management, Coaching and Outdoor Leadership.
arts-and-entertainment-management: ICON-MAP row; breadth.csv and field-interests.csv rows; institutions.csv rows for AAAE and IAVM; feeds back-links on Theater and Acting, Technical Theater, Event Planning, Marketing and Nonprofit and Community Service.
prosthetics-and-orthotics: both Safety Gates into ops/FOR-JORDAN.md; ICON-MAP row; breadth.csv and field-interests.csv rows; institutions.csv rows for ABC and NCOPE; feeds back-links on Biomedical Engineering and Physical Therapy and Rehabilitation.
quality-and-inspection: gate into ops/FOR-JORDAN.md; field-traits.csv row (rerun tools/who-masters.mjs); ICON-MAP row; breadth.csv and field-interests.csv rows; institutions.csv rows for ASQ and ASNT; feeds back-links on Manufacturing Technology and Building Inspection.
flooring-and-insulation: gate into ops/FOR-JORDAN.md; field-traits.csv row; ICON-MAP row; breadth.csv and field-interests.csv rows; institutions.csv rows for BPI and CFI; feeds back-links on Tile and Stone Setting, Carpentry, Energy Systems and Construction Management.
postal-and-courier-services: gate into ops/FOR-JORDAN.md; field-traits.csv row; ICON-MAP row; breadth.csv and field-interests.csv rows; institutions.csv rows for MSSC and the UPU; feeds back-link on Supply Chain and Logistics.
Emergency Communications: ICON-MAP, breadth.csv, field-interests.csv, field-traits.csv rows; institutions rows for APCO, NENA, IAED; feeds back-links on parent ladders; move gate into FOR-JORDAN.md

## Log
Tourism, Recreation and Sport Management merged (#499): field 0 to 100, CPRP at 70, who_masters authored.
Arts and Entertainment Management merged (#522): field 0 to 100, no credential within the ladder (CVP and CVE beyond 100), who_masters authored.
Prosthetics and Orthotics merged (#532): field 0 to 100, ABC O&P technician at 70, practitioner certification beyond 100; two Safety Gates held.
Quality Assurance, Inspection and Testing merged (#541): field 0 to 100, CQI and NDT Level II at 70, who_masters from O*NET 31.0; one Safety Gate held.
Flooring, Insulation and Building Envelope merged (#550): field 0 to 100, EPA lead-safe renovator 60, BPI installer 70 and crew leader 80, who_masters from O*NET 31.0; one Safety Gate held.
Postal and Courier Services merged (#557): field 0 to 100, MSSC CLA 50 and CLT 70, who_masters from O*NET 31.0; one Safety Gate held.
Emergency Communications and Dispatch drafted and reviewed (PASS WITH FIXES): rungs 90 and 100 recalibrated, practice-call rule tightened, CPR can-do added at 50
