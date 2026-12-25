# Review: What reaching German 100 opens up (article, draft)

Reviewed 25 Dec 2026 by the Independent Review thread (did not write the article). Pull request #1042, branch `articles/german`. Files: `articles/german.md`, `articles/data/german/*` (`pay.csv`, `growth.csv`, `enrollments.csv`, `charts.json`, `pay.svg`, `growth.svg`, `enrollments.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `npm run check` reports "All checks passed" after the fixes (one standing notice about field ladders without `workforce_entry`, unrelated). `npm test` and `node site/build.mjs` were not rerun; the fixes touch only article text.
2. **Charts against data.** `node tools/article-charts.mjs` reproduced every committed SVG byte for byte (`git status` showed no SVG changes). No CSV was changed by the review. Every CSV value matches the article text and table: pay 79,350 / 72,040 / 60,170 / 50,980; ranges 48,780–107,600 and 37,070–103,660; growth 0 / 0 / +2 / +3.5; jobs, changes and openings as in the table; enrollments 107,870 (1958), 127,015 (1980), 133,594 (1990), 89,013 (1998), 95,613 (2009), 80,594 (2016), 53,543 (2021).
3. **Format.** Follows the house article shape: draft banner (with the MLA data year added), rung 100 summary, big picture, jobs table with footnote, growth, a third chart from a clear cited series (MLA table 5), how people get there, credentials ending with the crosswalk, AI and robots with the `<!-- automation-exposure -->` marker on its own line after the bands bullet, closing line, dated sources. `pay.csv` carries `soc` and `onet_soc`.
4. **Ladder.** The rung 100 summary matches `ladder.yaml` and `rungs/100.md`. The ladder summary paraphrase in the AI section matches `why_it_matters`. Crosswalk checked rung by rung against `external_standard` (Goethe, DSD, TestDaF, CEFR, ACTFL `level_mapping`) and `credential_crosswalk`: Goethe A1 20, A2 30, B1 40–50, B2 60–70, C1 80, C2 90–100; Seal of Biliteracy 40; DSD I 40–50; AP German 60; DSD II 60–80; ACTFL OPI 60; TDN 3/4/5 at 60/70/80; ACTFL Distinguished and the Middlebury MA at 100. Two loose phrasings fixed (see fixes). The proposals caveat and the First Rungs' split note are present.
5. **Exposure bands.** `catalog/automation-exposure.csv` `overall_band` and `driver`: 25-1124.00 higher, ai; 27-3091.00 higher, ai; 25-2031.00 some, ai. Matches the bullet ("mostly to AI").
6. **Wording.** Formal and plain. "Kid" and "kids" do not appear; no exclamation marks, no hype, no career advice (said at the top and the end). BLS hedges kept ("typically", "may", "generally", "many"). One speculative sentence ("Fewer college programs can mean fewer teaching posts") replaced with the MLA's own caveat (see fixes).
7. **Originality.** Compared with `articles/french.md`: the sentences are reworded throughout; the shared lines are the BLS exposure bullet and the First Rungs bands bullet (house text). One clause in the translation AI bullet followed the Handbook closely and was reworded. No MLA sentence is copied.

## Numbers checked

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| OOH interpreters and translators | $60,170; $37,070 / $103,660; 73,900 → 75,400 (+1,500, 2%); about 6,000 openings; industry medians $74,320 / $63,000 / $61,230 / $60,850; bachelor's; general certification typically not required, optional tests; SI tools, machine translation, not entirely automated; modified 30 Nov 2026 | OOH page | OK; AI clause reworded |
| OOH postsecondary teachers | foreign language and literature $79,350; 24,600 → 24,700 (+100, 0%); all postsecondary +7%, about 103,300 openings; no pay range for the subject; Ph.D., master's for some community college posts; no AI; modified 27 Aug 2026 | OOH page | OK |
| OOH high school teachers | $72,040; $48,780 / $107,600; 1,087,500 → 1,085,000 (−2,500, 0%); about 63,500 openings; bachelor's; public licensed, private typically not; student teaching, background check, general and subject tests; no AI; modified 27 Aug 2026 | OOH page | OK |
| All jobs | $50,980; +3.5%; news release 27 Aug 2026 | BRIEF shared numbers (pre-checked) | Not refetched |
| BLS SI exposure categories | four levels; quoted phrases; updated 30 Nov 2026 | BRIEF shared numbers (pre-checked) | Not refetched |
| MLA table 1a and narrative | German 80,594 (2016) → 53,543 (2021), −33.6%, biggest decline of the fifteen; ASL displaced German in 2013; Japanese fourth in 2021, German fifth; 172 fewer institutions reporting German | MLA 2023 report (local text) | OK |
| MLA table 5 | 1958 107,870; 1980 127,015; 1990 133,594; 1998 89,013; 2009 95,613; 2016 80,594; 2021 53,543; −50.4% since 1958 ("about half") | MLA 2023 report (local text) | OK; "peak" wording fixed |
| College Board AP 2025 | German Language total group 4,213 students | AP score distributions 2025 (local text) | OK |

## Fixes made
1. **"Peaked in this series at 133,594 in 1990."** Table 5 lists selected years only and skips the 1960s and 1970s, so 1990 is the highest of the years shown, not a known peak. Reworded to "Of the years in the chart, the highest figure is 133,594 in 1990; table 5 does not list the 1960s or 1970s."
2. **Programs and jobs.** "Fewer college programs can mean fewer teaching posts in German" was the drafter's inference, not the source's; the MLA says the 172 is a net count and not a count of closed departments. Replaced with that caveat and kept "the report does not count jobs".
3. **Crosswalk, A1 and A2.** "Fit in Deutsch and the Goethe-Zertifikat A1 at about rung 20" put both young-learner exams at 20; `ladder.yaml` puts Fit in Deutsch 1 at 20 and Fit in Deutsch (A2) at 30. Reworded.
4. **Crosswalk, DSD I.** Said "about rung 40"; `level_mapping` places DSD I across rungs 40 and 50 (B1), and the article already gave DSD II's span. Now "DSD I across rungs 40 and 50 (B1)".
5. **Translation AI bullet.** The clause on why translation cannot be entirely automated followed the Handbook sentence closely. Reworded.

## Not verified
- Goethe-Institut, KMK, TestDaF and Middlebury pages were not opened; the links and descriptions match `ladder.yaml`, and no number rests on them.
- The all-jobs figures and the BLS exposure page were taken as pre-checked per the brief.
- Whether German was third in every MLA census year before 2013 (the report says only that ASL displaced it in 2013; table 5's selected years agree).
- `npm test` and `node site/build.mjs` not rerun (no code changed by the review).

Searches: 0. Fetches: 3 (all answered).
