# Review: Who masters this field, backfill batch Technology

Reviewed by the Independent Review (did not write the change). Branch `who-masters/backfill-technology`, one commit (`Who masters: backfill Technology (19 field ladders)`) on the trait-tables commit.

**Verdict: PASS WITH FIXES**

## Ladders covered (19)
aerospace-engineering, artificial-intelligence, aviation-piloting, cad-and-drafting, civil-engineering, computer-science, cybersecurity, data-science, drone-operations, electrical-engineering, electronics, game-development, it-and-networking, mechanical-engineering, rc-aviation, robotics, software-development, ux-design, web-development.

## Checks
1. **Grounding.** For all 18 ladders on `onet-careers`, `onet_release` is "31.0" and `careers` equals the field's row in `catalog/field-traits.csv`, same order (electrical-engineering lists five, matching the row's note that one career has no data). Every habit comes from the row's `distinctive` or `styles` column, and every `work_style` ID matches its plain name in `catalog/work-styles.csv`. Each block leads with one or two distinctive styles. rc-aviation moved to `authored` (fix 17).
2. **Accuracy.** Every cited rung exists in the ladder's `rungs:` list. Each cited rung file was opened and its title, can-dos or summary checked against the claim. Most claims hold; the overstated or mismatched ones are fixed below.
3. **Framing.** Habits are written as tendencies grown on the rungs. No "must" and no fixed-gift words. Every summary ends by saying the rungs build the habits.
4. **Voice.** Formal, plain, third person, "the learner". No kid/kids, hype, exclamation marks, Patrol Family idiom, percentages, points or ages. No O*NET definitions copied; habit names are the catalog's own.
5. **Quality.** Work values checked against each row's top three. Four summaries misdescribed a value (fixes 5, 8, 11, 13). Nine summaries opened with near-identical wording ("try new approaches/designs, dig into why ..."); five of them were reworded to be specific to their field (fixes 2, 11, 13, 14, 16). Three summaries had a stray space from a hyphen at a folded line break ("well- supported", "well- run", "procedure- based"), which YAML renders as written; fixed with the rewrites.
6. **Diff hygiene.** The batch commit adds lines only, in the 19 ladder.yaml files. Nothing else changed. After the fixes the batch is still insertions only against its parent.
7. **Build and tests.** `npm run check` passes ("All checks passed.", notice: 122 field ladders without who_masters yet). `node --test tests/check.test.mjs tests/who-masters.test.mjs`: 37 passing, 0 failing.

## Fixes applied
1. aerospace-engineering, Digging deeper: rung 25 does not ask the learner to find out "why a vehicle behaved as it did" from flight data; it asks them to explain lift and stalls and plot flight data. Reworded.
2. artificial-intelligence, summary: opening reworded to be specific to model training (was near-identical to software and web development).
3. artificial-intelligence, Honesty in the work: "beats a baseline honestly" is not in rung 50; now cites rung 50's honest note of what the model cannot do, and rung 80's gap measurement and recommending delay.
4. artificial-intelligence, Working without a full answer: rung 70 asks the learner to explain how drift would be noticed, not to watch for it; reworded. Attention to detail: rung 40 asks for the pattern in a model's mistakes, not reading each one; reworded.
5. aviation-piloting, summary: "well-supported training" misread O*NET Support (an employer that backs its workers) and broke a hyphen across a line; now names an employer that backs its crews, steady work (Working Conditions) and independence.
6. aviation-piloting, Keeping composure: rung 70 (giving students corrections as an instructor) does not practise self-control; replaced with rung 40's written personal minimums that are not stretched for a passenger or a schedule.
7. cad-and-drafting, Trying new ways: rung 40 (efficient CAD habits with templates and layers) is not innovation; dropped, keeping rungs 80 and 90. Digging deeper: rung 10's "turns an object to get a view right" is persistence; now cites how the three views show an object's shape.
8. cybersecurity, summary: "work that protects other people" is a Relationships value, not one of the field's top three; now steady, secure employment (Working Conditions) and a sense of accomplishment (Achievement).
9. cybersecurity, Working without a full answer: rung 60 asks the learner to explain the incident cycle, not to carry one through; now cites rung 60's defence of a live practice network against an intruder.
10. drone-operations, Trying new ways: rung 10 (writing and debugging block-code flights) replaced with rung 80 (judging new aircraft and payloads against the program's needs).
11. electrical-engineering, summary: "safe, well-run conditions" misread Working Conditions; now achievement, steady well-paid work and recognition (the row's top three). Opening made specific to the field (measurement against calculation, rung 40).
12. it-and-networking: hyphen break in summary fixed. Following through: rung 50 says escalate rather than guess, not "rather than leave it"; reworded.
13. mechanical-engineering, summary: "safe" removed from the Working Conditions description; opening made specific to machines. Trying new ways: rung 5 was described as trying again after failure (persistence); now its can-do of changing one part to make the model do something new.
14. software-development, summary opening made specific to the field. Working without a full answer: rung 60 now cited for turning a vague request into written requirements, which is the rung's own can-do.
15. ux-design, Adjusting to change: rung 60 (measuring whether a change helped) replaced with rung 30 (testing again after changes). Attention to detail: rung 70 reviews one product flow for accessibility; "every release" overstated it.
16. web-development, summary opening made specific to the field.
17. **rc-aviation, basis changed to `authored`.** The catalog marks the field "no occupation code"; the six careers in its row (airline and commercial pilots, aircraft mechanics, aerospace engineers and technicians, air traffic controllers, surveyors) are where the hobby can lead, not what the ladder covers (design, building, club and contest flying, teaching). The work values could not be described honestly: the draft turned O*NET Support into "support from coaches". The habits stay, since rungs 20 to 80 practise each one, and keep their `work_style` IDs; the summary now describes the field from the ladder itself. Two habit lines also fixed: Keeping composure cited a design report defence (rung 70) and now cites handing control back to the coach without arguing (rung 20); Steady under pressure said "in front of a judge" for soaring tasks, which are not judged.

## Left for the author
1. Several Technology summaries still share a frame ("investigative and orderly, building and testing ..."). Each now names its own field's work, but a later pass could vary the second sentence further.
2. data-science and ux-design describe "persuading" as part of the work from Enterprising scores of about 3.3 on a 1 to 7 scale. "Part of it" and "some" keep the claim modest; consider dropping it if a firmer threshold is set for naming an interest.
3. Other hobby fields in later batches (model building, RC cars, flight simulation) should be checked the same way as rc-aviation: if the row's careers and work values describe employment the ladder does not cover, use `authored`.
