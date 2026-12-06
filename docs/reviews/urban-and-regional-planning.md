# Review: Urban and Regional Planning 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #558, branch `parallel-04/urban-and-regional-planning`. Leadership & service. Rungs 0, 5, 10, 15, 20, 25, 30, then by tens to 100; 61 can-dos. Wave three, batch 04 (data row 14 of `catalog/coverage/new-ladders.csv`).

**Verdict: PASS WITH FIXES** (as a Draft). Two dated phrases ("as of Dec 2026") removed; the walkability checklist renamed to match what the source is; `api/_ladders.js` regenerated and origin/main merged so `npm test` passes. The rung 50 Safety Gate stays held for Jordan, but only part of it is new: it should be ruled together with Health Administration 50 and Civil Engineering 35. The review agrees with option (a).

## Checks
1. **Build and tests.** After the merge of origin/main and the regenerated `api/_ladders.js` (one added line, `'urban-and-regional-planning'`), `npm test` passes (216 of 216), `npm run check` passes (435 ladders) and `node site/build.mjs` builds 435 ladders and 3347 rung pages. The only build note is the missing `catalog/field-interests.csv` row, already in the side file's Follow-ups.
2. **Format.** Every listed rung has a file, 3 to 5 can-dos each, head, hands and heart on every rung, IDs in the house form, every can-do starts with "Can", is observable yes/no and has a matching mentor check. Required headings present; every rung has three or more kinds of ways to learn.
3. **Voice.** "The learner" throughout; no "kid(s)" in our text (only the outside title "Crash Course Kids"), no ages, percentages, hype or Patrol Family words. Two dates removed (fix 1). The Citizenship in the Community merit badge appears only as a cited outside program under its owner's name (rung 25 and sources), never as our title.
4. **Catalog rows.** `catalog/catalog.csv`: 19-3051.00, 19-3099.01 and 53-6041.00 are valid in `catalog/onet-occupations.csv` and are the coverage row's planning codes. The drafter left out 11-3071 (logistics managers), 11-9041 (architecture and engineering managers), 11-9199, 19-1031 (conservation scientists), 19-3041 (sociologists) and the postsecondary teacher codes 25-1031, 25-1043, 25-1069. That is the right call: each belongs to another field (Logistics, Engineering, Environmental Science, Sociology) or is a catch-all, and keeping them would drag who_masters away from planning. Traffic Technicians (53-6041) is a fair transportation-planning neighbour. CIP codes are exactly the row's four; the notes line matches the wave-three form. `breadth.csv` 12/6 is plausible beside Civics and Government and Civil Engineering.
5. **No churn; who_masters.** Rerunning `node tools/who-masters.mjs` reproduces this field's `field-traits.csv` row and the three `career-traits.csv` rows exactly (the rerun also changes other fields' rows, which are not this PR's and were discarded). The field row's `distinctive` column is Tolerance for Ambiguity, Innovation, Intellectual Curiosity, Social Orientation, Adaptability; `styles` starts Attention to Detail, Dependability, Integrity. The block leads with the three most distinctive (working without a full answer, trying new ways, digging deeper), then adds Integrity and Attention to Detail from `styles`, as docs/WHO-MASTERS.md asks. Habits are tendencies, no fixed-gift words, and every rung named holds the can-do described (10, 15, 20, 25, 30, 40, 50, 60, 80, 90, 100).
6. **Scope of the diff.** Only the ladder, dossier, icon, the four catalog files (own rows only) and the regenerated `api/_ladders.js`. No other ladder touched.

## Sources verified (7 WebFetch calls)
- **APA, AICP eligibility** (planning.org/certification/eligible): APA membership is "the only requirement" to take the AICP exam; full AICP needs 2 years' experience after a PAB-accredited master's, 3 after a PAB-accredited bachelor's, 3 after a non-PAB graduate planning degree, 4 with any other degree, 8 with none. The scope note and crosswalk match.
- **APA, One Path to AICP** (planning.org/certification): members who pass the exam (standard or pilot) are AICP Candidates; experience can be earned after the exam, then the experience assessment. AICP Candidate at 90 is a judgment, since any member may test earlier: it signals the knowledge of 80 and 90, not the project work, and the crosswalk note says so. It sits higher than the FE at Civil Engineering 70, which is fair: the AICP exam covers professional practice, law and ethics rather than degree content.
- **PAB, About us:** accredits bachelor's and master's planning programs; sponsored by ACSP, APA and AICP. Matches.
- **BLS OOH:** a master's usually, an accredited bachelor's can be enough; internships; most states do not license planners, New Jersey does. Matches 50, 70 and the past-100 note.
- **Esri K-12:** districts request the bundle (IT staff or curriculum lead); "Only adults are eligible for public accounts." Supports the rung 30 account rule.
- **Future City middle school page:** live; a DiscoverE / National Engineers Week program in which teams design and build a city model. Supports rung 40.
- **NHTSA-hosted walkability checklist:** five rated areas (room to walk, crossing, drivers, safety rules, pleasantness); it is a general checklist with notes for young walkers and suggests walking with family, not a youth-only form. Title adjusted (fix 2).

