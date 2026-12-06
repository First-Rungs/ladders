# Independent Review: Growth strategy and Field of the week (#779)

Reviewer: Independent Review subagent, Sun 6 Dec 2026. Verdict: **PASS WITH FIXES** (fixes committed to the branch).

## Scope
The diff does what Jordan's 6 Dec request asks and nothing else: docs/GROWTH.md; the home-page Field of the week from `catalog/field-of-week.csv` (first row Writing, seeking working writers, editors, technical writers and teachers of writing); the tool that picks and adds rows; the Connector how-to (/contribute/connect/) and the YouTube interest form (/contribute/youtube/) the section links to; tests. The `careerProfiles` cache in site/careers.mjs is a safe per-build memo (keyed on the `byId` object).

## Findings and fixes
1. **Layout bug (fixed).** `.waysto a{display:block}` put every inline link (the five Writing skill ladders, the six career pages) on its own line, with commas stranded between them, at both 375 and 1100 px. `.fow-asks` now keeps the heading link as a block and the rest inline. Checked by screenshot at 375 and 1100 px: no horizontal overflow, the list wraps cleanly.
2. **YouTube channel named as if live (fixed).** The channel does not exist yet. The home section, the /contribute/ entry and the form now say "Offer to appear on the First Rungs YouTube channel" and "The channel is not open yet"; GROWTH.md says the same.
3. **Connectors list (fixed).** GROWTH.md now describes the list as ranked by accepted reviews brought in, names only, as the ruling asks.
4. **Newsletter (fixed).** Jordan is already setting up the newsletter account (Kit), so GROWTH.md no longer calls it an open accounts item, and the FOR-JORDAN entry drops the newsletter. That entry is now one line, on the YouTube channel only.

## Checked, no change needed
- GROWTH.md matches the repo: the needs ranking (/contribute/ladders-needing-contributors/), /contribute/maintain/, /contribute/nominate/, docs/PEOPLE.md, the paused Experts & Community thread and "nothing posted or sent without Jordan" (ops/THREADS.md, LOG 759).
- Separate from Patrol Family: no Patrol Family words, look or accounts; tokens only (`npm run check:tokens`); no "kid"/"kids"; voice per brand/VOICE.md (`npm run check`).
- Institutions: none are quoted; the asks point to each field's own societies and forums without naming or copying them.
- Rotation: `currentFow` shows the newest row whose Sunday has started (UTC build date), and `pickFow` takes the top field ladder of the needs ranking, skipping any featured in the 8 weeks before. Both are pure functions of the CSV, the ranking and the date, so a build on a given day is deterministic. The section changes only when the site rebuilds; the Sunday Catalog & Taxonomy run's commit triggers that rebuild.
- Links: the section links to the Writing ladder, its review form, its skill ladders' review forms, the maintainer path, the YouTube form, the Connector how-to, the career pages and the prefilled Suggest a change form; the test resolves each against the built site.

## Tests
`node site/build.mjs` builds 553 ladders. Full `npm test` run once, serially with memory freed: 286 of 286 pass. `npm run check` passes.
