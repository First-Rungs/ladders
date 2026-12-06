# Review: Math Competitions 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-03/math-competitions`, uncommitted worktree changes.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (237 pass, 0 fail), `npm run check` (483 ladders, all checks pass), `node site/build.mjs` (483 ladders, 3861 rung pages) all pass, before and after fixes.
2. **Format.** Four rungs (First Team Contest, Problem-Solving Strategies, Writing Clear Solutions, Olympiad Proofs and Giving Back), 4, 5, 5 and 6 can-dos after fixes. Head, hands and heart on every rung, every can-do starts with "Can" and has a one-line mentor check. IDs follow `math-competitions-<n>-<facet>-<k>`. It is a new ladder, so no IDs on main need protecting. No ages, points, percentages, "kids" or Patrol Family idiom. A grep for those words finds only "question".
3. **Counts toward (hardest point 1).** `counts_toward: []` is correct. Every Mathematics rung from 10 to 70 has curriculum can-dos that this ladder does not teach: place value and measuring at 10; multiplication facts, fractions and area at 20; rates, sign rules and scale drawings at 30; functions, Pythagoras and systems at 40; function families and modelling at 50; calculus and statistics at 60; linear algebra and differential equations at 70. Mathematics 0 is early counting and lies below this ladder. Adding these can-dos would distort an olympiad rung and break the six-can-do limit. The Logic Puzzles precedent (feeds Mathematics, counts toward nothing) fits. I checked the list of can-dos that are met one by one against `ladders/mathematics/rungs`:
   - 20 heart-1, met by 2 heart-1: correct.
   - 30 heart-1, met by 4 heart-2 after the split: correct. It now names "trying several approaches" too.
   - 40 heart-1, met by 3 heart-1: correct for a classmate's work. The learner's own work is not named, which is a minor gap.
   - **"50 hands-2" was wrong.** The geometry proof is **50 head-2**. Fixed.
   - 50 hands-3, met by 2 hands-2: correct. The wording is almost the same.
   - **"60 hands-2" was wrong.** The induction proof is **60 hands-3**; 60 hands-2 is confidence intervals. Fixed.
   - 60 heart-1, met by 4 hands-1: correct.
   - 70 heart-1, met in full by 4 heart-1 with 4 hands-1: correct in the dossier. The scope only said "part of ... heart-1". Fixed so the two agree.
   - Not listed before: 50 heart-1 (checking a tool's answer and refusing one that does not hold) is met in substance by 3 heart-2 with 1 hands-1. Added to the dossier.
4. **No contest problems and no cutoffs (hardest point 2).** No problem is reproduced. The examples ("every move keeps the total even", "divides by something that could be zero") are generic. No score, rank, medal, cutoff or qualification appears in a can-do. Rung 4 heart-1 also asks the learner to keep published problems out of shared materials. Institutions:
   - IMO: confirmed. Pre-university, complete proofs required, marked on correctness, completeness and clarity, partial credit given.
   - UKMT: confirmed. Challenges by stage, olympiads, team challenges and mentoring. The page does not say "follow-on" in so many words, but that is a fair summary.
   - MAA AMC: confirmed. AMC 8, 10 and 12. "From AMC 8 upward" is accurate.
   - MATHCOUNTS: confirmed for middle school, with Sprint, Target, Team and Countdown rounds. The source does not call Countdown "oral", so the wording now names the Countdown round. Fixed.
   - Alcumus: confirmed. Free, adaptive and needs an account; the topics match.
   - Math Kangaroo: confirmed. K–12 ("every grade").
5. **Originality.** The wording is First Rungs' own. Rung 4 head-1 and hands-1 reuse wording from Mathematics 50 head-2, 60 hands-3 and 60 heart-1 on purpose so the overlap is exact. That is internal reuse, not copying from a source. This is not a merit badge topic, and no badge name is used.
6. **Safety (hardest point 3).** There are no hands-on hazards and no Safety Gate. All four entries are `tier: note`, and that is right:
   - Rung 1 hands-1: results lists and accounts.
   - Rung 2 hands-2: adaptive practice account.
   - Rung 4 hands-2: forums under the online pattern.
   - Rung 4 hands-3: coaching younger learners. The PACKET lists "meeting people outside the family in person" as a gate trigger. Here, though, the coaching happens only inside a school, club or circle program, with the teacher or leader in charge and present, and the learner never arranges contact with families. That matches the live precedents Tutoring (`tutor-in-a-program`, note) and Read Aloud (`reading-to-younger-children`, note). The note is sound.

   The notes are not needless: each says what a parent sets up or decides.
7. **Automation (hardest point 4).** 3 heart-2 is a good reframe. Instead of competing with AI solvers, the learner checks a machine-written solution step by step and finds the step that fails. Its mentor check (an AI-written solution with one wrong step planted) is concrete. The facet is arguable (checking is head work), but heart matches Mathematics 50 heart-1, which treats refusing an unchecked answer as a disposition. I left it as heart.
8. **Icon.** `icon: mathematics` (icons/mathematics.svg exists). Sharing it is fine for a ladder that feeds Mathematics; Mental Math has its own icon, so nothing is confused.
9. **Calibration.** Rung 1 sits near a first school contest and rung 4 near a national-olympiad trainee. The proof work reaches Mathematics 60 and touches 70 without the field's curriculum breadth. The dossier says this, and it is consistent with Logic Puzzles and Speedcubing.

## Points checked hardest
counts_toward and the list of individually met can-dos (two wrong IDs and one inconsistency found), institution descriptions (six pages opened), the coaching note against the gate criteria and live precedents, and the AI-checking can-do.

## Findings, ranked
1. **Wrong Mathematics IDs in the scope and dossier.** "50 hands-2" should be 50 head-2, and "60 hands-2" should be 60 hands-3. A reader checking the overlap would be sent to the wrong can-dos (confidence intervals, experiment design). Fixed.
2. **Rung 4 heart-1 bundled three things:** crediting sources, permission for published problems, and staying with a hard problem. Split into heart-1 and heart-2 (rung 4 now has six can-dos). Fixed.
3. The scope and dossier disagreed on Mathematics 70 heart-1 (in part, against in full). Fixed to "in full".
4. "Fast oral rounds" for MATHCOUNTS was not supported by the source page. Fixed.
5. 50 heart-1 was missing from the overlap list. Added to the dossier.
6. Minor and left open: 4 head-1 holds two proofs (induction and geometry). They are the same kind of skill, so it is acceptable at the six-can-do limit.

## Fixes made
- `ladders/math-competitions/ladder.yaml`: corrected the Mathematics IDs in the scope, made 70 heart-1 "in full", and reworded the MATHCOUNTS source line.
- `ladders/math-competitions/rungs/olympiad-and-giving-back.md`: split `math-competitions-4-heart-1` and added `math-competitions-4-heart-2`, each with its own mentor check.
- `docs/dossiers/math-competitions.md`: corrected the IDs, mapped 30 heart-1 to 4 heart-2, and added 50 heart-1 as met in substance.
- `ladders/math-competitions/CHANGELOG.md`: noted the review changes.

## Web use
Six WebFetch calls: IMO general information, MAA AMC, MATHCOUNTS Competition Series, UKMT, Alcumus and Math Kangaroo. All six were live and support the claims, with the one wording fix above. Not opened, so unverified in this review: MathCircles.org, NRICH, JRMF, Beast Academy, OpenStax Prealgebra 2e, Book of Proof and MIT OCW 6.1200J (all reused from live ladders), and the AoPS home page.

## Ready to merge
Yes, as a Draft. There is no Safety Gate, so nothing waits on a gate ruling. Before promotion beyond Draft, a math circle leader or contest coach should review it.
