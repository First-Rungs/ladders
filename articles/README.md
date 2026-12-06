# Articles

One article per ladder, written by the Opportunity Research thread: what reaching 100 (field ladder) or finishing (skill ladder) opens up. Jobs, pay, growth, entry paths, credentials, and how AI and robots are changing the first rungs of that work.

- `articles/<ladder-id>.md`: front matter (`ladder`, `title`, `status`, `numbers_as_of`), then Markdown. Every number links to a primary source with its date. No career advice.
- `articles/data/<ladder-id>/`: one CSV per chart plus `charts.json` (the chart spec). `node tools/article-charts.mjs` draws `<chart>.svg` from them; commit the SVGs.
- A line of the form `![alt](data/<ladder-id>/<chart>.svg)` is inlined as SVG by `site/build.mjs`, which publishes the article at `/ladders/<ladder-id>/opportunities/` and links it from the ladder page.

Each article is its field ladder's career page. The ladder's Ladder Maintainers look after it, and ask professionals in their field to review it and suggest fixes, so it stays accurate. An article is `status: draft`, and its page says it is not yet reviewed by named experts.

Articles are CC BY 4.0, like the ladders. They point to the institutions whose data they use and never copy their text.

**Backfill in progress.** The field ladder ids in `ops/opportunities-backfill/claims.csv` are claimed by the parallel opportunities backfill (brief: `ops/opportunities-backfill/BRIEF.md`). The daily Opportunity Research run skips them.
