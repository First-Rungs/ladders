# Wave three, batch 07: coverage gaps

Owner: parallel drafting thread 07. Rows from `catalog/coverage/new-ladders.csv` at data positions 7, 17, 27, 37, 47, 57, 67 and 77 (batch N takes rows N, N+10, N+20 and so on). The list comes from the degree and career coverage work in `catalog/coverage/DEGREES.md`: each ladder closes programs or occupations that no live or catalogued ladder covers.

Each PR adds the ladder's catalog row first, then follows the Ladder Factory process: Draft only, an independent review, Safety Gates held for Jordan below. Field ladders carry the `who_masters` block (`ops/PACKET.md`, `docs/WHO-MASTERS.md`). Only this thread edits this file.

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held (reason on the line).

## Ladders

1. [x] `international-relations` International Relations (field; Leadership & service; diplomacy, world politics, strategic, security and peace studies) — merged: [#510](https://github.com/First-Rungs/ladders/pull/510), review PASS WITH FIXES
2. [ ] `creative-arts-therapy` Creative Arts Therapy (field; Health & care; art, music, dance, drama and recreational therapy; **likely Safety Gate:** clinical practice and licensure)
3. [ ] `midwifery` Midwifery (field; Health & care; direct-entry and nurse midwifery; **likely Safety Gate:** clinical births, licensure)
4. [ ] `ground-transportation-operations` Ground Transportation Operations (skill; Trades & making; CDL, bus, rail, forklift and flagging programs; **likely Safety Gate:** vehicles and age minimums)
5. [ ] `mining-and-extraction` Mining, Quarrying, Oil and Gas Operations (field; Trades & making; **likely Safety Gate:** MSHA training, explosives, child-labor rules)
6. [ ] `dental-and-optical-technology` Dental, Optical and Prosthetic Technology (field; Trades & making; **likely Safety Gate:** lab equipment and chemicals)
7. [ ] `shipbuilding-and-ship-repair` Shipbuilding and Ship Repair (field; Trades & making; **likely Safety Gate:** welding, confined spaces, shipyard rules)
8. [ ] `conducting` Conducting (field; Arts)

## Held for Jordan

Safety Gates and rulings from this batch, in the ops/FOR-JORDAN.md format.
- **International Relations (draft, PR #510, rung 60): exchange or study abroad while a minor.** As written: study or exchange abroad only through an organized program with its own trained staff, youth-protection rules and host-family screening, with a parent or guardian's permission and the government's travel advice checked for the destination; the learner never travels alone to a place the advice says not to visit. Model UN conferences at rungs 30, 50 and 60 follow the approved Civics and Government 50 pattern. Options: (a) approve as written; (b) also require a trusted adult the family knows to be reachable in the destination country; (c) leave travel abroad off the rung, keeping hosting and working beside another culture at home. Recommendation: (a); NSLI-Y-type programs already work this way. Pattern: new (international travel). Review agrees with (a).

## Follow-ups

Shared-file changes this batch needs (feeds back-links, ICON-MAP rows, institutions.csv rows, field-traits rows).
- international-relations: add field-interests.csv row, rebuild field-traits.csv and switch who_masters basis to onet-careers if habits agree
- international-relations: breadth.csv row and ICON-MAP row
- international-relations: feeds back-links on civics-and-government and history
- international-relations: institutions.csv rows for APSIA, USIP, World Affairs Councils of America, NSLI-Y
- international-relations: Citizenship in the World sits at 30 here and 40 on Civics and Government (calibration drift); consider aligning
- international-relations: consider letting model-un count toward this ladder (rungs 30 to 50)

## Log
- international-relations: drafted (14 rungs, 0 to 100 with 5, 15, 25; 65 can-dos), Independent Review PASS WITH FIXES (who_masters aligned to provisional O*NET row, conference youth-protection notes at 50 and 60, Security Council wording, rung 100 example; rung 60 study-abroad gate held for Jordan), PR #510.
