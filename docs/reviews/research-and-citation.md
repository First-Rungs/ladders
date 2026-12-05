# Review: Research and Citation 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #147, branch `parallel-10/research-and-citation`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test`, `npm run check` and `node site/build.mjs` pass after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs (Ask and Find, Judge the Source, Notes and Credit, A Research Project), five can-dos each, head, hands and heart on every rung. IDs use the rung order (`research-and-citation-4-heart-1`), as ruled for skill ladders. Every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Required headings present. Ways to learn have three or four distinct kinds on every rung.
3. **Rung logic.** Find sources, then judge them, then take notes and credit them, then carry a whole project and verify every reference. Each is a real step, and the order matches how librarians teach the skill.
4. **Calibration.** History 30 asks for a question history can answer, several primary sources and a source list someone else could follow; Writing 30 asks for a short report in the learner's own words from two or more named sources. Rung 4 fully meets both research can-dos. It reaches into History 40 (lateral reading, a citation for each claim) and touches History 50 (annotated list), so counting toward 30 is conservative and right for a taster; `next` points to History 40 and Writing 40. The dossier's "strong National History Day entrant" overstated the top: History places a finished NHD entry at rung 50. Reworded.
5. **Sources.** Opened: ACRL Framework (six frames; the dossier names five, now said so), Library of Congress Getting Started with Primary Sources (defines primary and secondary sources and walks through observing, reflecting and questioning; supports rung 2), Library of Congress collections (live), American Library Association home page (live, but it offers no tool to find a local library; see fixes), Scholarship merit badge (grades, a principal's note and a short report on school and careers; citing it as a related program only is accurate). Already live in other ladders and not reopened: Civic Online Reasoning, National History Day, the Crash Course Navigating Digital Information playlist (History 040 and 060), MLA Style Center, Purdue OWL, Chicago Manual of Style, Zotero, Open Library. A Library of Congress Ask a Librarian page was tried as a replacement and did not load, so it was not used.
6. **Originality.** Can-dos and bodies are First Rungs' own wording. The ACRL frames and the Library of Congress analysis steps are used as direction only, not restated.
7. **Automation check.** Sound. Rung 4 head-1 asks the learner to verify that every reference, including one an AI tool produced, exists and says what it is cited for; rung 3 heart-1 asks for credit of AI help. Judging sources stays human work.
8. **Safety.** No real risk; no Safety Gate, correctly.
9. **Icon.** `icons/research-and-citation.svg`: a page with text lines and a magnifying glass, the glass in Rung Green (one green idea). 48 viewBox, ink stroke 2.25, round caps, no fills or text, `<title>` set. Rendered at 64 and 24 px beside Journalism, Reading, Scientific Investigation, History, Writing, Oral History and the UI search icon: it reads clearly at 24 px and is not confusable. The page-plus-glass distinguishes it from the bare UI search glass. Its own icon is right, since the skill counts toward several fields and belongs to none.

## Findings, ranked
1. **Rung 1 way to learn misdescribed the ALA home page (fixed).** It said to find a local library through the American Library Association; the home page has no library finder. Title now describes the library service and names ALA accurately.
2. **Rung 4 asked for only one primary source (fixed).** History 30, which this ladder counts toward, asks for several. Now "more than one primary source and several secondary sources".
3. **Rung 2 mentor check was ambiguous (fixed).** A news report can be primary or secondary, so "which is primary" had no single answer. Now a diary entry, a photograph taken at the time and a textbook page.
4. **Dossier overstated the top rung and the ACRL frames (fixed).** See checks 4 and 5.
5. **Repetition (minor, not changed).** Rung 1 head-2 and rung 4 head-2 both concern databases; rung 4 adds searching and filtering one, so it is a real step.
6. **Spelling (minor).** "catalogue", "summarising". No house rule yet; leave for Brand.

## Fixes made
- `ladders/research-and-citation/rungs/ask-and-find.md`: ALA way-to-learn title.
- `ladders/research-and-citation/rungs/judge-the-source.md`: primary/secondary mentor check.
- `ladders/research-and-citation/rungs/a-research-project.md`: more than one primary source.
- `docs/dossiers/research-and-citation.md`: top-rung comparison, ACRL frames, sources opened by the review.

## Follow-ups
- Consolidation pass: add `feeds: [research-and-citation]` or `builds_on` back-links on History and Writing as the Coordinator decides; append `research-and-citation,research-and-citation` to `brand/ICON-MAP.csv`.

## Ready to merge
Yes, as a Draft. No Safety Gate or ruling.
