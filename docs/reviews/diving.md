# Review: Springboard Diving 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #684, branch `skills-wave/diving`, skills wave batch 04, line 2.

**Verdict: PASS** (Draft; the board gates are held for Jordan, as batch 02 held its new gates while the ladders merged as Draft)

## Checks
1. **Build and tests.** `origin/main` merged into the branch with a normal merge. `npm run check` passes locally (all checks passed). Local `npm test` and `node site/build.mjs` runs were killed (SIGKILL) by memory pressure from many parallel jobs on this machine, so the GitHub `checks` run (npm test, check, build) is the record and must be green before landing.
2. **Format.** Five named rungs, 23 can-dos (5, 4, 5, 5, 4), Head, Hands and Heart on every rung, IDs by rung order, every can-do starts with "Can" and is yes/no observable. Required headings and three or more kinds of ways to learn on every rung.
3. **Calibration and step sizes.** Feet-first entries and reading the pool, the deck progression to headfirst entries, first one-metre dives, approach, hurdle and back takeoffs, a first novice or school meet: even steps for a learn-to-dive class. **Top rung, with the Swimming Deep-Water Swimmer entry prerequisite, fully meets Aquatics rung 20** (deep-water swim test and treading from the prerequisite; sizing up the water in 1-head-1 and 2-heart-1; buddy system in 1-heart-1), the reading already used for Snorkeling and Triathlon. Aquatics 30 is not claimed.
4. **Accuracy.** USA Diving's dive groups (forward, back, reverse, inward, twisting) and positions (straight, pike, tuck, free); the sitting, kneeling and standing deck progression; no depth figures stated (the Red Cross notes that standards differ by governing body and local code). Correct.
5. **Voice.** "The learner" throughout; "kids" appears only inside a Red Cross URL. No ages, percentages, hype or Patrol Family words.
6. **Originality.** Spot-checked against the USA Diving athlete and coach membership pages and the NFHS 2025-26 swimming and diving rules page: no shared seven-word run beyond the NFHS page's own title.
7. **Links.** Every URL curled. 200 for all but `cdc.gov/heads-up` (403, bot block; reused from live ladders), marked unverified.
8. **Icon.** `icon: swimming`, the icon Aquatics uses. A distinct diver icon is optional later.
9. **Safety.** Every Hands can-do is a `tier: gate`; the concussion and neck-injury lines are prose. Rungs 1 and 2 (deep water and headfirst entries from the deck) follow the ratified Swimming gates (a lifeguard or qualified adult present; headfirst only into water marked deep enough, watched by an instructor or coach). **Rungs 3 to 5 (springboard and meet) are a new gate** not on the ratified list: held for Jordan in `ops/skills-wave/batch-04.md` and `ops/FOR-JORDAN.md`.

## Fixes made
None to the ladder. This review, the batch 04 entry and the FOR-JORDAN entry.

## Held for Jordan
**Springboard Diving: who opens the board.** Options: (a) approve as written: springboard only in a diving program's pool, board kept to the governing body's standard, a diving coach on deck who teaches, watches and confirms each new dive, no home, hotel or backyard boards; (b) as (a), but a home or community board with a parent present once a diving coach has confirmed rung 3; (c) end the ladder at rung 2 until a diving coach reviews it. Recommendation: (a). Independent Review agrees: residential boards are rarely built or kept to a diving standard, and the risk is neck injury. Recorded in `ops/skills-wave/batch-04.md` and `ops/FOR-JORDAN.md`.

## Follow-ups (consolidation pass)
- `feeds` back-link on Aquatics; ICON-MAP row `diving,swimming`.
- A diving coach to confirm back jumps and back dives belong before a first meet (dossier open question).
