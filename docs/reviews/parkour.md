# Review: Parkour 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/parkour`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (119 pass, 0 fail), `npm run check` (all checks passed, 314 ladders) and `node site/build.mjs` (314 ladders, 2421 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/parkour/`, `docs/dossiers/parkour.md`, `icons/parkour.svg` and this review.
2. **Format.** Four named rungs with 6, 6, 5 and 6 can-dos (23). Head, hands and heart on every rung. Every can-do starts with "Can", is yes/no observable and has a mentor check repeated in the body. IDs use the rung order (`parkour-3-hands-2`). Required headings present; at least three kinds of ways to learn on every rung. Version 1.0.0, status draft, credit to First Rungs. No ages, numeric targets, "kid(s)", Patrol Family idiom, hype words, exclamation marks, dates or named advisers.
3. **Icon.** Own icon: a running figure clearing a low box, the box in the one green accent, faded ground line, `<title>` is the ladder name. Ink and stroke to brand/ICONS.md.
4. **Sources.** Opened with WebFetch:
   - USA Parkour home page: calls itself the premiere parkour insurance provider that insures and certifies, offers a WFPF certification and a database of certified instructors. It does not call itself a governing body. The ladder describes it only as an insurer that lists certified instructors. Confirmed.
   - USA Gymnastics parkour archive: parkour is in the Disciplines menu; coverage is of international freestyle events (FIG World Championships, World Cups, The World Games). No youth levels or national parkour championship shown. Confirmed as a label; one overclaim fixed (below).
   - Parkour Earth home page: the international federation, and in its own words the international governing body, for parkour, freerunning and art du deplacement. Confirmed.
   - Parkour Generations ADAPT tag page: global parkour coach certifications. Confirmed.
   - Parkour UK, Become a coach: Level 1 Assistant and Level 2 Parkour Coach qualifications, with health and safety and safe spotting. Confirmed.
   - CDC activity guidelines and the USA Gymnastics YouTube channel are already cited on live ladders (Fitness and Strength Training, Jump Rope, Tumbling, Trampoline) and count as previously checked.
5. **Originality.** Can-dos and bodies are First Rungs' own words; no syllabus text from any parkour body is reproduced. Move names are the discipline's common vocabulary. No trademarked program presented as First Rungs' own.

## Points checked hardest
- **Fitness and Strength Training rung 10, all six met.** Checked line by line against `ladders/fitness-and-strength/rungs/010.md`: parts of fitness with an activity for each (`parkour-2-head-1`, which also asks for another activity for any part parkour builds less), talk test (`parkour-2-head-2`, the same three bands), steady effort with pacing (`parkour-2-hands-1`, "several minutes", the same bar Jump Rope set), balance on each foot plus a slow leg and shoulder stretch without bouncing (`parkour-2-hands-2`), tiredness versus pain and telling an adult (`parkour-1-heart-1`, near-identical), active by choice and inviting someone (`parkour-4-heart-2`). Same shape as the Jump Rope precedent. Not claiming 15 is right: no hinge, lunge, push-up or plank patterns are taught.
- **Gymnastics rung 5, met; rung 10, rightly not claimed.** Rung 5 asks for rolls, simple balances, swinging and hanging, jumping and landing safely, and following a coach in a group; each has a can-do on rungs 1 and 2. Gymnastics' own scope names Parkour as a planned contributor. Rung 10 is a USA Gymnastics Level 1 on an artistic event; parkour teaches none, and unlike Tumbling and Trampoline it is not a T&T event, so the one-strand precedent does not apply. The drafter's restraint is correct.
- **Governing-body wording.** USA Parkour is never called a governing body; Parkour Earth is called the international federation (its own words). One ambiguity fixed: the rung 4 safety paragraph read as if ADAPT were listed through USA Parkour.
- **Height and the wall run-up.** The knee-high body-relative limit is clear and consistent on all four rungs. The wall run-up is the one exception, padded gym wall only, coach decides readiness, never jumping down. The draft let the learner "climb up to sit or stand" on top; standing on a wall top is height, so it now ends sitting.
- **Outdoor practice.** Sensible to keep: learners will try parkour outside anyway, and rung 4 teaches the rules for choosing a spot. "Public ground" alone missed that many parks, schools and plazas post rules against climbing or parkour; now "where the place's rules allow it".
- **Calibration.** Rung 1 is a first class anyone can start this week; real steps follow (all fours and balance, then precision and vaults, then the gated wall and a linked line). Heart moves from waiting and speaking up, to calm recovery, to refusing dares, to teaching without spotting. Fits wave-two note 3 (counts toward 5 and 10).
- **Automation.** `parkour-4-head-2` asks the learner to judge clips and app suggestions against the ladder's limits. Sound.

## Findings, ranked
1. **Rung 4 credentials overclaimed:** "Parkour competition in the United States runs through USA Gymnastics". Other US parkour competitions exist and the source shows only international events. Reworded.
2. **Wall run-up allowed standing on top of the wall** (height). Now sits only.
3. **Outdoor "public ground"** did not respect posted rules of the place. Fixed in can-do, safety entry and scope.
4. **Gate pattern citation:** the outdoor line cited the Climbing "qualified adult" line, but Climbing defines that adult as certified or checked and the draft allows a parent. The rule is reasonable for coach-cleared, ground-level skills; the citation is corrected to the Fitness and Strength Training rung 10 "adult along near roads or water" entry instead.
5. **ADAPT and USA Parkour run together** in the rung 4 safety paragraph. Separated.

## Fixes made
- `ladders/parkour/rungs/wall-run-ups-and-a-short-line.md`: `parkour-4-hands-1` (sit only), `parkour-4-head-1` and its safety entry (place's rules), safety paragraph (ADAPT and WFPF separated), credentials line. No ID changed.
- `ladders/parkour/ladder.yaml`: scope line on public ground.
- `docs/dossiers/parkour.md`: safety pattern citation corrected; "Changes after Independent Review" section.

## Ready to merge
Yes, as a Draft. The Parkour Safety Gate is held for Jordan (Independent Review agrees with (a), as amended). Follow-ups for the consolidation pass: add `parkour` to `feeds` on `ladders/gymnastics/ladder.yaml` and `ladders/fitness-and-strength/ladder.yaml`; ICON-MAP row `parkour,parkour`; institutions rows for USA Parkour (insurer and instructor certifier, not a governing body), Parkour Earth and Parkour Generations (ADAPT). Status stays `draft` until a certified parkour coach reviews it.
