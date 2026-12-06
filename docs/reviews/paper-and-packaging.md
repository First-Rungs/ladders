# Review: Paper, Pulp and Packaging Production 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #618, branch `parallel-04/paper-and-packaging`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** origin/main merged into the branch first (no force-push). The metal-production, fermentation-and-brewing and conducting rows conflicted with this ladder's rows in `catalog/catalog.csv`, `catalog/breadth.csv` and `catalog/field-interests.csv`; both sides kept. `api/_ladders.js` merged cleanly with only `paper-and-packaging` added. `npm test` (226 pass, 0 fail), `npm run check` (473 ladders, all pass) and `node site/build.mjs` (473 ladders, 3789 rung pages) pass before and after fixes.
2. **Format.** Fourteen rungs (0, 5, 10, 15, 20, 25, 30, then tens), 56 can-dos, head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. No "kid(s)", no Patrol Family words, no ages or percentages; a stray "five years in industry" at rung 100 softened to "years in industry".
3. **Scope of the diff.** Only `ladders/paper-and-packaging/`, the dossier, the icon, this review and the ladder's own catalog rows (`catalog.csv`, `breadth.csv`, `field-interests.csv`, four new `careers.csv` titles with their `career-data.csv` rows, three `career-traits.csv` rows, one `field-traits.csv` row) and one line in `api/_ladders.js`. No unrelated churn.
4. **Sources (web use: 8, seven fetches and one search).** Opened: IoPP CPP page; eCFR 29 CFR 570.63; O*NET/My Next Move certification record for the CPIT (1345-A); IoPP CPP FAQ PDF; scouting.org Pulp and Paper merit badge page (live, eight requirement areas match the topics named at 10 to 30); TAPPI Introduction to Pulp and Paper Professional Certificate (live; online test on pulping and papermaking basics, fits 60); Western Michigan University Paper Engineering (live, B.S. in Engineering). The drafter opened MSU School of Packaging, SUNY ESF and the TAPPI training path.
5. **Originality.** Can-dos and pages are in First Rungs' own words; merit badge, TAPPI, IoPP and eCFR content is cited by topic only.

## Points checked hardest
- **Catalog row.** All six O*NET codes are valid in `catalog/onet-occupations.csv`. 27-1021.00 Commercial and Industrial Designers is right: O*NET has no packaging engineer or designer code, CIP 15.1503 Packaging Science crosswalks to 27-1021 in `cip-coverage.csv`, and rungs 20, 30 and 70 carry structural package design. CIP 03.0509, 14.4001 and 15.1503 match `cip-coverage.csv` (the coverage row itself has no CIP; the dossier says so). RAPIDS titles are from the coverage file. Breadth 4/4 and Holland RCI agree with the field-traits interest means (R 5.85, C 4.56, I 2.73).
- **who_masters.** Follows docs/WHO-MASTERS.md: leads with the two `distinctive` styles (Cautiousness as Thinking before acting, Attention to Detail), then Dependability, Achievement Orientation and Stress Tolerance from `styles`; plain names from `work-styles.csv`; tendencies, not gifts; each habit names rungs. Summary uses the RC interests and the Support, Independence and Relationships values.
- **Merit badge.** Named only as an outside credential at 30 and a way to learn at 10, 25 and 30. The rung 30 title ("Designs and prints a carton") and wording are our own.
- **Credential placement.** OSHA 10 and the TAPPI introductory certificate at 60: sound. Bachelor's, apprenticeship completion and CPIT at 70: sound; the CPIT serves packagers with fewer than six years of combined academic and work experience and finishes after the sixth year (O*NET certification record), so it sits beside a degree. CPP at 90 was too high: the same record means a packaging graduate with about two years of practice can hold it. Moved to 80, where rung 80's trials, specifications and supplier qualification match the CPP's value-chain breadth; 90 now rests on leadership and standards work. Master's at 100 as a label only: sound.
- **Low rungs.** 0 to 30 are honest and doable at home or school and lead toward the field: sorting paper and board, grain, carton nets, recycled paper with the adult running a craft-only blender, fair strength tests, egg-drop packages, an organized tour, a printed carton dieline. No data about children is collected.
- **Youth employment.** HO 12 described accurately against 570.63 (paper-products machines named, the conditional baler and compactor loading exception, the apprentice and student-learner exemption), with no ages. Rung 50 bundled forklifts under HO 12; fixed to name Order 7 for forklifts.
- **Gate decision (rung 40).** The rung 40 entry is already covered by live patterns, so nothing is held. A school lab stack cutter after instructor training, watched several times, with an instructor in the room is the Robotics 35 pattern for shop power tools; Graphic Design rung 40 already lets a learner use paper guillotines once a qualified adult shows safe use and stays present, and the paper ladder is stricter (school, college or training lab only, two-hand controls, instructor in the room, and now only where the lab's own rules let students use it). Heat sealers and testers carry less risk than the soldering already covered by Robotics 35. Pulping and bleaching chemicals stay adult-only with lab work under Chemistry 25. HO 12 governs employment, which the ladder keeps at 50 and above. Bookbinding and printmaking ladders are not on main; Textile 40 is pending and is no longer cited as the basis.

## Findings, ranked
1. **CPP placed one rung too high (fixed: 90 to 80).**
2. **Rung 40 gate leaned on the pending Textile 40 gate (fixed: now cites Robotics 35 and Graphic Design 40; Held entry withdrawn).**
3. **Rung 50 named forklifts under HO 12 (fixed: Order 7).**
4. **CPIT eligibility unconfirmed (fixed: confirmed and written into the crosswalk note).**
5. **Rung 30 offered Tinkercad, a 3D tool, for 2D dielines (fixed: Inkscape, already cited on live ladders).**
6. **Icon box flaps reached within 2 units of the edge (fixed: pulled in to keep the padding).**
7. **"five years in industry" at rung 100 (fixed).**

## Fixes made
- `ladders/paper-and-packaging/ladder.yaml`: CPP to 80 with eligibility note; CPIT note; IoPP source rungs.
- `rungs/080.md`, `rungs/090.md`: CPP moved; 90 example and evidence reworded.
- `rungs/040.md`: gate cites Robotics 35 and Graphic Design 40; stack cutters only where the lab's rules allow students.
- `rungs/050.md`: HO 7 for forklifts. `rungs/030.md`: Inkscape. `rungs/100.md`: years wording.
- `icons/paper-and-packaging.svg`, `CHANGELOG.md`, `docs/dossiers/paper-and-packaging.md`: matching updates.

## Unverified URLs
O*NET 51-9196.00 summary link; Paper and Packaging Board, Fibre Box Association and PMMI home pages; apprenticeship.gov occupations list (cited on live ladders); Miami University, Clemson and RIT (named, not linked).

## Ready to merge
Yes, as a Draft. No Safety Gate held for Jordan. Coordinator follow-ups remain in the side file (feeds back-links, institutions rows, ICON-MAP row).
