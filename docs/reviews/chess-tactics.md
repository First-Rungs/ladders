# Review: Chess Tactics 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-03/chess-tactics`, uncommitted.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` 241 of 241 pass (the three flaky site tests seen earlier did not recur), `npm run check` all checks pass (503 ladders), `node site/build.mjs` builds 503 ladders and 3991 rung pages. Re-run after fixes: same result.
2. **Sources.** Six fetches. Confirmed: WFCC home page (European and World Chess Solving Championships, WFCC Jubilee Tourney and World Chess Composing Tournament); US Chess College Chess Information (intercollegiate events); US Chess Education Community (resources for starting school chess programs); ChessKid lessons (forks, pins, skewers, discovered attacks, back-rank mates); ECF home page (Juniors and ECF Schools links); US Chess club search (clubs by state, type and postcode). Not confirmed: WFCC "youth composing contests" appear only as an unexplained "YCCC" menu link (claim removed). Unverified this review: Saint Louis Chess Club YouTube, Chess in the Schools, US Chess rule book chapters and FIDE Laws (reused from live Chess Play, already reviewed there).
3. **Originality.** No puzzle, diagram or position from any book or site; the only positions described are generic ("a smothered mate from a club game"). Mating-pattern and motif names are traditional terms. No merit badge text or titles.
4. **Template and rules.** Five named rungs, 3 to 5 can-dos each (24 in all), head, hands and heart on every rung, IDs by order number, every can-do starts with "Can" and has a mentor check. No ages, points, percentages, "kid(s)", Patrol Family idiom or hype. `icon: chess` reuses the existing Chess icon, as Chess Play does.
5. **Calibration.** See Points checked hardest. `npm run calibration` raises nothing new for this ladder (the chess warnings listed are the Chess reference ladder's own rating-class credentials).
6. **Safety.** No Safety Gate; chess has no hands-on hazard. One parent note (`tier: note`) on rung 5 heart-2, online sharing of puzzles, matching the online-activity pattern of Chess Play rung 5. Correct tier, no needless entries.
7. **Icon.** Shared `icons/chess.svg`; no new icon to check.
8. **Automation check.** Sound. Engines find tactics and cooks instantly, so the ladder asks for the learner's own calculation first and uses the engine only afterwards: rung 4 head-1 asks for the note written before the engine is opened and an explanation without the screen; rung 5 hands-2 tests a composed puzzle by hand before the engine cook check; engine use during a game is a heart can-do breach and a Not-yet sign (and against the FIDE Laws).

## Points checked hardest
- **counts_toward chess 30: met.** Chess is a reference ladder with no can-dos; rung 30 (Club beginner) reads "Plays regularly at a club or school team and sees simple tactics in their own games", with US Chess Class F as evidence. Rung 4 asks for regular club or school-team play with every slow game scored and every tactic played or missed annotated; the top rung carries regular play itself in heart-1 (tightened from "keep playing" to "keep playing regularly", the rung 30 word) and the "own games" half through hands-2 (a puzzle drawn from a tactic in the learner's own games). The scope states honestly that a US Chess rating below Class F rules, and rung 40 (frequent rated tournaments) is not claimed. Right placement: one class step above Chess Play's 20.
- **No duplication of Chess Play: holds.** Entry prerequisite is Chess Play First Tactics. Rung 1 adds the motifs Chess Play leaves out (discovered attack and check, double check, removing the defender, overloading, deflection, absolute versus relative pin) and asks for them unprompted in mixed sets. Small overlaps are deepenings, not repeats: Chess Play 4-hands-1 includes mate-in-two puzzles, Chess Tactics 2-hands-1 adds named patterns, mate in three and every defense; Chess Play 4-heart-1 (threat check) versus Chess Tactics 3-heart-1 (full blunder check) and 2-heart-1 (mating threats before attacking); Chess Play 5-head-2 (engine checker) versus Chess Tactics 4-head-1 (written calculation before the engine). Acceptable.
- **Chess content: correct, three small fixes.** Motif names, absolute and relative pin, back-rank, smothered, Arabian, Anastasia's and Boden's mates, checks-captures-threats, quiet end position, blunder check, key move, orthodox directmate and endgame study are all used correctly. Fixed: "two-bishop mate" could be read as the basic king-and-two-bishops ending (and Boden's is already the two-bishop pattern), replaced with the epaulette mate; a relative pin is to any more valuable piece, not only the queen; a cook is an *unintended* second solution (an intended twin or set of solutions is not a cook).
- **No copyrighted puzzles: holds.** See check 3.
- **Parent note tier: correct.** `tier: note`; the `why` repeated "the site's own sign-up rules" and ran to three clauses; tightened to two sentences.

## Findings, ranked
1. **WFCC youth composing contests not on the cited page (fixed).** Removed from `ladder.yaml` used_for, the rung 5 ways-to-learn title and the dossier.
2. **Top-rung regular play wording (fixed).** "keep playing" now "keep playing regularly", matching Chess rung 30.
3. **"Two-bishop mate" ambiguous (fixed).** Now the epaulette mate.
4. **Relative pin limited to the queen (fixed).**
5. **Cook definition (fixed).** Now "an unintended second solution".
6. **Parent note wording (fixed).** Duplicated phrase removed.
7. **Bundled heart can-do (minor, not changed).** Rung 5 heart-1 joins regular play, setting puzzles and fixing cooks; each part is observable. An expert may split it later.
8. **"Some mate-in-three puzzles" (minor, not changed).** Slightly soft as a yes/no bar; the mentor check makes it observable.

## Fixes made
- `ladders/chess-tactics/rungs/puzzles-solved-and-composed.md`: heart-1 "regularly"; cook definition; parent-note `why` tightened; WFCC ways-to-learn title.
- `ladders/chess-tactics/rungs/checkmate-patterns.md`: epaulette mate in place of "two-bishop".
- `ladders/chess-tactics/rungs/tactical-motifs.md`: relative pin wording.
- `ladders/chess-tactics/ladder.yaml`: WFCC used_for.
- `docs/dossiers/chess-tactics.md`: WFCC claim corrected in two places.

## Ready to merge
Yes, as a Draft. No Safety Gate, so nothing goes to Jordan; the one parent note is correctly tiered.
