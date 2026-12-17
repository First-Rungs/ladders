# Independent Review: site plan close-out (PR #972)

Reviewed Thu 17 Dec 2026 by an Independent Review subagent that did not write the change. Branch `site/plan-close-out` against `origin/main`. The change adds temporary redirects `/sponsors` and `/sponsors/` → `/adopt/#back` and `/ladders.json` → `/feed/v1/index.json`; makes `tools/internal-links.mjs` check every internal redirect destination in `vercel.json` (with its #fragment) and strip a destination's fragment when a link follows a redirect; and rewrites `docs/SITE-PLAN.md` to record what is built, with a status column. No web use; the live site was not fetched.

## Verdict: PASS WITH FIXES

Small fixes made on the branch (below). Nothing blocks merging once `checks` passes. One thing to confirm on the live site after deploy (follow-up 1).

## What I checked

**Link checker and tests.** `node --test tests/internal-links.test.mjs`: 9/9 pass. `node tools/internal-links.mjs` on the built site: 388,625 links on 8,549 pages, none broken (before and after the fixes). `node tools/outbound.mjs`: no third-party requests apart from Plausible on public pages. Probed `checkSite` with the real site and edited redirects: a destination `/adopt/#nope` is reported ("no such id on that page"); a mid-path parameter (`/x/:slug/y` → `/ladders/:slug/`) and a source with no destination are skipped, as the comment says; external destinations are skipped (left to `tools/linkcheck.mjs`); trailing `:path*` destinations (`/ladders/chain-reaction-machines/:path*`) resolve to the base page. One false positive found: a destination with a `?query` (`/adopt/?a=1#back`) was reported as "no such page or file". Fixed (below). No current redirect has a query, so this did not affect the PR as submitted.

**Vercel semantics (from knowledge of Vercel's routing, not tested live).**
- A `#fragment` in a redirect destination is valid: Vercel keeps the hash when it builds the `Location` header, and browsers land on the `Location` fragment (RFC 9110: it replaces any fragment on the original URL). `/adopt/` has `id="back"`.
- `/sponsors`: `trailingSlash: true` first sends `/sponsors` → `/sponsors/` (308), then the `/sponsors/` rule sends it to `/adopt/#back` (307). Two hops, both forms covered, same pattern as `/nominate`.
- `/ladders.json`: `trailingSlash` does not add a slash to a path with a file extension, and `cleanUrls` only touches `.html`. No `site/dist/ladders.json` exists, and redirects run before the filesystem anyway. Works.
- CORS: the `/feed/(.*)` header rule matches `/feed/v1/index.json`, so the final response keeps `Access-Control-Allow-Origin: *`. But the 307 from `/ladders.json` did not match any header rule. Browsers run the CORS check on each redirect response in a cross-origin `fetch()`, so a web app calling `fetch('https://firstrungs.org/ladders.json')` could fail. Fixed by adding a header rule (below). Whether Vercel adds custom headers to a redirect response depends on the order of its routing rules, so this needs confirming on the live site (follow-up 1). Server-side clients and the documented `/feed/v1/` URLs are unaffected either way.

**SITE-PLAN.md claims against the code and the built site.** Every page listed as Live exists in `site/dist` (`/`, `/ladders`, ladder, rung and `mentor-guide` pages, `/how-it-works`, `/contribute` and its forms, `/mentors`, `/parents`, `/programs`, `/governance`, `/maintainers`, `/reviewers`, `/developers`, `/about`, `/news` with `news/feed.xml` (Atom), `/license`, `/privacy`, `/terms`, `/conduct`). `/trademark` is correctly Held (not built; PR #928, parked in ops/FOR-JORDAN.md). `/privacy` and `/terms` show "Draft, pending legal review" banners. `/ladders` has search and one radio filter (all, field, skill, coming) and family headings; all 664 ladders are `status: draft`. Rung pages have "Suggest a change", ways to learn (build marks `sponsor` entries with a tag), safety and mentor checks. `/how-it-works` covers head/hands/heart, evidence and the three statuses. The forms description matches `api/_guard.js` (salted hash of the address or IPv6 /64, in memory only, never stored or logged; site-wide hourly and daily cap counted from GitHub issues labelled `from-website`), `api/submit.js` (length limit, ladder allowlist, private details to `First-Rungs/intake`) and `api/review.js`. CI runs `tools/a11y.mjs`, `tools/page-width.mjs`, `tools/internal-links.mjs` and `tools/outbound.mjs`. Overclaims fixed below.

**Policy.**
- Founding supporter (ops/PACKET.md, "Missions are not part of the standard"): `/adopt/` already shows the adopters and backers row, which is one of the four ruled places ("also on /adopt/"). The redirect points at that existing page and adds no new text, so it creates no fifth place. `docs/SITE-PLAN.md` does not name the supporter. The supporter-place test in `tests/check.test.mjs` passes.
- Money: the "Back First Rungs" text was reviewed and merged with /adopt/; it offers in-kind help now and sponsorship only "once First Rungs has its own legal home", matching the 4 Dec ruling in PACKET.md. The redirect asks for no money, opens no account and makes no new offer, so it does not need a new ruling. The Coordinator may want to mention it to Jordan as an FYI in the digest, since `/sponsors` is a URL people will associate with money.
- No tracking, no third-party requests (only the allowed Plausible script), no kid data: nothing new.

**Phone.** `/adopt/#back` served from `site/dist`, Playwright Chromium at 375 px and 1100 px: `scrollWidth` equals the viewport at both (no sideways scroll); the page scrolls to "Back First Rungs" at the top of the viewport. Screenshot at 375 px viewed: heading, text and the backer card read cleanly.

**Tests.** `npm test` as a whole was killed for lack of memory in this sandbox (several tests run the site build in parallel; one failed only because its build was killed). The tests that read `vercel.json` or the supporter rule and need no build (`check`, `videos`, `video-signup`, `first-rungs-client`, `internal-links`, `outbound`) were run serially: 77/77 pass. The build-heavy tests that read `vercel.json` look up header rules by source, so the added `/ladders.json` rule does not affect them. CI runs the full suite.

## Fixes made on the branch

1. `tools/internal-links.mjs`: a `?query` in a redirect destination no longer counts as part of the path (both when checking the redirect itself and when a link follows it). Test added in `tests/internal-links.test.mjs` (also a source with no destination).
2. `vercel.json`: a header rule for `/ladders.json` with `Access-Control-Allow-Origin: *`, so the redirect response passes a browser's CORS check, as `/feed/` does.
3. `docs/SITE-PLAN.md`, overclaims corrected:
   - `/ladders/{id}` said "related ladders"; the page shows a field ladder's skill ladders, or the field rung a skill ladder counts toward (`related_ladders` in ladder.yaml is not rendered as its own section).
   - "Other live sections … are described in their own docs under `docs/`": only some are (careers, questionnaire, Mentor Checks, the app). Reworded.
   - Forms: "each form posts to … `review.js`, `submit.js` and the others" implied every function opens an issue. Only `submit.js` and `review.js` are the contribution forms; the private-only video sign-up files nothing public.
   - "No data about children. No progress tracking": the web app keeps learner records on the family's device, and the parent questionnaire's anonymous research answers are kept (ruled 6 Dec 2026). Reworded to match PACKET.md.
   - `/ladders` filter wording made exact (one filter: all, field, skill, coming; the first plan's authored/reference and status filters not built).
   - `/ladders.json` row notes the CORS header, to be confirmed live.
4. This review.

## Follow-ups

1. After deploy, Site & Repo confirms `curl -sI -H 'Origin: https://example.org' https://firstrungs.org/ladders.json` shows `access-control-allow-origin: *` on the 307 and `location: /feed/v1/index.json`, and that `curl -sI https://firstrungs.org/sponsors/` shows `location: /adopt/#back`. If Vercel does not add the header to the redirect, change `/ladders.json` to a rewrite with the same header, or drop it and point developers at `/feed/v1/index.json` only.
2. Optional: the checker does not check the #fragment of a redirect reached through another redirect (a chain). No chain exists today.
