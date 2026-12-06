# Review: Fielding and Catching 1.0.0 (skill ladder, new draft)

Independent Review (did not write the draft). Pull request #739, branch `parallel-01/fielding`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `node tools/check.mjs` passes locally; the full test suite and site build were not run locally (the shared machine is short on memory), so the green `checks` run on the branch is the authority.
2. **Format and rung logic.** Four named rungs (ready position and rolled balls; grounders and the throw; fly balls and pop-ups; two positions and backing up), four can-dos each, head, hands and heart on every rung; IDs `fielding-<order>-<facet>-<n>`; every can-do starts with "Can" and has a mentor check. Steps are even and each adds one new kind of ball or responsibility. The top rung's `next` points to Baseball and Softball 25.
3. **counts_toward.** Baseball and Softball 20, fielding strand only. Checked against PR #701's current rungs: rung 1 meets 05-hands-3 (shuffle in front of a slowly rolled grounder, glove it, pick it up), 2 meets 10-hands-3 (same text: a coach-hit grounder to first or the called base), 3 meets 15-hands-3 (a coach-hit fly ball and a routine game pop-up) and 4 meets 20-hands-3 (same text: two positions in games and backing up the right base). Each mapping holds.
4. **Sources and links.** Every URL resolves (curl, 200) except CDC HEADS UP (403 to this proxy; cited by live ladders). Little League Safety Code (Appendix B), opened: catchers wear a catcher's helmet with face mask and throat guard, chest protector and shin guards, plus a cup for male catchers, and wear the helmet, mask and throat guard when warming up pitchers. The rung 4 gate's description (full gear in warm-ups too, as First Rungs' own precaution beyond the rules) is accurate.
5. **Originality.** Rung text is First Rungs' own. Seven-word overlap with the two cited Little League University pages (Infield Drill Progression, Catcher Drill Progression): none. Drill names appear only as link titles.
6. **Safety tiers.** Every entry has a tier. Coach-hit grounders (2), fly balls and pop-ups (3), catcher's gear and plays at a base (4) are gates; heat is a parent note (1). No can-do requires diving, blocking a base path or a collision at home plate; no fielding technique is taught. The gate question (coach-hit grounders and catcher's gear) is under "Held for Jordan" in the batch file and in ops/FOR-JORDAN.md; option (b) there notes the one difference from PR #701 (its rung 10 grounder can-do is ungated). The ladder merges as Draft with the gates held, following the batch precedent.
7. **Voice.** "The learner" throughout; no "kid"/"kids", ages, percentages, points, mission words or hype.

## Findings and fixes
1. **Icon.** `icon: baseball-and-softball` ignored the brand thread's own Fielding and Catching icon (ICON-MAP row `fielding,fielding`, icons/fielding.svg on main). Fixed: `icon: fielding`; the follow-up line corrected.
2. **Merge order.** Lands only after PR #701 (Baseball and Softball), so the counts_toward target exists.
