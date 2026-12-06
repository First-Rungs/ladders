# Review: Agricultural and Biosystems Engineering 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #578, branch `parallel-04/agricultural-and-biosystems-engineering`. Technology. Rungs 0, 5, 10, 15, 20, 25, 30, 35, then by tens to 100. Wave three, batch 04 (data row 24 of `catalog/coverage/new-ladders.csv`).

**Verdict: PASS WITH FIXES** (as a Draft). The branch now carries its own `catalog/field-interests.csv` row, without which `npm test` failed. who_masters follows the rebuilt field row. The rung 35 gate only reuses existing gates, so nothing is held for Jordan; it is filed as a follow-up.

## Checks
1. **Build and tests.** origin/main was merged in (no force-push). `catalog/catalog.csv` conflicted with the Postal and Courier Services row; both rows were kept. `node site/build.mjs` regenerated `api/_ladders.js`, which adds only this id. After the merge, `npm test` failed one test (216 of 217): "most field ladders have an interest profile". This ladder was the 35th of 173 field ladders with no `catalog/field-interests.csv` row, which put the count over the 20% limit. Fixed (see Findings 1). After the fixes, `npm test`, `npm run check` and `node site/build.mjs` all pass.
2. **Format and voice.** Every rung has head, hands and heart can-dos. Each starts with "Can", is observable and has a mentor check. The ladder uses "the learner" throughout. It has no "kid(s)" except the proper name of the Crash Course Kids channel (used on 118 ladders), and no Patrol Family words, ages, percentages or hype. The only date was the PE exam month in the scope and source note. It was removed: the exam is now described as "given once a year". The ABET criteria title keeps its own edition years, as Civil and Aerospace Engineering do.
3. **Catalog rows.** All four O*NET codes are valid in `catalog/onet-occupations.csv`: 17-2021.00, 19-4012.01, 11-9041.00 and 25-1032.00. The CIP codes 14.0301 and 14.4501 match the coverage row exactly. The notes line follows the wave-three form. The coverage row's 17-2199 is a catch-all, and 17-2031 is now in the field-interests careers. `breadth.csv` 6/6 is fair for a small engineering specialty. `career-traits.csv` adds only the three missing careers. The field-traits row is this field's only. Reruns of `tools/who-masters.mjs` change other fields' rows, and those changes were discarded.
4. **who_masters.** The rebuilt row lists Innovation +1.41, Intellectual Curiosity +1.11, Tolerance for Ambiguity +0.67, Leadership Orientation +0.63 and Initiative +0.53 as distinctive. Cautiousness comes from `styles`. The habits now follow that order (Ambiguity before Leadership) and use the plain names in `catalog/work-styles.csv`. Each is a tendency, with every named rung holding the can-do. Basis lists the six careers.
5. **Links.** Six WebFetch calls this review: BLS OOH Agricultural Engineers, O*NET 17-2021.00, the Soil and Water Conservation merit badge page, asabe.org/iqs, the FFA ATMS CDE page and ASABE ABE licensure. All resolve.

## Points checked hardest
- **Credential placement.** The 4-H engineering, robotics or small engines project sits at 20 and the FFA ATMS CDE at 40. The ABET bachelor's degree and the FE exam are at 70, matching Civil and Mechanical Engineering. Rung 80 is "Designs as an engineer in training", the status BLS says passing the FE confers; like Civil, it has no separate credential. The master's degree is at 100 and the PE is beyond 100 (BLS: about four years of experience after the FE). Neighbours: Farm Shop and Machinery and Crop Farming own tractor work and growing, and this ladder links to them without repeating them. Mechanical and Civil Engineering give the same degree and FE calibration.
- **Rungs 0 to 30.** Each step is honest and doable at home, at school or in 4-H, and each leads toward the field. Rung 0 notices simple machines and runoff. Rung 5 is a rain gauge and a bottle drip waterer. Rung 10 is infiltration and jar tests. Rung 15 is a model greenhouse with battery sensors. Rung 20 is mechanical advantage and a craft-model auger or conveyor. Rung 25 is a microcontroller soil-moisture sensor calibrated against a finger test. Rung 30 is a faucet-fed drip system using the Web Soil Survey. Nothing collects data about children. CoCoRaHS is offered only as the family's choice.
- **Rung 35 gate.** Each element was checked against the live rung pages and ops/FOR-JORDAN.md:
  - Robotics 35 (tools, soldering, batteries).
  - Farm Shop and Machinery `repairs-and-lockout` (rung 4) and `tractor-gate` (rung 5, the Crop Farming 35 gate).
  - Horticulture and Gardening 35 (labels; never Danger or Warning products or restricted use pesticides).
  - Chemistry 25 (lab chemicals only in a lab).
  - Robotics 60 (mains electricity with a qualified adult).

  Grain bins, silos, manure pits, augers and PTO implements are already "outside every gate" on Farm Shop and Machinery. Pumps go to a qualified adult under the Robotics 60 line. **Nothing new**, so the Held entry was rewritten as a "None for ... (PR #578)" follow-up.

