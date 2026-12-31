# Site plan: firstrungs.org

> **Ruled 4 Dec 2026:** the site uses the custom static build in `site/build.mjs` (not Astro), deployed by Vercel from main. This page was first written as a plan for an Astro site on Cloudflare Pages; it now records what is built (status as of 27 Dec 2026). Changes still go through a pull request and Independent Review.

## Stack (as built)

- **`site/build.mjs`**, a custom static build with no framework. It reads `ladders/*/ladder.yaml` and `ladders/*/rungs/*.md` straight from this repository (validated by `npm run check` against the JSON Schemas in `schema/`) and writes `site/dist/`. No database.
- **Vercel** hosts it at `firstrungs.org` (`vercel.json`: clean URLs, trailing slashes, headers, redirects). Every merge to `main` deploys; every pull request gets a preview link.
- Plain HTML and CSS first, very little JavaScript. Fast on a cheap phone. One shared stylesheet, `/css/site.css`, is downloaded once and kept by the browser instead of being repeated in every page, the home page and `/ladders/` likewise share one file of icons, `/icons/sprite.svg`, and `tools/page-weight.mjs` (CI) holds each page, and the shared stylesheet itself (25 KB gzipped), to a size limit. Accessible (WCAG 2.2 AA, `tools/a11y.mjs` in CI). Printable mentor guides. No page wider than a 375 px phone (`tools/page-width.mjs` in CI).
- Its own look, words and accounts (brand/DESIGN-RULES.md), separate from any maintainer's brand.

## Pages

| Path | What it shows | Status |
|---|---|---|
| `/` | What First Rungs is, how to start, featured ladders, the categories and a ladder search. The search's rows come from `/search/ladders.json` (every ladder's name, words and icon; about 80 KB gzipped), fetched from the site itself only when someone focuses or types in the box, so the page itself stays small (about 15 KB gzipped, limit 40 KB). Both search indexes are linked by their content hash (`?v=`), so `vercel.json` lets browsers keep them for a day: the home page and `/ladders/` share one download, and a changed index is fetched at once; without JavaScript the box submits to `/ladders/?q=` (`site/ladder-search.mjs`) | Live |
| `/ladders` | All ladders by family, with search and one filter: all, field ladders, skill ladders, reference ladders or coming ones; catalogued ladders not yet written shown as "Coming". Each row carries only its ladder ID; the words it matches come from the same `/search/ladders.json` as the home search, fetched from the site itself once someone focuses the box or types (or arrives with `?q=`), so a visit that only browses downloads none of it (page about 70 KB gzipped, limit 100 KB; without the file a row matches its own name and line as shown). The same search also lists rungs whose titles match, from `/search/rungs.json` (every rung title, about 80 KB with brotli), fetched from the site itself only once someone types (or arrives with `?q=`); nothing typed is kept or counted (`site/rung-search.mjs`). The first plan's status filter waits until some ladder is past Draft | Live |
| `/ladders/{id}` | One ladder: summary, why it matters, scope, rungs 0 to 100, its skill ladders (field) or the field rung it counts toward (skill), credentials, sources, maintainers, version and status, "Download JSON" | Live |
| `/ladders/{id}/{rung}` | One rung page: every section of the rung, can-dos with IDs and mentor checks, safety, ways to learn (sponsors labelled), "suggest a change" pre-filled | Live |
| `/ladders/{id}/mentor-guide` | The whole ladder as a mentor's checklist: every can-do with its one-line check, printable | Live |
| `/how-it-works` | The 0 to 100 scale, head/hands/heart, evidence levels, statuses | Live |
| `/contribute` | The contribution hub and its forms (suggest a change, new ladder, credential mapping, review a ladder, nominate an expert, connectors) | Live |
| `/nominate` | Redirects to `/contribute/nominate/` (the nominate-an-expert form) | Live (redirect) |
| `/mentors`, `/parents`, `/programs` | How each audience uses ladders, with where to start | Live |
| `/governance`, `/maintainers`, `/reviewers` | Review rules and the people who keep the ladders | Live |
| `/developers` | Build First Rungs into an app: feed, schemas, IDs, versioning, client | Live |
| `/ladders.json` | The feed index, the same file as `/feed/v1/index.json` (every ladder; per-ladder files under `/feed/v1/ladders/`). A rewrite in `vercel.json`, not a redirect, so a browser app on another site can fetch it (Vercel sends no `Access-Control-Allow-Origin` on a redirect) | Live |
| `/about` | Why First Rungs exists; founding maintainer credit; supporters | Live |
| `/sponsors` | Redirects to "Back First Rungs" on `/adopt/` (`/adopt/#back`): backers and sponsors are credited and disclosed, never given a say in content. A page of its own waits until First Rungs has a legal home that can take sponsorship | Live (redirect) |
| `/news` | Short updates from `docs/news/`, with an Atom feed | Live |
| `/license` | CC BY 4.0 for content, Apache 2.0 for code, how to credit | Live |
| `/trademark` | How the First Rungs name may be used | Held: PR #928 waits on the parked USPTO search (ops/FOR-JORDAN.md, Parked) |
| `/privacy`, `/terms` | No accounts, nothing that identifies a child, what the forms collect and why | Live (Draft banner) |
| `/conduct` | Code of Conduct (Contributor Covenant 2.1) and how to report | Live |

