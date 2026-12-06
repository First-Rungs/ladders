# Review: Drums and Percussion 0.1.0 (reference field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #406, branch `parallel-06/drums-and-percussion`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (122 pass, 0 fail), `npm run check` (all pass, 324 ladders) and `node site/build.mjs` (324 ladders, 2490 rung pages) pass before and after the fixes. The branch changes only `ladders/drums-and-percussion/`, `docs/dossiers/drums-and-percussion.md`, `icons/drums-and-percussion.svg` and this review.
2. **Mirrors Guitar and Piano.** Same `kind: reference`, `size: field`, version 0.1.0, rungs 0 to 100 in tens, `counts_toward: []`, `external_standard` as a list of four standards with `level_mapping`, a `credential_crosswalk`, and light rung pages (Summary and Evidence in the body, credentials and ways to learn in front matter, no can-dos). The one addition, a `## Safety` section on every rung page, is allowed by the checker on reference pages. Every rung page has Summary, Evidence and Safety.
3. **Level-name-only mapping.** Only level names, framework levels and the boards' own degree comparisons appear. Every standard's note says the placement is First Rungs' and a proposal until the issuer or a maintainer confirms. No syllabus, repertoire or marking text was found; Trinity's "comparable to" is given as "likened by Trinity to".
4. **Sources.** Opened: Trinity Rock & Pop (guitar, drums, bass, keyboards, vocals; Initial to Grade 8 plus diplomas); Trinity Rock & Pop Grades (drums listed; no RQF level stated); Trinity Rock & Pop Diplomas (drums listed; ATCL RQF 4, LTCL RQF 6, FTCL RQF 7, compared to first-year undergraduate, final-year undergraduate and master's performance standards); Trinity Drum Kit & Percussion (drum kit and percussion with snare drum, timpani and tuned percussion repertoire; Initial to Grade 8; no RQF level, no diplomas named); RSL Graded Music Exams (drums listed; Entry Level 3 (Debut) and Grades 1 to 8; professional diplomas named, rightly not mapped); ABRSM Percussion syllabus PDF (Snare Drum, Timpani, Tuned Percussion, Percussion (Combined), Grades 1 to 8; "Initial Grade not available for percussion"; no drum kit; Grades 1 to 3 RQF 1, 4 and 5 RQF 2, 6 to 8 RQF 3); ABRSM LRSM and FRSM specification and diplomas page (percussion listed for LRSM and FRSM, RQF 6 and 7; ARSM RQF 4 with no instrument list); Northwestern MM in Wind and Percussion Performance (18 units, applied percussion, percussion ensemble, major ensemble every quarter, two recitals, percussion pedagogy or repertoire studies among options, music research, theory diagnostic: matches the dossier); Percussive Arts Society rudiments page; WHO and NIOSH pages; musictheory.net, Open Music Theory, IMSLP, NASM, NAfME, both Coursera courses and Scouting America's Music merit badge page (all load).
5. **Calibration.** Identical, rung for rung, to Guitar and Piano: Initial and Debut at 10; Grades 1 and 2 at 20; Grade 3 at 30; Grades 4 and 5 at 40; Grades 6 and 7 at 50; Grade 8 at 60; ARSM and Rock & Pop ATCL at 70; LRSM and Rock & Pop LTCL at 80; FRSM and Rock & Pop FTCL at 90 reaching 100. Credential crosswalk matches Music Performance and Guitar: Music merit badge 30, bachelor's in performance 80, FRSM 90 (with the same Calibration note Guitar carries for Music Performance's 100), master's 100 with Northwestern as the example. 100 is the master's graduate, the level of a highly capable 24-year-old. Rungs 0 to 30 step one or two graded levels at a time, kept in line with the other instrument ladders.
6. **Voice.** "The learner" throughout; no kid or kids, ages, percentages, exclamation marks, hype or Patrol Family words. The Music merit badge is cited as Scouting America's, with "Readiness, not requirement".
7. **Safety.** No can-dos, so no `safety:` entries and no Safety Gate on this ladder. Every rung page carries hearing notes worded as Audio Production's (loud sound can damage hearing for good; breaks; headphone volume; an adult sets the limit for a younger learner; WHO and NIOSH) plus earplugs at kit practice and in loud rehearsals, and stick, mallet and wrist care (replace cracked sticks and loose mallet heads, reachable setup, warm-up, relaxed grip, stop and tell a teacher on pain). Nothing unsafe is suggested.
8. **Automation check.** The why-it-matters names what stays human: locking in with other players live, shaping the feel, choosing sounds, teaching.
9. **Icon.** `icons/drums-and-percussion.svg`: valid SVG, 48 viewBox, ink `#14181F`, 2.25 round stroke, `fill="none"`, a title, one green idea (the sticks), secondary lugs at `.45` opacity, about 6 units of padding. Rendered at 64 and 24 px beside Music Performance, Guitar, Piano and Bugling: reads as a snare drum with sticks at 24 px and is not confusable with them.

