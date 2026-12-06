# Review: Robotics 1.0.0 (new field ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #47, branch `ladder/robotics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** origin/main merged in first (it brought `npm run calibration`); the only conflict was ops/LOG.md, and both sides are kept. `npm ci`, `npm test` (42/42), `node tools/check.mjs` (all pass) and `node site/build.mjs` pass before and after the fixes. No conflict markers are left.
2. **Format.** Twelve rungs (0 to 100 by tens plus 35). There were 60 can-dos and there are now 59 (3/4/4/5/5/5/5/6/5/6/6/5). Every rung has head, hands and heart, and every can-do starts with "Can" and has a mentor check. IDs follow the pattern. This is a new ladder, so 1.0.0 is correct, and renumbering inside rung 100 breaks no published ID. There are no ages, percentages or points, and "children" never appears. Credits read "First Rungs, founding maintainer (drafted with AI)". There is no kid data.
3. **borrowed brand words.** No rung text used any. The ladder.yaml source notes and the dossier said "missions" (FIRST LEGO League's own word) and a VEX term. Both are now reworded (see fixes).
4. **Sources spot-checked.**
   - FIRST Robotics Competition (firstinspires.org): grades 9 to 12, a kit of parts, industrial-sized robots, three-team alliances, guided by adult mentors. This matches the dossier and rung 50.
   - FIRST LEGO League (firstinspires.org): grades K to 8. The 2026-27 season is the last of the current program, with a Founders Edition on SPIKE (Challenge robots finish set tasks on their own in two-and-a-half-minute matches) and a Future Edition on LEGO's new Computer Science and AI kits. This matches the dossier, and the ladder names no kit in rung text.
   - FIRST Tech Challenge: **not confirmed.** The drafter could not open the program page, and review could not either (the fetch was held for approval with no one there to give it). The dossier's FTC facts (grades 7 to 12, up to fifteen students, two adult mentors) agree with what FTC is widely known for. None of them appears in rung text. ladder.yaml claims only things true of any FTC team. The dossier now says the facts are unconfirmed.
   - No other pages were fetched, to stay inside the approval limit. The other citations are named the same way in the dossier and in ladder.yaml, and their claims are modest. The Robotics merit badge is placed with "two or more moving joints" rather than the badge's wording.
5. **Originality.** The can-dos are written fresh. Concepts are shared with the merit badge, Junk Drawer Robotics, SkillsUSA and IGVC, but no descriptor text or requirement lists are reused.
6. **Safety.** Covered well: the gate at 35, then 50, 60 (mains electricity only with a qualified adult), 70, 80 (closed course, a second person on the wireless stop, youth-protection rules for mentors), 90 and 100. The Safety Gate entry in ops/FOR-JORDAN.md has a clear subject, three honest options and a recommendation, and it names PR #47. Review added a note that it agrees with (a) and mentioned the 3D printer line from rung 40. All earlier FOR-JORDAN entries are kept.
7. **Automation check.** Good. From 50 up, learners must show their reasoning (calculations, before-and-after tuning, explaining without notes). Rung 80 asks where perception should not be trusted, and 90 asks them to judge AI-produced code, models and designs.

## The placements asked about
- **FRC and SkillsUSA at 50, FTC and VEX V5 at 40, FLL at 10 to 20.** Right. Rung 40 is a team robot with text-language autonomy, CAD parts and clean wiring, which fits FTC and VEX V5. Rung 50 adds gear sizing from motor curves, PID tuning, field localization, judges' interviews without notes and teaching. That is a strong FRC member or a placing SkillsUSA competitor, not every FRC participant. Strong FRC veterans may reach 55 to 60 through rung 60's work, and the dossier says so. FLL's sensor-driven tasks and notebook iterations fit 10 to 20.
- **Bachelor's at 70, IGVC subteam lead at 80.** Right. WPI's ABET outcomes (integrating mechanical, electrical and computing work, teams, ethics) match 70. Leading an IGVC subteam (onboard autonomy, hardware and wireless stops, a design report) is above a typical graduate, as 80 should be.
- **Rungs 80, 90 and 100 at six can-dos each.** 100 heart-1 ("stopping a robot's release until it is safe") repeated 90 heart-1 (refusing to sign off a safety case until hazards are designed out or guarded). It is removed, and the old heart-2 is renumbered heart-1. That can-do also repeated 80 heart-2's youth-team mentoring, so it now asks for growing team members until they lead robot projects of their own. 80 and 90 have no duplicates (80's design report and subteam lead grow into 100's thesis and team lead), so they stay at six.
- **Calibration vs Software Development and AI.** `npm run calibration` shows 0 drift. Robotics shares no credential with another ladder. AP CS is not used here: CSP at 40 and CSA at 50 in Software Development line up with Robotics' text-language autonomy at 40 and FRC/SkillsUSA at 50. Its bachelor's at 70 matches Software Development's.

## Findings, ranked
1. **Duplicate can-do at 100 (fixed).** It repeated 90's safety sign-off, and its mentoring can-do repeated 80's youth-team mentoring.
2. **"Missions" and another borrowed term in source notes (fixed).** These are borrowed brand words, now "set tasks" and "competitions".
3. **FTC facts unconfirmed (not blocking).** Re-open https://www.firstinspires.org/robotics/ftc when a fetch is approved, and correct the dossier if FIRST has changed grades, team size or platform.
4. **Electrical Trade, Drone Operations and Manufacturing Technology are not yet drafted (not blocking).** The related_ladders links will resolve once those ladders land.

## Fixes made
- `rungs/100.md`: removed the duplicate safety can-do, renumbered heart-2 to heart-1, made the mentoring can-do distinct from 80's, and adjusted the summary.
- `ladder.yaml` and `docs/dossiers/robotics.md`: "missions" and a borrowed term reworded. The dossier records the FTC status and the FRC and FLL facts confirmed in review.
- `CHANGELOG.md`: 59 can-dos.
- `ops/FOR-JORDAN.md`: added review agreement to the Robotics gate. `ops/LOG.md` and `ops/QUEUE.md` now carry the verdict.

## Ready to merge
Yes, as a Draft, once Jordan rules on the rung 35 Safety Gate (or the Coordinator merges with the gate pending, as with other ladders).
