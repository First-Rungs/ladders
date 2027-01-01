# Review: What reaching Statistics 100 opens up (article, draft)

Reviewed 1 Jan 2027 by the Independent Review thread (did not write the article). Branch `articles/statistics`, PR #1100. Files: `articles/statistics.md`, `articles/data/statistics/*` (`pay.csv`, `growth.csv`, `degrees.csv`, `charts.json`, `pay.svg`, `growth.svg`, `degrees.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes before and after the fixes ("All checks passed"). `node site/build.mjs`: 713 ladders, 5,909 rung pages built. `node tools/internal-links.mjs`: "432980 links on 9275 pages, none broken". The links to Data Science and Analytics, Actuarial Science and Statistics rung 100 resolve.
2. **Charts against data.** `node tools/article-charts.mjs` reproduces all three SVGs byte for byte, before and after the fixes; `git status` shows no SVG change anywhere. Every CSV row matches the table and text: pay $130,000, $120,230, $105,650, $88,940, $87,220, $79,940, $78,760, $69,460, $50,980 (all jobs, gray), $50,330; growth +34.6%, +18.7%, +11.9%, +11.0%, +9.2%, +7.0%, +3.5% (all jobs, gray), +1.7%, −1.8%, −4.8%; degrees 2011 to 2025 as in the ASA table below. The `soc` column matches each job.
3. **Sources.** BLS Table 1.2 (four reads, offsets 0, 40000, 60000 and 100000), the Handbook page Mathematicians and Statisticians, the BLS exposure categories page, the ASA bachelor's degrees PDF, the ASA degree data page, the ASA accreditation page, the College Board 2025 score distributions PDF and the Stanford Digital Economy Lab page were read with the web tool.
4. **Exposure bands.** In `catalog/automation-exposure.csv` (`overall_band`, `driver`): 43-9111.00, 19-3022.00, 13-1161.00, 25-1022.00, 15-2031.00, 15-2041.00 and 15-2051.00 are higher, ai; 19-1041.00 and 15-2011.00 are some, ai. This matches the bullet. The `<!-- automation-exposure -->` marker is on its own line after the exposure bullets.
5. **Crosswalk and rungs.** Checked against `ladders/statistics/ladder.yaml` and `rungs/*.md`. `workforce_entry` is rung 80 with statistical assistant, research assistant and junior statistical analyst; the basis note calls rung 80 a strong graduating statistics major. Rung 50 is AP Statistics depth, rung 90 graduate modelling and supervised consulting, and rung 100's summary matches the opening's description of master level. Crosswalk: AP Statistics 50, SOA Exam P 70, RSS GradStat 80, ASA GStat 100, PStat and CStat past 100, all marked as proposals. "What the ladder asks" matches 50 heart-1, 90 heart-1 and 100 hands-2.
6. **Derived claims.** $105,650 / $50,980 = 2.07 ("about twice"). 275,600 / 31,300 = 8.8 ("almost nine times"). Six groups exceed +3.5% (data scientists, epidemiologists, operations research analysts, statisticians, actuaries, market research analysts): "six of the nine" holds, and the two shrinking groups are statistical assistants and survey researchers. Handbook employer shares sum to 56%, so "mostly" holds.
7. **Wording.** Formal and plain. The status line "Draft — numbers as of December 2026" opens the body. "Kid" and "kids" do not appear; the close uses "young person". No exclamation marks, no hype, no career advice; the article says so at the top and the end.
8. **Originality.** Compared with `articles/data-science.md` by six-word overlap: the only shared runs are house boilerplate (status line, captions, exposure-band paragraph, closing lines), as in other reviewed articles. Three sentences followed Handbook wording too closely and one followed the Stanford page closely; all four were reworded (see Fixes). No direct quotes from sources.

## Numbers checked

