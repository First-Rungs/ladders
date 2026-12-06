# Review: ladder feed (/feed/v1/)

Reviewer: Independent Review thread (did not write the change). Date: 4 Dec 2026.

## Verdict

Approve with two fixes made and two items for a ruling. The feed is sound for an app sync job once the fixes below are in.

## What was checked

- `npm test` (29 pass), `npm run check` and `node site/build.mjs` all pass.
- Every feed file parses. Every `json_url` and `icon_url` in the index points at a file that exists in `site/dist`.
- `content_hash` is the same across two builds, and changes when one can-do's text changes (tried on skiing, then reverted).
- Every can-do in all five ladders has `id`, `facet`, `text` and `mentor_check`. Rungs come in order with `key` (slug for skill ladders, rung number for field ladders), `page_url`, safety, credentials, ways to learn.
- `sections` split cleanly on `## ` headings: summary, what it looks like, evidence, not yet (plus extras such as safety, credentials, beyond). No section holds another heading. No rung body has text before its first heading, so nothing is lost.
- Skiing (skill) and reading (field) both look right. `rescale_map` is present for reading, leadership and family history, and `null` for skiing and snowboarding.
- `vercel.json` is valid JSON. The `/feed/(.*)` rule matches `/feed/v1/index.json` and sends CORS `*` and a five-minute cache. With `trailingSlash: true`, Vercel does not add a slash to paths that end in a file extension, so the `.json` URLs are served without a redirect. `cleanUrls` only touches `.html`. (From Vercel's documented behaviour; worth one `curl -I` on the preview to confirm.)

## Fixes made

1. **The rescale map was broken where a note held a comma.** The CSV reader split on every comma, so quoted notes were cut off (for example the leadership row for `leadership-80-hands-1` came out as `"reworded (""a patrol`). The reader now handles quoted fields and doubled quotes.
2. **docs/FEED.md was corrected to match what the code emits.** `wording` is a free-text note, not just `unchanged` or `reworded`. `ladder.icon` is not always present, so the doc now points to `icon_url`. It also now says `rescale_map` is `null` for a ladder that was never re-scaled, and explains `key`, `order` and `rung`, and the names of the `sections` keys.

## For a ruling (not changed here)

1. **A split can-do loses credit.** In leadership, `leadership-90-heart-1` was split into `leadership-55-heart-2` and `leadership-55-heart-3`, but the map has one row, to `-heart-2`. An app moving credit row by row will never credit `-heart-3`. Either add a second row for `-heart-3` (if the old credit should carry to both) or state in the map that it should not. No row in any map uses `retired` yet, so that rule in FEED.md is still untested.
2. **The founding supporter and Jordan appear in the public feed.** Every `ladder.yaml` lists the supporter as founding maintainer under `contributors_and_reviewers`. The leadership and family-history changelogs name "Jordan" as the one who rules on placement. These are already public on the site and in the repository, so the feed adds nothing new. But the project keeps First Rungs separate from its supporter in its words, so a ruling on the credit line is needed.

## What an app developer must know

- Use `content_hash`, not `version`, to decide whether to fetch: draft ladders can change without a version bump.
- Treat `rescale_map.wording` as display text. Move credit by `old_id` to `new_id` only.
- `status` is `draft` for every ladder today.
