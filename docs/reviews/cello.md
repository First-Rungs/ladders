# Review: Cello 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #634, branch `skills-wave/cello`. Reviewed alongside Violin (#629), Flute (#639), Clarinet (#649) and Trumpet (#652), which share one five-rung shape.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` merged into the branch with a normal merge (it carries the catalog row and the Safety tiers rule, #645). `npm test` (236 pass, 0 fail) and `node site/build.mjs` pass. `npm run check` reports nothing on this ladder after the fixes; its only remaining problems are three untiered safety entries on `ladders/origami/`, from main (#636), outside this branch. Against main the branch changes only `ladders/cello/`, `docs/dossiers/cello.md` and this review.
2. **Format.** Five named rungs, 25 can-dos (5 on each), head, hands and heart on every rung, IDs by rung order, every can-do starts with "Can", yes/no observable, with a mentor check. Required headings present; 3 or more kinds of ways to learn on every rung.
3. **Voice.** "The learner" throughout; no kid or kids, ages, percentages, exclamation marks, hype or Patrol Family words.
4. **Sources.** `curl` to every cited host was refused by this sandbox's egress proxy (HTTP 403, a policy denial); pages were opened with the web fetch tool instead. Opened: the Suzuki Association sizing article (about the violin only: no viola, cello, endpin or seated check); the RCM Cello Syllabus 2013 product page (Preparatory to ARCT); and, added in review, the Department of Education, Western Australia's instrumental music strings page (cello sizes vary, size to avoid discomfort, "the cello end pin needs to be long enough for the student to sit comfortably", larger instruments as children grow, ask the teacher). Not reopened here and marked unverified, though each is reused from live ladders whose reviews opened it: ABRSM Bowed Strings PDF, Trinity strings page, RCM examinations, Eastman String Players and Health, Suzuki Association home, ASTA Learn Strings and ASTACAP, NAfME Ensemble Strand PDF, Carnegie Hall Link Up, Philharmonia film, musictheory.net, IMSLP, Edinburgh Coursera course, TonalEnergy, The Musician's Way, medici.tv, Juilliard on YouTube.
5. **Originality.** No exam-board or merit badge text. Rung 1 and rung 5 can-dos followed String Orchestra Playing's wording closely (as on Violin); reworded (finding 2).
6. **Automation check.** Sound: tuners and play-along apps are checks on the ear.
7. **Is it cello-specific, or template filler?** Shares Violin's rung shape and seven Music Performance-mapped can-dos, but the instrument content is the cello's own: chair height and endpin stop, the seated size check, the first-position frame (fingers a half step apart, thumb behind the second finger, 1-3-4 fingering), bass clef from the open C to the D above middle C, C, G and D majors, the bass line's role, carrying with the endpin in. 2-hands-3 and 4-hands-3 made cello-specific. Judged not filler.

## Points checked hardest
- **Drafter's flag: sizing sourced only from a violin article (fixed).** Confirmed: the Suzuki article discusses only the violin. A cello-specific teaching-body source is now cited (Western Australia, above) in the sources, the scope's safety line, every sizing safety entry and rung 1's ways to learn; the Suzuki listing is labelled as written for the violin. The seated checks in 1-head-2 (top of the body near the chest, knees on the lower sides, neck by the left shoulder) are standard teaching but not stated by either page; left as a teacher's check and recorded as unverified.
- **counts_toward Violin and Strings 20: kept.** Short first-position pieces in C, G and D majors (3-hands-1, 4-hands-2), string crossings (2-hands-2), separate bows, slurs and staccato (4-hands-1), steady pulse read from notation (3-hands-1, 5-hands-2), a beginning orchestra seat (5-hands-2). Rung 30 (more keys, varied bowings, extensions or a first shift) not claimed. Fallback rung 10 by rung 3.
- **counts_toward Music Performance 20: kept, met whole,** by the same can-do numbers as Violin (0: 2-head-1, 2-hands-2, 2-hands-3, 2-heart-1; 10: 1-head-1, 2-head-1, 1-hands-1/2, 2-hands-2, 1-heart-1; 20: 3-head-1, 3-hands-1, 4-hands-3, 5-hands-1, 3-heart-1). Rung 30 not met.
- **Music accuracy.** C major from the open C with 1, 3 and 4 and G major from the open G in first position: correct. D major on the D and A strings with C sharp by the third finger: correct. Bass clef range from C two ledger lines below to the fourth-finger D on the A string: correct ("just above" the staff is generous, as D4 sits above middle C, but fair).
- **Safety.** The endpin entry (set only when seated, in a stop, pushed in before standing or carrying) is proportionate and cello-specific. All entries are parent notes, as on String Orchestra Playing.

## Findings, ranked
1. **Sizing source (fixed).** See above.
2. **Wording that followed String Orchestra Playing (fixed).** 1-head-1, 1-hands-1 (bow hold), 1-hands-2, 1-heart-1, 5-head-1, 5-hands-2, 5-hands-3, 5-heart-1 reworded in cello-specific words; mappings unchanged.
3. **Shared can-dos made cello-specific (fixed).** 2-hands-3 and 4-hands-3.
4. **Safety tiers (fixed).** All nine entries `tier: note`.

## Fixes made
- `ladders/cello/rungs/*.md`, `ladders/cello/ladder.yaml`: findings 1 to 4.
- `docs/dossiers/cello.md`, `ladders/cello/CHANGELOG.md`: review lines.

## Held for Jordan
None. No Safety Gate needed.

## Follow-ups
- Add `cello` to `feeds` on Violin and Strings, String Orchestra Playing and Music Performance; ICON-MAP row `cello,violin-and-strings`.
- A cello teacher's check of the seated size checks before promotion.

## URLs unverified
The reused links listed in check 4.
