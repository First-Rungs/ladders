# Review: Double Bass 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #697, branch `skills-wave/double-bass`. Reviewed 6 Dec 2026.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` (20 commits ahead) merged in with a normal merge, no conflicts. `npm run check`: all checks passed (511 ladders). `node site/build.mjs`: passes. `npm test` ladder-content tests pass; the site-build tests that spawn their own build were killed (SIGKILL) on a shared, overloaded review machine, as on Viola (#694); the GitHub `checks` run gates the merge.
2. **Format and calibration.** Five named rungs, 25 can-dos (5 each), head, hands and heart on every rung, IDs by rung order, every can-do starts with "Can", yes/no observable, mentor checks present. Even steps: open strings and stance, the first-position frame and pizzicato, bass clef and G major, bowing with D major and a first walking line, then a part in an orchestra or jazz band.
3. **Top rung and counts_toward.** Rung 5 meets Violin and Strings 20 as stated there (short first-position pieces in a few keys from notation, simple bowings, a beginning ensemble seat; D major's one shift is a small step past first position and does not reach rung 30's breadth of keys and bowings). Music Performance 0 to 20 met whole by the dossier's can-do list; rung 30 not claimed. Both kept.
4. **Can-do quality.** Genuine head (fourths tuning and the octave transposition, key signatures, the bass's job in a group), hands (endpin and stance, the 1-2-4 frame, arco and pizzicato changes, scales, a plucked walking line) and heart (practice plan, carrying the basses together, helping a newer bassist). Bass-specific throughout, not template filler.
5. **Music accuracy.** Tuned in fourths unlike the other bowed strings; sounds an octave below written; written open E on the first ledger line below the bass staff to B above the top line; D string E and F sharp, G string A and B with first and fourth a whole step apart; G major from the fourth finger G in half position on the E string; D major with one shift on the G string to third position for C sharp and D (Simandl). All correct.
6. **Voice.** "The learner"; no "kid"/"kids" (the NIDCD Noisy Planet URL path is the publisher's own), ages, hype or Patrol Family words.
7. **Originality.** Highest difflib match against Violin, Viola, Cello, String Orchestra Playing, Music Performance, Violin and Strings and Bass Guitar is 0.64 (Violin). No exam-board text. Spot-checked with curl: the RCM Double Bass Syllabus PDF (loads; level names only used) and the ISB Young Bassists page (loads; teacher directory and rental library, as described).
8. **Icon.** `icon: violin-and-strings`, the field's icon, per brand/ICONS.md. ICON-MAP row is a consolidation follow-up.
9. **Safety.** Parent notes only: sizing and strain, carrying and laying the bass down and the endpin, blisters, strings under tension, adult-run performances with amplification set up by adults and hearing, recordings. None is a gate hazard; no Safety Gate, nothing new for Jordan.

## Links (curl, 6 Dec 2026)
200: ABRSM PDF, Trinity strings, RCM double bass syllabus PDF, ISB Young Bassists, Suzuki Association, ASTACAP, Eastman, Philharmonia, musictheory.net, IMSLP, Coursera, TonalEnergy, The Musician's Way, medici.tv. 403 to automated requests (reused from live ladders): Carnegie Hall Link Up, NAfME PDF. Unreachable from this environment (proxy 502), marked unverified: Pacific University string pedagogy manual, NIDCD Noisy Planet (also live on Marching Band and Lawn Care). 404, fixed below: ASTA Learn Strings; Double Bass Blog (Tambroni) article.

## Fixes made
- ASTA Learn Strings (404) replaced in rung 2 and the source with the ASTA home page, retitled; `used_for` says why.
- Tambroni's "Considerations When Teaching Beginners" no longer loads (404; the site's search finds no copy). Removed from rung 1's ways to learn (four kinds remain) and its attribution removed from the sizing safety notes; the source entry stays, marked unverified. The points it supported (standing or a stool of the right height, the teacher choosing French or German bow) are standard teaching and also cited to Pacific University's manual; the can-dos defer to the teacher and stand without it.

## Held for Jordan
None.

## Follow-ups (consolidation)
- `feeds` back-links on Violin and Strings, String Orchestra Playing and Music Performance; ICON-MAP row `double-bass,violin-and-strings`; the RCM double bass syllabus on Violin and Strings.
- A double bass teacher's check of the Pacific University citation before promotion.
