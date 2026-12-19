# Independent review: one shared stylesheet and the page weight check

PR #989, branch `site/shared-css`. Reviewed 19 Dec 2026 by a separate review agent that did not write the change.

**Verdict: PASS WITH FIXES**

## What I checked

- **Commands.** `npm test` (409 of 409, before my fixes; the changed test file was rerun after them, 4 of 4), `npm run check`, `node site/build.mjs`, `internal-links` (8,608 pages, none broken), `outbound`, `page-weight`, `page-width` (35 pages) and `a11y` (42 pages in 3 views, plus 8 at 320 px) all pass.
- **The cascade is unchanged.** I put the stylesheet back inline in every new page and compared the result with the build from before the change, byte for byte. Of the 10,665 files in both builds, 10,664 match; the other, `feed/v1/index.json`, differs only in its build time. The only new file is `css/site.css`. A page's own extra CSS still follows the shared CSS. `/app/` is byte-identical, so its offline copy and its content security policy are not affected.
- **Rendered pages.** Nineteen pages, old build against new, at 375 and 1100 px in light, at 375 px in dark, and in print at 1100 px: the computed styles I sampled (color, font, display, margin, padding, border) and the position of every element are identical. The set includes `/card/`, `/app/`, `/design-system/`, a career page, a mentor guide, rung pages and the 404 page at a nested address. I also looked at screenshots of eight pages at both widths; they are styled and in the First Rungs look.
- **First paint.** With the stylesheet delayed by 1.5 seconds, nothing is painted until it arrives, and the theme is already set. There is no unstyled flash.
- **Caching.** The header rules are valid Vercel syntax. HTML on the live site is `max-age=0, must-revalidate`, so a normal visit after a deploy gets new HTML and therefore a new stylesheet address. An old page that asks for its old address after a deploy gets the new stylesheet, because the file name is the same; that is a brief mismatch. In the short switch between deployments a browser could also keep the wrong stylesheet under the right address. One day, not `immutable`, is the right choice because it limits that: the copy is refreshed after a day, and shown at most once more while that happens (within a further seven days).
- **The check fails when it should.** In a copy I tried an old page with inline CSS, a changed stylesheet, an oversized page and a missing stylesheet. Each failed with exit 1. Three other cases passed wrongly; see below.
- **Limits.** The largest ordinary page is 30 KB against 40. The long pages have 18 to 87 percent headroom: `/ladders/` 271.5 of 320, home 167.3 of 200, careers 80.3 of 110, safety 76.6 of 110, contributors needed 43.1 of 65, institutions 32.1 of 60. This is sensible for growth.
- **Rules.** No change in `api/`, no new tracking, no third-party request, nothing about children.
- **Claims.** Sizes, icon counts, the 307 redirects and the missing CORS header on `/ladders.json` were confirmed. I could not confirm the author's "22 pages compared", but my own comparison supports the conclusion. The log's "about two thirds smaller" is true of a rung page or a typical page (median about 27 to 9 KB), not of the long pages: the home page is about 10 percent smaller and `/ladders/` about 6 percent.

## Fixed on the branch

1. `tools/page-weight.mjs` accepted a `rel="prefetch"` link, a commented-out link, and a second stylesheet beside the shared one. It now counts every working stylesheet link, with any quoting. New assertions in `tests/page-weight.test.mjs`. The real site still passes.
2. The comment in `site/build.mjs` gave the stylesheet as 16 KB compressed. The tool reports 18.3 KB gzipped (it is about 16 KB with Brotli); the comment now says 18 KB gzipped.

## Follow-ups (not blocking)

- After deploy, confirm `Cache-Control` on `/css/site.css?v=…` and on a font. The preview needs a Vercel login, so I could not confirm the headers as served.
- Font file names have no version, and browsers now keep them for a week. A changed font file should get a new name.
- The shared stylesheet has no size limit of its own. A limit of about 25 KB gzipped would complete the check.
- A content hash in the file name, instead of the query, would remove the remaining mismatch between deployments, if old files were also kept.
