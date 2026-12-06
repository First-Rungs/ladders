# Review: Opportunities articles, batch technology-2 (drafts)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/technology-2`. Files: `articles/<id>.md` and `articles/data/<id>/*` for drone-operations, electrical-engineering, electronics, game-development, it-and-networking, mechanical-engineering and rc-aviation, plus the coordinator's uncommitted additions (the `onet_soc` column in each `pay.csv` and the "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker).

## Verdicts

| Article | Verdict |
|---|---|
| Drone Operations | PASS WITH FIXES |
| Electrical Engineering | PASS WITH FIXES |
| Electronics | PASS WITH FIXES |
| Game Development | PASS |
| IT Support and Networking | PASS WITH FIXES |
| Mechanical Engineering | PASS WITH FIXES |
| RC Aviation | PASS |

No article was rejected.

## Checks
1. **Build and tests.** `node tools/article-charts.mjs`, `npm run check`, `node site/build.mjs` and `npm test` all pass after the fixes.
2. **Charts.** `node tools/article-charts.mjs` redraws every SVG with no change in `git status`, before and after the fixes, so every bar matches its CSV row. The all-jobs bars and the "All electrical and electronics engineers" bar are gray (`highlight` 0). Every CSV value matches the article tables and text, and the source page.
3. **AI and robots bands.** For every job, the band in the bullet matches `overall_band` in `catalog/automation-exposure.csv` for the row's `onet_soc`. Each bullet uses the approved wording. The method was not reviewed, as instructed. One data error: the Electronics row for electrical and electronics installers and repairers listed eight O*NET codes (49-2091 to 49-2098); the BLS Handbook group has five (49-2092 to 49-2096). Fixed (see below). The five carry two bands (four "some", motor vehicles "lower"), so the article had shown no band for the group; it now names the detailed jobs by band, as the brief allows.
4. **Rung 100 and crosswalks.** Each rung 100 summary agrees with `rungs/100.md`. Every crosswalk rung in the seven articles matches `credential_crosswalk` in `ladder.yaml`. The "Beyond 100" notes cited for the PE license (Electrical and Mechanical Engineering) are in `ladder.yaml`. Electronics overstated the OSHA 10-Hour card's role (fixed).
5. **Wording.** No "kid" or "kids", exclamation marks, hype words or advice; each article ends with the sentence that none of this says what any one young person should do. No sentences are copied from sources; short quotes are attributed and verbatim. BLS hedges were checked word for word; two had been changed (fixed).
6. **Links.** Every BLS link points to the page that holds the number it supports. The non-BLS links (FAA, universities, ABET, NCEES, ETA, IPC, Unity, CompTIA, Cisco, SAE, AIAA, AMA, LSF, CIAM) carry no numbers; the proxy refused `curl` to them and they were not fetched (see Web use). The same URLs are already cited in each ladder's `ladder.yaml`.

## Numbers checked