## Points checked hardest
- **Rock & Pop diplomas include drums.** Confirmed on Trinity's diplomas page, with the framework levels and comparisons the note gives.
- **ABRSM percussion.** Confirmed: no Initial Grade, no drum kit, four subjects, RQF levels as stated. LRSM and FRSM list percussion. The ARSM is not listed by instrument in the specification or on the diplomas page, so it stays mapped at 70 as on Guitar and the note now calls it an unconfirmed assumption.
- **Trinity RQF assumptions.** Neither the Rock & Pop grades page nor the Drum Kit & Percussion page states an RQF level; both notes already flag the in-step placement as First Rungs' assumption. Trinity's classical diplomas for percussion are rightly unmapped.
- **Vic Firth link.** Reopened: the page loads but its slider, YouTube and tier links are malformed and no price is stated. Replaced (see findings).
- **Safety wording.** The pages said hearing protection "is taught and checked on the Drum Kit Basics skill ladder", which is not live. Rewritten so it stands alone.

## Findings, ranked
1. **Safety notes depended on Drum Kit Basics being live (fixed).** All eleven rung pages now say "A teacher or mentor shows the learner how to fit earplugs and checks that they are worn." The scope, changelog and dossier say a hearing-protection gate is proposed for Drum Kit Basics, not that it lives there.
2. **Vic Firth rudiments link weak (fixed).** Removed from rungs 0 and 10. Rung 0 now links Berklee's Developing Your Musicianship on Coursera (labelled as partly paid, as on Guitar) and rung 10 musictheory.net, keeping three kinds on each page. Dossier updated.
3. **Percussive Arts Society link overstated (fixed).** The page offers the forty rudiments and a PDF; audio is credited but not playable there. Retitled on rungs 0 to 30 and in sources.
4. **ARSM for percussion unconfirmed (fixed in the note).** The ABRSM note now says it is mapped as on Guitar, an unconfirmed assumption, to confirm before promotion.
5. **Berklee course on rung 40 not labelled as partly paid (fixed).**
6. **Not fixed, recorded only.** The Music merit badge page does not say whether drums count; the rung 30 claim ("earned on drums or percussion") follows Music Performance's any-instrument placement. RSL's professional diplomas and the RCM are unmapped, rightly. `feeds` and the scope name skill ladders not yet live (allowed).

## Fixes made
- `ladders/drums-and-percussion/rungs/*.md`: Safety wording; PAS link title (000 to 030); Vic Firth replaced (000, 010); Berklee labelled (040).
- `ladders/drums-and-percussion/ladder.yaml`: scope (gate proposed for Drum Kit Basics); ABRSM note (ARSM unconfirmed); PAS source used_for.
- `ladders/drums-and-percussion/CHANGELOG.md`, `docs/dossiers/drums-and-percussion.md`: updated to match.

## Follow-ups
- Drum Kit Basics: carry the hearing-protection Safety Gate there, as the batch line expects.
- Before promotion: confirm ABRSM's ARSM for percussion and Trinity grade RQF levels from a qualification document.
- Music Performance: the FRSM at 100 there against 90 reaching 100 here, on Piano and on Guitar (already a Piano follow-up).

## URLs unverified
- medici.tv (blocked to the review's fetcher; reused from Piano and Guitar).
