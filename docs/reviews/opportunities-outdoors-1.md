# Review: Opportunities articles, batch outdoors-1 (six field ladders, draft)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/outdoors-1`. Files: `articles/<id>.md` and `articles/data/<id>/*` (`pay.csv`, `growth.csv`, `charts.json`, `pay.svg`, `growth.svg`) for animal-training-and-care, conservation-and-natural-resources, equestrian, fishing-and-angling, forestry and landscaping. The review covers the drafter's commit and the coordinator's later edits: an `onet_soc` column in each `pay.csv` and an "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker (none on Landscaping, whose only `pay.csv` job row is a broad group).

**Verdicts**

| Article | Verdict |
|---|---|
| Animal Training and Care | PASS |
| Conservation and Natural Resources | PASS |
| Equestrian | PASS WITH FIXES |
| Fishing and Angling | PASS WITH FIXES |
| Forestry | PASS WITH FIXES |
| Landscaping and Grounds | PASS WITH FIXES |

No article is rejected.

## Checks
1. **Build and tests.** After the fixes, `node tools/article-charts.mjs`, `npm run check` (458 ladders, all checks passed, including voice), `node site/build.mjs` (458 ladders, 3,612 rung pages) and `npm test` (224/224) all pass. Each `/ladders/<id>/opportunities/` page renders with its `pay` and `growth` figures.
2. **Charts against data.** `node tools/article-charts.mjs` was rerun before and after the fixes. Both times `git status` showed no SVG changes, so the committed SVGs match their CSVs. The new `onet_soc` column changes no drawing. Every `pay.csv` and `growth.csv` value matches the article table and text. The all-jobs rows are gray ($50,980; +3.5%). Jobs that BLS pays only by the hour (tree trimmers on Forestry; the four detailed jobs on Landscaping) and fishing and hunting workers (no May 2025 wage) are left out of the pay charts, and the captions say so. The chart alt texts give the right job counts.
3. **Sources.** Every number in the tables below was checked on the cited BLS page with the web fetch tool on 6 Dec 2026. The pages show May 2025 wages and 2025–35 projections. Every link points to the page that holds its numbers. Every non-BLS link (CCPDT, IAABC, Animal Behavior Society, Edinburgh, The Wildlife Society, SSSA, CHA, USHJA, BHS, USCG, FFI, AFS, ISA, SAF, Maine board, NALP, EPA) is one the ladder itself cites in `ladder.yaml` or its rung pages.
4. **AI exposure bands.** Each band in the "AI and robots, job by job" bullets was checked against `overall_band` in `catalog/automation-exposure.csv` for the job's `onet_soc`. All named jobs match (see the table below). Every job in each article's table now appears in its bullet. Three table rows had no band: fishing and hunting workers and tree trimmers and pruners (not in `pay.csv`, because BLS gives no yearly wage for them) and the Landscaping table, which was left without a bullet because its `pay.csv` has only the grounds maintenance group (37-3000). I added them (see Fixes). The four O*NET codes now in the Landscaping `onet_soc` cell (37-3011.00, 37-3012.00, 37-3013.00, 37-3019.00) are exactly the detailed occupations of the BLS group 37-3000, as listed on the Handbook page. Every other `onet_soc` is the `.00` code for the row's own 6-digit SOC. The method itself was not reviewed; Jordan approved it on 6 Dec 2026.
5. **Rung 100 and crosswalk.** Each article's rung 100 summary and every crosswalk rung was checked against `ladders/<id>/ladder.yaml` (`scope`, `credential_crosswalk`) and `rungs/100.md`. Every rung named is correct, including the "past rung 100" note on Animal Training and Care (Animal Behavior Society certifications) and the "work toward the CBCC-KA" at 90. Some crosswalk entries are left out (for example SSSA APSS at 80 on Conservation, CHA Equine Facility Manager at 80 on Equestrian, 4-H horsemanship levels at 20). That is acceptable: nothing listed is misplaced. Each crosswalk bullet says the mappings are proposals until the issuers confirm them.
6. **Wording.** "Kid" and "kids" do not appear. There are no exclamation marks, hype words or Patrol Family words. No article gives career advice; each closes with the "none of this says what any one young person should do" sentence. No sentence is copied from a source; the short quotes ("may be limited by budgetary constraints", "may require some type of credentialing process", "also known as artificial intelligence or AI") are verbatim and attributed. Three phrasings that went beyond their source were fixed (see Fixes).

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections; "last modified" dates as shown on each page):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Animal care and service workers (modified 14 Sep 2026): group jobs, growth, openings, median | about 413,000; +11% "much faster than average"; about 69,400; $35,530 | same | OK |
| Animal trainers: median / 10th / 90th; jobs; change; self-employed | $39,990 / $29,600 / $75,490; 47,800; +4% (+2,000); 39% | same | OK |
| Animal caretakers: median / 10th / 90th; jobs; change; self-employed | $35,360 / $27,250 / $50,060; 365,300; +12% (+44,100); 25% | same | OK |
| Openings given only for the group | yes | yes | OK |
| Growth tied to companion pets and pets treated as family | yes | yes | OK |
| High school diploma; on-the-job training; certification not required but may help; many states require a business licence for the self-employed; marine mammal trainers bachelor's; most zoos require a bachelor's; volunteering and internships at zoos and aquariums | yes | yes | OK |
| Owners spend more on care; dog and horse trainers may take community college or vocational courses | yes | not in the fetch tool's extract | unverified |
| No mention of AI or automation | yes | yes | OK |
| Veterinary assistants and laboratory animal caretakers (modified 29 Oct 2026): median / 10th / 90th; jobs; change; openings | $38,150 / $30,120 / $49,150; 132,100; +9% (+12,000); about 23,200 | same | OK |
| Vet assistants: high school diploma; short-term on-the-job training; certification not mandatory; no AI | yes | yes | OK |
| Zoologists and wildlife biologists (modified 29 Oct 2026): median / 10th / 90th; jobs; change; openings | $76,780 / $49,100 / $126,440; 19,500; +4% (+700); about 1,400 | same | OK |
| Zoologists: government 66%; "may be limited by budgetary constraints"; GIS, modeling, populations, movement, invasive species and disease; bachelor's, master's for higher-level, Ph.D. to lead research; no related experience; no AI | yes | yes | OK |
| Forest and conservation workers (modified 27 Aug 2026): median / 10th / 90th; jobs; change; openings; self-employed | $43,680 / $33,780 / $57,220; 14,700; −2% (−200); about 2,200; 27% | same | OK |
| All-jobs median on that page | $50,980 | $50,980 (total, all occupations) | OK |
| Forest workers: automation reduces demand; remote sensing; high school diploma, driver's licence, pesticide licence in some states, associate's or bachelor's to advance; high injury rate | yes | yes | OK |
| Forest workers: timber and wood pellets "partly offsets" automation | yes | "Despite heightened demand …", jobs still decline | **Fixed** |
| Conservation scientists and foresters (modified 14 Sep 2026): conservation scientists median / 10th / 90th; jobs; change | $73,010 / $47,550 / $110,410; 27,700; +5% (+1,500) | same | OK |
| Foresters: median / 10th / 90th; jobs; change | $76,400 / $50,790 / $109,700; 13,200; +2% (+300) | same | OK |
| Group openings | about 3,000 | same | OK |
| Foresters' employers | state 28%, support activities 12%, federal 11%, local 10%, forestry and logging 10% | same | OK |
| Conservation scientists in government | about two thirds | federal 27% + local 21% + state 19% = 67% | OK |
| Growth: public interest (habitat, water supplies); wildfires; people living near forest land | yes | yes | OK |
| Bachelor's in forestry, natural resources or related; coursework biology, ecology, forest measurement; GIS, remote sensing, modeling; drones, aerial photographs, satellite images; "may require some type of credentialing process"; certification optional; foresters' high injury rate; no AI | yes | yes | OK |
| Environmental scientists and specialists (modified 27 Aug 2026): median / 10th / 90th; jobs; change; openings; bachelor's; no experience | $82,220 / $52,520 / $140,010; 93,400; +6%; about 7,300 | same | OK |
| Police and detectives (modified 27 Aug 2026): fish and game wardens median; jobs; change | $74,060; 6,200; −6% (−400) | same | OK |
| Wardens: bachelor's in wildlife science, biology or natural resources; federal wildlife officers and some state wardens typically do not need one; pay range and openings only for the whole group | yes | yes | OK |
| Agricultural workers (modified 29 Oct 2026): farm, ranch and aquacultural animal farmworkers median; jobs; change | $36,670; 202,100; −3% (−6,400) | same | OK |
| Agricultural workers: group 10th / 90th; openings; horses named | $31,270 / $47,880; about 111,500; yes | same | OK |
| Productivity technology; automated tractors, robotic harvesters, advanced irrigation favour equipment operators; no AI | yes | yes | OK |
| Agricultural workers: "most … get short on-the-job training" | most | "Many … receive short-term on-the-job training of up to 1 month" | **Fixed** |
| Water transportation workers (modified 27 Aug 2026): captains median; jobs; change | $92,460; 41,300; +4% (+1,700) | same | OK |
| Motorboat operators: median; jobs; change; fishing charters | $47,520; 2,800; +5% (+100); yes | same | OK |
| Group 10th / 90th; openings | $37,810 / $145,560; about 8,600 | same | OK |
| Openings "all or most" replacement | all or most | "Many" | **Fixed** |
| Outlook explained by "demand for goods shipped by water" | yes | demand for bulk commodities such as iron ore and grain | **Fixed** |
| MMC and TWIC; sea time, except sailors and marine oilers; no AI or automation | yes | yes | OK |
| Fishing and hunting workers (modified 27 Aug 2026): jobs; change; openings; self-employed | 28,200; −4% (−1,200); about 3,300; 32% | same (all openings replacement) | OK |
| Fishing: pay last updated May 2017; crew share; one of the highest fatality rates, mostly drowning; fish stocks, quotas, catch shares; no formal credential, moderate-term training; Coast Guard course for large vessels; captains licensed; state and regional council permits; GPS, radar, sonar; no AI | yes | yes | OK |
| Grounds maintenance workers (modified 14 Sep 2026): median yearly and hourly; 10th / 90th hourly | $40,080 ($19.27); $15.01 / $28.10 | same | OK |
| Hourly medians: landscaping, tree trimmers, pesticide, all other | $18.82; $24.50; $22.28; $22.53 | same | OK |
| Jobs and change: group, landscaping, pesticide, tree trimmers, all other | 1,299,200 +5% (+60,100); 1,188,600 +5% (+55,600); 25,700 +4% (+1,000); 70,600 +4% (+3,000); 14,200 +4% | same | OK |
| Openings; "faster than average"; homeowners, large institutions, urban green spaces; 20% self-employed; 48% services to buildings; seasonal | about 162,500; yes | same | OK |
| No credential; month or less, pesticide up to a year; horticulture, arboriculture, small-engine repair; "most states" pesticide licence; fertilizer varies; certification not required; tree trimmers' high injury rate; mowers, chain saws, small tractors; no AI | yes | yes | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-jobs growth, 2025–35; release date | 3.5%; 27 Aug 2026 | "grow 3.5 percent"; Thursday, 27 Aug 2026 | OK |
| BLS exposure page: title, four levels, quote, date | Super Intelligence (SI) exposure categories; low, moderate, high, very high; "also known as artificial intelligence or AI"; 30 Nov 2026 | same; quote verbatim; "Exposure does not imply job loss …" | OK |

