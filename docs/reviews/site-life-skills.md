# Review: Foundations & life skills category (site change)

Reviewed by the Independent Review (a separate agent that did not write the change). Pull request #713, branch `site/life-skills`. Approved by Jordan, 6 Dec 2026.

**Verdict: PASS**

## Checks
1. **Build and tests.** `npm ci`, `npm test`, `node tools/check.mjs` (509 ladders, all checks passed) and `node site/build.mjs` (509 ladders, 4028 rung pages) pass.
2. **One list.** `catalog/foundations.csv` (id, group, reason) holds 6 Foundations and 16 life skills; every id resolves to a ladder in `ladders/`. Unknown ids are dropped, not rendered as broken links.
3. **Placement.** "Foundations & life skills" is the first tile on the homepage and the first section on /ladders/ (count "8 field · 14 skill", same style as other categories). Two subheads, Foundations then Life skills, in CSV order. Each ladder also stays in its own category.
4. **Search count.** `data-dup` moved from each card to the two subgroup wrappers; the search script's `closest('[data-dup]')` still skips them, so ladders are not counted twice.
5. **Phone (375).** Drafter's screenshot: one column, cards and chips wrap, no sideways scroll.
6. **Accessibility.** Section heading stays h2; subheads are styled paragraphs, so heading order is unchanged. Colors come from existing classes and tokens.
7. **Voice.** Hint and lede are plain and formal; no "kids", no Patrol Family words, no hype.

## Note (not blocking)
- Cards still show the zone words under the track; #711 removes them.