## Sources verified
- BLS: a bachelor's degree for entry; internships and competitions help. The FE makes a graduate an EIT, and the PE needs an accredited degree, the FE, about four years of experience and the PE exam. This supports rungs 70 to 100 and the Beyond 100 note.
- O*NET 17-2021.00: Job Zone Four. Its tasks cover machinery testing, irrigation and drainage, storage and animal structures, and water quality, matching the scope.
- Merit badge: Soil and Water Conservation covers soil, erosion, watersheds and soil surveys. It is cited only as an outside source, never as a title here.
- asabe.org/iqs: the International 1/4 Scale Tractor Student Design Competition is for university teams. This supports rung 70.
- FFA ATMS CDE: confirmed as a farm technology and machinery event in the Power, Structural and Technical Systems pathway. The page names teamwork but not the team format.
- ASABE licensure: the PE exam is computer-based and given once a year (the month is now dropped from the ladder).

## Unverified
DOL Fact Sheet #40, OSHA Youth in Agriculture eTool, Penn State NSTMOP, NCEES FE, the Illinois MS catalog, the ABET criteria, ASABE student events and PE resources, GLOBE, Web Soil Survey, NRCS practice standards, SARE, and the 4-H STEM page. The drafter opened or reused several of these; this review did not reopen them. Also unverified: the team format of the FFA ATMS CDE.

## Findings, ranked
1. **`npm test` failed after merging main (fixed).** The fix adds `agricultural-and-biosystems-engineering,RIC,...` to `catalog/field-interests.csv`, with six careers: the four catalog careers plus 17-2031.00 Bioengineers and Biomedical Engineers and 19-4012.00 Agricultural Technicians. It also adds four missing titles to `catalog/careers.csv` and their four `catalog/career-data.csv` rows (`tools/career-data.mjs` added only those), and this field's rebuilt `field-traits.csv` row. RIC follows the rebuilt interests (R 5.53, I 5.49, C 4.22).
2. **who_masters order (fixed).** The rebuilt row ranks Tolerance for Ambiguity above Leadership Orientation, so the habits and summary were reordered and basis lists six careers. The dossier was updated to match.
3. **Date (fixed).** "once a year in October" became "once a year" in the scope, the source note and the dossier.
4. **Unopened sources (fixed).** The BLS, O*NET, merit badge and ASABE 1/4 Scale Tractor sources were opened, and their notes in ladder.yaml were updated.
5. **Held entry (rewritten).** The rung 35 gate adds no new element, so the entry is now a "None for ..." follow-up.

## Fixes made
- Merged origin/main. Resolved `catalog/catalog.csv` and regenerated `api/_ladders.js` (one added line).
- `catalog/field-interests.csv`, `catalog/careers.csv`, `catalog/career-data.csv`, `catalog/field-traits.csv`: this field's rows only.
- `ladders/agricultural-and-biosystems-engineering/ladder.yaml`: who_masters reordered, basis careers updated, PE month dropped, source notes updated.
- `CHANGELOG.md` and `docs/dossiers/agricultural-and-biosystems-engineering.md`: review changes noted.
- Side file `/home/user/work/agricultural-and-biosystems-engineering.batch.md`: Held rewritten as "None for ... (PR #578)", field-interests follow-up marked resolved, source follow-up updated.

## Ready to merge
Yes, as a Draft, after the coordinator's usual steps. Nothing is held for Jordan. The rung 35 gate rides on the existing Robotics, Farm Shop and Machinery, Crop Farming, Horticulture and Chemistry rulings.
