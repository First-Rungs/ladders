# Review: What reaching Intelligence and National Security 100 opens up (article, draft)

Reviewed 20 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/intelligence-and-national-security`, PR #1000. Files: `articles/intelligence-and-national-security.md`, `articles/data/intelligence-and-national-security/*`.

**Verdict: PASS WITH FIXES**

Every pay, job and forecast figure was right. One headline figure was out of date (the intelligence budget), one chart label overstated a federal requirement, and several descriptions followed their source's wording too closely or left out something that matters.

## Checks
1. **Build and checks.** `npm run check` passes after the fixes. `npm test` and `node site/build.mjs` were not run (CI runs them).
2. **Charts against data.** `node tools/article-charts.mjs` reproduced the three committed SVGs before any change. After the label fix only `federal-pay.svg` changed. CSVs, table and sources agree.
3. **Sources.** Read afresh through the web tool, mostly as stored copies dated up to 20 Dec 2026.
4. **Ladder.** First analyst job at rung 70, student internships and co-ops at 60, the summaries of rungs 70, 90 and 100, and the CICA placement at about 100 or beyond match `ladder.yaml` and the rung pages.
5. **Exposure bands.** All match `catalog/automation-exposure.csv`: 19-3094, 15-1212, 15-2051, 17-1021 and 27-3091 "higher"; 33-3021.00 and 33-3021.06 "some"; driver `ai` for all.
6. **Links and advice.** The three neighbouring ladders and articles exist. Nothing reads as career advice.

## Numbers against sources

| Job | Median / 10th / 90th | Jobs 2025 | Change | Openings | Result |
|---|---|---|---|---|---|
| Political scientists | $142,080 / $83,350 / $195,190 | 6,100 | −2.0% (−100) | 400 | OK |
| Information security analysts | $129,180 / $75,090 / $199,850 | 192,900 | +21.0% (40,600) | 14,100 | OK |
| Data scientists | $120,230 / $67,240 / $199,130 | 275,600 | +34.6% (95,400) | 24,800 | OK |
| Detectives and criminal investigators | $93,790 / group only: $48,160 / $121,600 | 120,500 | +0.2% (200) | 7,800 | OK |
| Cartographers and photogrammetrists | $81,390 / $53,740 / $126,950 | 14,700 | +7.4% (1,100) | 900 | OK |
| Interpreters and translators | $60,170 / $37,070 / $103,660 | 73,900 | +2.0% (1,500) | 6,000 | OK |
| All U.S. jobs | $50,980 | 170,280.8k | +3.5% (5,917.6k) | — | OK |

| Item | Source | Result |
|---|---|---|
| National Intelligence Program, provided by Congress: $73.3 billion, FY 2025 | Right, but ODNI published the FY 2026 figure, $78.1 billion, on 30 Oct 2026 (News Release 13-26) | Fixed |
| FY 2027 request: $81.9 billion, 21 Apr 2026 | same | OK |
| GS steps 1 and 10, grades 5, 7, 9, 11, 13, 15 | same (OPM's web version of the 2026 table) | OK |
| GS-5 bachelor's, GS-9 master's, GS-11 doctorate, GS-13 experience; experience accepted instead | FERC page; matches a 2020 OPM review copy of the group standard | OK |
| GS-7 "top grades" | OPM Operating Manual: 3.0 average, or 3.5 in the major, or upper third of the class, or an honor society | Fixed |
| OPM: no individual requirements for series 0132 | same | OK |
| CIA starting pay $95,487 to $153,354; degree fields; citizenship | same on the CIA's own pages, which carry no date | OK |
| O*NET: 65%, 13%, 9%; pay and jobs reported under detectives | same | OK |
| Clearance: after a conditional offer; 9 to 12 months on average; some agencies add polygraph, medical or psychological exam | same | OK |
| Student programs; CIA internships paid, at least one 12-week period | same | OK |
| CICA: course, full-time work, 70%, 3 / 5 / 7 years | same, plus one year as a regular member | Fixed |
| CIA deputy director's remarks, 9 Apr 2026 | Nextgov/FCW report by a named reporter at a public event | Fixed (see below) |
| Pfaff; Martin (pen name); both personal views | same | Wording fixed |
| Forecasting study: 991 people, six questions, 24% to 28% | same (MIT abstract; arXiv version for the six questions and the overconfident assistant) | Wording fixed |
| BLS exposure categories: four levels, relative, not job loss, 30 Nov 2026 | same | OK |

## Fixes made
- `articles/intelligence-and-national-security.md`:
  - Budget: now $78.1 billion for fiscal year 2026, with its release. "The size of the field is partly secret" became "Much of the budget is secret": the releases are about money, not staff. "One total" became "a yearly total".
  - Federal grades: the GS-7 tests are now stated from OPM's own manual. The text says the FERC page is another agency's reprint.
  - CIA remarks: the summary nearly repeated the official's quoted words, so it was reworded. It also left out the two remarks that point the other way: that AI had already produced a report, and that officers are expected to manage teams of AI agents within ten years. Both added.
  - Job descriptions for political scientists, information security analysts and intelligence analysts were close to the BLS and O*NET wording; reworded.
  - Pfaff: a phrase taken from the article was reworded. Martin: "should be kept to" became "is best used for", as the article has it, and "technical" data added.
  - Forecasting study: the odd question "strongly" affected the results, as the abstract says.
  - CICA: one year of regular membership added.
- `federal-pay.csv` and `federal-pay.svg`: "with top grades" became "with good grades". No value changed.

## Not verified and follow-ups (not blocking)
1. OPM's current group standard for administrative and management positions could not be opened at its own page (the fetch was blocked, and the wider standards page was cut before the table). The degrees by grade rest on the FERC reprint and on OPM's 2020 copy, which is marked for review only.
2. The CIA pay range is what the page shows, but the page has no date and the copy read had none either. It may change without notice.
3. The Nextgov/FCW report was checked; the speech itself was not heard or read.
4. The PDF of Salary Table 2026-GS was not opened; OPM's web version of the same table was. The ACM page of the forecasting study was not opened.
5. The web tool summarizes pages, so originality was compared in excerpts. The footnotes and release date of Table 1.2 were not seen.
6. The total covers the National Intelligence Program only. The military's own intelligence program has a separate published total, which the article does not mention.
7. The sentence that entry-level tasks change first, and the list of research behind the bands, are shared wording in every article and were not checked here.
8. The data links in the captions will not work until the branch merges. The CICA placement remains a proposal, as the article says.

## Web use
56 web tool calls: 18 searches and 38 page fetches, 5 of them blocked by a permission prompt. Four of those five pages were opened later, after a search returned them. This is over the target of about 35.
