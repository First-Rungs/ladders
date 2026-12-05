# Review: CAD and Drafting 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #374, branch `parallel-08/cad-and-drafting`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (119 pass, 0 fail), `node tools/check.mjs` (300 ladders, all pass) and `node site/build.mjs` (300 ladders, 2324 rung pages) pass before and after fixes.
2. **Format.** Rungs 0, 5, 10, 15, 20, 25, 30 and 40 to 100, each with a file. 4 to 5 can-dos per rung; head, hands and heart on every rung; every can-do starts with "Can" and has a matching mentor-check line. IDs follow `cad-and-drafting-<2-digit rung>-<facet>-<n>`. No ages, points, percentages, "kid/kids", hype, exclamation marks or Patrol Family words.
3. **Sources (5 opened).** ASME GDTP page (Technologist and Senior levels, Y14.5, Technologist has no experience requirement, Senior needs documented GD&T experience): confirmed. O*NET certinfo 6164-A (ADDA Certified Drafter, exam-based, lists education and work-experience expectations): confirmed. WisTech Open Blueprint Reading (open CC BY textbook; lines, views, sections, dimensions, title blocks, revisions, parts lists): confirmed; it does not name scales, so the source note was adjusted. SOLIDWORKS academic certification (CSWA and CSWP academic versions): confirmed. Autodesk design and manufacturing certification (Certified User and Certified Professional for Fusion and Inventor): confirmed. Unverified (not opened): solidworks.com/cswp, O*NET 17-3013.00 and 17-3011.00 summaries, freecad.org, learn.onshape.com, apprenticeship.gov. Scouting, SkillsUSA, Onshape education, TeachEngineering, Khan Academy and Tinkercad are already used on live ladders.
4. **Originality.** Can-dos and summaries are First Rungs' own wording. The Drafting merit badge is cited as a source and credential, never used as ours.
5. **Automation.** Rung 50 heart-1 judges AI or auto-generated drawings; rung 80 writes automation; rung 90 introduces tools with evidence; rung 100 decides what automation may do alone. Sound.

## Points checked hardest
- **Rungs 0 to 30 are small steps.** Draw what you see, scale, three views and isometric, instruments and line types, first CAD, full dimensioning and sections, then parametric parts and assemblies with revisions. Rung 30 is the largest step but matches the 3D Modeling top rung (assemblies and drawings) plus parts lists and revisions.
- **Calibration with neighbours.** Industrial Design 25 (a dimensioned drawing someone could build from) matches CAD 25; Industrial Design 30 and Mechanical Engineering 40 (multi-part CAD assembly and drawing, reading a tolerance) sit near CAD 30 and 50. Boundaries in `scope` are clear: design belongs to engineering, architecture and design ladders; making to Digital Fabrication.
- **Rung 100.** Master-craftsperson level: senior GD&T mastery, setting organization or national drawing standards with evidence of fewer errors, governing automation, shop-floor feedback. Fair for a field with no master's path.
- **Credentials.** Drafting merit badge at 20 and SkillsUSA drafting contests at 50 are plausible. User-level CAD certificate at 40 and professional at 70 are plausible; both are now labelled as examples. ADDA Certified Drafter at 60 is plausible as readiness, but the O*NET record lists education and experience expectations, so the can-do now accepts released work at that standard. GDTP Technologist (no experience requirement, reading and applying Y14.5) fits rung 70 head-1 better than 80; moved. GDTP Senior now has its own crosswalk row at 100.
- **Skill ladder targets.** Technical Sketching has a clear target at rung 10 (three lined-up views and an isometric sketch), or 15 if it adds line types and lettering. Floor Plan Drawing had no clear target between 5 (room to scale) and 40 (architectural symbols); rung 15 now has a floor-plan can-do, giving it a clear target at 15.

## Findings, ranked
1. **Icon mismatch (fixed).** `icon: industrial-design` and the changelog said the ladder shares Industrial Design's icon, but `icons/cad-and-drafting.svg` exists and brand/ICON-MAP.csv maps it. Removed the `icon` line so the ladder uses its own.
2. **Vendor credentials not labelled as examples (fixed)** at 40 and 70, in the crosswalk, front matter and body.
3. **GDTP Technologist placed at 80 (fixed: moved to 70);** Senior split into its own row at 100.
4. **Floor Plan Drawing had no clear target (fixed):** added `cad-and-drafting-15-hands-3`.
5. **Rung 20 heart was a head can-do (fixed).** Careers moved to head-2; new heart-1 checks a printed drawing against the object and corrects it.
6. **Rung 20 online accounts (fixed).** Safety text now follows the approved online pattern: sign-up rules, parent or teacher sets privacy and sharing, no personal details in public documents.
7. **ADDA Certified Drafter eligibility (fixed by wording)** at rung 60 hands-2 and the crosswalk note.
8. **Minor (fixed).** "grown-up helping" at rung 0 now reads "parent or mentor helping"; source notes refined.

## Fixes made
- `ladders/cad-and-drafting/ladder.yaml`: icon line removed; crosswalk rows relabelled and split; source notes.
- `ladders/cad-and-drafting/rungs/000.md`, `015.md`, `020.md`, `040.md`, `060.md`, `070.md`, `080.md`: as above, with mentor-check lists kept in sync.
- `ladders/cad-and-drafting/CHANGELOG.md`, `docs/dossiers/cad-and-drafting.md`: icon and credential notes.

## Safety Gate for Jordan
None. Physical risk is low (compass points and paper knives at 15, site visits under site rules at 60). Online CAD accounts follow the approved Esports and Game Development pattern.

## Ready to merge
Yes, as a Draft. Follow-ups for shared files: 3D Modeling's top rung meets CAD and Drafting 20 (and most of 30), so `ladders/3d-modeling/ladder.yaml` may add `counts_toward: cad-and-drafting 20`; parent ladders (mechanical-engineering, industrial-design, and architecture and civil-engineering when they land) may add back-links.
