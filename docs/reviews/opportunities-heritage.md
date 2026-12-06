# Review: Opportunities articles, heritage batch (draft)

Reviewed 6 Dec 2026 by the Independent Review thread (did not write the articles). Branch `opportunities/heritage`. Articles: `archaeology`, `archives-and-records`, `family-history`, `heritage-crafts`, `history`, `museum-curation`, each with `articles/data/<id>/` (`pay.csv`, `growth.csv`, `charts.json`, two SVGs). Also reviewed: the coordinator's added `onet_soc` column in each `pay.csv` and the "AI and robots, job by job" bullet before each `<!-- automation-exposure -->` marker.

| Article | Verdict |
|---|---|
| Archaeology | PASS WITH FIXES |
| Archives and Records | PASS WITH FIXES |
| Family History | PASS WITH FIXES |
| Heritage Crafts | PASS WITH FIXES |
| History | PASS WITH FIXES |
| Museum Curation and Conservation | PASS WITH FIXES |

No number was wrong. The fixes are hedges BLS uses that the drafts had hardened, and missing source entries.

## Checks
1. **Build and tests.** After the fixes: `node tools/article-charts.mjs` (no SVG changes in `git status`), `npm run check` (all checks passed, including voice), `node site/build.mjs` (458 ladders, 3,612 rung pages) and `npm test` (224/224, one full run, no failures) all pass.
2. **Charts against data.** Every bar label and value in the 12 SVGs matches its CSV row, and every CSV value matches the article table and text. The all-jobs bars are the only rows with `highlight` 0. Adding `onet_soc` did not change any SVG.
3. **AI and robots bands.** For each article, every job in the table appears in the bullet, and each band matches the `overall_band` of its `onet_soc` row in `catalog/automation-exposure.csv`: higher for historians (19-3093.00), archivists (25-4011.00), curators (25-4012.00), librarians (25-4022.00), college anthropology and archeology teachers (25-1061.00) and college history teachers (25-1125.00). Some for anthropologists and archeologists (19-3091.00), museum technicians and conservators (25-4013.00), high school teachers (25-2031.00), jewelers (51-9071.00), cabinetmakers and bench carpenters (51-7011.00) and craft artists (27-1012.00). Each `soc` matches the SOC code in the Handbook's projections table. Every job is a detailed BLS occupation, so no broad group needed splitting. Jewelers' one O*NET sub-job (51-9071.06, gem and diamond workers) has the same band. No job is left out of `pay.csv`, and none is "Not rated". I did not check the method, as instructed.
4. **Rung 100 and crosswalks.** Each rung 100 summary matches `ladders/<id>/rungs/100.md`. Each crosswalk bullet matches `credential_crosswalk` in `ladder.yaml` rung for rung. That includes the "beyond 100" notes: Registered Professional Archaeologist, AIC Fellow, the NEA National Heritage Fellowship and a history doctorate. The workforce-entry rungs named in the text also match: archaeology 70, archives 80 for a newly qualified archivist, and museum 70.
5. **Wording.** No "kid" or "kids", no exclamation marks, no hype words, no Patrol Family words. No career advice: each article says so at the top and closes with the "none of this says what any one young person should do" line. No copied sentences. The short quotes are verbatim: the BLS exposure phrase, and "automating technology, including 3D printing and robotic polishing" from the jewelers page. Every BLS number links to the Handbook page that holds it.

## Numbers checked

