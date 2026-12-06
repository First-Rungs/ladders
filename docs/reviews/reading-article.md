# Review: What reaching Reading 100 opens up (article, draft)

Reviewed 5 Dec 2026 by the Independent Review thread (did not write the article). Pull request #109, branch `articles/reading`. Files: `articles/reading.md`, `articles/data/reading/*` (3 CSVs, `charts.json`, 3 SVGs), and the change to `tools/article-charts.mjs`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111/111), `node tools/check.mjs` (all checks passed, including check 9, voice) and `node site/build.mjs` (60 ladders, 613 rung pages) all pass, before and after the fixes. `/ladders/reading/opportunities/` renders with three inline SVG figures (`pay`, `growth`, `english-degrees`), and the Reading ladder page links to it.
2. **Chart tool.** The `tools/article-charts.mjs` change adds two formats: `num` (whole numbers with commas) and `pct0` (whole percents with no decimal, for sources that round; a non-integer value such as 3.5 still shows one decimal). `usd` and `pct` are unchanged. `node tools/article-charts.mjs` reproduced all six committed SVGs byte for byte before the fixes. The three leadership SVGs are still unchanged after the fixes, and repeat runs give identical output.
3. **Charts against data.** Every bar label and value matches its CSV row. Highlights are correct: the all-jobs bars are gray, and the 2021–22 degree bar is green. Bar lengths are proportional (pay: 326.0 px = $90,390, and $50,980 → 183.9 px; growth: span −1 to +7, so +7% → 285.3 px and −1% → 40.8 px drawn left of the zero line; degrees: 326.0 px = 63,914, and 33,429 → 170.5 px). Every CSV value matches the article text and the source.
4. **Sources.** Each figure below was checked on the cited page on 5 Dec 2026. The BLS pages show May 2025 wages and 2025–35 projections, as the article says.
5. **Wording.** Plain words throughout. "Kid" and "kids" do not appear; the article says "young person" and "teenagers". It gives no career advice and says so twice. No borrowed brand words. No sentence is copied from a source. Short phrases that track BLS ("little or no change", "about as fast as") are attributed, and the two direct quotes from the BLS exposure page are verbatim. All links point to the pages that hold the cited numbers.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Technical writers: median / 10th / 90th | $90,390 / $57,440 / $145,270 | same | OK |
| Technical writers: jobs, change, openings | 46,400; +1% (+400); about 3,200 | same | OK |
| Technical writers: entry; experience | bachelor's; less than 5 years | same | OK |
| Technical writers: AI may slow growth, more productive | yes | yes (page modified 30 Nov 2026) | OK |
| Editors: median / 10th / 90th | $77,920 / $41,250 / $153,700 | same | OK |
| Editors: jobs, change, openings | 105,000; −1% (−1,100); about 7,900 | same | OK |
| Editors: entry; experience; reason for decline | bachelor's; less than 5 years; print losing ground to other media | same | OK |
| Writers and authors: median / 10th / 90th | $76,910 / $44,310 / $139,870 | same | OK |
| Writers and authors: jobs, change, openings | 140,300; 0% (−500); about 11,900 | same, "little or no change" | OK |
| Writers and authors: entry; experience; training; self-employed | bachelor's; none; long-term on the job; 65% | same | OK |
| Writers and authors: AI projected to reduce demand | yes | yes (page modified 30 Nov 2026) | OK |
| High school teachers: median / 10th / 90th | $72,040 / $48,780 / $107,600 | same | OK |
| High school teachers: jobs, change, openings | 1,087,500; 0% (−2,500); about 63,500 | same | OK |
| Public school teachers need a state license or certification | yes | "All states require teachers in public schools to be licensed or certified…" | OK |
| Librarians: median / 10th / 90th | $68,270 / $43,660 / $103,990 | same | OK |
| Librarians: jobs, change, openings; pace | 142,300; +3% (+3,600); about 12,600; about as fast as all jobs | same | OK |
| Librarians: master's, typically in library science | yes | yes | OK |
| English and literature teachers, postsecondary: median | $78,760 | $78,760 (Pay tab) | OK |
| Postsecondary teachers (all): jobs, change, openings | 1,378,200; +7%; about 103,300 | same (+98,200) | OK |
| Ph.D. typical; community colleges may hire with a master's | yes | yes | OK |
| All-jobs median | $50,980 | $50,980, May 2025 (Media and Communication home) | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-jobs growth, 2025–35; release date | 3.5%; 27 Aug 2026 | 3.5 percent; Thursday, 27 Aug 2026 | OK |
| AI fact sheet: arts, design, entertainment, sports and media is one group where changes concentrate; date | yes; Aug 2026 | yes (SOC 27, one of four); modified 27 Aug 2026 | OK |
| Exposure page: four levels; quotes; date | low, moderate, high, very high; two quotes; updated 30 Nov 2026 | same; both quotes verbatim | OK |
| Noy and Zhang, *Science*, July 2023 | 453 college-educated professionals; −40% time; +18% quality | same | OK |
| Hui, Reshef and Zhou, *Organization Science*, Nov 2024 | job counts and earnings fell; top freelancers not spared | vol. 35 no. 6, Nov 2024; "reductions in both employment and earnings"; top freelancers "disproportionately affected" | OK |
| NCES 322.10 (prepared Sept 2023): English bachelor's degrees, six years charted | 63,914; 31,922; 51,064; 50,569; 52,401; 33,429 | same | OK |
| NCES 322.10: all bachelor's degrees, 1970–71 and 2021–22 | 839,730; 2,015,035 | same | OK |
| Share of English degrees (derived) | about 7.6%; about 1.7% | 63,914 / 839,730 = 7.61%; 33,429 / 2,015,035 = 1.66% | OK |
| Fallen every year in the table since 2012–13 | yes | 52,401 → 50,464 → 45,851 → 42,797 → 41,314 → 40,002 → 39,344 → 38,049 → 35,764 → 33,429 | OK |
| NCES 318.20: master's degrees in all fields, 2021–22; English not listed on its own | 880,249; yes | 880,249; English counted in Humanities (footnote 1) | OK |
| "Five of the six" grow more slowly than 3.5% or hold flat (derived) | five | only college teachers (+7%) grow faster | OK; wording fixed (editors shrink) |
| Rung 100 summary; doctoral scholarship past rung 100 | yes | `ladders/reading/ladder.yaml`, `rungs/100.md` | OK; wording fixed |

