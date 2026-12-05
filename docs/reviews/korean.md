# Review: Korean 0.1.0 (reference ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #355, branch `parallel-10/korean`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (283 ladders, all pass) and `node site/build.mjs` (283 ladders, 2237 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format, against Japanese and Mandarin Chinese.** Kind reference, size field, version 0.1.0, status draft, rungs 0 to 100 every 10, no can-dos (so the can-do checks do not apply). Every rung page has a Summary and Evidence, credentials and three or four ways to learn of at least two kinds. The CEFR and ACTFL blocks match Japanese word for word apart from the ladder names, so the shared placement (A1 20, A2 30, B1 40 to 50, B2 60 to 70, C1 80, C2 90 to 100; ACTFL Distinguished 100) is consistent. Seal of Biliteracy (about 40), ACTFL OPI (Advanced Low, rated 10 to 90 only) and the Middlebury MA (100) sit where they sit on the other language ladders. No ages, percentages, points, "kids", Patrol Family words or hype.
3. **TOPIK facts.** TOPIK I tests listening and reading and awards level 1 or 2; TOPIK II tests listening, writing and reading and awards levels 3 to 6, each by total score; the publisher is the National Institute for International Education under Korea's Ministry of Education. All of this matches what is widely published about the test. topik.go.kr was tried once and returned an empty page, so it is unverified here. TOPIK also runs a separate speaking test; the draft said TOPIK places no speaking, which is true of TOPIK I and II but incomplete, so the note now says the speaking test is not placed on this draft (finding 2).
4. **TOPIK placement.** TOPIK publishes no CEFR or ACTFL link, and the standard note says the placement is First Rungs' own judgment, as HSK does on Mandarin Chinese. Level 1 at 20, 2 at 30, 3 at 40, 4 at 50, 5 at 60 to 70 and 6 at 80 is reasonable and cautious: unofficial charts often put levels 4 to 6 a half-step higher, which the dossier flags for the reviewing Korean teacher. The crosswalk note now says "First Rungs' placement" as well (finding 3).
5. **No AP Korean exam.** True. College Board offers no AP Korean course or exam, so leaving AP out (unlike Japanese and Mandarin Chinese) is right.
6. **Sources and ways to learn.** Opened: the King Sejong Institute Foundation site (a public institution that supports the King Sejong Institutes abroad and runs an online King Sejong Institute; the title "classes and online learning" fits), KRDict (the National Institute of Korean Language's learners' dictionary, with a Korean-English edition at the linked page), and the Middlebury Korean track (Translation, Translation and Interpretation, Conference Interpretation). talktomeinkorean.com redirects to its courses site, so the brand is live, but "free lessons" could not be confirmed and "free" was dropped (finding 4). ltikorea.or.kr/en/ refused the fetch; LTI Korea (Literature Translation Institute of Korea) is real and the link is not clearly wrong, so it stays, unverified. Not opened: the Talk To Me In Korean YouTube channel, Anki, the Seal of Biliteracy and the OPI page (the last three already live on other ladders).
7. **Originality.** Only level names and links appear. Rung summaries are short and in First Rungs' own words.
8. **Safety.** None needed. Language exchange is not asked for at any rung.
9. **Automation.** The why-it-matters text points to judging, correcting and carrying meaning live between languages, as on the other language ladders.
10. **Icon.** viewBox 48, ink and Rung Green only, `<title>Korean</title>`, one green idea (the Hangul letter ㅎ: short top stroke, long bar, circle), a real script mark as brand/ICONS.md allows. The letter was drawn correctly but sat small in the top of the bubble with a tiny circle at 24 px; it is now larger and centred (finding 1). Checked on a contact sheet beside Japanese, Mandarin Chinese, French, Spanish and the Language & communication family icon: distinct from all of them, and the bars over the circle keep it from reading as a flag.

## Findings, ranked
1. **Icon letter small and high in the bubble (fixed).** Same ㅎ, enlarged and centred so the circle reads at 24 px.
2. **TOPIK speaking test not mentioned (fixed).** The standard note now says the separate TOPIK speaking test is not placed on this draft.
3. **Level 5 split had no way to reach rung 70 (fixed).** Both rung 60 and rung 70 accepted a plain level 5 result, though the result shows only the level. Rung 60 now says upper level 5 is 70; rung 70 asks for an ACTFL Advanced Mid rating, or level 5 with a teacher's placement in the upper half of the level. The crosswalk note says the placement is First Rungs' own.
4. **"Free lessons" for Talk To Me In Korean unverified (fixed).** Titles now read "Talk To Me In Korean (lessons by level)".
5. **Unverified:** topik.go.kr (empty page), LTI Korea (fetch refused), the Talk To Me In Korean YouTube channel. None looks wrong.

## Fixes made
- `ladders/korean/ladder.yaml`: TOPIK standard note (speaking test) and crosswalk note (First Rungs' placement).
- `ladders/korean/rungs/060.md`, `070.md`: level 5 evidence (finding 3).
- `ladders/korean/rungs/000.md`, `010.md`, `020.md`, `030.md`, `040.md`, `060.md`: Talk To Me In Korean title (finding 4).
- `icons/korean.svg`: ㅎ enlarged and centred.
- `docs/dossiers/korean.md`: placement and speaking-test notes, icon note and a short record of this review.

## Follow-ups
- `brand/ICON-MAP.csv`: add `korean,korean` (consolidation pass).
- `catalog/reference-standards.csv`: add or update a TOPIK row (National Institute for International Education; TOPIK I listening and reading, TOPIK II adds writing; separate speaking test).
- `catalog/institutions.csv`: add rows for the National Institute for International Education, the King Sejong Institute Foundation, the National Institute of Korean Language and LTI Korea if missing.

## Ready to merge
Yes, as a Draft. There is no Safety Gate. The only ruling it touches is the pending one on what a reference rung page holds, which it shares with the other language ladders and which does not block the merge.