Other live sections include careers, institutions, the parent questionnaire, safety, apps, adopt, the glossary, Mentor Checks, the design system, the Climb Card and the web app shell. Some have their own docs under `docs/` (for example CAREER-PAGES.md, QUESTIONNAIRE.md, MENTOR-CHECKS.md, FAMILY-APP.md).

## Forms

The contribution forms post to two Vercel functions in `api/`, `submit.js` and `review.js` (sharing `_forms.js` and `_guard.js`). Each:

1. applies a per-visitor rate limit (a salted hash of the address held in memory only, never stored or logged), a site-wide hourly and daily cap counted from GitHub, length limits and the ladder-ID allowlist (`api/_ladders.js`, generated by the build);
2. opens a GitHub issue in `First-Rungs/ladders` labelled `from-website` with the matching kind, using the same fields as the GitHub issue forms (the private-only video sign-up files nothing public);
3. never puts the optional email in the public issue; private details go to the private `First-Rungs/intake` repository.

## Rules the site keeps

- **No accounts.** Nobody signs in to read or suggest.
- **No data about children on First Rungs' servers.** No server-side progress tracking, no profiles, no analytics that identify anyone; the web app keeps learner records on the family's device only. The one exception, ruled 6 Dec 2026, is the parent questionnaire's anonymous research answers (no names, age band and month only). Cookie-free, privacy-first page counts at most.
- Links out to institutions are cited, never copied.
- Sponsors are labelled wherever they appear.
- **No third-party requests.** Fonts, icons, scripts and images are self-hosted. The only outside load is the cookieless Plausible script (`site/analytics.json`), and never on the Climb Card, the web app, the design system or the video sign-up page. `node tools/outbound.mjs` (a CI step after the site build) fails on anything else. The browser enforces the same rule: every page carries a Content Security Policy (`site/csp.mjs`) that allows only the site's own files, each inline script by its hash, and Plausible on the pages that load it; `vercel.json` adds `frame-ancestors 'none'`, `nosniff`, a referrer policy and a permissions policy to every page but `/api/`. `node tools/csp.mjs` (CI) checks every page offline and opens a sample in Chromium, failing on any violation.
- **Structured data that says no more than the page.** The home page carries schema.org JSON-LD for the site and First Rungs; each ladder page describes the ladder as a free LearningResource under CC BY 4.0 with its version, rungs, JSON file and review status (Draft stays Draft); each rung page lists its can-dos as what it teaches; ladder, rung and ladder sub-pages carry a breadcrumb trail (`site/structured-data.mjs`). `node tools/structured-data.mjs` (CI) fails on JSON-LD that does not parse, an address that was not built or that uses another firstrungs.org origin (http://, www.), a missing block, or any status anywhere in the data that differs from ladder.yaml.
- **A sitemap search engines can trust.** `/sitemap.xml` lists every page that is not `noindex`. A page carries `<lastmod>` only from a dated source (`site/sitemap.mjs`): a ladder's pages take the date of its newest CHANGELOG entry when that entry is dated and names the current version, a news post its date; a date after the build date is dropped; every other page has none, since the build date is not a content date.
- **No broken internal links.** `node tools/internal-links.mjs` (CI) checks every internal link on the built site and every internal redirect and rewrite destination in `vercel.json`, #fragments included.
- **Labels and icons keep the design rules.** `node tools/track-labels.mjs` (CI) measures the rung numbers, zone names and First job marks on every distinct 0 to 100 track on the ladder and rung pages (about 2,400 layouts across 4,400 pages) and the four demo tracks on /design-system/ at 320, 375 and 1100 px and fails on two closer than 2 px, one off the screen, or a rung page whose current rung number is hidden; `node tools/icon-lint.mjs` (CI) holds every icon to brand/ICONS.md.