`catalog/automation-exposure.csv` (`overall_band` for each `onet_soc`):

| Job | Code | Band in article | CSV | Result |
|---|---|---|---|---|
| Zoologists and wildlife biologists | 19-1023.00 | higher | higher | OK |
| Environmental scientists and specialists | 19-2041.00 | higher | higher | OK |
| Forest and conservation workers | 45-4011.00 | higher | higher | OK |
| Farmworkers, farm, ranch and aquacultural animals | 45-2093.00 | higher | higher | OK |
| Motorboat operators | 53-5022.00 | higher | higher | OK |
| Landscaping and groundskeeping workers | 37-3011.00 | higher | higher | Added |
| Pesticide handlers, sprayers and applicators, vegetation | 37-3012.00 | higher | higher | Added |
| Animal caretakers | 39-2021.00 | some | some | OK |
| Conservation scientists | 19-1031.00 | some | some | OK |
| Foresters | 19-1032.00 | some | some | OK |
| Fish and game wardens | 33-3031.00 | some | some | OK |
| Captains, mates and pilots of water vessels | 53-5021.00 | some | some | OK |
| Fishing and hunting workers | 45-3031.00 | some | some | Added |
| Tree trimmers and pruners | 37-3013.00 | some | some | Added (Forestry, Landscaping) |
| Animal trainers | 39-2011.00 | lower | lower | OK |
| Veterinary assistants and laboratory animal caretakers | 31-9096.00 | lower | lower | OK |
| Grounds maintenance workers, all other | 37-3019.00 | not rated | unrated | Added |

