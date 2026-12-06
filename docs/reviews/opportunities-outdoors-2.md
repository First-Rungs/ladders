# Review: opportunities articles, batch outdoors-2 (draft)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/outdoors-2`. Files: `articles/<id>.md` and `articles/data/<id>/*` (`pay.csv`, `growth.csv`, `charts.json`, two SVGs each) for five field ladders, plus the coordinator's `onet_soc` column and "AI and robots, job by job" bullets.

| Article | Verdict |
|---|---|
| `outdoor-leadership-and-guiding` | PASS WITH FIXES |
| `paddlesports` | PASS WITH FIXES |
| `sailing` | PASS WITH FIXES |
| `seamanship-and-boating` | PASS WITH FIXES |
| `wilderness-skills` | PASS WITH FIXES |

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check`, `node site/build.mjs` and `npm test` all pass after the fixes.
2. **Charts.** Before the fixes, `node tools/article-charts.mjs` reproduced every committed SVG byte for byte. After the fixes only `wilderness-skills/pay.svg` and `growth.svg` changed (a job was added); a second run leaves `git status` with no further SVG changes. Every bar label and value matches its CSV row, and every CSV value matches the article text and table.
3. **Sources.** Each BLS figure below was checked on the cited Handbook page (all pages last modified 27 Aug 2026, May 2025 wages, 2025–35 projections). The shared numbers ($50,980; +3.5%; 27 Aug 2026 release) are reused from the Leadership and Reading reviews; the news release itself was not reopened.
4. **AI exposure bands.** Each band was checked against `catalog/automation-exposure.csv` for the row's `onet_soc`, and each `onet_soc` list against the SOC codes BLS gives on the Handbook page. One group was wrong (see Fixes).
5. **Wording.** No "kid" or "kids", no exclamation marks, no hype, no career advice; each article ends with the "None of this says what any one young person should do" sentence. No copied sentences; the "judgment calls no machine makes" phrase is quoted from the ladder itself. Links point to the pages that hold the numbers.
6. **Rung 100 and crosswalks.** Each rung 100 summary matches `rungs/100.md`, and every crosswalk rung matches `ladder.yaml` (two top-edge notes added, below).

## Numbers checked

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Tour and travel guides: median / 10th / 90th | $38,120 / $28,520 / $60,930 | same | OK |
| Tour and travel guides: jobs, change, openings | 62,200; +6% (+3,900); about 11,900 | same | OK |
| Tour and travel guides: 9% self-employed; HS diploma, moderate-term OJT; state license for hunting, fishing or recreational trips "may" be needed; part-time common, seasonal, weather | yes | same | OK |
| Tour and travel guides: SOC | 39-7012 (one detailed job) | 39-7010, covering 39-7011 and 39-7012 | **Fixed** |
| Recreation workers: median / 10th / 90th | $36,560 / $27,600 / $50,410 | same | OK |
| Recreation workers: jobs, change, openings | 346,900; +4% (+15,000); about 67,000 | same | OK |
| Recreation workers: HS diploma, no experience, short-term OJT; most full time, many part-time/irregular/seasonal; camp counselors in day or overnight camps | yes | same | OK |
| Recreation workers: "some work only in the summer" (paddlesports) | all recreation workers | said of camp counselors | **Fixed** |
| Recreation workers: "may spend much of their time outdoors" (wilderness) | all recreation workers | "some" | **Fixed** |
| Coaches and scouts: median / 10th / 90th | $47,320 / $28,790 / $98,860 | same | OK |
| Coaches and scouts: jobs, change, openings | 298,800; +6% (+18,100); about 36,400 | same | OK |
| Coaches and scouts: bachelor's, range from no credential; 18+, CPR, first aid; governing bodies | yes | same | OK |
| Water transportation group: median / 10th / 90th | $71,860 / $37,810 / $145,560 | same; percentiles only for the group | OK |
| Group: jobs 2025 / 2035, change, openings | 85,900 / 89,000; +4% (+3,100); about 8,600 | same | OK |
| Ship engineers: median; jobs; change | $109,530; 8,800; +3% (+200) | same | OK |
| Captains, mates and pilots: median; jobs; change | $92,460; 41,300; +4% (+1,700) | same | OK |
| Sailors and marine oilers: median; jobs; change | $51,520; 33,000; +3% (+1,100) | same | OK |
| Motorboat operators: median; jobs; change | $47,520; 2,800; +5% (+100) | same | OK |
| Motorboat operators: duties | "carry people or goods" | few passengers; fishing charters and tours among the uses | **Fixed** |
| Water transportation: MMC, TWIC, STCW, hearing/vision tests, drug screening, passport, first aid, state pilot license; 1 month–1 year OJT; 3 years oiler → third engineer; USMMA reserve or active duty; schedules; bulk goods (iron ore, grain); no AI mention | yes | same | OK |
| Sailing: "All three jobs grow at about the pace of all jobs" | about the pace | coaches +6% "faster than average" | **Fixed** |
| Forest and conservation workers (added): median / 10th / 90th | $43,680 / $33,780 / $57,220 | same | Added |
| Forest and conservation workers: jobs, change, openings | 14,700; −2% (−200); about 2,200 | same | Added |
| Forest and conservation workers: HS diploma, no experience, moderate-term OJT; outdoors, remote, all weather; part-time and seasonal common; automation and remote sensing expected to reduce demand | yes | same | Added |
| Handbook pages name AI | no (all five pages) | no | OK |
| BLS exposure page: four levels; "also known as artificial intelligence or AI"; exposure does not by itself mean job loss; updated 30 Nov 2026 | yes | same | OK |
| Bands: coaches and scouts 27-2022.00; recreation workers 39-9032.00; captains 53-5021.00; sailors 53-5011.00 | some | some | OK |
| Bands: ship engineers 53-5031.00; motorboat operators 53-5022.00 | lower; higher | lower; higher | OK |
| Bands: tour guides and escorts 39-7011.00; travel guides 39-7012.00 | "higher" for the whole group | some; higher | **Fixed** |
| Band: forest and conservation workers 45-4011.00 | higher | higher | Added |

## Fixes made
- **Tour and travel guides (outdoor-leadership-and-guiding, paddlesports, wilderness-skills).** The drafter coded the whole Handbook group as 39-7012 (travel guides only), so the bullet gave the group the "higher" band. BLS counts the group as 39-7010 (tour guides and escorts, 39-7011, and travel guides, 39-7012), and the two fall in different bands. `pay.csv` now has `soc` 39-7010 and `onet_soc` `39-7011.00;39-7012.00`, and each bullet names the detailed jobs: travel guides higher, tour guides and escorts some.
- **wilderness-skills.** The article had only two jobs and a placeholder ("Their figures will be added once they are checked"). Forest and conservation workers were added from their Handbook page: table row, both charts, big-picture bullets, growth paragraph, entry route, a BLS line that automation is expected to reduce demand, the band (higher) and the source list. The placeholder is gone; conservation scientists and foresters are left for a follow-up.
- **paddlesports.** "Some work only in the summer" now says some camp counselors, as BLS does. The ACA Instructor Trainer Educator is now "at the top edge of rung 100, and usually reached beyond it", as `ladder.yaml` notes.
- **seamanship-and-boating.** Motorboat operators' duties follow BLS (small boats with a few passengers, such as fishing charters or tours). The crosswalk now places Master of unlimited tonnage at the top edge of rung 100 and often beyond, as `ladder.yaml` notes.
- **sailing.** The growth paragraph now says "at least about as fast as all jobs" (coaches are +6%, faster than average).
- **outdoor-leadership-and-guiding.** The "judgment calls no machine makes" quote is from the ladder's `why_it_matters`, not its summary; the attribution is fixed.

## Follow-ups (not blocking)
1. The water transportation "What they do" cells are the drafter's own wording; they were checked against the Handbook duties and are fair, but a later pass could align them more closely.
2. Wilderness skills: conservation scientists and foresters (19-1031, 19-1032; both "some", and the 19-1031 detailed jobs .02 and .03 also "some") could be added once their Handbook page is checked.
3. Outdoor leadership: the permits bullet rests on the ladder's own scope and sources (NPS, Forest Service, BLM), not on BLS; it reads as the ladder's statement and is acceptable, but the land-manager pages were not opened in this review.
4. None of the articles cites a peer-reviewed study or the BLS AI fact sheet; the drafter did not read the 27 Aug 2026 news release or the fact sheet. The per-job BLS exposure levels (XLSX linked from the exposure page) are not cited.
5. Several pages fetched were served from the fetch tool's stored copy dated 5 Dec 2026; their "last modified 27 Aug 2026" dates match.
6. Caption data links point to `github.com/.../blob/main/...` and 404 until merge (as in earlier batches).

## Web use
8 WebFetch calls, 6 successful: BLS Handbook pages for tour and travel guides, recreation workers, coaches and scouts, water transportation workers and forest and conservation workers; BLS AI exposure categories page. Two calls were refused while the shared 100-an-hour budget was exhausted; the forest and conservation workers page was fetched after a wait. No searches. Nothing is marked unverified.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
