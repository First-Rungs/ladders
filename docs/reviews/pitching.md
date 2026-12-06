# Review: Pitching 1.0.0 (skill ladder, new draft)

Independent Review (did not write the draft). Pull request #738, branch `parallel-01/pitching`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `node tools/check.mjs` passes locally; the full test suite and site build were not run locally (the shared machine is short on memory), so the green `checks` run on the branch is the authority.
2. **Format and rung logic.** Four named rungs (arm care and target throwing; pitching in practice; a counted first inning; pitching in games), four can-dos each, head, hands and heart on every rung; IDs `pitching-<order>-<facet>-<n>`; every can-do starts with "Can" and has a mentor check. Steps are even: arm care and throwing to a target, a bullpen with the coach's delivery, a counted inning, game pitching with two pitches and a season log. The top rung's `next` points to Baseball and Softball 25.
3. **counts_toward.** Baseball and Softball 20, pitching strand only. Checked against PR #701's current rungs: rung 2 meets 10-hands-4 (pitch to a catcher's mitt from the program's distance with the coach's delivery), 3 meets the pitching branch of 15-hands-4 (a counted inning, stop at the coach's limit), 4 meets 20-hands-4 (two pitches, the plan with runners on, a season pitch log). Rung 1 is groundwork and claims nothing. Each mapping holds.
4. **Pitch Smart (MLB and USA Baseball), verified.** Guidelines page and the 9 to 12 page opened (curl). Pitch Smart sets daily pitch maximums and rest days by age, asks every league, travel team, showcase or tournament to apply them, and places on the parent and athlete the duty to follow them over a whole year across multiple leagues; it also advises warm-up, time off from throwing, not catching while not pitching, and watching for fatigue. It is written for baseball. The ladder restates no count, rest day or age, points baseball to Pitch Smart and softball to the league's rules and the coach's plan, and makes arm pain a stop. Consistent.
5. **Other sources and links.** Every URL resolves (curl, 200) except CDC HEADS UP (403 to this proxy; cited by live ladders). Little League Safety Code (Appendix B), opened: catchers wear helmet, face mask and throat guard when warming up pitchers, which the "catcher in full gear" line exceeds as a precaution.
6. **Originality.** Rung text is First Rungs' own. Seven-word overlap with the cited Little League University pages (softball target drill, Catcher Drill Progression): none. No Pitch Smart table or text is copied.
7. **Safety tiers.** Every entry has a tier; all four are gates (hard throwing at rung 1, workload at 2 to 4, balls hit back at the pitcher at 3 and 4). No delivery or grip is taught. The gate question (pitching workload and arm care) is under "Held for Jordan" in the batch file and in ops/FOR-JORDAN.md; the ladder merges as Draft with it held, following the batch precedent.
8. **Voice.** "The learner" throughout; no "kid"/"kids", ages, percentages, points, mission words or hype.

## Findings and fixes
1. **"One total" across lessons (rungs 2 to 4 gate, 3 head-1).** The draft said pitches thrown for other teams, showcases and lessons "count toward the same total". Pitch Smart's limits are game pitch counts; what it asks is that the parent and athlete follow its guidelines across every league over the year. Fixed: the gate now says that, and that the parent keeps one record of all pitching, lessons and extra throwing included; rung 3 head-1 and its mentor check follow. IDs kept. Batch-file and FOR-JORDAN gate text updated to match.
2. **Icon.** `icon: baseball-and-softball` ignored the brand thread's own Pitching icon (ICON-MAP row `pitching,pitching`, icons/pitching.svg on main). Fixed: `icon: pitching`; the follow-up line corrected.
3. **Merge order.** Lands only after PR #701 (Baseball and Softball), so the counts_toward target exists.
