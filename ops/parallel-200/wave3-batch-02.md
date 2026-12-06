# Wave three, batch 02: field ladders from the coverage list

Owner: parallel drafting thread 02. Only this thread edits this file. Rows are taken from `catalog/coverage/new-ladders.csv` at positions 2, 12, 22, 32, 42, 52, 62 and 72 (batch N takes N, N+10, N+20 and so on). Each pull request adds the ladder's row to `catalog/catalog.csv` first, then follows the Ladder Factory loop in `ops/parallel-200/README.md` with the wave-two notes in `WAVE-2.md`: Draft only, an independent review, Safety Gates held for Jordan. Every field ladder carries the "Who masters this field" block (`docs/WHO-MASTERS.md`).

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held (review failed twice, or PR left unmerged; reason on the line). Add the PR link and review verdict to the line when you tick it.

## Ladders

1. [x] `criminal-justice-and-corrections` Criminal Justice and Corrections (field, authored; Leadership & service; coverage row 2; sits beside law-enforcement, which covers policing only; **likely Safety Gate:** none expected; visits to courts or facilities with an adult) · PR https://github.com/First-Rungs/ladders/pull/554 · review: PASS WITH FIXES
2. [x] `allied-health-technology` Allied Health Technology (field, authored; Health & care; coverage row 12; cardiovascular, respiratory, surgical, neurodiagnostic and sleep technology; **likely Safety Gate:** clinical settings, sharps and infection control) · PR https://github.com/First-Rungs/ladders/pull/566 · review: PASS WITH FIXES
3. [x] `air-transport-operations` Air Transport Operations (field, authored; Trades & making; coverage row 22; air traffic control, airline and airport operations, cabin crew; **likely Safety Gate:** airside and ramp access) · PR https://github.com/First-Rungs/ladders/pull/568 · review: PASS WITH FIXES
4. [ ] `security-management` Security Management (field, authored; Leadership & service; coverage row 32; corporate and private security and loss prevention; **likely Safety Gate:** never confront or detain)
5. [ ] `textile-and-apparel-manufacturing` Textile and Apparel Manufacturing (field, authored; Trades & making; coverage row 42; **likely Safety Gate:** industrial machines and youth-labor rules)
6. [ ] `waste-and-hazardous-materials` Waste, Recycling and Hazardous Materials (field, authored; Trades & making; coverage row 52; **likely Safety Gate:** hazardous materials never handled; youth-labor rules)
7. [ ] `stunt-and-circus-performance` Circus, Variety and Stunt Performance (field, authored; Arts; coverage row 62; **likely Safety Gate:** aerial apparatus, acrobatics, fire and stunts)
8. [ ] `gunsmithing` Gunsmithing (field, authored; Trades & making; coverage row 72; **likely Safety Gate:** firearms; federal licensing and age rules; builds on shooting-sports)

## Held for Jordan

**Allied Health Technology (draft, field ladder, PR #566): rung 50, first work with patients or used instruments.** The ladder never teaches a clinical procedure. Rungs 0 to 30 happen on the learner's own body, a manikin, a model, or a classmate or family member who agrees, with an adult nearby; a device reading never decides whether someone needs care, and a found needle is never picked up below rung 50. Rung 40 is instructor-led manikin and classmate practice, with chest electrodes on manikins only; shadowing is watching only, under the hospital's rules, with a parent's or guardian's signature, outside the room while X-ray or fluoroscopy is in use. Rung 50: no hands-on work until formal training for an entry role (for example CCT or CRCST, as the issuer allows), a BLS card and the employer's bloodborne pathogens training (29 CFR 1910.1030); then only within that role under a licensed or credentialed supervisor; states and employers set ages. Rungs 40 to 100 name hazardous occupations orders HO 6 and HO 7; HO 7 covers power-driven patient lifts, and a minor never runs one alone. Options: (a) approve as written; (b) only credentialed entry roles open the gate; (c) no patient contact while a minor, rungs 50 and 60 limited to sterile processing and health information. Recommendation: (a), the Nursing, EMS and Medicine rung 50 pattern. (Independent Review: agrees with (a); (b) would shut out the provisional CRCST route its issuer allows, and (c) adds an age rule the ladder otherwise leaves to states and employers. Added the patient-lift line and the manikin-only rule for chest electrodes.)

**Air Transport Operations (draft, field ladder, PR #568): airside access at rung 25 and first operational work at rung 50.** Rung 25: airside visits only on a tour or youth program the airport, airline or facility has authorized, with its escort and rules, a parent's or guardian's permission, and the hearing protection and vest it issues; never alone or on a self-made visit. Rung 50: real operational work only with the employer's or program's training and a supervisor, and an airport badge where the work is airside, within the US Department of Labor youth employment rules (the hazardous occupations orders cover driving and power-driven hoisting; airports and employers may set higher minimum ages). Rung 15: listening to air traffic control only where lawful, never transmitting. Options: (a) approve as written; (b) one gate at 50, tours treated as ordinary supervised visits; (c) also require an adult from the learner's own program on every airside tour. Recommendation: (a), reusing the Aviation (Piloting) airport rules and the EMS and Nursing rung 50 pattern. (Independent Review: agrees with (a); jet blast, propellers and ramp vehicles make the first airside visit a real step, and the host's escort and a parent's permission cover what (c) adds. Amended for badge scope and airport minimum ages.)

## Follow-ups for the consolidation pass

- `criminal-justice-and-corrections`: rows in `catalog/breadth.csv` and `catalog/field-interests.csv`; ICON-MAP row `criminal-justice-and-corrections,criminal-justice-and-corrections`; `feeds: [criminal-justice-and-corrections]` on civics-and-government; check overlap with Law Enforcement, Forensic Science and Law (rungs 15, 30, 60) when drafted; institutions: ACJS, ACA, NOVA, American Jail Association, National Sheriffs' Association.

- `allied-health-technology`: rows in `catalog/breadth.csv` and `catalog/field-interests.csv`; ICON-MAP row `allied-health-technology,allied-health-technology`; Medical Imaging, Medical Laboratory Science and Medical Assisting should name this boundary when drafted; institutions: NBRC, NBSTSA, CCI, BRPT, ABRET, HSPA, ABCP, AHIMA, CoARC. The coverage row's codes 15-1211.00 and 29-1071.00 were corrected in this ladder's catalog row; the coverage file may want the same fix.

- `air-transport-operations`: rows in `catalog/breadth.csv` and `catalog/field-interests.csv`; ICON-MAP row `air-transport-operations,air-transport-operations`; institutions: AAAE, ACI.

## Log

- `criminal-justice-and-corrections`: PR #554, PASS WITH FIXES, field ladder, 14 rungs, 61 can-dos, no gate

- `allied-health-technology`: PR #566, PASS WITH FIXES, field ladder, 14 rungs, 64 can-dos, gate at 50

- `air-transport-operations`: PR #568, PASS WITH FIXES, field ladder, 14 rungs, 61 can-dos, gates at 25 and 50
