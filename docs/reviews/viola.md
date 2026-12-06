# Review: Viola 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #694, branch `skills-wave/viola`. Reviewed 6 Dec 2026.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` (20 commits ahead) merged into the branch with a normal merge, no conflicts. `npm run check`: all checks passed (510 ladders). `node site/build.mjs`: passes. `npm test`: the ladder-content tests pass; five site-build tests (app-build, controls, design-system and three homepage/reviewer tests) failed locally because their child `site/build.mjs` was killed (SIGKILL) on a shared, overloaded review machine; the same build passes when run on its own. The `checks` run on GitHub is the gate for merge.
2. **Format and calibration.** Five named rungs, 25 can-dos (5 each), head, hands and heart on every rung, IDs by rung order, every can-do starts with "Can" and is yes/no observable, each with a mentor check. Step sizes are even: open strings, then the first finger pattern and tunes by ear, then alto clef reading and C and D majors, then bowings and G major with the low second finger, then the inner part in a group.
3. **Top rung and counts_toward.** Rung 5 meets Violin and Strings 20 as that reference ladder states it (short first-position pieces in a few keys, clean crossings, simple bowings, a steady pulse from notation, a beginning orchestra seat); rung 30 (more keys, varied bowings, a first shift) is not claimed. Music Performance 0, 10 and 20 are met whole, can-do by can-do as listed in the dossier (checked against the rung files); rung 30 not claimed. Both kept.
4. **Can-do quality.** Genuine head (clef, key signatures, the viola's jobs in a section), hands (open strings, finger patterns, scales, tuning by fifths, bowings) and heart (practice to a plan, honest self-review, helping a newer violist). Viola-specific rather than template filler: the low C string, sizing in inches, alto clef, the inner voice.
5. **Music accuracy.** Viola C a fifth below the violin's G; D string E, F sharp, G and A string B, C sharp, D with the second and third fingers close; C major from the open C to the third finger C on the G string; C natural by the low second finger on the A string; alto clef middle line middle C and first-position range from the open C to D above the staff: all correct.
6. **Voice.** "The learner" throughout; no "kid"/"kids", ages, percentages, hype or Patrol Family words (`npm run check` clean).
7. **Originality.** Highest difflib match against Violin, Cello, String Orchestra Playing, Music Performance and Violin and Strings is 0.68 (Violin, the answering-phrase can-do), below the 0.7 rewrite line. No exam-board text. Spot-checked two sources with curl: Department of Education, Western Australia (states violas run 11 to 15 inches and sizing to avoid discomfort, matching the ladder's summary, which is in First Rungs' own words); Suzuki Association sizing article (curving the hand round the scroll with a bend in the elbow; written for the violin, labelled so).
8. **Icon.** `icon: violin-and-strings`, the field's icon, per brand/ICONS.md (a skill that is the field's natural step shares its picture). ICON-MAP row left as a consolidation follow-up, as in the batch.
9. **Safety.** Parent notes only (`tier: note`): sizing and strain, strings under tension, adult-run acoustic performances, family-kept recordings. No hands-on hazard of the gate kinds; no Safety Gate needed, nothing new for Jordan.

## Links (curl, 6 Dec 2026)
200: ABRSM syllabus PDF, Trinity strings, RCM viola syllabus page, Western Australia strings page, Suzuki Association home, American Viola Society, ASTACAP, Eastman String Players and Health, Philharmonia film, musictheory.net, IMSLP, Coursera, TonalEnergy, The Musician's Way, medici.tv. 403 to automated requests (reused from live ladders, unverified here): Carnegie Hall Link Up, NAfME Ensemble Strand PDF. 404, fixed below: the Suzuki sizing article URL and ASTA's Learn Strings page.

## Fixes made
- Suzuki sizing article moved: URL updated to its current `journalarticle` address and its title corrected to the published one ("One Size Fits All?: Navigating the Physical and Psychological Intricacies of Violin Sizing"), in `ladder.yaml` and rung 1.
- ASTA's Learn Strings page no longer exists (404; the ASTA site lists no student page now). Rung 2's ways-to-learn entry and the source now point to the ASTA home page, retitled; `used_for` says so.

## Held for Jordan
None.

## Follow-ups (consolidation)
- `feeds` back-links on Violin and Strings, String Orchestra Playing and Music Performance; ICON-MAP row `viola,violin-and-strings`.
- The same two dead links (Suzuki sizing article, ASTA Learn Strings) are on live Violin, Cello and String Orchestra Playing; update them there.
