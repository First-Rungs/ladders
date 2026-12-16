# Review: What reaching Volleyball 100 opens up (article, draft)

Reviewed 16 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/volleyball`, PR #967. Files: `articles/volleyball.md`, `articles/data/volleyball/*` (`pay.csv`, `growth.csv`, `players.csv`, `charts.json`, `pay.svg`, `growth.svg`, `players.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes after the fixes ("All checks passed"). `node site/build.mjs` builds, and `node tools/internal-links.mjs` reports no broken links (385,974 links on 8,491 pages). The full `npm test` was not rerun (CI runs it).
2. **Charts against data.** `node tools/article-charts.mjs` reproduces all three volleyball SVGs byte for byte, and no other article's SVGs changed (`git status` shows only `articles/volleyball.md`). Every CSV row matches the table and text: pay $66,710, $50,980 (all jobs, gray), $47,320, $40,710; growth +6%, +6%, +5%, +3.5% (all jobs, gray); players 492,799, 95,972, 19,810, 3,478, 1,886. The undrawn columns (`low10`, `high10`, `soc`, `onet_soc`, `jobs_2025`, `change_2025_35`, `openings_per_year`, `teams_or_schools`) match their sources. No CSV changed.
3. **Sources.** Each figure below was checked on the cited source. The NFHS, NCAA and FIVB PDFs were downloaded and read with `pdftotext -layout`; the BLS Handbook pages, NCAA probability page and the paper (PubMed and PubMed Central) were read with the web tool (copies retrieved 15 to 16 Dec 2026).
4. **Exposure bands.** In `catalog/automation-exposure.csv` (`overall_band`): 27-2021.00, 27-2022.00 and 27-2023.00 are all "some", as the bullet says. The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
5. **Rungs and crosswalk.** Checked against `ladders/volleyball/ladder.yaml` and `rungs/*.md`. No `workforce_entry` is set, as the article says, and its reason matches the scope. High school and junior club at 30 to 50 and college at 60 to 70 match the scope. Crosswalk: HEADS UP 30, Red Cross First Aid 40, regional referee or scorer certification 50 (optional giving back), IMPACT with SafeSport 60 (coaching route), all proposals. Rung 30 hands-2: line judge or scorer beside an adult official. Rung 40 head: check a statistics app's numbers against video. Rung 80 head: use statistics and video to change serving targets or defensive reads and say where the numbers mislead. Rung 100 head: explain why a top match was won or lost, including what the statistics showed or hid. The rung 100 summary matches the yaml summary and `rungs/100.md`.
6. **Wording.** Formal and plain. "Kid" and "kids" do not appear; "young person" at the close. No exclamation marks, hype or borrowed idiom. No career advice; the article says so at the top and the end.
7. **Originality.** No sentence is copied from BLS, NFHS, NCAA, FIVB or the paper; the one quote ("may limit demand for some jobs") is short and attributed. The athletes' training sentence and the coaches' certification clause followed the BLS wording closely; both reworded. The AI section's lead sentence repeated `articles/basketball.md` word for word and made a claim no source supports; replaced (see fixes). The pay-spread and exposure sentences are shared house text across the sports articles, as accepted in earlier reviews.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections; all three pages last modified 27 Aug 2026; refetched in this review):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Athletes: median / 10th / 90th | $66,710 / $26,500 / $742,310 | same | OK |
| Athletes: jobs, change, numeric, openings | 22,900; +6%; +1,300; about 2,200 | same | OK |
| Athletes: no formal credential; long-term on-the-job training | yes | same | OK |
| Athletes: few make a full-time living; short careers, little job security | yes | same | OK |
| Athletes: begin young; club, high school, college teams | close paraphrase of BLS sentence | "often begin training at a young age and may compete on club teams or in high school and collegiate athletics" | Fixed (reworded) |
| Coaches and scouts: median / 10th / 90th | $47,320 / $28,790 / $98,860 | same | OK |
| Coaches and scouts: jobs, change, numeric, openings | 298,800; +6%; +18,100; about 36,400 | same (316,900 in 2035) | OK |
| Coaches: bachelor's typical; CPR and first aid; public high school certification or courses | yes | same ("may need to be certified or complete mandatory education courses") | OK; clause reworded away from BLS wording |
| Officials: median / 10th / 90th | $40,710 / $26,540 / $82,960 | same | OK |
| Officials: jobs, change, numeric, openings | 18,200; +5%; +900; about 4,300 | same (19,200 in 2035) | OK |
| Officials: high school diploma; up to a year of training | yes | moderate-term, up to 1 year | OK |
| Officials: register with the state body; rules exam | "the body that runs school sports in their state" | "state or local agency" | Fixed ("state or local") |
| Officials: part-time, seasonal; many work mainly in other jobs | yes | same | OK |
| AI named on the three pages; each faster than average | not named; yes | same | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-jobs median; growth (Table 1.2) | $50,980; +3.5% | verified in `law-enforcement-article.md` (15 Dec 2026) | OK, not refetched |
| News release: "may limit demand for some jobs" (arts, design, entertainment, sports and media) | quote | verified in `baseball-and-softball-article.md` and `opportunities-athletics-1.md` | OK, not refetched |
| AI fact sheet: the group is among those where AI-related changes concentrate | yes | verified in `opportunities-athletics-1.md` | OK, not refetched |
| Exposure page: four levels; "Super Intelligence"; not job loss; 30 Nov 2026 | yes | verified in `law-enforcement-article.md` | OK, not refetched |
| "BLS now writes the effects of AI into its ten-year forecasts" | uncited | release: conservative AI adjustments, otherwise historical pace (as corrected in `law-enforcement-article.md`) | Fixed (reworded and cited) |
| NFHS girls' volleyball | 492,799 at 17,027 schools | same | OK |
| NFHS boys' volleyball | 95,972 at 4,303 schools | same | OK |
| NFHS girls' ranking by participants | second, after outdoor track and field (513,808) | same | OK |
| NCAA 2024–25 women's volleyball | 19,810 on 1,055 teams | same | OK |
| NCAA 2024–25 men's volleyball | 3,478 on 198 teams | same | OK |
| NCAA 2024–25 women's beach volleyball | 1,886 on 102 teams | same | OK |
| NCAA 2023–24 women's / men's volleyball | 18,982 / 3,221 | same | OK |
| NCAA report date | updated 4 Sep 2025 | "Updated September 04, 2025" | OK |
| NCAA probability: women overall / D-I; men overall / D-I | 4.0% / 1.3%; 3.6% / 0.6% | same; 2024–25 data | OK |
| NCAA: no professional estimate for volleyball | yes | pro tables cover baseball, basketball, football, ice hockey and lacrosse only | OK |
| FIVB: challenges | "up to two video reviews a set" | "a maximum of two challenges per set"; a correct challenge is not lost; a second unsuccessful one ends the set's challenges | Fixed (two a set, lost only when one fails) |
| FIVB: automated in/out removes the in/out challenge; decision to the 1st referee's tablet | yes | same (tablet gets decisions within 1.5 m of the lines) | OK |
| Salim et al. 2024: 78.71% recall | "a neural network that recognized volleyball actions in video" | CNN on wearable sensor data, 10-fold cross-validation; recognized actions are then used to tag the video | Fixed |
| Salim et al. 2024: 73.84% recall | "with wearable sensors instead" | also wearable sensors: active data representation, leave-one-subject-out | Fixed |
| Salim et al. 2024: purpose; authors; date | tagging for coaches and players; six authors; 16 Apr 2024 | same (training sessions) | OK; "match video" changed to "training video" |

## Fixes made
- `articles/volleyball.md`:
  - AI section opening: the unsupported sentence copied from `articles/basketball.md` replaced by what the BLS news release says, with a citation (as in the Law Enforcement review).
  - FIVB bullet: teams hold two challenges a set and lose one only when it fails (not "up to two" reviews).
  - Study bullet: both recall figures come from wearable sensors; the video is what the recognized actions tag. Heading says "training video".
  - Athletes' and coaches' bullets reworded away from BLS wording; officials register with a "state or local" body.

## Follow-ups (not blocking)
1. `articles/basketball.md` (line 61) and `articles/baseball-and-softball.md` (line 69) still carry the "BLS now writes/builds the effects of AI into its ten-year forecasts" sentence; the Articles thread should apply the same correction.
2. The athletes' pay-spread sentence is near-identical across Basketball, Soccer, Ice Hockey and Volleyball. Acceptable as house text, but worth varying.
3. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with other articles).
4. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).
5. The publisher's page for the paper (doi.org) was refused for provenance; the PubMed Central full text was used instead.

## Web use
6 page fetches succeeded (NCAA probability page, PubMed, PubMed Central and the three BLS Handbook pages), 4 were refused for provenance (doi.org and the first tries at the three Handbook pages), and 3 searches. Three PDFs (NFHS, NCAA, FIVB) were downloaded with curl. Table 1.2, the news release, the AI fact sheet and the exposure page were not refetched; their figures were verified in the earlier reviews named above.

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