BLS Occupational Outlook Handbook pages (May 2025 wages, 2025–35 projections), each fetched once on 5–6 Dec 2026. Every page also shows the all-workers median of $50,980.

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Commercial pilots: median / 10th / 90th | $123,220 / $58,850 / $266,620 | same | OK |
| Commercial pilots: jobs, change; openings | 50,400; +5% (+2,600); 16,400 for airline and commercial together | same | OK |
| Pilots: flight training, degree may be required or preferred, age and flight-hour rules; flight engineers automated | yes | yes | OK |
| Aerospace technicians: median / 10th / 90th | $82,890 / $59,050 / $125,160 | same | OK |
| Aerospace technicians: jobs, change, openings; associate's; drones support growth | 11,600; +12% (+1,400); 1,100; yes; yes | same | OK |
| Surveyors: median / 10th / 90th | $75,440 / $46,880 / $125,590 | same | OK |
| Surveyors: jobs, change, openings; bachelor's, internship; 50 states and DC license; robotic total stations | 52,000; +6% (+3,000); 3,100; yes | same | OK |
| Surveying and mapping technicians: median / 10th / 90th | $54,240 / $37,520 / $81,630 | same | OK |
| Surveying and mapping technicians: jobs, change, openings; HS diploma, moderate-term OJT; drones make work more efficient, still needed to review output | 58,800; +6% (+3,400); 6,900; yes; yes | same | OK |
| Electrical engineers: median / 10th / 90th; jobs, change | $120,630 / $76,550 / $184,300; 199,700; +10% (+19,800) | same | OK |
| Electronics engineers, except computer: median / 10th / 90th; jobs, change | $130,220 / $81,840 / $206,960; 98,200; +4% (+3,600) | same | OK |
| Electrical and electronics engineers: median; jobs 2025 / 2035; change; openings | $125,040; 297,900 / 321,300; +8% (+23,400); 16,300 combined | same | OK |
| EE: bachelor's, no experience; no license at entry; PE path | yes | yes; PE path also needs "several years of relevant experience" | Fixed |
| EE: no AI or automation in outlook | yes | yes | OK |
| Computer hardware engineers: median / 10th / 90th; jobs, change, openings; bachelor's; no AI named | $161,740 / $92,940 / $225,330; 76,100; +9% (+6,900); 4,100 | same | OK |
| EE technicians: median / 10th / 90th; jobs, change, openings | $78,190 / $49,510 / $115,700; 96,900; +2% (+2,300); 8,100 | same | OK |
| EE technicians: associate's; bachelor's preferred by some, HS diploma for others; certification optional | yes | yes | OK |
| EE technicians: automation may limit growth | "may be limited" | "could be limited" | Fixed |
| A&E managers: median / 10th / 90th; jobs, change, openings; bachelor's, 5 years or more | $171,270 / $120,810 / $262,760; 220,900; +6% (+12,200); 14,900 | same | OK |
| Electro-mechanical technicians: median / 10th / 90th; jobs, change, openings | $73,900 / $47,840 / $109,890; 15,700; +3% (+400); 1,400 | same | OK |
| Electro-mechanical technicians: entry education | associate's degree | "either an associate's degree or a postsecondary certificate" | Fixed (Electronics, Mechanical) |
| Electro-mechanical technicians: automation both ways; may replace some tasks | yes | yes | OK |
| Installers and repairers (group of five): median / 10th / 90th; jobs, change, openings | $74,490 / $44,940 / $114,240; 117,700; +2% (+2,000); 8,900 | same | OK |
| Installers and repairers by kind (repairers.csv): change, jobs, median | +10% 20,900 $103,020; +5% 6,600 $84,890; +4% 16,100 $56,210; 0% 65,500 $74,090; −15% 8,600 $48,420 | same | OK |
| Installers: HS education, more preparation, OJT; certification not required | yes | yes | OK |
| Installers: hard-wired electronics sentence | placed after the motor-vehicle decline | applies to commercial and industrial repairers | Fixed |
| Software developers: median / 10th / 90th; jobs, change | $135,980 / $82,460 / $214,670; 1,717,800; +10% (+174,700) | same | OK |
| QA analysts and testers: median / 10th / 90th; jobs, change | $104,300 / $61,440 / $167,010; 187,600; +6% (+10,600) | same | OK |
| Software: openings; bachelor's, no experience; software development for AI | 106,100 combined; yes; yes | same | OK |
| Art directors: median / 10th / 90th; jobs, change, openings; self-employed; bachelor's, 5 years | $114,850 / $64,900 / $213,050; 140,200; +4% (+5,900); 12,200; 62% | same | OK |
| Special effects artists and animators: median / 10th / 90th; jobs, change, openings; self-employed | $102,030 / $58,600 / $177,110; 51,900; 0% (−100); 4,200; 63% | same | OK |
| Animators: software publishers top industry; demand in games, film, TV; AI may dampen demand | $127,670; yes; yes | same | OK |
| Network architects: median / 10th / 90th; jobs, change, openings | $134,050 / $79,900 / $202,680; 181,800; +8% (+14,100); 9,600 | same | OK |
| Network architects: bachelor's, 5 years or more, master's preferred by some; cloud and AI drive demand | yes | yes | OK |
| Systems administrators: median / 10th / 90th; jobs, change, openings; bachelor's; automating routine tasks | $99,130 / $62,640 / $155,050; 323,600; −4% (−13,200); 13,400 | same | OK |
| Network support specialists: median / 10th / 90th; jobs, change | $76,220 / $47,120 / $127,780; 152,500; +1% (+1,900) | same | OK |
| User support specialists: median / 10th / 90th; jobs, change | $61,860 / $40,980 / $100,540; 750,600; −3% (−26,200) | same | OK |
| Computer support specialists: jobs, change, openings; all openings replacement; chatbots | 903,100; −3%; 48,700; yes; yes | 903,100; −3% (−24,300); 48,700; yes; yes | OK |
| Certification required by employers | "administrators and architects" | support specialists and administrators "may require"; architects "may require or prefer" | Fixed |
| Mechanical engineers: median / 10th / 90th; jobs 2025 / 2035; change; openings | $104,110 / $73,990 / $164,340; 298,500 / 332,000; +11% (+33,500); 17,800 | same | OK |
| Mechanical engineers: bachelor's in ME or MET; licensing, EIT, PE; automation creates demand | yes | yes | OK |
| Industrial engineers: median / 10th / 90th; jobs, change, openings; bachelor's; automation expertise | $102,440 / $74,370 / $159,860; 365,100; +12% (+45,400); 23,100 | same | OK |
| Mechanical engineering technicians: median / 10th / 90th; jobs, change, openings; associate's or other postsecondary; automation may reduce need | $74,510 / $48,400 / $106,050; 36,900; +1% (+500); 3,100 | same | OK |
| "About three times as fast as all jobs" (derived) | 11% and 12% vs 3.5% | 3.1 and 3.4 times | OK |
| Aerospace engineers: median / 10th / 90th; jobs, change, openings | $134,960 / $86,700 / $205,890; 68,700; +8% (+5,700); 3,800 | same | OK |
| Aerospace engineers: bachelor's; no license at entry; clearance; drones (forest fire detection); no AI | yes | yes | OK |
| Avionics technicians: median / 10th / 90th; jobs, change | $82,280 / $49,410 / $113,680; 19,800; +9% (+1,900) | same | OK |
| Aircraft mechanics: median / 10th / 90th; jobs, change; openings | $79,870 / $48,780 / $128,890; 140,000; +5% (+7,500); 13,100 combined | same | OK |
| Aircraft mechanics: FAA-approved program, FAA certification, associate's, on the job or military; no AI or drones | yes | yes | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| News release: date; all-jobs growth | 27 Aug 2026; 3.5% | Thursday, 27 Aug 2026; 3.5 percent | OK |
| News release: computer and mathematical | +7.3% | +7.3 percent | OK |
| News release: electricity demand rises "due in large part to AI adoption"; solar, wind and geothermal fastest growing | yes | yes | OK |
| News release: generative AI may limit demand in arts, design, entertainment, sports and media | yes | yes | OK |
| Exposure categories page: four levels; quote; 30 Nov 2026 | yes | shared number, checked in the Leadership and Reading reviews; not refetched | OK (shared) |
| All-jobs median $50,980 (Table 1.2 in three articles) | yes | shared number; also shown on every Handbook page fetched | OK (shared) |

