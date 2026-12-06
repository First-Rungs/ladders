# Review: Hitting 1.0.0 (skill ladder, new draft)

Independent Review (did not write the draft). Pull request #737, branch `parallel-01/hitting`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `node tools/check.mjs` passes locally; the full test suite and site build were not run locally (the shared machine is short on memory), so the green `checks` run on the branch is the authority.
2. **Format and rung logic.** Five named rungs (tee and the bat rule; a tossed ball; first league at-bats; facing live pitching; game at-bats), four can-dos each, head, hands and heart on every rung; IDs `hitting-<order>-<facet>-<n>`; every can-do starts with "Can" and has a mentor check. Steps are even: each rung adds one new kind of pitch (tee, toss, coach or machine pitch, player pitching, signalled swing or bunt). The top rung's `next` points to Baseball and Softball 25.
3. **counts_toward.** Baseball and Softball 20, hitting strand only. Checked against PR #701's current rungs: rung 1 meets 00-hands-2 (tee, helmet, run to first), 2 meets 05-hands-2 (soft toss or coach pitch, fair now and then, bases in order), 3 meets 10-hands-2 (coach or machine pitch in play, run through first), 4 meets 15-hands-2 (stand in against a player pitcher, take pitches well off the plate, move away as taught) and 5 meets 20-hands-2 (full swing or bunt on the signal, run out every ball). Each mapping holds.
4. **Sources and links.** Every URL resolves (curl, 200) except CDC HEADS UP (403 to this proxy; cited by live ladders). Little League Safety Code (Appendix B), opened: batters wear NOCSAE helmets in practice and games; pitching machines are operated only by adult managers and coaches. Both statements in the gates match. The code also says the rules allow no on-deck batters in its younger divisions (finding 1).
5. **Originality.** Rung text is First Rungs' own. Seven-word overlap with the two cited Little League University pages (Hitting Drill Progression, Infield Drill Progression) and the reaction and bunt drill pages: none. Drill names are used only as link titles.
6. **Safety tiers.** Every entry has a tier. Swinging a bat (1 to 3), machines and cages (3), live pitching (4, 5) and bunting (5) are gates; heat is a parent note. No swing, evasion or bunting technique is taught. The gate question (bats, helmets, live pitching) is under "Held for Jordan" in the batch file and in ops/FOR-JORDAN.md; the ladder merges as Draft with it held, following the batch precedent.
7. **Voice and icon.** "The learner" throughout; no "kid"/"kids", ages, percentages, points, mission words or hype. `icon: baseball-and-softball` matches the ICON-MAP row `hitting,baseball-and-softball`; the icon file arrives with PR #701.

## Findings and fixes
1. **On-deck spot (rung 3 hands-2).** The can-do asked every learner to wait in an on-deck spot, but the Little League Safety Code allows no on-deck batters in its younger divisions, where most first league at-bats happen. Fixed: "wait where the league's rules place the next batter (an on-deck spot, or the dugout in leagues that allow no on-deck batter)"; the example and "Not yet" lines follow. ID kept.
2. **Merge order.** Lands only after PR #701 (Baseball and Softball), so the counts_toward target and the icon exist.
