# Review: Woodworking Basics 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/woodworking-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111 pass, 0 fail), `npm run check` (all ladders pass), `node site/build.mjs` (77 ladders, 748 rung pages), before and after fixes. `api/_ladders.js` unchanged. Only allowed files touched: `ladders/woodworking-basics/`, `docs/dossiers/woodworking-basics.md`, and this review. No icon drawn; `icon: cabinetmaking-and-furniture` is shared and the file exists.
2. **Format.** Five named rungs, 30 can-dos, six per rung (within 3 to 6), head, hands and heart on every rung. IDs follow `woodworking-basics-<order>-<facet>-<n>`. Every can-do starts with "Can" and has a mentor check; mentor checks and safety entries are mirrored in the page bodies. Prerequisites and `next` chain 1 to 5; the top rung's `next` points to Carpentry 35 and Cabinetmaking and Furniture 35, both live. Version 1.0.0, status draft.
3. **Sources.** Opened with the fetch tool: Scouting America Woodwork merit badge (safety and first aid, how lumber is grown, milled, seasoned, graded and sized, care and sharpening of two tools, a useful project from working drawings, an original design with time and cost records, a choice of two including joints and a hinged box or cabinet, and a careers talk with a cabinetmaker or finish carpenter: confirmed); Colorado State University Extension 4-H Woodworking (Level 1 Measuring Up, Level 2 Making the Cut, Level 3 Nailing It Together with a circular and radial arm saw and hinges, Level 4 Finishing Up with router, jointer and planer: confirmed, so the "Level 1" and "Level 2" credential names hold); DOL "What jobs are off-limits" (minors may not operate power-driven woodworking machines, sanders named; drills not named); Open Library OL2192571W (Woodshop for Kids, Jack McKee) and OL8636690M (Understanding Wood, R. Bruce Hoadley): both correct. Unverified in this review: DOL Fact Sheet #55, O*NET 51-7011.00, Wood Carving merit badge page, and the ways_to_learn links to YouTube (Rex Krueger, Paul Sellers, This Old House), American Red Cross First Aid, The Home Depot Kids Workshops, SketchUp Free and Fine Woodworking. All are reused unchanged from the live parent ladders, where they passed review.
4. **Originality.** Can-dos and pages are First Rungs' own wording and follow the parents' own can-dos closely, as intended. Merit badge ideas (lumber, sharpening, drawings, time and cost, careers talk) are restated, not copied. The merit badge titles appear only as credentials and ways to learn, with Scouting America named.
5. **Calibration.** See below. Skill ladders that count toward a field rung 30 already exist (Sewing Basics, Gardening, Coding Basics, Swimming, Map and Compass and others), so 30 is within the brief's 10 to 30 range.
6. **Safety.** Gates follow the Carpentry 15 pattern exactly; blade saws optional with a qualified adult beside the learner every time; the table saw, router, jointer and planer never used. Youth-labor note fixed (findings 1 and 2).
7. **Voice.** "The learner" and "younger learner" throughout; no ages, percentages, points, data about children, Patrol Family words or dated plans. "Kids" appears only in two proper names (The Home Depot Kids Workshops, the book Woodshop for Kids), as on the parent ladders.
8. **Automation check.** Sound: the top rung adds a head can-do on judging CNC-cut and factory parts (design, grain, fit, finish); the rest is hand skill and safe tool use a learner needs before directing machines.

