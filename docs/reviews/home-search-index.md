# Review: home page search index, PR #1047

Written by the Independent Review thread (Claude), who did not write the change. 26 Dec 2026.

## Verdict

PASS. No fixes needed.

## Checks

- `node site/build.mjs`: 691 ladders, 5667 rung pages built.
- `node tools/internal-links.mjs`: 416,592 links on 8,962 pages, none broken.
- `node tools/outbound.mjs`: no third-party requests (Plausible only, as documented).
- `node tools/page-weight.mjs`: all 8,962 pages within limits (home under the new 40 KB limit).
- `node tools/structured-data.mjs`: all JSON-LD parses and points at built pages.
- `node tools/csp.mjs`: 8,962 pages offline, 80 in Chromium, 0 violations.
- `node --test tests/ladder-search.test.mjs tests/rung-search.test.mjs tests/page-weight.test.mjs tests/design-system.test.mjs`: 24/24 pass. Full `npm test` not rerun (no code changed in review).
- Playwright, Chromium, 375 px and 1100 px. Compared side by side with a build of `origin/main` served on a second port.

## Points checked

- **Same matches as main.** 14 queries at both widths ("ski", "robot", "cook", "art", "first aid", "computer-aided", "robot build", "zzqx", "a", "Music Theory", "trades", "3d", "snow ski", "é"). The list of shown links, their order, the status line ("38 ladders match" for "ski", "6" for "robot", "8" for "cook"), the empty message and the list's hidden state were identical to main every time.
- **Rows look right.** Screenshots of the "ski" list at 375 px, new and old, are identical: the sprite icon draws (the `<use>` has a non-zero box), the name is bold, and the Field/Skill chip is in place. Markup and classes are unchanged.
- **Empty result.** "zzqx" shows "0 ladders match" and the "No ladder matches that yet" hint, as before.
- **`?q=cook` on the home URL.** The index is fetched and 8 rows show, the same as main.
- **Enter** goes to `/ladders/?q=ski`.
- **Idle visit.** Nothing is requested from `/search/`, and nothing goes to another origin apart from the Plausible script. There are no console errors or CSP violations, and no horizontal overflow at either width.
- **Search requests.** Exactly one request to `/search/ladders.json` per page, sent from the site itself with no query string. What someone types is not sent.
- **Index failing (routed to 404).** One fetch, with no refetch when the box loses and regains focus or when more is typed. The status says "Press Search to see the ladders that match.", the list stays hidden, and the category tiles and the Search button still work.
- **Security and privacy.** `fillResults` builds rows with `createElement`, `textContent` and `setAttribute`, and clones the chips from `<template>`s. It does not use innerHTML. Ids must match `^[a-z0-9-]+$` before they go into an href. The script has no storage, cookies, beacons or analytics calls, and the test checks this. The index holds only ladder names, words, icon ids and sizes: no data about children.
- **Normalisation.** `uniqueWords` turns the text into words the same way the browser matcher does (lowercase, every run of characters outside a–z and 0–9 becomes a space). Since a typed word only has to start some word of the text, dropping repeated words and changing word order cannot change a result.
- **Build order.** `ladders.json` is written, and its icons added to `spriteUsed`, before `writeSprite()` runs, so every index icon is in the sprite. The test confirms this for all 691.
- **Design-system page.** The peek demo (`#ds-results`, inline rows, no `data-src`) still filters: "ski" shows 38 rows, with no requests to `/search/` and no console errors.
- **Docs numbers, measured.**
  - Home page on main: 661 KB of HTML, 123.0 KB gzipped. Its hidden list held 691 rows, about 615 KB of HTML and 110 KB gzipped.
  - Home page on this branch: 57.7 KB of HTML, 14.6 KB gzipped (about 8.4 times lighter).
  - `/search/ladders.json`: 246 KB, 80.9 KB gzipped.
  - The figures in docs/SITE-PLAN.md and the ops/LOG.md line ("600 KB", "110 of its 123 KB", "80 KB gzipped", "about 15 KB", "8 times") are accurate.

## Fixes made

None.

## Follow-ups (not blocking)

- If the index fails to load once, search on that page view stays off until a reload. This is acceptable and avoids a refetch loop.
- Older behaviour that this change keeps: a query made only of characters outside a–z and 0–9 (for example "é") matches every ladder. Main does the same.
