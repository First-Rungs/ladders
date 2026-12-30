# Independent Review: search indexes cached by content hash (PR #1080, `site/search-index-cache`)

Date: 2026-12-30. Reviewer: Independent Review (did not write the change).

## Verdict: PASS WITH FIXES

The change does what it says. Both search indexes are now linked as `?v=<first 10 hex of sha256>`. The hash is filled in after each file is written. `vercel.json` lets browsers keep `?v=` addresses for a day, so the home page and /ladders/ share one download of `/search/ladders.json`. Search behaviour is unchanged. The only fix was one line of wording in `docs/SITE-PLAN.md` (see Fixes).

## What was checked

**Build and hashes.** Built with `FR_SITE_OUT=/tmp/claude-0/review-out/sic node site/build.mjs`: 705 ladders and 5,821 rung pages, in about 41 s.
- `sha256(search/ladders.json)` starts `223cfd39ce`. Home `data-src` and /ladders/ `data-words` both link `/search/ladders.json?v=223cfd39ce`.
- `sha256(search/rungs.json)` starts `03907d5fcb`, and /ladders/ `#rung-hits` links `data-src="/search/rungs.json?v=03907d5fcb"`.
- No `@LINDEX@`, `@RINDEX@` or `@SPRITE@` mark is left anywhere in the build.
- `writeSearchIndex` throws if a page no longer carries its mark. So if `RUNG_HITS_HTML` changes and the `.replace` in build.mjs silently stops matching, the build fails instead of shipping an unversioned link.

**Tools, on that build:**
- `tools/internal-links.mjs` (`FR_SITE_OUT` supported): 428,148 links on 9,164 pages, none broken. The tool reads only `href`, `src`, `action` and `poster`, not `data-*`. That doesn't matter here: a `?v=` query doesn't change which file Vercel serves, and the tests check that both files exist and that their hashes match.
- `tools/outbound.mjs`: no third-party requests.
- `tools/page-weight.mjs`: all 9,164 pages within their limits.
- `tools/csp.mjs`: 9,164 pages checked offline and 80 opened in Chromium, 0 problems.
- `node --test tests/ladder-search.test.mjs tests/rung-search.test.mjs`: 7/7 pass.
- The full `npm test` was not run here, because the author is running it.

**vercel.json.**
- The new rule has the same shape as the existing `/css/(.*)` and `/icons/sprite.svg` rules: `source` plus `has: [{ "type": "query", "key": "v" }]`. That is valid Vercel syntax, and it matches whenever `v` is present.
- **Unversioned requests:** `/search/ladders.json` without `?v=` matches no caching rule and keeps Vercel's default `max-age=0, must-revalidate`. The rung script's fallback to `/search/rungs.json` (used only if `data-src` is missing) is therefore never cached long.
- **Stale indexes:** HTML is revalidated on every visit, and a changed index gets a new hash, so the new page fetches the new address at once.
  - An old `?v=` address may keep the old file for up to a day (or a week via stale-while-revalidate). Only an old page would ask for it, and that old file matches that old page.
  - If an outdated page asks for an old hash after a deploy, Vercel serves the current file under the old key. That copy is newer, not wrong, and every link in it was built.
- **Security headers:** the new rule only sets `Cache-Control`. Vercel applies every matching header rule, so the site-wide CSP, `nosniff`, Referrer-Policy and Permissions-Policy still reach `/search/*`. No CORS header was added, so the files stay same-origin as before.

**Browser** (Playwright Chromium against a local static server; anything off-site aborted), at 375 px and 1,100 px:
- **Idle home visit (scrolling):** nothing fetched from `/search/`.
- **Typing "snowb" on home:** one fetch of `/search/ladders.json?v=223cfd39ce`. Three rows show: Snowboarding (skill), Snowboarding (field) and Terrain Park Riding.
- **`/ladders/?q=knots`:** one fetch each of `ladders.json?v=…` and `rungs.json?v=…`. The page shows "5 rung titles match" and "5 ladders match".
- **`/ladders/` browsed without searching:** nothing fetched from `/search/`.
- **Everywhere:** no console errors, no page errors, no horizontal overflow, and no third-party requests.

**Privacy and safety:**
- The fetch address is set by the build in a `data-` attribute and stays on the same origin.
- Nothing typed is stored or sent.
- No tracking was added, and no data about children is involved.
- The rung script still writes text only. The tests still assert there is no `innerHTML`, storage or beacon.

**Tests.** They check two things:
- Each page's `?v=` equals the sha256 prefix of the written file.
- Home and /ladders/ link the same address.

Both would catch a hash computed before the write, a stale mark, or the two pages drifting apart. The rung-script test also pins the fetch to `src`, which comes from `data-src` with a fixed own-site fallback.

## Fixes made by this review

1. **`docs/SITE-PLAN.md`:** the /ladders/ row said `/search/rungs.json` is fetched "only once someone types", but arriving with `?q=` (3+ letters) also fetches it, as the browser check showed. The row now says "(or arrives with `?q=`)". The new home-row wording about `?v=` and the one-day cache is accurate.

## Follow-ups (not blocking)

- **Shared cache not tested here.** That home and /ladders/ share one download follows from both linking an identical URL with a cacheable header. It can only be watched on a Vercel preview, by checking for `(disk cache)` on the second page.
- **Comments shipped in SEARCH_JS.** The comments inside SEARCH_JS ("/search/ladders.json, fetched once, …") are sent to browsers as part of the page. This is harmless and was already the case before this change.
