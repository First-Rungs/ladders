# Review: Composite Layup 1.0.0 (new skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #211, branch `parallel-07/composite-layup`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (135 ladders, all pass) and `node site/build.mjs` (135 ladders, 1119 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/composite-layup/`, `docs/dossiers/composite-layup.md`, `docs/reviews/composite-layup.md` and the new `icons/composite-layup.svg`.
2. **Sources.** The proxy refuses curl (403), so the web fetch tool was used.
   - ACMA Certified Composites Technician: confirmed. Specialty programs include Open Molding, Vacuum Infusion Process, Advanced Composites and Wind Blade Repair (also Cast Polymer, Compression Molding, Corrosion, Light RTM); exams are online, unproctored, multiple choice. There is no general "repair" program, so the source note now says "wind blade repair".
   - WEST SYSTEM General Epoxy Safety Guidelines: confirmed (gloves and clothing, waterless cleanser for resin, soap and water for hardener, never solvents, ventilation or respiratory protection, N95 or better when sanding, higher sensitization risk from partly cured dust, eye protection). It also says full cure can take two weeks or more at room temperature, which two rung scenes contradicted (fixed).
   - Scouting America Composite Materials: confirmed (SDS for three reinforcements and three resins, two projects supervised by the counselor or an approved adult who knows composites, a visit or website research, careers). The crosswalk at rung 2 is fair. The badge names no resin restrictions; ours are stricter, which is right.
   - FAA-H-8083-31B on the Open Textbook Library: title and chapter 7, Advanced Composite Materials, confirmed. The record does not name the FAA as publisher, but the FAA document number does.
   - Powell's, Composite Materials Fabrication Handbook #1: author John Wanberg confirmed; publisher (Wolfgang Publications) **unverified** from that page.
   - Flite Test YouTube: reused from RC Airplane Flying, not reopened (**unverified** here).
3. **Originality.** Can-dos, titles and scenes are written fresh. No merit badge requirement text is reused, and the badge title appears only as a cited credential.
4. **Template and format.** Five named rungs, 21 can-dos (5/4/4/4/4), head, hands and heart on every rung, every can-do starts with "Can" with a mentor check, IDs use the rung order (`composite-layup-<order>-<facet>-<n>`). Version 1.0.0, status draft. Required headings present. No ages, percentages, points, "kid(s)", hype or Patrol Family words.
5. **Calibration.** Even steps: safe mixing, open layup over a core, vacuum bagging in carbon, molds, then inspection, load testing and repair. Rung 1 is a gentle start with an adult beside the learner. See finding 1 for counts_toward.
6. **Safety.** Strong. Epoxy only, gloves and eye protection always, an adult who has read the SDS present until sign-off, small batches against exotherm, sanding only fully cured parts with dust control and a particulate respirator, carbon dust kept off electronics, styrene resins only in a ventilated shop with an instructor, polyester kept off polystyrene foam, load tests to a plan an adult approves, and certified aircraft repair out of scope (FAA mechanic certificate and approved data). Statements are accurate.

## Findings, ranked
1. **counts_toward rc-aviation 40 is not fully met (fixed).** RC Aviation 40 asks for a matched power system, a whole plane built and set to its balance point, throws and rates, aerobatics and a crosswind landing, lithium pack handling, and finding the real cause of a crash. Composite Layup meets only the composite part of the build and of the crash repair. RC Aircraft Building was kept at 40 because it meets the entire building half can-do for can-do, with RC Airplane Flying meeting the flying half. Composite Layup meets neither half, so that precedent cannot honestly be claimed. No lower rung is met (10 builds and trims a glider; 20 and 30 are flying), and 70 is a whole-aircraft engineering rung. Following Fire Building and First Aid, `counts_toward` is now empty; RC Aviation 40 stays as the top rung's `next` and rc-aviation stays in `feeds`.
2. **Cure time in two scenes (fixed).** Glassing a Core sanded "next day" and Vacuum Bagging trimmed carbon "next day", while the Safety Gate says sand only fully cured parts and WEST says full cure can take two weeks or more. The scenes now wait for full cure.
3. **Load test wording (fixed).** Rung 5's safety note said tests "stay below the planned load" while the can-do loads "to a planned load"; it now says "go no further than the planned load".
4. **Small source corrections (fixed).** CCT note says "wind blade repair", not "repair"; dossier gives the merit badge's SDS count and supervision rule and the hardener cleanup; Wolfgang Publications marked unverified.

## Fixes made
- `ladder.yaml`: `counts_toward: []`; CCT and RC Aviation source notes.
- `rungs/glassing-a-core.md`, `rungs/vacuum-bagging.md`: wait for full cure before sanding or trimming.
- `rungs/inspect-test-and-repair.md`: load-test safety wording.
- `CHANGELOG.md`, `docs/dossiers/composite-layup.md`: the counts_toward decision and source details.

## Follow-ups (for the coordinator)
- The batch line names rc-aviation as the parent. With the strict rule no rc-aviation rung is fully met, so this departs from the batch line, as Fire Building did. If a manufacturing technology or composites field ladder is drafted, make it the parent. If Jordan prefers that skills count toward a field rung they meet only in part, RC Aviation 40 (or 70 hands-1) is the place, and the same ruling would settle RC Aircraft Building.

## Safety Gate
Agree with recommendation (a): gate every rung on epoxy sensitization (adult who has read the SDS present until sign-off), styrene resins only with an instructor in a ventilated shop, cured dust and carbon conductivity controlled with extraction or wet methods and a particulate respirator, small batches against exotherm, and load tests on an adult-approved written plan. Pattern: Chemistry 25 for chemicals and SDS, Robotics 35 for tools and shop rules. Amended to add that sanding waits for full cure, which can take far longer than the part takes to feel hard.
