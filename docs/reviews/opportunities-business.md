# Review: Opportunities articles, business batch (draft)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/business`. Files: `articles/<id>.md` and `articles/data/<id>/*` for accounting, economics, entrepreneurship, finance-and-investing, personal-finance, project-management and sales. The review covers the drafter's commit (`55cb84b`) and the uncommitted follow-up: an `onet_soc` column in each `pay.csv`, an "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker, and earlier partial fixes (the crosswalk bullets for accounting, finance and investing and personal finance; "new tools" changed to "AI tools" in the advisor bullet; the numeric change for chief executives and general and operations managers in `entrepreneurship/growth.csv`). All of these were checked too and are correct.

**Verdicts**

| Article | Verdict |
|---|---|
| Accounting | PASS WITH FIXES |
| Economics | PASS |
| Entrepreneurship | PASS |
| Finance and Investing | PASS |
| Personal Finance | PASS WITH FIXES |
| Project Management | PASS |
| Sales | PASS WITH FIXES |

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check`, `node site/build.mjs` and `npm test` all pass after the fixes.
2. **Charts against data.** `node tools/article-charts.mjs` redraws every SVG byte for byte; `git status` shows no SVG changes. Each pay and growth value, low and high tenth, job count, change and openings figure in the CSVs matches the article table or text (checked by script, then by hand for the CSV-only columns), and each matches the cited source. The entrepreneurship survival chart matches the BLS series year by year (79.6, 68.9, 61.4, 55.3, 50.6, 46.7, 42.8, 39.9, 37.6, 34.7).
3. **AI and robots bands.** Each job's band in the bullet matches the `overall_band` of its `onet_soc` row in `catalog/automation-exposure.csv` (the CSV is identical to `main`). All 33 rows checked; every `onet_soc` is the `.00` code of the row's SOC code. The bullet uses the approved sentence from `docs/AUTOMATION-EXPOSURE.md` word for word, and the link points to that file on `main`. The method was not reviewed, as instructed.
4. **Rung 100 and crosswalk.** Each article's rung 100 summary and crosswalk bullet were checked against `ladders/<id>/ladder.yaml` (`credential_crosswalk`, scope and Beyond 100 note) and `rungs/100.md`. All rungs cited match. Project Management correctly says no credential is mapped to rung 100. Each bullet says the mappings are proposals.
5. **Wording.** No "kid" or "kids", no exclamation marks, no hype words. "Super Intelligence" appears only as BLS's own term. No career advice; each article ends with the sentence that none of this says what any one young person should do. Direct quotes from BLS, the *Monthly Labor Review* and the study abstracts are verbatim; the rest is paraphrase. Links point to the pages that hold the numbers.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections), all fetched 6 Dec 2026 (stored copies dated 4–6 Dec 2026):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Business and financial group: median; all-jobs median; openings | $82,660; $50,980; 886,600 | same | OK |
| Accountants and auditors: median / 10th / 90th | $83,680 / $56,020 / $144,090 | same | OK |
| Accountants and auditors: jobs, change, openings | 1,595,200; +5% (+79,400); 115,300 | same | OK |
| Accountants: entry, experience, training; SEC filers must be CPAs; 150 hours, 30 more than a bachelor's; master's preferred; 5-year programs; society certifications | as stated | same | OK |
| Accountants: AI (SI) automates routine tasks such as data entry; "not expected to reduce overall demand"; modified 30 Nov 2026 | as stated | same | OK |
| Budget analysts: median / 10th / 90th; jobs, change, openings | $91,640 / $62,250 / $136,660; 50,400; +2% (+1,000); 2,900 | same | OK |
| Budget analysts: bachelor's, no experience, master's preferred, economics a helpful course | as stated | same | OK |
| Tax examiners: median / 10th / 90th; jobs, change, openings; training 1 month to 1 year | $62,370 / $42,000 / $114,550; 60,100; −1% (−600); 4,400 | same | OK |
| Financial managers: median / 10th / 90th; jobs, change, openings | $166,570 / $94,310 / $323,270; 879,700; +10% (+84,900); 65,600 | same | OK |
| Financial managers: 5 years or more; controllers, treasurers, credit, cash, risk managers | as stated | same | OK |
| Bookkeeping clerks: median / 10th / 90th; jobs, change, openings (all replacement) | $50,670 / $36,000 / $74,550; 1,532,400; −6% (−85,600); 144,100 | same | OK |
| Bookkeeping clerks: some college; moderate-term training; "technological change is expected to reduce demand" | as stated | same | OK |
| Economists: median / 10th / 90th; jobs, change, openings | $124,720 / $67,360 / $238,060; 18,600; +5% (+900); 1,100 | same | OK |
| Economists: master's; bachelor's for some government jobs; Ph.D. for some; employers 26/22/14/9/9%; big data | as stated | same | OK |
| Market research analysts: median / 10th / 90th; jobs, change, openings | $78,760 / $43,390 / $155,480; 952,700; +7% (+66,300); 82,000 | same | OK |
| Market research: bachelor's, no experience; economics helpful; master's for leadership and technical research | as stated | same | OK |
| Financial analysts total: jobs, change, openings | 443,100; +7% (+32,000); 29,500 | same | OK |
| Financial and investment analysts: median / 10th / 90th; jobs, change | $102,740 / $63,720 / $180,860; 377,200; +7% (+27,100) | same | OK |
| Financial risk specialists: median / 10th / 90th; jobs, change | $117,330 / $64,820 / $196,110; 66,000; +7% (+4,900) | same | OK |
| Financial analysts: bachelor's in finance or business; master's preferred, helps toward portfolio or fund manager; FINRA licenses need sponsor | as stated | same | OK |
| Postsecondary teachers: economics teachers median; all-subject jobs, change, openings; Ph.D., master's at some community colleges | $123,920; 1,378,200; +7% (+98,200); 103,300 | same | OK |
| Top executives: total jobs, change, openings | 3,890,600; +5% (+190,600); 304,100 | same | OK |
| Chief executives: median / 10th / 90th; jobs, change; 27% self-employed | $213,990 / $75,700 / $507,730; 291,600; +3% (+9,300) | same | OK |
| General and operations managers: median / 10th / 90th; jobs, change | $105,770 / $50,090 / $253,390; 3,599,000; +5% (+181,300) | same | OK |
| Top executives: bachelor's, 5 years or more; MBA at large corporations | as stated | same | OK |
| Management analysts: median / 10th / 90th; jobs, change, openings | $101,860 / $60,640 / $171,640; 1,077,100; +10% (+109,200); 94,100 | same | OK |
| Management analysts: bachelor's, less than 5 years; MBA preferred; 14% self-employed | as stated | same | OK |
| Personal financial advisors: median / 10th / 90th; jobs, change, openings | $105,070 / $50,190 / $357,020; 299,400; +1% (+4,100); 17,100 | same | OK |
| Advisors: bachelor's, no set field; long-term training; 10% self-employed; state or SEC registration; master's helps | as stated | same | OK |
| Advisors: AI tools "may moderate demand"; humans for complex advice; modified 30 Nov 2026 | as stated | same | OK |
| Top tenth more than seven times lowest tenth (derived) | yes | 357,020 / 50,190 = 7.1 | OK |
| Securities sales agents: median / 10th / 90th; jobs, change, openings | $78,660 / $48,040 / $212,880; 531,000; +1% (+7,500); 35,100 | same | OK |
| Securities agents: bachelor's; moderate-term training; MBA required or preferred; automated trading, online purchases | as stated | same | OK |
| Loan officers: median / 10th / 90th; jobs, change, openings | $76,690 / $39,430 / $153,180; 283,000; +1% (+3,100); 17,100 | same | OK |
| Loan officers: bachelor's; moderate-term training; MLO license; fewer branches; underwriting software | as stated | same | OK |
| Credit counselors: median / 10th / 90th; jobs, change, openings | $52,230 / $38,350 / $80,440; 31,200; +3% (+1,000); 2,000 | same | OK |
| Credit counselors: bachelor's (business, finance, psychology), some high school; moderate-term; colleges 23% and 14%; automation software | as stated | same | OK |
| Insurance sales agents: median / 10th / 90th; jobs, change, openings | $62,280 / $37,330 / $138,140; 572,600; +3% (+18,800); 43,100 | same | OK |
| Insurance agents: high school; moderate-term; state licenses and exams; FINRA for securities; 12% self-employed; online buying | as stated | same | OK |
| Computer and information systems managers: median / 10th / 90th; jobs, change, openings | $175,140 / $107,550 / $297,510; 685,800; +16% (+108,100); 53,500 | same | OK |
| CIS managers: bachelor's, 5 years or more; graduate degree for some; AI named as a driver; modified 30 Nov 2026 | as stated | same | OK |
| Construction managers: median / 10th / 90th; jobs, change, openings | $114,990 / $69,690 / $189,440; 609,100; +9% (+55,200); 49,700 | same | OK |
| Construction managers: bachelor's, no experience, moderate-term; some states license; 38% self-employed | as stated | same | OK |
| Project management specialists: median / 10th / 90th; jobs, change, openings | $102,320 / $61,580 / $167,970; 1,094,300; +7% (+73,200); 76,500 | same | OK |
| PM specialists: bachelor's, none; employers 28/22/7/6/5%; certification "may be beneficial"; IT projects | as stated | same | OK |
| Sales group: median; openings | $38,530; about 1.7 million | same | OK |
| Sales managers: median / 10th / 90th; jobs, change, openings; bachelor's, less than 5 years | $148,270 / $73,170 / $290,540; 650,100; +4% (+29,000); 47,300 | same | OK |
| Sales engineers: median / 10th / 90th; jobs, change, openings; engineering degree; AI sentences | $124,900 / $73,870 / $195,270; 51,600; +3% (+1,400); 3,800 | same (modified 30 Nov 2026) | OK |
| Wholesale reps, technical: median / 10th / 90th; jobs, change | $104,920 / $52,600 / $200,440; 292,000; +1% (+3,500) | same | OK |
| Wholesale reps, other: median / 10th / 90th; jobs, change | $72,080 / $39,090 / $137,550; 1,279,400; −1% (−11,200) | same | OK |
| Wholesale reps: openings 123,400; education; certification optional; AI and chat bots; online complements face to face | as stated | same (modified 30 Nov 2026) | OK |
| Retail sales workers: median; jobs, change, openings; tenths only hourly; no formal credential; days to months of training; online sales | $35,560; 4,271,400; 0% (−5,700); 550,600 | same | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| News release: all jobs; date | +3.5%; 27 Aug 2026 | same | OK |
| News release: office and administrative support | −4.0%, −752,100; automation tools including AI | same | OK |
| News release: sales | −1.4%; "incorporation of AI tools into the sales process" | same | OK |
| News release: life, physical and social science; computer and mathematical; professional, scientific and technical services | +7.5%; +7.3% with quote; +8.6% | same | OK |
| AI fact sheet: groups (SOC 13, 41, 43 among four); date | business and financial, sales, office support; Aug 2026 | same; modified 27 Aug 2026 | OK |
| Exposure categories: four levels; quote; no job loss implied; date | as stated | same; updated 30 Nov 2026 | OK |
| *Monthly Labor Review*, Feb 2025: budget analysts quote; analysts "more protected"; credit analysts fall; advisors +17.1% 2023–33, older clients, low trust in robo-advisors | as stated | same | OK |
| *Journal of Accountancy*, 14 May 2025: new route (bachelor's, two years, exam); states must enact; 14 states | as stated | same | OK; wording fixed |
| TED, 12 Jan 2024: 79.6 / 50.6 / 34.7%; −20.4 points in year one; every industry's largest drop in year one; 24.5% mining to 50.5% agriculture | as stated | same | OK |
| CFA Institute: 3 levels, 300 hours per level, three Level III pathways | as stated | same | OK |
| CFP Board: 8 domains, 70 topics; capstone plan; further certification steps | as stated | same (steps listed in page navigation) | OK; wording fixed |
| PMI: 36 or 60 months within 8 years; 35 hours or CAPM; 180 questions | as stated | same | OK |
| Brynjolfsson, Li and Raymond, *QJE* 140(2), 2025 | 5,172 agents; +15% issues per hour; novices gain speed and quality; most skilled small speed gains and small quality losses | same | OK |

## Fixes made
- `articles/accounting.md`: the *Journal of Accountancy* item said the AICPA and NASBA boards approved "model rules". They approved amendments to their model legislation, the Uniform Accountancy Act. Reworded.
- `articles/sales.md`: "None of the six is expected to grow much faster than all jobs. Sales managers come closest, at 4%" implied sales managers grow more slowly than all jobs (3.5%). Now: "Only sales managers, at 4%, are expected to grow a little faster."
- `articles/personal-finance.md`: the CFP item cited CFP Board's "What you'll learn" page for the bachelor's degree, exam, experience and ethics requirements, which that page only names in its menu. Reworded to "CFP Board lists further steps for certification beyond the coursework". The crosswalk bullet now names the bachelor's degree among what full certification needs, as the ladder's Beyond 100 note does.

No CSV or SVG changed in this review.

## Follow-ups (not blocking)
1. Sales: "retail sales workers" takes the band of retail salespersons (41-2031, higher), which is 3,998,100 of the 4,271,400 jobs. The other part, parts salespersons (41-2022), is in the "some" band. A later pass could say "retail salespersons" in the bullet or note the split.
2. Economics and Finance and Investing show pay for a detailed job but openings for the BLS group (all college teachers; all financial analysts). The footnotes say so.
3. The data links in captions and the `AUTOMATION-EXPOSURE.md` link point to `github.com/.../blob/main/...`; the CSV links 404 until the PR merges.
4. `pay.csv` now carries both `soc` and `onet_soc`; the brief asks only for `soc`. Keeping both is harmless; a later pass could settle on one.
5. The Brynjolfsson, Li and Raymond study is about customer support agents, not salespeople; the article says so plainly.

## Web use
40 page fetches with the web fetch tool, no searches. 35 distinct pages: 30 from BLS (25 Handbook pages, among them the business and financial and the sales group pages; the news release; the AI fact sheet; the exposure categories page; the *Monthly Labor Review* article; *The Economics Daily* item) and 5 others (*Journal of Accountancy*, CFA Institute, CFP Board, PMI, EconPapers). The other 5 requests re-read single facts from BLS pages already fetched (accountants, budget analysts, management analysts, loan officers, credit counselors). Nothing was left unverified.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
