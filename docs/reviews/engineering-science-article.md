# Review: What reaching Engineering Science 100 opens up (article, draft)

Reviewed 18 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/engineering-science`, PR #982. Files: `articles/engineering-science.md`, `articles/data/engineering-science/*` (`pay.csv`, `growth.csv`, `degree-holders.csv`, `charts.json`, `pay.svg`, `growth.svg`, `degree-holders.svg`).

**Verdict: PASS WITH FIXES**

No number in the article was wrong. The fixes cover one claim without a source, two one-sided summaries, wording too close to sources, and one page reference.

## Checks
1. **Build and checks.** `node tools/check.mjs` passes after the fixes. `npm test` and `node site/build.mjs` were not rerun (CI runs them).
2. **Charts against data.** `node tools/article-charts.mjs` reproduces the three committed SVGs (git status clean). Every bar label matches its CSV row and the article table. The CSV columns not drawn (`low10`, `high10`, `jobs_2025`, `change_2025_35`) match the sources.
3. **Sources.** Each figure below was checked on the cited page or document. The web tool served stored copies of the BLS pages; where it shows a date, that is 17–18 Dec 2026.
4. **Ladder.** First job at rung 70; crosswalk rungs 30, 50, 70 and 70; the PE license beyond 100; and the summaries of rungs 60, 80 and 100 all match `ladder.yaml` and the rung pages.
5. **Exposure bands.** In `catalog/automation-exposure.csv`, 17-2199.00, 17-2141.00, 17-2112.00 and 25-1032.00 are "higher" and 11-9041.00 is "some", all with driver `ai`. The eight detailed jobs under 17-2199 are all "higher", so one band for the group is fair. The article says the same.
6. **Voice and advice.** Plain, no hype, no career advice. Links to the four neighbouring articles resolve to files in the repository.

## Numbers against sources

BLS Occupational Outlook Handbook (May 2025 wages) and Employment Projections Table 1.2 (2025–35):

| Job | Median / 10th / 90th | Jobs 2025 | Change | Openings | Result |
|---|---|---|---|---|---|
| Architectural and engineering managers | $171,270 / $120,810 / $262,760 | 220,900 | +5.5% (12,200) | 14,900 | OK |
| Engineers, all other | $122,930 / not given | 166,700 | +3.7% (6,200) | 8,800 | OK |
| Engineering teachers, postsecondary | $109,270 / group only: $49,540 / $203,580 | 50,900 | +7.8% (3,900) | 3,900 | OK |
| Mechanical engineers | $104,110 / $73,990 / $164,340 | 298,500 | +11.2% (33,500) | 17,800 | OK |
| Industrial engineers | $102,440 / $74,370 / $159,860 | 365,100 | +12.4% (45,400) | 23,100 | OK |
| All U.S. jobs | $50,980 | 170,280.8k | +3.5% (5,917.6k) | — | OK |

Table 1.2 really holds every figure attributed to it. The median for engineers, all other is on the Handbook page cited. Entry education (bachelor's; managers also five years or more) matches Table 1.2.

Other sources:

| Item | Source | Result |
|---|---|---|
| Field of Degree: Engineering: 5.8 million; $105,000 against $73,000; 72%; 41%; groups 29, 18, 16, 7, 4, 25; software developers 10%, engineers, all other 7% | 5,846,310; the rest the same | OK (groups add to 99, as the chart note says) |
| Handbook pages do not name AI (mechanical, industrial, managers) | same, but the mechanical and industrial pages do name automation | Fixed (added) |
| Teaching needs a doctorate; exceptions | "typically"; community colleges, some specialties, part-time jobs | OK; reworded, "some specialties" added |
| PE license steps | same, with "generally" and "typically at least 4 years" | OK; reworded |
| ASEE 2024: 132,079; 644; 1,829; 28,895; master's 270 and 2,175 | Tables 1 (p. 3) and 36 (p. 25) | OK |
| NCEES: 2,386 first-time takers, 61%; October 2024 to September 2025; seven versions | *Squared 2025*, overall takers | OK; page reference corrected |
| *Monthly Labor Review*: quotation, 2023–33, authors, Feb 2025 | same | OK; next sentence reworded |
| Pursnani and others: 66.4%, 75.4%, 134 questions, no published passing score | 66.42%, 75.37%, 134; the authors also call the higher score reasonably a pass | Fixed |
| DesignQA: 1,449 questions, 140 pages, 0.42 | 1449; 140; 0.424 F1. Best retrieval score 0.881 was left out | Fixed |
| Citations for both papers | Crossref records match | OK; full Pursnani title restored |
| BLS exposure categories: four levels, not job loss, 30 Nov 2026 | same | OK |

## Fixes made
- `articles/engineering-science.md`:
  - FE exam: "Graduates of broad programs often take Other Disciplines" had no source. It now says what NCEES says: that version is for majors the six branch versions do not cover. The NCEES 2026 white paper is cited and added to Sources.
  - DesignQA: the article gave only the low score (0.42). It now also gives the best score for repeating one numbered rule (0.88). The sentence that followed the abstract closely is reworded.
  - GPT-4 study: the authors' own view that the higher score could count as a pass is now stated beside their caution.
  - AI section: BLS names automation as a reason for mechanical engineering growth. This was missing from a section about AI and robots; added, with its source.
  - The Ph.D., PE license and *Monthly Labor Review* sentences are reworded away from the source wording; "some specialties" added to the teaching exceptions.
  - *Squared 2025* page reference is now printed pages 10–11, overall takers (PDF page 9).
- No data, chart spec or SVG changed.

## Follow-ups (not blocking)
1. The ASEE PDF could not be opened by `curl` (its server's certificate chain did not verify), and the `ira.asee.org` listing page redirected to a staging address. The figures were read from the web tool's stored copy of the cited PDF. The link is worth watching.
2. The NOAA landing page refused `curl`. The figures were checked in the arXiv copy and in the web tool's copy of the NOAA PDF. The publisher versions of both papers were not opened; only their Crossref records were.
3. The web tool summarizes pages and caps quotations, so the BLS wording was compared in excerpts. The footnotes of Table 1.2 were not seen.
4. The sentence that entry-level tasks change first is shared wording in every article and was not checked against a source here.
5. The data links in the captions point to `blob/main` and will 404 until the branch merges, as with other articles.
6. The crosswalk placements remain proposals, as the article and ladder say.

## Web use
21 web tool calls: 7 searches and 14 page fetches (one ended at a redirect that was not followed). About 14 further `curl` requests covered NCEES, arXiv, Crossref, ABET, MIT, and the refused NOAA and ASEE pages.
