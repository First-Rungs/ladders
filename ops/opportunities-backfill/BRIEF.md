# Opportunities backfill: brief for drafters and reviewers

Every field ladder gets an opportunities article at `/ladders/<id>/opportunities/`: what reaching rung 100 opens up. Leadership and Reading are done and are the pattern. This backfill writes the other field ladders in parallel batches, one pull request per batch, each independently reviewed.

**Claims.** The ladder ids in `claims.csv` (column `batch`) are reserved for this backfill. The daily Opportunity Research run skips them. New field ladders that land after this list was made are added in a later wave; the batches named `w2-…` are the 60 that landed on 6 Dec 2026 after the first list.

## Read first

1. `articles/README.md` (format, charts, where the page is published).
2. `articles/leadership.md` and `articles/reading.md`, and their `articles/data/<id>/` folders. Match their structure, tone and level of citation.
3. `docs/reviews/reading-article.md` (what a reviewer checks).
4. `brand/VOICE.md`.
5. For each ladder: `ladders/<id>/ladder.yaml` and `ladders/<id>/rungs/100.md` (what rung 100 is, the crosswalk of programs and degrees).

## What each article contains

Front matter: `ladder`, `title: What reaching <Name> 100 opens up`, `status: draft`, `numbers_as_of: December 2026`. Then these sections, in this order:

1. A bold Draft line naming the data years (May 2025 wages, 2025–35 projections) and saying it is a picture of the work, not career advice.
2. One paragraph linking `[Rung 100 on the <Name> ladder](/ladders/<id>/100/)` and saying in plain words what master level is in this field and how government statistics group the work.
3. **The big picture**: three or four bullets (how many jobs, growth, openings, pay), each linked to its source.
4. **Jobs where <field> is the work** (three to six jobs): pay chart, then a table (job linked to its BLS Occupational Outlook Handbook page, what they do, median pay, lowest 10%, top 10%, expected change 2025–35, openings a year), with an "All U.S. jobs" row ($50,980; +3.5%).
5. **Where the jobs are growing**: growth chart and two or three sentences.
6. **How people get there**: entry education, experience, apprenticeships, licenses, as BLS and the issuing bodies state them.
7. **Degrees and credentials**, ending with a bullet on the ladder's own crosswalk (from `ladder.yaml` and the rung pages), noting mappings are proposals until issuers confirm them.
8. **How AI and robots are changing the first rungs**: what BLS says for these jobs (the Handbook pages and the 27 Aug 2026 Employment Projections release often name AI directly), at most one or two peer-reviewed or government studies, and the closing bullet on the BLS AI exposure categories page. End with the sentence that none of this says what any one young person should do.
9. **Sources**, with the accessed date.

Charts: at least `pay` and `growth` (CSV + `charts.json` in `articles/data/<id>/`), drawn by `node tools/article-charts.mjs`. A third chart only when a source gives a clear, cited series. Commit the SVGs.

### Fields where few people are paid to do the thing

Many field ladders (sports, hobbies, heritage crafts, languages) lead to few jobs titled after the field. Do not stretch. Use the honest neighbours that BLS counts (for example coaches and scouts, athletes, recreation workers, fitness trainers, interpreters and translators, craft and fine artists, museum technicians) and say plainly that most people who reach master level in the field do it alongside other work. Where the field mainly opens doors in other careers (for example a second language), say which ones and cite it. A shorter article is better than a padded one. Never invent a number.

## Shared numbers (already checked in the Leadership and Reading reviews)

- All U.S. jobs: median yearly wage $50,980 (May 2025); projected growth +3.5%, 2025–35.
- [BLS Employment Projections news release](https://www.bls.gov/news.release/ecopro.nr0.htm), 27 August 2026.
- [BLS Employment Projections Table 1.2](https://www.bls.gov/emp/tables/emp-by-detailed-occupation.htm), 2025–35.
- [BLS AI exposure categories](https://www.bls.gov/emp/publications/ai-exposure-categories.htm), page last updated 30 November 2026: four levels (low, moderate, high, very high) of exposure to what BLS calls Super Intelligence, "also known as artificial intelligence or AI"; exposure does not by itself mean jobs will be lost.

Do not use `catalog/automation-exposure.csv` or its bands; that method (PR #468) is awaiting a ruling. Leave room for it: put the line `<!-- automation-exposure -->` on its own line directly after the BLS AI exposure categories bullet, so the band for each job can be dropped in once it is approved. Give `pay.csv` a `soc` column with each job's SOC code (for example `47-2031`; blank for the all-jobs row). Bands were approved on 6 Dec 2026: after drafting, the coordinator adds an `onet_soc` column and the "AI and robots, job by job" bullet from `catalog/automation-exposure.csv` with a script, and the reviewer checks them. A broad BLS group whose O*NET jobs carry different bands shows no band, or the reviewer names the detailed jobs by band; `unrated` shows as "Not rated". Keep the section to sources BLS and peer-reviewed studies, the same framing as Leadership and Reading.

## Lessons from wave 1

- College teachers: BLS gives a forecast for each subject (for example English, communications, foreign languages). Use the subject's own figure, never the +7% for all postsecondary teachers.
- When BLS gives pay only by the hour, say so in the row and leave the job out of the yearly pay chart.
- When BLS gives openings or a pay range only for a group, say so in a footnote; do not divide the group figure.
- Quote BLS hedges as hedges ("many states", "may be"); do not harden them to "most" or "all".
- Check every crosswalk rung against `ladder.yaml`; several drafts misplaced a credential by one rung.
- Table 1.2 is long; the web fetch tool cuts it off. Prefer each job's Handbook page.

## Rules

- Every number links to a primary source and carries its date. No career advice. No text copied from a source; short attributed quotes only.
- Point to leading institutions; never take their credit.
- First Rungs voice: formal, plain, short sentences; "young people", never "kid" or "kids"; no hype, exclamation marks or emoji. Nothing about any company or app that adopts First Rungs.
- Only touch `articles/<id>.md`, `articles/data/<id>/`, and (reviewers) `docs/reviews/opportunities-<batch>.md`. Do not edit `site/`, `ladders/`, `tools/` or `ops/`.
- Web: `bls.gov` refuses plain `curl` from these sessions; read it with the web fetch tool. Fetch only what you cite. Aim for about ten fetches per article; reuse the shared numbers above.
- Checks before pushing: `node tools/article-charts.mjs`, `npm run check`, `node site/build.mjs`, `npm test`.

## Review

A separate reviewer who did not draft the batch checks every number against its source (the web fetch tool for BLS), every link, the chart values against the CSVs, the voice and the no-advice rule, fixes what it can, and writes `docs/reviews/opportunities-<batch>.md` in the shape of `docs/reviews/reading-article.md` with a verdict per article: PASS, PASS WITH FIXES or REJECT (rejected articles are removed from the batch and listed for a later wave).