## Points checked hardest
- **counts_toward Carpentry 30 and Cabinetmaking and Furniture 30: honest, keep at 30.** Every can-do on both parents was checked one by one.
  - Rung 10 of both (tape to a quarter inch or a sixteenth, square lines, clamped hand sawing on the waste side, nails and screws in pilot holes, glue and clamps with squeeze-out wiped, a simple box, persistence): all on Measure, Mark and Saw, at the stricter Cabinetmaking tolerance.
  - Rung 15 of both: the six can-dos map one to one onto First Power Tools: Drill and Sander, including grits on the sander and first aid.
  - Rung 20 of both (three-view drawing, cut and materials lists, wood types and grain direction, miters in a miter box, assembly checked square, shaping with knife, spokeshave or rasp, label-following finish, clean bench): all on Plan and Build from a Drawing. Cabinetmaking 20 lists dowels as one option among screws and nails; the skill's options are enough.
  - Rung 30 of both (lumber milled, dried and graded, cup, twist and check; movement across the grain; designing for movement; sharpening chisel and plane iron, paring, planing straight and square; two hand-cut joints that close without gaps; a hinged piece with drawings, time and cost; teaching a younger learner to measure, clamp and saw): all on Sharp Tools and Hand-Cut Joints and A Piece of Your Own Design.
  - Rung 0 of both is implied by the skill's first two rungs. One small gap (Cabinetmaking 0 names a hand plane and chisel) was closed by adding them to the tool names on the first rung.
  - Nothing at rung 35 (blade power tools, drill press, lathe) is claimed. The parents already list the Woodwork merit badge at 30, which is this skill's finishing level. Lowering to 20 would understate a skill whose top rung is the parents' rung 30, can-do for can-do; the drafter's alternative (drop rungs 4 and 5 and count toward 20) would lose sharpening and joints, which most learners finishing a woodworking skill expect. Keep 30.
- **Gate at rung 2: matches Carpentry 15 and Cabinetmaking and Furniture 15.** Drill/driver: a qualified adult beside the learner until a mentor has watched them clamp the work, tie back loose things and change bits with the power off (battery out or plug pulled), several times. Sander: eye, ear and dust protection every time; an adult in the room until sign-off. Same supervision, same sign-off, same tools; a learner who passed either rung 15 has met it. The only addition (finding 1) is an informational youth-labor sentence that does not change the gate.
- **Blade saws and shop machines.** Rung 3 and rung 5 say a scroll saw, jigsaw or band saw is optional and used only with a qualified adult beside the learner every time, with sign-off left to rung 35 of the field ladders. The table saw, router, jointer and planer are never used by the learner at any rung; if an adult mills stock on them, the learner stays clear and does not feed or catch parts. No rung teaches a power-saw procedure. Sound.
- **Other hazards.** Hand saws and glasses (rung 1), knives and spokeshaves and finishes and oily rags (rung 3), chisels and plane irons (rung 4) carry the parents' entries. Teaching at rung 5 is hand tools only, with an adult in the room. Sound.

## Findings, ranked
1. **No youth-labor note where power tools start (fixed).** DOL names sanders among the power-driven woodworking machines minors may not operate in paid work, and the sander enters at rung 2, but the only note sat on the top rung. Added one sentence to the rung 2 sander entry (both in the front matter and the Safety section); the gate itself is unchanged. The parents' rung 15 has no such note; see Follow-up.
2. **Exemption wording loose (fixed).** The top rung said "with narrow exemptions". Reworded to "with exemptions only for registered apprentices and student-learners", as the Carpentry review settled.
3. **Rung 0 tool names (fixed).** Hand plane and chisel added to the first rung's tool list so Cabinetmaking and Furniture 0 is fully met.
4. **Unverified links (minor).** Listed under Checks 3; all are reused from reviewed parent rungs and the nightly link check will cover them.

## Fixes made
- `ladders/woodworking-basics/rungs/drill-and-sand.md`: youth-labor sentence on the sander safety entry.
- `ladders/woodworking-basics/rungs/design-your-own.md`: exemption wording (front matter and Safety section).
- `ladders/woodworking-basics/rungs/measure-mark-and-saw.md`: hand plane and chisel in the tool list.
- `ladders/woodworking-basics/CHANGELOG.md`: review outcome.
- `docs/dossiers/woodworking-basics.md`: youth-labor note placement and exemption wording; two Open Library IDs confirmed.

## Follow-up (for the coordinator, not this PR)
- Carpentry 15 and Cabinetmaking and Furniture 15 could take the same one-line youth-labor note on their sander entries, so the three gates read the same.

## Ready to merge
Yes, as a Draft. The rung 2 gate is the Carpentry 15 gate and is decided by that ruling; recommended option (a), approve as written. No new Safety Gate entry is needed beyond a pointer to the Carpentry 15 and Cabinetmaking and Furniture 15 entries.
