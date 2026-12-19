# Independent review: dead links, fourth batch (queue item 71)

Reviewed 19 Dec 2026 by a separate agent that did not draft the change. Branch `ladder/dead-links-4`: 17 old addresses replaced or fixed across 19 ladders. Dossier: [dead-links-4-2026-12-19.md](../dossiers/dead-links-4-2026-12-19.md).

**Verdict: PASS WITH FIXES**

## How it was checked

The reviewer asked for all 20 new addresses; every one opened by a plain request. Pages were read for each title, note, kind and source line that rests on them. The two long documents, the Siebel catalog and the midwifery competencies, were turned into text and searched, not read cover to cover.

| New page | What the reviewer saw | Supports its uses |
|---|---|---|
| Girl Scouts, Why the Girl Scout Cookie Program matters | Goal setting, decision making, money management, people skills and business ethics, each with a line; parts for members, volunteers, troops and councils | Yes |
| Virginia Tech, graduate students | M.S. by thesis, M.F. by coursework, Ph.D.; the diploma wording; wood science through processing, manufacturing, marketing and management; testing of wood- and fiber-based composites. Nothing on timber engineering, lumber drying or lean manufacturing | Yes |
| Siebel Institute, advanced level page and July 2026 catalog | Page: the Master Brewer Program, six months full-time. Catalog: 20 weeks, Montreal and Munich, for head or lead brewer, production manager and others | Yes |
| Art Therapy Credentials Board, two pages | The provisional credential required before the full one since 1 July 2024; master's-level education; three education pathways and the content areas | Yes |
| Dharma Trading Co. | Does not dye synthetics; repeated breathing of powder can cause allergy; down the drain; vinegar for soda ash water; septic tanks and pH paper | Yes |
| Indiana 4-H cake decorating, page and guidelines | Page: scorecard, skills sheet, guidelines and skills chart. Word file: every point in the source line | Yes |
| Tipton County reed craft | Suggested baskets at three levels, a craft information card, new skills in the second and third years of the upper two levels | After a fix |
| Micro:bit, Make it: code it | Searchable projects by level, language and feature, including buttons and light sensor | Yes |
| Midwifery core competencies, March 2020 | The college's own text, "Approved March 20, 2020" on its pages; graduates of accredited programs; primary care; care through birth and the newborn | After a fix |
| Utah Museum of Fine Arts | Tell the welcome desk, ask security, graphite pencils only, four feet from the art | Yes |
| National Geographic | Bracelets as tokens of friendship; no one knows exactly where they came from; possible Central American roots, from Mayan weaving. No instructions | Yes; see follow-up 1 |
| GPS.gov | Satellite geometry, blockage, atmosphere, receiver quality | Yes |
| Purdue, 4-H insect collection | Exact date, county and state, collector's name; insects grouped by order | After a fix |
| The Learning Scientists | All six strategies, for teachers, by Megan Sumeracki | Yes |
| Scottish Book Trust | Offers the same guide. The guide opened too: circle and guide lines, a mirror, sparing use of manga marks, no single "ultimate" style | Yes |
| Society of Toxicology | For adults who teach; young children can grasp that dose determines effect | Yes; see follow-up 2 |
| University of Georgia | Ten content areas, provisional status, full status after two years. The words "approved program" are not there | In part; see follow-up 3 |

All 17 old addresses were asked again. Fifteen answered 404. The midwifery page showed "The page can't be found" in a browser, after a wait. The Georgia address without "www" did not connect. None of the replaced addresses is left outside changelogs, dossiers, reviews and `ops/`.

A script compared the 19 ladders with `origin/main`. On the 30 changed rungs, the 156 can-dos (ID, text, mentor check) and 33 safety entries, with their tiers, are identical, and so is the text of every rung page. No rung or level placement moved. Each ladder has one patch bump and one matching changelog entry. Every changed rung has at least three kinds of ways to learn, and none lists an address twice. The tie-dye safety entry on used dye water relies on the dye supplier, and the supplier's new page still states each point it takes from there: drain, vinegar, septic system and pH paper. New text was checked for "kid" and "kids", percentages, copied wording and sponsor names: none.

`npm test`: 409 of 409 passed, on the ladders as fixed. `npm run check`: all checks passed. `node site/build.mjs` built 668 ladders and 5,400 rung pages and changed no tracked file; internal links: none broken; outbound: no third-party requests; page weight: all 8,609 pages within their limits.

## Fixes made in review

- **insect-study, Purdue's collection page.** The draft said the page does not name the collector as a label item, and cut that from the source line. The page names it three times, once as "state, county date, collector name". The source line has it back, and the changelog and dossier are corrected. This matters because a can-do on Colonies, Helpers and Stingers asks for the collector on every record.
- **midwifery, rungs 60 and 80.** The links open a copy on the University of Arizona's site, but only the source list said so. Both titles now say it, and the dossier follows.
- **basketry, reed craft source line.** It said different skills "each year". The guidelines ask for that only in the second and third years of the upper two levels, so it now says "in later years".

## Links left alone

The reasons hold where they could be tested. MyPlate's home page and the companion animals page did not connect. Petsit.com showed a check for robots. Barnes & Noble answered 404. The conservation institute's page says "Page Not Found". The certificate on gysd.org still does not match. Two of these, Barnes & Noble and the conservation institute, are known to be gone and need a replacement in the next batch.

## Could not confirm

- **Georgia as an approved program.** The National Council on Family Relations refused the request (403), and one search settled nothing. The wording on Family Life and Parenting was there before this batch, and no placement depends on it.
- Whether the midwifery college hosts the 2020 text itself. One search and one guess at its address found no copy.
- The Penn State pages, the MyPlate Make a Plan page and the two addresses with no uses left were not asked again.

## Follow-ups

1. Friendship Bracelets rung 1 has three kinds of ways to learn only because of the National Geographic article, which teaches no braiding. Find a short how-to, as the dossier says.
2. Physiology and Pharmacology rungs 20 and 40 need a toxicology page written for learners.
3. Confirm Georgia's program with the National Council on Family Relations, or reword the two Family Life titles and the two source lines to what the page says.
4. The other dossier follow-ups, on the dated Siebel address and the midwifery copy, stand.
