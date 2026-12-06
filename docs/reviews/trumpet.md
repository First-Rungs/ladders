# Review: Trumpet 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #652, branch `skills-wave/trumpet`. Reviewed alongside Violin (#629), Cello (#634), Flute (#639) and Clarinet (#649), which share one five-rung shape.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` merged into the branch with a normal merge (it carries the catalog row and the Safety tiers rule, #645). `npm test` (236 pass, 0 fail) and `node site/build.mjs` pass. `npm run check` reports nothing on this ladder after the fixes; its only remaining problems are three untiered safety entries on `ladders/origami/`, from main (#636), outside this branch. Against main the branch changes only `ladders/trumpet/`, `docs/dossiers/trumpet.md` and this review.
2. **Format.** Five named rungs, 25 can-dos (5 on each), head, hands and heart on every rung, IDs by rung order, every can-do starts with "Can", yes/no observable, with a mentor check. Required headings present; 3 or more kinds of ways to learn on every rung.
3. **Voice.** "The learner" throughout; no kid or kids, ages, percentages, exclamation marks, hype or Patrol Family words.
4. **Sources.** `curl` to every cited host was refused by this sandbox's egress proxy (HTTP 403, a policy denial); pages were opened with the web fetch tool instead. Opened: PALNI Open Press, Brass Techniques and Pedagogy, 2nd edition (Brian Weidner; CC BY-NC-SA 4.0; chapters on posture, breathing and embouchure, tone on the mouthpiece, instrument care and the trumpet), as the ladder says; International Trumpet Guild resources (student competitions with a division for younger players, conference scholarships, journal pedagogy for members), as the ladder says; RCM Trumpet Syllabus 2013 product page (Preparatory to ARCT). Not reopened here and marked unverified, though each is reused from live ladders whose reviews opened it: ABRSM brass syllabus PDF, Trinity brass page, RCM examinations, Louisiana Department of Health and Cal Poly hygiene pages, the Colgate Oral Health Network lip and soft tissue review, Noisy Planet, NAfME Ensemble Strand, Music for All, musictheory.net, IMSLP, Berklee Coursera course, TonalEnergy, The Musician's Way, medici.tv, Juilliard on YouTube.
5. **Originality.** No exam-board, textbook or merit badge text. Rung 5 shared String Orchestra Playing's phrases; reworded.
6. **Automation check.** Sound: tuning by the main slide with the tuner as a check; 4-heart-1 judges an app against the ear.
7. **Is it trumpet-specific, or template filler?** Shares the batch's shape and seven Music Performance-mapped can-dos, but its instrument content is its own: the buzz on the lips and mouthpiece, light pressure, the hold around the valve casing, a mouthpiece twisted in and never tapped, water key and valve oil, partials on one fingering, written and concert pitch in B flat, the slides for tuning and for the sharp low D, balance against a band a trumpet can cover, the bell away from neighbours. 2-hands-3 and 4-hands-3 made trumpet-specific. Judged not filler.

## Points checked hardest
- **counts_toward Wind and Brass 20: kept.** Short pieces from notation (3-hands-1, 5-hands-1) in written C, F and G majors (concert B flat, E flat and F), a modest range to the top of the staff (4-hands-2); tonguing and slurs, including lip slurs (2-hands-1, 3-hands-2, 4-hands-1); steady pulse and clear tone; a beginning band seat (5-hands-1). Rung 30 (wider range, more keys, longer phrases at Grade 3) not claimed. Fallback rung 10 (Trinity Initial) by rung 3.
- **counts_toward Music Performance 20: kept, met whole** (0: 2-head-1, 2-hands-2, 2-hands-3, 2-heart-1; 10: 1-head-1, 2-head-1, 1-hands-1/2, 2-hands-2, 1-heart-1; 20: 3-head-1, 3-hands-1, 4-hands-3, 5-hands-1, 3-heart-1). Rung 30 not met.
- **Music accuracy.** Open C, G and the C above on one fingering; written C and F majors as concert B flat and E flat; the low D (first and third valves) sharp and lowered by the third valve slide; valves add tubing to lower the note: all correct.
- **Safety.** Lip fatigue and pressure, breath, hygiene, a trumpet's loudness at close range (bell away from ears, a practice mute only if the teacher approves, ringing ears reported), hearing in a band, adult-run acoustic performances and recordings: parent notes, as on Bugling, Recorder and Wind and Brass. No gate needed.

## Findings, ranked
1. **Wording shared with String Orchestra Playing (fixed).** 5-hands-1, 5-hands-3, 5-heart-1 reworded in trumpet terms (a cracked note, the water key and mute ready, which valves to use).
2. **Shared can-dos made trumpet-specific (fixed).** 2-hands-3 and 4-hands-3 (the answer stays within notes the learner plays without strain).
3. **Safety tiers (fixed).** All entries `tier: note`.

## Fixes made
- `ladders/trumpet/rungs/*.md`: findings 1 to 3.
- `docs/dossiers/trumpet.md`, `ladders/trumpet/CHANGELOG.md`: review lines.

## Held for Jordan
None.

## Follow-ups
- Add `trumpet` to `feeds` on Wind and Brass Instruments, Marching Band and Music Performance; ICON-MAP row `trumpet,wind-and-brass`. The parent icon reads as a saxophone; a brass icon is an optional follow-up, as the dossier says.

## URLs unverified
The reused links listed in check 4.
