# Review: fix/careers-prep-6dec (PR #756)

Independent Review, 6 Dec 2026. The reviewer did not draft this work.

**Verdict: PASS**

## What was checked

- **Career pages stay hidden.** All built pages under /careers/ carry `noindex, nofollow`. No page outside /careers/ links into it (the only "careers" links on ladder pages go to outside institutions). The build writes no sitemap. The PR changes only the pay and outlook tiles in `site/careers.mjs`, not linking or indexing.
- **BLS group names.** The seven group codes in `EP_GROUP` each have a row in `data/bls/ep-occupational-projections-2025-35.csv`. That file holds codes and figures only, with no titles, so the names were checked against the SOC titles in `data/census/occ-2018-crosswalk--*.csv`: Property appraisers and assessors (13-2020), Clinical laboratory technologists and technicians (29-2010), Tour and travel guides (39-7010), Miscellaneous construction and related workers (47-4090) and Miscellaneous assemblers and fabricators (51-2090) match. Buyers and purchasing agents (13-1020) and Home health and personal care aides (31-1120) are not in the local crosswalk; both are the standard SOC 2018 broad-occupation titles. A group label shows only when the career's own code has no row, so careers with their own figures are unaffected. The build shows the "About these figures" line on 17 career pages.
- **Blank medians.** The CSV has exactly six rows with no median: 27-2011, 27-2031, 27-2042, 27-2091, 27-2099 and 45-3031. The six built pages that say "BLS does not publish a yearly median for this job" are actor, dancer, musician or singer, disc jockey (except radio), entertainers and performers (all other) and fishing and hunting worker. They match.
- **Allied Health Technology 1.0.1.** `https://www.nbrc.org/examinations/` returns 404; `https://www.nbrc.org/` returns 200 and links to each examination named in the ladder (CRT, RRT, ACCS, NPS, SDS, CPFT, RPFT). It fits all seven uses: two crosswalk entries, the source entry, and the credential and ways-to-learn entries on rungs 70 and 90. Patch bump is correct (links only, no can-do changes). The CHANGELOG line is present and dated.
- **docs/VIDEOS.md.** `catalog/catalog.csv` has seventeen distinct `family` values (Arts through Transportation & logistics); Foundations is a separate tile. "Seventeen" is correct.
- **Voice.** New copy is plain, third person, no contractions, no hype, no "kid" or "kids".
- **Runs.** `npm ci`, `npm test`, `node tools/check.mjs` (all checks passed) and `node site/build.mjs` (539 ladders built; the questionnaire notice predates this PR). The `checks` run on the PR head is green.

## Notes (not blocking)

- Three entries keep the title "Examinations ..." while now pointing to the NBRC home page. The home page leads straight to every examination, so the titles stay accurate enough. A later patch could point each entry to its own NBRC examination page (for example `/examinations/rrt/` and `/examinations/accs/`) once those are confirmed stable.
- Career pages are noindex and unlinked, so this changes nothing families can see on the live site.
