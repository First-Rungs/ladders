# Review: Ladders needing contributors (site page and /contribute/ top ten)

Reviewed by the Independent Review (a separate agent that did not write the change). Pull request #770, branch `site/needs-contributors`. Requested by Jordan, 6 Dec 2026, 9:03 AM.

**Verdict: PASS WITH FIXES**

## Checks
1. **Who is listed.** Every ladder that is not Expert reviewed, has no named Ladder Maintainer, or both. All 550 list today (550 need an expert review; 549 need a maintainer). Placeholder maintainers ("First Rungs") do not count as named, through the shared `NOT_PEOPLE` list.
2. **Counts against the career pages.** Counted independently from the built career pages (677 pages, every `/ladders/<id>/` link in each page's main content) and compared with the table. Top ten all match: Writing 569, Public Speaking 568, Reading 545, Leadership 476, Teaching 411, Mathematics 380, IT and Networking 368, Management 302, Entrepreneurship 262, Occupational Safety 174. Five random rows: Psychology 139, Early Childhood and Childcare 6, Industrial Design 1 matched; Car Detailing (page said 0, career pages 19) and Cake Decorating (0, 2) did not. See finding 1.
3. **Ranking.** Career pages, most first; ties by category, then name. The ordering test walks every adjacent pair.
4. **Links.** Each "Review this ladder" goes to `/ladders/<id>/review/`; "Become a Ladder Maintainer" goes to `/contribute/maintain/`; ladder names go to the ladder page. Visually hidden text names the ladder for screen readers.
5. **Voice.** Plain, formal, no pressure or hype, no "kids", no borrowed idiom.
6. **Tokens, light and dark.** `npm run check:tokens` passes; colours come from `--surface`, `--border`, `--text-muted` and the existing `kchip` styles, which carry both themes.

## Findings, ranked
1. **Skill ladders undercounted (fixed).** Career pages also list up to eight skill ladders that count toward the main field ladder ("Skill ladder · counts toward ..."). The count left them out, so 201 skill ladders showed 0 career pages. The selection now lives in one exported helper, `skillLaddersFor()` in `site/careers.mjs`, used by both the career pages and this count, so the two cannot drift. Car Detailing now shows 19 and Cake Decorating 2, matching the pages. The "how ranked" text says so.
2. **A 550-row wall (fixed).** The full page now has search by ladder name, a category filter and a need filter (Expert review, Maintainer), a live "Showing N of M ladders" line, and shows 50 rows at a time with a "Show 50 more" button that moves focus to the first new row. Without script, every row shows and the filters stay hidden.
3. **375 px (fixed).** The six-column table relied on sideways scrolling. Below the small breakpoint each row now becomes a labelled card, as on /institutions/, and the filters stack.
4. **Long intro on /contribute/ (fixed).** The top-ten section repeated the full ranking explanation; it now has one sentence and leaves the method to the full page.
5. **Tests.** Updated for the skill-ladder count and the row labels; added tests for skill-ladder counting and for the filters and row data.

## Not run here
The shared machine ran many site builds at once and the memory limit stopped `node site/build.mjs` and the build-dependent tests each time. `tests/needs-contributors.test.mjs` passes (6 of 6), the client script parses, and the token check passes. The full build and test suite run in the `checks` job before merge.
