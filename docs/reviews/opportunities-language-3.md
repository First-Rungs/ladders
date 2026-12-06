# Review: Opportunities articles, batch language-3 (Japanese, Korean, Mandarin Chinese, Spanish)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/language-3`: the drafter's commit `a878dc36` plus the coordinator's uncommitted edits (an `onet_soc` column in each `pay.csv` and the "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker). Files: `articles/{japanese,korean,mandarin-chinese,spanish}.md` and `articles/data/<id>/*` (2 CSVs, `charts.json` and 2 SVGs each).

## Verdicts

| Article | Verdict |
|---|---|
| Japanese | **PASS WITH FIXES** |
| Korean | **PASS WITH FIXES** |
| Mandarin Chinese | **PASS WITH FIXES** |
| Spanish | **PASS WITH FIXES** |

The four articles share one job table, one set of CSVs (identical across the four folders) and most of their text; they differ in the rung 100 paragraph, the crosswalk bullet, the language named in the interpreters paragraph and, for Spanish, a Census bullet and a Latin American studies example. Each BLS figure was therefore checked once and holds for all four.

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check`, `node site/build.mjs` and `npm test` all pass after the fixes (see the end of this review).
2. **Charts against data.** Every bar label and value in `pay.svg` and `growth.svg` matches its CSV row, in all four folders (the four pairs of SVGs are byte-identical, as are the CSVs). All-jobs bars are not highlighted. Rerunning `node tools/article-charts.mjs` after the fixes leaves `git status` with no SVG changes.
3. **CSVs against text.** Pay, job counts, numeric and percent change and openings in `pay.csv` and `growth.csv` match the table and the "Where the jobs are growing" bullets. The college rows leave openings blank and name the all-college figure (103,300) in the source column, as the brief asks.
4. **AI and robots bullet.** Each band matches `catalog/automation-exposure.csv` for the row's `onet_soc`: 25-1062.00 higher, 25-1124.00 higher, 27-3091.00 higher, 25-2031.00 some. All four jobs in the table appear in the bullet. Each `onet_soc` matches the BLS group's own SOC code: the Postsecondary Teachers page lists 25-1062 and 25-1124 as detailed rows; the High School Teachers page has a single row, 25-2031 (career and technical teachers, 25-2032, are not in it); Interpreters and Translators is 27-3091 alone. No broad group needed splitting, and no job is left out of `pay.csv`.
5. **Rung 100 and crosswalks.** The rung 100 sentence in each article matches `rungs/100.md` (top graduate of a master's program in translation and interpretation; ACTFL Distinguished). Every crosswalk rung matches `credential_crosswalk` and `external_standard` in `ladder.yaml`: Japanese JLPT N5 20, N4 30, N3 30–40, N2 50–60, N1 70–80, Seal 40, AP 50, OPI Advanced Low 60, Middlebury MA 100; Korean TOPIK 1 20, 2 30, 3 40, 4 50, 5 60–70, 6 80, Seal 40, OPI 60, MA 100; Mandarin YCT 10–30, AP 50, OPI 60, HSK 1–9 one per rung 10–90 with HSK 9 reaching 100, MA 100; Spanish DELE escolares A1 20, A2/B1 30–50, B2/C1 60–80, Seal 40, AP Language 50, OPI 60, AP Literature 70, MA 100. Each bullet says the mappings are proposals.
6. **Wording.** No "kid" or "kids", no exclamation marks, no hype words. No career advice; each article closes with the "none of this says what any one young person should do" line. No copied sentences; short phrases that track BLS ("little or no change", "slower than the average") are attributed, and the quote from the exposure page is verbatim. Links point to the pages that hold the numbers.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Interpreters and translators: SOC; median / 10th / 90th | 27-3091; $60,170 / $37,070 / $103,660 | same (page modified 30 Nov 2026) | OK |
| Interpreters and translators: jobs, change, openings; pace | 73,900; +2% (+1,500); about 6,000; slower than average | same | OK |
| Openings mostly from replacing workers who change jobs or retire | yes | yes | OK |
| Demand: diverse population, globalization, national security | yes | yes (also ASL video relay) | OK |
| Self-employed; government median | 28%; $74,320 | 28%; $74,320 (government, excluding education and hospitals) | OK |
| Entry education; degree fields | bachelor's; foreign language, business, communications | same | OK |
| Certification not generally required; most states for court interpreters | yes | "most states require certification for court interpreters" | OK |
| Department of State tests: not a credential, required for freelance roster | yes | yes | OK |
| Federal court certification names Spanish, Navajo, Haitian Creole (Spanish) | yes | yes | OK |
| Japanese, Korean, Chinese, Mandarin not named | yes | not named | OK |
| AI makes translation work more efficient; cannot be fully automated; machine translation post-edited | yes | yes ("cannot be entirely automated") | OK |
| Area, ethnic and cultural studies teachers: SOC; median | 25-1062; $85,020 | same; no 10th/90th given | OK |
| Area studies teachers: jobs, change | 14,300; +3% (+400) | same | OK |
| Foreign language and literature teachers: SOC; median | 25-1124; $79,350 | same; no 10th/90th given | OK |
| Foreign language teachers: jobs, change | 24,600; 0% (+100) | same | OK |
| All college teachers: openings | about 103,300 | same | OK |
| Ph.D. typical; community colleges may hire with a master's | yes | yes | OK |
| Postsecondary and high school pages do not mention AI | yes | not mentioned (both modified 27 Aug 2026) | OK |
| High school teachers: SOC; median / 10th / 90th | 25-2031; $72,040 / $48,780 / $107,600 | same | OK |
| High school teachers: jobs, change, openings; pace | 1,087,500; 0% (−2,500); about 63,500; little or no change | same | OK |
| All states require public school teachers licensed or certified; all states offer an alternative route | yes | yes | OK |
| All-jobs median | $50,980 | $50,980, May 2025 (Media and Communication home) | OK |
| Field of degree, foreign language: employed; year | about 862,700; 2024 | 862,720; 2024 (modified 29 Oct 2026) | OK |
| Field of degree: groups | 20% education; 17% management; 10% business; 8% health care | same, plus 8% office and administrative support | Fixed (added the 8% office group) |
| Field of degree: advanced degree | 54% | 54% | OK |
| Field of degree: largest occupations | elementary 6%, lawyers 4%, high school 4% | elementary 6%, health specialties teachers 5%, lawyers 4%, managers all other 4%, high school 4% | Fixed (the list skipped the second-largest) |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-jobs growth, 2025–35; release date | 3.5%; 27 Aug 2026 | 3.5 percent; 27 Aug 2026 | OK |
| Exposure page: four levels; quote; date | low, moderate, high, very high; "also known as artificial intelligence or AI"; 30 Nov 2026 | same; verbatim; "Exposure does not imply job loss" | OK |
| Census (Spanish): 61% of people who speak another language at home speak Spanish, 2017–21; date | about 61%; 3 Jun 2025 | "approximately 61%", people age 5 and older; 3 Jun 2025 | Fixed (added "aged 5 and older") |
| Middlebury MA pages (Japanese, Korean, Chinese, Spanish) | program at rung 100 | each page is that language's track of the translation and interpretation programs | OK (see follow-up 2) |
| ACTFL link | Proficiency Guidelines | the guidelines' terms-of-use gateway page, as the ladders link it | OK (skill-by-skill rating and Distinguished checked against `ladder.yaml`) |
| Bands in "AI and robots, job by job" | higher ×3, some ×1 | `catalog/automation-exposure.csv` | OK |

## Fixes made
- All four articles, "Doors in other careers": added office and administrative support (8%), which ties with health care and was left out of the list of groups.
- All four articles, "Using the language in another career": the list of largest occupations for foreign language graduates skipped college health specialties teachers (5%, second-largest) and "managers, all other" (4%). Both are now named.
- `articles/spanish.md`: the Census bullet now says "aged 5 and older", the universe of the 61% figure.
- `articles/japanese.md`: the JLPT crosswalk now says the rungs are a placement First Rungs made through the CEFR reference level, as `ladder.yaml` says; the Japan Foundation sets only the CEFR reference.
- No CSV or SVG changes were needed.

## Follow-ups (not blocking)
1. The four articles are near-copies with identical data. That is honest (BLS does not count jobs by language), but a later pass could add a language-specific source where one exists, as the Spanish article does with the Census figure.
2. The Middlebury pages list the languages of study but do not say "into and out of"; that phrase comes from `ladder.yaml`. A maintainer could confirm the wording with the Institute.
3. Data links in captions point to `github.com/.../blob/main/...` and will 404 until merge (as with earlier articles).
4. `charts.json` `note` fields are still not drawn in the SVGs (open from earlier reviews).
5. Several BLS pages were served from a stored copy dated 5 Dec 2026 (the Middlebury Japanese page from 25 Oct 2026); figures matched the page dates the articles cite.

## Web use
13 page fetches, no searches. BLS: Interpreters and Translators, Postsecondary Teachers, High School Teachers, Media and Communication home, Field of degree: Foreign language, Employment Projections news release, AI exposure categories (7). Census press release (1). Middlebury Institute program pages for Japanese, Korean, Chinese and Spanish (4). ACTFL guidelines page (1). Nothing was left unverified.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
