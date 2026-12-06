# Review: Who masters this field, stragglers batch and the required check

Reviewed by the Independent Review (did not write the change). Commit `f1a283a` ("Who masters: marketing and wind-and-brass, and require the block on every field ladder"), reviewed 6 Dec 2026.

**Verdict: PASS WITH FIXES**

## Ladders covered (2)

marketing, wind-and-brass.

## Checks
1. **Grounding.** Both use `method: onet-careers` with `onet_release: "31.0"`, and each `careers` list equals the field's row in `catalog/field-traits.csv`, in the same order (marketing: 11-2021.00, 13-1161.00; wind-and-brass: 27-2042.00). Marketing leads with four of the row's five `distinctive` styles (Innovation, Tolerance for Ambiguity, Leadership Orientation, Intellectual Curiosity) and adds Social Orientation. Wind-and-brass leads with the three strongest `distinctive` styles (Innovation, Social Orientation, Self-Confidence) and adds Perseverance and Stress Tolerance from `styles` (after fix 5). Every `work_style` ID matches its habit name in `catalog/work-styles.csv`. No `authored` basis was needed.
2. **Accuracy.** Every cited rung exists in the ladder's `rungs:` list, and each was opened and read against its habit. Wind-and-brass is a reference ladder whose rungs carry a summary and evidence but no can-dos, so its claims were held to the rung summaries. Five claims were overstated or poorly matched (below).
3. **Framing.** "Tend to" in both summaries; no "must" and no fixed-gift words. Marketing ends "Each habit is practised and checked on the rungs below."; wind-and-brass ends "Each habit grows with the playing the rungs describe." Both state that the rungs build the habits, and they differ from the closing sentence most other ladders use.
4. **Voice.** Third person, "the learner", formal and plain. No kid/kids, hype, exclamation marks, Patrol Family idiom, percentages, points or ages. No O*NET definitions copied.
5. **Quality.** Each summary is specific to its field (persuading, organizing and research for marketing; bands, orchestras and chamber groups for wind and brass). Work values are described correctly: marketing's Achievement, Independence and Working Conditions ("steady, varied work"); wind-and-brass's Relationships ("good working relationships"), Achievement and Recognition.
6. **Diff hygiene.** The two `ladder.yaml` changes are insertions only, placed directly after `why_it_matters`. The rest of the commit is reviewed below.

## Fixes applied
1. **marketing**, Taking the lead: rung 15 (a short pitch to a group) is presenting, not leading. Now cites rung 50 (plans and runs a campaign with a team, and speaks up when the team proposes a misleading tactic) with rung 90.
2. **wind-and-brass**, Trying new ways: rung 50 does not mention repertoire "from different styles"; rung 60 does (a program across styles). Now cites rung 60.
3. **wind-and-brass**, Reaching out to people: sight-reading section parts at rung 50 is not a social habit (the same fix was made to violin-and-strings in the Arts review). Now cites rung 50's honor band or orchestra chair by audition, with rung 80.
4. **wind-and-brass**, Trusting practised skill: rung 10 holds the entry exams (RCM Preparatory, Trinity Initial), not "graded exams"; ABRSM's first grade is at rung 20. Now "the first exams at rung 10".
5. **wind-and-brass**, Staying positive under pressure (Optimism, 1.D.2.e): the cited rungs (a degree-audition program at 60, public recitals at 100) show performing under pressure, not naming what went well after a setback. Changed to Steady under pressure (Stress Tolerance, 1.D.4.a, in the row's `styles`), matching violin-and-strings, and the rung 60 claim now says "at the standard of a degree entrance audition", as the rung does.

## The rest of the commit
- **`WHO_MASTERS_REQUIRED = true`** in `tools/check.mjs`. Correct: `npm run check` passes on all 402 ladders, so every field ladder now carries the block. Skill ladders are untouched (the check keys on `size`, so reference ladders of field size are covered).
- **Fixtures.** `tests/fixtures/valid/example-reference` and `tests/fixtures/invalid/reference-with-can-dos/example-reference` gained an `authored` block so they fail only for what they test. Correct.
- **New test** ("check 10 fires when a field ladder has no who_masters block"). Correct. It made its temp folder with `fs.mkdtempSync`, which the test suite's `mkTmp` helper replaces so the folder is cleaned up; changed.
- **`docs/WHO-MASTERS.md` Status.** Accurate.
- **Check-10 message improved.** The error was only "field ladder needs who_masters (docs/WHO-MASTERS.md)". It now tells a drafter where to put the block, which template to copy, and what to fill it from: for a field with careers in `catalog/field-traits.csv` it prints the exact `basis` line (release and careers in order) and points to `catalog/work-styles.csv`; for a field with no careers it says to use `basis: {method: authored}`. The stale header comment ("a notice until the backfill finishes") was updated. The new test now also checks the message, and a second test checks the careers form for wind-and-brass.

## In-flight drafting
About 23 field ladders are still `[ ]` in the ops/parallel-200 batch files, most of them new fields with no row in `catalog/field-traits.csv`. Requiring the block is reasonable for them: ops/PACKET.md and ops/parallel-200/README.md step 3 already ask for it (with the `authored` fallback), and both ladder templates already contain it. A drafter who missed it now gets an error that says what to write. One stale line remains outside this commit: the ladder.yaml outline in ops/PACKET.md shows `onet_release: "30.3"`, while the catalog is 31.0; the schema accepts either, so a drafter copying the outline would not be caught by the check. Change it to "31.0" or "copy from catalog/field-traits.csv".

## Tests
`npm test`: 199 passing, 0 failures. `npm run check`: All checks passed (402 ladders). `node --test tests/check.test.mjs tests/who-masters.test.mjs`: 41 passing, 0 failures.
