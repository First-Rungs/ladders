# Review: internal link check (pull request #937)

Written by the Independent Review (did not write the change), on branch `site/internal-links`, 12 Dec 2026.

**Verdict: PASS WITH FIXES** (one memory fix, one duplicate id fixed, two missed-link gaps closed; all made in the tree)

## Checks
1. **Scope.** `git diff origin/main...site/internal-links`: `tools/internal-links.mjs`, `tests/internal-links.test.mjs`, the package.json test entry and `links:internal` script, one CI step after "Build the site" in `.github/workflows/checks.yml`, one line in ops/THREADS.md, and `id="who-masters"` on the ladder page's "Who masters this field" section. Nothing in `api/` changes.
2. **Resolution against vercel.json.** Paths with a slash serve `dir/index.html`; paths without one serve a file, or `dir/index.html` (trailingSlash adds the slash), or `name.html` (cleanUrls). `/api/<name>` counts only for `api/<name>.js` not starting with `_`, so private helpers are reported. The redirect regexes were printed for every source in vercel.json and tried on edge cases: `/ladders/rube-goldberg-machines/:path*` matches the bare path and any depth but not `/ladders/rube-goldberg-machinesX`; dots in `/video/contributor.mp4` are escaped. Correct for the three forms in use (plain, `/:name*`, `(.*)`). Forms not in use (`:name?`, `:name+`, custom groups) would be mis-read; none exist today.
3. **Fragments.** Skipping `#`, `#top` (browsers scroll to the top), and fragments starting with `/` or containing `=` is reasonable: those are the web app's `#/route` and the Climb Card's `#c=…`, not element ids. Ids and `name` attributes count as targets.
4. **Inline scripts and comments.** Inline `<script>` bodies (including JSON-LD) and HTML comments are stripped before links are read; scripts with `src` are kept and their `src` is checked. Escaped code samples are not read as links, because the site's `esc()` turns `"` into `&quot;`.
5. **Run.** `node tools/internal-links.mjs`: 376,710 links on 8,275 pages, none broken, about 13 to 15 s, exit 0. On a copy of the build with `ladders/skiing/` and `contribute/connectors/` removed and one career page's `who-masters` id renamed, it exits 1 and lists every one (29 and 25 broken in two runs, grouped by link with a sample page).
6. **Memory.** As submitted it fails with a heap limit of 512 MB and passes at 1024 MB (about 900 MB of heap in use at the end). After the fix below it passes at 128 MB in the same time. Node 20's default heap on a GitHub ubuntu runner is well above 1 GB, so the original would likely pass, but with little room as the site grows.
7. **Tests.** `node --test tests/internal-links.test.mjs`: 7 of 7 pass (5 original, 2 added). `tests/design-system.test.mjs`, `tests/who-masters.test.mjs` and `tests/careers.test.mjs` also pass (39 tests in the four files).
8. **Site change.** `id="who-masters"` appears once on each field ladder page that has the section (272 pages) and on no other built page except the design-system page (see finding 2). No element used the id before. No CSS selects it (`styles.css` targets `.whomasters`; the only `:target` rules are `.cando` and `.mg-item`), so look and layout are unchanged. No tracking, no third-party request, no data about learners.
9. **Security.** The tool reads only files under the build folder, vercel.json and the `api/` file names; no network, no writes, no shell. Link paths come from the WHATWG URL parser, which removes `..` segments; a decoded `%2F` could still form `../`, so the containment check matters (see finding 5).

## Findings, ranked
1. **Heap use: cached id sets kept every page's full text alive (fixed).** `anchorsIn` stored regex match strings, which V8 keeps as slices of the whole page, so caching ids for thousands of pages held most of the 1.4 GB build in memory. Ids are now copied out of the page. Heap needed fell from over 512 MB to under 128 MB.
2. **Duplicate id on the design-system page (fixed).** `site/design-system.mjs` renders two demo "Who masters" blocks and renamed only `who-h`; both demos then carried `id="who-masters"`. The demo now renames it to `ds-who-masters1` and `ds-who-masters2`, as it already did for the heading.
3. **Redirects passed without checking where they land (fixed).** A link to a redirect source counted as fine even if the destination had gone, and a `#fragment` on it was never checked. Redirects now fill `:path*`, `:name` and `$n` into the destination and resolve it (up to five hops); outside destinations are left to linkcheck. New test covers it.
4. **Form actions and video posters were not read (fixed).** `action=` (search forms on /ladders/, /careers/, /reviewers/, /institutions/) and `poster=` (three video pages) are now checked.
5. **Containment check used a string prefix (fixed).** `startsWith(dist)` would accept a sibling folder such as `dist-old`; it now uses `path.relative`. No real link did this.
6. **Remaining false negatives (minor, not changed).** `name=` on `<meta>` and `<input>` counts as a fragment target; `fetch('/api/…')` calls in scripts, `srcset` and CSS `url()` are not read; matching is case-sensitive, as links on the site are lower case. None hides a broken link today.

## Fixes made
- `tools/internal-links.mjs`: ids copied out of the page text; redirect destinations resolved (`destinationOf`, exported); `action` and `poster` read; containment check by `path.relative`; header comment updated.
- `tests/internal-links.test.mjs`: tests for `destinationOf`, for form actions and posters, and for a redirect to a missing page and to a missing id.
- `site/design-system.mjs`: demo blocks rename `who-masters` so the page has no duplicate ids.

## Ready to merge
Yes, once the `checks` run passes. Rebased on origin/main before pushing; the rebuilt site passes the check with no broken links.
