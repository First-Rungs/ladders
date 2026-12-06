# Review: Who masters backfill, Sciences and health (21 field ladders)

Reviewed by the Independent Review (did not write the batch). Branch `who-masters/backfill-sciences-health`, commit 473e8fb.

**Verdict: PASS WITH FIXES**

Ladders covered: astronomy, bioinformatics, biology, botany-and-plant-science, chemistry, chess, dentistry, early-childhood-and-childcare, earth-science-and-geology, ecology-and-wildlife-biology, emergency-medical-services, environmental-science, marine-biology, mathematics, medicine, meteorology, nursing, nutrition, physics, psychology, veterinary-medicine.

## Checks
1. **Grounding.** Twenty ladders use `method: onet-careers` with `onet_release: "31.0"`; each `careers` list equals the field's row in `catalog/field-traits.csv`, in the same order. Every habit comes from the row's `distinctive` or `styles` column, and every `work_style` ID matches the habit's meaning in `catalog/work-styles.csv`. Chess uses `authored`: its row is marked authored in `catalog/field-interests.csv`, and its careers (operations research analysts, mathematicians, software developers, coaches, financial analysts, lawyers) do not describe a chess player. Its habits are drawn from what the rungs ask for.
2. **Accuracy.** Every cited rung exists in the ladder's `rungs:` list. Each was opened and its can-dos (or, for chess, its summary) compared with the claim. Most claims follow a can-do closely. Six overstated or weak claims were fixed (below).
3. **Framing.** "Tend to" throughout, no "must", no fixed-gift words. Every summary ends noting that the rungs build the habits, not given.
4. **Voice.** Formal, plain, third person, "the learner". No kid/kids, hype, exclamation marks, Patrol Family idiom, percentages, points or ages. Grep hits on "quest" are all "question". No O*NET definitions copied; habit names are First Rungs' own from `catalog/work-styles.csv`.
5. **Quality.** Summaries name field-specific habits, settings and rung endpoints. Two summaries misdescribed a work value and were fixed; six used the same "investigative and hands-on" opening, and two of those were varied.
6. **Diff hygiene.** The batch commit is insertions only, in 21 `ladder.yaml` files, each directly after `why_it_matters`. The review fixes change only lines inside `who_masters` blocks.
7. **Build and tests.** `npm run check` (394 ladders, all checks passed; notice: 120 field ladders without who_masters yet) and `node --test tests/check.test.mjs tests/who-masters.test.mjs` (37 pass, 0 fail) after the fixes.

## Fixes made
1. **chess, Keeping composure.** Rung 40 has the learner study their own lost games; it says nothing about "rather than complaint", and rung 70 says nothing about calm play over a long game (that idea came from `why_it_matters`). Now: rung 40 studies lost games and takes the lesson into the next round, and keeps doing so at rung 70 while contending for prizes.
2. **astronomy, Working without a full answer.** "Works on research questions with no known answer" overstated rung 70 (a first research project with an adviser). Now names that project and the rung 70 can-do on estimating what an observation can show and how long it needs.
3. **emergency-medical-services, Keeping composure.** Rung 70's "reports their own mistakes" is honesty, not composure. Now cites the rung 70 can-do on taking the preceptor's feedback after each call.
4. **medicine, Attention to detail.** Rung 100's synthesis of history, examination and tests into a plan is clinical reasoning, not care with detail. Now cites rung 90: a note the supervising physician signs with few changes and a hand-over that loses nothing important.
5. **meteorology, Adjusting to change.** Rung 40's scoring of a forecast against what happened is not adapting. Now cites rung 40's new forecast each day from the latest maps and model output, beside rung 35's stop-and-shelter rule.
6. **veterinary-medicine, Learning from others.** Rung 40's "accepts at once when a staff member hands an animal to someone else" is deference, not learning from others. Now cites rung 40's shadowing write-up of how the team worked and what questions it raised.
7. **nursing, summary.** "The support of a strong team" misread O*NET Support, which is an employer that backs its workers. Now "an employer that backs its nurses".
8. **marine-biology, summary.** "Work done well in demanding places" described no work value. Now "the recognition that sound research earns" (Recognition is in the row's top values). Opening varied.
9. **chemistry, summary.** "Orderly method" is not a work value; now "the independence of running one's own analyses" (Independence is in the row's top values). Opening varied.
10. **environmental-science, summary.** "Careful, honest measurement" is not a work value; now work "that changes from one site and season to the next" (the variety in Working Conditions). Opening varied.

## Notes for the author
- Chess composure: the habit was carried by `why_it_matters` ("taking a loss well"). A `how_it_grows` line has to rest on what a rung says.
- Several remaining summaries still follow the same pattern ("The work is investigative and hands-on, ... and it rewards achievement and the independence of ..."). Each names its own setting and is acceptable, but later batches should vary it more.
- medicine, Honesty in the work, cites rung 30's confidentiality can-do. That fits Integrity (honest and ethical) and was left as is.
