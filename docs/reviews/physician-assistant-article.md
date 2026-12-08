# Review: What reaching Physician Assistant 100 opens up (article, draft)

Reviewed 8 Dec 2026 by the Independent Review thread (did not write the article). Pull request #906, branch `articles/physician-assistant`. Files: `articles/physician-assistant.md`, `articles/data/physician-assistant/*` (3 CSVs, `charts.json`, 3 SVGs).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes before and after the fixes (all checks, including check 9, voice). `node tools/article-charts.mjs` reproduces the three committed SVGs byte for byte; no CSV changed, so the SVGs are unchanged. `npm test` is left to CI.
2. **Charts against data.** Every bar label and value matches its CSV row and the table: pay (6 bars, $135,880 to $42,260), growth (+21%, +13%, +6%, +3.5%, +3%), specialties (8 bars, 26,008 to 4,283). Highlights are correct: the all-jobs bars are gray, all others green. The growth chart shows EMTs and paramedics as one bar, as BLS gives them.
3. **Sources.** Each figure below was checked on the cited page or PDF on 8 Dec 2026. The BLS pages show May 2025 wages and 2025–35 projections; the Physician Assistants page was last modified 27 Aug 2026.
4. **Crosswalk.** Every rung in the "ladder's own crosswalk" bullet matches `ladders/physician-assistant/ladder.yaml`: merit badge 30; AHA BLS Provider card and EMT certification, or nurse aide or certified medical assistant, 50; PA program admission (most through CASPA) 70; PACKRAT 80; End of Rotation exams 90; master's degree and PA-C 100. "Beyond 100" (state license, collaboration or supervision rules, residencies and fellowships, CAQs) matches the scope note, and `workforce_entry` is rung 100, as the opening says. The rung 100 AI sentence matches `rungs/100.md` (check each AI output against the patient, take responsibility for the record).
5. **AI bands.** The "AI and robots, job by job" bullet matches `catalog/automation-exposure.csv` (`overall_band`) for every `onet_soc` in `pay.csv`: medical assistants 31-9092.00 some; physician assistants 29-1071.00, paramedics 29-2043.00, EMTs 29-2042.00, nursing assistants 31-1131.00 lower. The `<!-- automation-exposure -->` marker is in place.
6. **Wording.** Formal and plain. "Kid" and "kids" do not appear. No hype, no career advice; the article says so at the top and at the end. Hedges kept ("typically", "often", "usually", "may prefer or require"), one hardened hedge fixed (below). No sentence is copied from a source; the job descriptions in the table are short and reworded; the one direct quote (BLS exposure page) is verbatim and shared with already-reviewed articles.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| PAs: median / 10th / 90th | $135,880 / $99,380 / $190,280 | same | OK |
| PAs: jobs, change, openings | 168,900; +21% (+35,700); about 11,500 | same (to 204,600) | OK |
| PAs: median by industry | government $157,040; outpatient care centers $153,500; hospitals $141,150; educational services $134,770; offices of physicians $132,000 | same | OK |
| PAs: entry; applicants; program length | master's from accredited program; bachelor's and direct patient-care experience; at least 2 years postbaccalaureate | same | OK |
| PAs: license in all states and DC; exam; PA-C | yes | yes | OK |
| PAs: reasons for growth | older people, more care | older people and chronic disease; team-based care | Fixed (see below) |
| PAs: AI not named in outlook | yes | not mentioned | OK |
| Paramedics: median / 10th / 90th; jobs | $60,600 / $44,230 / $84,850; 102,200 | same | OK |
| EMTs: median / 10th / 90th; jobs | $44,470 / $34,130 / $62,500; 181,900 | same | OK |
| EMTs and paramedics: total jobs, change, openings | 284,100; +6% (+16,400); about 18,200, group only | same; no per-job openings | OK |
| EMTs and paramedics: licensing | all states license; most states require *national* certification | "most states require certification", others an equivalent state exam | Fixed |
| Medical assistants: median / 10th / 90th | $45,690 / $36,050 / $59,310 | same | OK |
| Medical assistants: jobs, change, openings | 833,900; +13% (+107,600); about 109,700 | same | OK |
| Medical assistants: growth from older population; entry; certification | yes; certificate, some with diploma and on-the-job training; most states do not require, employers may prefer or require | same | OK |
| Nursing assistants: $42,260 / $33,940 / $51,980; 1,505,900; +3% (+39,000); about 203,300 with orderlies; entry and registry | same | `articles/nursing.md` and its data (reviewed) | OK |
| All-jobs median | $50,980 | shared number (Healthcare Occupations home) | OK |
| PAs about six times as fast as all jobs (derived) | 21 / 3.5 = 6 | | OK |
| Medical assistants add the most new jobs of those shown (derived) | 107,600 | vs 35,700; 16,400; 39,000 | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-jobs growth; release date; healthcare support +13.3%, practitioners +8.0%, two fastest-growing | same | shared with `articles/nursing.md` (reviewed) | OK |
| AI fact sheet: where AI-related changes concentrate | four groups | shared with `articles/nursing.md` and `articles/medicine.md` (reviewed) | OK |
| Exposure page: four levels; quote; updated 30 Nov 2026 | same | shared number (BRIEF) | OK |
| NCCPA: 201,038 certified PAs end of 2025; first time over 200,000 | yes | introduction and p. 6 | OK |
| NCCPA: growth 26.9%, 2021–25 | yes | p. 6 | OK |
| NCCPA: yearly growth 5.9% to 6.7%, 2014–25 | yes | p. 17 table (min 5.9% in 2025, max 6.7% in 2014 and 2021) | OK |
| NCCPA citing ARC-PA: programs 321 (Jan 2026) to 360 by 2029 | yes | p. 7 | OK |
| NCCPA: principal clinical position, 142,239 respondents; 8 specialty counts and percents | 26,008 18.3%; 22,589 15.9%; 14,725 10.4%; 14,415 10.1%; 6,534 4.6%; 5,406 3.8%; 4,993 3.5%; 4,283 3.0% | p. 18 table | OK; "Other" 16,890 (11.9%) omitted without saying so, fixed |
| NCCPA: primary care 21.4% (2025), 23.7% (2021) | yes | p. 18 | OK |
| NCCPA: 86.1% say ability to change specialty is important | yes | introduction; p. 51 (22.8 + 36.6 + 26.7 = 86.1 extremely, very or moderately) | OK |
| Olson et al., *JAMA Netw Open* 8(10):e2534976, 2 Oct 2025 | QI study, 6 health systems, 2024 data | same; data Feb to Oct 2024 | OK |
| Olson et al.: clinicians | 263: 232 physicians, 29 "advanced practice clinicians, such as PAs and nurse practitioners" | 232 MDs, 29 advanced practice practitioners, 2 unknown; PAs not named | Fixed |
| Olson et al.: burnout 51.9% to 38.8% over 30 days; after-hours notes −0.90 hours (weekly survey item) | yes | same; survey item asks hours per week | OK |
| Olson et al.: limitations (no control group, self-report, author ties to vendor) | yes | yes (3 authors with Abridge ties) | OK |

