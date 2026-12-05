# Review: Robotics Competitions 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #354, branch `parallel-08/robotics-competitions`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (284 ladders, all pass) and `node site/build.mjs` (284 ladders, 2236 rung pages) pass before and after the fixes.
2. **Format.** Five named rungs: Team Challenge, Scoring Runs, Notebook and Judging, Drive Team and Pit, Competition Robot Team. After the fixes they hold 4, 4, 4, 6 and 5 can-dos, with head, hands and heart on every rung. IDs use the rung order (`robotics-competitions-4-head-2`). Every can-do starts with "Can" and has a mentor check, and the "How a mentor checks it" lists match the front matter. No ages, percentages, "kid"/"kids", hype or exclamation marks. No Patrol Family words: the ladder says "tasks", "runs" and "challenge", never "missions", although competition games often call field tasks missions. The only hit for "quest" is "questions".
3. **Sources.** Opened and confirmed: RECF Get Started Notebooking (new: chronological entries with names and dates, design process, tests and decisions, judges score against a rubric), FIRST programs page (new: program grade bands, core values, mentors) and VEX IQ (kit and RECF competition). The rest were not reopened here and count as unverified in this review. They are reused from live ladders: FIRST LEGO League, FIRST Tech Challenge and FIRST Robotics Competition pages, the FTC docs, the RECF competition chooser, WPI battery safety, Modern Robotics, the Robotics merit badge, TeachEngineering and Raspberry Pi projects. No broken links were found.
4. **Originality.** Rungs 1 to 3 are the ladder's own wording. Rung 4 hands-2 and hands-3, and all of rung 5, reuse the text of Robotics rungs 35 and 50. That is First Rungs' own CC BY text, reused on purpose so that "meets every can-do" holds exactly. The merit badge is cited only as a source and a program.
5. **Automation.** AI can draft robot code. The top rung asks the learner to choose, tune, test, explain and teach, which is the right frame.

## Points checked hardest
- **Counts toward Robotics 50: holds.** Rung 5's five can-dos match Robotics 50's five can-dos one for one, and its safety line matches too. The mentor check for autonomous was weaker than the field rung's ("ask how it knows"), so it now uses the field rung's bump test as well. Rung 5 now also lists Robotics rung 35 as a prerequisite, because building the robot needs the drill, saw and soldering gate that this ladder never teaches.
- **Rung 4 against Robotics 35 and Robot Building.** Rung 4 carried the battery-charging and stop-the-live-robot can-dos from Robotics 35 but not the knowledge behind them. Added head-2, on why lithium packs catch fire and how to spot a bad pack. Robot Building's Competition-Ready Robot rung already covers the inspection checks, filling a team role, repairing between matches and respect, so rung 4 head-1 overlapped it. Head-1 now centres on match rules and penalties for the driver, with inspection as the consequence. Rung 4 is about driving and pit safety. Robot Building is about getting the robot ready. Some overlap remains and is fair.
- **Travel to events: no new Safety Gate.** No can-do asks the learner to travel. Event travel is ordinary team logistics, the same as for any school sports team, chess team or debate team, and no live ladder gates it. The programs' own youth protection rules (FIRST and RECF both register coaches and mentors) and parental consent govern it. The ladder's line "with the team under the program's youth protection and travel rules, or with a parent or caregiver" says exactly that. A gate here would set a precedent that every team ladder would then need.
- **Tools, batteries and moving robots** follow the approved Robotics 35 and Robotics 50 patterns, so they need no new gate.

## Findings, ranked
1. **Arm and lift tuning under power was not flagged (fixed).** Rung 5 hands-2 now has a safety entry: hands clear, a teammate ready to disable the robot, a mentor in the room.
2. **The tools gate was missing from the path to rung 5 (fixed).** Robotics 35 is now a prerequisite, and the Safety text names drills, saws and soldering irons.
3. **The Safety body did not list the flagged can-dos (fixed).** Rungs 4 and 5 now list each flagged can-do with its reason, as Robotics 35 and 50 do.
4. **Rung 4 lacked battery knowledge, and head-1 overlapped Robot Building (fixed).** See above.
5. **Weak mentor checks (fixed).** Rung 5 hands-3 now uses the bump test. Rung 2 hands-1 read "Ask the robot to…" and now asks the learner to start the run three times.
6. **"Points" in rung 2 (fixed).** It was game scoring, not a calibration measure, but "score the most for the time they take" avoids the rule.
7. **The source note claimed rung 4 covers tools (fixed).** It now says battery and live-robot safety.

## Fixes made
- `ladders/robotics-competitions/rungs/drive-team-and-pit.md`: reworded head-1, added head-2, added a per-can-do Safety list.
- `ladders/robotics-competitions/rungs/competition-robot-team.md`: added a safety entry for hands-2, a stronger hands-3 check, a Robotics 35 prerequisite and a per-can-do Safety list.
- `ladders/robotics-competitions/rungs/scoring-runs.md`: changed the "points" wording and fixed two mentor checks.
- `ladders/robotics-competitions/ladder.yaml`: corrected the source note.
- `docs/dossiers/robotics-competitions.md`: recorded the travel decision and the tuning safety rule.

## Safety Gate for Jordan
None. Batteries, live robots and tools follow the approved Robotics 35 and Robotics 50 patterns. Travel to events is not gated (see above).

## Ready to merge
Yes, as a Draft. Follow-up for shared files: Robotics `related_ladders` has no back-link to this ladder or to Robot Building. A Coordinator could add both under a skills list, if the schema has one.
