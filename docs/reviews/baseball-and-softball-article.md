# Review: What reaching Baseball and Softball 100 opens up (article, draft)

Reviewed 7 Dec 2026 by the Independent Review thread (did not write the article). Pull request #883, branch `articles/baseball-and-softball`. Files: `articles/baseball-and-softball.md`, `articles/data/baseball-and-softball/*` (`pay.csv`, `growth.csv`, `pathway.csv`, `charts.json`, `pay.svg`, `growth.svg`, `pathway.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` and `node site/build.mjs` pass after the fixes. The fixes touch only article text, so the full `npm test` was not rerun.
2. **Charts against data.** `node tools/article-charts.mjs` reproduced all three committed SVGs byte for byte (`git status` clean afterwards). Every bar label and value matches its CSV row and the article: pay $66,710, $50,980 (all jobs, gray), $47,320, $40,710; growth +6%, +6%, +5%, +3.5% (all jobs, gray); pathway 472,598, 41,580, 338,315 and 21,916, which the text rounds to about 472,600, 41,600, 338,300 and 21,900. The `growth.csv` columns not drawn (jobs, numeric change, openings) and the `pathway.csv` shares (8.8%, 6.5%) also match their sources. The pathway chart is a third chart; the NCAA page gives a clear, cited series, as the BRIEF requires.
3. **Sources.** Each figure below was checked on the cited page on 7 Dec 2026 (the web tool served copies retrieved 6–7 Dec 2026). The BLS pages show May 2025 wages and 2025–35 projections and were last modified 27 Aug 2026, as the article says.
4. **Crosswalk and exposure bands.** All four crosswalk rungs match `ladders/baseball-and-softball/ladder.yaml`: American Red Cross First Aid 40; CDC HEADS UP to Youth Sports 50; USA Baseball Baseball Coaches Certification 60; USA Softball ACE Coach Education Program 60. College play "at about rungs 60 to 70" matches the youth-pathway labels in the ladder's description (NCAA, NAIA, junior college at 60 to 70). The rung 100 summary matches `rungs/100.md`. The bullet says the mappings are proposals until issuers confirm them. Bands match `catalog/automation-exposure.csv`: 27-2021.00, 27-2022.00 and 27-2023.00 are all "some" overall (AI-driven). `pay.csv` carries `soc` and `onet_soc`. The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
5. **Wording.** Formal and plain. "Kid" and "kids" do not appear; the article says "young person". No exclamation marks, hype, borrowed idiom or Patrol Family words. It gives no career advice and says so at the top and the end. Structure follows the BRIEF's nine sections in order.
6. **Originality.** No sentence is copied from a source. The BLS exposure-page quotes and the "AI and robots, job by job" bullet are the shared house text also used in `articles/basketball.md`, which is acceptable. The rest of the article is worded independently of the Basketball article, though both draw on the same three Handbook pages. One clause close to the news release's wording was reworded (see fixes).

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections; pages last modified 27 Aug 2026):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Athletes: median / 10th / 90th | $66,710 / $26,500 / $742,310 | same | OK |
| Athletes: jobs, change, openings | 22,900; +6% (+1,300); about 2,200 | same (24,100 in 2035) | OK |
| Athletes: entry education, training | no formal credential; long-term on-the-job | same | OK |
| Athletes: few earn a full-time living; short careers, little job security; may start in the minor leagues | yes | same | OK |
| Athletes: review video to critique technique | yes | "review videos to critique and improve their performance and technique" | OK |
| Coaches and scouts: median / 10th / 90th | $47,320 / $28,790 / $98,860 | same | OK |
| Coaches and scouts: jobs, change, openings | 298,800; +6% (+18,100); about 36,400 | same (316,900 in 2035) | OK |
| Coaches: bachelor's degree typical; range from no formal credential | yes | same | OK |
| Coaches: certification often requires age 18, CPR and first aid; high school "may need"; college "may need" association rules | yes | same | OK |
| Scouts: attend games, watch video, study data | yes | same | OK |
| Officials: median / 10th / 90th | $40,710 / $26,540 / $82,960 | same | OK |
| Officials: jobs, change, openings | 18,200; +5% (+900); about 4,300 | same (19,200 in 2035) | OK |
| Officials: high school diploma; up to a year of on-the-job training | yes | high school diploma; moderate-term on-the-job training (BLS: over 1 month up to 12 months) | OK |
| Officials: register with state or local body; rules exam; baseball training schools; 7 to 10 years in the minors | yes | same ("typically") | OK |
| Officials: part-time, seasonal work common; video replay in some sports | yes | same | OK |
| Openings mostly replacement | "most", coaches and officials | "many", all three pages | Fixed |
| No AI mention on the three pages | yes | none | OK |