BLS Employment Projections Table 1.2 (2025 employment and median wage, 2025–35 projections; stored copy retrieved 31 Dec 2026). The source gives figures in thousands:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Statisticians 15-2041 | 31,300 → 34,700; +11.0%; 1,900; $105,650; master's | 31.3 → 34.7; 3.4, 11.0; 1.9; $105,650; master's | OK |
| Data scientists 15-2051 | 275,600; +34.6%; 24,800; $120,230; bachelor's | 275.6; 95.4, 34.6; 24.8; $120,230; bachelor's | OK |
| Actuaries 15-2011 | 31,200; +9.2%; 1,500; $130,000; bachelor's | 31.2; 2.9, 9.2; 1.5; $130,000; bachelor's | OK |
| Operations research analysts 15-2031 | 113,100; +11.9%; 7,500; $88,940; bachelor's | 113.1; 13.5, 11.9; 7.5; $88,940; bachelor's | OK |
| Market research analysts 13-1161 | 952,700; +7.0%; 82,000; $78,760; bachelor's | 952.7; 66.3, 7.0; 82.0; $78,760; bachelor's | OK |
| Epidemiologists 19-1041 | 12,800; +18.7%; 800; $87,220; master's | 12.8; 2.4, 18.7; 0.8; $87,220; master's | OK |
| Survey researchers 19-3022 | 9,800; −4.8%; 600; $69,460; master's | 9.8; −0.5, −4.8; 0.6; $69,460; master's | OK |
| Mathematical science teachers, postsecondary 25-1022 | 57,100; +1.7%; 3,900; $79,940; doctoral | 57.1; 1.0, 1.7; 3.9; $79,940; doctoral or professional | OK |
| Statistical assistants 43-9111 | 5,100; −1.8%; 500; $50,330; bachelor's | 5.1; −0.1, −1.8; 0.5; $50,330; bachelor's | OK |
| Total, all occupations | 170.3 million; +3.5%; $50,980 | 170,280.8; 5,917.6, 3.5; $50,980 | OK |

Other sources:

| Item | Article | Source | Result |
|---|---|---|---|
| Handbook (modified 29 Oct 2026): statisticians' bottom 10% < $64,000, top 10% > $174,050 | yes | same | OK |
| Same: employers 16, 15, 15, 10, 8 | yes | same | OK |
| Same: about 2,000 openings a year for mathematicians and statisticians together | yes | same | OK |
| Same: AI not mentioned | yes | no mention of AI or SI | OK |
| Same: why demand grows; bachelor's for some entry jobs; federal minimum; advancement | facts right, wording close to the source | same facts | Fixed (reworded; digital-data point added) |
| Same: no license or certification listed | yes | none listed | OK |
| BLS exposure page: four levels; SI is BLS's term for AI; not a forecast of growth or decline; updated 30 Nov 2026 | yes | same | OK |
| ASA bachelor's degrees PDF: 1,128 (2011) … 5,696 (2025), all 15 years; CIP 27.05, plus 27.06 Applied Statistics from 2020; NCES data | yes | same | OK |
| ASA degree data page: biostatistics reported separately | "biostatistics not included" | same | OK |
| ASA accreditation: GStat recognizes an advanced degree, no experience; PStat 5 years, evidence, development, two referees; $120 | "fee for each is $120" | PStat fee $120; no GStat fee stated | Fixed |
| College Board 2025: AP Statistics 266,791 students, 60.3% scored 3+ | yes | same | OK |
| Stanford, *Canaries* (revised 12 Aug 2026): ADP, through June 2026, ages 22–25, 19% gap, mainly less hiring, concentrated where AI substitutes, no economy-wide displacement, early descriptive indicators | "occupations most exposed to AI" | "AI-exposed occupations" compared with less-exposed peers | Fixed ("most" removed, comparison group stated, reworded) |

## Fixes made
- `articles/statistics.md`:
  - Big picture, "Why BLS expects growth": reworded away from Handbook wording; added the Handbook's point about growing digital data.
  - How people get there: the bachelor's and federal-jobs sentence and the "Moving up" sentence were reworded.
  - Degrees and credentials: "the application fee for each is $120" changed to the PStat fee only; the ASA page gives no GStat fee.
  - AI section: the Stanford sentence no longer says "most exposed", names the comparison group (young workers in less exposed occupations) and was reworded.
- No CSV, `charts.json` or SVG changes.

## Follow-ups (not blocking)
1. The table's short job descriptions were not checked line by line against each Handbook's What They Do tab. They are plain descriptions.
2. Epidemiologists, survey researchers, actuaries, market research analysts and postsecondary teachers have Handbook pages but are unlinked in the table; linking them is optional.
3. The ASA PDF file name says "mostrecent2024" but the table runs to 2025; the article cites it correctly as 2003–2025. If ASA renames the file, the link will need updating.
4. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with other articles).
5. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).
6. The ladder uses British "practised" and "modelling". A house spelling rule is still not in `brand/VOICE.md`.

## Web use
11: 0 searches; 11 page fetches (BLS Table 1.2 four times, at offsets 0, 40000, 60000 and 100000; Handbook Mathematicians and Statisticians; BLS exposure categories; ASA bachelor's degrees PDF; ASA degree data page; ASA accreditation; College Board 2025 PDF; Stanford Digital Economy Lab page).

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
