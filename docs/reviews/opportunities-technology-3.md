# Review: opportunities articles, batch technology-3 (draft)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/technology-3`. Files: `articles/<id>.md` and `articles/data/<id>/*` (2 CSVs, `charts.json`, 2 SVGs each) for robotics, software-development, ux-design, web-development and aviation-piloting, including the coordinator's added `onet_soc` column in each `pay.csv` and the "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker.

## Verdicts

| Article | Verdict |
|---|---|
| robotics | PASS WITH FIXES |
| software-development | PASS WITH FIXES |
| ux-design | PASS |
| web-development | PASS |
| aviation-piloting | PASS WITH FIXES |

No article was rejected. No number was wrong; the fixes are wording.

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check`, `node site/build.mjs` and `npm test` all pass after the fixes (`npm test` 240/240; build: 490 ladders, 3,931 rung pages).
2. **Charts against data.** `node tools/article-charts.mjs` redraws every SVG; `git status` shows no SVG changes, so the committed SVGs match the CSVs. Every `pay.csv` and `growth.csv` value matches the article table and text. All-jobs rows are unhighlighted; in software-development and web-development the "All computer and math jobs" bar (7.3%) is a gray comparison bar from the news release.
3. **Sources.** Each figure below was checked on the cited BLS page on 6 Dec 2026. The pages show May 2025 wages and 2025–35 projections. Page dates quoted in the articles match the pages: software developers, computer programmers, computer systems analysts, computer and information systems managers, web developers and digital designers, and graphic designers were last modified 30 Nov 2026; mechanical engineers, electro-mechanical technicians, industrial designers, market research analysts, airline and commercial pilots and air traffic controllers on 27 Aug 2026; electrical and electronics engineers on 29 Oct 2026 (not quoted in the article).
4. **Crosswalks and rung 100.** Every crosswalk rung in the five articles matches `ladders/<id>/ladder.yaml` (`credential_crosswalk`, and for aviation-piloting the `external_standard` level mappings and the rung 5–15 youth programs named in `scope`). Each rung 100 summary matches `rungs/100.md`.
5. **Exposure bands.** Every job in each table appears in the "AI and robots, job by job" bullet, and each band matches `overall_band` in `catalog/automation-exposure.csv` for the row's `onet_soc`. Each `soc` is a detailed BLS occupation (no broad group), so a single `.00` code is the right `onet_soc`. Where O*NET has specialty codes under the same SOC (15-1211.01, 15-1255.01, 13-1161.01, 17-2072.01, 17-2141.01 and .02, 17-3024.01) they carry the same band as the `.00` code, so no job needs splitting by band. No job is hourly-pay only or left out of `pay.csv`.
6. **Wording.** No "kid" or "kids", no exclamation marks, no hype, no career advice; every article ends the AI section with the sentence that none of this says what any one young person should do. Quotes from BLS are short and verbatim. One table cell tracked BLS wording too closely (fixed below). Links point to the pages that hold the numbers.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Software developers: median / 10th / 90th | $135,980 / $82,460 / $214,670 | same | OK |
| Software developers: jobs 2025, 2035; change | 1,717,800; 1,892,600; +10% (+174,700) | same | OK |
| SW developers, QA and testers: openings (group only) | about 106,100 | same, group only | OK |
| QA analysts and testers: median / 10th / 90th; jobs; change | $104,300 / $61,440 / $167,010; 187,600; +6% (+10,600) | same | OK |
| Software developers: bachelor's, no experience; some employers prefer a master's | yes | yes | OK |
| Software developers: demand from software for AI; security software adds demand for developers and testers | yes | yes | OK |
| All-jobs median | $50,980 | $50,980 (software developers; web developers; CIT home) | OK |
| Computer programmers: median / 10th / 90th | $100,390 / $57,710 / $160,460 | same | OK |
| Computer programmers: jobs, change, openings; all openings from replacement | 110,800; −7% (−8,100); about 4,400; yes | same | OK |
| Computer programmers: "continues to be automated"; AI for repetitive tasks; "some higher skilled programming tasks will likely shift to other workers" | yes | verbatim | OK |
| Computer systems analysts: median / 10th / 90th; jobs; change; openings | $105,850 / $67,340 / $167,710; 544,400; +8% (+42,900); about 32,900 | same | OK |
| Computer systems analysts: reliance on IT including AI leads to hiring | yes | yes | OK |
| CIS managers: median / 10th / 90th; jobs; change; openings | $175,140 / $107,550 / $297,510; 685,800; +16% (+108,100); about 53,500 | same | OK |
| CIS managers: bachelor's; 5 years or more | yes | yes | OK |
| Computer and IT occupations: median; openings | $109,470; about 280,000 | same | OK |
| Web developers: median / 10th / 90th; jobs; change; self-employed | $92,650 / $48,100 / $162,290; 87,400; +4% (+3,300); 18% | same | OK |
| Web and digital interface designers: median / 10th / 90th; jobs; change; self-employed | $104,000 / $53,750 / $201,550; 132,700; +6% (+8,000); 13% | same | OK |
| Web developers and digital designers: openings (group only) | about 13,600 | same | OK |
| Web: education from high school diploma to bachelor's; earlier work or projects; bachelor's typical, no experience | yes | yes | OK |
| Web: AI "may soften the employment growth"; tools may make workers more productive | yes | verbatim | OK |
| Mechanical engineers: median / 10th / 90th; jobs; change; openings | $104,110 / $73,990 / $164,340; 298,500; +11% (+33,500); about 17,800 | same | OK |
| Mechanical engineers: robotic engineers listed as a type | yes | yes | OK |
| Mechanical engineers: no license for entry; PE steps; all states and DC for services to the public | yes | yes | OK |
| Mechanical engineers: automation and innovation create demand; complex automation machinery | yes | yes | OK |
| Electrical and electronics engineers (group): median; jobs; change; openings | $125,040; 297,900; +8%; about 16,300 | same (+23,400) | OK |
| Electrical engineers: median / 10th / 90th; jobs; change | $120,630 / $76,550 / $184,300; 199,700; +10% (+19,800) | same | OK |
| Electronics engineers, except computer: median / 10th / 90th; jobs; change | $130,220 / $81,840 / $206,960; 98,200; +4% (+3,600) | same | OK |
| Electro-mechanical technicians: median / 10th / 90th; jobs; change; openings | $73,900 / $47,840 / $109,890; 15,700; +3% (+400); about 1,400 | same | OK |
| Electro-mechanical technicians: associate's; certificates; autonomous systems add demand; two quotes | yes | verbatim | OK |
| Industrial designers: median / 10th / 90th; jobs; change; openings; bachelor's | $83,910 / $53,460 / $139,770; 35,400; +2% (+900); about 2,800; yes | same | OK |
| Market research analysts: median / 10th / 90th; jobs; change; openings; bachelor's | $78,760 / $43,390 / $155,480; 952,700; +7% (+66,300); about 82,000; yes | same; page does not mention UX research, as the article says | OK |
| Graphic designers: median / 10th / 90th; jobs; change; openings; self-employed | $62,960 / $39,520 / $104,910; 253,100; −2% (−4,200); about 16,000; 20% | same; all openings from replacement | OK |
| Graphic designers: automated design tools incl. AI more productive, reduce need; still needed for digital presence | yes | yes | OK |
| Airline pilots: median / 10th / 90th; jobs; change | $232,140 / $106,710 / $463,830; 104,600; +8% (+8,700) | same | OK |
| Commercial pilots: median / 10th / 90th; jobs; change | $123,220 / $58,850 / $266,620; 50,400; +5% (+2,600) | same | OK |
| Pilots: openings (group only), mostly replacement; retire at 65 | about 16,400; yes | same | OK |
| Pilots: bachelor's any field; commercial or military experience; extensive experience; several weeks of ground school | yes | yes | OK |
| Pilots: commercial certificate steps; instrument rating beyond 50 miles or at night; "must have ATP certificates" | yes | verbatim | OK |
| Pilots: flight engineer tasks automated; no AI on page | yes | yes | OK |
| Air traffic controllers: median / 10th / 90th; jobs; change; openings; retire at 56 | $148,080 / $78,420 / $215,610; 24,000; +2% (+400); about 2,100; yes | same | OK |
| Air traffic controllers: AT-CTI associate's; bachelor's or experience; FAA Academy, Oklahoma City; training more than a year; NextGen; no AI | yes | yes | OK; "Most new controllers" softened |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-jobs growth, 2025–35; release date | 3.5%; 27 Aug 2026 | 3.5 percent; Thursday, 27 Aug 2026 | OK |
| Computer and math jobs: growth and rank; reason | 7.3%, fifth fastest; digital tools and AI | same ("continued proliferation of digital tools and AI solutions") | OK; "largely" removed |
| Generative AI "may limit demand for some jobs" in arts, design, entertainment, sports and media | yes | verbatim | OK |
| Exposure page: four levels; quote; no job loss; date | low, moderate, high, very high; "also known as artificial intelligence or AI"; updated 30 Nov 2026 | same | OK |
| Exposure bands (19 job rows) | as in each article | `catalog/automation-exposure.csv` `overall_band` | OK |
| Software developers: top 10% more than two and a half times lowest 10% (derived) | yes | 214,670 / 82,460 = 2.60 | OK |

## Fixes made
- `articles/robotics.md`: the "What they do" cell for electro-mechanical and mechatronics technicians repeated the Handbook's own words ("operate, test and maintain ... automated, robotic ... electromechanical equipment"). It now reads "Run, test and repair robots and other automated machines".
- `articles/software-development.md`: "It says the growth comes largely from the spread of digital tools and AI" hardened the release, which links the growth to the "continued proliferation" of digital tools and AI without saying "largely". It now says "It links that growth to the continued spread of digital tools and AI across the economy".
- `articles/aviation-piloting.md`: "Most new controllers train at the FAA Academy" became "Controllers train at the FAA Academy"; the page confirms the Academy and its location but the reviewer could not confirm the word "most".

## Follow-ups (not blocking)
1. Data links in the captions point to `github.com/.../blob/main/...` and resolve only after merge.
2. The market research analysts row counts the whole BLS group (market research analysts and marketing specialists, 952,700 jobs). The article says it is the nearest group, not a count of UX researchers; a future update could say "and marketing specialists" in the row label.
3. "Federal law requires pilots to retire at 65" follows BLS; the rule applies to airline (Part 121) pilots. A future pass could say "airline pilots".
4. The all-jobs median is cited to the software developers page in robotics, ux-design and aviation-piloting; it appears on every Handbook page, so a later pass could cite each article's own job page.

## Web use
17 page fetches (BLS: 14 Handbook pages, counting the Computer and Information Technology group page, plus a second fetch of the web developers page to read a sentence the first answer left out; the Employment Projections news release; the AI exposure categories page). No searches. The shared 100-an-hour budget ran out mid-review and refused two attempts; after waiting about ten minutes every page was read, so nothing is marked unverified.

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
