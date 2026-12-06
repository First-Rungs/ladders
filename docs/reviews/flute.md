# Review: Flute 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #639, branch `skills-wave/flute`. Reviewed alongside Violin (#629), Cello (#634), Clarinet (#649) and Trumpet (#652), which share one five-rung shape.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` merged into the branch with a normal merge (it carries the catalog row and the Safety tiers rule, #645). `npm test` (236 pass, 0 fail) and `node site/build.mjs` pass. `npm run check` reports nothing on this ladder after the fixes; its only remaining problems are three untiered safety entries on `ladders/origami/`, from main (#636), outside this branch. Against main the branch changes only `ladders/flute/`, `docs/dossiers/flute.md` and this review.
2. **Format.** Five named rungs, 25 can-dos (5 on each), head, hands and heart on every rung, IDs by rung order, every can-do starts with "Can", yes/no observable, with a mentor check. Required headings present; 3 or more kinds of ways to learn on every rung.
3. **Voice.** "The learner" throughout; no kid or kids, ages, percentages, exclamation marks, hype or Patrol Family words.
4. **Sources.** `curl` to every cited host was refused by this sandbox's egress proxy (HTTP 403, a policy denial); pages were opened with the web fetch tool instead. Opened: NFA Young Member Resources (pre-college articles and videos on articulation, posture, practice, tone, tuning, fingering charts; no curved head joint, sizing or care section; no paywall shown, membership terms not stated), as the ladder says; the LSU repository record for Byo, The Woodwinds: Perform, Understand, Teach (Routledge, 2016; no free file); Trinity woodwind page (lists flute and clarinet; the grade range is not stated on that page, so "Initial to Grade 8" rests on Wind and Brass Instruments' review). Not reopened here and marked unverified, though each is reused from live ladders whose reviews opened it: ABRSM woodwind specification, RCM teacher portal flute syllabus, Suzuki Association home, Louisiana Department of Health and Cal Poly hygiene pages, Noisy Planet, NAfME Ensemble Strand, Music for All, musictheory.net, IMSLP, Berklee Coursera course, TonalEnergy, The Musician's Way, medici.tv, Juilliard on YouTube.
5. **Originality.** No exam-board or merit badge text. Rung 5 shared String Orchestra Playing's phrases ("carrying on after a slip without stopping", "set up chair and stand", "stand or bow when the group does", "help a newer player find the place or a fingering"); reworded.
6. **Automation check.** Sound: the tuner checks what the air and head joint do; 4-heart-1 judges an app against the ear.
7. **Is it flute-specific, or template filler?** Seven Music Performance-mapped can-dos are shared in shape with the other four ladders, but the instrument content is the flute's own: the edge-blown sound, the head joint alone, assembly without gripping the keys and alignment, the second octave by faster, focused air, pitch that rises with loudness and is held by air direction, the head joint as the tuning slide, B flat, F and E flat majors (band keys). 2-hands-3 and 4-hands-3 made flute-specific. Judged not filler.

## Points checked hardest
- **Drafter's flag: curved head joint without a teaching-body source.** Confirmed: no such source was found (a review search returned shops, makers and a flute club newsletter; the NFA page does not mention it). Curved head joints for small beginners are common, well-documented practice in makers' catalogues, and the advice is sound, so the note stays, but it now reads as the teacher's call ("if the teacher advises it") in 1-head-2, the scope and every hold safety entry. Unverified by a teaching body.
- **Drafter's flag: rung 4 book is a paid textbook (kept, labelled).** Byo is a teacher's textbook with no free copy; it was listed without a price note on the rung. The listing now says paid, often held by libraries. Rung 4 still has three other kinds (tool, book, video), so it is not load-bearing.
- **counts_toward Wind and Brass 20: kept.** Rung 20 asks for short pieces in a few keys and a modest range, clean tonguing and slurs, steady pulse, clear tone, read from notation. Met: B flat, F and E flat majors in two octaves (3-hands-1, 3-hands-2, 4-hands-2); tonguing and slurs (2-hands-1, 4-hands-1); pulse and reading (3-hands-1, 5-hands-1); a beginning band seat (5-hands-1). Rung 30 (wider range, more keys, longer phrases at Grade 3) not claimed. Fallback rung 10 (Trinity Initial) by rung 3.
- **counts_toward Music Performance 20: kept, met whole** (0: 2-head-1, 2-hands-2, 2-hands-3, 2-heart-1; 10: 1-head-1, 2-head-1, 1-hands-1/2, 2-hands-2, 1-heart-1; 20: 3-head-1, 3-hands-1, 4-hands-3, 5-hands-1, 3-heart-1). Rung 30 not met.
- **Music accuracy.** Sound split on the far edge of the embouchure hole; octave by air speed and focus; flute sharp when loud and flat when soft, steadied by aiming the air; tuning by moving the head joint: all correct. One error in rung 1's example (finding 1).
- **Safety.** Hold, breath, hygiene, hearing in a loud band, adult-run acoustic performances and family-kept recordings: parent notes, as on Recorder and Wind and Brass. No gate needed.

## Findings, ranked
1. **Rung 1 assembly example (fixed).** It held the head joint "by the lip plate end" (the part to keep hands off) and the body "by the barrel" (a clarinet part; a flute has none). Now: the head joint near its open end, clear of the lip plate, and the body by its plain top end above the keys.
2. **Curved head joint (softened).** See above.
3. **Paid textbook label (fixed).** See above.
4. **Wording shared with String Orchestra Playing (fixed).** 5-hands-1, 5-hands-3, 5-heart-1 reworded in flute terms.
5. **Shared can-dos made flute-specific (fixed).** 2-hands-3, 4-hands-3.
6. **Safety tiers (fixed).** All entries `tier: note`.

## Fixes made
- `ladders/flute/rungs/*.md`, `ladders/flute/ladder.yaml`: findings 1 to 6.
- `docs/dossiers/flute.md`, `ladders/flute/CHANGELOG.md`: review lines.

## Held for Jordan
None.

## Follow-ups
- Add `flute` to `feeds` on Wind and Brass Instruments, Marching Band and Music Performance; ICON-MAP row `flute,wind-and-brass`.
- A flute teacher or a teaching body's page for the curved head joint before promotion.

## URLs unverified
The reused links listed in check 4; the curved head joint claim (no teaching-body source).