## Fixes made
- `articles/drone-operations.md`: "BLS counts drone work inside other jobs: … and commercial pilots" claimed more than BLS says; the pilots page does not mention drones. It now says these are the nearest jobs BLS counts, and that some surveyors and technicians use drones.
- `articles/electrical-engineering.md`: the PE licensing sentence left out the "several years of relevant experience" BLS lists; added. "Growth may be limited" for technicians became "could be limited", as BLS writes.
- `articles/electronics.md`:
  - "Could be limited", as above.
  - Electro-mechanical technicians typically need "an associate's degree or a postsecondary certificate"; the technician bullet now says so, and attributes the bachelor's-preferred and high-school-diploma notes to the engineering technicians page.
  - The BLS sentence on hard-wired electronics followed the motor-vehicle decline (−15%) as if it explained it. BLS ties it to commercial and industrial equipment repairers (0%); the bullet now says so.
  - The crosswalk said the OSHA 10-Hour card "is part of" the rung 45 Safety Gate. `ladder.yaml` says it is part of the gate "where a program offers it; the card alone does not open the gate". Wording now matches.
  - AI and robots bullet: added the installers and repairers group, naming its detailed jobs by band (four some, motor vehicles lower).
- `articles/data/electronics/pay.csv`: `onet_soc` for the installers and repairers group cut from eight codes to the five BLS counts in the group (49-2092 to 49-2096). Avionics (49-2091), audiovisual (49-2097) and security and fire alarm (49-2098) installers are not in this Handbook group. This column is not drawn; the SVG is unchanged.
- `articles/it-and-networking.md`: the certification sentence now follows each page: employers may require support specialists and administrators, and may require or prefer architects, to be certified in the products they use.
- `articles/mechanical-engineering.md`: electro-mechanical technicians' entry education, as in Electronics.

## Follow-ups (not blocking)
1. Game Development, IT Support and Networking and RC Aviation cite Table 1.2 for the all-jobs median. It is the right primary source, but the fetch tool cuts the table off; a later pass could cite a Handbook page (each one shows $50,980) as the other four articles do.
2. The data links in captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as in earlier batches).
3. The non-BLS links carry no numbers and were not opened in this review (the proxy refused `curl`, and the fetch budget was kept for BLS). They match the URLs in each `ladder.yaml`.
4. Other batches' `onet_soc` columns for BLS group rows should be checked the same way: the coordinator's script may map a broad SOC code (here 49-2090) to every O*NET code under it rather than to the jobs in the Handbook group.
5. `charts.json` `note` fields are still not drawn (open from earlier reviews).

## Web use
32 WebFetch calls, 0 searches. 22 pages read: 21 BLS Handbook pages (each once) and the 2025–35 news release; 10 calls were refused because the shared fetch budget (100 an hour) was exhausted, and were retried after waiting. The exposure categories page and Table 1.2 were not refetched; they are shared numbers checked in earlier reviews. No cited number was left unverified. `curl` to non-BLS sites was refused by the proxy (403).

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
