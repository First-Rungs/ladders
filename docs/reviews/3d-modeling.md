# Review: 3D Modeling (CAD) 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #238, branch `parallel-08/3d-modeling`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (166 ladders, all checks passed), `node site/build.mjs` (166 ladders, 1353 rung pages) all pass before and after the fixes.
2. **Format.** 4 named rungs, 17 can-dos (4, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order (`3d-modeling-3-hands-2`), numbered in file order per facet. Every can-do starts with "Can", is observable and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid"/"kids", hype or Patrol Family words. Summaries say "the learner". No dates outside the changelog version line.
3. **Rung logic.** First Shapes (blocks at real sizes) → Measure and Model (calipers, three views, model matches the object) → Parametric Parts (constrained sketches, features, a key size that drives the part) → Assemblies and Drawings (fits and clearance, assembly, dimensioned drawing, a made and improved part, licences). Each step is a real step up.
4. **Sources and links.** Opened: Scouting America Drafting merit badge (CAD drawing for manufacturing, scale and dimensions, orthographic or isometric views, revising a redlined drawing: confirmed); Illinois Extension 4-H 3-D Printing and Design sheet (design process, Tinkercad, fixing a household problem: confirmed); Onshape Learning Center (page exists and offers online training courses; its course list loads by script, so the topic order is unverified); Tinkercad Learn (page exists, "Learn how to use Tinkercad"; lesson list loads by script). Not opened (already used on live ladders): Tinkercad, Onshape education plan, The Design of Everyday Things, Creative Commons licences.
5. **Originality.** Can-dos and summaries are First Rungs' own words. The Drafting merit badge is cited as a source and a program, never used as if it were ours. Rung 4 head-1 deliberately reuses the wording of Digital Fabrication 20 head-1 (our own text, for calibration).
6. **Automation check.** CAD tools now suggest shapes and generate drawings and views. The can-dos centre on measuring the real world, planning a model so it can change, judging fit and checking that a drawing can be made from, which is directing and judging that work.

## Points checked hardest
- **counts_toward Digital Fabrication 20: met.** Rung 4 covers all four can-dos (clearance, measure with calipers and design a part that fits, test and improve, honest version record). Making stays with a trained adult, as on that rung.
- **counts_toward Industrial and Product Design 25: met after one fix.** Views (rung 2 head-1), dimensioned drawing someone else can make from (rung 4 hands-2) and critique (rung 1 heart-1, rung 4 heart-1) were covered. That rung's hands-1 asks for a perspective drawing with shading so others understand the form; the draft asked only for "a shaded view". Rung 4 hands-2 now asks the learner to set up a shaded perspective view that shows the form to someone who has not seen it. A CAD view is a fair equivalent here: the Industrial and Product Design rung itself lists Onshape as a way to learn. Kept at 25.
- **Safety: no Safety Gate needed.** The learner uses calipers and screen tools; printers, cutters and CNC machines are run by a trained adult. Rung 4 hands-3 depends on that adult, so it is now flagged in `safety` with the reason. Online accounts are set up with a parent or caregiver (rungs 1 and 3).

## Findings, ranked
1. **Rung 4 hands-3 needs a trained adult but was not in `safety` (fixed).**
2. **Industrial and Product Design 25 hands-1 not fully met (fixed by wording).** See above.
3. **Rung 3 mentor check asked "a stranger" to open the learner's model (fixed).** Now "another learner"; a standard for young people should not suggest strangers.
4. **Rung 2 "a printed outline" read as a 3D print at a rung with no making (fixed).** Now a paper printout.
5. **Rung 4 hands-3 is bundled (minor, not changed).** Measure, model, have made, test and improve form one observable cycle; an expert may split it in a minor version.
6. **Onshape topic order unverified (minor).** The page exists; the course list needs a browser with scripts.

## Fixes made
- `ladders/3d-modeling/rungs/assemblies-and-drawings.md`: hands-2 asks for a shaded perspective view; safety entry for hands-3; Safety section adds handling parts once cool and downloading shared models from an approved library.
- `ladders/3d-modeling/rungs/parametric-parts.md`: heart-1 mentor check (front matter and body) says "another learner".
- `ladders/3d-modeling/rungs/measure-and-model.md`: "What it looks like" says a paper printout.

## Safety Gate for Jordan
None.

## Ready to merge
Yes, as a Draft. Follow-ups for shared files: optional back-links to 3d-modeling on Digital Fabrication and Industrial and Product Design (neither ladder.yaml names it in related_ladders; Digital Fabrication names it in scope), an ICON-MAP row for `3d-modeling` (shares `industrial-design`), and the catalog parent `cad-and-drafting` has no ladder yet.