## Fixes made
- `articles/physician-assistant.md`:
  - "The other four rows are hands-on patient-care roles that the ladder places at rungs 50 to 70" included paramedics, which the ladder does not place there (it names EMT, nurse aide and medical assistant). It now names the three and describes paramedics separately.
  - The PA growth sentence said BLS expects PAs "to keep widening their part in providing care", which the Handbook does not say. It now gives the BLS reasons: more older people, more patients with chronic diseases, and care teams becoming more common.
  - EMTs and paramedics: "most states require national certification" hardened the source; BLS says "most states require certification". Fixed.
  - Olson et al.: the gloss "advanced practice clinicians, such as PAs and nurse practitioners" implied PAs were in the study; the study does not name them. It now says 29 advanced practice practitioners and 2 of unknown type, and that the study does not say how many were PAs.
  - Specialties caption: the chart title "eight largest specialties" silently left out NCCPA's "Other" group (16,890, 11.9%), the third-largest row in the source. The caption now says it is left out.

## Follow-ups (not blocking)
1. Data links in captions point to `github.com/.../blob/main/...` and will 404 until the PR merges.
2. `charts.json` notes are still not drawn in the SVGs (open since the Leadership review). The specialties chart title could say "eight largest named specialties" if the chart tool ever draws notes.
3. "Examine, diagnose and treat patients" tracks the BLS summary closely; it is a short functional description, as in `articles/medicine.md`, and was left as is.

## Web use
5 page fetches (BLS: Physician Assistants, EMTs and Paramedics, Medical Assistants; PMC: Olson et al. twice), 0 searches, and 1 PDF download by curl (NCCPA 2025 Statistical Profile).

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
