# Review: Floor Plan Drawing 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #395, branch `parallel-08/floor-plan-drawing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (119 pass, 0 fail), `node tools/check.mjs` (319 ladders, all pass), `node site/build.mjs` (319 ladders, 2451 rung pages) pass after fixes.
2. **Format.** Four named rungs, 18 can-dos (4, 4, 5, 4). Head, hands and heart on every rung. IDs use the rung order (`floor-plan-drawing-3-hands-1`) and are numbered in file order per facet. Every can-do starts with "Can" and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid/kids", hype, exclamation marks or Patrol Family words. Only the changelog carries a date.
3. **Rung logic.** Room Maps (bird's-eye map, paced) → Measured Plans (to scale, symbols, furniture, circulation) → Drafted Plans (instruments, line types, lettering, title block, markups) → Whole-Home Plans in CAD (layers, printed to scale, reading professional plans). Each is a real step up.
4. **Sources and links.** Spot-checked with WebFetch: Abrams page for *Iggy Peck, Architect* (confirmed), Discover Design (confirmed: design challenges, portfolio and mentor feedback for students), WisTech Open Blueprint Reading (confirmed for line types, symbols and dimensions; its examples are engineering prints, not floor plans), Khan Academy Geometry (page exists; body not rendered, content unverified). SketchUp for Schools returned a client error to the fetcher: unverified, not clearly broken, kept. Scouting America Architecture and Drafting badges, FreeCAD, Onshape Learning Center and TeachEngineering are reused from live ladders and were not reopened (unverified here).
5. **Originality.** Merit badges are cited as sources and ways to learn only. Measured Plans and Drafted Plans reuse First Rungs' own wording from Architecture 15 and CAD and Drafting 15; nothing is copied from an outside source.
6. **Automation check.** Covered: room-scanning apps can make plans, so the ladder asks the learner to measure, check twice and read professional plans, which is what judging such output takes.

## Points checked hardest
- **Architecture 15 (met at Measured Plans): met in full.** Rung 2's four can-dos match Architecture 15's four can-dos one for one.
- **CAD and Drafting 15 (met at Drafted Plans): met after a fix.** CAD 15's instrument-drawing can-do asks for "a simple part". Its point is instrument control and correct line types, and a floor plan exercises the same tools (straightedge, triangles, compass for door swings). The risk was that a floor plan can be drawn with visible and dimension lines alone, so hidden and centre lines, which the field rung's example (a bracket with a hole) forces, could go unshown. Fix: rung 3 hands-1 now requires a hidden line for something overhead and a centre line, and its mentor check looks for both. With that, the floor-plan version meets the field rung; the other four can-dos match CAD 15 directly. `counts_toward` stays at 15 for both ladders.
- **Safety.** Rung 3: compass points, noted in the body, as on CAD and Drafting 15 (no gate needed). Rung 4: online CAD accounts follow the approved Esports and Game Development pattern; the `safety` list was empty, so the account can-do is now flagged. Home-privacy can-do (no address or sleeping-room uses on shared plans) is right.

## Findings, ranked
1. **CAD and Drafting 15 instrument can-do only partly carried to a floor plan (fixed).** See above.
2. **Rung 4 account safety not in `safety` (fixed).** Added an entry on `floor-plan-drawing-4-hands-1` and aligned the Safety section with the approved online pattern (sign-up rules, parent or school sets privacy and sharing controls, parent-managed or school-managed account until the learner meets the service's rules).
3. **Blueprint Reading source note overstated (fixed).** It covers line types, symbols, dimensions and reading prints, not floor plans as such; the note now says so and names the calibration rungs as the floor-plan basis.
4. **No credentials listed (minor, not changed).** Architecture 15 lists the Architecture merit badge "about this rung"; Measured Plans could carry the same proposal in a later minor version.
5. **Rung 3 hands-1 and hands-3 both produce a floor plan (minor, not changed).** This mirrors CAD 15; one drawing can serve as evidence for both.

## Fixes made
- `ladders/floor-plan-drawing/rungs/drafted-plans.md`: hands-1 text and mentor check require a hidden line and a centre line; mentor-check list and "What it looks like" updated to match.
- `ladders/floor-plan-drawing/rungs/whole-home-plans.md`: safety entry for hands-1; Safety section follows the approved online pattern.
- `ladders/floor-plan-drawing/ladder.yaml`: Blueprint Reading `used_for` note corrected.

## Safety Gate for Jordan
None. Online accounts follow the approved Esports and Game Development pattern; compass points need no gate.

## Ready to merge
Yes, as a Draft.
