# Review: Who masters this field, backfill batch "Athletics and food"

Reviewed 6 Dec 2026 by the Independent Review (did not write the batch). Branch `who-masters/backfill-athletics-food`, commit 77011d7 ("Who masters: backfill Athletics and food (21 field ladders)").

**Verdict: PASS WITH FIXES** (12 fixes in 10 ladders)

## Ladders covered (21)
animal-science, aquatics, baking-and-pastry, cheerleading, climbing, crop-farming, culinary-arts, cycling, figure-skating, fitness-and-strength, food-science, gymnastics, horticulture-and-gardening, ice-hockey, livestock-and-ranching, martial-arts, running-and-athletics, skateboarding, skiing-field, snowboarding-field, soccer.

## Checks
1. **Grounding.** All 21 use `method: onet-careers` with `onet_release: "31.0"`. In every ladder, `careers` matches the field's row in `catalog/field-traits.csv` exactly, in the same order (checked by script). Each habit's `work_style` is in the row's `distinctive` or `styles` column. Each ladder leads with at least one distinctive style. Each `habit` name matches the plain name in `catalog/work-styles.csv` for its ID. None needed `authored`.
   - Weaker career fits, accepted because the chosen habits fit the rungs. **soccer** rests on one career (27-2021.00, athletes and sports competitors), which is honest for a ladder that tops out at professional play. **martial-arts** includes police and security guards (33-3051.00, 33-9032.00), which fit the self-defense strand. **climbing** includes wind turbine technicians and tree trimmers (49-9081.00, 37-3013.00), rope-access work. **skateboarding** includes artists and photographers (27-1021.00, 27-4031.00), which fit the sport's creative side. **figure-skating** and **gymnastics** are reference ladders whose rungs give level descriptions only, so their `how_it_grows` lines can only point to what each level summary says; checked against those summaries.
2. **Accuracy.** Every cited rung exists in the ladder's `rungs:` list (checked by script). I then read the can-dos, or for reference ladders the level summary, of every cited rung. Most claims are exact; overstated ones are fixed below.
3. **Framing.** "Tend to" throughout. No "must" and no fixed-gift words. Every summary ends by saying the rungs build the habits.
4. **Voice.** Formal, third person, "the learner". No kid/kids, hype, exclamation marks, Patrol Family words, percentages, ages or copied O*NET text. "A young child" in snowboarding refers to a student the learner teaches, which VOICE.md allows.
5. **Quality.** Summaries are field-specific, except skiing and snowboarding, which were near-identical (fixed). Work values are described correctly everywhere except food-science's "Support" (fixed).
6. **Diff hygiene.** 574 insertions in 21 `ladder.yaml` files, 0 deletions, no other file touched.
7. **Build.** `npm run check` passes ("All checks passed."; notice: 120 field ladders without who_masters yet). `node --test tests/check.test.mjs tests/who-masters.test.mjs`: 37 pass, 0 fail, before and after the fixes.

## Fixes applied
1. **food-science, summary.** It said the work rewards "the support of a well-run lab or team". O*NET Support means an employer that backs its workers, so the text now says "an employer that backs its staff with sound training and practices".
2. **food-science, Honesty in the work.** Changed "labelling" to "labeling" to match the ladder's own spelling.
3. **skiing-field, summary.** It matched snowboarding-field almost word for word. Rewritten around what is specific to skiing: the slowest skier at junctions, bumps, ice and crud, and decisions with touring partners.
4. **snowboarding-field, summary.** Rewritten around what is specific to snowboarding: first-timers who are cold or scared, park features, riding switch, and teaching.
5. **culinary-arts, Starting without being asked.** Rung 10 only asks the learner to wash up and wipe down; it does not say "without being asked". Replaced with rung 60 (reads the ticket rail and says what to start next). Rung 70 stays.
6. **horticulture-and-gardening, Trying new ways.** Rung 40 propagation follows set methods; it does not try a new way. Now cites rung 70 (fair trial of two varieties or methods) and rung 90 (designs and measures a long-term soil and pest program).
7. **fitness-and-strength, Being straightforward.** Rung 60 asks the learner to explain a trainer's scope of practice and refer clients, not to "tell a client plainly". The text now says the learner explains where a trainer's work ends and refers a client on.
8. **cheerleading, Staying positive under pressure.** Accepting the judges' results with respect is sportsmanship, not optimism. Rung 30 now cites managing nerves before a performance; rung 20 wording now follows its can-do.
9. **gymnastics, Staying positive under pressure.** The rung 30 summary says only that the learner has a season of meets behind them. The line no longer says that this "means" putting a missed skill aside; it now says each meet gives practice in doing so.
10. **gymnastics, Working well with others.** The rung 50 summary says the learner "could begin to help" with beginners' classes. The line said "can help" and now says "could begin to help".
11. **figure-skating, Staying positive under pressure.** "Falls come often" at rung 30 was not in the rung text. The line now cites rung 10's safe falls and the first jumps at rungs 25 and 30.
12. **martial-arts, Keeping composure.** Changed "after a point or a stop" to "no anger and no extra force after a stop". This follows the can-do without using the word "point".

## For the author
- Accepted as is, though thinner: in livestock-and-ranching, the rung 40 line under "Working without a full answer" (calling the veterinarian early) is closer to caution than to ambiguity, but rung 70's drought plan carries the habit. In crop-farming, rung 60's conservation plan supports "Trying new ways" only loosely; rung 90's on-farm trials carry it.
- Every summary ends with the same sentence, "These habits are built on the rungs, not given." That is the template's closing clause, and it is shared with the other batches. Keep it if a fixed line is wanted; otherwise vary it when the site shows several blocks side by side.
- The ladders mix "centred"/"centered" and "labelling"/"labeling". This is a corpus-wide house-style question, left alone here.