## Fixes made
- **Equestrian.** "Most agricultural workers need no formal education and get short on-the-job training" hardened a BLS hedge. It now says BLS lists no formal educational credential and that "many" get short-term on-the-job training of up to a month.
- **Fishing and Angling.**
  - The bands bullet now names fishing and hunting workers (45-3031, some exposure), a table row the bullet left out because the job has no `pay.csv` row.
  - "All or most" of the openings being replacements is now "many"; the Water Transportation page says "many", and only the fishing page says "all".
  - The outlook for water transportation workers is now explained by changes in demand for bulk goods such as iron ore and grain, as the Handbook says, not by "demand for goods shipped by water".
- **Forestry.**
  - The bands bullet now names tree trimmers and pruners (37-3013, some exposure), a table row left out of `pay.csv` because BLS pays it by the hour.
  - "High demand for U.S. timber and wood pellets partly offsets the effect of automation" overstated the source. It now says BLS expects automation to reduce jobs despite strong demand for timber and wood pellets.
- **Landscaping and Grounds.**
  - Added the "AI and robots, job by job" bullet above the marker, with the coordinator-approved wording. It names the detailed jobs by band: landscaping and groundskeeping workers and pesticide handlers are higher, tree trimmers and pruners some, and other grounds maintenance workers not rated.
  - In `pay.csv`, the blank `onet_soc` for the grounds maintenance group is now `37-3011.00;37-3012.00;37-3013.00;37-3019.00`, the same form used for this group on Horticulture and Gardening. No SVG changed.