BLS Occupational Outlook Handbook (May 2025 wages, 2025–35 projections):

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Archivists, curators, museum workers (25-4010): jobs, 2035, change, openings | 38,500; +4% (+1,600); about 4,300 | 38,500 → 40,000; 4%; 1,600; 4,300; "about as fast as the average" | OK; "as fast as average" fixed to "about as fast as average" |
| Group median / 10th / 90th | $60,330 / $37,030 / $101,400 | same | OK |
| Archivists 25-4011: median, jobs, change | $64,550; 10,300; +3% (+300) | same | OK |
| Curators 25-4012: median, jobs, change | $63,420; 14,200; +5% (+700) | same | OK |
| Museum technicians and conservators 25-4013: median, jobs, change | $51,440; 14,000; +4% (+500) | same | OK |
| Entry education and fields; conservator programs 2 to 4 years with internship; small museums may hire curators with a bachelor's; some technician jobs need a master's | yes | yes | OK |
| Internships or volunteering; substantial experience; database skills; certification voluntary | yes | yes | OK |
| Electronic records "may create jobs"; film and digital copies; databases; x-rays, chemical tests, microscopes, special lights | yes | yes, but the tests are done by "some conservators" | OK; hedge restored (archaeology, museum curation) |
| No mention of AI | yes | yes (modified 27 Aug 2026) | OK |
| Anthropologists and archeologists 19-3091: median / 10th / 90th | $70,770 / $49,050 / $108,060 | same | OK |
| Same: jobs, change, openings | 10,200; +6% (+600); about 800 | 10,200 → 10,800; 6%; 600; 800 | OK |
| Same: employers 28% / 23% / 19%; self-employed 9% | yes | yes | OK |
| Same: growth from compliance rules; federal budget | "research often depends on federal budget decisions" | "federal budgetary decisions can affect future employment … in research" | Fixed |
| Same: master's typical, about 2 years, some need a Ph.D.; fieldwork, field schools; technicians with a bachelor's; GIS; no AI | yes | yes (modified 29 Oct 2026) | OK |
| Historians 19-3093: median / 10th / 90th | $76,750 / $42,730 / $131,810 | same | OK |
| Same: jobs, change, openings; funding | 3,800; +3% (+100); about 300; depends largely on funding | same | OK |
| Same: employers 24% / 20% / 19% / 14% | yes | yes | OK |
| Same: education | "master's degree or Ph.D." | "at least a master's degree"; Ph.D. for some research jobs; bachelor's for entry-level jobs; archival management degrees | Fixed (history, family history) |
| Same: no AI, no genealogy | yes | yes (modified 27 Aug 2026) | OK |
| College anthropology and archeology teachers 25-1061: median, jobs, change | $99,650; 6,500; +3% (+200) | same | OK |
| College history teachers 25-1125: median, jobs, change | $83,820; 23,200; 0% (0) | same | OK |
| All postsecondary teachers: change, openings; Ph.D. typical, community colleges may hire with a master's | +7%; about 103,300 | 1,378,200 → 1,476,400; 7%; 103,300 | OK |
| Librarians 25-4022: median / 10th / 90th; jobs, change, openings | $68,270 / $43,660 / $103,990; 142,300; +3% (+3,600); 12,600 | same | OK |
| Same: MLS, 1 to 2 years; teacher's certification | "school librarians" | "public school librarians" | Fixed (archives and records) |
| Same: databases, digital libraries; no AI, no genealogy | yes | yes | OK |
| High school teachers 25-2031: median / 10th / 90th; jobs, change, openings | $72,040 / $48,780 / $107,600; 1,087,500; 0% (−2,500); 63,500 | same | OK |
| Same: bachelor's; all states license public school teachers; new technology; no AI | yes | yes | OK |
| Woodworkers: group 10th / 90th; openings; self-employed | $33,280 / $60,240; 18,100; 4% | same (group median $45,310) | OK |
| Cabinetmakers and bench carpenters 51-7011: median, jobs, change | $46,680; 81,800; −3% (−2,400) | same; 79,400 in 2035; −3% given in detail table | OK; CSV note corrected ("derived" → given in detail table) |
| Woodworkers: CNC automation; mass production; custom hand work; high school; months to over a year; no AI | yes | yes | OK |
| Jewelers 51-9071: median / 10th / 90th; jobs, change, openings; self-employed | $52,540 / $35,580 / $87,540; 32,800; −3% (−1,100); 3,700; 32% | same | OK |
| Jewelers: 3D printing and robotic polishing (quote); imports; high school; on the job; apprenticeship; no AI | yes | yes | OK |
| Craft and fine artists: jobs, 10th / 90th, openings, self-employed | 53,400; $31,490 / $131,810; 4,300; 58% | same | OK |
| Craft artists 27-1012: median, jobs, change | $46,080; 11,500; +2% (+200) | same | OK |
| Self-employed left out of wages; machine-made look-alikes; local crafts; AI images may compete with illustrators | yes | yes (modified 30 Nov 2026) | OK |
| Selling and reputation; where work is shown; functional objects; no formal credential; practice, classes, workshops, lessons | yes | yes | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| All-jobs growth; release date | 3.5%; 27 Aug 2026 | 3.5 percent; Thursday, 27 Aug 2026 | OK |
| Exposure page: four levels; quote; date | low, moderate, high, very high; "also known as artificial intelligence or AI"; 30 Nov 2026 | same; "Exposure does not imply job loss…" | OK |
| All-jobs median | $50,980 (May 2025) | Shared number, checked in the Leadership and Reading reviews | Not re-fetched (budget) |
| Crosswalk rungs, rung 100, beyond-100 notes, workforce entry | as stated | `ladder.yaml`, `rungs/100.md` for all six ladders | OK |