## Fixes made
- `articles/reading.md`:
  - The "Where the six jobs land" item said the two jobs BLS expects to grow are librarians and college teachers. Technical writers are also projected to grow (+1%, +400 jobs). It now says these are the two expected to grow "about as fast as all jobs or faster", and notes that the college figure covers all subjects.
  - "Five of the six jobs … grow more slowly than that, or … hold about flat" left out editors, who are projected to decline. It now says "hold about flat or shrink a little".
  - "Which BLS rounds to 'little or no change'" became "which BLS calls …". BLS rounds the percent; the phrase is its label.
  - "This is why the Reading ladder puts doctoral scholarship past rung 100" claimed that BLS was the reason. It now says the ladder "likewise places doctoral scholarship beyond rung 100, in its 'Beyond 100' note".
  - The rung 100 sentence had two colons in a row. The second is now a comma.
- `articles/data/reading/english-degrees.csv` and `english-degrees.svg`: added 2005–06 (55,094 of 1,485,104; NCES 322.10). Without it, the chart skipped the highest count since 1970–71 and made 2012–13 look like a peak. The SVG was regenerated.
- `articles/data/reading/growth.csv`: filled the blank `change_2025_35` for college teachers (+98,200, from the Handbook). This column is not drawn, so the SVG is unchanged.

## Follow-ups (not blocking)
1. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with Leadership).
2. OOH links mix `/ooh/` and `/OOH/`, and some carry `?external_link=true`. They all resolve; a later pass could normalise them across both articles.
3. `charts.json` `note` fields are still not drawn in the SVGs (open from the Leadership review).
4. The college row shows pay for English and literature teachers but growth and openings for college teachers of all subjects. The table and the footnote say so; a future update could use the OEWS or Employment Projections detail for English teachers, if BLS publishes it.
5. BLS assigns each job an exposure level in a downloadable XLSX. The article does not cite the six jobs' levels. Adding them would make the "Exposure" item concrete.

## Web use
13 searches and 15 page fetches (BLS: 6 Handbook pages plus 1 repeat, Media and Communication home, news release, exposure categories, AI fact sheet; NCES 322.10 and 318.20; Stanford SCALE summary of Noy and Zhang; WashU profile of Hui, Reshef and Zhou).

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
