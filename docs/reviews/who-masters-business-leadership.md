# Review: Who masters this field, backfill batch Business and leadership

Reviewed by the Independent Review (did not write the change). One commit, `f1e35cd` ("Who masters: backfill Business and leadership (14 field ladders)").

**Verdict: PASS WITH FIXES**

## Ladders covered (14)
accounting, civics-and-government, economics, emergency-management, entrepreneurship, family-life, finance-and-investing, firefighting, leadership, occupational-safety, personal-finance, project-management, sales, teaching.

## Checks
1. **Grounding.** All 14 use `method: onet-careers` with `onet_release: "31.0"`, and each `careers` list equals the field's row in `catalog/field-traits.csv`, in the same order. Every habit's `work_style` comes from the row's `distinctive` or `styles` column, and each habit name matches the ID's plain name in `catalog/work-styles.csv`. Each ladder leads with one or two `distinctive` styles. No ladder needed `authored`: the careers fit what each ladder covers.
2. **Accuracy.** Every rung cited in `how_it_grows` exists in the ladder's `rungs:` list. Each cited rung's can-dos were read. Most claims match the can-do closely. Three were overstated or misfitted and are fixed below.
3. **Framing.** Habits are written as tendencies grown on the rungs ("tend to"). No "must" and no fixed-gift words. Every summary ends by saying that the rungs build the habits.
4. **Voice.** Formal, plain and third person ("the learner"). No kid or kids, hype, exclamation marks, Patrol Family idiom, percentages, points or ages. No O*NET definitions copied.
5. **Quality.** The summaries are specific to their fields. Five summaries described work values loosely, and several closing or middle sentences were shared word for word. Both are fixed below.
6. **Diff hygiene.** The batch commit has only insertions (384), in the 14 `ladder.yaml` files, placed after `why_it_matters`. No other file changed.

`npm run check` passes ("All checks passed.", with the notice "127 field ladders without who_masters yet"). `node --test tests/check.test.mjs tests/who-masters.test.mjs` passes (37 tests, 0 failures), before and after the fixes.

## Fixes applied (14)
Accuracy:
1. **personal-finance, Honesty in the work.** Rung 20 asks only for "a simple written record", not an honest one. The habit now cites rung 90 (refers a client onward when a question is beyond what the learner is qualified to answer) and keeps rung 100.
2. **entrepreneurship, Taking the lead.** At rung 40 the learner only "carries a role" on a team venture. The habit now cites rung 60 (brings on a first helper with a written agreement) and keeps rung 80.
3. **economics, Digging deeper.** Charting a price at rung 20 is data collection, not asking why. The sentence now cites the rung 20 can-do that explains why prices rise and fall.
4. **personal-finance, Reaching out to people.** The sentence was garbled ("from rung 80 ... at rung 90"). It now gives rung 80 (listens without judgment to someone stressed about money) and rung 90 (counsels a household over several meetings) separately.

Work values:
5. **teaching.** "seeing learners achieve" read O*NET Achievement as the students' achievement. It now reads "service to others, good relations with colleagues and a sense of accomplishment".
6. **accounting.** "steady, trusted work" suggested Working Conditions, which is not among the field's top values. It now describes Relationships and Independence: "good working relationships with colleagues and clients and room to work on one's own".
7. **family-life.** "close relationships" could be read as family ties. It now reads "service to others and good relations with the people alongside".
8. **personal-finance.** "steady relationships" now reads "service to others". The habit clause "reach out to the people it affects" now reads "talk openly with the people their money decisions affect".
9. **sales.** "lasting relationships with customers" now reads "service to customers".

Boilerplate:
10. **firefighting.** Its closing sentence was the same as emergency-management's. It now names the span from the first home fire drill to the officer's seat.
11. **occupational-safety.** Its closing sentence was the same as civics-and-government's. It now names the span from a walk-through at home to a site hazard assessment.
12. **finance-and-investing.** Its closing sentence matched family-life's. It now names the first practice portfolio.
13. **teaching.** Its closing sentence matched family-life's. It now names the span from showing one person a task to leading colleagues.
14. **project-management and sales.** Both shared "The work is enterprising and organized" with entrepreneurship. Each now describes its own work in different words.

## Left for the author
- **family-life, Being straightforward.** At rung 30 the learner keeps a record of household jobs to show a mentor. This is a loose fit for being straightforward. Rung 40 (hands back a clear account) fits well. The family-life rungs have no can-do that asks the learner to say plainly what was and was not done. Consider adding one in a future version.
- **teaching, Being straightforward.** At rung 40 the learner asks for honest feedback and acts on it. This fits Learning from others (1.D.2.a) as well as Sincerity. It is left as written because rung 90 supports the claim.
