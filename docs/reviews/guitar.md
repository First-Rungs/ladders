# Review: Guitar 0.1.0 (reference field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #332, branch `parallel-06/guitar`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (117 pass, 0 fail), `npm run check` (all pass, 257 ladders) and `node site/build.mjs` (257 ladders, 2067 rung pages) pass before and after the fixes. CI (`checks`) passed on the draft commit, so no merge of main was needed. The branch changes only `ladders/guitar/`, `docs/dossiers/guitar.md`, `icons/guitar.svg` and this review.
2. **Mirrors Piano.** Same `kind: reference`, `size: field`, version 0.1.0, rungs 0 to 100 in tens, `counts_toward: []`, `external_standard` as a list of four standards with `level_mapping`, a `credential_crosswalk`, and light rung pages (Summary and Evidence in the body, credentials and ways to learn in front matter, three or four ways to learn, no can-dos, no "What it looks like" or "Not yet"). The closing line of every rung page ("No board's syllabus text is reproduced here") matches Piano's. The only structural difference is quoting style in the rung front matter, which is cosmetic.
3. **Pending reference-rung ruling not pre-empted.** The rung pages follow option B in ops/FOR-JORDAN.md exactly as Piano and Mandarin Chinese already do, and the dossier says the ruling is still pending. Nothing in the ladder claims the ruling is made. The batch line said Guitar "may gain light rung pages after the pending reference ruling"; building them now is consistent with Piano, and if the ruling goes to A both ladders drop their pages together.
4. **Level-name-only mapping.** Only level names, framework levels and the boards' own degree comparisons appear. No syllabus, repertoire or marking text was found. Trinity's "comparable to" became "likened by Trinity to".
5. **Sources.** Opened: RCM's Classical Guitar Syllabus 2018 product page (span Preparatory to ARCT; no LRCM named, so the RCM scale stopping at 70 is right); Trinity Rock & Pop (Initial to Grade 8 plus diplomas; guitar, bass, drums, keyboards, vocals); Trinity Rock & Pop Diplomas (ATCL Level 4, LTCL Level 6, FTCL Level 7, "comparable to" first-year undergraduate, final-year undergraduate and master's performance standards; guitar listed); Trinity Rock & Pop Grades (no RQF level stated); RSL Graded Music Exams (Entry Level 3 Debut and Grades 1 to 8; acoustic, classical and electric guitar; no diplomas mapped, rightly); ABRSM's LRSM and FRSM specification and diplomas page (guitar listed among the string subjects for LRSM and FRSM; DipABRSM withdrawn); Northwestern's MM in Guitar (18 units, two recitals, guitar history and literature, pedagogy, guitar ensemble, music research, theory diagnostic: matches the dossier); Coursera's Guitar for Beginners (Berklee; enroll free, materials and certificate paid); JustinGuitar home page.
6. **Calibration.** Every level sits where Piano and Music Performance's crosswalk put its counterpart: Preparatory, Initial and Debut at 10; Grades 1 and 2 and RCM 1 and 2 at 20; Grade 3 and RCM 3 and 4 at 30; Grades 4 and 5 and RCM 5 and 6 at 40; Grades 6 and 7 and RCM 7 and 8 at 50; Grade 8 and RCM 9 and 10 at 60; ARCT, ARSM and Rock & Pop ATCL at 70; LRSM, Rock & Pop LTCL and a strong BM at 80; FRSM and Rock & Pop FTCL at 90 reaching 100; MM at 100. 100 is the master's graduate, the level of a highly capable 24-year-old. Rungs 0 to 30 step one or two graded levels at a time, as on Piano. `npm run calibration` lists FRSM (90 here and on Piano, 100 on Music Performance) as explained.
7. **Voice.** "The learner" throughout; no kid or kids, ages, percentages, exclamation marks, hype or Patrol Family words. The Music merit badge is cited by its name as Scouting America's, never as First Rungs' own, with "Readiness, not requirement".
8. **Safety.** No can-dos, so nothing to gate. Volume and hearing are left to Electric Guitar, as the batch line expects.
9. **Automation check.** The why-it-matters names what stays human (shaping a live performance, playing with others, arranging, improvising, teaching).
10. **Icon.** `icons/guitar.svg`: 48 viewBox, ink `#14181F`, 2.25 round stroke, `fill="none"`, a title, one green idea (the sound hole).

