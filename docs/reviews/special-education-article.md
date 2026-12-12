# Review: What reaching Special Education 100 opens up (article, draft)

Reviewed 12 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/special-education`. Files: `articles/special-education.md`, `articles/data/special-education/*` (`pay.csv`, `growth.csv`, `served.csv`, `charts.json`, `pay.svg`, `growth.svg`, `served.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `npm run check` passes after the fixes. The fixes touch only article text and one CSV column that is not drawn, so the full `npm test` was not rerun (CI runs it).
2. **Charts against data.** `node tools/article-charts.mjs` reproduced all three committed SVGs byte for byte, before and after the fixes (`git status` shows no SVG change). Every bar matches its CSV row and the article: pay $105,870, $95,990, $77,440, $67,170, $36,780, $50,980 (all jobs, gray); growth +2%, +1%, 0%, 0%, 0%, +3.5% (all jobs, gray); students served 6,400, 7,300, 7,200, 7,500 thousand. The columns not drawn (`low10`, `high10`, jobs, numeric change, openings, share of enrollment) match their sources; the numeric change for instructional coordinators was missing and is added. The `charts.json` notes are accurate, including the gap for 2021–22.
3. **Sources.** Each figure below was checked on the cited page on 12 Dec 2026 (the web tool served copies retrieved 5–12 Dec 2026). None of the five Handbook pages mentions AI, as the article says.
4. **Exposure bands.** `pay.csv` carries `soc` and `onet_soc`; special education teachers (25-2050) and teacher assistants (25-9040) are BLS groups, so their `onet_soc` is blank and the bullet names the detailed jobs by band, as the brief asks. In `catalog/automation-exposure.csv` (`overall_band`), 25-2059.00 and 25-9031.00 are "higher"; 25-2051.00, 25-2055.00, 25-2056.00, 25-2057.00, 25-2058.00, 25-9043.00, 11-9032.00 and 19-3034.00 are "some", as the bullet says. The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
5. **Crosswalk and rungs.** All crosswalk rungs match `ladders/special-education/ladder.yaml`: Disabilities Awareness merit badge 20; ParaPro Assessment and Registered Behavior Technician 50; Praxis Special Education: Core Knowledge and Applications and the initial special education teaching license 70; Board Certified Behavior Analyst and National Board Exceptional Needs Specialist 100, with the note that most teachers earn the National Board certificate past 100. `workforce_entry` is rung 50 with roles special education paraprofessional and registered behavior technician, as the article says. The rung 100 summary (master's degree, CEC advanced preparation standards, designs and evaluates programs, leads complex cases, mentors new teachers) matches `rungs/100.md` and the scope. The AI bullet's rung claims hold: dignity and privacy at `rungs/050.md` (heart-1), changing teaching from progress data at `rungs/060.md` (hands-1), and deciding where AI and other tools belong, fairly and privately, at `rungs/100.md` (hands-3).
6. **Wording.** Formal and plain. "Kid" and "kids" do not appear; no exclamation marks or hype. No career advice; the article says so at the top and the end. Two BLS hedges had been hardened and are restored (see below); the others are kept ("may limit", "may depend on funding availability", "some states", "most states", "many states").
7. **Originality.** No sentence is copied from BLS, NCES, RAND or IES beyond short attributed quotes ("may depend on funding availability", "remain the most difficult to fill", "AI will not replace special educators"). Three table descriptions followed the BLS summaries closely and are reworded. Shared wording with other articles is the house template.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Special education teachers: median / 10th / 90th | $67,170 / $49,230 / $105,020 | same | OK |
| Special education teachers: jobs; kindergarten and elementary; secondary | 584,100; 259,100; 164,800 | same | OK |
| Special education teachers: change, openings | 0% (−300); about 37,100, mostly replacement | same | OK |
| Special education teachers: medians by type | $64,830 / $65,120 / $66,810 / $74,260 / $76,580 | same | OK |
| Teachers combined; all jobs | $63,250; $50,980 | same | OK |
| Special education teachers: employers | 86% local schools; 8% private | same (local elementary and secondary schools) | OK |
| Special education teachers: outlook | enrollment may limit demand; demand from earlier identification; "may depend on funding availability" | demand "should persist" | Fixed (hedge restored) |
| Special education teachers: bachelor's; all states license public school teachers; student teaching, background check, tests; alternative route; master's after hiring in some states | yes | same | OK |
| Special education teachers: new technology; Braille writers and software | yes | same | OK |
| Teacher assistants: median / 10th / 90th | $36,780 / $27,150 / $50,040 | same | OK |
| Teacher assistants: jobs, change, openings | 1,463,000; 0% (−4,900); about 176,200 | same | OK |
| Teacher assistants: some college; Title I requirement; most states skills test for special-needs work | yes | same | OK |
| Teacher assistants: budgets | "may be more likely to cut ... when budgets fall short" | opportunities "may depend on school districts' budgets" | Fixed |
| Instructional coordinators: median / 10th / 90th | $77,440 / $47,980 / $121,670 | same | OK |
| Instructional coordinators: jobs, change, openings | 248,700; +2%; about 23,100 | same (+4,100) | OK; numeric change added to `growth.csv` |
| Instructional coordinators: master's; 5 years or more; may focus on special education | yes | same | OK |
| Principals: median / 10th / 90th | $105,870 / $76,280 / $167,770 | same | OK |
| Principals: jobs, change, openings | 343,800; 0% (−1,200); about 20,600 | same | OK |
| Principals: master's in education leadership or administration; several years of teaching; license in most states | yes | same | OK |
| School psychologists: median; jobs; change | $95,990; 64,000; +1% (+500) | same | OK |
| School psychologists: no pay range; all psychologists' openings | not given; about 11,300 | same (10th/90th given only for all psychologists) | OK |
| School psychologists: at least a master's; internship; credential | yes | same | OK |
| No AI mention on the five pages | yes | none | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-jobs median and growth; release date; exposure page | $50,980; +3.5%; 27 Aug 2026; 30 Nov 2026 | shared numbers checked in earlier reviews | OK, not refetched |
| NCES: served under IDEA | 6.4m (13%) 2012–13; 7.3m (14%) 2019–20; 7.2m 2020–21; 7.5m (15%) 2022–23; none for 2021–22 | same; last updated May 2024 | OK |
| NCES: categories; 80% or more in general classes | 32 / 19 / 15 / 13%; 67% (fall 2022) | same | OK |
| NCES School Pulse Panel: survey | August 2024; 1,392 schools | 13–27 Aug 2024; 1,392 | OK |
| NCES School Pulse Panel: shares | 74% elementary and middle "with fully certified teachers"; 66% high schools | 74% / 74% with a fully certified teacher; 66% of high schools for special education, without that phrase | Fixed (phrase kept to the levels the release gives it for) |
| NCES quote | NCES said | Commissioner Peggy Carr said | Fixed (attribution) |
| RAND RR-A4180-1 | 53% of ELA, math, science teachers; 45% of principals; training lags; special education not separate; 30 Sep 2025; Doss, Bozick, Schwartz and others | same | OK |
| IES blog | NCSER analyst; few trained in AI use and privacy; "AI will not replace special educators"; 30 Oct 2026; Pollack | same; workload framed as cognitive load | Fixed (wording closer to the source) |
| CEC, ETS, BACB, NBPTS links | yes | ladder crosswalk and rung pages | OK, not refetched |

## Fixes made
- `articles/special-education.md`:
  - Outlook bullet: "demand continues as children with disabilities are identified earlier" hardened the BLS hedge; it now says demand should persist as they are identified earlier and enrolled in special education.
  - Teacher assistants bullet: "schools may be more likely to cut teacher assistant positions when budgets fall short" went beyond the page; it now says opportunities may depend on school districts' budgets.
  - School Pulse Panel bullet: "with fully certified teachers" is now applied only to the elementary and middle school figures, as the release gives it; the quote is attributed to the NCES commissioner, Peggy Carr, not to NCES.
  - IES bullet: "lighten teachers' workload" is now "ease the heavy mental demands of special education teaching", closer to the post's point about cognitive load.
  - Reworded the table descriptions for special education teachers, teacher assistants and instructional coordinators, which followed the BLS summaries closely (the teacher assistants line repeated a BLS sentence). The special education teachers line avoids the acronym IEP, which the article does not define.
- `articles/data/special-education/growth.csv`: added the numeric change for instructional coordinators (4,100), which was blank. Not drawn; the SVGs are unchanged.

## Follow-ups (not blocking)
1. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the branch merges (as with other articles).
2. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).
3. The BLS wording on the master's after hiring was seen only in paraphrase in the fetched copy ("states may require"); the article's "some states" is a fair reading but a Ladder Maintainer could confirm the exact sentence.

## Web use
9 web calls, all page fetches: the five BLS Handbook pages, the NCES Condition of Education indicator, the NCES press release, the RAND report page and the IES blog post. No searches were needed. The news release and the AI exposure page were not refetched; their numbers are shared and confirmed in earlier reviews.

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
