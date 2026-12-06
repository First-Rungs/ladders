# Review: Music Performance 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #58, branch `ladder/music-performance`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (all ladders pass), `node site/build.mjs` all pass, before and after fixes.
2. **Format.** Eleven rungs, 0 to 100 by tens; 60 can-dos (4 at rung 0, then 5 or 6 per rung, within the 3 to 6 limit); head, hands and heart on every rung. IDs follow `music-performance-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). New ladder, so no base-branch IDs to protect; 1.0.0 is right for a first release. Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "children" or borrowed brand words; no kid data. Founding maintainer credit matches the other ladders. No conflict markers.
3. **Instrument-neutral.** Can-dos say "instrument or voice", "play or sing", "section"; the one keyboard can-do (70, basic progressions at the keyboard) matches NASM's keyboard competency for all professional degrees, so it fairly applies to every instrument. Examples rotate instruments and traditions. Sound.
4. **Links.** 18 non-ABRSM URLs return 200 to curl (RCM, UTA, Musical Chairs, PAMA, MTNA, NATS, Dalcroze, Coursera, The Musician's Way, TonalEnergy, Aspen, Interlochen, Chamber Music America, TED, Suzuki, teoria, MuseScore, IMSLP). abrsm.org and scouting.org answer 403 to scripts; NAfME's All-National page opened through the fetch tool. The Coursera course is Berklee's, as labelled.
5. **Sources spot-checked.**
   - NASM Handbook: the current edition is 2025-26, linked from NASM's handbook page. Same sections as the 2009-10 copy the draft cited: VIII.B common body of knowledge, IX.A.3.c ("A senior recital is essential, and a junior recital is recommended") and XIV.B.6 (performance a third to two-thirds of the master's, at least a third supporting studies, a public culminating recital normally at least sixty minutes as soloist). Source replaced (finding 2).
   - NAfME All-National Honor Ensembles: six ensembles (Symphony Orchestra, Concert Band, Jazz Ensemble, Mixed Choir, Guitar Ensemble, Modern Band); students must first qualify for their state honor ensemble, except guitar and modern band. The draft said "usually after a district or all-state seat"; corrected (finding 1).
   - ABRSM levels: abrsm.org refused scripted requests in this run too, so the levels were not confirmed on ABRSM's own site. Wikipedia's Ofqual/RQF table, re-read here, matches the draft: Grades 1 to 3 at RQF 1, 4 and 5 at 2, 6 to 8 at 3, ARSM at 4 (first year of a bachelor's), LRSM at 6 (bachelor's), FRSM at 7 (master's); DipABRSM has been withdrawn, so leaving it out is right. Confirm on abrsm.org before promotion (finding 4).
   - RCM USA Guide to Examinations: Preparatory, Levels 1 to 10 (with theory and history exams) and the ARCT diploma, confirmed.
6. **Graded exams by name only.** ABRSM and RCM entries carry grade, level and diploma names only; no syllabus, repertoire list or marking text is used. The Music merit badge note paraphrases its topics briefly, in the same way other ladders do; rung 30 can-dos are written fresh.
7. **Originality.** Summaries, can-dos and pages are First Rungs' own wording; no NCAS, NAfME, NASM, UTA or Duquesne text is reused.
8. **Safety.** Hearing protection (musician's earplugs in loud rehearsals) and practice injury (warm-ups, breaks, telling a teacher, a doctor for pain that keeps coming back) are a can-do with a safety entry at 40, and modelled for students at 100. Youth protection for a teen teaching a younger kid (60), minors' recordings (60), and adults teaching kids (80, 100) are present. Amplified gear and stage power at 50 are rung text. No Safety Gate is needed; agreed.
9. **Automation check.** Sound: honest unedited audition recordings (60), judging AI practice and accompaniment tools and never passing off AI sound as live (80), a studio's AI rules (100).
10. **Icon.** `icons/music-performance.svg` meets `brand/ICONS.md`: 48 viewBox, ink 2.25 stroke, round caps, no fills, one green idea (the beams), `<title>` set, recorded in `brand/ICON-MAP.csv`. Contact sheet checked at 64 and 24 px: reads clearly, not confusable with family-arts (palette) or any other icon.

## Points checked hardest
- **ABRSM Grade 8, RCM Level 10 and an all-state seat at 60.** Rung 60 is "ready to audition for a music degree". Grade 8 is the usual minimum for conservatoire entry and the prerequisite for every ABRSM performance diploma; RCM Level 10 is the last level before the ARCT; an all-state seat is a top high school credential. All three fit. RCM Level 10 is often thought a little harder than ABRSM Grade 8, which the ladder already allows for by listing Levels 9 and 10 together and saying Level 10 reads closest. Sound.
- **RCM ARCT in Performance and ABRSM ARSM at 70.** ARSM sits at RQF 4 (first year of a bachelor's), so 70 (the first years of a performance degree) fits; the "65 to 70" note is fine because the `rung` field holds one value. ARCT in Performance is a full diploma recital and is sometimes placed nearer LRSM; 70 is defensible, 75 would also be. Left at 70 as a proposal for an expert reviewer who knows both systems.
- **NAfME All-National at "60 to 70" (fixed to one rung).** PACKET gives each crosswalk entry one `rung`, and the field already held 60, but the note, source line, CHANGELOG and dossier said "60 to 70". Since All-National picks among students who already hold an all-state seat, and rung 70 is college-level study a high schooler has not yet done, it now reads "the top of rung 60" everywhere, with the eligibility rule stated.
- **Rung 100.** A strong MM in performance (NASM XIV.B.6, UTA, Duquesne outcomes), professional-audition-ready, teaching at every stage. A fair reading of "highly capable 24-year-old master"; tenured seats, international prizes and doctorates sit in Beyond 100. Sound.

## Findings, ranked
1. **All-National eligibility misstated and placement given as a range (fixed).** ladder.yaml crosswalk note and source `used_for`, dossier, CHANGELOG.
2. **NASM Handbook cited from a 2009-10 third-party copy (fixed).** Replaced with the current 2025-26 edition on nasm.arts-accredit.org; sections and requirements confirmed unchanged; dossier and source note updated.
3. **ARCT at 70 or 75 (open, for an expert reviewer).** Not blocking.
4. **ABRSM levels not confirmed on abrsm.org (open, minor).** The site refuses scripted requests; Wikipedia's RQF table agrees with the draft. Confirm by hand before promotion beyond Draft.
5. **Icon is the generic music symbol (note for Brand).** Music Composition and Songwriting and Music Reading are in the catalog; their icons must differ clearly from beamed notes (for example a note with a pencil, a staff). Not blocking.

## Fixes made
- `ladders/music-performance/ladder.yaml`: All-National note and source `used_for`; NASM source to the 2025-26 edition; ABRSM source note.
- `docs/dossiers/music-performance.md`: NASM edition, sixty-minute wording, All-National placement and eligibility, sources list.
- `ladders/music-performance/CHANGELOG.md`: All-National placement; review status.

No rulings for Jordan.
