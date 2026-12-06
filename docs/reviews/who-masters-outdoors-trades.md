# Review: Who masters backfill, Outdoors and trades

Reviewed by the Independent Review (did not write the change). Branch `who-masters/backfill-outdoors-trades`, commit 1c598fe "Who masters: backfill Outdoors and trades (20 field ladders)".

**Verdict: PASS WITH FIXES**

## Ladders covered (20)
3d-fabrication, animal-training-and-care, automotive-technology, bicycle-mechanics, cabinetmaking-and-furniture, carpentry, conservation-and-natural-resources, electrical-trade, equestrian, fishing-and-angling, forestry, landscaping, outdoor-leadership-and-guiding, paddlesports, plumbing, sailing, seamanship-and-boating, tailoring-and-sewing, welding, wilderness-skills.

## Checks
1. **Grounding.** All 20 use `method: onet-careers` with `onet_release: "31.0"`; each `careers` list matches its row in `catalog/field-traits.csv` exactly, in order (checked by script). Every `work_style` ID comes from the row's `distinctive` or `styles` column, and each habit name matches the ID's plain name in `catalog/work-styles.csv` (landscaping's "Sticking with hard jobs" is a fair rewording of 1.D.1.h). No ladder needed `authored`. Landscaping has only two careers (landscaping workers, tree trimmers) and near-average distinctive styles; both careers describe the ladder honestly, so `onet-careers` stands.
2. **Accuracy.** Every rung cited exists in the ladder's `rungs:` list. Each cited rung was opened and its can-dos compared with the claim; 7 claims were overstated or practised a different habit and were fixed (below).
3. **Framing.** "Tend to" throughout, no "must", no fixed-gift words; every summary ends that the habits are built on the rungs.
4. **Voice.** Third person, "the learner", plain and formal. No kid/kids, hype, exclamation marks, Patrol Family idiom, percentages, points or ages. No O*NET definitions copied.
5. **Quality.** Summaries are field-specific. Work values: "Support" was rendered as "an employer (and crew) that backs safe work" in four trades and as "a well-run shop" or "work customers can rely on" in three others; none describes an employer that backs its workers, and the four trade wordings were near-identical. Paddlesports' summary nearly repeated Outdoor Leadership and Guiding's. Fixed.
6. **Diff hygiene.** Only insertions, all in the 20 `ladder.yaml` files, each block directly after `why_it_matters`; no other file changed.

## Fixes applied (16 fixes in 13 ladders)
Summaries (Support and other work values):
1. 3d-fabrication: "a well-run shop" to "an employer that backs its staff".
2. cabinetmaking-and-furniture: "a well-run shop" to "a shop that stands behind its makers".
3. carpentry: "an employer that stands behind safe work" to "an employer that supports its crews ... and steady, secure work" (Support and Working Conditions).
4. electrical-trade: "an employer and crew that back safe work" to "an employer that backs its electricians with training and fair treatment".
5. plumbing: "an employer that backs safe work" to "an employer that stands behind its workers, the freedom to run one's own jobs and steady, well-paid work".
6. welding: "an employer and crew that back safe work" to "an employer that backs its welders and good working ties with the rest of the crew" (Support and Relationships).
7. seamanship-and-boating: "dependable service" (not a work value) to "an employer that backs its crews ... and good ties with shipmates"; habit wording varied from Sailing's near-identical summary.
8. landscaping: "work that customers can rely on" (not a work value) to "good relations with co-workers and customers and an employer that backs its crews".
9. paddlesports: rewritten so it no longer repeats Outdoor Leadership and Guiding ("stay calm and cheerful when ... turns", same values clause).

Habits (accuracy):
10. animal-training-and-care, Noticing what others need: rung 60 says the learner coaches an owner until the owner can do the exercise at home, not "at the owner's own pace".
11. bicycle-mechanics, Digging deeper: rung 15 finds the cause in the tire, not "reads the cause from the hole in the tube"; second example moved to rung 80 (checks an app or AI diagnosis against the bike).
12. bicycle-mechanics, Sticking with hard problems: rung 30 (finishing a tune-up that passes a check) is not perseverance; replaced by rung 40 (tracking a creak down step by step).
13. cabinetmaking-and-furniture, Setting a high bar: rung 40 (asking for a critique) is Learning from others, not Achievement; replaced by rung 50 (cabinet to set tolerances) and rung 90's check against the standard.
14. conservation-and-natural-resources, Taking the lead: rung 30 (a project planned with a mentor) is not leading; claim kept to rung 90.
15. fishing-and-angling, Honesty in the work: rung 70 has no "refuses a client's illegal request"; now "puts the fishery's health ahead of a client's wish for a catch", which the rung states.
16. landscaping, Thinking before acting: at rung 40 an adult places the 811 request; the learner explains why lines are marked, not "has utility lines marked".

## Build and tests
`npm run check`: all checks passed (notice: 121 field ladders without who_masters yet). `node --test tests/check.test.mjs tests/who-masters.test.mjs`: 37 passing, 0 failures. Both after the fixes.

## Left for the author
1. Several claims are accurate but thin for the habit and could be strengthened in a later pass: Electrical Trade's perseverance at rung 10 (a circuit that works "after one fix"); Sailing's perseverance (rungs 10 and 15 only); Equestrian's Staying positive at rung 50 (taking correction without excuses reads more as composure); Wilderness Skills' Starting without being asked at rung 10 (layering before getting cold).
2. Paddlesports and Outdoor Leadership and Guiding share most careers and habits; if a third outdoors-group ladder (such as Wilderness Skills) is revised, keep its summary distinct from both.
