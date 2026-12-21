# Review: What reaching Building Maintenance, Cleaning and Facility Services 100 opens up (article, draft)

Reviewed 21 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/building-maintenance-and-services`, PR #1008. Files: `articles/building-maintenance-and-services.md`, `articles/data/building-maintenance-and-services/*`.

**Verdict: PASS WITH FIXES**

Every pay, job, forecast and openings figure was right. The faults were in the wording: one BLS hedge was hardened, robot sales from two reports were set side by side against the publisher's advice, and a study's finding on workloads was given without its cause.

## Checks
1. **Build and checks.** `npm run check` passes after the fixes. `npm test` and `node site/build.mjs` were not run.
2. **Charts against data.** `node tools/article-charts.mjs` left no diff. CSVs, table, `charts.json` and sources agree. The three SVGs were rendered and looked at: no label is clipped or overlaps.
3. **Derived figures.** Computed again: 5,817,600 jobs; 691,000 openings a year; 22.7 cleaning jobs for each facilities manager job.
4. **Ladder.** First paid job at rung 40, the rung 100 summary and can-do, and all eight credential placements match `ladder.yaml` and the rung pages.
5. **Exposure bands.** All five match `catalog/automation-exposure.csv`: 37-2011 "higher" (robots); 37-2012 "some" (robots); 37-1011 "some" (AI); 49-9071 and 11-3013 "lower".
6. **Links and voice.** Every outside source link opened through the web tool and is what the article says it is. No career advice, no "kid", no hype.

## Numbers against sources

| Job | Median / 10th / 90th | Jobs 2025 | Change | Openings | Result |
|---|---|---|---|---|---|
| Facilities managers | $106,660 / $64,480 / $176,120 | 165,900 | +4.6% (7,600) | 14,200 | OK |
| General maintenance and repair workers | $49,590 / $35,350 / $77,180 | 1,621,800 | +4.2% (68,600) | 148,700 | OK |
| Supervisors of housekeeping and janitorial workers | $49,100 / $35,520 / $76,430 | 265,200 | +3.2% (8,400) | 30,800 | OK |
| Janitors and cleaners | $36,840 / $28,640 / $50,270 | 2,432,600 | +2.2% (53,600) | 321,800 | OK |
| Maids and housekeeping cleaners | $35,510 / $27,640 / $48,570 | 1,332,100 | +0.6% (7,400) | 175,500 | OK |
| All U.S. jobs | $50,980 | 170,280,800 | +3.5% (5,917,600) | 17,461,800 | OK |

| Item | Source | Result |
|---|---|---|
| Maintenance workers: manufacturing $61,500; hotels and food services $39,590 | same | OK |
| Facilities managers: manufacturing $129,620; health care $98,190 | same | OK |
| "Most" openings come from replacing workers | "Most" for janitors only; "many" for the other two, and for managers the statement covers administrative services managers too | Fixed |
| Entry education, experience and training, five jobs | same | OK |
| New York outline: 4,000 hours; at least 144 hours of instruction a year; March 2022 | same, but the total is "approximate" | Fixed |
| Section 608: types; 3 Mar 2026 | same; EPA's updates page says it also covers substitutes such as HFCs | Added |
| SMT: five courses, final exams, no experience to enroll | same | OK |
| FMP: no prerequisites, four modules, assessments, 21 Aug 2024 | same | OK |
| CFM: 5 years, or 3 with a facility management degree; exam | same, plus an ethics assessment or coursework | Fixed |
| IFR 2024: more than 25,000 cleaning robots, +34%, mainly floors | same, from a sample of 294 suppliers, not projected to the industry | Wording fixed |
| IFR 2025: almost 250,000 professional service robots, +24%; cleaning third | same, from a sample of 238; no count for cleaning robots | Wording fixed |
| BLS exposure categories: four levels, relative, not a forecast, 30 Nov 2026 | same | OK |

## Fixes made
All in `articles/building-maintenance-and-services.md`. No data file or chart changed.
- **Openings:** "most" is now kept for janitors and "many" for the other two.
- **Robot sales:** the text now says the figures come from a sample of suppliers that changes each year, that the federation advises strongly against comparing reports, and that the 2026 release gives no count of cleaning robots. "Again ranked third" was such a comparison, so "again" was removed.
- **Cleaning study:** the abstract links heavier workloads to outsourcing and looser labor rules; the article left that out. It now says so. "Researchers in Italy" was removed because the abstract does not name the country studied. The heading "Robots are still rare in much of this work" rested on this one study and now says so. The text states that only the abstract was read.
- **BLS exposure bullet:** the sentence saying the levels "say little about cleaning robots" read like a BLS finding. It now separates what BLS says (most sources are about language models) from what the page leaves out (robots).
- **Section opening:** the claim about robots now rests openly on the First Rungs bands.
- **Janitors:** "holds demand steady" became "supports demand", and "wider use" of high-tech methods became "continued use", as BLS has them, with a note that the page does not name robots.
- **Credentials:** the CFM ethics step, "about" 4,000 hours, and HFCs (with an EPA source) were added. The Section 608 sentence was close to EPA's wording and was rewritten.
- **Job descriptions:** facilities managers and maids were close to the BLS wording and were rewritten.

## Not verified and follow-ups (not blocking)
1. The cleaning study was checked by its abstract only. The chapter was not opened.
2. IFR's own page for the 2026 release, as read, does not show the ranking or the sample note, so those rest on the Media OutReach copy.
3. The BLS spreadsheet of exposure levels was not opened. The article gives no level for any job.
4. The web tool summarizes pages and mostly read stored copies (the study's dated 4 Oct 2026, the others 15 to 21 Dec 2026). Originality was compared in excerpts, and statements that a page does not mention robots or AI rest on that tool's reading.
5. New York's listed hours do not add up to 4,000 on the page: painting shows as 53, probably 530. The article quotes only the total.
6. The sentence that entry-level tasks change first is shared wording in every article. It matches `docs/AUTOMATION-EXPOSURE.md` and was not checked against outside research.
7. The data links in the captions will not work until the branch merges. Credential placements remain proposals, as the article says.

## Web use
29 web tool calls: 1 search and 28 page fetches (several pages were read twice). One fetch returned no answer and was repeated; none was blocked. This is slightly over the target of about 25.
