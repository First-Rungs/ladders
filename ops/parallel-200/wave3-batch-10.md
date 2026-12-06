# Wave three, batch 10: new fields from the coverage work

Owner: parallel drafting thread 10. Only this thread edits this file. Rows 10, 20, 30, 40, 50, 60 and 70 of `catalog/coverage/new-ladders.csv` (batch N takes data rows N, N+10, N+20 and so on). Each pull request adds the ladder's row to `catalog/catalog.csv` first, then follows the Ladder Factory loop in `README.md`: draft, independent review, merge as Draft; Safety Gates held for Jordan. Field ladders carry the `who_masters` block (docs/WHO-MASTERS.md).

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held. Add the PR link and review verdict to the line when you tick it.

## Ladders

1. [x] `tourism-recreation-and-sport-management` Tourism, Recreation and Sport Management (field; Business & money) · [#499](https://github.com/First-Rungs/ladders/pull/499), PASS WITH FIXES
2. [x] `arts-and-entertainment-management` Arts and Entertainment Management (field; Business & money) · [#522](https://github.com/First-Rungs/ladders/pull/522), PASS WITH FIXES
3. [ ] `prosthetics-and-orthotics` Prosthetics and Orthotics (field; Health & care)
4. [ ] `quality-and-inspection` Quality Assurance, Inspection and Testing (field; Trades & making)
5. [ ] `flooring-and-insulation` Flooring, Insulation and Building Envelope (field; Trades & making)
6. [ ] `postal-and-courier-services` Postal and Courier Services (field; Leadership & service)
7. [ ] `emergency-communications` Emergency Communications and Dispatch (field; Leadership & service)

## Held for Jordan

## Follow-ups

- All seven: `who_masters` is written with `basis: authored` because `catalog/field-traits.csv` and the O*NET release under `data/onet/` are not in the repository yet and onetcenter.org is not reachable from the drafting environment. Rebuild each block from `catalog/field-traits.csv` with `basis: onet-careers` once the backfill lands.
tourism-recreation-and-sport-management: ICON-MAP row; breadth.csv and field-interests.csv rows; institutions.csv rows for NRPA, The Travel Institute and COSMA; feeds back-links on Event Planning, Hospitality Management, Coaching and Outdoor Leadership.
arts-and-entertainment-management: ICON-MAP row; breadth.csv and field-interests.csv rows; institutions.csv rows for AAAE and IAVM; feeds back-links on Theater and Acting, Technical Theater, Event Planning, Marketing and Nonprofit and Community Service.

## Log
Tourism, Recreation and Sport Management merged (#499): field 0 to 100, CPRP at 70, who_masters authored.
Arts and Entertainment Management merged (#522): field 0 to 100, no credential within the ladder (CVP and CVE beyond 100), who_masters authored.