## Fixes made
- `articles/archaeology.md`: the x-ray and lab-test sentence now says "some conservators", as BLS does, and gives databases to museum technicians. "Research often depends on federal budget decisions" is now "federal budget decisions can affect research jobs", as BLS says.
- `articles/museum-curation.md`: "which it calls as fast as average" is now "about as fast as average", BLS's own words. "Conservators examine objects…" is now "some conservators".
- `articles/history.md`, `articles/family-history.md`: "historians typically need a master's degree or Ph.D." is now "at least a master's degree", as BLS says.
- `articles/archives-and-records.md`: "school librarians" is now "public school librarians", as BLS says.
- `articles/family-history.md`: added Boston University, BYU, Strathclyde and Columbia to Sources. They were linked in the text but not listed.
- `articles/heritage-crafts.md`: added Western Kentucky University and the Cooperstown Graduate Program to Sources.
- `articles/data/heritage-crafts/pay.csv`, `growth.csv`: the cabinetmakers note said the −3% was derived. BLS gives it directly in the Woodworkers detail table, so the note now says so. The column is not drawn, so the SVGs are unchanged.

## Follow-ups (not blocking)
1. Non-BLS links (RPA, SAA, Society of American Archivists, ACA, BCG, ICAPGen, BU, BYU, Strathclyde, Columbia, Pennsylvania Council on the Arts, WKU, Cooperstown, NEA, AHA, NCPH, AAM, AIC) could not be opened: the session proxy refuses those hosts. They match the URLs in each `ladder.yaml`, and no numbers depend on them. A link check from an open network is still needed.
2. The archives and records growth paragraph says all five jobs grow "at about the pace of all jobs". Curators (+5%) are a little faster. BLS calls the group "about as fast as average", so the sentence was left as is.
3. As in earlier reviews, the caption data links point to `blob/main` and will 404 until merge, and OOH links mix `/ooh/` and `/OOH/`.

## Web use
11 successful BLS page fetches with the web fetch tool. Handbook (9): archivists, curators and museum workers; anthropologists and archeologists; historians; postsecondary teachers; librarians; high school teachers; woodworkers; jewelers; craft and fine artists. Also the AI exposure categories page and the Employment Projections news release. Five more attempts were refused because the shared 100-an-hour budget had run out. Each refused page was fetched after waiting, except Media and Communication home ($50,980, a shared number, marked not re-fetched). No searches. curl to non-BLS hosts was refused by the proxy (403).

## Ready to merge
Yes, as Drafts, once the `checks` run succeeds.
