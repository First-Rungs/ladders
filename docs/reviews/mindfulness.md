# Review: Mindfulness and Focus 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Parallel batch 03, wave two; uncommitted working tree.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (342 ladders, all checks passed), `node site/build.mjs` (342 ladders, 2611 rung pages) all pass before and after the fixes. `npm run calibration` reports nothing for this ladder (skill ladders are not calibrated there).
2. **Format.** 4 named rungs, 5, 5, 5 and 6 can-dos. Head, hands and heart on every rung. IDs follow rung order (`mindfulness-4-hands-3`). Every can-do starts with "Can", is observable and has a mentor check. Required headings present. No ages, points, percentages, "kid(s)" or Patrol Family idiom; "the learner" throughout, "child" only in the parent-facing safety wording, as VOICE.md allows. No app or company is the subject; the automation check uses "apps, devices and settings" generically.
3. **Rung logic.** Noticing and Breathing, then Body, Feelings and Stress, then Focus Habits and Routines, then Steady Focus and Leading a Practice. Each is a real step: a minute of breathing and four feelings, then a body scan, stress response and a wider emotion vocabulary, then study blocks, sleep routine and a week's log, then choosing a practice, testing a device change and leading a group.
4. **Sources (6 fetches).** Mindful Schools (cited-unopened in the draft): opened; courses and a K-12 curriculum for educators, fees implied, no therapy or religious claims; the ways-to-learn title now says so. NCCIH effectiveness and safety: confirmed (mixed evidence, inconclusive for attention, usually low risk with a minority reporting negative effects, never replaces or delays care, ask about instructor training). Greater Good Mindfulness Defined: confirmed, including explicit secular framing and the breathing, body scan, walking and loving-kindness practices. CASEL: the URL works but serves a page titled "What Is SEL?" that names the CASEL 5; titles corrected. TeensHealth sleep: confirmed (consistent bed and wake times, devices off an hour before bed). TeensHealth yoga: loads, covers breathing. Unverified this review: APA stress and social media pages, Mindfulness in Schools Project, OpenStax, Learning Scientists, 4-H, 988 Lifeline (all opened by the drafter or reused from reviewed live ladders).
5. **Originality.** Can-dos are First Rungs' own wording; rung 4 deliberately reuses First Rungs' own Psychology 10 text. Nothing copied from sources; no merit badge text or title.
6. **Automation check.** Sound: the learner judges when apps, devices and settings help or hurt, from their own log, and tests one change; timing and blocking tools are allowed, not taught for their own sake.
7. **Icon.** `icons/mindfulness.svg` follows the style (48 grid, ink stroke 2.25, one green idea: the breath wave above a seated figure). Reads at 24 px on the contact sheet; distinct from `yoga` (standing pose with green floor line) and `psychology` (figure with green thought cloud).

## Points checked hardest
- **Counts toward Psychology 10: fully met.** `mindfulness-4-head-1` is word for word `psychology-10-head-1`; `-head-2` is word for word `psychology-10-head-2`; `-hands-1` contains the whole of `psychology-10-hands-1` (slow breathing, body scan or noticing sounds; says what they noticed) and adds choosing one; `-hands-2` contains `psychology-10-hands-2` (week or more, easy or hard, what helped, one pattern) and adds devices and a tested change; `-heart-1` is `psychology-10-heart-1` plus "for themselves or a friend". Both Psychology 10 safety entries are carried on the matching can-dos. Nothing in Psychology 10 is left out.
- **Wave-two wellbeing rule (note 8): met.** No rung diagnoses or treats; every practice entry says it is not a treatment, is optional (eyes open, skip a part, stop any time) and stops with a trusted adult if it brings distress. Referral is clear on every rung: pediatrician or family doctor, school counselor, licensed mental health professional, 988 by call or text (including about someone else), 911 for immediate danger. Framing is secular (scope and the group can-do say so; Greater Good confirms the secular framing). No app is named as a subject.
- **Safety-entry form: matches.** The wellbeing sentence block is identical to `ladders/psychology` rung 10 and `ladders/memory-techniques`; added context lines come before it, as Memory Techniques does.
- **Rung 4 group practice and the supervising adult: fixed.** The draft put the supervising-adult requirement only in the safety entry; the can-do text said "their family, class or team" with no adult, so a mentor could confirm it without one. The can-do now reads "their family, or a class or team with a supervising adult present", and the mentor check asks that an adult was present for any group outside the family. With that, leading a few minutes of optional practice is a fair top for this level.
- **Safety Gate: none needed.** No physical hazard; the entries follow the approved Psychology 10 wellbeing pattern. I agree with the drafter's option: no Safety Gate, approved wellbeing pattern.

## Findings, ranked
1. **Supervising adult for groups outside the family was not in the can-do or mentor check (fixed).**
2. **"anyones counselor" typo in the rung 4 safety entry, YAML and body (fixed).**
3. **Mindful Schools cited-unopened (fixed).** Opened; title now notes it is for educators and mostly paid.
4. **CASEL page title misstated (fixed)** in the rung 2 ways-to-learn title, `sources` and the dossier.
5. **Changelog rung list ambiguous** because a rung name contains commas (fixed with semicolons).
6. **Spelling (minor, not changed).** "behaviour", "maths" follow the live Psychology wording; leave for Brand.

## Fixes made
- `ladders/mindfulness/rungs/steady-focus.md`: group-practice can-do and mentor check require a supervising adult outside the family; "anyone's" fixed; Mindful Schools title.
- `ladders/mindfulness/rungs/body-feelings-and-stress.md`: CASEL title.
- `ladders/mindfulness/ladder.yaml`: CASEL source title; Mindful Schools note (opened by the review).
- `ladders/mindfulness/CHANGELOG.md`: rung list punctuation.
- `docs/dossiers/mindfulness.md`: Mindful Schools opened, CASEL page title, the supervising-adult move noted.

## Ready to merge
Yes, as a Draft. No Safety Gate; nothing open for Jordan.