Other sources:

| Item | Article | Source | Result |
|---|---|---|---|
| All-jobs median | $50,980 | shared number (BRIEF) | OK |
| All-jobs growth; release date | +3.5%; 27 Aug 2026 | same | OK |
| Release: generative AI "may limit demand for some jobs" in arts, design, entertainment, sports and media | yes | same | OK; surrounding clause reworded |
| Exposure page: four levels; quotes; 30 Nov 2026 | as shared | shared number (BRIEF) | OK |
| NCAA baseball: HS / NCAA / overall / D-I / D-II / D-III | 472,598 / 41,580 / 8.8% / 2.7% / 2.6% / 3.5% | same | OK |
| NCAA softball: HS / NCAA / overall / D-I / D-II / D-III | 338,315 / 21,916 / 6.5% / 2.1% / 2.5% / 2.5% | same | OK |
| NCAA: 2024–25; NFHS survey and NCAA participation report; updated March 2026 | yes | same | OK |
| MLB ABS: announced 23 Sep 2025; majors from 2026 | yes | same | OK |
| ABS: pitcher, catcher or batter challenge; two per team; successful ones kept; twelve Hawk-Eye cameras | yes | same | OK |
| ABS: umpire "still calls every pitch" | stated | not stated; the release describes challenges to the umpire's initial call | Fixed |
| ABS testing: Single-A since 2021; all Triple-A since 2023 | "Single-A" | Florida State League (Single-A) since 2021; Triple-A select parks 2022, all 2023 | Fixed |
| 2025 spring training: just over four challenges a game, about half successful | yes | same (near 50%) | OK |
| About 15 seconds a challenge | given as a spring-training figure | a general description of the process | Fixed |

## Fixes made
- `articles/baseball-and-softball.md`:
  - Openings bullet said BLS says "most" openings for coaches and officials come from replacement. All three Handbook pages say "many". It now says "many", for all three.
  - The "Degrees and credentials" bullet said the coach education programs are ones "the ladder uses as labels". The ladder uses the youth pathway as labels and places these programs in its crosswalk. It now says the ladder points to them on its optional coaching route.
  - The first AI bullet's unquoted clause, "which can automate repetitive tasks and speed up some processes", closely followed the news release. It is reworded.
  - The ABS bullet said the umpire "still calls every pitch", which the MLB release does not state. It now says the umpire still makes the first call and only the pitcher, catcher or batter may challenge it.
  - The ABS bullet said MLB tested ABS "in Single-A since 2021"; the release names the Florida State League. It also gave the 15 seconds as a spring-training result; the release gives it as a general description. Both now follow the release.

## Follow-ups (not blocking)
1. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with other articles).
2. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).

## Web use
12 web calls: 4 searches (BLS Handbook, NCAA, MLB, BLS news release) and 8 page fetches (Coaches and Scouts, twice, once only to get link URLs; Umpires, twice, because the first was an incomplete mirror; Athletes; NCAA; MLB release; BLS news release). The overview handout and the AI exposure page were not refetched; their figures are shared numbers from the BRIEF.

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
