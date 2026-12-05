# Review: Technical Sketching 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #384, branch `parallel-08/technical-sketching`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (119 pass, 0 fail), `node tools/check.mjs` (306 ladders, all pass) and `node site/build.mjs` (306 ladders) pass before and after the fixes.
2. **Format.** 4 named rungs, 17 can-dos (4, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order (`technical-sketching-2-hands-1`), numbered in file order per facet. Every can-do starts with "Can" and is observable; each mentor-check line in the body matches its can-do. No ages, points, percentages, "kid", hype or Patrol Family words. Only the changelog version line carries a date.
3. **Rung logic.** Steady Lines (line control, proportion by eye) → Sketching in 3D (perspective, isometric, shading) → Views and Proportions (three lined-up views plus an isometric) → Concept Sketches (brief, user needs, several concepts, annotated or exploded sketch). Each step is a real step up.
4. **Icon.** `icon: cad-and-drafting` resolves to `icons/cad-and-drafting.svg`, present in the working tree and on origin/main; the site build picks it up (no fallback to the generic ladder icon).
5. **Sources and links (spot-checked with WebFetch).** Issuu page for Sketching, The Basics (Eissen and Steur, BIS Publishers): opened, the book and authors are confirmed, but the preview shows no contents, so its use for the order of topics is unverified. Pixar in a Box (Khan Academy): opened, but the page text did not load and the course is about animation production, not perspective sketching; replaced. Drawabox Lesson 1 and its "Lines: Using Your Arm" section: opened; the section teaches drawing from the shoulder rather than the wrist, matching Steady Lines hands-1. Blueprint Reading, Inventing merit badge, Design Squad, IDSA, Tinkercad and TeachEngineering are reused from live ladders and were not reopened (unverified here).
6. **Originality.** Rung text is First Rungs' own. Views and Proportions repeats CAD and Drafting rung 10 word for word, and Concept Sketches repeats four can-dos of Industrial Design rung 15; that is First Rungs text reused on purpose so the skill visibly meets those rungs, not copied from a source. The Inventing merit badge is cited as a source, never used as ours.
7. **Automation check.** AI image tools render polished concepts; the ladder treats sketching as thinking and explaining, and the top rung ties sketches to a user's needs and asks that someone else can follow them. Nothing to change.

## Points checked hardest
- **counts_toward CAD and Drafting 10: met at Views and Proportions.** All four can-dos of CAD and Drafting rung 10 (origin/main) appear on rung 3. Kept.
- **counts_toward Industrial Design 15: met at the top rung.** All four can-dos of Industrial Design rung 15 appear on Concept Sketches, which adds an annotated or exploded sketch. Kept.
- **Safety at the top rung.** Industrial Design 15 flags its interview can-do (people outside the family). The same can-do here (`technical-sketching-4-hands-1`) had no safety entry and the body said "none". Fixed to match.
- **Ways to learn.** Khan Academy Geometry did not teach line control at Steady Lines, and Pixar in a Box does not teach perspective boxes. Both replaced with Drawabox (free), which does. Each rung still has three distinct kinds.

## Findings, ranked
1. **Missing safety entry for interviewing a user (fixed).** Added to the front matter and the Safety section, worded as on Industrial Design 15 and Inventing.
2. **Weak ways-to-learn links (fixed).** Pixar in a Box (Sketching in 3D) and Khan Academy Geometry (Steady Lines) replaced by Drawabox Lesson 1 and its arm-use section.
3. **Main book source's contents unverified (open, minor).** The Issuu preview confirms the book exists, not its chapter order. An expert reviewer should confirm it or cite the publisher's contents page.
4. **Isometric repeats (minor, not changed).** Rung 2 already sketches isometric boxes and rung 3 hands-2 asks for an isometric sketch again; it is kept so rung 3 matches CAD and Drafting 10 exactly.
5. **Related ladders not yet live (note).** `floor-plan-drawing` has no folder yet; the feeds entry is harmless and becomes a link when it lands.

## Fixes made
- `ladders/technical-sketching/rungs/concept-sketches.md`: safety entry for `technical-sketching-4-hands-1` and a matching Safety section.
- `ladders/technical-sketching/rungs/steady-lines.md`: Khan Academy Geometry replaced by Drawabox "Lines: Using Your Arm" (course).
- `ladders/technical-sketching/rungs/sketching-in-3d.md`: Pixar in a Box replaced by Drawabox Lesson 1 (course).
- `docs/dossiers/technical-sketching.md`: safety note and source list updated.

## Safety Gate for Jordan
None. The only risk is meeting people outside the family to study a user, handled by the existing Industrial Design 15 rule (parent's permission, known adult present, no private online messages with strangers).

## Ready to merge
Yes, as a Draft. Follow-ups for shared files are in the review hand-off: back-links on the parent ladders.
