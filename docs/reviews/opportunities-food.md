# Review: Opportunities articles, food batch (drafts)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/food`. Files: `articles/<id>.md` and `articles/data/<id>/*` (`pay.csv`, `growth.csv`, `charts.json`, `pay.svg`, `growth.svg`) for seven ladders. The review covers the drafter's commit and the coordinator's later edits: an `onet_soc` column in each `pay.csv` and an "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker. The coordinator also quoted an unquoted comma in the all-jobs `source` cell of three `pay.csv` files (crop farming, horticulture and gardening, livestock and ranching). The quoted cells now parse as eight columns.

## Verdicts

| Article | Verdict |
|---|---|
| Animal Science | **PASS WITH FIXES** |
| Baking and Pastry | **PASS** |
| Crop Farming | **PASS WITH FIXES** |
| Culinary Arts | **PASS WITH FIXES** |
| Food Science | **PASS** |
| Horticulture and Gardening | **PASS WITH FIXES** |
| Livestock and Ranching | **PASS WITH FIXES** |

No article is rejected.

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check` (449 ladders, all checks passed, including voice), `node site/build.mjs` (449 ladders, 3,506 rung pages) and `npm test` (217/217) all pass after the fixes. Each of the seven `/ladders/<id>/opportunities/` pages renders with its `pay` and `growth` figures.
2. **Charts against data.** `node tools/article-charts.mjs` was rerun before and after the fixes. `git status` shows no SVG changes either time, so the committed SVGs match their CSVs. The new `onet_soc` column does not change any drawing. Every `pay.csv` and `growth.csv` value matches the article table and text. The all-jobs rows are gray ($50,980; +3.5%). Jobs that BLS pays only by the hour (restaurant cooks) are left out of the pay chart, and the caption says so.
3. **Sources.** Every number in the tables below was checked against the cited BLS page with the web fetch tool on 6 Dec 2026. The pages show May 2025 wages and 2025–35 projections. All links point to the pages that hold the numbers.
4. **AI exposure bands.** Each band in the "AI and robots, job by job" bullets was checked against the `overall_band` in `catalog/automation-exposure.csv` for the job's `onet_soc`. All 30 named jobs match. Two pay.csv rows are broad BLS groups whose O*NET jobs carry different bands: cooks (35-2010) and grounds maintenance workers (37-3000). The draft showed no band for them. I named the detailed jobs by band, as the brief allows (see Fixes). The method itself was not reviewed; it was approved by Jordan on 6 Dec 2026.
5. **Rung 100 and crosswalk.** Each article's rung 100 summary and each crosswalk rung was checked against `ladders/<id>/ladder.yaml` (`credential_crosswalk`, `scope`) and `rungs/100.md`. Every rung named is correct. The "Beyond 100" claims (ACAS board certification; executive pastry chef and higher ACF pastry certifications) match the ladder scope notes. The articles leave some crosswalk entries out (for example the ACFEF apprenticeships at 60 and 70 on Baking and Pastry, and the Produce Safety Alliance and GAP entries on Horticulture). That is acceptable, because nothing listed is misplaced. Each crosswalk bullet says the mappings are proposals until the issuers confirm them.
6. **Wording.** "Kid" and "kids" do not appear. There are no exclamation marks, hype words or Patrol Family words. No article gives career advice, and each closes with the "none of this says what any one young person should do" sentence. No sentence is copied from a source. The two quotes from the BLS exposure page are verbatim. Short phrases that track BLS are attributed.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections; "last modified" dates as shown on each page):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Agricultural and food scientists (modified 29 Oct 2026): group jobs, growth, openings, pay range | 37,400; +6%; about 2,700; $48,730 to $142,300 (group only) | same | OK |
| Animal scientists: median, jobs, change | $68,940; 3,400; +6% (+200) | same | OK |
| Food scientists and technologists: median, jobs, change | $88,720; 14,100; +6% (+900) | same | OK |
| Soil and plant scientists: median, jobs, change | $78,850; 19,900; +7% (+1,300) | same | OK |
| Growth reasons: research into methods, pests, disease, changing weather | yes | yes | OK |
| Bachelor's typical; employers may prefer or require a master's or doctorate; Ph.D. for some research; internships highly recommended; licence for some, particularly plant and soil, varies by state; certifications generally not required | yes | yes | OK |
| No mention of AI or automation | yes | yes | OK |
| Agricultural and food science technicians (modified 29 Oct 2026): openings; entry education; trained on the job | about 5,900; associate's; yes | same | OK |
| Agricultural technicians: median / 10th / 90th; jobs; change | $49,630 / $35,980 / $76,480; 19,500; +5% (+1,100) | same | OK |
| Food science technicians: median / 10th / 90th; jobs; change | $52,130 / $39,820 / $78,820; 20,800; +5% (+1,000) | same | OK |
| Food science technicians by industry | $63,270 beverage and tobacco; $50,590 food manufacturing | same | OK |
| Farmers, ranchers and other agricultural managers (modified 27 Aug 2026): median / 10th / 90th | $89,900 / $54,320 / $160,020 | same | OK |
| Farmers: jobs; change; openings; self-employed | 788,700; −3% (−26,500); about 70,800, all replacement; 67% | same | OK |
| Farmers: high school diploma; 5 years or more experience; fewer but larger farms; larger farms invest in productivity technology; slim margins | yes | yes | OK |
| Farmers: degrees in agriculture "may need less experience" | crop, livestock, animal science | "may not need additional work experience"; no associate's or bachelor's named | **Fixed** |
| Farmers: optional certification (coursework, bachelor's, farmland management experience, exam) | yes | yes | OK |
| Agricultural workers (modified 29 Oct 2026): openings; pay range for the group | about 111,500; $31,270 / $47,880 | same | OK |
| Agricultural equipment operators: median; jobs; change | $41,730; 66,900; +9% (+5,700) | same | OK |
| Crop, nursery and greenhouse farmworkers: median; jobs; change | $35,660; 546,800; −2% (−13,200) | same | OK |
| Farm, ranch and aquacultural animal farmworkers: median; jobs; change | $36,670; 202,100; −3% (−6,400) | same | OK |
| Animal breeders: median; jobs; change | $51,130; 6,900; +3% (+200) | same | OK |
| Technology limits demand; automated tractors, robotic harvesters, advanced irrigation favour operators; small farms selling directly "might create opportunities" | yes | yes | OK |
| No formal credential; up to 1 month of training; operators need more; pesticide licence "might" be needed | yes | yes | OK |
| Animal breeders licensed in "some states" | livestock | "in a few states, certain types of animal breeders must be licensed" | **Fixed** |
| Veterinarians (modified 29 Oct 2026): median / 10th / 90th; jobs; change; openings | $130,100 / $73,920 / $215,700; 91,100; +9% (+8,600); about 3,100 | same | OK |
| Veterinarians: growth from pet spending, treatment options, aging pets; DVM about 4 years; all states require a qualifying exam | yes | yes | OK |
| Veterinary technologists and technicians (modified 27 Aug 2026): median / 10th / 90th; jobs; change; openings | $47,380 / $35,710 / $63,180; 131,400; +9% (+12,300); about 13,400 | same | OK |
| Vet techs: associate's typical; technologists bachelor's; "most states" require an exam | yes | yes | OK |
| Postsecondary teachers (modified 27 Aug 2026): agricultural sciences teachers median; jobs; change | $98,700; 10,900; +3% (+300) | same (subject's own figure, not +7%) | OK |
| Postsecondary teachers: openings for all subjects; Ph.D. typical; master's may be enough at some community colleges | about 103,300 (footnoted as all subjects); yes | same | OK |
| Bakers (modified 29 Oct 2026): median / 10th / 90th; jobs; change; openings | $37,160 / $28,120 / $49,020; 262,400; +6% (+14,500); about 36,500 | same | OK |
| Bakers by industry | $41,140; $37,640; $37,240; $37,180 | same | OK |
| Bakers: 10% self-employed; part-time common; diet, population and income growth, cupcakes, pies and cakes | yes | yes | OK |
| Bakers: no formal credential; employers may prefer or require a diploma; training up to 1 year; apprenticeships months or years; programs 1 to 2 years; food safety certification, state or local health department | yes | yes | OK |
| Bakers: high-volume mixing machines and ovens that "may be automated"; no mention of AI | yes | yes | OK |
| Chefs and head cooks (modified 27 Aug 2026): median / 10th / 90th; jobs; change; openings | $62,470 / $37,900 / $98,560; 220,300; +7% (+14,400); about 25,200 | same | OK |
| Chefs: high school diploma; 5 years or more; line cooks promoted; culinary programs; commercial-kitchen experience; food handler certification in some states; certification not required; scheduling and purchasing software | yes | yes | OK |
| Cooks (modified 14 Sep 2026): median; hourly 10th / 90th; jobs; change; openings | $36,640; $12.85 / $22.84 an hour; 2,705,800; +7% (+183,200); about 393,200 | same | OK |
| Restaurant cooks: hourly median; jobs; change | $17.98; 1,417,500; +12% (+171,400) | same | OK |
| Short order cooks: jobs; change; replaced by more versatile restaurant cooks | 138,700; −5% (−7,200); yes | same | OK |
| Cooks: no formal education; kitchen helper start; programs a few months to 2 years; apprenticeships about 1 year, sanitation, knife skills, equipment | yes | yes | OK |
| Food service managers (modified 29 Oct 2026): median / 10th / 90th; jobs; change; openings; self-employed | $69,390 / $45,960 / $107,640; 344,300; +6% (+19,900); about 38,800; 31% | same | OK |
| Food service managers: high school diploma and several years' experience; food safety certification in some states and localities | yes | yes | OK |
| Chemists and materials scientists (modified 30 Nov 2026): chemists median / 10th / 90th; jobs; change | $91,240 / $58,460 / $160,830; 84,900; +6% (+5,500) | same (range is for chemists) | OK |
| Chemists: openings for the group; food safety in outlook; bachelor's typical | about 6,500 (footnoted); yes; yes | same | OK |
| Grounds maintenance workers (modified 14 Sep 2026): median; hourly 10th / 90th; jobs; change; openings | $40,080; $15.01 / $28.10 an hour; 1,299,200; +5% (+60,100); about 162,500 | same | OK |
| Landscaping and groundskeeping jobs | 1,188,600 | same | OK |
| Grounds growth from homeowners "and large institutions", "cities creating more green space" | horticulture | homeowners; communities adding urban green space (institutions not shown in the fetched text) | **Fixed** (reworded to what was seen) |
| Grounds: no credential; 1 month or less of training; landscape design, horticulture or arboriculture may help; "most states" require a pesticide licence after a test; certification not required | yes | yes | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Employment Projections release: date; all-jobs growth | 27 Aug 2026; 3.5% | same | OK |
| Life, physical and social science third-fastest major group | 7.5% | 7.5%, third | OK |
| Production occupations shrink; automation reduces labour needs | −0.4% | −0.4%; "automated machinery and processes" | OK |
| BLS exposure page: title, four levels, both quotes, date | yes; updated 30 Nov 2026 | same; quotes verbatim | OK |
| `catalog/automation-exposure.csv` bands for 30 named jobs | as listed in each article | `overall_band` for each `onet_soc` | OK |
| Derived: about 26.8 veterinarians per animal scientist ("more than twenty-five") | yes | 91,100 / 3,400 | OK |

## Fixes made
- **Animal Science, Crop Farming and Livestock and Ranching.** The articles said those with a degree in agriculture "may need less experience" (the Crop Farming and Livestock and Ranching drafts named associate's and bachelor's degrees). BLS says those with postsecondary education in agriculture "may not need additional work experience", and it names no degree level. All three now say that.
- **Livestock and Ranching.** "Some states license certain animal breeders" now reads "in a few states certain kinds of animal breeders must be licensed", which keeps the BLS hedge.
- **Culinary Arts.** The bands bullet now names restaurant cooks (35-2014, some exposure), a table row the draft left out. It also names the detailed cook jobs by band, because "cooks (all kinds)" is a broad group with mixed bands: fast food and short order cooks are higher, institution and cafeteria and private household cooks are some, and other cooks are not rated.
- **Horticulture and Gardening.**
  - The bands bullet now names the detailed grounds maintenance jobs by band: landscaping and groundskeeping and pesticide handlers are higher, tree trimmers and pruners are some, and other grounds workers are not rated.
  - In `pay.csv`, the blank `onet_soc` for grounds maintenance workers is now filled with the four O*NET codes, in the same way as the cooks row on Culinary Arts. No SVG changed.
  - The grounds growth sentence now gives only the reasons seen on the page (homeowners; more urban green space).

## Follow-ups (not blocking)
1. The caption data links point to `github.com/.../blob/main/...` and will 404 until the branch merges, as in earlier batches.
2. The `pay.csv` rows for broad groups (cooks, grounds maintenance workers) carry several `onet_soc` codes separated by semicolons. Any later tool that joins on `onet_soc` should split on `;`.
3. Restaurant cooks have no `pay.csv` row because BLS pays them by the hour, so their `onet_soc` lives only inside the cooks row. A later tool may want a separate row that is kept out of the chart.
4. BLS's own job-level exposure levels (XLSX) are still not cited for these jobs. That is open from the Reading review.
5. `charts.json` `note` fields are still not drawn.

## Web use
The shared web-fetch budget (100 an hour) was exhausted when the review began. The first seven attempts were refused, and I waited about 25 minutes in all for it to refill. I then made 18 page fetches. They covered 13 BLS Handbook pages (agricultural and food scientists; agricultural and food science technicians; farmers, ranchers and other agricultural managers, twice; agricultural workers; veterinarians; veterinary technologists and technicians; postsecondary teachers; bakers, twice; chefs and head cooks, twice; cooks; food service managers; chemists and materials scientists; grounds maintenance workers), the Employment Projections news release and the BLS exposure categories page. There were no searches. Every number above was seen on its source, and nothing is marked unverified.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
