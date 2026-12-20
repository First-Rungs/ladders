# Independent review: dead links, sixth batch, the six held back

Reviewed 20 Dec 2026 by a separate agent that did not draft the change. Branch `ladder/dead-links-6-held`, pull request #995: six dead links replaced, across six ladders. Dossier: [dead-links-6-2026-12-19.md](../dossiers/dead-links-6-2026-12-19.md), "Waiting for review". First review: [dead-links-6.md](dead-links-6.md).

**Verdict: NOT CONFIRMED, for all six. The reviewer could not open any of the new pages. Everything that can be checked without them passes. This should not be merged until someone has read the pages.**

## How each page was read

None was read. The reviewer asked for each of the six addresses once, with the page-reading tool. All six requests were refused because a permission request was not answered in time. That is a refusal by the permission step, not an error from the websites, so no page was asked for again or tried another way, and no search was made in its place. Nothing here says whether the pages are right or wrong.

| Ladder | New page | What the reviewer saw | Verdict |
|---|---|---|---|
| paper-crafts | https://www.iowapbs.org/shows/craftspast/episode/7659/paper-quilling | Nothing; permission not given | NOT CONFIRMED |
| whitewater | https://site-media.americanwhitewater.org/Safety-Code-24-Print.pdf | Nothing; permission not given | NOT CONFIRMED |
| kayaking | https://americancanoe.org/education/for-aca-instructors/course-curriculum/ | Nothing; permission not given | NOT CONFIRMED |
| literature | https://bulletin.stanford.edu/programs/graduate/comparative-literature/doctor-of-philosophy/learning-outcomes | Nothing; permission not given | NOT CONFIRMED |
| gaming-and-recreation-operations | https://www.nemours.org/kidshealth/parents/articles/playground.html | Nothing; permission not given | NOT CONFIRMED |
| modeling | https://www.nemours.org/kidshealth/teens/articles/nerves.html | Nothing; permission not given | NOT CONFIRMED |

## What was checked without the pages

A script compared the branch with the point where it left `origin/main`.

- On the three changed rungs (Paper Crafts 3, Gaming and Recreation Operations 0, Modeling 2) only ways to learn differ. The 14 can-dos with their mentor checks, the 4 safety entries with their tiers, and the text of each page are identical.
- In the six `ladder.yaml` files only the version differs, and on four of them the sources too. No level, credential or status moved; all six stay draft.
- Each ladder has one patch bump and one changelog entry.
- The changed rungs keep four, three and three kinds of ways to learn.
- None of the six old addresses is left in `ladders/`. Dossiers keep some as a record.
- New text has no "kid" or "kids" of our own; KidsHealth is a name. Whether any wording is too close to its source cannot be judged without the pages.
- Kayaking: the spray-skirt limits do not depend on this change. The Level 1 outline, still cited, is recorded as saying spray skirts are not appropriate at that level.

`npm test`: 409 of 409 passed. `npm run check`: all checks passed, 668 ladders. `node site/build.mjs` built 668 ladders and 5,400 rung pages and changed no tracked file. `node tools/internal-links.mjs`: 399,910 links on 8,609 pages, none broken.

Web use: no searches and 6 page requests, all refused.

## Fixes made in review

None to the ladders. One dated line was added to the dossier.

## Could not confirm

Open each page and check it against these lines, which are the claims in the files.

1. **paper-crafts.** The title "Paper Quilling", the series "Crafts From the Past" and season 1; a video with written steps; strips curled with a slotted tool, shaped by hand and glued along one edge; French and Italian nuns of the fifteenth century; a pastime in eighteenth-century England.
2. **whitewater.** That the file is the 2024 print edition; the stop, help and all-clear signals; whitewater helmets and life jackets; parties of three or more; running alone discouraged; wood and strainers, low-head dams, foot entrapment, and not standing in fast water.
3. **kayaking.** That the page names Level 2 Essentials of Kayak Touring and links its current document. The details of the old course document can no longer be checked at its address, and the source line says so.
4. **literature.** The three outcomes (original contributions, teaching literary analysis, applying it across fields), under the PhD in Comparative Literature. The changelog says they are the same as before.
5. **gaming-and-recreation-operations.** That the page is about playground safety and is written for parents. Rung 0 also asks for a rule such as one person on the slide at a time; see whether the page gives it.
6. **modeling.** That the article gives five ways to handle nerves, and that they concern a performance.

## Next step

Someone who can give the permission, or open the pages in a home browser, should read the six and compare them with the list above. Each ladder can be merged alone once its page is confirmed.