## Follow-ups (not blocking)
1. Two Animal Care and Service Workers details (owners spending more on pet care; dog and horse trainers taking community college or vocational courses) did not appear in the fetch tool's extract of the page. They are marked unverified above and should be checked by eye before the article leaves Draft.
2. Jobs with no yearly pay (fishing and hunting workers, tree trimmers, the four detailed grounds jobs) have no `pay.csv` row, so their O*NET codes are not in any data file. A later tool that builds the bands bullet should read `growth.csv` or a separate code list as well.
3. The `onet_soc` cell for grounds maintenance workers carries four codes separated by semicolons; any tool that joins on `onet_soc` should split on `;`.
4. The all-jobs pay is cited to the Forest and Conservation Workers page in every article. It is correct there, but a neutral source would read better.
5. Data links in captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (open from earlier reviews). BLS's own job-level exposure levels (XLSX) are still not cited (open from the Reading review).

## Web use
No searches. 18 page fetch attempts: 13 succeeded and 5 were refused because the shared 100-an-hour budget ran out. Three pages were refused (the exposure categories page twice). I waited a few minutes and retried, and all of them opened. Pages read: BLS Handbook pages for animal care and service workers, veterinary assistants and laboratory animal caretakers, zoologists and wildlife biologists, forest and conservation workers, conservation scientists and foresters, environmental scientists and specialists, police and detectives, agricultural workers, water transportation workers, fishing and hunting workers, and grounds maintenance workers; the Employment Projections news release; and the BLS exposure categories page. Each page was fetched successfully once. Non-BLS credential pages were not fetched; their links were checked against the ladders that cite them.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
