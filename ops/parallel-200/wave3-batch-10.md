# Wave three, batch 10: new fields from the coverage work

Owner: parallel drafting thread 10. Only this thread edits this file. Rows 10, 20, 30, 40, 50, 60 and 70 of `catalog/coverage/new-ladders.csv` (batch N takes data rows N, N+10, N+20 and so on). Each pull request adds the ladder's row to `catalog/catalog.csv` first, then follows the Ladder Factory loop in `README.md`: draft, independent review, merge as Draft; Safety Gates held for Jordan. Field ladders carry the `who_masters` block (docs/WHO-MASTERS.md).

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held. Add the PR link and review verdict to the line when you tick it.

## Ladders

1. [x] `tourism-recreation-and-sport-management` Tourism, Recreation and Sport Management (field; Business & money) · [#499](https://github.com/First-Rungs/ladders/pull/499), PASS WITH FIXES
2. [x] `arts-and-entertainment-management` Arts and Entertainment Management (field; Business & money) · [#522](https://github.com/First-Rungs/ladders/pull/522), PASS WITH FIXES
3. [x] `prosthetics-and-orthotics` Prosthetics and Orthotics (field; Health & care) · [#532](https://github.com/First-Rungs/ladders/pull/532), PASS WITH FIXES
4. [x] `quality-and-inspection` Quality Assurance, Inspection and Testing (field; Trades & making) · [#541](https://github.com/First-Rungs/ladders/pull/541), PASS WITH FIXES
5. [~] `flooring-and-insulation` Flooring, Insulation and Building Envelope (field; Trades & making)
6. [ ] `postal-and-courier-services` Postal and Courier Services (field; Leadership & service)
7. [ ] `emergency-communications` Emergency Communications and Dispatch (field; Leadership & service)

## Held for Jordan
**Prosthetics and Orthotics (#532): two Safety Gates.** (1) Devices and patient care, from rung 40: devices built before a clinical program are demonstration pieces, worn only through a program following e-NABLE's safety guidelines with parent or guardian consent and medical advice; clinic visits are observation only; no hands-on patient care until enrolled in an accredited program or in a supervised role, under a certified or licensed clinician. Options: (a) approve as written; (b) name the roles that open hands-on care (accredited technician or fitter training, the master's program); (c) no hands-on patient care before the master's. Recommendation: (b), per the Independent Review. (2) Workshop, rungs 50 and 60: plaster, thermoplastics, resins, heat guns, ovens and grinders only in a school, program or lab workshop after an instructor has seen safe use, instructor present while a minor, nothing at home. Options: (a) approve as written; (b) split heat, resins and grinding to a rung 55; (c) make rung 50 its own gate rung. Recommendation: (a), matching Robotics 35 and Chemistry 25.
**Quality Assurance, Inspection and Testing (#541): test labs and the shop floor, rungs 40 to 70.** Precision tools, test rigs and inspection chemicals only in a lab after an instructor or supervisor has seen safe use, a qualified adult in the room while a minor, nothing at home; radiography only by certified, licensed radiographers, never in or near it; on a shop floor the site's rules and youth employment limits, and machines stopped and locked out. Options: (a) approve as written; (b) add a finer gate rung 35 like Physics 35; (c) approve, keeping penetrant work at 60 and above. Recommendation: (a).

## Follow-ups

- All seven: `who_masters` is written with `basis: authored` because `catalog/field-traits.csv` and the O*NET release under `data/onet/` are not in the repository yet and onetcenter.org is not reachable from the drafting environment. Rebuild each block from `catalog/field-traits.csv` with `basis: onet-careers` once the backfill lands.
tourism-recreation-and-sport-management: ICON-MAP row; breadth.csv and field-interests.csv rows; institutions.csv rows for NRPA, The Travel Institute and COSMA; feeds back-links on Event Planning, Hospitality Management, Coaching and Outdoor Leadership.
arts-and-entertainment-management: ICON-MAP row; breadth.csv and field-interests.csv rows; institutions.csv rows for AAAE and IAVM; feeds back-links on Theater and Acting, Technical Theater, Event Planning, Marketing and Nonprofit and Community Service.
prosthetics-and-orthotics: both Safety Gates into ops/FOR-JORDAN.md; ICON-MAP row; breadth.csv and field-interests.csv rows; institutions.csv rows for ABC and NCOPE; feeds back-links on Biomedical Engineering and Physical Therapy and Rehabilitation.
quality-and-inspection: gate into ops/FOR-JORDAN.md; field-traits.csv row (rerun tools/who-masters.mjs); ICON-MAP row; breadth.csv and field-interests.csv rows; institutions.csv rows for ASQ and ASNT; feeds back-links on Manufacturing Technology and Building Inspection.

## Log
Tourism, Recreation and Sport Management merged (#499): field 0 to 100, CPRP at 70, who_masters authored.
Arts and Entertainment Management merged (#522): field 0 to 100, no credential within the ladder (CVP and CVE beyond 100), who_masters authored.
Prosthetics and Orthotics merged (#532): field 0 to 100, ABC O&P technician at 70, practitioner certification beyond 100; two Safety Gates held.
Quality Assurance, Inspection and Testing merged (#541): field 0 to 100, CQI and NDT Level II at 70, who_masters from O*NET 31.0; one Safety Gate held.
