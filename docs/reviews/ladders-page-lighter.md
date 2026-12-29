# Independent Review: /ladders/ page lighter (PR #1074, `site/ladders-page-lighter`)

Date: 2026-12-29. Reviewer: Independent Review (did not write the change).

## Verdict: PASS WITH FIXES

The change does what it says. /ladders/ goes from 201.9 KB to 69.7 KB gzipped (1,346 KB to 911 KB raw), and search results are the same as on main in every comparison run. One small fix was made to the fallback used when `/search/ladders.json` can't be loaded (see Fixes).

## What was checked

**Build and tools** (after the fix, on a fresh build):
- `node site/build.mjs`: 701 ladders and 5,777 rung pages, built in about 34 s.
- `tools/internal-links.mjs`: 425,445 links on 9,106 pages, none broken.
- `tools/outbound.mjs`: no third-party requests.
- `tools/page-weight.mjs`: all 9,106 pages within their limits. The new limit for /ladders/ is 100 KB and the page is at 69.7 KB.
- `tools/csp.mjs`: 9,106 pages checked offline and 80 opened in Chromium, 0 problems.
- `node --test tests/ladder-search.test.mjs`: 4/4 pass.
- The full `npm test` was not re-run here. It passed 443/443 for the author.
- `api/_ladders.js` is unchanged.

**Behaviour versus main.** The main build provided at `scratchpad/main-dist` was older than current main: it predated #1073 and had no e-commerce ladder. So a fresh build of `origin/main` (83ec191) was made in a worktree and used instead. Its `/search/ladders.json` is byte-identical to the branch's. Both builds were served on 127.0.0.1 and driven with Playwright, with Plausible blocked and anything off-site aborted. Results: **146 comparisons, 0 differences** in visible rows (including Foundations duplicates and Skill A–Z rows), status text, the "no match" hint, category jump links and open `<details>`:
- **`?q=` and `?kind=` on load:** 17 queries × 5 kinds at 1,100 px, and 5 queries × 5 kinds at 375 px. Queries: "", ski, snow board, board snow, cook, robots, writing, reading, math, first aid, e-commerce, zzqx, a, c, Leadership, swim, arts. Kinds: all, field, skill, reference, coming.
- **Interactive, at 375 px and 1,100 px:** typing "snow board" in pieces; clicking each kind; clearing the box; the skill kind with "foundation"; then "reading".
- **No JavaScript, at both widths:** same page as main.
- **Fetching:**
  - A visit that only scrolls and uses the field filter fetches nothing from `/search/`.
  - Focusing twice and then typing fetches `ladders.json` once.
  - Every `?q=` load fetches it.
- **Layout and console:** no horizontal overflow and no console errors, apart from the blocked analytics.
- **Blocked `ladders.json`:** search still works and there are no errors. See Fixes.

**Other users of SEARCH_JS:**
- **Home search ("snowb"):** same as main at both widths, 3 matches.
- **/reviewers/ people search ("a", "zzqx"):** same as main.
- **/design-system/:** no errors.
- **Ladder pages:** skill chips now carry `data-l`, and nothing on those pages reads `data-text`. SEARCH_JS is only on home, /ladders/, /reviewers/ and /design-system/. Chips render on, for example, /ladders/3d-fabrication/.
- **Other `data-text` readers:** the scripts in careers, needs-contributors and the app read their own rows, not ladder chips.

**Security and privacy:**
- SEARCH_JS contains no `innerHTML`. Fetched words are only used as strings to match against.
- The fetch goes to a fixed, same-origin path that the build sets (`data-words`).
- Nothing typed is stored or sent. The only change to the URL is the existing `history.replaceState` of `?q=`.
- No tracking was added, and no child data is involved.
- **Prototype-key ids:** `textOf` uses `hasOwnProperty`. A row with id `__proto__` (whose assignment is ignored) or `toString` falls back to its own text, and `constructor` works as a normal key. Ladder ids are also limited to `[a-z0-9-]` by the schema.

**Look:** no CSS change. The page still has a white background and #14181F ink (checked computed styles), and Rung Green is untouched.

## Fixes made by this review

1. **Fallback matched far too much.** When `/search/ladders.json` can't be fetched, a row matched against its whole `textContent`. That includes the visually hidden "Skill ladder." label and "skill ladders count toward it", so `?q=ski` matched 222 ladders (main matches 41). The fallback now uses only the row's name and line: `.fname` and `.fline` on field cards, and the `<b>` name on chips. With the file blocked, `ski` now gives 14 matches, all of which main also returns ("snowboarding" gives 2, the same as main). The comments in SEARCH_JS and `docs/SITE-PLAN.md` now describe this.

## Follow-ups (not blocking)

- **More bytes for people who search.** Someone who searches now downloads `/search/ladders.json` (82 KB gzipped) on top of the page: about 152 KB in all, compared with 202 KB before. Visitors who only browse save about 132 KB. If the file gets a long cache header, a visit to the home page and then /ladders/ would reuse it.
- **"Searching…" pause.** While the file loads, a kind change made at the same moment shows "Searching…" and applies once the load finishes. This is fine on normal connections.
- **Stale main build.** The provided `main-dist` was out of date (pre-#1073). Rebuild it before future reviews compare against it.
