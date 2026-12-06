# Review: Who masters this field, backfill batch Arts

Reviewed by the Independent Review (did not write the change). Commit `ec297f6` ("Who masters: backfill Arts (23 field ladders)"), reviewed 6 Dec 2026.

**Verdict: PASS WITH FIXES**

## Ladders covered (23)

animation, architecture, audio-production, ceramics, comics-and-cartooning, dance, drawing-and-painting, drums-and-percussion, fashion-design, fiber-arts, filmmaking, graphic-design, guitar, illustration, industrial-design, music-composition, music-performance, photography, piano, technical-theater, theater-acting, violin-and-strings, voice-singing.

## Checks
1. **Grounding.** All 23 use `method: onet-careers` with `onet_release: "31.0"`, and each `careers` list equals the field's row in `catalog/field-traits.csv`, in the same order. Every habit's `work_style` is in the row's `styles` or `distinctive` column, and every `habit` name matches its ID in `catalog/work-styles.csv`. No ladder needed `authored`. The reference ladders (drums, guitar, piano, violin, voice) share career rows with music-performance, which is correct for these fields.
2. **Accuracy.** Every cited rung exists in the ladder's `rungs:` list ("180" in filmmaking is the 180-degree rule, not a rung). Each cited rung was opened and read against its habit. Most claims match the can-dos closely. Six overstated or poorly matched claims were fixed (below).
3. **Framing.** "Tend to" throughout. No "must" and no fixed-gift words. Every summary ends "These habits are built on the rungs, not given."
4. **Voice.** Third person, "the learner", formal and plain. No kid/kids, hype, exclamation marks, Patrol Family idiom, percentages, points or ages. No O*NET definitions copied; habit names are First Rungs' own from `catalog/work-styles.csv`.
5. **Quality.** Work values are described correctly (Independence as freedom to set one's own direction, Achievement as a finished piece or hard-won skill, Relationships as good relations with co-workers, Recognition as standing and prestige). The six music ladders that share two career rows had near-identical second sentences ("The work is artistic and practical, on stage, in the studio and in the teaching room, and it rewards achievement and good working relationships"), and guitar, piano and violin also shared a first-sentence clause with drums. Varied (below).
6. **Diff hygiene.** Only insertions, all in the 23 `ladder.yaml` files, placed directly after `why_it_matters`. No other file changed.

## Fixes applied
1. **animation**, Working without a full answer: rung 30 fixes pacing with an animatic before animating, not "as the film takes shape". Rewritten to match rung 30 and rung 50 (outline to final picture, acting on critique of work in progress).
2. **audio-production**, Trying new ways: rung 20 (trying a change a listener suggests) is learning from others, not trying new ways. Now cites rung 50 (designs the sound for a play, film or game and offers an artist options) with rung 100.
3. **audio-production**, Adjusting to change: said rungs 35 and 40 are where "rooms, performers and feedback change the plan"; the rungs do not say that. Rewritten to what they ask: a feedback-free PA at rung 35, a live mix that works with the room at rung 40.
4. **fashion-design**, Adjusting to change: rung 50 changes a design after critique and marks changes on a toile after a fitting; the draft merged the two. Now states both.
5. **violin-and-strings**, Reaching out to people: rung 50 (sight-reading section parts) is not a social habit. Now cites rung 80 (orchestral and chamber experience, leading a section) and rung 100 (chamber music and teaching).
6. **fiber-arts**: led with Attention to detail, which is not in the row's `distinctive` column. Trying new ways (the row's top distinctive style) moved first, its `how_it_grows` now also cites rung 30 (a second technique), and the summary reordered to match.
7. **technical-theater**: summary read "mid- performance" (a line-wrap break in the folded string). Now "during a performance".
8. **Music summaries varied**: guitar, piano, violin-and-strings (first and second sentences), music-performance, voice-singing, music-composition (second sentence). Each now names its own setting and values; violin and voice now also mention Recognition, the row's third value.
9. **photography**: generic second sentence ("artistic and hands-on") replaced with one specific to the field (camera work plus editing and printing).

## Tests
`npm run check`: all checks passed (notice: 118 field ladders without who_masters yet). `node --test tests/check.test.mjs tests/who-masters.test.mjs`: 37 passing, 0 failures.

## Left for the author
1. **Reference ladders with no can-dos** (drums, guitar, piano, violin, voice): their rungs are exam levels with a summary only. The "Sticking with hard problems" and "Steady under pressure" lines infer practice from the grade (for example "each built by returning to it many times"). This is reasonable but is inference, not rung text; revisit if these ladders gain can-dos.
2. **Weaker matches left as is**: music-composition, Working without a full answer at rung 60 (stating what the music should say) and architecture, Following through at rung 70 (answering site questions accurately) are defensible but loose. Better rungs may exist if the ladders are revised.
3. Every summary ends with the same closing sentence. It meets the rule, but a little variation across the full backfill would read less like a template.
