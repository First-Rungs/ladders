# Review: Voice and Singing 0.1.0 (reference field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #442, branch `parallel-06/voice-singing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (138 pass, 0 fail), `npm run check` (all pass, 348 ladders) and `node site/build.mjs` (348 ladders, 2653 rung pages) pass before and after the fixes. The branch changes only `ladders/voice-singing/`, `docs/dossiers/voice-singing.md`, `icons/voice-singing.svg` and this review.
2. **Mirrors Guitar, Piano and Drums and Percussion.** Same `kind: reference`, `size: field`, version 0.1.0, rungs 0 to 100 in tens, `counts_toward: []`, `external_standard` as a list of five standards with `level_mapping`, a `credential_crosswalk`, and light rung pages. Every rung page has Summary, Evidence and Safety; credentials and ways to learn sit in front matter; no can-dos.
3. **Level-name-only mapping.** Only level names, framework levels and the boards' own degree comparisons appear. Every standard's note says the placement is First Rungs' and a proposal until the issuer or a maintainer confirms. No syllabus, song list or marking text was found.
4. **Sources.** Opened: ABRSM Singing Practical Grades specification (eight grades; no Initial Grade mentioned; no RQF level); ABRSM singing Performance Grades syllabus (Grades 1 to 8); ABRSM generic Performance Grades specification (Grades 1 to 3 RQF 1, 4 and 5 RQF 2, 6 to 8 RQF 3); ABRSM About Performance Grades ("Initial Grade: Piano, Bowed Strings and Drum Kit only"); ABRSM diplomas page and LRSM and FRSM specification (Singing listed for LRSM and FRSM, RQF 6 and 7; ARSM RQF 4 with no subject list; Singing for Musical Theatre only as a Grade 8 alternative); RCM Voice Syllabus 2025 (Preparatory, Levels 1 to 10, ARCT in Voice Performer and Teacher, no LRCM, optional popular and musical theater list at every level, theory from Level 5, transposition allowed); Trinity New Singing syllabus (Initial to Grade 8; classical, musical theater, folk, film and contemporary songs; jazz not named; no RQF or singing diploma); Trinity Rock & Pop and Rock & Pop Grades (vocals listed; Initial to Grade 8; no RQF stated); Trinity Rock & Pop Diplomas (vocals listed; ATCL RQF 4, LTCL 6, FTCL 7, comparable to first-year undergraduate, final-year undergraduate and master's performance standards); RSL Graded Music Exams (Vocals and Gospel Vocals; Entry Level 3 (Debut) to Grade 8; professional diplomas only in navigation); Northwestern MM Voice and Opera Performance; NIDCD; the Pressbooks chapter and its book's home page; Scouting America's Music merit badge; Sing Up, teoria.com, musictheory.net, both Coursera courses, Open Music Theory, IMSLP, NAfME, NASM and the RCM examinations page (all load).
5. **Calibration.** Identical, rung for rung, to Guitar, Piano and Drums and Percussion (checked by script): Preparatory, Initial and Debut at 10; Grades 1 and 2 and RCM 1 and 2 at 20; Grade 3 and RCM 3 and 4 at 30; Grades 4 and 5 and RCM 5 and 6 at 40; Grades 6 and 7 and RCM 7 and 8 at 50; Grade 8 and RCM 9 and 10 at 60; ARCT, ARSM and Rock & Pop ATCL at 70; LRSM and Rock & Pop LTCL at 80; FRSM and Rock & Pop FTCL at 90 reaching 100. The crosswalk matches Music Performance and the other instrument ladders: merit badge 30, bachelor's 80, FRSM 90 with the shared Calibration note, master's 100. 100 is the master's graduate, the level of a highly capable 24-year-old. Rungs 0 to 30 are stepped as on the other instrument ladders.
6. **Voice.** "The learner" throughout; no kid or kids, ages, percentages, exclamation marks, hype or Patrol Family words. The merit badge is cited as Scouting America's, with "Readiness, not requirement".
7. **Safety.** No can-dos, so no `safety:` entries and no Safety Gate. Every rung page carries vocal health, no forcing of range or volume, and changing-voice notes, in First Rungs' own words. Nothing unsafe is suggested.
8. **Automation check.** The why-it-matters names what stays human: a story told to a live audience, singing with other musicians, a voice cared for over a career, teaching.
9. **Icon.** `icons/voice-singing.svg`: valid SVG, 48 viewBox, ink `#14181F`, 2.25 round stroke, `fill="none"`, a title, one green idea (the note), shoulders at `.45` opacity. Rendered at 64 and 24 px beside Choir Singing, Music Performance, Theater Acting, Guitar and Piano: a single head in profile with a note reads clearly against Choir Singing's three front-facing figures, even at 24 px.

## Points checked hardest
- **ABRSM has no Initial Grade for singing.** The singing instrument page still refused the fetcher, but ABRSM's About Performance Grades page states that its Initial Grade is for piano, bowed strings and drum kit only. Added as a source.
- **LRSM and FRSM list singing; ARSM unconfirmed.** Confirmed on the diplomas page and the specification. ARSM stays at 70 as on Guitar and Drums and Percussion, flagged unconfirmed in the note, the rung 70 summary and the dossier.
- **RCM voice ARCT.** Confirmed: ARCT in Voice, Performer and Teacher, no LRCM in the syllabus, so the RCM scale stops at 70 (as on Guitar).
- **Trinity Rock & Pop diplomas include vocals.** Confirmed, with the framework levels and comparisons the note gives.
- **Northwestern.** The page confirms 18 units, 6 of applied voice, three terms of diction, opera workshop, a major ensemble for three quarters, pedagogy, music research, a theory diagnostic, and a 45 to 60 minute recital in at least three languages, mostly from memory. The crosswalk's "memorized" is a fair short form.
- **Changing-voice source.** The chapter page names no author, but the book's home page does: Vocal Techniques for the Instrumentalist by Amy Rosine, edited by Sandra Mosteller, New Prairie Press (Kansas State University), CC BY-NC 4.0. A named, university-press open textbook by a voice pedagogue is adequate for these general notes; cited in full rather than replaced. The rung text paraphrases it and copies nothing.
- **Merit badge "when the performing is done by singing".** Supported: the first requirement lets the Scout sing or play. No softening needed.

## Findings, ranked
1. **NIDCD credited for more than it says (fixed).** NIDCD does not mention warm-ups or short practice. The vocal health sentence on all eleven rung pages now credits NIDCD only with water, vocal rest and not singing over noise or while hoarse, and puts the warm-up and short practice in a separate sentence led by a teacher.
2. **Changing-voice source cited without its author (fixed).** Source entry, scope, dossier and changelog now name the book, author, editor, publisher and licence; the rung pages name the book after the changing-voice note.
3. **Trinity Singing described as "classical and jazz" (fixed).** The syllabus page names classical, musical theater, folk and contemporary songs and not jazz; the note, source and dossier are corrected.
4. **ABRSM no-Initial claim rested on silence (fixed).** Now backed by ABRSM's About Performance Grades page.
5. **Not fixed, recorded only.** ABRSM Singing for Musical Theatre and RSL professional diplomas are unmapped (named in scope, allowed). `feeds` and the scope name skill ladders not yet live (allowed).

## Fixes made
- `ladders/voice-singing/rungs/*.md`: vocal health sentence (NIDCD attribution narrowed, warm-up led by a teacher); changing-voice note names its source.
- `ladders/voice-singing/ladder.yaml`: scope source wording; ABRSM note (Initial Grade subjects); Trinity Singing note; new ABRSM About Performance Grades source; NIDCD, Pressbooks and merit badge `used_for`.
- `ladders/voice-singing/CHANGELOG.md`, `docs/dossiers/voice-singing.md`: updated to match.

## Follow-ups
- Before promotion: confirm ABRSM's ARSM for singing and Trinity grade RQF levels from a qualification document.
- Drums and Percussion: ABRSM's About Performance Grades page lists an Initial Grade for Drum Kit, so ABRSM now appears to examine drum kit; that ladder's note says it does not.
- Music Performance: the FRSM at 100 there against 90 reaching 100 on the instrument ladders (existing follow-up).

## URLs unverified
- medici.tv (not fetched; reused from Piano and Guitar).
- Chrome Music Lab (robots.txt could not be read; reused from live ladders).
- ABRSM singing instrument page (refused the fetcher; not cited).
