# Review: schema.org structured data (JSON-LD), PR #1025

Written by the Independent Review (did not write the change), on branch `site/structured-data`, 23 Dec 2026.

**Verdict: PASS WITH FIXES** (one fix: the ladder pages' JSON-LD named the ladder's family as `about`, which the visible ladder page does not show. It is removed, with a unit test.)

## Checks

- `node site/build.mjs`: 679 ladders, 5,531 rung pages, before and after the fix. GitHub answered 401 to the request and adopt counts, so those were skipped.
- `node tools/structured-data.mjs`: 8,783 pages read, 7,715 carry JSON-LD, all parse and point at built pages (before and after the fix).
- `node tools/internal-links.mjs`: 409,491 links on 8,784 pages, none broken.
- `node tools/outbound.mjs`: 9,484 files, no third-party requests.
- `node tools/csp.mjs`: 8,784 pages offline, 0 problems; 80 pages in Chromium, 0 violations (before and after the fix).
- `node tools/page-weight.mjs`: all 8,784 pages within their limits.
- `npm test`: 421 of 421 pass. `node --test tests/structured-data.test.mjs` passes after the fix (6 of 6).
- `npm run check`: all checks passed.

## Points checked

1. **Honesty.** Every ladder.yaml has `status: draft`, and every ladder and rung block says `creativeWorkStatus: "Draft"`. An unknown status falls back to Draft. Neither the code nor the output mentions expert review, accreditation, credentials, ages or people. I compared the blocks with ladder.yaml, the CHANGELOG and the visible page for Skiing (skill ladder and its First Day rung), GIS and Mapping (field ladder, dated changelog), Amateur Radio (`kind: reference`, five rungs, no can-dos, so the rung blocks have no `teaches`), and the long, quoted summaries such as Charitable Giving and Animal Shelter Volunteering. Name, summary (trimmed), kind label, version and "Last updated" match the page. `dateModified` uses the same changelog date the page shows. The rung `description` is the visible lede, and `teaches` is the visible can-do text. `&` in can-dos (for example ATT&CK, GD&T) stays a plain `&` in the JSON, as it should. No ladder summary has internal newlines or `<`. The page shows the licence (CC BY 4.0) and Draft. **Fixed:** `about: {Thing, name: family}` (for example "Technology" on GIS and Mapping and Amateur Radio) is not on the ladder page. Also, `about` would name the family as the ladder's subject. It is removed from `ladderLd` and the build, a test asserts it is absent, and the ops/LOG line no longer lists "family".
2. **schema.org usage.** The types and properties are valid. LearningResource (a CreativeWork) uses `learningResourceType`, `teaches`, `version`, `dateModified`, `inLanguage`, `isAccessibleForFree`, `license`, `creativeWorkStatus`, `publisher`, `encoding` (MediaObject with `contentUrl` and `encodingFormat`), `hasPart` and `isPartOf`. BreadcrumbList uses ListItem with `position`, `name` and `item`, and the last item has no address, which Google allows. Organization and WebSite are in an `@graph` linked by `@id`. The visible breadcrumb is "Ladders / ‹ladder›" and the HOME link is not rendered. The JSON-LD trail is the same plus the page itself: the ladder name on ladder pages, the rung title (the H1) on rung pages, and "Mentor guide", "Review" or the article title on the sub-pages. All site addresses are absolute https://firstrungs.org with a trailing slash. The feed JSON has no slash, as it should, and the check found every one built.
3. **Security.** `ldScript` writes `<` as `\u003c` and also escapes U+2028 and U+2029, so ladder text cannot close the script. The unit test round-trips `</script><script>alert(1)</script>`. `site/csp.mjs` treats `application/ld+json` as non-executable (NON_EXEC), so no hash is added and nothing runs. The CSP check passes in Chromium. `https://schema.org` and the Creative Commons URL are vocabulary names, not loads, and outbound.mjs passes. Nothing is collected and there is no data about children.
4. **Phone.** I opened /ladders/skiing/first-day/ with Playwright at 375 px and 1100 px. scrollWidth equals the viewport, no JSON-LD text is visible, and the page looks unchanged. The only console error was Plausible, which I blocked on purpose.
5. **The check catches faults.** I copied site/dist to a scratch folder and planted six faults: a ladder and a rung claiming "Expert reviewed", a `hasPart` pointing at a rung that does not exist, a rung page without its BreadcrumbList, a rung page with all JSON-LD removed, a mentor guide without a breadcrumb, and JSON that does not parse. `FR_SITE_OUT=<copy> node tools/structured-data.mjs` reported all eight resulting problems and exited 1. Under /ladders/, the only page it skips is the ladders index file, which is not a ladder folder. Every ladder, rung and sub-page is checked.

## Fixes made

- Removed `about` (the ladder family) from the ladder LearningResource. Changed site/structured-data.mjs and site/build.mjs, added an assertion in tests/structured-data.test.mjs, and edited the ops/LOG.md line.

## Follow-ups (not blocking)

1. The status check reads only the top-level LearningResource. It does not read the status in `hasPart`, and nothing checks status on pages that carry only a breadcrumb. Today no such field exists, but if a later change adds one, the check should cover it.
2. `fileFor` ignores addresses that are not exactly `https://firstrungs.org/…`. An `http://` or `www.` slip would pass unchecked. It is cheap to flag any `firstrungs.org` host that differs from SITE_URL.
3. When a ladder first reaches Under review or Expert reviewed, look again at the rich-result output in Google's Rich Results Test. Today every ladder is Draft, so only that path is exercised.
