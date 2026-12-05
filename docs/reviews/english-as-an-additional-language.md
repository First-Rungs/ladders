# Review: English as an Additional Language 0.1.0 (reference ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #373, branch `parallel-10/english-as-an-additional-language`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (299 ladders, all pass) and `node site/build.mjs` (299 ladders, 2316 rung pages) pass after the fixes. `api/_ladders.js` is unchanged.
2. **Format, against French and Japanese.** Kind reference, size field, version 0.1.0, status draft, rungs 0 to 100 every 10, no can-dos (so the can-do checks do not apply). Every rung page has a Summary and Evidence, credentials, and three or four ways to learn of at least two kinds. The CEFR and ACTFL blocks match French and Japanese word for word apart from the ladder names, so the shared placement (A1 20, A2 30, B1 40 to 50, B2 60 to 70, C1 80, C2 90 to 100; ACTFL Novice Low and Mid 10, Distinguished 100) is consistent. The ACTFL OPI (Advanced Low, rated 10 to 90 only) and the Middlebury MA (100) sit where they sit on the other language ladders; every Middlebury translation and interpretation track pairs its language with English, so the general program page is the right link. No ages, percentages, points, "kids", Patrol Family words or hype.
3. **Cambridge English Qualifications.** The Cambridge page (opened) lists Pre A1 Starters, A1 Movers, A2 Flyers, A2 Key, B1 Preliminary, B2 First, C1 Advanced and C2 Proficiency, each targeting the CEFR level in its name, with for Schools versions of Key, Preliminary and First. The ladder states these correctly. Pre A1 at rung 10 and the B1 and B2 splits are labelled as First Rungs' placement in the mapping notes.
4. **TOEFL iBT 1 to 6 scale.** The ETS comparison page (opened) gives bands 1 to 6 in half bands for the total and for each section, with the same CEFR mapping for each: 1 to 1.5 A1, 2 to 2.5 A2, 3 to 3.5 B1, 4 to 4.5 B2, 5 to 5.5 C1, 6 C2. The ladder matches exactly. Using the half band to set the lower or upper B1 and B2 rung is labelled as First Rungs' placement, not ETS's, in the standard note and on each mapping row.
5. **WIDA in scope.** Naming WIDA and ACCESS for ELLs is right, since many US school English learners meet them first. The draft said they "describe academic English at school and are not placed here", which could read as dismissive, and the dossier claimed they have no published link to the CEFR or ACTFL, which this review could not check. Both now say that WIDA describes the English school subjects ask for, on its own scale and for its own purpose, so its levels are not converted to rungs (finding 3).
6. **Ways to learn.** USA Learns (free adult English courses, Sacramento County Office of Education), the British Council's LearnEnglish (free resources for children, teens and adults, with paid options) and VOA Learning English (lessons at three levels, no closure notice) were opened and are as described. learnersdictionary.com now serves the Britannica Dictionary, not a Merriam-Webster title (finding 1). Anki, Purdue OWL, Project Gutenberg and the Middlebury page are already live on other ladders.
7. **Originality.** Only level names, band numbers and links appear. Rung summaries are short and in First Rungs' own words.
8. **Safety.** None needed. Language exchange is not asked for at any rung; the English Conversation skill ladder carries that question.
9. **Automation.** The why-it-matters text points to judging, correcting and carrying meaning live between languages, as on French and Japanese.
10. **Icon.** Uses the existing `icons/english-as-an-additional-language.svg` (speech bubble with a green "Ab"), already in `brand/ICON-MAP.csv`. Not changed.

## Findings, ranked
1. **Wrong title for the learner's dictionary (fixed).** learnersdictionary.com serves the Britannica Dictionary. Retitled on rungs 0, 20, 40 and 70; the URL works and stays.
2. **Rungs 50 and 70 contradicted the Cambridge split note (fixed).** They gave "a B1 Preliminary pass at the upper end" and "a B2 First pass at the upper end" as evidence, while the mapping says a pass shows the level, not which half. They now say so, as French does for DELF, and the summaries label the upper half as First Rungs' split.
3. **WIDA wording (fixed),** as in check 5.
4. **Rung 100 evidence (fixed).** Added, as on French, that ACTFL's OPI and writing test stop at Superior, so speaking at this rung is shown by the degree or a high ILR rating.
5. **Cambridge certifies some results a level above or below (added to the note).** A strong or weak result can be certified at a neighbouring level; the note now says the certified level places it. This comes from Cambridge's results information, not from the page opened here, so it is unverified in this review and flagged in the dossier for the reviewing teacher.
6. **Calibration note, not changed.** TOEFL's mapping is the same for reading and listening as for speaking and writing, while the shared CEFR placement follows ACTFL's speaking and writing correspondence. Keeping one placement is consistent with the other language ladders.
7. **Unverified:** the WIDA site, the ACTFL pages and PDF, the Council of Europe page, the OPI page and the ILR page (not opened; ACTFL, CEFR, OPI, ILR and Middlebury links are already live on other ladders). The claim that Middlebury Institute translation and interpretation tracks all pair with English is from general knowledge.

## Fixes made
- `ladders/english-as-an-additional-language/ladder.yaml`: WIDA sentence in scope; Cambridge standard note (certified level).
- `ladders/english-as-an-additional-language/rungs/000.md`, `020.md`, `040.md`, `070.md`: dictionary title.
- `ladders/english-as-an-additional-language/rungs/030.md`: A2 Flyers gives a result, not a pass.
- `ladders/english-as-an-additional-language/rungs/050.md`, `070.md`: Cambridge evidence and summary (finding 2).
- `ladders/english-as-an-additional-language/rungs/100.md`: OPI caveat (finding 4).
- `docs/dossiers/english-as-an-additional-language.md`: WIDA and dictionary wording, and a short record of this review.

## Follow-ups
- `catalog/reference-standards.csv`: add rows for the Cambridge English Qualifications and the TOEFL iBT 1 to 6 scale, both opened in this review.
- `catalog/institutions.csv`: add Cambridge University Press & Assessment, ETS and WIDA if missing.
- IELTS (its publisher publishes a CEFR alignment) could join in a later version.

## Ready to merge
Yes, as a Draft. There is no Safety Gate. The only ruling it touches is the pending one on what a reference rung page holds, which it shares with the other language ladders and which does not block the merge.
