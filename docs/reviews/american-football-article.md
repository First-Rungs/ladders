# Review: What reaching Football (flag and tackle) 100 opens up (article, draft)

Reviewed 9 Dec 2026 by the Independent Review thread (did not write the article). Pull request #913, branch `articles/american-football`. Files: `articles/american-football.md`, `articles/data/american-football/*` (`pay.csv`, `growth.csv`, `pathway.csv`, `charts.json`, `pay.svg`, `growth.svg`, `pathway.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `npm run check` and `node site/build.mjs` pass after the fixes. The fixes touch only article text, so the full `npm test` was not rerun.
2. **Charts against data.** `node tools/article-charts.mjs` reproduced all three committed SVGs byte for byte (`git status` clean afterwards). Every bar matches its CSV row and the article: pay $66,710, $50,980 (all jobs, gray), $47,320, $40,710; growth +6%, +6%, +5%, +3.5% (all jobs, gray); pathway 1,029,588, 83,794 and 257. The columns not drawn (`low10`, `high10`, jobs, numeric change, openings, shares 8.1% and 1.4%) also match their sources. The pathway chart is a third chart; the NCAA page gives a clear, cited series, as the BRIEF requires. The `charts.json` note that all 2025 draft picks came from NCAA schools matches the NCAA page ("all of whom were former NCAA athletes").
3. **Sources.** Each figure below was checked on the cited page on 9 Dec 2026 (the web tool served copies retrieved 8–9 Dec 2026). The three BLS Handbook pages show May 2025 wages and 2025–35 projections and were last modified 27 Aug 2026, as the article says.
4. **Crosswalk and placements.** All three crosswalk rungs match `ladders/american-football/ladder.yaml`: USA Football Flag Officials Course 30; CDC HEADS UP to Youth Sports 30; USA Football Youth Coach Course 50. Coaching and officiating "at rungs 30 and 50", college play "about rungs 60 to 70" and professional play "80 to 90" match the scope text. The rung 100 summary matches `rungs/100.md` (core role in a top league or a senior national flag team at an IFAF World Championship or the Olympic Games; game planning; developing younger players). No `workforce_entry` is set, and the article says so. The bullet says the mappings are proposals until issuers confirm them.
5. **Exposure bands.** `pay.csv` carries `soc` and `onet_soc`. 27-2021.00, 27-2022.00 and 27-2023.00 are all "some" overall (AI-driven) in `catalog/automation-exposure.csv`, as the bullet says. The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
6. **Wording.** Formal and plain. "Kid" and "kids" do not appear; the article says "young person". No exclamation marks, hype, borrowed idiom or Patrol Family words. It gives no career advice and says so at the top and the end. Structure follows the BRIEF's sections in order.
7. **Originality.** No sentence is copied from a source; quotes are short and attributed. The exposure bullets and the opening "Government statistics do not count..." sentences are shared house text used across the sports articles, which is acceptable. The AI section's lead sentence repeated `articles/basketball.md` word for word and the athletes' pay sentence closely followed it; both are reworded (see fixes).

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections; pages last modified 27 Aug 2026):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Athletes: median / 10th / 90th | $66,710 / $26,500 / $742,310 | same | OK |
| Athletes: jobs, change, openings | 22,900; +6% (+1,300); about 2,200 | same (24,100 in 2035) | OK |
| Athletes: entry education, training | no formal credential; long-term on-the-job | same | OK |
| Athletes: "often have short careers with little job security" | quoted | same, verbatim | OK |
| Athletes: review video to improve technique | yes | "review videos to critique and improve their performance and technique" | OK |
| Coaches and scouts: median / 10th / 90th | $47,320 / $28,790 / $98,860 | same | OK |
| Coaches and scouts: jobs, change, openings | 298,800; +6% (+18,100); about 36,400 | same (316,900 in 2035) | OK |
| Coaches: bachelor's degree typical; requirements "may vary" | quoted without its range | "may vary from no formal educational credential to a bachelor's or higher degree" | Fixed (range added) |
| Coaches: certification often requires age 18, CPR and first aid | yes | same | OK |
| Officials: median / 10th / 90th | $40,710 / $26,540 / $82,960 | same | OK |
| Officials: jobs, change, openings | 18,200; +5% (+900); about 4,300 | same (19,200 in 2035) | OK |
| Officials: high school diploma; moderate-term training, up to a year | yes | same | OK |
| Officials: typically register with state or local body; typically pass a rules exam | yes ("typically") | same | OK |
| Officials: part-time, seasonal work common; video replay in some sports | yes | same | OK |
| No AI mention on the three pages | yes | none | OK |
| "Most people who play at a high level do so alongside other work or study" | uncited "most" | athletes page: few earn a full-time living from professional athletics | Fixed ("many", and the BLS point added with its link) |

Other sources:

| Item | Article | Source | Result |
|---|---|---|---|
| All-jobs median; growth; release date | $50,980; +3.5%; 27 Aug 2026 | shared numbers (BRIEF) | OK |
| Release: generative AI "may limit demand for some jobs" in arts, design, entertainment, sports and media | yes | checked in the Baseball and Softball review | OK |
| AI fact sheet: group among those where AI-related changes are concentrated | yes | same wording passed earlier reviews (athletics-1) | OK, not refetched |
| Exposure page: four levels; quotes; 30 Nov 2026 | as shared | shared numbers (BRIEF) | OK |
| NFHS: 1,029,588 in 11-player football; most popular boys' sport | yes | same | OK |
| NFHS: 68,847 girls in flag football; 60% increase | yes | same | OK |
| NFHS story date | 22 Aug 2025 | same | OK |
| NCAA football: HS / NCAA / overall / D-I / D-II / D-III | 1,029,588 / 83,794 / 8.1% / 3.4% / 2.1% / 2.6% | same | OK |
| NCAA: about 18,621 draft-eligible; 257 drafted; 1.4% | yes | same | OK |
| NCAA: 2024–25; NFHS survey and NCAA participation report; 2025 NFL draft | yes | same | OK |
| NFL Hawk-Eye: announced 1 Apr 2025; from 2025 season | yes | same | OK |
| Six 8K cameras tracking the ball; primary method for the line to gain | yes | same | OK |
| Chain crew remains "in a secondary capacity" | quoted | same, verbatim | OK |

## Fixes made
- `articles/american-football.md`:
  - Opening paragraph said "Most people who play at a high level do so alongside other work or study", which no source states. It now says "Many", and the athletes' paragraph adds the BLS point that few people earn a full-time living from professional athletics.
  - The coaches' bullet quoted "may vary" without saying what varies. It now gives the BLS range, from no formal credential to a bachelor's or higher degree.
  - The AI section's lead sentence repeated `articles/basketball.md` word for word, and the athletes' pay sentence closely followed it. Both are reworded.

## Follow-ups (not blocking)
1. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with other articles).
2. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).
3. The "Degrees and credentials" bullet describes USA Football as the national governing body without a link of its own; it relies on the ladder page. A maintainer may add a direct USA Football link.

## Web use
7 web calls: 1 search (BLS Handbook) and 6 page fetches (NFHS story, NCAA probability page, NFL Hawk-Eye release, and the three BLS Handbook pages). The news release, AI fact sheet and AI exposure page were not refetched; their figures are shared numbers from the BRIEF or were confirmed in earlier reviews.

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
