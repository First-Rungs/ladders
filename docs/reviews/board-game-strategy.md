# Review: Board Game Strategy 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-03/board-game-strategy`, uncommitted (untracked) files.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** Rerun because the drafter changed a word after the last run. Before and after fixes: `npm test` (231 pass, 0 fail), `npm run check` (all checks passed), `node site/build.mjs` (481 ladders, 3852 rung pages).
2. **Format.** Four named rungs (orders 1 to 4), 23 can-dos, 5 or 6 per rung, head, hands and heart on every rung. IDs use the rung order (`board-game-strategy-<order>-<facet>-<n>`) per the skill-ladder ruling. Every can-do starts with "Can" and has a one-line mentor check. Required headings present. No ages, points, percentages, "kid(s)", Patrol Family idiom or hype words.
3. **Counts toward (hardest point 1).** Checked every can-do of Mathematics 0 to 50. No whole rung is met: Mathematics 0 needs counting objects and naming shapes; 10 place value, arithmetic, measuring and graphs; 20 multiplication, fractions, area; 30 ratios, negatives, equations, solids, statistics; 40 functions, Pythagoras, systems; 50 function modelling and proof. `counts_toward: []` is right and matches Speedcubing and Logic Puzzles in shape and wording. The overlap note was accurate but left out one partial match: rung 2 hands-3 and rung 4 hands-2 meet the "use a simulation to judge whether a difference could be chance" part of a Mathematics 50 can-do (fixed in scope and dossier).
4. **Mathematics (hardest point 2).** Two-dice table: 36 outcomes, seven has six of them, the most likely total (correct). Expected value as the long-run average; the mentor example (a sure 2 against a die averaging 3.5) is sound. Card count: the chance of drawing a wanted card is wanted unseen cards over all unseen cards (correct as worded). "Due" numbers named as a not-yet sign (gambler's fallacy). Judging a decision by its information rather than its result is sound. Game trees and backward induction (minimax) correct. Two small inaccuracies fixed: the tree end states now include draws (a tiny-board endgame can draw), and the claim that one player can always win or force a draw now says the game must always end (Zermelo's condition); the "some pile sizes always lose" example now says "whenever the other player plays well".
5. **Brands and chess (hardest point 3).** Grep for common hobby-game brands and online sites finds nothing. Games are traditional (Go, draughts, mancala, backgammon) or named by kind. Example rules (mancala last seed in an empty pit, draughts goal and capture) are generic, not rules text. Chess is sent to Chess Play and the Chess field ladder in scope and dossier; no chess can-do appears.
6. **Gambling and online (hardest point 4).** No stakes anywhere: scope, rung 2 heart-1, rung 2 not-yet and the rung 3 note. The rung 3 parent note (`tier: note`) follows the Chess Play 5 heart-1 note almost line for line (sign-up rules, parent-set privacy, chat and spending controls, no personal details, no meeting online players) and adds no real-money sites. In-person club and school-league play is ungated, as in Chess Play tournament play. No Safety Gate; agreed.
7. **Next link (hardest point 5).** `game-design-basics` / `change-the-rules` exists (`ladders/game-design-basics/rungs/change-the-rules.md`, order 2) and fits rung 4's balance-and-rule-change can-do. The build resolves it.
8. **Automation check.** Sound: rung 4 hands-3 asks the learner to explain or reject an analysis tool's line, not copy it; teaching, reading an opponent and defending a written decision stay human.
9. **Icon.** Die with three pips in ink, one Rung Green stone, a second stone at opacity .45, 2.25 stroke, round caps, no text, about 5 units of padding. One green idea. No die icon exists in `icons/`; distinct from Chess, Logic Puzzles, Speedcubing and Game Development. Reads at 24 px (pips are thicker strokes).
10. **Originality.** No merit badge or institution wording found; the NRICH article is about Nim-style games and "if this then that" reasoning, and the ladder words its own.

## Points checked hardest
Counts toward against all Mathematics 0 to 50 can-dos; probability and game-tree claims; brand grep; online note against Chess Play and Esports; the `next` slug.

## Findings ranked
1. Rung 4 head-2 stated the win-or-draw result without the game having to end (fixed).
2. Rung 4 head-1 left out draws at the ends of a tree (fixed).
3. Overlap note missed the Mathematics 50 simulation part (fixed).
4. Rung 3 heart-1 bundles hidden-information honesty, bluffing within rules and online accounts in one can-do; rung 3 already has six can-dos, so splitting is left to the drafter or an expert reviewer.
5. The dossier's "cited-unopened" NRICH and MIT 6.034 sources are now confirmed by this review (below); the dossier wording is left as the drafter's record.

## Fixes made
- `ladders/board-game-strategy/rungs/analyzing-a-game.md`: head-1 "win or loss" to "win, loss or draw"; head-2 adds "that always ends"; What it looks like: pile sizes lose "whenever the other player plays well".
- `ladders/board-game-strategy/ladder.yaml` scope and `docs/dossiers/board-game-strategy.md` Counts toward: added the Mathematics 50 simulation partial match.

## Web use
Five WebFetch calls, all confirming: NRICH Nim-Like Games (lists Nim variants), NRICH "Developing Logical Thinking: The Place of Strategy Games" (strategy games build if-then reasoning), NRICH Strategy Games (Nim-7, Got It and others), NRICH Games from around the world (traditional board games, a simpler Go), MIT OCW 6.034 Lecture 6 (video on minimax and alpha-beta). Unverified by this review: usgo.org, ES.268, Seeing Theory (opened by the drafter), Khan Academy, MathCircles.org, JRMF, Rules of Play (reused from live ladders).

## Ready to merge
Yes, as a Draft. No Safety Gate; nothing for `ops/FOR-JORDAN.md`. Expert review by a go or draughts club teacher or a math circle leader before promotion beyond Draft.
