# Independent Review: sitemap lastmod, stylesheet size limit, Permissions-Policy (PR #1089, `site/sitemap-lastmod`)

Reviewed 2026-12-31 by an Independent Review subagent that did not write the change.

## Verdict: PASS WITH FIXES

The change does three things:
- `/sitemap.xml` now carries `<lastmod>`, but only where a dated source says when the content changed.
- The shared stylesheet gets a gzipped size limit of its own (25 KB).
- `browsing-topics=()` is dropped from Permissions-Policy.

The URL set is the same as before, in the same order. No page's HTML changed. The dates checked match their changelogs and news posts. One small fix makes "never in the future" a rule of the build rather than of a test that CI does not run (see Fixes).

## What was checked

**Builds compared.** `origin/main` and this branch were built side by side, each with `FR_SITE_OUT` set to its own folder. Each build has 709 ladders and 5,865 rung pages, about 40 s.
- **Same URLs:** the `<loc>` lists are identical. Both have 9,213 URLs in the same order, so the switch from sorting strings to sorting `{ rel, loc }` by `loc` changed nothing.
- **No page changes:** `diff -rq` of the two builds, sitemap aside, shows one difference: `feed/v1/index.json`, and only in its `generated_at` timestamp. No HTML, CSS or script changed, so there is no visual, phone or accessibility effect.
- **Well-formed XML:** `xmllint --noout` passes on the new sitemap.
- **Dates:** 6,334 URLs carry a lastmod, from 2026-12-04 to 2026-12-31. None is after today. All are `YYYY-MM-DD`.

**Lastmod accuracy.** Ladder dates were compared with each ladder's `ladder.yaml` version and the newest `CHANGELOG.md` heading:
- **Named ladders:** skiing (0.1.1, 4 Dec), snowboarding, electrical-trade (1.0.2, 25 Dec), reading (1.2.0, 6 Dec), leadership, family-history, welding and swimming were all correct.
- **Ten picked at random:** safe-driving, co-op-teaching, disability-awareness, ballet, teaching, architectural-models, climbing, cryptography-and-codes, running-a-meeting and app-making were all correct.
- **Sub-pages:** rung, mentor-guide and review pages take the ladder's date. That includes skiing's named rung pages such as `first-day/`. Opportunities pages correctly have none.

Of the 709 ladders, 173 have no lastmod, for three reasons:
- **170:** the newest heading is a bare `## 1.0.0`.
- **2:** the newest heading is `## x — draft`.
- **1, tutoring:** the version is 1.0.1 but the newest entry is `## 1.0.0 — 5 Dec 2026`. This is the "version bumped without an entry" case, so it gets none, as designed.

**News.** `/news/` has 2026-12-09, its newest post, and each post has its own date (12-07, 12-08, 12-09).

**Code and edge cases.**
- **Version match:** `(^|[^\d.])1\.0\.1([^\d.]|$)` is tested against the heading after `##`. Dots are escaped, and 1.0.1 does not match 1.0.10 (tested). `v1.0.1` and `[1.0.1]` match. A heading like `## 1.0.1. (date)`, with a full stop straight after the version, would not match and so would get no date. That fails safe.
- **Date formats:** only the `D Mon YYYY` and `D Month YYYY` forms already used everywhere are read, through the existing `isoDate`. An ISO date in a heading, or a word that is not a month, gives no lastmod. `isoDate` would accept "31 Feb". No changelog has one, and the result would still be a well-formed date.
- **Ladder IDs:** `lastmodFinder` matches ladder pages on the ID in the path, so a URL under `/ladders/` with an unknown ID gets nothing.
- **Escaping:** `<loc>` is still escaped with the build's `esc`.

**Stylesheet limit.**
- `MAX_CSS_KB = 25`. The shared stylesheet is 18.5 KB gzipped in this build (the comment says 18.3 KB, measured a little earlier).
- The new test writes an incompressible stylesheet and expects exactly one problem, naming `css/site.css`.

**Permissions-Policy.**
- **What `browsing-topics=()` did:** it stopped the Topics API being called on our pages. The API can only be called by script on the page or by an embedded frame.
- **Why removing it is harmless:** `site/csp.mjs` allows only our own scripts, inline scripts by hash and Plausible (which does not use Topics), and it sets `frame-src 'none'`. Nothing on the site could call the API. Google has also announced that it is retiring the Topics API.
- **What stays:** the camera, microphone, geolocation, payment and USB denials, the CSP, `frame-ancestors 'none'`, `nosniff` and the referrer policy are unchanged.
- No test or tool pinned the old value.

**Privacy and safety:** no tracking, no new requests, no data about children. The sitemap only lists public pages.

**Tools and tests**, all on this branch's build (after the fix):

| Check | Result |
|---|---|
| `node --test tests/sitemap.test.mjs tests/page-weight.test.mjs` | 10/10 pass |
| `npm run check` | all checks passed |
| `node tools/internal-links.mjs` | 430,526 links on 9,219 pages, none broken |
| `node tools/outbound.mjs` | no third-party requests |
| `node tools/page-weight.mjs` | 9,219 pages within limits |

The full `npm test` was not run again. The change touches only the sitemap, a new tool limit and a header that no test reads, and the author reports 448/448.

## Fixes made by this review

1. **Lastmod is never in the future, at build time.** The test's check against today read only `site/dist/sitemap.xml`, and CI builds the site after the tests, so that check never ran there. A typo in a changelog heading, such as "4 Dec 2027", would have shipped a lastmod in the future.
   - `lastmodFinder` now takes `today`, defaulting to the build's UTC date, and drops any ladder or post date after it. `/news/` takes its newest post that is not in the future.
   - A new test covers a future ladder date, a future post, and a date equal to today.
   - The dist check also honours `FR_SITE_OUT`.
   - Rebuilt: the sitemap is byte-identical, since no current date is in the future.
2. **`docs/SITE-PLAN.md`:** the sitemap line now says a date after the build date is dropped.

## Follow-ups (not blocking)

- **Lastmod follows the version, not every edit.** Some ladders were changed without a version bump: Safety Gate tiers (#516), First job markers (#599), Who masters this field (#504) and icon changes (#938, #943). Their lastmod is therefore older than the last change to the page. Examples are climbing (4 Dec, rungs edited 6 Dec) and disability-awareness (5 Dec, icon changed 13 Dec).
  - Icon changes are not content.
  - The Safety Gate and First job edits did change page text, but they date from 6 Dec, early in the site's life.
  - Using git dates would not help, because Vercel builds from a shallow clone. The better rule is the one already in CONTRIBUTING: a pull request that changes what a ladder's pages say bumps the version and adds a dated changelog entry. Bulk passes should follow it too.
- **173 ladders have no lastmod** because their newest heading is undated. Dating those headings, as later batches do, would give them one. No date is better than a guessed one, so this can wait.
- **The test title** says "in the future of its own changelog", but the test compares with today. It is now covered in code by the fix, so the wording could be tidied.
