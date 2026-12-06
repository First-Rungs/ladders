# Review: Clarinet 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #649, branch `skills-wave/clarinet`. Reviewed alongside Violin (#629), Cello (#634), Flute (#639) and Trumpet (#652), which share one five-rung shape.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` merged into the branch with a normal merge (it carries the catalog row and the Safety tiers rule, #645). `npm test` (236 pass, 0 fail) and `node site/build.mjs` pass. `npm run check` reports nothing on this ladder after the fixes; its only remaining problems are three untiered safety entries on `ladders/origami/`, from main (#636), outside this branch. Against main the branch changes only `ladders/clarinet/`, `docs/dossiers/clarinet.md` and this review.
2. **Format.** Five named rungs, 25 can-dos (5 on each), head, hands and heart on every rung, IDs by rung order, every can-do starts with "Can", yes/no observable, with a mentor check. Required headings present; 3 or more kinds of ways to learn on every rung.
3. **Voice.** "The learner" throughout; no kid or kids, ages, percentages, exclamation marks, hype or Patrol Family words.
4. **Sources.** `curl` to every cited host was refused by this sandbox's egress proxy (HTTP 403, a policy denial); pages were opened with the web fetch tool instead. Opened: D'Addario, Clarinet Survival Guide (reeds in a guard, not on the mouthpiece; replace worn reeds; swab; mouthpiece in mild soap and lukewarm water; it does not mention cork grease or the bridge key, and the page promotes D'Addario reeds, ligatures and accessories; the draft's "ligature below the vamp" was not found in the page text and is dropped from the source note); Florida International University Bands, Instrument Maintenance (added in review: cork grease on the tenons, twist gently without gripping the keys, press so the bridge key is not bent, swab after playing, take the reed off after playing, no hot water on the mouthpiece; no author named); the LSU repository record for Byo (Routledge, 2016; no free file); RCM Clarinet Syllabus 2014 product page (Preparatory to ARCT); Trinity woodwind page (lists clarinet; grade range not stated on that page). Not reopened here and marked unverified, though each is reused from live ladders whose reviews opened it: ABRSM woodwind specification, RCM examinations, Louisiana Department of Health and Cal Poly hygiene pages, Noisy Planet, NAfME Ensemble Strand, Music for All, musictheory.net, IMSLP, Berklee Coursera course, TonalEnergy, The Musician's Way, medici.tv, Juilliard on YouTube.
5. **Originality.** No exam-board, maker or merit badge text copied. Rung 5 shared String Orchestra Playing's phrases; reworded.
6. **Automation check.** Sound: tuning by the barrel with the tuner as a check; 4-heart-1 judges an app against the ear.
7. **Is it clarinet-specific, or template filler?** Shares the batch's shape and seven Music Performance-mapped can-dos, but its instrument content is its own and the strongest of the wind three: reed, ligature and embouchure, sealed holes, written and concert pitch in B flat, the throat notes, the break and the register key, tuning by the barrel. 2-hands-3 and 4-hands-3 made clarinet-specific. Judged not filler.

## Points checked hardest
- **Drafter's flag: care cites a reed maker (fixed).** A maker's free guide is acceptable as a second check when its facts are confirmed, but it should not be the only source or a way to learn when it sells the products it names. FIU Bands' maintenance guide now carries the assembly and care notes and replaces D'Addario as the rung 1 way to learn; D'Addario stays in `sources` as a maker's second check, labelled.
- **Drafter's flag: rung 4 book is a paid textbook (kept, labelled).** Now labelled paid, often held by libraries; rung 4 has three other kinds.
- **Range and keys (fixed, finding 1).** See below.
- **counts_toward Wind and Brass 20: kept.** Short pieces from notation (3-hands-1, 5-hands-1) in written G, C and F majors (concert F, B flat and E flat, the beginning band's keys), across the break (4-hands-2): a few keys and a modest range; tonguing and slurs (2-hands-1, 4-hands-1); steady pulse and clear tone; a beginning band seat (5-hands-1). Rung 30 (wider range, more keys, longer phrases at Grade 3) not claimed. Fallback rung 10 (Trinity Initial) by rung 3.
- **counts_toward Music Performance 20: kept, met whole** (0: 2-head-1, 2-hands-2, 2-hands-3, 2-heart-1; 10: 1-head-1, 2-head-1, 1-hands-1/2, 2-hands-2, 1-heart-1; 20: 3-head-1, 3-hands-1, 4-hands-3, 5-hands-1, 3-heart-1). Rung 30 not met.
- **Safety.** Thumb and wrist load (strap or cushion if the teacher advises), breath, hygiene, hearing, adult-run acoustic performances and recordings: parent notes, as on Recorder and Wind and Brass. No gate needed.

## Findings, ranked
1. **Rung 3 scale impossible as written (fixed).** "One-octave scales of written C major ... in the low register": from middle C the octave reaches written B and C above the break (clarion notes), and the clarinet has no low C an octave below. Rung 3 now asks for written G major from the G below the staff (all in the low register) and written C major from middle C up to the throat A; rung 4 (which teaches the break) now asks for the full written C major and F major, both of which cross it. Mentor checks, evidence and dossier matched. The ladder still covers written C, G and F majors, as its scope says.
2. **Throat-note keys (fixed).** "Using the side keys" is wrong for the standard fingerings: throat G sharp and A use the G sharp and A keys at the top of the upper joint, and B flat adds the register key to the A key.
3. **Bridge key (fixed).** Assembly said "lifting the ring" on the upper joint; it is pressing the rings that raises the bridge key clear (FIU Bands: press when joining the upper and lower joints).
4. **Maker's guide as the care source and way to learn (fixed).** See above.
5. **Wording shared with String Orchestra Playing (fixed).** 5-hands-1, 5-hands-3, 5-heart-1 reworded in clarinet terms.
6. **Shared can-dos made clarinet-specific (fixed).** 2-hands-3, 4-hands-3.
7. **Paid textbook label and safety tiers (fixed).** All entries `tier: note`.

## Fixes made
- `ladders/clarinet/rungs/*.md`, `ladders/clarinet/ladder.yaml`: findings 1 to 7.
- `docs/dossiers/clarinet.md`, `ladders/clarinet/CHANGELOG.md`: review lines and corrected key and range notes.

## Held for Jordan
None.

## Follow-ups
- Add `clarinet` to `feeds` on Wind and Brass Instruments, Marching Band and Music Performance; ICON-MAP row `clarinet,wind-and-brass`.
- The International Clarinet Association as an institution entry once its pages are opened.

## URLs unverified
The reused links listed in check 4.
