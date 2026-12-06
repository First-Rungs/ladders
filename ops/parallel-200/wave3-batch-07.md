# Wave three, batch 07: coverage gaps

Owner: parallel drafting thread 07. Rows from `catalog/coverage/new-ladders.csv` at data positions 7, 17, 27, 37, 47, 57, 67 and 77 (batch N takes rows N, N+10, N+20 and so on). The list comes from the degree and career coverage work in `catalog/coverage/DEGREES.md`: each ladder closes programs or occupations that no live or catalogued ladder covers.

Each PR adds the ladder's catalog row first, then follows the Ladder Factory process: Draft only, an independent review, Safety Gates held for Jordan below. Field ladders carry the `who_masters` block (`ops/PACKET.md`, `docs/WHO-MASTERS.md`). Only this thread edits this file.

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held (reason on the line).

## Ladders

1. [x] `international-relations` International Relations (field; Leadership & service; diplomacy, world politics, strategic, security and peace studies) — merged: [#510](https://github.com/First-Rungs/ladders/pull/510), review PASS WITH FIXES
2. [x] `creative-arts-therapy` Creative Arts Therapy (field; Health & care; art, music, dance, drama and recreational therapy; **likely Safety Gate:** clinical practice and licensure) — merged: [#529](https://github.com/First-Rungs/ladders/pull/529), review PASS WITH FIXES
3. [x] `midwifery` Midwifery (field; Health & care; direct-entry and nurse midwifery; **likely Safety Gate:** clinical births, licensure) — merged: [#539](https://github.com/First-Rungs/ladders/pull/539), review PASS WITH FIXES
4. [x] `ground-transportation-operations` Ground Transportation Operations (skill; Trades & making; CDL, bus, rail, forklift and flagging programs; **likely Safety Gate:** vehicles and age minimums) — merged: [#551](https://github.com/First-Rungs/ladders/pull/551), review PASS WITH FIXES
5. [ ] `mining-and-extraction` Mining, Quarrying, Oil and Gas Operations (field; Trades & making; **likely Safety Gate:** MSHA training, explosives, child-labor rules)
6. [ ] `dental-and-optical-technology` Dental, Optical and Prosthetic Technology (field; Trades & making; **likely Safety Gate:** lab equipment and chemicals)
7. [ ] `shipbuilding-and-ship-repair` Shipbuilding and Ship Repair (field; Trades & making; **likely Safety Gate:** welding, confined spaces, shipyard rules)
8. [ ] `conducting` Conducting (field; Arts)

## Held for Jordan

Safety Gates and rulings from this batch, in the ops/FOR-JORDAN.md format.
- **International Relations (draft, PR #510, rung 60): exchange or study abroad while a minor.** As written: study or exchange abroad only through an organized program with its own trained staff, youth-protection rules and host-family screening, with a parent or guardian's permission and the government's travel advice checked for the destination; the learner never travels alone to a place the advice says not to visit. Model UN conferences at rungs 30, 50 and 60 follow the approved Civics and Government 50 pattern. Options: (a) approve as written; (b) also require a trusted adult the family knows to be reachable in the destination country; (c) leave travel abroad off the rung, keeping hosting and working beside another culture at home. Recommendation: (a); NSLI-Y-type programs already work this way. Pattern: new (international travel). Review agrees with (a).
- **Creative Arts Therapy (draft, PR #529, rung 25): volunteering where people receive care.** As written: a parent's permission; the organization's own rules for young volunteers, its checks and orientation; only the assigned role, always under staff, never alone with a patient, resident or participant; no therapy role (no counselling, diagnosing, health advice or activities chosen as treatment); confidentiality including online; infection control; concerns go to staff at once; no contact details, gifts, social media or meetings outside the program. Options: (a) approve as written; (b) also require a current first aid and CPR card before the first placement; (c) no volunteering in care settings until rung 40. Recommendation: (a). Pattern: Early Childhood 30 to 40 and Medicine 40 volunteering. Review agrees with (a).
- **Creative Arts Therapy (draft, PR #529, rung 60): clinical practice.** As written: contact with clients in a therapy role only as an adult student in an approved degree program, at sites the program arranges, under a credentialed supervisor present or directly available; site checks and privacy training first; HIPAA and mandated reporting apply; never any therapy outside the program, including for friends or family; no rung below 60 chooses activities for anyone's health, asks about their problems or observes sessions. Options: (a) approve as written; (b) let rung 50 observe sessions with client consent; (c) move the gate to 65 to match Nursing. Recommendation: (a), Nursing 65 pattern. Review agrees with (a).
- **Midwifery (draft, PR #539, rung 65): the first births a learner attends.** Rungs 0 to 60 have no births and no care of real patients (infant care at home only with an adult in the room; CPR and BLS on manikins from certified instructors; comfort measures only with people not in labour; non-clinical volunteering through a volunteer office with a parent's signature for a minor; skills on classmates and manikins; simulators in a program skills lab). At 65, births are attended and hands-on care given only as a student in an accredited or approved midwifery program's clinical placement, at sites it arranges, with a qualified licensed preceptor present and responsible and the client's consent; the program, site and law set any minimum ages; doula work and informal shadowing do not count. Options: (a) approve as written; (b) observing only until the program's first clinical evaluation; (c) move the gate to 70, no births before a license. Recommendation: (a), Nursing 65 pattern; (c) would remove the supervised births every licensing route requires. Review agrees with (a).
- **Ground Transportation Operations (draft, PR #551, rung 5): first training at the controls.** As written: a commercial vehicle, forklift or rail equipment is operated, or traffic flagged, only as the law allows for the learner, inside an authorised program under its qualified instructor; never alone, never as a job duty before the program signs the learner off. CDL: state learner's permit, a CDL holder with the right class and endorsements in the front seat, none of the passengers or loads the permit forbids, a provider on the federal training registry. Forklifts: only in an OSHA-standard program and only past the federal minimum (no student exception). Flagging: closed or simulated zone until the state's required training is done. Rail: only in a railroad's or college's program. No ages stated; the stricter rule applies. Rungs 1 to 4 involve no operation. Options: (a) approve as written; (b) keep CDL and forklift practice off the ladder, leaving rung 5 to flagging and simulators; (c) require an OSHA 10 card before rung 5. Recommendation: (a). Pattern: Safe Driving 4 plus EMS 50. Review agrees with (a).

## Follow-ups

Shared-file changes this batch needs (feeds back-links, ICON-MAP rows, institutions.csv rows, field-traits rows).
- international-relations: add field-interests.csv row, rebuild field-traits.csv and switch who_masters basis to onet-careers if habits agree
- international-relations: breadth.csv row and ICON-MAP row
- international-relations: feeds back-links on civics-and-government and history
- international-relations: institutions.csv rows for APSIA, USIP, World Affairs Councils of America, NSLI-Y
- international-relations: Citizenship in the World sits at 30 here and 40 on Civics and Government (calibration drift); consider aligning
- international-relations: consider letting model-un count toward this ladder (rungs 30 to 50)
- creative-arts-therapy: field-interests.csv row (Social-Artistic suggested), breadth.csv row, ICON-MAP row
- creative-arts-therapy: career-traits.csv rows for 29-1129.01, 29-1125.00, 25-1071.00
- creative-arts-therapy: feeds back-links on drawing-and-painting, music-performance, dance, theater-acting, psychology
- creative-arts-therapy: crosswalk credentials for play, horticultural and animal-assisted therapy; institutions rows AATA/ATCB, AMTA/CBMT, ADTA, NADTA, NCTRC
- midwifery: field-interests.csv, breadth.csv and ICON-MAP rows
- midwifery: feeds back-links on nursing, first-aid, babysitting; Nursing scope sentence could point here
- midwifery: institutions.csv rows for ICM, ACNM, AMCB, NARM, NMC, AAP NRP; career-traits row for 25-1072.00
- midwifery: open the unverified youth links (Red Cross, AHA, HOSA, Exploring, OpenStax, KidsHealth)
- ground-transportation-operations: ICON-MAP row; feeds back-links on safe-driving and occupational-safety
- ground-transportation-operations: confirm the Heavy Truck Driver RAPIDS code in the catalog row; institutions rows for FMCSA and ATSSA
- ground-transportation-operations: link check for FMCSA tips, Operation Lifesaver, NIOSH Talking Safety, YouthRules, DOL, 29 CFR 570.52, Apprenticeship.gov, Railroading merit badge

## Log
- international-relations: drafted (14 rungs, 0 to 100 with 5, 15, 25; 65 can-dos), Independent Review PASS WITH FIXES (who_masters aligned to provisional O*NET row, conference youth-protection notes at 50 and 60, Security Council wording, rung 100 example; rung 60 study-abroad gate held for Jordan), PR #510.
- creative-arts-therapy: drafted (14 rungs, 0 to 100 with 5, 15, 25), Independent Review PASS WITH FIXES (rung 70 split into bachelor's-credential and master's-practicum routes, scope widened to coverage programs, rung 20 adult presence; gates at 25 and 60 held for Jordan), PR #529.
- midwifery: drafted (14 rungs, 0 to 100 with 15, 25, 65), Independent Review PASS WITH FIXES (rung 70 fits the CNM route, NARM and ACNM citations corrected, ACNM master's competencies added; rung 65 births gate held for Jordan), PR #539.
- ground-transportation-operations: drafted (5 rungs, counts_toward occupational-safety 25 with rung 20 as prerequisite), Independent Review PASS WITH FIXES (learner's-permit supervision corrected to 49 CFR 383.25, job-duty and flagging wording, icon passes; rung 5 gate held for Jordan), PR #551.
