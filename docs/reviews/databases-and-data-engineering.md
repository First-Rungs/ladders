# Review: Databases and Data Engineering 1.0.0 (field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #548, branch `parallel-06/databases-and-data-engineering`. Technology. Rungs 0 to 100 with finer rungs at 5, 15 and 25 (14 rungs, 58 can-dos). Wave three, batch 06 (row 67 of `catalog/coverage/new-ladders.csv`).

**Verdict: PASS WITH FIXES** (as a Draft). Rungs 90 and 100 were set a little high and are recalibrated; Information Systems, now merged, is cross-referenced; the Japanese Oracle link is replaced by an English one; one ways-to-learn link and one privacy note fixed. No Safety Gate.

## Checks
1. **Build and tests.** After merging `origin/main` normally (no conflicts), `npm ci`, `npm test` (216 tests, 0 failures), `npm run check` (all checks passed) and `node site/build.mjs` (431 ladders, 3304 rung pages) pass before and after fixes. `node tools/ladder-ids.mjs` leaves `api/_ladders.js` with only the one line this ladder adds. The branch otherwise changes only this ladder's folder, its dossier, its icon, this review and one row in `catalog/catalog.csv`. The check reports no row in `catalog/field-interests.csv` (see Follow-ups).
2. **Format and voice.** Every rung has its own file, 3 to 5 can-dos with head, hands and heart, IDs `databases-and-data-engineering-<NN>-<facet>-<n>`, a mentor check per can-do, the four required headings and three or more kinds of ways to learn. Every can-do starts with "Can" and is observable. No ages, percentages, points, "kid"/"kids", Patrol Family words, hype, exclamation marks or dates. Credit "First Rungs"; version 1.0.0.
3. **Catalog row.** Format matches neighbouring rows (Information Systems, Fisheries and Aquaculture). O*NET-SOC 15-1242.00 (Database Administrators), 15-1243.00 (Database Architects) and 15-1243.01 (Data Warehousing Specialists) are real and match the SOC codes in new-ladders.csv. **CIP 11.0802** (Data Modeling/Warehousing and Database Administration) is the right code: `catalog/coverage/cip-coverage.csv` lists it as only partial under Data Science, with "Database design and administration is a specialty only touched here". 11.0401 (Information Science/Studies) and 11.0104 (Informatics) are broader and are already on the Information Systems row, so leaving them off is correct. Family Technology matches. Priority 2 matches Information Systems.
4. **who_masters.** Five habits with their codes and plain names from `catalog/work-styles.csv` (Attention to detail 1.D.3.b, Thinking before acting 1.D.3.a, Following through 1.D.3.c, Digging deeper 1.D.1.c, Honesty in the work 1.D.3.d). They match the top styles O*NET gives Database Administrators and Database Architects in `catalog/career-traits.csv`. Each is framed as a tendency that grows, and every rung named does hold the can-do described (10, 15, 20, 30, 40, 50, 60, 70, 80, 90). No fixed-gift words. `basis: authored` is explained in the dossier and CHANGELOG (no field-traits row yet).
5. **Icon.** A table grid with a green arrow flowing in: distinct from Information Systems (boxes and a green cylinder) and Data Science and Analytics (scatter plot and trend line).
6. **Links.** See Sources below.

