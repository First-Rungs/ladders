# Databases and Data Engineering: source dossier (1.0.0)

**Why this ladder.** Row 67 of `catalog/coverage/new-ladders.csv` (wave three, batch 06, item 7): career coverage for Database Administrators (15-1242), Database Architects (15-1243) and Data Warehousing Specialists (15-1243.01), with no live or catalogued field ladder. CIP 11.0802 (Data Modeling/Warehousing and Database Administration) was marked only "partial" under Data Science in `catalog/coverage/cip-coverage.csv`, so the catalog row adds it beside the SOC codes.

**Scope.** Data modelling, SQL, database design and administration, database engines, pipelines and ETL, warehousing, distributed data systems, data quality and governance as engineers practise them. Not statistics, analysis or machine learning (Data Science and Analytics), not general programming (Software Development), not the organizational view of systems (Information Systems, PR #531, whose rungs 25 and 60 touch databases at the depth an IS degree asks; its scope already names this ladder for database engineering and pipelines in depth). Information Systems is now merged, so it is listed under `related_ladders.builds_on` and the scope names its rungs 25 and 60.

**Top first: rung 100.** A top graduate of a master's program with a data systems focus. Carnegie Mellon's Master of Computational Data Science (Systems concentration: advanced databases, storage, distributed and parallel systems; a summer internship; a team capstone) is the example. Rung 100 asks for reading research, a measured systems capstone or thesis, an end-to-end architecture for a critical system (for an employer or a capstone client), and standards a team follows. Directing a data organization and doctoral research sit past 100.

**Anchors.** Rung 50: ready for entry data work or university study (specifies data work, builds a scheduled pipeline, reviews queries, handles real data under rules). Rung 60: an undergraduate database systems course from the inside (CMU 15-445/645 topics: storage, indexes, query processing, transactions and recovery, distributed systems; Berkeley CS 186 with its project that implements part of a database system). Rung 70: a bachelor's graduate with an internship, an entry data engineer or DBA. Rung 80: designs platforms for a team. Rung 90: leads a small team and an area's data architecture.

**Rungs 0 to 30 (finer rungs at 5, 15, 25).** Sorting and finding (0), a first table (5), a tidy spreadsheet with sort, filter and count (10), planning columns, IDs, validation and cleaning (15), first SQL on one table (20), linked tables, keys and joins (25), a constrained database with a repeatable CSV load (30). The step from spreadsheet to database is large, so 15, 20 and 25 split it. These sit beside Data Science 10 to 25 (tables, cleaning) without repeating its graphs and statistics, and beside Information Systems 25 (a small linked database), which this ladder places at its own rung 25 too.

**Credentials.** CompTIA Tech+ at 30 (entry, no experience; as placed in Information Systems). Oracle Database SQL Certified Associate (1Z0-071) at 50: the exam covers relational concepts and SQL only. Microsoft Fabric Data Engineer Associate (DP-700) and Azure Database Administrator Associate (DP-300) at 70: both intermediate with no set years. AWS Certified Data Engineer, Associate at 80: recommends two to three years of data engineering experience and one to two on AWS. Google Cloud Professional Data Engineer at 90: recommends three or more years. Master's at 100.

**Automation check.** AI tools now write routine SQL, schemas and pipeline code. The ladder therefore asks the learner to read a query before running it (20), test an AI-written query against known answers (30), write a precise specification and review AI or human queries for wrong joins, missing values and double counting (50), and set review standards that cover AI-produced work (90). Writing a first query by hand stays at 20 because the learner cannot judge what they cannot read.

**Safety and privacy.** No physical risk and no Safety Gate. Through rung 30 the learner uses only their own, made-up or published public data, on accounts a parent, teacher or adviser manages within each platform's rules (the approved Esports and Game Development pattern for online activity), noted under `safety:` at 15, 20, 25 and 30. From rung 40 an organization's records are handled only under its rules and the access a supervisor grants (40, 50, 70, 80, 90, 100), as Data Science 50 does.

**Who masters this field.** `catalog/field-traits.csv` has no row for this field, so the block uses `basis: {method: authored}`. The habits were chosen with O*NET's career rows in `catalog/career-traits.csv` as a guide: Database Administrators (Attention to Detail, Dependability, Cautiousness, Integrity, Intellectual Curiosity) and Database Architects (Attention to Detail, Dependability, Intellectual Curiosity, Achievement Orientation, Cautiousness). Habit names come from `catalog/work-styles.csv`. To be rebuilt with `basis: onet-careers` once the field has a field-traits row.

**Icon.** New icon: a table grid with a green pipeline arrow flowing into it (data moved into a store). Not a cylinder, which Information Systems uses.

## Sources opened
- Carnegie Mellon 15-445/645 (fall 2025 page): data models, storage, SQL, indexes, transactions and recovery, query processing, parallel and distributed architectures; textbook Database System Concepts.
- Berkeley EECS COMPSCI 186 catalogue page: access methods, data models, query languages, integrity, transactions; a term project implementing a database system; prerequisites CS 61B and 61C.
- Carnegie Mellon MCDS: 16 or 20 months, Systems concentration courses, internship, team capstone.
- AWS Certified Data Engineer, Associate: two to three years of data engineering experience recommended; scope.
- Google Cloud Professional Data Engineer: three or more years recommended; the five exam sections.
- Microsoft Learn, Fabric Data Engineer Associate (DP-700, intermediate) and Azure Database Administrator Associate (DP-300, intermediate): skills measured.
- Oracle 1Z0-071 listing (Japanese site): exam topics. The Independent Review replaced it with the English Oracle MyLearn exam page linked from Oracle's English certification page.
- O*NET OnLine, Database Architects 15-1243.00: tasks, Job Zone Four.
- Khan Academy blog: the Intro to SQL course and its URL. CS50 SQL course page: topics, free.
- Found by search, not opened: Stanford CS 245, Stanford CS102 SQL references, University of Washington CSE 344 SQLite guide, Data Carpentry SQL lesson, db-book.com, the O'Reilly page for Designing Data-Intensive Applications, the Carnegie Mellon Database Group courses page. CompTIA Tech+, CS Unplugged, Bebras, CODAP, Google Sheets, Census at School, Code.org CS Discoveries, Kaggle Learn, freeCodeCamp, FBLA and O*NET 15-1242.00 are reused from live ladders or the Information Systems PR.

Web use: about thirteen searches and twelve pages opened while drafting. All course, certification and program descriptions are summarised in First Rungs' own words; no text is copied.

## Calibration notes
- Data Science 50 asks for SQL joins and a dashboard; this ladder's 50 asks for specifications, a scheduled pipeline and query review, a deeper data-engineering bar at the same rung.
- Information Systems 60 asks for joined SQL queries with checks; this ladder reaches that at 25 to 30 because SQL is its core, then goes into engine internals at 60.
- Cloud certifications that recommend years of experience sit at 80 and 90, not 70, following the experience rule used for CAP-Pro and CCBA in neighbouring ladders.

Independent Review: see `docs/reviews/databases-and-data-engineering.md` for the fixes made at review (English Oracle link, Information Systems cross-references, rungs 90 and 100 recalibrated, Data Carpentry link).
