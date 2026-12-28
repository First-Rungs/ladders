# Review: What reaching Coaching 100 opens up (article, draft)

Reviewed 28 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/coaching`, PR #1060. Files: `articles/coaching.md`, `articles/data/coaching/*` (`pay.csv`, `growth.csv`, `employers.csv`, `charts.json`, `pay.svg`, `growth.svg`, `employers.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes before and after the fixes ("All checks passed").
2. **Charts against data.** `node tools/article-charts.mjs` reproduces all three SVGs byte for byte, before and after the fixes, and no other article's SVGs changed (`git status` shows only the article). Every CSV row matches the table and text: pay $77,270, $72,040 (gray), $50,980 (all jobs, gray), $47,320, $47,160, $36,560; growth +7.3%, +6.1%, +4.3%, +3.5% (all jobs, gray), +2.2%, −0.2% (gray); employers 64%, 22%, 8%, 2%, 1%. Undrawn columns (`low10`, `high10`, `soc`, `jobs_2025`, `change_2025_35`, `openings_per_year`) match their sources. The all-jobs `soc` is `00-0000`, as in the other articles.
3. **Sources.** BLS Table 1.2 (both parts of the page), the three Handbook pages, the BLS exposure categories page, Aspen Project Play and the PMC article read with the web tool. The two NFHS releases downloaded with curl and read as text.
4. **Exposure bands.** In `catalog/automation-exposure.csv` (`overall_band`, `driver`): 25-1193.00 "higher", ai; 27-2022.00 "some", ai; 39-9032.00 "some", ai; 25-2031.00 "some", ai; 39-9031.00 "lower", neither (flag `ai-sources-differ`). Matches the bullet. The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
5. **Crosswalk.** Checked against `ladders/coaching/ladder.yaml` `credential_crosswalk`: HEADS UP 15; first aid, CPR and AED 20; NFHS Coach Level 1 and U.S. Soccer grassroots 40; NFHS Coach Level 2, SafeSport Trained Core and governing-body youth certifications (USA Football, USA Swimming, USA Hockey Level 2) 50; NFHS Coach Level 3 and U.S. Soccer D 60; U.S. Soccer C, USA Hockey Level 4 and CSCS 70; U.S. Soccer B 80, A 90; master's in sports coaching with a record of training coach developers 100. All match and are marked as proposals. Rung references match: `workforce_entry` at rung 50 with the three roles named and rung 70 for heading a competitive program; the calibration note (calling, no rung tied to an age, rung 100 as written); rung 60 hands-2, rung 80 head-2 and rung 100 head-2 as paraphrased in "What the ladder asks".
6. **Wording.** Formal and plain. Status line "Draft — numbers as of December 2026" opens the body. "Kid" and "kids" do not appear; "young person" at the close. No exclamation marks or hype. No career advice; said at the top and the end. Formatted like `articles/religious-ministry.md` (front matter, big picture, table with notes, charts with data links, sources with access date). One uncited claim fixed (below).
7. **Originality.** The certification bullet followed the Handbook's sentences closely in structure and wording (age 18 and CPR/first aid; public high school coaches; teachers' licensing with a background check); reworded. The personal-trainer sentence followed the Fitness Trainers page closely; reworded. The Aspen bullet was near the page's own sentence; reworded. No other sentence copied from BLS, NFHS, Aspen or the review. No direct quotes from sources in the article.

## Numbers checked

BLS Employment Projections Table 1.2 (2025 employment and median wage, 2025–35 projections; page dated 27 Aug 2026):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Coaches and scouts 27-2022: jobs 2025, 2035, change, openings, median, self-employed | 298,800; 316,900; +18,100, 6.1%; 36,400; $47,320; 8.3% | 298.8; 316.9; 18.1, 6.1; 36.4; $47,320; 8.3 | OK |
| Coaches and scouts: education, experience, training | bachelor's; none; none | bachelor's; none; none (Handbook Quick Facts) | OK |
| Exercise trainers and group fitness instructors 39-9031 | 388,400; +28,500, 7.3%; 68,000; $47,160 | 388.4; 28.5, 7.3; 68.0; $47,160 | OK |
| Recreation workers 39-9032 | 346,900; +15,000, 4.3%; 67,000; $36,560; high school diploma, short-term OJT | 346.9; 15.0, 4.3; 67.0; $36,560; same | OK |
| Recreation and fitness studies teachers, postsecondary 25-1193 | 15,200; +300, 2.2%; 1,000; $77,270; doctoral or professional | 15.2; 0.3, 2.2; 1.0; $77,270; same | OK |
| Secondary school teachers 25-2031 | 1,087,500; −2,500, −0.2%; 63,500; $72,040 | 1,087.5; −2.5, −0.2; 63.5; $72,040 | OK |
| Total, all occupations | 170.3 million; +5,917,600, 3.5%; 17,461,800; $50,980; 5.8% self-employed | 170,280.8 thousand; 5,917.6, 3.5; 17,461.8; $50,980; 5.8 | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Handbook, Coaches and Scouts: 10th / 90th percentile, May 2025 | $28,790 / $98,860 | same | OK |
| Coaches and Scouts: employer shares | 64, 22, 8, 2, 1 | educational services (state, local, private) 64%; arts, entertainment and recreation 22%; self-employed 8%; religious, grantmaking, civic, professional 2%; local government excl. education and hospitals 1% | OK |
| Coaches and Scouts: median by employer | $38,730 to $48,440; schools $46,890 | same | OK |
| Coaches and Scouts: hours, part-time, evenings, weekends, holidays | yes | same | OK |
| Coaches and Scouts: growth reasons; openings mostly replacement | yes | same | OK |
| Coaches and Scouts: degree fields, range of requirements, learning by playing, certification | yes | same | OK; certification bullet reworded |
| Handbook, Fitness Trainers: 10th / 90th; certification | $28,800 / $83,100; certified first | same | OK; reworded |
| Handbook, Recreation Workers: 10th / 90th; CPR or first aid, driver's license, background check | $27,600 / $50,410; yes | same | OK |
| The three Handbook pages do not discuss AI; modified 27 Aug 2026 | yes | same | OK |
| NFHS participation: 8,266,244; +203,942; record; 51 associations incl. DC | yes | same | OK |
| NFHS participation release date | August 2025 | 9 September 2025 | Fixed |
| NFHS credentials, 13 May 2022: three levels and their courses | yes | same (Level 2 course is "Student Mental Health and Suicide Prevention"; article's "student mental health" is a fair short form) | OK |
| Aspen: 26% (2024), 34% (2019) | "volunteer coaches" in the heading; "recent" | page says "coaches", in a youth sports report; "recent" means trained at least once in the previous 12 months; no survey named | Fixed ("volunteer" dropped; 12 months stated; no named survey noted) |
| Aulton et al.: 50 studies, four application areas, 12 on live participants, no longitudinal studies, no intervention studies reporting effect sizes; authors, volume 11, article 155, 10 Dec 2025, DOI | yes | same (plus 7 studies from a supplementary search, not mentioned) | OK |
| BLS exposure page: four levels, SI also known as AI, relative, not a forecast of growth or decline, updated 30 Nov 2026 | yes | same | OK |

## Fixes made
- `articles/coaching.md`:
  - Opening: the uncited "Most youth coaches are unpaid, and no federal survey counts them" replaced with a statement that BLS counts jobs, so the unpaid volunteer coaches the ladder centers on are not in the figures.
  - Big picture: NFHS release dated 9 September 2025 (was August 2025), here and in Sources.
  - Big picture: Aspen bullet heading no longer says "volunteer" (the source says coaches); "recent" stated as the previous 12 months; notes that the page names no survey; reworded away from the source sentence.
  - How people get there: certification bullet reworded away from the Handbook's sentences; personal-trainer sentence reworded.
- No CSV, `charts.json` or SVG changes.

## Follow-ups (not blocking)
1. The Aspen figures have no named survey on the page; a maintainer could trace them (likely the Aspen Institute and Utah State national coach survey) and cite that directly.
2. The table's short job descriptions ("call plays in games"; recreation workers "often for a city, a camp or a care home") were not checked line by line against the Handbook's What They Do and Work Environment tabs; they are plain descriptions, but a maintainer may want to check them.
3. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with other articles).
4. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).

## Web use
17: 6 searches; 9 page fetches (BLS Table 1.2 twice, at offsets 0 and 100000; Handbook Coaches and Scouts twice; Recreation Workers; Fitness Trainers and Instructors; Aspen; PMC; BLS exposure categories); 2 curl downloads (the two NFHS releases).

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
