# Review: German 0.1.0 (reference field ladder)

Reviewed 6 Dec 2026 by an Independent Review run (did not write the draft). PR #776, branch `ladder/german`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Same rungs as French and Spanish.** The CEFR and ACTFL `level_mapping` blocks match French's rung for rung (ACTFL is the spine, Distinguished = 100; CEFR placed through ACTFL's one-way correspondence; B1 and B2 split across 40/50 and 60/70, labelled as First Rungs' split). Rung titles 10 to 90, the light rung page pattern (summary, standards at the rung, evidence, credentials, ways to learn) and the repeated skill-by-skill sentence follow French. No can-dos.
2. **Goethe-Zertifikat.** Checked against goethe.de (exams by level): Start Deutsch 1 and Fit in Deutsch 1 at A1, Goethe-Zertifikat A2 and Fit in Deutsch at A2, B1 and B2 in youth and adult versions, C1, and C2: Großes Deutsches Sprachdiplom. The ladder's names and levels match. Placed where the CEFR level sits.
3. **DSD.** Checked against the KMK page: DSD I (and DSD I PRO) certifies B1; DSD II assesses B2/C1 and serves as proof of German for study in Germany. Matches the ladder.
4. **TestDaF.** The Goethe-Institut London page says TDN 3, 4 and 5 correspond to B2 to C1 and does not split them by level. The ladder labels TDN 3 = lower B2, TDN 4 = upper B2, TDN 5 = C1 as First Rungs' placement within that span, which is honest. The g.a.s.t. levels PDF resolves.
5. **AP German at 60.** The College Board course and exam description (apcentral PDF, read) places the course in ACTFL's Intermediate to Advanced range and calls it about equal to an upper-intermediate college course, the same wording as AP French, Italian and Spanish Language. Rung 60 is consistent with #778.
6. **Not copied.** Summaries are short and in First Rungs' words; no CEFR, ACTFL or Goethe descriptor text found.
7. **Catalog and icon.** `catalog.csv` row updated (standards, priority 1, note); `field-interests.csv`, `field-riasec.csv` and `field-traits.csv` rows use the same six careers and values as French (translators and interpreters, foreign language teachers and so on). `icons/german.svg` is the shared speech bubble with one green mark (ü), in the house style; `brand/ICON-MAP.csv` adds `german,german`.
8. **Links.** KMK, testdaf.de, the TestDaF PDF, Middlebury (German T&I and Language Schools), DWDS, Duden, DW Learn German and the College Board pages return 200. goethe.de returns 403 to curl but was read through a fetch tool.
9. **Voice.** "the learner" throughout; "children" only in the heritage-speaker scope sentence; no "kid", ages, percentages or points; no borrowed brand words. No physical risk, so no safety entries.

## Findings
1. **Rung 0 and rung 100 titles broke the 6 Dec ruling (fixed).** They were "Not started" and "Master level". Now "Before the first words" and "German for translation and interpreting", as on French and Spanish.
2. **Minor, not fixed:** no dossier in `docs/dossiers/` (French has one); TestDaF reports per skill, which the note says. The Goethe "Fit in Deutsch" naming on rung 30 matches the institute's own page.

## Fixes made
- `ladders/german/rungs/000.md`, `100.md`: titles.

## Ready to merge
Yes, as a Draft. Nothing for Jordan.
