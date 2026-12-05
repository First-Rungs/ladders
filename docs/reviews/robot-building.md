# Review: Robot Building 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #234, branch `parallel-07/robot-building`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build.** `npm test` (117 pass), `npm run check` (156 ladders, all pass) and `node site/build.mjs` pass before and after fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/robot-building/`, `docs/dossiers/robot-building.md` and this review. There is no new icon; the ladder shares `icon: robotics`.
2. **Sources.** The proxy refuses curl (403), so the web fetch tool was used on four key pages. Scouting America Robotics merit badge: safety, a robot with sensors, programming and at least two degrees of freedom, a notebook, a program or flowchart, competitions and three careers (confirmed). Junk Drawer Robotics (UC ANR 4-H): Level 1 Give Robots a Hand, Level 2 Robots on the Move (gears, motors, simple electricity), Level 3 Mechatronics (circuits, sensors, feedback), which matches the crosswalk (confirmed). FIRST LEGO League: autonomous robot game matches (confirmed). The page does not mention an engineering notebook, so the source's `used_for` was corrected. WPI Battery Safety: fireproof bag, manufacturer's charger, non-flammable surface, never charging unattended (confirmed). The other links are reused from live ladders (Robotics, Electronics) and were not reopened here, so they count as unverified.
3. **Originality.** The wording is our own. Merit badge text is cited, not copied, and no badge title is used as a rung name. One can-do (4-head-1) nearly repeated Robotics 30's degree-of-freedom can-do and was reworded. The rest differ in wording and add robot-specific tasks.
4. **Template.** Five named rungs with 4, 5, 6, 5 and 6 can-dos. Every rung has head, hands and heart. IDs follow the rung order. Every can-do starts with "Can" and has a mentor check. The required headings are present. Version 1.0.0.
5. **Calibration.** Rungs 1 and 2 sit beside Robotics 10 and 20. Rung 3 carries every Electronics 25 can-do in robot form. Rungs 4 and 5 together meet each Robotics 30 can-do (degree of freedom and sensor choice, careers, an original sensing robot with two or more joints and a notebook, power-path tracing, hazards and eye protection). Robotics 35 is rightly not claimed. The 0 to 30 stepping is even: kit, sensors, then parts.
6. **Safety.** Gates follow the Robotics 35 and Electronics 20/25 patterns: soldering, lithium charging and first power-up (3), disabling before reaching in (4), event charging and repairs (5). No law is stated that needs correcting. Mains electricity is out of scope.
7. **Voice.** None of these appear: kid or kids, hype words, Patrol Family words, dates in plans, ages or percentages in rung text.

## Findings, ranked
1. **Electronics 25 was claimed with Electronics 20 only partly met (fixed).** The Electronics rungs are cumulative: 25 lists 20 as a prerequisite, and 20 includes desoldering a part with braid or a pump. The draft's soldering stops at joints on headers and wires. As in RC Aircraft Building, the top rung now lists the Soldering skill's Rework and Repair rung (which counts at Electronics 20) as a prerequisite. With it, Electronics 20 and 25 are both fully met. Rung 3 stays reachable without the full Soldering ladder, which keeps the 0 to 30 path light.
2. **Close echo of Robotics 30 (fixed).** 4-head-1 repeated Robotics 30's head can-do almost word for word. It now asks the learner to count an arm's degrees of freedom from its independent joints and to pick mechanisms and sensors for a set challenge.
3. **FIRST LEGO League source overstated (fixed).** The FLL page shows the robot game, not an engineering notebook. `used_for` now credits the notebook to FIRST Tech Challenge and the merit badge.
4. **`builds_on` and `feeds` name `coding-basics` and `3d-fabrication`**, which may not be live yet (not blocking).

## Fixes made
- `rungs/competition-ready-robot.md`: added the `soldering` `rework-and-repair` prerequisite. The repairs Safety Gate (front matter and Safety section) now adds that soldering repairs follow that rung, with the battery unplugged.
- `rungs/autonomous-challenge.md`: 4-head-1 reworded.
- `ladder.yaml`: the scope names the Rework and Repair prerequisite. The FIRST source's `used_for` is corrected.
- `docs/dossiers/robot-building.md`: the counts_toward note on Electronics 20 and 25 is updated to match.

## Safety Gate
I agree with the drafter's recommendation (a). Gate rungs 3, 4 and 5 as drafted: an adult is present for soldering until sign-off, lithium charging is watched several times, a mentor checks first wiring before power-up, robots are disabled before anyone reaches in, a mentor runs event charging, and repairs are done with the robot off and eye protection on. The added "battery unplugged" for soldering repairs closes the one gap.
