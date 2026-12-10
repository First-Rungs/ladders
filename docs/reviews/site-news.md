# Review: /news/ pages and Atom feed (site change)

Reviewed by the Independent Review (a separate agent that did not write the change). Branch `site/news`, 10 Dec 2026.

**Verdict: PASS WITH FIXES** (one wording fix in a seed post, made in the working tree)

## Checks
1. **Build and links.** `node site/build.mjs` exits 0 (639 ladders). /news/, the three post pages and /news/feed.xml are built. Every internal `href="/..."` in site/dist/news/** resolves to a built file or a folder with index.html (0 broken). The sitemap lists /news/ and all three posts. The footer "News" link appears on every page. `node --test tests/news.test.mjs tests/design-system.test.mjs`: 17/17 pass.
2. **Plan.** docs/SITE-PLAN.md lists `/news` as "Short updates (Markdown in docs/news/)". This change builds exactly that. docs/news/README.md sets the posting rules: facts only, no stale counts, nothing about any child, nothing in Jordan's name, launch news goes through ops/FOR-JORDAN.md.
3. **Facts in the posts, checked against site/dist.**
   - 7 Dec "coming ladders": /ladders/ shows catalogued-but-not-yet-written field and skill ladders as "Coming, not written yet" in their category. A "Coming" kind filter exists. Each item has a Request button that posts to /api/request/ (known IDs only, one count per page per visitor per day, no name, email or IP stored). The post gives no count, which is correct: the 7 Dec log said 123 and the site now shows 84.
   - 8 Dec "license and downloads": /license/ says CC BY 4.0 for ladders and written content and Apache 2.0 for code, that you "do not need to ask", and how to credit with a ready citation. Ladder pages have "Download JSON". /developers/ covers the feed and schemas.
   - 9 Dec "audience pages": /parents/, /mentors/ and /programs/ match the one-line descriptions, and /how-it-works/ links to all three. **The homepage does not link to them**: its audience cards were removed with the slim hero (#898, 7 Dec) before #911. Fixed (see below).
   - No launch announcement, nothing in Jordan's name, nothing about any child.
4. **Look.** The CSS uses tokens only (`--space-*`, `--border-hairline`, `--border`). Each page has one h1 followed by `.lede`, and `.hint` dates use `<time datetime>`. Post pages have a "News" breadcrumb, and /news/ (top level) has none, as on other pages. Playwright at 375 px and 1100 px on all four pages: scrollWidth equals viewport width, ink rgb(20,24,31), white background, Atkinson Hyperlegible Next, body text 18 px / 20 px. I looked at the screenshots: the posts are readable, the list is separated by hairlines, and nothing is clipped.
5. **Tracking and child data.** The only third-party request is the existing site-wide Plausible script. Nothing new loads, and there are no forms or scripts. The `<link rel="alternate">` feed link is same-origin.
6. **Feed.** It parses as XML (minidom) and is valid-looking Atom: feed id, self link, updated, author, entries with id, link, published, updated, summary, and `content type="html"`. Titles, summaries and HTML content are escaped. Every link is absolute (https://firstrungs.org/...).
7. **Code.** Titles and summaries go through the site's `esc` in HTML and XML. Post bodies come from the repository only (reviewed Markdown), the same trust level as ladder text. `loadNews` rejects bad file names, a missing title or summary, a date that does not match the file name, an empty body and duplicate slugs, each with a clear message that fails the build. README.md is skipped. Tests cover each of these cases.

## Fix made
- docs/news/2026-12-09-pages-for-parents-mentors-programs.md: "The homepage and How it works now link to them" became "How it works now links to each of them". The homepage has no link to the three pages. Site rebuilt.

## Notes (no change needed)
- The ops/LOG.md line for 9 Dec (#911) says the "homepage and /how-it-works/ audience cards now link to them". Only /how-it-works/ does. If homepage links are wanted, that would be a separate change (the homepage layout was ruled on 7 Dec).
- News pages use the default Open Graph image. That is fine for now.
