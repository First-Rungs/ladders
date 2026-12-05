# Review: 3D Printing 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #239, branch `parallel-08/3d-printing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (166 ladders, all pass) and `node site/build.mjs` (166 ladders, 1353 rung pages) pass before and after the fixes.
2. **Format.** 4 named rungs, 17 can-dos (4, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order (`3d-printing-3-hands-1`), numbered in file order per facet. Every can-do starts with "Can", is observable and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid", hype or Patrol Family words.
3. **Sources.** Four URLs opened. NIOSH, Approaches to Safe 3D Printing: confirmed (ventilation, distance from printers, burns from hot nozzles and beds, turning the printer off and letting it cool when the nozzle clogs). Illinois 4-H spark sheet: exists, but it is "Exploring 3D Design", a design-to-print workflow sheet; it does not explain how printers work (source note fixed). Prusa Material guide: confirmed (PLA easy, PETG tough and temperature resistant). Prusa Academy: exists; beginner courses free with some printers, others paid; the page does not list course topics. Unverified (not opened; each already used on other live ladders): Creative Commons licences page, Onshape education, Tinkercad.
4. **Originality.** No source text is copied or closely reworded. Several can-dos reuse First Rungs' own Digital Fabrication wording, which is intended for calibration. No merit badge is used as if ours.
5. **Automation check.** Slicers now auto-orient and add supports; rung 2 hands-1 now asks the learner to judge and override those choices. Rung 3 troubleshooting and rung 4 fit testing are judgment work.

## Points checked hardest
- **counts_toward 3d-fabrication 20: right.** Parts That Work meets all four can-dos of Digital Fabrication rung 20 (clearance, measuring with calipers, testing and improving, honest version notes), and rungs 1 and 2 cover rung 15. Run the Printer matches the printer half of rung 30 but not the laser cutter, so rung 30 is not met. Industrial and Product Design rung 30 (multi-part CAD, refined prototype) is not met either.
- **Rung steps.** Watch (adult runs the printer) → Slice (learner prepares files, adult runs) → Run (learner runs under the gate) → Parts that work. Each is a real step, and the top is a fair finished-skill bar.
- **Safety Gate at Run the Printer.** The draft held it but left out the Digital Fabrication rung 30 condition that a supervisor first watches the learner run the machine several times, and the Safety section did not name the gate or its pattern. Fixed to mirror rung 30.
- **Online contact.** Rung 1 sends the learner to model-sharing sites, which have accounts, comments and messages. "With an adult" was in the can-do but not flagged; now flagged.

## Findings, ranked
1. **Gate weaker than the field gate it mirrors (fixed).**
2. **Model-sharing sites not flagged for online contact (fixed).**
3. **Support removal and sanding at rung 4 not flagged (fixed):** tools, dust, and printing under the rung 3 gate.
4. **4-H source overstated (fixed):** title and note now match the sheet.
5. **Prusa Academy described as "some courses paid" (fixed):** now matches Digital Fabrication's wording; Prusa Academy and Material guide split into two sources.
6. **Slicer can-do open to automation (fixed).**
7. **Shared-file follow-ups (not in this pull request's files).** Digital Fabrication rung 30 summary and Industrial and Product Design rung 30 summary both say 3D Printing counts toward them; it does not. `builds_on: [3d-modeling]` names a ladder not yet in `ladders/`.

## Fixes made
- `ladders/3d-printing/ladder.yaml`: 4-H source title and note; Prusa Academy and Material guide as separate sources with accurate notes.
- `rungs/watch-a-print.md`: safety entry and Safety line for model-sharing sites.
- `rungs/slice-and-prepare.md`: hands-1 reframed to judging the slicer's automatic orientation and supports.
- `rungs/run-the-printer.md`: gate text mirrors Digital Fabrication rung 30; Safety section names the gate and pattern; clog wording follows NIOSH.
- `rungs/parts-that-work.md`: safety entry and Safety line for support removal, sanding and printing under the gate.
- All rungs: Prusa Academy title.
- `docs/dossiers/3d-printing.md`: safety and sources-opened lines.

## Safety Gate for Jordan
**3D Printing, Run the Printer (rung 3 of 4): when may the learner run a desktop filament printer?** Hazards: hot nozzle and bed (burns), moving parts, fumes and particles, clogs. Follows the Robotics rung 35 pattern and the Digital Fabrication rung 30 gate.
- A. Only after the space's own induction and after a supervisor has watched the learner run the printer several times; a supervisor present every time while the learner is a minor; clogs cleared only with the printer off and cool. (Recommended: identical to Digital Fabrication rung 30, so the two ladders cannot disagree.)
- B. As A, but a trained learner may leave a running printer briefly if the space allows unattended printing.
- C. Keep the printer in adult hands on this ladder; the learner runs it only at Digital Fabrication rung 30.

## Ready to merge
Yes, as a Draft. The gate is ratified with the ladder, so it does not block merging. Finding 7 goes to the Coordinator.
