# Review: Futsal 1.0.0 (skill ladder, new draft)

Independent Review (did not write the draft). Pull request #650, branch `skills-wave/futsal`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` (with the Safety tiers ruling, #645) merged into the branch with a normal merge. After the fixes `npm test` passes, `node site/build.mjs` builds, and `npm run check` reports no problem in this ladder. `npm run check` still fails on main's own `ladders/origami/` (three safety entries without a tier, merged in #636 before #645 made a missing tier an error); that ladder is outside this PR and was not touched. The branch changes only `ladders/futsal/`, `docs/dossiers/futsal.md` and this review.
2. **Format.** Four named rungs, 20 can-dos (5 per rung), Head, Hands and Heart on every rung, IDs by rung order, every can-do starts with "Can" and is yes/no observable, one mentor check per can-do, required headings present, three or more kinds of ways to learn on every rung.
3. **Voice.** "The learner" throughout; no kid or kids, ages, age-group labels, percentages, points, exclamation marks, hype or Patrol Family words.
4. **Sources.** The proxy refuses `curl` to outside hosts (403, policy), so pages were opened with WebFetch instead and status codes were not seen directly.
   - US Youth Soccer, Learn about futsal: five a side with a goalkeeper, unlimited "flying" substitutions, a basketball-sized hard court, a smaller and less bouncy ball. Supports the scope and rungs 1 and 2.
   - US Youth Futsal, The ball: smaller, low bounce, sticks to the foot, has to be struck firmly. Supports rungs 1 and 2.
   - U.S. Soccer, Ten basic futsal rules: a summary page; names team composition, restarts, fouls, kick-ins and goal clearances, and mentions no slide tackling only as a safety point for coaches. The rules themselves are in a linked PDF that was not opened (finding 3).
   - U.S. Soccer, Futsal Laws of the Game story (8 Oct 2025): links the 2025-26 futsal rulebook and futsal referee courses. Supports the pointers at rungs 3 and 4.
   - US Youth Futsal, Programs: Academy, Coaches Education, Futsal I.D., International Teams, Referee Development; more than a hundred local leagues; no leagues or tournaments named (way-to-learn title corrected).
   - Recognize to Recover, environmental: heat, lightning and cold for soccer. Korey Stringer Institute home page: heat safety in sport. CDC HEADS UP youth sports training: aimed at coaches (title corrected from "for parents and coaches").
   - Not reopened: U.S. Soccer Sessions (reused from the reviewed Soccer Ball Skills ladder).
5. **Originality.** No text from U.S. Soccer, US Youth Soccer or US Youth Futsal; laws are pointed to, never restated. But see finding 1: the draft repeated First Rungs' own Soccer and Soccer Ball Skills text.
6. **Automation check.** Nothing here is done by software; reading the court, rotating and judging the foul count stay human.
7. **Icon.** Shares `soccer` (`icon: soccer`), as Soccer Ball Skills does. Acceptable for a soccer format.

## Points checked hardest
- **Does Futsal duplicate Soccer Ball Skills? It did; now it does not.** Rung 1 was Soccer Ball Skills rung 1 with "futsal" inserted: the goal rule (1-head-2) scored 0.98 against `soccer-skills-1-head-2`, the kit-on can-do 0.84, and one mentor check was identical (1.00). Rungs 2 and 3 restated Soccer rungs 5 and 10 (3-heart-1 was word for word Soccer 10 heart-1; 2-heart-1 0.97). The dossier's "every can-do and mentor check was written fresh" was not true. All fifteen can-dos of rungs 1 to 3 and their mentor checks were rewritten in futsal's own terms (the sole, court shoes, the court lines, the small goal, rotation, finishing with a toe poke). After the rewrite the highest difflib score is 0.56 against Soccer Ball Skills and 0.61 against Soccer (the remaining likeness is the shared field can-do each one must meet). The scopes are now distinct: Soccer Ball Skills is outdoor ball mastery (juggling, the air, longer shots); Futsal is the court game (sole control, kick-ins, rotation, the foul count, the flying goalkeeper), and its scope says so.
- **counts_toward Soccer 10: kept.** Checked line by line against Soccer 0, 5 and 10 after the rewrite. Every can-do is met, with one substitution the Soccer ladder's scope allows ("futsal ... may share these rungs where a coach confirms the fit"): Soccer 10 head-1 names the throw-in and goal kick, and 3-head-1 names the kick-in and goal clearance. Soccer 15 is not met (legal throw-in and goal kick in a game, control of a ball from the air, positions on a full field), so 10 is honest and inside the 10 to 30 band.
- **Rules as fact.** The draft said "Futsal does not allow slide tackles". The U.S. Soccer page opened says only that coaches should stress no slide tackling; the Futsal Laws treat a sliding challenge by how it is made, and leagues differ. Safety lines and 3-head-1 now say U.S. Soccer's guidance stresses no slide tackling and the learner follows the league's rule.
- **Safety tiers (ruled 6 Dec 2026, merged after the draft).** Tiered to match the Soccer field ladder: court and gear (1-hands-1) and goal anchoring (moved from the Head can-do 1-head-2 to the shooting can-do 1-hands-2, and on 2-hands-3) are parent notes; defending and head knocks on a hard court (3-hands-1) is a note, as Soccer 10 leaves ordinary dribbling ungated; the goalkeeper route of 3-hands-3 (going down on a hard court) is a Safety Gate, rewritten to name the hazard and the coach who watches and confirms. Entries that only repeated a heat or gear line, or sat on Heart and Head can-dos that recognise a hazard, were removed (their rung Safety prose stays, as #645 did). No heading anywhere.

## Findings, ranked
1. **Rungs 1 to 3 duplicated Soccer Ball Skills and Soccer text (fixed).** Fifteen can-dos and mentor checks rewritten; dossier corrected.
2. **No safety tiers (fixed).** `npm run check` failed on all twelve entries after merging main; tiered as above.
3. **"Futsal does not allow slide tackles" stated as law (fixed).** Reworded to the source's actual claim and the league's rule.
4. **Way-to-learn titles overclaimed (fixed).** US Youth Futsal programs (no leagues or tournaments listed) and CDC HEADS UP (written for coaches).
5. **Not changed, recorded.** The U.S. Soccer futsal rules PDF and the 2025-26 rulebook were not opened; the ladder never restates them.

## Fixes made
- `ladders/futsal/rungs/*.md`: findings 1 to 4.
- `ladders/futsal/ladder.yaml`: the U.S. Soccer source's `used_for` line.
- `docs/dossiers/futsal.md`: originality and contact lines.

## Held for Jordan
None new. The goalkeeper diving gate is a coach-run sports gate of the ordinary kind; heading stays with the Soccer rung 25 gate.

## Follow-ups
- Add `futsal` to `feeds` on the Soccer ladder; ICON-MAP row `futsal,soccer`.
- A futsal coach or referee should confirm the kick-in and goal-clearance mapping to Soccer 10 head-1, as the Soccer scope asks.

## URLs unverified
- U.S. Soccer Sessions (not reopened; reviewed on Soccer Ball Skills). The futsal rules PDFs linked from the U.S. Soccer pages.