## Calibration
- **Credentials.** Future City at 40, PAB bachelor's at 70, AICP Candidate at 90, PAB master's at 100, full AICP and the New Jersey licence past 100. This matches Civil Engineering (Future City 40, accredited bachelor's 70, master's 100) and Civics and Government (bachelor's 70, NASPAA master's 100).
- **Top.** Rung 100 is a top graduate of a PAB-accredited master's program who frames a city or regional problem, defends and carries out a plan, sets data and AI rules for an office, holds a judgment under pressure and mentors. That is master level for a highly capable young professional; agency direction sits past 100. Rung 90 (capstone or fellow) is a real step below.
- **Commit zone.** 50 supervised intern, 60 early undergraduate methods, history, law and ethics, 70 bachelor's studio and internship, 80 assistant planner. Even steps.
- **Explore zone, 0 to 30.** Honest, doable and field-specific: a picture map of a walk with a parent, a keyed neighbourhood map, a walk audit from the sidewalk, land uses and the town's zoning map (public places only), a park plan from others' wishes, following a planning meeting with a parent and reporting both sides fairly, a first GIS map from public data with its limits stated. Each leads toward planning work, not just general civics.
- **Neighbours.** Civics and Government owns public meetings in general; here rung 25 adds the land-use case. Civil Engineering shares Future City at 40 from the engineering side. Map and Compass and Civics are in builds_on; feeds back-links are in Follow-ups. No material overlap.
- **Political neutrality.** Stated in scope; rung 25, 40 and 90 heart can-dos are about fairness and method, and mentor checks judge accuracy, never the side taken.

## Safety
- **Rungs 0 to 40.** Every walk, audit and count is with a parent and from the sidewalk; photographs show streets and buildings, not people or plates; family maps show no address and are not posted; zoning lookups cover public places only; GIS is school-managed, parent-held or account-free (QGIS), with no map of where any child lives, studies or travels; public comment is optional, a parent agrees first and no address or school is given; surveys at 40 are anonymous, through an adult-led group in public, never door to door (Entrepreneurship 30). Model tools at 20 follow Robotics 35.
- **Rung 50 gate: partly new.** The pending and approved patterns were checked:
  - Its residents'-information half has the same structure as **Health Administration 50** (pending, wave3-batch-04 line 1): employer training, named supervisor, youth-labor rules decide who holds the role, nothing into a personal device, account or AI tool. Here the data is less sensitive, much of it public record.
  - Its fieldwork half leans on **Civil Engineering 35** (pending), which already says paid site work waits for the employer's training and child-labor rules, and on this ladder's own rung 10 rules (sidewalk only).
  - **Cycling 35** (pending) is riding in traffic without an adult, a higher risk; this gate forbids traffic lanes, medians and work zones entirely.
  - **Web Development 60** (pending) covers clients' data while a minor, not a public office's records.
  - The one new element is a minor doing sidewalk fieldwork with an employer's staff instead of a parent. So the entry stays in Held, with the note that it should be ruled with Health Administration 50 and Civil Engineering 35; if both are approved as (a), this follows. The review agrees with (a). The rung 50 page matches the Held entry.
- **Legal.** DOL YouthRules named without legal advice; rung 60 sends legal questions to the agency's attorney.

## Originality
Can-dos and summaries are in our own words; no wording copied from APA, PAB, the SJSU knowledge-components page, BLS or NHTSA. Institutions are credited in sources. The icon (three ink blocks and one green park block with a tree) follows brand/ICONS.md (48 grid, ink and green only, secondary lines at .45 opacity) and is distinct from Civics, Civil Engineering, Architecture and Map and Compass.

## Findings, ranked
1. **Dates in ladder text** (scope and rung 30 safety: "as of Dec 2026"). Fixed.
2. **`api/_ladders.js` not regenerated** on the drafted branch, so `npm test` failed the api-guard test. Fixed (regenerated after merging origin/main).
3. **Walkability checklist titled "for youth"**: the source is a general checklist with notes for young walkers. Retitled in sources and rung 10.
4. **Gate held as wholly new** when half of it is the Health Administration 50 structure. Held entry annotated to rule them together.
5. (Not fixed, Follow-ups) no `field-interests.csv` row, so the field is left out of questionnaire matches; feeds back-links on Civics and Map and Compass; institutions rows.

## Fixes made
- Removed "(as of Dec 2026)" from the scope note and the rung 30 safety entry.
- Retitled the NHTSA walkability checklist in `ladder.yaml` sources and rung 10.
- Merged origin/main and regenerated `api/_ladders.js` (earlier reviewer's commits, kept).
- Side file: Held entry now cites PR #558 and carries the Independent Review note.

## Unverified URLs
Not opened this review: the SJSU PAB knowledge-components page, PAB accredited-programs list, APA planning degrees page, Lincoln Institute, O*NET summaries, NHTSA pedestrian safety, USA.gov local governments, Scouting America Citizenship in the Community, iCivics, QGIS, Tinkercad, DiscoverDesign, USGS map symbols, Khan Academy, Crash Course Kids, Open Library searches, futurecity.org home. Most are live in other ladders.

## Ready to merge
Yes, as a Draft, once Jordan rules on the rung 50 gate (or merge now with the gate held, as for Health Administration).
