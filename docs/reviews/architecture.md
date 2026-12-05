# Review: Architecture 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #386, branch `parallel-08/architecture`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (119 pass, 0 fail), `node tools/check.mjs` (308 ladders, all checks passed), `node site/build.mjs` (308 ladders, 2396 rung pages) pass after fixes.
2. **Format.** Rungs 0, 5, 10, 15, 20, 25, 30 and 40 to 100, each with a file. 4 or 5 can-dos per rung, head, hands and heart on every rung, IDs follow `architecture-<rung>-<facet>-<n>`. Every can-do starts with "Can" and has a mentor check; the mentor-check lists match. No ages, points, percentages, "kid", hype or Patrol Family words.
3. **Sources opened.** AIA Getting licensed: confirms education (most states require a NAAB-accredited B.Arch or M.Arch), experience under a supervising architect through NCARB's AXP, the six-division ARE, and licenses granted by each of 54 jurisdictions. Cornell NAAB page: two accredited programs; most registration boards require an accredited degree. ACE Mentor Program: free after-school program for high school students with design and construction mentors, team design projects. Architecture merit badge: touring and sketching buildings, sustainability, meeting an architect or visiting a site with one, a room drawn to scale at a quarter inch to the foot, careers. Discover Design: online design-challenge platform for students, teachers and mentors with portfolios and feedback; the home page does not name its operator, so "(Chicago Architecture Center)" is unconfirmed there.
4. **Unverified (not opened):** SketchUp for schools, Penguin Random House (The Architecture of Happiness), Abrams (Iggy Peck, Architect), MIT OCW architecture search, O*NET 17-1011.00. WisTech Open Blueprint Reading is already used on 12 live ladders.
5. **Originality.** Can-dos, summaries and examples are First Rungs' own wording. The merit badge is cited as a source and credential only. The quarter-inch scale at rung 15 is a drafting convention, not borrowed text.
6. **Automation check.** Rung 40 judges AI-made designs against a brief; rung 100 decides how AI and computational tools are used. Drawing production (BIM at 50, construction documents at 60) is framed as coordination and checking. Sound.

## Points checked hardest
- **Licensure at 80: right.** Degree near 60, practice and AXP at 60 to 70, ARE and license at 80, inside the 70 to 80 band for licensed fields. The AXP, ARE and NAAB facts match AIA and Cornell. Rung 80 hands-1 restated the credential as a can-do; reworded to name AXP and every ARE division.
- **Calibration against CAD and Drafting.** CAD 15 draws a room to scale with standard symbols; Architecture 15 does the same plus furniture and circulation. CAD 20 is first CAD; Architecture 30 asks for scaled plans, sections and elevations in CAD or by hand. CAD 50 judges AI drawings; Architecture 40 judges AI designs. Consistent.
- **Calibration against Industrial Design (draft, PR branch).** ID 20 builds a prototype with a craft knife (gated); ID 50 is ready for design school with a portfolio; ID 100 leads original work and judges AI. Architecture 20 (small design and card model), 40 (portfolio) and 100 line up.
- **Rungs 0 to 30 are small steps.** Notice rooms, map a room, study buildings, measured plan, small design, design process, mentored team project. Each adds one idea.
- **Rung 100 is high but defensible.** "Original buildings or research recognized by peers" reaches past what most architects show at 24; for a licensed field the packet sets 100 at master-level practice, and the licensed path itself runs past 24. Left as is; an expert reviewer may soften hands-1 toward juried or published work.
- **Skill ladders counting toward 15 to 30.** Floor Plan Drawing has a clear target at 15 (measured plan to scale with symbols). Room Design has one at 15 (furniture to scale, circulation) and partly 20 (design for a real user). Architectural Models has no model-only can-do until 25 hands-2 (sketch and model studies); 20 hands-1 bundles model with plan and elevation. Its target is best set at 20 only if its top rung includes a design brief; otherwise 15 or a "counts toward" note. Check when those drafts land.
- **Merit badge mapping moved from 20 to 15.** The badge asks for a measured room drawing and careers but no design of the learner's own, so it does not meet rung 20.

## Findings, ranked
1. **Craft knife at rung 20 not flagged (fixed).** Card or foam-board models need a craft knife and hot glue; added a safety entry and Safety section following Model Building and Industrial Design 20.
2. **Shop machines at rung 40 not flagged (fixed).** Physical models use laser cutters, foam cutters, saws and 3D printers; added an entry following the Robotics 35 tools pattern.
3. **Site work not flagged at 25 and 70 (fixed).** Site analysis at 25 and site questions at 70 now have safety entries; rung 70's body said only "As the rung before".
4. **Construction site tours for minors (Safety Gate below).** The merit badge offers a site visit with an architect and mentor programs run tours; rung 30 now states the conditions.
5. **Merit badge mapped too high (fixed).** Moved to 15; source note corrected (the badge has no "design for a simple project").
6. **Back-link (fixed).** Sandbox World Building lists Architecture in `feeds`; Architecture now lists it in `builds_on`.
7. **Discover Design operator unconfirmed (open, minor).** Keep the label unless a maintainer finds otherwise.

## Fixes made
- `ladders/architecture/ladder.yaml`: merit badge crosswalk to rung 15 with a corrected note; source note; `builds_on` adds sandbox-world-building.
- `ladders/architecture/rungs/015.md`, `020.md`: merit badge credential moved from 20 to 15.
- `ladders/architecture/rungs/020.md`, `025.md`, `040.md`, `070.md`: safety entries and Safety sections.
- `ladders/architecture/rungs/030.md`: Safety section for model making and organized construction tours.
- `ladders/architecture/rungs/080.md`: hands-1 reworded.
- `docs/dossiers/architecture.md`: badge rung, safety summary, sources opened.

## Safety Gate for Jordan
Architecture 30 (construction site tours for high school learners). Mentor programs and the Architecture merit badge offer visits to buildings under construction. Should a learner under 18 join one?
- A. Yes, only when a program or a parent arranges it with the contractor's permission and escort, with the required protective equipment (hard hat, safety glasses, high-visibility vest, closed-toe boots) and no work on site. (Recommended; this is what the rung now says.)
- B. No tours of active sites before 18; finished buildings only.
- C. Tours only after the learner holds OSHA 10 (as on the OSHA 10 ladder).
No existing approved pattern covers construction sites; the nearest is Technical Theater (supervised work areas with protective equipment).

## Ready to merge
Yes, as a Draft, once the Safety Gate is added to the batch file. Follow-ups: set the Architectural Models, Floor Plan Drawing and Room Design `counts_toward` rungs against 15 to 25 when they land.
