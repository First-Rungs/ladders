# Review: What reaching Leadership 100 opens up (article, draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the article). Pull request #32, branch `articles/leadership`. Files: `articles/leadership.md`, `articles/data/leadership/*` (3 CSVs, `charts.json`, 3 SVGs), `tools/article-charts.mjs`, `site/build.mjs`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (29/29), `npm run check` (all pass, 6 ladders) and `node site/build.mjs` (6 ladders, 51 rung pages, plus `/ladders/leadership/opportunities/`) all pass, before and after the fixes. The article page renders three inline SVG figures and seven h2 sections, with no raw Markdown left over. The ladder page links to it.
2. **Charts.** `node tools/article-charts.mjs` reproduces the committed SVGs byte for byte (before fixes). Every bar label matches its CSV row. Bar lengths are proportional (pay: 326.0 px = $213,990, and $149,280 → 227.4 px; growth: 326.0 px = 24.2%, and 7.2% → 97.0 px; supervisors: span −3.7 to +5.4, with 5.4% → 193.5 px and −3.7% → 132.5 px drawn left of the zero line). Every CSV value matches the article.
3. **Sources.** Each figure was checked on the cited page on 4 Dec 2026 (results below). BLS pages show May 2025 wages and 2025–35 projections, as the article says.
4. **Wording.** The article uses plain words and says "kids" (once), never "children". It gives no career advice and says so twice. No borrowed brand words appear. ("Patrol leader, Scouts BSA" is the Scouting America role named in the ladder's own crosswalk.) The text is not copied or closely reworded: short phrases that track BLS are attributed, and the only direct quote is now verbatim.
5. **Code.** `md(text, shift)` keeps the old default (`shift = 1`), so ladder pages are unchanged. The chart inliner only accepts `data/<id>/<chart>.svg` and throws if a chart file is missing. The SVGs come from our own CSVs, not from outside input.

## Numbers checked
BLS Employment Projections, Table 1.2 (emp-by-detailed-occupation.htm), 2025–35:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Management jobs, 2025 / 2035 | 13.7M / 14.5M | 13,683.4k / 14,527.6k | OK |
| Management growth | 6.2% | 6.2 | OK |
| All jobs growth | 3.5% | 3.5 | OK |
| All jobs employment, 2025 (supervisors.csv) | 170,280,800 | 170,280.8k | OK |
| All jobs openings (growth.csv) | 17,461,800 | 17,461.8k | OK |
| Management openings (growth.csv) | 1,081,700 | 1,081.7k | OK |
| Chief executives: change, openings, wage | +3.2%, 19,100, $213,990 | 3.2, 19.1k, 213,990 | OK |
| General and operations managers | +5.0%, 285,000 | 5.0, 285.0k | OK |
| Human resources managers | +5.5%, 16,800 | 5.5, 16.8k | OK |
| Training and development managers | +6.4%, 4,100 | 6.4, 4.1k | OK |
| Medical and health services managers | +24.2%, 62,300 | 24.2, 62.3k | OK |
| Social and community service managers | +7.2%, 18,500 | 7.2, 18.5k | OK |
| Entry education and experience, six jobs | Bachelor's; 5+ yrs (CEO, GOM, HR, T&D); <5 yrs (medical, social) | same | OK |
| Supervisors of office workers | 1,506,100; +0.1%; $69,500; HS diploma | 1,506.1k; 0.1; 69,500; HS | OK |
| Supervisors of retail sales workers | 1,419,800; −3.7%; $48,520 | 1,419.8k; −3.7; 48,520 | OK |
| Supervisors of food service workers | 1,236,400; +5.4%; $44,080 | 1,236.4k; 5.4; 44,080 | OK |
| Supervisors of production workers | 679,900; +1.8%; $74,450 | 679.9k; 1.8; 74,450 | OK |
| Customer service representatives | −5.3% | −5.3 | OK |
| Office and admin support | −4.0%, 752,100 | −4.0, −752.1k | OK |
| Sales and related | −1.4% | −1.4 | OK |

BLS Occupational Outlook Handbook, May 2025 wages:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Management median; all jobs median | $126,520; $50,980 | same, May 2025 | OK |
| Management openings a year | about 1.1 million | "About 1.1 million openings" | OK |
| Master's as typical entry: principals, postsecondary administrators | yes | yes | OK |
| Chief executives median / 10th / 90th | $213,990 / $75,700 / $507,730 | same | OK |
| General and operations managers | $105,770 / $50,090 / $253,390 | same | OK |
| Human resources managers | $149,280 / $88,200 / $267,810 | same | OK |
| Training and development managers | $133,000 / $79,550 / $233,600 | same | OK |
| Medical and health services managers | $123,860 / $73,390 / $224,340 | same | OK |
| Social and community service managers | $80,390 / $53,150 / $132,260 | same | OK |
| OOH rounded growth (24%, 7%) | as noted | 24%, 7% | OK |
| Top executives advance from lower management or supervisory jobs | yes | yes | OK |
| Master's: some HR and T&D jobs require one; some health employers prefer one | yes | yes | OK |
| MBA for top executives | "large companies may prefer an MBA" | "Top executives of large corporations may have [an] MBA" | **Fixed** (overreach) |

Other sources:

| Item | Article | Source | Result |
|---|---|---|---|
| News release date | 27 Aug 2026 | Thursday, August 27, 2026 (USDL-26-1422) | OK |
| Health care support plus practitioners share of new jobs | almost a third | "almost one-third of all new jobs" | OK |
| Office and admin support is the fastest-shrinking group; reason | automation tools incl. AI | same (major groups) | OK; "major job group" added |
| Sales decline reasons | online shopping, AI sales tools | e-commerce, AI tools in sales | OK |
| MLR authors and date | Machovec, Rieley, Rolen, Feb 2025 | same (10 Feb 2025) | OK |
| MLR: communication and client work hard for AI; declines for CSRs and claims adjusters | yes | yes (−5.0%, −4.4% to 2033) | OK |
| Deming: high-social jobs grew nearly 12 points, math-heavy low-social jobs shrank 3.3 points, 1980–2012; QJE 132(4) 1593–1640 | yes | yes | OK |
| NCES: 880,200 master's in 2021–22; business 205,800 (23%), largest field; updated May 2024 | yes | yes | OK |
| BLS exposure page: title | "Super Intelligence (SI) exposure categories" | genuine page title | OK |
| Four levels: low, moderate, high, very high; covers every projected occupation | yes | yes | OK |
| Exposure does not by itself mean jobs will be lost | yes | "Exposure does not imply job loss…" | OK |
| Quote "Super Intelligence (SI), also known as artificial intelligence or AI." | presented as a direct quote | page reads "Super Intelligence or SI (also known as artificial intelligence or AI)" | **Fixed** (quote made verbatim) |
| "In November 2026 BLS published…" | Nov 2026 | No release date given. The page says the categories were "published alongside the 2025–35 projections" and was last modified 30 Nov 2026 | **Fixed** (date claim) |
| Ladder crosswalk: patrol leader about rung 40, master's in organizational leadership about rung 100 | yes | ladder.yaml | OK |
| Rung 100 description | develops leaders, brings groups together, works out what holds an organization back | rung 100 summary | OK |

## Fixes made
- `articles/leadership.md`: the MBA sentence now says top executives of large companies "may have" an MBA, as BLS does. The AI exposure item now says "alongside its 2025–35 forecasts" in place of "in November 2026", and quotes BLS verbatim. The Sources entry now reads "page last updated 30 November 2026". "The group" became "the major job group", to match BLS's comparison.
- `articles/data/leadership/growth.csv` and `growth.svg`: "All jobs in the US" (+3.5%) moved above "Chief executives" (+3.2%), so the bars run largest to smallest. The SVG was regenerated with `node tools/article-charts.mjs`.

## Notes (not blocking)
1. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges.
2. The BLS print view (`/ooh/.../print/top-executives.htm`) still serves May 2024 figures. The article correctly links the live pages, which show May 2025.
3. `charts.json` `note` fields are not drawn in the SVGs. Either render them or drop them.
4. The OOH links mix `/ooh/` and `/OOH/` and include `?view_full`. They all resolve, but a later pass could normalise them.

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
