# Review: Competitive Programming 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #323, branch `parallel-08/competitive-programming`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (252 ladders, all pass), `node site/build.mjs` (252 ladders, 2027 rung pages) pass before and after the fixes.
2. **Format.** Four named rungs, 20 can-dos (4, 4, 4, 6). Head, hands and heart on every rung. IDs use the rung order (`competitive-programming-4-heart-2`), numbered in file order per facet. Every can-do starts with "Can", is observable and has a mentor check; the "How a mentor checks it" lists match the front matter. No ages, points, percentages, "kid/kids", hype, exclamation marks or Patrol Family words. Brand names (Bebras, USACO, ACSL) appear only as examples and sources.
3. **Rung logic.** Puzzle Solver (timed logic tasks without code) → First Contest Problems (input formats, brute force, own edge cases) → Efficient Solutions (big-O against the limits, faster techniques, brute-force checker) → Algorithms and Proofs (graph search, greedy, dynamic programming, proofs, tested library, teaching). Each step is a real step up.
4. **Sources spot-checked (5 fetches).** ACSL divisions page: confirmed five divisions; Elementary (grades 3 to 6) and Classroom are short-answer tests without programming, Junior, Intermediate and Senior add an online programming problem. usaco.org home: confirmed Bronze, Silver, Gold and Platinum. usaco.org Details page: confirmed everyone starts in Bronze and is promoted on results, which supports the rung 4 credential. Competitive Programmer's Handbook (cses.fi PDF): confirmed title, author and chapters on sorting, binary search, graph traversal, greedy and dynamic programming. The Moscow Puzzles (Dover): confirmed a puzzle collection. Unverified: usaco.guide (already live on Computer Science 40 and 50), USACO's detailed contest-rules page, and the reused Bebras, CS Unplugged, Khan Academy, CS50 Python and MIT 6.006 links (all live on Computer Science).
5. **Originality.** Rung text is First Rungs' own. The top rung reuses Computer Science 50's own can-do wording, which is ours and is the point of the calibration. Nothing is taken from USACO, ACSL or the Handbook.

## Points checked hardest
- **Calibration to Computer Science 50: met.** Rung 4 head-1, head-2, hands-1, hands-2 and heart-1 match the five Computer Science 50 can-dos one for one (graph search, greedy and dynamic programming; induction or invariant proof; timed problem within limits on large inputs; own stacks, queues, hash tables and trees, and finding the flaw in an AI-written implementation by testing; teaching and checking another learner can use it). Rung 4 adds contest integrity. `counts_toward: computer-science 50` stands.
- **Contest-integrity and AI claims: one overstatement, fixed.** Rung 4 heart-2 said the learner competes "without outside help or AI tools during a contest". Contest rules differ on what references are allowed, and the USACO rules page was not opened, so the ladder must not state a rule for any contest. The can-do now asks the learner to compete within each contest's own rules on outside help, resources and AI tools, and to report a problem or answer shared while the contest is open. Rung 2 heart-1 was already phrased as "a contest's rules" and stays. The ACSL source note now says plainly which divisions have programming.
- **Online safety: approved pattern, now flagged on the right can-dos.** Rung 2 put the account safety entry on heart-1 (following rules) rather than the can-do that needs a contest site; rungs 3 and 4 had none in front matter though they also submit to contest sites. Now flagged on hands-1 of rungs 2, 3 and 4 with the same wording as Computer Science 50. Travel to in-person contests stays in rung 4's Safety section.
- **Automation check: sound.** Rung 3 hands-2 (brute-force checker) and rung 4 hands-2 (find the flaw in an AI-written implementation) put the learner in the judging seat; the integrity can-dos cover AI use in contests.

## Findings, ranked
1. **Rung 4 heart-2 overstated contest rules (fixed).**
2. **Safety entries on the wrong can-do at rung 2 and missing at rungs 3 and 4 (fixed).**
3. **ACSL source note did not say which divisions program (fixed).**
4. **Dossier listed new links as not opened (fixed):** now records what the review opened and what stays unverified.
5. **Rung 4 credential "promotion to Silver or Gold" (minor, not changed).** Matches Computer Science 50; a contest coach may later narrow rung 3 to Silver and rung 4 to Gold.

## Fixes made
- `ladders/competitive-programming/rungs/algorithms-and-proofs.md`: reworded heart-2 and its mentor check; added safety entry and Safety line for hands-1.
- `ladders/competitive-programming/rungs/efficient-solutions.md`: added safety entry and Safety line for hands-1.
- `ladders/competitive-programming/rungs/first-contest-problems.md`: moved the safety entry from heart-1 to hands-1 and aligned its wording.
- `ladders/competitive-programming/ladder.yaml`: ACSL source note.
- `docs/dossiers/competitive-programming.md`: sources-opened list.

## Safety Gate for Jordan
None. Online contest and practice sites follow the approved Esports and Game Development online-activity pattern.

## Ready to merge
Yes, as a Draft. Follow-up for shared files: Computer Science `related_ladders.feeds` does not list its skill ladders; no back-link needed under the current rule (skills count toward fields; python-basics already feeds this ladder).
