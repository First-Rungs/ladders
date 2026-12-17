# Review: What reaching Neuroscience 100 opens up (article, draft)

Reviewed 17 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/neuroscience`, PR #974. Files: `articles/neuroscience.md`, `articles/data/neuroscience/*` (`pay.csv`, `growth.csv`, `employers.csv`, `charts.json`, `pay.svg`, `growth.svg`, `employers.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes after the fixes. The full `npm test` was not rerun (CI runs it).
2. **Charts against data.** `node tools/article-charts.mjs` reproduces all three committed SVGs byte for byte. Every bar matches its CSV row and the table: pay $103,410, $98,920, $84,620, $57,510, $50,980 (all jobs, gray); growth +12.6%, +7.4%, +7.3%, +4.7%, +3.5% (all jobs, gray); employers 33, 14, 12, 12, 10. The columns not drawn (`low10`, `high10`, `jobs_2025`, `change_2025_35`) match the sources. No CSV changed, so no SVG changed.
3. **Sources.** Each figure below was checked on the cited page (the web tool served stored copies retrieved Oct–Dec 2026).
4. **Exposure bands.** `pay.csv` carries `soc` and `onet_soc`. In `catalog/automation-exposure.csv` (`overall_band`): 19-1042.00, 19-1029.00 and 25-1042.00 are "higher" with driver `ai`; 19-4021.00 is "higher" with driver `robots` (AI band "some"). The bullet says the same (wording fixed). The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
5. **Crosswalk and rungs.** All claims match `ladders/neuroscience/ladder.yaml` and the rung files: `workforce_entry` rung 70 (research technician, laboratory technician); Brain Bee 30; CITI human subjects training 60; ALAT and R. EEG T. 70; bachelor's with an independent project and research technician work at 70 (`rungs/070.md`); graduate research at 90; master's-level practice at 100 with the doctorate past 100 (`scope`). The rung 100 summary matches `rungs/100.md` (head-1, hands-1 to hands-3, heart-1). The AI bullet's rung 60 script (hands-1), rung 80 check of automated tools against hand scoring (hands-2) and rung 100 checks on AI tools (hands-2) hold.
6. **Wording.** Formal and plain. "Kid" and "kids" do not appear; no exclamation marks or hype. No career advice; the article says so at the top and the end. Every number carries a link.
7. **Originality.** No sentence is copied from BLS, NCES or the papers. The medical scientists table description repeated the Handbook's own phrase ("research aimed at improving … human health") and is reworded; the FlyWire sentence followed the paper's "33 person-years of manual proofreading" closely and is reworded. DeepLabCut's "comparable to human" accuracy is a short paraphrase of a fragment; acceptable.
8. **Format.** Sections, captions, footnotes, closing line and Sources match `articles/soil-science.md` and `articles/volleyball.md`, except that the article lacked the "Look up any job" bullet (BLS exposure categories) that the other recent articles carry (173 of 174). Added, with its Sources entry.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Medical scientists: median / 10th / 90th | $103,410 / $64,800 / $177,780 | same | OK |
| Medical scientists: jobs, change, openings | 181,000; +12.6% (22,700); about 10,500 | 181,000; 13% (Handbook), 12.6% (Table 1.2); 22,700; 10,500 | OK |
| Medical scientists: employers | R&D 32%, hospitals 22%, state colleges 12%, private colleges 9%, medical and diagnostic labs 6% | same | OK |
| Medical scientists: "much faster than average"; no mention of AI or automation | yes | same | OK |
| Medical scientists: page date | 29 Oct 2026 | same | OK |
| All workers median | $50,980 | same | OK |
| Biological technicians: median / 10th / 90th | $57,510 / $40,330 / $84,940 | same | OK |
| Biological technicians: jobs, change, openings | 74,400; +7.4% (5,500); about 9,400 | 74,400; 7% (Handbook), 7.4% (Table 1.2); 5,500; 9,400 | OK |
| Biological technicians: employers | 33, 14, 12, 12, 10 | same | OK |
| Biological technicians: bachelor's; employer training on equipment; software to collect, analyze and model data; no AI mention | yes | same | OK |
| Biological technicians: page date | 27 Aug 2026 | same | OK |
| Biological science teachers, postsecondary: median | $84,620 | same | OK |
| Postsecondary teachers (all): 10th / 90th | $49,540 / $203,580 | same | OK |
| Postsecondary teachers: Ph.D. for four-year schools; community colleges may hire with a master's | yes | same | OK |
| Postsecondary teachers: "much faster than average" | attributed to "postsecondary teachers" | applies to postsecondary teachers as a whole (7%) | Fixed ("as a whole"; Handbook rounding explained) |
| Postsecondary teachers: page date | 27 Aug 2026 | same | OK |

BLS Employment Projections, Table 1.2 (2025–35):

| Row | Jobs 2025 | Change | Openings | Median wage | Entry education | Result |
|---|---|---|---|---|---|---|
| Total, all occupations | 170,280.8k | +3.5% (5,917.6k) | — | $50,980 | — | OK |
| 19-1029 Biological scientists, all other | 59.6k | +4.7% (2.8k) | 4.3k | $98,920 | Bachelor's | OK |
| 19-1042 Medical scientists | 181.0k | +12.6% (22.7k) | 10.5k | $103,410 | Doctoral or professional | OK |
| 19-4021 Biological technicians | 74.4k | +7.4% (5.5k) | 9.4k | $57,510 | Bachelor's | OK |
| 25-1042 Biological science teachers, postsecondary | 62.0k | +7.3% (4.5k) | 4.7k | $84,620 | — | OK |

Other sources:

| Item | Article | Source | Result |
|---|---|---|---|
| NCES Table 325.20, 2020–21 | 131,499 / 19,433 / 7,486; prepared Sep 2022 | same; neuroscience not shown separately (article says "family of subjects that includes neuroscience") | OK |
| DeepLabCut | about 200 labelled frames; accuracy comparable to human; *Nat. Neurosci.* 21, 1281–1289, 2018; Mathis, Mamidanna, Cury | same | OK |
| FlyWire | 139,255 neurons; automatic segmentation then proofreading; about 33 person-years; *Nature* 634, 124–138, 2 Oct 2024 | same | OK; sentence reworded |
| BrainBench | LLMs 81.4%, experts 63.4%, 171 experts after exclusions (202 recruited); original vs altered abstract | same | OK |
| BrainBench citation | *Nat. Hum. Behav.* 9, 305–315, Feb 2025; Luo, Rechardt, Sun | same (vol. 9 no. 2) | OK; online date 27 Nov 2024 not refetched |
| Exposure bands | four jobs higher; technicians mostly robots | `catalog/automation-exposure.csv` | OK; wording fixed |

## Fixes made
- `articles/neuroscience.md`:
  - Medical scientists table description reworded away from the Handbook's sentence.
  - Growth paragraph: "much faster than average" now attributed to postsecondary teachers as a whole, and a sentence explains the Handbook's whole-percent rounding (13%, 7%) against Table 1.2's 12.6%, 7.4%, 7.3%.
  - FlyWire bullet reworded away from the paper's wording (same facts).
  - Exposure bullet: says which three jobs are exposed mostly to AI and that biological technicians are exposed mostly to robots, replacing the awkward "(for biological technicians, mostly from robots)".
  - Added the standard "Look up any job" bullet on BLS exposure categories and its Sources entry, as in the other articles.
- No data, chart spec or SVG changed.

## Follow-ups (not blocking)
1. The BLS AI exposure categories page was refused by the web tool (permission not answered); the added bullet uses the wording shared by the other articles and checked in their reviews, not refetched here.
2. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the branch merges (as with other articles).
3. The ALAT and R. EEG T. placements remain proposals with eligibility unverified, as the article and ladder say.

## Web use
11 web calls: 10 page fetches (three Handbook pages, Table 1.2, NCES 325.20, FlyWire on PMC, BrainBench on arXiv, DeepLabCut on Springer, the RePEc record for the BrainBench citation, and the BLS exposure page, refused) and 1 search.
