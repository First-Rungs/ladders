# Review: Violin and Strings 0.1.0 (reference field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #441, branch `parallel-06/violin-and-strings`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (138 pass, 0 fail), `npm run check` (all pass, 348 ladders) and `node site/build.mjs` (348 ladders, 2653 rung pages) pass before and after the fixes. The branch changes only `ladders/violin-and-strings/`, `docs/dossiers/violin-and-strings.md`, `icons/violin-and-strings.svg` and this review.
2. **Mirrors Piano, Guitar and Drums and Percussion.** Same `kind: reference`, `size: field`, version 0.1.0, rungs 0 to 100 in tens, `counts_toward: []`, `external_standard` as a list (three standards) with `level_mapping`, a `credential_crosswalk`, and light rung pages: every one of the eleven pages has Summary, Evidence and Safety in the body, credentials and ways to learn in front matter, and no can-dos.
3. **Level-name-only mapping.** Only level names, RQF levels and ABRSM's own degree comparisons appear. Every standard's note says the placement is First Rungs' and a proposal until the issuer or a maintainer confirms. No syllabus, repertoire or marking text was found.
4. **Sources.** Opened: ABRSM Bowed Strings syllabus PDF (violin, viola, cello, double bass; Initial Grade listed for all four; Initial RQF Entry 3, Grades 1 to 3 Level 1, 4 and 5 Level 2, 6 to 8 Level 3; valid from 2024 until further notice); ABRSM LRSM and FRSM specification (strings subjects violin, viola, cello, double bass, guitar, harp; LRSM RQF 6 likened to the final year of an undergraduate degree, FRSM RQF 7 likened to a master's; ARSM not listed by instrument); ABRSM diplomas page (ARSM 4, LRSM 6, FRSM 7; ARSM not by instrument); RCM Violin Syllabus 2021 and Cello Syllabus 2013 product pages (both Preparatory to ARCT); RCM USA Guide to Examinations (Preparatory, Levels 1 to 10, ARCT; Level 5 theory, Level 9 history and harmony; no instrument named); Trinity strings page (violin, Scottish traditional fiddle, viola, cello, double bass, harp; Initial to Grade 8; no RQF level; no diplomas); Northwestern MM String Performance (matches the dossier exactly: 18 units, six of applied study, major ensemble all six quarters, chamber music, orchestral repertoire, pedagogy, Introduction to Music Research, two recitals for violin, cello and double bass and one for viola, theory diagnostic); ASTA home page (names ASTACAP); Suzuki Association, NAfME audition article, NASM, IMSLP, musictheory.net, Open Music Theory, both Coursera courses (labels accurate) and Scouting America's Music merit badge page (all load). The RCM examinations page loads but shows only navigation, as on Guitar.
5. **Calibration.** Identical, rung for rung, to Piano and Guitar: ABRSM Initial 10, Grades 1 and 2 at 20, 3 at 30, 4 and 5 at 40, 6 and 7 at 50, 8 at 60, ARSM 70 (flagged unconfirmed), LRSM 80, FRSM 90 reaching 100; RCM Preparatory 10, two levels per rung (Levels 1 and 2 at 20 up to 9 and 10 at 60), ARCT 70; Trinity Initial to Grade 8 in step with ABRSM, the RQF assumption flagged. Credential crosswalk matches Music Performance and Guitar: Music merit badge 30, bachelor's in performance 80, FRSM 90 (with the same Calibration note on Music Performance's 100), master's 100 with Northwestern as the example. 100 is the master's graduate, the level of a highly capable 24-year-old. Rungs 0 to 30 step one or two graded levels at a time, kept in line with the other instrument ladders.
6. **`feeds`.** `[music-performance, music-reading]`. Piano and Guitar both feed `music-reading` (Drums and Percussion does not); the bowed strings exams test sight-reading from staff notation, as piano and guitar do, and `music-reading` is a live ladder. Kept.
7. **Voice.** "The learner" throughout; no kid or kids, ages, percentages, exclamation marks, hype or Patrol Family words. The Music merit badge is cited as Scouting America's.
8. **Safety.** No can-dos, so no `safety:` entries and no Safety Gate. Every rung page carries the same notes: instrument and bow sized to fit, balanced posture and relaxed hold checked by a teacher, short sessions with rests, rest sore fingertips, strings under tension (tune slowly, never past pitch, face and eyes clear of strings and bridge, an adult changes or watches over string changes until the learner is shown), carry a cello or bass in its case, by two where heavy, and stop and tell a teacher about pain. The draft opened no safety source; the review checked the posture, rest and pain notes against the Eastman School of Music's "String Players and Health" and Baylor's musicians' health page, which agree. The string-tension notes stay general and safe. Nothing unsafe is suggested.
9. **Automation check.** The why-it-matters names what stays human: shaping sound with the bow, playing in tune and in time with a section, leading from a chair, teaching.
10. **Icon.** `icons/violin-and-strings.svg`: valid SVG, 48 viewBox, ink `#14181F`, 2.25 round stroke, `fill="none"`, a title, one green idea (the bow), f-holes at `.45` opacity, at least 4 units of padding. Rendered at 64 and 24 px beside Guitar, Piano, Music Performance and Drums and Percussion: the waisted body with scroll and the green bow read as a violin and are not confusable with Guitar's round body, soundhole and headstock.

## Points checked hardest
- **Placements against Piano and Guitar.** Every ABRSM, RCM and Trinity level sits on exactly the rung its counterpart has there. ARSM at 70 and Trinity's in-step placement are flagged as assumptions in the notes.
- **Issuer pages.** ABRSM Initial Grade for all four instruments, LRSM and FRSM listing violin, viola, cello and double bass, the RCM violin and cello span (Preparatory to ARCT), and Trinity's four bowed instruments from Initial to Grade 8 are all confirmed.
- **`feeds` music-reading.** Matches the Piano and Guitar pattern; kept.
- **Credential crosswalk and Northwestern.** Matches Music Performance and Guitar; the Northwestern page confirms every claim.
- **Safety source.** Added the Eastman page (see findings).

## Findings, ranked
1. **Safety notes had no source (fixed).** The Eastman School of Music's "String Players and Health" is now in `sources`, the scope says the notes were checked against it, and the dossier and changelog record it. Rung page wording unchanged; it already agrees.
2. **Not fixed, recorded only.** The Music merit badge page does not say whether a bowed string instrument counts; rung 30 follows Music Performance's any-instrument placement, as Drums and Percussion does. RCM viola and double bass, Trinity's string diplomas and ASTACAP are rightly unmapped. String Orchestra Playing, named in the scope, is not yet live (allowed).

## Fixes made
- `ladders/violin-and-strings/ladder.yaml`: Eastman safety source added; scope sentence on Safety.
- `docs/dossiers/violin-and-strings.md`, `ladders/violin-and-strings/CHANGELOG.md`: updated to match.

## Follow-ups
- Before promotion: confirm ABRSM's ARSM for bowed strings and Trinity grade RQF levels from a qualification document; check RCM viola and double bass syllabi and ASTACAP levels.
- Music Performance: the FRSM at 100 there against 90 reaching 100 here, on Piano, Guitar and Drums and Percussion (already a Piano follow-up).

## URLs unverified
- medici.tv (blocked to the review's fetcher; reused from Piano and Guitar).
