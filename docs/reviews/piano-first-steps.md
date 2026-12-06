# Review: Piano First Steps 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #704, branch `skills-wave/piano-first-steps`. Reviewed 6 Dec 2026.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` merged in with a normal merge, no conflicts. `npm run check`: all checks passed. `node site/build.mjs` passed on the earlier string reviews but was killed for memory (exit 137) twice here, on a shared review machine running several builds at once; the GitHub `checks` run (tests, check and build) gates the merge.
2. **Format and calibration.** Five named rungs, 25 can-dos (5 each), head, hands and heart on every rung, IDs by rung order, every can-do starts with "Can", yes/no observable, mentor checks present. Even steps: the bench, hand shape and five-finger playing; C-position tunes by ear and memory; the grand staff and C and G major hands separately; hands together and the damper pedal; a duet, simple sight-reading and a first recital piece.
3. **Top rung and counts_toward.** Rung 5 meets Piano 20 as that reference ladder states it ("short pieces read from the staff with both hands, first scales and simple sight-reading"); Piano 30 not claimed. Music Performance 0 to 20 met whole by the dossier's can-do list. Both kept.
4. **Can-do quality.** Genuine head (how the action and dampers work, what each pedal does, what makes a piece ready), hands (set-up, finger numbers, scales with thumb crossings, hands together with the tune above, pedal changes, sight-reading, a duet, a recital) and heart (practice to a plan, honest review against an app, listening to and encouraging other performers). Piano-specific, not filler.
5. **Music accuracy.** Grand staff range from C in the bass clef's second space to C in the treble's third space; middle C on a ledger line between staves; RH thumb under the third finger going up and LH third finger over the thumb going up for C and G major; damper pedal changed as each new chord sounds (legato pedalling); primo and secondo. All correct.
6. **Voice.** "The learner"; no "kid"/"kids", ages, hype or Patrol Family words.
7. **Originality.** Highest difflib match against Piano, Music Performance, Keyboarding and the bowed-string skill ladders is 0.63 (Viola's practice-plan can-do). No exam-board or method-book text. Spot-checked with curl: Baylor Piano Basics, "Fundamentals of Piano Technique" (elbows about level with the key surface, distance by reaching the fallboard, sitting tall; the ladder states these in its own words); the ABRSM Performance Grades specification PDF (loads; level names only used).
8. **Icon.** `icon: piano`, the field's icon (ICON-MAP already has `piano,piano`), per brand/ICONS.md. ICON-MAP row `piano-first-steps,piano` is a consolidation follow-up.
9. **Safety.** Parent notes only: bench height and posture, care of the piano (key cover, grand lid and moving left to adults), headphone volume, adult-run performances, family-kept recordings. No gate hazard; no Safety Gate, nothing new for Jordan.

## Links (curl, 6 Dec 2026)
200: Piano Adventures, ABRSM Performance Grades PDF, Hoffman Academy, MTNA Parent and Student Resources, NFMC, RCM examinations, Trinity grade exams, Juilliard on YouTube, musictheory.net, IMSLP, Coursera, TonalEnergy, The Musician's Way, medici.tv. 403 to automated requests (reused from live ladders): Carnegie Hall Link Up, NAfME PDF. 404, fixed: the Baylor Piano Basics `?p=709` link.

## Fixes made
- Baylor Piano Basics: the `?p=709` address returns "Page not found"; replaced with the chapter's permanent address (`/chapter/fundamentals-of-piano-technique/`), which holds the posture and set-up section cited, in `ladder.yaml`, rung 1 and the dossier.

## Held for Jordan
None.

## Follow-ups (consolidation)
- `feeds` back-links on Piano and Music Performance; ICON-MAP row `piano-first-steps,piano`.