## Points checked hardest
- **ABRSM guitar diplomas.** Confirmed: ABRSM's LRSM and FRSM specification lists Guitar among its string subjects, so the LRSM and FRSM stay. The ARSM is not listed by instrument in that document; the LRSM and FRSM progress from it, so it is kept, flagged in the note. ABRSM pages for a guitar Initial Grade were not opened; the draft rightly maps none.
- **Trinity Rock & Pop framework levels.** The diploma levels are stated by Trinity. The grades pages state no RQF level, so the grade placements rest on an assumption (in step with ABRSM and Trinity's classical grades on Piano). The note now says so.
- **Placements against Piano and Music Performance.** Identical, rung for rung.
- **Ways to learn.** JustinGuitar's about page replaced with its home page, the more stable entry point. The Berklee course was unopened in the draft; opened here and labelled as partly paid.

## Findings, ranked
1. **Trinity Rock & Pop grade RQF levels assumed, not stated (fixed in the note).** The note now says the grades pages state no framework level and that the in-step placement is First Rungs' assumption.
2. **ABRSM diplomas read from an instrument-wide document (fixed in the note and dossier).** Guitar confirmed for LRSM and FRSM; ARSM and a guitar Initial Grade still to confirm before promotion.
3. **Berklee course unopened and not labelled as partly paid (fixed).** Title on rungs 0, 10 and 20 now reads "free to enroll, some materials and the certificate paid".
4. **JustinGuitar link pointed at the about page (fixed).** Now https://www.justinguitar.com/ on rungs 0 and 10; dossier updated.
5. **Not fixed, recorded only: Music merit badge calibration mismatch.** `npm run calibration` flags it unexplained: Music Composition places the badge at 20 (its composing option only), Music Performance and Guitar at 30. Music Composition's note explains the split, but the tool does not see it as explained. Belongs to Music Composition or the calibration tool, not this ladder.
6. **Not fixed, minor.** `feeds` names `music-reading` and `songwriting`, which are not live yet (allowed). RSL's professional diplomas are left unmapped, rightly, until named and levelled. RCM has nothing above 70 for guitar (no LRCM), a real gap in the RCM scale.

## Fixes made
- `ladders/guitar/ladder.yaml`: Trinity Rock & Pop note (grade framework levels assumed); ABRSM note (guitar confirmed for LRSM and FRSM; ARSM and Initial Grade to confirm).
- `ladders/guitar/rungs/000.md`, `010.md`: JustinGuitar link to the home page; Berklee course labelled.
- `ladders/guitar/rungs/020.md`: Berklee course labelled.
- `docs/dossiers/guitar.md`: ways to learn, ABRSM and sources list updated to match.

## Follow-ups
- Music Composition or `tools/calibration`: the Music merit badge at 20 (composition option) against 30 (Music Performance, Guitar) shows as unexplained.
- Music Performance: the FRSM at 100 there against 90 reaching 100 here and on Piano (already a Piano follow-up).
- Before promotion: confirm ABRSM's guitar ARSM and any guitar Initial Grade, and Trinity Rock & Pop grade RQF levels from a Trinity qualification document.

## URLs unverified
- Scouting America Music merit badge, NASM, NAfME, IMSLP, musictheory.net, Open Music Theory, Coursera Edinburgh and Develop Your Musicianship, medici.tv, the RCM USA Guide PDF and the ABRSM grades specification PDF: reused from Piano and Music Performance, not reopened in this review.
