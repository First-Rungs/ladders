# Review: What reaching Italian 100 opens up (article, draft)

Reviewed 26 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/italian`, PR #1049. Files: `articles/italian.md`, `articles/data/italian/*` (`pay.csv`, `growth.csv`, `enrollments.csv`, `charts.json`, `pay.svg`, `growth.svg`, `enrollments.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes before and after the fixes ("All checks passed").
2. **Charts against data.** `node tools/article-charts.mjs` reproduces all three Italian SVGs byte for byte, before and after the fixes, and no other article's SVGs changed. Every CSV row matches the table and text: pay $79,350, $72,040, $60,170, $50,980 (all jobs, gray); growth +2%, 0%, 0%, +3.5% (all jobs, gray); enrollments 9,577 (1958) to 45,182 (2021, highlighted). The undrawn columns (`low10`, `high10`, `soc`, `onet_soc`, `jobs_2025`, `change_2025_35`, `openings_per_year`) match their sources. The all-jobs `source` in `pay.csv` named the wrong BLS page; fixed (see below).
3. **Sources.** BLS pages read with the web tool (copies retrieved 24 to 26 Dec 2026). The MLA report was checked against the extracted PDF text (`pdftotext`), and the College Board PDF was downloaded with curl and read with `pdftotext -layout`.
4. **Exposure bands.** In `catalog/automation-exposure.csv` (`overall_band`, `driver`): 25-1124.00 "higher", ai; 27-3091.00 "higher", ai; 25-2031.00 "some", ai. Matches the bullet. The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
5. **Crosswalk.** Checked against `ladders/italian/ladder.yaml`. CILS, CELI, PLIDA and CEFR: A1 at 20, A2 at 30, B1 at 40 and 50, B2 at 60 and 70, C1 at 80, C2 at 90 and 100; the B1/B2 split is marked as First Rungs' placement in the yaml. A1 certificates CILS A1, CELI Impatto and PLIDA Juniores A1 (adult PLIDA starts at A2). Seal of Biliteracy 40, AP Italian 60, ACTFL OPI 60, ACTFL Distinguished 100, Bologna master's 100, all marked as proposals. `kind: reference` matches "reference ladder". The ladder-summary paraphrase ("machines now translate everyday text well ... judge, correct and carry meaning live") matches `why_it_matters`.
6. **Wording.** Formal and plain. Status line "Draft — numbers as of December 2026" opens the body. "Kid" and "kids" do not appear; "young person" at the close. No exclamation marks or hype. No career advice; the article says so at the top and the end.
7. **Originality.** No sentence copied from BLS, MLA or College Board. Quotes from the exposure page are short and in quotation marks. The translation bullet's last sentence followed the BLS wording closely ("cannot be entirely automated ... computers cannot yet produce work comparable to what human translators do in most cases"); reworded. Structure follows `articles/german.md` (same thread's template), as expected.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Interpreters and translators: median / 10th / 90th | $60,170 / $37,070 / $103,660 | same | OK |
| Interpreters: jobs, 2035, change, openings | 73,900; 75,400; +1,500, +2%; about 6,000 | same | OK |
| Interpreters: median by industry | $74,320 government; $63,000 hospitals; $61,230 educational services; $60,850 professional services | same; government is "excluding state and local education and hospitals" | Fixed (qualifier added) |
| Interpreters: bachelor's; general certification not required; most states certify court interpreters | yes | same | OK |
| Interpreters: AI ("Super Intelligence") makes translators more efficient; nearly all use software, MT post-edited; not fully automatable | yes | same; page modified 30 Nov 2026 | OK; last clause reworded |
| College foreign language teachers: median, jobs, 2035, change | $79,350; 24,600; 24,700; +100, 0% | same | OK |
| College teachers, all: growth; openings; no pay range for the subgroup | 7%; about 103,300; none | same | OK |
| College teachers: Ph.D. typical; master's may do at community colleges | yes | same | OK |
| High school teachers: median / 10th / 90th | $72,040 / $48,780 / $107,600 | same | OK |
| High school teachers: jobs, 2035, change, openings | 1,087,500; 1,085,000; −2,500, 0%; about 63,500 | same | OK |
| High school teachers: bachelor's; public licence by grade level; private not; student teaching, background check, general and subject tests | yes | same | OK |
| AI named only on the interpreters page | yes | postsecondary and high school pages do not mention AI | OK |
| Page dates | 30 Nov / 27 Aug / 27 Aug 2026 | same | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-workers median, May 2025 | $50,980 | overview handout: "In May 2025, the median annual wage for all workers was $50,980." | OK |
| Total employment growth 2025–35; release date | 3.5%; 27 Aug 2026 | news release | OK |
| "BLS now builds the effects of AI into its ten-year forecasts" | uncited | release: adjustments for AI research "generally applied conservatively" | Fixed (reworded and cited, as in the Law Enforcement and Volleyball reviews) |
| Exposure page: four levels; "also known as artificial intelligence or AI"; quoted job-loss sentence; 30 Nov 2026 | yes | same, verbatim | OK |
| MLA table 1a: 56,743 (2016) to 45,182 (2021), −20.4% | yes | same | OK |
| MLA table 1a: sixth to seventh, behind Chinese/Mandarin | yes | 2016: Italian 56,743 6th, Chinese 54,248 7th; 2021: Chinese 46,492 6th, Italian 7th; text "Chinese/Mandarin is now ahead of Italian" | OK |
| MLA table 5: 1958 to 2021 series (ten values) | as in `enrollments.csv` | same | OK |
| Peak 80,322 (2009); fell each census since; >4× 1958; −8.3% vs 1998 | yes | table 5 (−8.3% column; 371.8% from 1958) | OK |
| Two-year / four-year / graduate drops | −41.8% / −16.7% / −46.4% | report text and tables 2a to 2c | OK |
| Table 7: introductory / advanced 2021; ratio | 40,920 / 3,922; 10:1 | same; Latin 7:1, ASL 10:1, Italian 10:1 lowest; Italian 11:1 in 2013 | OK |
| Table 10: institutions | 665 (2013), 609 (2016), 541 (2021), −68 | same | OK |
| Net count, not closed departments | yes | report text (introduction and the section on institutions reporting enrollments) | OK |
| AP Italian 2025 | 2,241 students; 75.2% scored 3+ | total group: 2,241; 1,686, 75.2% | OK |

## Fixes made
- `articles/italian.md`:
  - AI section opening: the uncited "BLS now builds the effects of AI into its ten-year forecasts" replaced with what the news release says, cited.
  - Translation bullet: the clause that closely followed the BLS wording reworded.
  - Interpreters' pay by employer: government median qualified as "outside schools and hospitals", as BLS defines it.
- `articles/data/italian/pay.csv`: all-jobs `source` named the "Media and Communication Occupations home"; changed to the overview handout the article cites. Not drawn; SVGs unchanged.

## Follow-ups (not blocking)
1. `articles/german.md` (line 74) carries the same uncited "BLS now builds the effects of AI ..." sentence, and its `pay.csv` all-jobs `source` names the Media and Communication home page; the Articles thread should apply the same fixes.
2. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with other articles).
3. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).
4. The AP figure is the "Total Group" column, which includes heritage speakers; the "Standard Group" (1,598 students, 70.6%) is also published. The article is correct as written; the Articles thread may want to say which group.

## Web use
7 page fetches (three BLS Handbook pages, news release, overview handout, exposure page, and one College Board PDF that turned out to be the all-subjects summary) and 8 searches. The cited College Board by-subject PDF was not returned by search, so it was downloaded with curl and read locally. The MLA report was read from the text already extracted in the session scratchpad.

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
