# Review: Latin and Greek Word Roots 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #409, branch `parallel-10/latin-roots`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (327 ladders, all pass) and `node site/build.mjs` (327 ladders, 2507 rung pages) pass after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Authored skill ladder with four named rungs (Word Parts, Latin Roots, Greek Roots, Word Histories). Four can-dos per rung, head, hands and heart on every rung, IDs `latin-roots-<order>-<facet>-<n>`, every can-do starts with "Can" and has a mentor check. No ages, percentages or points; "the learner" throughout; no "kid", Patrol Family idiom or hype. Required headings present. Three or more kinds of ways to learn on every rung. `icon: latin-and-classical-greek` shares the parent's existing icon.
3. **Id and name.** `catalog/catalog.csv` has `latin-roots,Latin and Greek Word Roots,skill,authored,Language & communication,latin-and-classical-greek;reading`. The ladder's id and name match the row exactly.
4. **Calibration and counts_toward.** The rungs are real steps: prefixes and suffixes, then Latin roots with context and word webs, then Greek roots in science and maths with Greek and Latin pairs, then word histories, etymology dictionaries and root-based glossaries. Latin and Classical Greek rung 0 asks the learner to point out Latin or Greek around them, copy a short motto or a few Greek letters, and ask what an old word means instead of skipping it. This ladder meets all three: every rung finds Latin and Greek inside English words, rung 3 hands-2 writes Greek roots in Greek letters, and rung 1 heart-1 stops at a long word instead of skipping it. Rung 5 asks for Latin words, a Latin greeting and Greek letter names, which are not taught here. Rung 15 has a derivatives can-do this ladder meets well, but also asks for Latin endings and reading an adapted story, so it is rightly not claimed. Reading's rungs ask for whole books, fluency and comprehension; only one Reading 20 can-do (meaning from the sentence around a word) overlaps, so Reading belongs under `feeds`, not `counts_toward`, as the draft has it. `next` on the top rung points to Latin and Classical Greek 5, matching Greek and Roman Mythology.
5. **Accuracy of roots and examples.** Latin roots port (carry), scrib or script (write), spect (look), dict (say), rupt (break), struct (build), vid or vis (see), aud (hear), ject (throw), mit or miss (send): correct. Greek bio, geo, graph, photo, tele, micro, phon, chron, therm, hydro and -logy: correct. Pairs mono and uni, di and bi, poly and multi, hydro and aqua: correct. βίος (life) and γῆ (earth) are spelled correctly with their accents. Polygon (many angles) and thermometer (heat measure): correct. Photosynthesis is light, together and placing or putting (thesis); the draft said "making" (fixed). Salary: Etymonline gives Anglo-French and Old French salaire from Latin salarium, from sal, salt, and treats the soldiers' salt-money story only as "said to be" (example sharpened, see fixes). Nice: from Latin nescius, not knowing, through Old French nice, silly; a standard example of meaning shift (not opened here, but well established).
6. **Safety.** No physical risk; no Safety Gate needed.
7. **Automation check.** Sound. Any dictionary or AI tool gives an origin at once; the can-dos ask the learner to work meanings out first, check guesses, know when roots mislead, explain histories in their own words and build a glossary for real study.
8. **Sources and links.** Six pages opened: the NJCL exam address (redirects), the NJCL page it redirects to, the American Classical League exams page, the Reading Rockets article, the TED-Ed lesson and the Etymonline entry for salary. Merriam-Webster, Logeion and Classics for All were not opened (unverified here; Logeion and Classics for All are already live on Latin and Classical Greek).
9. **Originality.** Can-dos, summaries and bodies are in First Rungs' own words. The common prefix and suffix examples (un-, re-, pre-, -able, -ful, -less) also appear in the Reading Rockets tables, but they are the standard first affixes taught everywhere, not copied text. No merit badge or program title is used as First Rungs' own.

## Findings, ranked
1. **NJCL exam link dead (fixed).** `https://njcl.org/Online-Exams/National-Classical-Etymology` redirects to a general NJCL page that does not mention the exam. The National Classical Etymology Exam is listed on the American Classical League exams page, which says it tests Latin and Greek derivatives and their use in English. Source and rung 4 link now point there, credited to the American Classical League.
2. **Reading Rockets title wrong (fixed).** The article is "Root Words, Suffixes, and Prefixes" by Elaine K. McEwan, not "Root Words, Roots and Affixes". Corrected in sources and on rungs 1 to 3.
3. **Photosynthesis gloss (fixed).** Greek thesis means a putting or placing, not making; rung 3 What it looks like now says "light, together and putting".
4. **Salary example (fixed).** The draft traced salary "back to the Latin for salt". The link to sal is real, but the salt-money story is uncertain; rung 4 What it looks like now traces it through French to salarium and sal and notes the story is uncertain, which also models the ladder's own point that word stories can mislead.
5. **why_it_matters claim softened (fixed).** "More than half of English words" now reads "well over half of the words in an English dictionary", the form in which the usual estimate is made (counting Latin through French). The Reading Rockets article gives no share, so the claim is general knowledge, not cited.
6. **Not fixed, minor.** Rung 3 head-1 lists -logy among roots; it is a combining form, which is fair at this level. Rung 3 heart-1 (stay calm in front of long technical words) is observable only through the mentor's question; acceptable. Classics for All on rung 2 is about Latin in schools rather than English roots, but is a fair pointer toward the parent field.

## Fixes made
- `ladders/latin-roots/ladder.yaml`: Reading Rockets title and author (finding 2); etymology exam source moved to the American Classical League page (1); why_it_matters wording (5).
- `ladders/latin-roots/rungs/word-parts.md`, `latin-roots.md`: Reading Rockets title (2).
- `ladders/latin-roots/rungs/greek-roots.md`: Reading Rockets title (2); photosynthesis gloss (3).
- `ladders/latin-roots/rungs/word-histories.md`: exam link (1); salary example (4).
- `docs/dossiers/latin-roots.md`: source title, pages opened in review, exam link note.

## Follow-ups
- Back-links for the consolidation pass: add `latin-roots` to `related_ladders` on Reading and Latin and Classical Greek.
- ICON-MAP row for the consolidation pass: `latin-roots,latin-and-classical-greek`.
- Ruling already pending from Greek and Roman Mythology: "May a skill ladder count toward a second field rung that its top rung meets in part, or only toward rungs it fully meets?" Here the partial fits are Latin and Classical Greek 15 (derivatives) and Reading 20 (meaning from context).

## Ready to merge
Yes, as a Draft. No Safety Gate.
