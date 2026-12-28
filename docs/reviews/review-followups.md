# Review: site review follow-ups (rung-search live region, structured-data checks), PR #1040

Written by the Independent Review (did not write the change), on branch `site/review-followups`, 25 Dec 2026.

**Verdict: PASS WITH FIXES** (one fix: the ops/LOG line gave the structured-data page count as 8,885; the branch build reads 8,901 pages. Corrected. No code changes.)

## Checks

- `node site/build.mjs`: 687 ladders, 5,621 rung pages. GitHub answered 401 to the request and adopt counts, so those were skipped.
- `node tools/structured-data.mjs`: 8,901 pages read, 7,831 carry JSON-LD, all parse and point at built pages (exit 0).
- `node tools/internal-links.mjs`: 415,048 links on 8,902 pages, none broken.
- `node tools/outbound.mjs`: 9,602 files, no third-party requests (Plausible only, never on /card/, /app/, /design-system/, /videos/join/).
- `node tools/page-weight.mjs`: 8,902 pages within their limits.
- `node tools/csp.mjs` (Playwright Chromium): 8,902 pages offline, 0 problems; 80 pages opened, 0 violations.
- `node --test tests/structured-data.test.mjs tests/rung-search.test.mjs`: 10 of 10 pass. The full `npm test` was not run again (it had already passed for the author, 425/425).
- Playwright on the built /ladders/ (local static server), 375 px and 1100 px. Before typing, `#rung-live` is 1×1 px (visually hidden), `role="status"`, and not inside a `[hidden]` ancestor. After typing "knot", the hits section shows and `#rung-live` reads "6 rung titles match, showing 5", the same as the visible `#rung-status`, which no longer has a role. Clearing the box empties both. No console errors, no `securitypolicyviolation` events, and no horizontal overflow (scrollWidth equals clientWidth). The only request off the page's own origin is the documented Plausible script. Screenshots look the same as before: the hidden paragraph is absolutely positioned and clipped, so it takes no space.

## Points checked

1. **Rung search.** The change is small and correct. The live region sits outside the section that starts `hidden`, and `#rung-status` keeps its visible role without double announcement. The mirror is written only when the text changes, which matches how live regions behave. The existing `.vh` utility in `site/styles.css` is reused. Inline scripts are re-hashed by `site/csp.mjs` at build, and CSP passes.
2. **Structured data, status.** `statuses()` walks every key, so `creativeWorkStatus` is found at the top level, in `@graph`, in `hasPart`, and so on. The status check now runs on every `ladders/<id>` and `ladders/<id>/<page>` page, sub-pages (review, mentor-guide, opportunities) included, not only on the top-level LearningResource. An unknown status still falls back to Draft. The built site has no ladder pages deeper than two levels, and no page outside /ladders/ carries a status, so nothing is left unchecked.
3. **Structured data, addresses.** `offSiteSlip()` flags any address on firstrungs.org or a subdomain whose origin is not `https://firstrungs.org` (http, www, a port). Relative addresses resolve to the site origin and pass. Look-alike hosts such as `evilfirstrungs.org` do not match. An address that does not parse is ignored. The tests cover all of these cases.
4. **Docs.** The SITE-PLAN bullet describes exactly what the check now fails on. The LOG line is accurate apart from the page count, which is fixed. "No visible change" holds.
5. **Boundaries.** Nothing in `api/` changed. No tracking was added, no new outside requests, and no data about children. First Rungs wording only; nothing from Patrol Family.

## Fixes made

- `ops/LOG.md`: "structured data (8,885 pages)" corrected to "(8,901 pages)", the count from this branch's build.
