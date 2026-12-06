# Review: Violin 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #629, branch `skills-wave/violin`. Reviewed alongside Cello (#634), Flute (#639), Clarinet (#649) and Trumpet (#652), which share one five-rung shape.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` merged into the branch with a normal merge (it carries the catalog row and the new Safety tiers rule, #645). `npm test` (236 pass, 0 fail) and `node site/build.mjs` (483 ladders) pass. `npm run check` reports nothing on this ladder after the fixes; its only remaining problems are three untiered safety entries on `ladders/origami/`, which come from main (#636) and are outside this branch. Against main the branch changes only `ladders/violin/`, `docs/dossiers/violin.md` and this review.
2. **Format.** Five named rungs, 25 can-dos (5 on each), head, hands and heart on every rung, IDs by rung order, every can-do starts with "Can", is yes/no observable and has a mentor check. Required headings present; 3 or more kinds of ways to learn on every rung.
3. **Voice.** "The learner" throughout; no kid or kids, ages, percentages, exclamation marks, hype or Patrol Family words.
4. **Sources.** `curl` to every cited host was refused by this sandbox's egress proxy (HTTP 403, a policy denial), so pages were opened with the web fetch tool instead. Opened: the Suzuki Association sizing article (violin only; the teacher decides; rent while growing; err small; left hand curled round the scroll with the elbow a little bent; shoulder, finger-span and bow-arm checks): confirms 1-head-2 and the sizing note. RCM violin syllabus product page: loads. Not reopened in this review and marked unverified here, though each is reused from live ladders whose reviews opened it: ABRSM Bowed Strings syllabus PDF, Trinity strings page, RCM examinations, Eastman String Players and Health, Suzuki Association home, ASTA Learn Strings and ASTACAP, NAfME Ensemble Strand PDF, Carnegie Hall Link Up, Philharmonia film, musictheory.net, IMSLP, the Edinburgh Coursera course, TonalEnergy, The Musician's Way, medici.tv, The Juilliard School on YouTube.
5. **Originality.** No exam-board, governing-body or merit badge text. Inside First Rungs, the draft's rung 1 and rung 5 can-dos followed String Orchestra Playing's wording closely (the parts list and "rosined bow hair pulls a string", the open-string bow line, the care line, "carrying on after a slip without stopping", "stand or bow when the group does", "help a newer player find the place or a fingering"); the dossier called them "fresh words". Reworded (finding 2).
6. **Automation check.** Sound: tuners and play-along apps are checks on the ear (3-hands-2, 4-heart-1).
7. **Is it violin-specific, or template filler?** The five instrument ladders share one shape, and seven can-dos per ladder (the ones mapped to Music Performance 0 to 20: listening words and rhythm clapping, echo, listening through, practice to a plan, a made-up answer, judging a recording, rehearsal readiness) are near-identical across all five. The rest is genuinely the violin's: the size check, rest and playing position with the violin on the collarbone, the first finger pattern on the A and E strings, treble clef in first position from the open G to the B above the staff, D and A majors then G major, fine tuners and pegs, bow speed, weight and contact point. Two shared can-dos (2-hands-3, 4-hands-3) were made violin-specific. Judged not filler.

## Points checked hardest
- **counts_toward Violin and Strings 20: kept.** Rung 20 asks for short first-position pieces in a few keys, clean string crossings, simple bowings and a steady pulse, read from notation. Met: D, A and G majors (3-hands-1, 4-hands-2); crossings (2-hands-2); separate bows, slurs and staccato (4-hands-1); steady pulse and reading (3-hands-1, 5-hands-2); a beginning orchestra seat as evidence (5-hands-2). Rung 30 (more keys, varied bowings, often a first shift) is rightly not claimed. Same footing as String Orchestra Playing and Recorder. Fallback: rung 10, met by rung 3.
- **counts_toward Music Performance 20: kept, met whole.** Rung 0 by 2-head-1, 2-hands-2, 2-hands-3, 2-heart-1; rung 10 by 1-head-1, 2-head-1, 1-hands-1 and 1-hands-2, 2-hands-2, 1-heart-1; rung 20 by 3-head-1, 3-hands-1, 4-hands-3, 5-hands-1, 3-heart-1. All still hold after the rewording. Rung 30 not met (playback by ear after a few hearings, writing a piece down, legal use of music).
- **Music accuracy.** First finger pattern with 2 and 3 close (high second finger on A and E): correct. First position from the open G to the fourth-finger B on the E string: correct. D and A majors in first position: correct. One error (finding 1).

## Findings, ranked
1. **G major and the low second finger (fixed).** 4-hands-2 said the one-octave G major scale "uses both the high and the low second finger". From the open G string, G major uses only the high second finger (B on the G string, F sharp on the D string); the low second finger (C natural, G natural) appears on the A and E strings. Now: the scale from the open G plus a G major tune on the A and E strings that needs the low second finger; mentor check matched.
2. **Wording that followed String Orchestra Playing (fixed).** 1-head-1, 1-hands-1 (bow hold), 1-hands-2, 1-heart-1, 5-head-1, 5-hands-2, 5-hands-3 and 5-heart-1 reworded in First Rungs' own violin-specific words; meanings and Music Performance mappings unchanged.
3. **Shared can-dos made violin-specific (fixed).** 2-hands-3 (echo on an open string or the A string) and 4-hands-3 (an answer on the A and E strings ending on the home note).
4. **Size-check example (fixed).** Rung 1 "What it looks like" had the arm "stretched under the scroll"; the cited article says the hand curls round the scroll with the elbow a little bent, as 1-head-2 already said.
5. **Safety tiers (fixed).** Main now requires a `tier` on every safety entry. All eight entries (strain and sizing, strings under tension, adult-run acoustic performances, family-kept recordings) are `tier: note`, matching String Orchestra Playing and Recorder.

## Safety
No Safety Gate is needed: posture, rest, strings under tension, performances and recordings are parent notes, as on String Orchestra Playing. Nothing held for Jordan.

## Fixes made
- `ladders/violin/rungs/*.md`: findings 1 to 5.
- `docs/dossiers/violin.md`, `ladders/violin/CHANGELOG.md`: review lines; dossier corrected on the low second finger and on the String Orchestra Playing wording.

## Follow-ups
- Add `violin` to `feeds` on Violin and Strings, String Orchestra Playing and Music Performance; ICON-MAP row `violin,violin-and-strings`.
- Reopen the reused links (unverified here) in the nightly link check.

## URLs unverified
All the reused links listed in check 4 (curl refused by the sandbox proxy; not reopened by web fetch in this review).
