# Review: Speedcubing 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-03/speedcubing`, uncommitted worktree changes.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (224 pass, 0 fail), `npm run check` (459 ladders, all checks pass), `node site/build.mjs` (459 ladders, 3617 rung pages) all pass, before and after fixes. Calibration report runs; nothing listed for this ladder.
2. **Format.** Five named rungs (First Solve, Notation and Algorithms, A Faster Method, Timing and Practice, Competing under Official Rules), 25 can-dos, five per rung, head, hands and heart on every rung. IDs use the rung order number (`speedcubing-<order>-<facet>-<n>`) as ruled for skill ladders. Every can-do starts with "Can" and has a one-line mentor check. No ages, percentages or points; "the learner" throughout; no "kid(s)"; no Patrol Family idiom (missions, patrol, troop, quest, adventure); no hype.
3. **Calibration and counts_toward.** `counts_toward: []` is right. Checked against `ladders/mathematics/rungs/000.md`, `010.md` and `020.md`: the top rung meets no whole Mathematics rung. Mathematics 0 needs counting, comparing groups and naming flat shapes; Mathematics 10 needs place value, two-digit arithmetic, ruler measurement and story problems; Mathematics 20 needs multiplication facts, fractions, area and perimeter. None are on this ladder. Mathematics listed under `feeds`, same shape as Crosswords and Word Games (feeds Reading, counts toward nothing). Size matches a merit-badge-sized taster; rung 5 is a first-season competitor, not a finalist.
4. **Brand names.** None as subjects. The ladder says "3x3 puzzle cube" and "twisty puzzle" throughout and titles the Davis notes by description. The only brand string is inside the Utah Math Circle URL (`rubik-davis.pdf`), which cannot change; acceptable.
5. **WCA Regulations (fetched).** Confirmed on the Regulations page: Reg. 2b, competitors under 18 need parent or guardian consent to register and compete; Reg. 2d, name, country, gender and results are public information; Reg. 9f8, average of 5 drops the best and worst and averages the other three (9f9: one DNF may count as the worst, more than one makes the average DNF); Reg. 10e3/10e4, one move away is +2, more than one is DNF; Reg. 1c, the Delegate is responsible for the competition following the Regulations; Reg. 11e++++, the competitor checks and signs the score sheet. The ladder's description of these is accurate, except that gender was left out of what is public (fixed). Timer-start and inspection rules (Article A) were not in the part of the page read.
6. **Time standards and records.** None stated anywhere: no inspection length, target times, rankings or record claims. One not-yet sign implied an unverified timer-start rule (fixed).
7. **Online activity.** Rung 4 `speedcubing-4-heart-1` carries a safety entry for online timers, leaderboards and forums that follows the approved Esports pattern (`esports/rungs/safe-online-teammate.md`): platform sign-up rules, parent-set privacy, contact and spending controls, no personal details, public posting through a parent-managed account. Rung 5 gates competing on a parent registering, consenting and agreeing to publication, and points contact after the event back to rung 4. Sound; no new Safety Gate needed. Lubricants and solvents are out of scope.
8. **Originality.** No text from the Regulations is quoted or closely reworded; can-dos are in First Rungs' own words. No merit badge involved.
9. **Automation check.** Sound: solvers and timer apps are acknowledged; the learner solves by hand, checks sequences before trusting them, works averages by hand once and chooses practice from their own data.
10. **Icon.** `icons/speedcubing.svg`: 3x3 face in ink, one green turn arrow, 2.25 stroke, round caps and joins, no fills or text, title present, resolves by ladder id. Not confusable with Illustration or Management (the other grid-like icons). Reads at 24 px.
11. **Links.** Opened: Davis notes (Utah; notation, inverses, order of a sequence, commutators, conjugates, solving all present), SFU Math 302 lecture index (lectures 13, 14, 19 and the five-step guide present), WCA Organizer Handbook (judging, scrambling, volunteers, newcomers, Delegates), WCA Competitions (loads; list is script-rendered, no newcomer filter visible). Census at School (amstat.org) returned a client error to the fetch tool: unverified; it is used by 17 live ladder files, so likely bot-blocking, not a broken link. Khan Academy and MathCircles.org: unverified (reused from live ladders).

## Points checked hardest
- counts_toward empty and the partial-overlap note: the overlap was slightly overstated ("describing a pattern and giving its rule" and "listening to another" are not on this ladder) and Mathematics 0's heart can-do overlap was missing; scope and dossier corrected.
- WCA facts: verified against the Regulations; accurate after adding gender to the public details.
- No unverifiable time standards or records: confirmed.
- Online pattern: follows the approved Esports pattern.

## Findings ranked
1. Scope and dossier overstated the overlap with Mathematics 20 (fixed).
2. What the WCA makes public omitted gender, which matters for parental consent to publication (fixed).
3. Not-yet sign "Starts the timer before letting go of the cube" rested on an unverified Article A rule (fixed to a general sign).
4. Competitions link title claimed newcomer competitions, which the page itself does not show (fixed).
5. Drafter used 7 web calls (three searches, four fetches) against a cap of 6. Process note, recorded in the dossier.

## Fixes made
- `ladders/speedcubing/ladder.yaml`: scope's partial-overlap sentence corrected (Mathematics 20 multi-step plan and explaining a method; Mathematics 10 graph; Mathematics 0 heart can-do).
- `ladders/speedcubing/rungs/competing.md`: `speedcubing-5-head-2`, the safety entry and the Safety section now say name, country, gender and results are public information; not-yet sign reworded to "Cannot say when the timer may be started and stopped"; Competitions link title shortened.
- `docs/dossiers/speedcubing.md`: matching overlap and public-details wording (Reg. 2d); web-use line notes 7 calls against a cap of 6.

## Follow-ups
1. Confirm the Census at School link with a browser (fetch tool refused it).
2. Expert review by a WCA Delegate or experienced cubing coach before promotion beyond Draft.

## Web use
Six WebFetch calls: WCA Regulations, Davis notes (Utah), SFU Math 302 lectures, WCA Organizer Handbook, Census at School (failed), WCA Competitions.

## Ready to merge
Yes, as a Draft. No Safety Gate is raised by this ladder.
