# Review: Japanese 0.1.0 (reference ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #340, branch `parallel-10/japanese`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (270 ladders, all pass) and `node site/build.mjs` (270 ladders, 2143 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format, against French and Mandarin Chinese.** Kind reference, size field, version 0.1.0, status draft, rungs 0 to 100 every 10, no can-dos (check 8). Every rung page has a Summary and Evidence, credentials and three or four ways to learn of at least two kinds, as on the other reference ladders. The CEFR and ACTFL blocks match French word for word apart from the ladder names, so the shared placement (A1 20, A2 30, B1 40 to 50, B2 60 to 70, C1 80, C2 90 to 100; ACTFL Distinguished 100) is consistent. Seal of Biliteracy (about 40), AP (about 50), ACTFL OPI (Advanced Low, rated 10 to 90 only) and the Middlebury MA (100) sit where they sit on French and Spanish. No ages, percentages, points, "kids", Patrol Family words or hype. "Learners who grow up speaking Japanese" is fine.
3. **JLPT placement.** The Japan Foundation news page (opened) gives, for passing examinees only: N5 80 or more A1; N4 90 or more A2; N3 95 to 103 A2, 104 or more B1; N2 90 to 111 B1, 112 or more B2; N1 100 to 141 B2, 142 or more C1. It says the reference covers the CEFR's linguistic and reception areas (listening and reading), not production or interaction. The ladder's thresholds, levels and wording match this exactly. Each band is placed through the shared CEFR placement; where two JLPT levels share a CEFR level, the higher one takes the upper rung (N2 B1 at 50 above N3 B1 at 40; N1 B2 at 70 above N2 B2 at 60). That rule is sound and is now stated plainly as First Rungs' own (finding 1).
4. **"The JLPT tests no speaking or writing."** True. The Japan Foundation page lists the sections as Language Knowledge (vocabulary and grammar), Reading and Listening, and excludes production. The jlpt.jp site was tried once and was still under maintenance, so the level summaries there are unverified. The claim matches what is widely known about the test.
5. **Accuracy of other claims.** The Middlebury Japanese track exists (MA Translation, MA Translation and Interpretation, MA Conference Interpretation). Irodori is the Japan Foundation's coursebook (Japanese-Language Institute, Urawa; Starter to Pre-Intermediate); the site did not state that it is free, which is widely known but unverified here. The Tadoku free graded readers are real, but the publisher is NPO Tagengo Tadoku, not "NPO Tadoku Supporters" (fixed). The statement that Japanese takes English speakers longer than most languages is widely accepted (it is among the hardest group in US government language training) and stays as written.
6. **Originality.** Only level names, score thresholds and links appear. Rung summaries are short and in First Rungs' own words. No descriptor text is copied.
7. **Safety.** None needed. Language exchange is not asked for at any rung.
8. **Automation.** The why-it-matters text already points to judging, correcting and carrying meaning live between languages, as on French.
9. **Icon.** viewBox 48, ink and Rung Green only, `<title>Japanese</title>`, one green element, reads at 24 px. But the green idea was a plain circle beside two strokes: it did not read as Japanese, and a circle in a frame can read as a national flag, which brand/ICONS.md rules out. Redrawn (finding 2), checked on a contact sheet beside Mandarin Chinese, French, Spanish and the Language & communication family icon. It is distinct from all of them.

## Findings, ranked
1. **JLPT notes did not say plainly enough which placements are ours (fixed).** The note now says that the Japan Foundation sets only the CEFR reference level and that every rung, including the "higher JLPT level takes the upper rung" rule, is First Rungs' placement. The crosswalk note now says the same and lists all four areas tested, with no speaking or writing section.
2. **Icon's green idea was weak and could read as a flag (fixed).** The green mark is now the hiragana の, a real script mark, as Mandarin (中), French (ç) and Spanish (ñ) use.
3. **Wrong publisher name for the Tadoku readers (fixed)** on rungs 30, 40 and 50 and in the dossier.
4. **Calibration note, not changed.** The JLPT reference covers reception only, but the shared CEFR placement follows ACTFL's correspondence for speaking and writing tests. ACTFL's listening and reading correspondence sits lower, so a JLPT result could arguably place a rung or so higher. Keeping the lower placement is cautious and consistent with the other language ladders. The dossier now flags this for the reviewing Japanese teacher.
5. **Unverified:** the jlpt.jp pages (site under maintenance), the NHK World-Japan Easy Japanese page (the fetch was blocked), and Jisho, Anki, NHK News Web Easy, Aozora Bunko, the AP Japanese course page, the Seal of Biliteracy and the OPI page (not opened; Anki, the Seal of Biliteracy and the OPI page are already live on other ladders). None looks wrong.

## Fixes made
- `ladders/japanese/ladder.yaml`: JLPT standard note and crosswalk note (finding 1).
- `ladders/japanese/rungs/030.md`, `040.md`, `050.md`: Tadoku publisher name (finding 3).
- `icons/japanese.svg`: redrawn with a green の (finding 2).
- `docs/dossiers/japanese.md`: Tadoku name, icon description, the reception-only calibration note and a short record of this review.

## Follow-ups
- `brand/ICON-MAP.csv`: add `japanese,japanese` (consolidation pass).
- `catalog/reference-standards.csv`: the JLPT row says "not opened". It could cite the Japan Foundation CEFR reference page, and "Japanese reading and listening" could add vocabulary and grammar.
- `catalog/institutions.csv`: add rows for The Japan Foundation and JEES if missing.

## Ready to merge
Yes, as a Draft. There is no Safety Gate. The only ruling it touches is the pending one on what a reference rung page holds, which it shares with the other language ladders and which does not block the merge.
