# Review: Throwing and Catching 1.0.0 (skill ladder, new draft)

Independent Review (did not write the draft). Pull request #748, branch `parallel-01/throwing-and-catching`.

**Verdict: PASS**

## Checks
1. **Build and tests.** `node tools/check.mjs` passes locally; the full test suite and site build are left to the green `checks` run on the branch (the shared machine is short on memory).
2. **Format and rung logic.** Five named rungs (soft tosses; overhand throws and catching on the move; a throw on a line or a spiral; accurate throws and game-speed catches; game throws and catches), four can-dos each with head, hands and heart; IDs `throwing-and-catching-<order>-<facet>-<n>`; every can-do starts with "Can" and has a mentor check. Each hands can-do names what it asks with a baseball or softball and with a football, and the scope says a rung counts toward a field only when met with that field's ball. Clear and workable.
3. **counts_toward, both mappings.** Checked against the actual hands-1 can-dos on main. Baseball and Softball: 00 (gentle underhand tosses, soft training ball) = rung 1; 05 (overhand to a partner a few steps away; squeeze a soft throw at chest height) = rung 2 hands-1 and hands-2; 10 (on a line to a teammate covering a base; catch at chest height or higher) = rung 3; 15 (accurate throw to a base from the usual spot; shift the feet for low or wide throws) = rung 4; 20 (hit the cutoff or relay; receive a throw at a base to tag or force) = rung 5. Football: 00 (soft toss, both hands, hand back) = rung 1; 05 (short soft pass while jogging) = rung 2 hands-2; 10 (spiral to a standing receiver; catch away from the body) = rung 3; 15 (to a moving receiver; catch on the move at game speed) = rung 4; 20 (complete or catch passes against a defender; throw it away) = rung 5. Every mapping holds.
4. **Sources and links.** Every URL resolves (curl, 200) except CDC HEADS UP (403 to this proxy; cited by live ladders, marked unverified).
5. **Originality.** Six-word overlap against the cited Little League University pages, the Little League safety code (Appendix B) and the NFL FLAG pages: only the titles of those works, in link titles. Rung text is First Rungs' own.
6. **Safety tiers and gate reuse.** Every entry has a tier. Playing catch (rungs 2 to 5) reuses the ratified Baseball and Softball rung 5 gate (`baseball-and-softball-05-hands-1`) in substance, adding the CDC HEADS UP line; hard and long throwing (rungs 4 and 5) reuses the Pitching rung 1 arm gate, adding elbow and shoulder pain and the Pitch Smart line. Both fit. The football half of each can-do is gated too, which is stricter than the football field ladder (its hands-1 strand at 05 to 20 carries no gate); that is the real question and it is held for Jordan in the batch file and ops/FOR-JORDAN.md with options (a) to (c). Rung 1 is ungated, as on both field ladders. The flag parent note at rung 5 matches the field ladder's.
7. **Voice and icon.** "The learner" throughout; no "kid"/"kids", ages, percentages, points, borrowed idiom or hype. `icon: throwing-and-catching` matches the ICON-MAP row and icons/throwing-and-catching.svg on main.

## Findings
No fixes needed. The held gate question merges as Draft, following the batch precedent.