## Points checked hardest
- **Information Systems overlap (fixed).** IS 25 (a small database of two or three linked tables, single-table queries) and IS 60 (joined queries with checks) sit at or below this ladder's 25 and 30, which add joins and grouping, constraints and repeatable loads, and then go into engine internals at 60. The overlap at 25 is a shared exploring rung, not a duplicate lane; IS's scope already sends database engineering and pipelines in depth here. Now that IS is live, `information-systems` is added to `related_ladders.builds_on`, the scope names its rungs 25 and 60, rung 25's summary points to IS 25, and the dossier's "not on main yet" line is corrected. A back-link on Information Systems is left for its maintainers (follow-up).
- **Calibration, 0 to 30.** Finely stepped and reachable by a young learner: sort and find (0), a paper or sheet table (5), one value per cell with sort, filter and count (10), planned columns, IDs, validation and logged cleaning (15), first SQL on one table and reading a query before running it (20), linked tables and joins (25), a constrained database with a repeatable CSV load and AI-query testing (30). The spreadsheet-to-database step is split sensibly.
- **Calibration, 60 and 70.** Rung 60 matches CMU 15-445/645 (storage, tree and hash indexes, query processing and joins, transactions and logging recovery) and Berkeley CS 186 (a term project implementing part of a database system), both opened. Rung 70 is a bachelor's graduate with an internship (production pipeline, tested restores, incident review): right.
- **Calibration, 90 and 100 (fixed).** Rung 90 asked the learner to "lead a team building a large data system" and the example led four engineers; now a small team and its standards, which a strong master's student or early lead does. Rung 100 asked for the architecture of "an organization's critical system ... over years" and standards "others follow" across the organization; now a critical system designed end to end for an employer or a capstone client, seen through review, and standards a team follows. The master's capstone, research reading and measured system stay. This matches CMU MCDS (Systems concentration with Advanced Databases, Distributed Systems and Advanced Storage Systems; a summer internship; a semester-long team capstone, research or industry-sponsored), opened. Directing a data organization stays past 100.
- **Credential placements.** CompTIA Tech+ at 30: no experience needed, a data and database fundamentals domain (opened); same rung as Information Systems. Oracle 1Z0-071 at 50: no prerequisites; Oracle's English certification guide presents it as the starting exam of its database paths (opened). DP-700 at 70: intermediate, no years stated (opened). DP-300 at 70: intermediate, but Microsoft writes it for people already working as DBAs (opened); kept at 70 with a note that most earn it in a first DBA role. AWS Data Engineer Associate at 80: two to three years of data engineering and one to two on AWS (opened); right for a bachelor's plus early work. Google Professional Data Engineer at 90: three or more years, one on Google Cloud (opened); consistent with the vendor. Artificial Intelligence places Google's Professional ML Engineer, with the same three-year recommendation, at 80; the two Google professional exams should be aligned in a consolidation pass (follow-up). Information Systems places CCBA (about two years) at 90, so the band of 80 to 90 for two to three years is consistent.
- **Oracle link (fixed).** Oracle's English certification page (oracle.com/sa/education/certification) links 1Z0-071 to `https://mylearn.oracle.com/ou/exam/oracle-database-sql-1z0-071/105037/110647/170369`, which now replaces the Japanese listing in the crosswalk, sources and rung 50. The MyLearn page is a script-driven app and the fetch tool saw only its shell, so its content is confirmed only through the linking page. The same Oracle page lists a newer Oracle AI Database SQL Associate (1Z0-171); the crosswalk note now names it.
- **Automation check.** AI-written SQL is framed as specify, test and review: read before running (20), test against known answers (30), a precise specification and review of AI or human queries for wrong joins, missing values and double counting (50), review standards that cover AI work (90). Writing first queries by hand at 20 is justified in the dossier (the learner cannot judge what they cannot read). No can-do asks for routine work tools now do on their own.
- **Privacy.** Rungs 15 to 30 carry the online-account pattern used by Information Systems (own, made-up or public data; accounts a parent, teacher or adviser manages within the platform's rules; sharing checked by the adult). From 40, an organization's data only under its rules and a supervisor's access, as Data Science 50 does. Rung 40's example uses a league's real registration data, so `-40-hands-1` gets the same note (fixed). No physical risk; no Safety Gate needed.

## Sources
Opened this review (all resolve and support their use): CMU 15-445/645 fall 2025, Berkeley CS 186 catalogue page, CMU MCDS, AWS Data Engineer Associate, Google Professional Data Engineer, Microsoft DP-700 and DP-300 pages, CompTIA Tech+, Oracle English certification page and database certification guide, O*NET 15-1243.00 (Job Zone Four), CS50 SQL, Stanford CS102 SQL references, Khan Academy SQL (resolves; the fetch tool did not show the course title).
Previously unopened links, now opened:
- **Stanford CS 245** resolves; it is the Winter 2021 course page (Principles of Data-Intensive Systems: storage, query optimization, transactions, recovery, parallel and streaming systems) pointing to a later Canvas offering. Kept, with the title now saying it is the Winter 2021 page.
- **UW CSE 344** "Brief Guide to SQLite" resolves and fits rungs 20 and 30.
- **Data Carpentry SQL** redirects to `datacarpentry.github.io/sql-ecology-lesson/` ("Data Management with SQL for Ecologists": loading, querying, grouping, joins in SQLite). URL and title updated (fixed).
- **db-book.com**: *Database System Concepts*, 7th edition, Silberschatz, Korth and Sudarshan, McGraw-Hill. Correct.
- **O'Reilly DDIA**: *Designing Data-Intensive Applications*, Martin Kleppmann, O'Reilly, first edition; the page also lists a second edition with Chris Riccomini. Correct.
- **db.cs.cmu.edu/courses**: lists 15-445/645 and 15-721 as the title says. Correct.
Not opened (reused from live ladders): MyLearn exam page content (script-only; see above), O*NET 15-1242.00, CS Unplugged, Bebras, CODAP, Google Sheets, Census at School, Code.org CS Discoveries, Kaggle Learn, freeCodeCamp, FBLA competitive events.

## Originality
Can-dos, summaries and examples are First Rungs' own words. Course, certification and program pages are summarised in the dossier, not copied. No merit badge is used.

## Findings, ranked
1. **Rungs 90 and 100 a step high (fixed).** Team size, organization-wide architecture and standards brought to the young-master scale; summary updated to match.
2. **Information Systems now live, not cross-referenced (fixed).** Added to builds_on; scope, rung 25 and dossier updated.
3. **Oracle link in Japanese (fixed).** English Oracle MyLearn link from Oracle's English certification page; 1Z0-171 named.
4. **Data Carpentry link redirects (fixed).** Direct URL and lesson title.
5. **Privacy note missing on `-40-hands-1` (fixed).**
6. **DP-300 note (fixed).** Says Microsoft writes it for working DBAs.
7. **Stanford CS 245 is an archived 2021 page (fixed, title).**
8. **Google professional exams placed differently across ladders (open; follow-up).** PDE 90 here, PMLE 80 on Artificial Intelligence.
9. **Missing questionnaire and breadth rows (open; follow-up).**

## Fixes made
- `ladders/databases-and-data-engineering/ladder.yaml`: summary; scope names Information Systems rungs 25 and 60; `information-systems` in builds_on; Oracle URL (crosswalk and source) and note; DP-300 note.
- `rungs/025.md`: summary points to Information Systems 25.
- `rungs/030.md`: Data Carpentry URL and title.
- `rungs/040.md`: privacy note for hands-1.
- `rungs/050.md`: Oracle URL (credential and ways to learn).
- `rungs/080.md`, `rungs/090.md`: CS 245 title.
- `rungs/090.md`: hands-1 and example (small team).
- `rungs/100.md`: hands-2, heart-1 and example recalibrated (IDs unchanged).
- `CHANGELOG.md` and `docs/dossiers/databases-and-data-engineering.md`: review fixes recorded; Information Systems status corrected.

## Follow-ups
- `catalog/field-interests.csv` and `catalog/breadth.csv` rows for this field; then a `catalog/field-traits.csv` row and a rebuild of `who_masters` with `basis: onet-careers`.
- `catalog/careers.csv` has no row for 15-1243.01 (Data Warehousing Specialists).
- `brand/ICON-MAP.csv` row for `icons/databases-and-data-engineering.svg`.
- Information Systems: add `databases-and-data-engineering` to its `related_ladders.feeds` (its scope already names it).
- Align Google Professional Data Engineer (90 here) and Professional Machine Learning Engineer (80 on Artificial Intelligence), which carry the same three-year recommendation.
- `catalog/institutions.csv` rows for Oracle University, Microsoft Learn, AWS Training and Certification and Google Cloud certification if missing.

## Ready to merge
Yes, as a Draft, after the checks pass on this commit. No Safety Gate or ruling is held for Jordan.
