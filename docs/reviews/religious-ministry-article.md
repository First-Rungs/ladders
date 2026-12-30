# Review: What reaching Faith Leadership and Ministry 100 opens up (article, draft)

Reviewed 27 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/religious-ministry`, PR #1053. Files: `articles/religious-ministry.md`, `articles/data/religious-ministry/*` (`pay.csv`, `growth.csv`, `mdiv.csv`, `charts.json`, `pay.svg`, `growth.svg`, `mdiv.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes before and after the fixes ("All checks passed"). `node site/build.mjs` succeeds.
2. **Charts against data.** `node tools/article-charts.mjs` reproduces all three SVGs byte for byte, before and after the fixes, and no other article's SVGs changed (`git status` shows only the article). Every CSV row matches the table and text: pay $80,260, $60,810, $52,100, $50,980 (all jobs, gray), $45,280; growth +3.3%, +2.4%, +2.0%, +1.5%, +3.5% (all jobs, gray); MDiv 29,100 (2021) to 26,630 (2025, highlighted). Undrawn columns (`low10`, `high10`, `soc`, `onet_soc`, `jobs_2025`, `change_2025_35`, `openings_per_year`, `ma`, `schools_reporting`) match their sources. The all-jobs `soc` is `00-0000`, as in the other articles.
3. **Sources.** BLS Table 1.2 and the Handbook's "not covered in detail" page read with the web tool. O*NET, Hartford and APA read with the web tool. The ATS data tables and standards PDFs and the BCCI page were downloaded fresh with curl; the PDFs are byte-identical (SHA-256) to the drafter's copies, so the drafter's extracted text (`adt.txt`, `ats_std.txt`) was used, read with grep only.
4. **Exposure bands.** In `catalog/automation-exposure.csv` (`overall_band`, `driver`): 21-2021.00 "higher", ai; 25-1126.00 "higher", ai; 21-2011.00 "some", ai; 21-2099.00 "unrated". Matches the bullet ("The sources do not rate religious workers, all other"). The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets. `catalog/career-data.csv` medians, growth, openings and entry education agree with Table 1.2.
5. **Crosswalk.** Checked against `ladders/religious-ministry/ladder.yaml` `credential_crosswalk`: teen MHFA 40; a tradition's lay leader training 50; NDIN Spiritual Care Worker and FEMA IS-0505 60; one unit of CPE 70; MDiv or equivalent formation with ordination or commissioning, Board Certified Chaplain and NDIN Disaster Chaplain 80, Associate Certified Chaplain "a little below"; NDIN Training for Trainers and CPE Certified Educator 100. All match and are marked as proposals. Rung references match: `workforce_entry` rung 70 with the three roles named; ordained, commissioned or board-certified service at about 80 (scope and `workforce_entry` note); rung 70 and 100 can-dos as paraphrased (after the fix below).
6. **Wording.** Formal and plain. Status line "Draft — numbers as of December 2026" opens the body. "Kid" and "kids" do not appear; "young person" at the close. No exclamation marks or hype. No career advice; said at the top and the end. Neutral across traditions: the clergy titles listed are O*NET's (pastor, priest, rabbi, imam, minister, bishop, chaplain); the ATS bullet says ATS schools are mostly Christian and that rabbinic, Islamic, Buddhist and other formation is not counted.
7. **Originality.** No sentence copied from BLS, O*NET, ATS, BCCI, Hartford or APA. The ATS bullet followed Standard 4.1 closely ("prepares people for religious leadership ... in congregations and other settings"); reworded. No direct quotes from sources in the article.

## Numbers checked

BLS Employment Projections Table 1.2 (2025 employment and median wage, 2025–35 projections; web copy retrieved 26 Dec 2026):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Religious workers 21-2000: jobs 2025, 2035, change, openings, median | 497,300; 509,300; +12,100, 2.4%; 44,300; $58,130 | 497.3; 509.3; 12.1, 2.4; 44.3; $58,130 | OK |
| Clergy 21-2011: jobs, change, openings, median, self-employed | 242,000; +5,700, 2.4%; 19,200; $60,810; 5.7% | same | OK |
| Clergy: education, experience, training | bachelor's; none; moderate-term OJT | same | OK |
| Directors 21-2021: jobs, change, openings, median | 141,900; +4,700, 3.3%; 13,000; $52,100 | same | OK |
| Directors: bachelor's, less than 5 years | yes | same | OK |
| Religious workers, all other 21-2099 | 113,300; +1,700, 1.5%; 12,100; $45,280 | same | OK |
| Philosophy and religion teachers 25-1126 | 26,800; +500, 2.0%; 1,800; $80,260; doctoral or professional | same | OK |
| Total, all occupations | 170.3 million; +3.5%; $50,980; 5.8% self-employed | 170,280.8 thousand; 3.5; $50,980; 5.8 | OK |
| "All four groups ... grow a little more slowly than jobs overall" | yes | Handbook "not covered in detail" page: directors 3%, "As fast as average"; the other three "Slower than average" | Fixed (directors described as BLS does, cited) |
| Handbook does not cover these jobs in detail | yes | clergy, directors and religious workers, all other are listed on the "not covered in detail" page (27 Aug 2026); postsecondary teachers do have a Handbook page | Fixed (claim narrowed to the religious workers; college teachers' page noted, with no AI discussion per the 26 Dec Italian review) |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| O*NET clergy wages: 10th / median / 90th | $37,860 / $60,810 / $98,890 | same, BLS 2025 wage data | OK |
| O*NET directors wages: 10th / median / 90th | $34,670 / $52,100 / $98,310 | same | OK |
| O*NET clergy: job titles; Job Zone Five, "most ... require graduate school"; philosophy and religion teachers among related occupations | yes | same (titles also include children's minister, rector, worship pastor) | OK |
| Hartford: about 373,000 congregations; median 70 regular participants, 2025 FACT; published 18 Jan 2023, updated 5 Dec 2026 | yes | same | OK |
| Hartford bullet heading "Most of the work is unpaid" | heading | not stated by the source | Fixed (heading now describes what the source says) |
| ATS Table 2.2, all member schools: MDiv 2021–2025; MA; schools reporting; total 2025 | 29,100, 27,709, 26,146, 26,077, 26,630; 27,590 to 30,299; 272–281, 280 in 2025; 81,364 | same | OK |
| ATS Table 2.14: MDiv completions 2021 / 2025; MA 2025 | 6,158 / 5,203; 8,285 | same | OK |
| ATS data tables date | March 2026 | PDF created 9 Mar 2026 | OK |
| ATS Standard 4.1: MDiv at least 72 semester credits; approved June 2026 | yes | same | OK; wording reworded |
| BCCI: BCC 72 graduate hours (up to 24 by equivalency), four CPE units; ACC 48 hours, two units; 2,000 hours after the required units; current endorsement | yes | same (page "Updated 6/2025") | OK |
| BCCI "part of" APC | yes | page: "APC's affiliate" | Fixed ("an affiliate of") |
| APA: 398 (Kyoto), 239 (Singapore), 274 U.S. Christians online; less credible, smaller donations; 24 Jul 2023; authors and journal | yes | same | OK |
| Mindar "a robot priest" | yes | release: a humanoid robot | Fixed |
| 3.12 vs 3.51 credibility | placed after the online AI-sermon study | release gives it for robot preachers, after the temple studies, and calls it "a close contest" | Fixed (moved to the temple studies, hedge kept) |
| Exposure page: four levels, Super Intelligence, not a job-loss forecast, 30 Nov 2026 | yes | shared number, checked in earlier reviews | OK |

## Fixes made
- `articles/religious-ministry.md`:
  - Opening paragraph: the CPE certified educator was given as an example of "a tradition's equivalent formation"; now "and standing as a trainer of leaders, such as ...", as in `ladder.yaml` scope. The uncited "Most ministry is done by volunteers" replaced with a statement about the ladder.
  - Big picture: Hartford bullet heading "Most of the work is unpaid" (not in the source) changed to "Many congregations, many of them small."
  - Growth paragraph: directors are "about as fast as average" in BLS's own terms; cited the Handbook's "not covered in detail" page.
  - ATS bullet: reworded away from the Standard 4.1 wording.
  - BCCI: "an affiliate of" APC, as the page says.
  - AI section opening: narrowed the Handbook claim to the religious workers, cited, and noted that the college teachers' page does not discuss AI.
  - APA bullet: Mindar described as a humanoid robot; the 3.12/3.51 figures moved to the temple studies with the release's "close" hedge.
  - "What the ladder asks": the rung 70 sentence now names the rung 70 can-do that touches AI (judging and correcting a drafting tool's suggestions), not supervised care.
  - Sources: added the Handbook "not covered in detail" page.
- No CSV, `charts.json` or SVG changes.

## Follow-ups (not blocking)
1. The 3.12/3.51 figures are not tied to one study in the APA release; a maintainer with journal access could name the study from the paper.
2. Hartford says "the average church" for the median of 70; the article says "congregation". FACT surveys many traditions, so this is fair, but a maintainer may want to check the FACT 2025 report itself.
3. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with other articles).
4. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).

## Web use
14: 10 page fetches (BLS Table 1.2 twice, to confirm the rows sit in the first part of the page; BLS Handbook "not covered in detail"; O*NET clergy wages, directors wages and clergy summary; Hartford; APA twice), 1 search, and 3 curl downloads (ATS data tables, ATS standards, BCCI page).

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
