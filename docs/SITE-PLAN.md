# Site plan: firstrungs.org

> **Ruled 4 Dec 2026:** the site uses the custom static build in `site/build.mjs` (not Astro), deployed by Vercel from main. Where this plan says Astro, read that build.

Not built yet. This page is the plan.

## Stack

- **Astro**, static output. At build time it reads `ladders/*/ladder.yaml` and `ladders/*/rungs/*.md` straight from this repository (Astro content collections, validated with the same JSON Schemas in `schema/`). No database.
- **Cloudflare Pages** hosts it at `firstrungs.org`. Every merge to `main` rebuilds the site; every pull request gets a preview link.
- Plain HTML and CSS first, very little JavaScript. Fast on a cheap phone. Accessible (WCAG 2.2 AA). Printable rung pages.
- Its own look, words and accounts, separate from any maintainer's brand.

## Pages

| Path | What it shows |
|---|---|
| `/` | What First Rungs is, the lockup, how to start, featured ladders |
| `/ladders` | All ladders, filterable by field, kind (authored or reference), size (field or skill), status |
| `/ladders/{id}` | One ladder: summary, why it matters, scope, the rung list 0 to 100, related ladders, credentials crosswalk, sources, maintainers, version and status |
| `/ladders/{id}/{rung}` | One rung page: every section of the rung, can-dos with IDs and mentor checks, safety, ways to learn (sponsors labelled), "suggest a change" button pre-filled with ladder and rung |
| `/ladders/{id}/mentor-guide` | The whole ladder as a mentor's checklist: every can-do with its one-line check, printable |
| `/how-it-works` | The 0 to 100 scale, head/hands/heart, evidence levels, statuses, the two choices every ladder makes |
| `/contribute` | The five forms: suggest a change, new ladder, credential mapping, review a ladder, plus a link to GitHub |
| `/nominate` | Nominate an expert form |
| `/mentors` | How mentors use ladders and check can-dos |
| `/parents` | How parents use ladders at home |
| `/programs` | How schools, colleges, apprenticeships and training programs map to rungs |
| `/governance` | Maintainers, review rules, steering group (from GOVERNANCE.md) |
| `/maintainers` | Maintainers per field, emeritus list (from `ladder.yaml` maintainers) |
| `/developers` | Schemas, file format, IDs, versioning, how to use the data (JSON export at `/ladders.json`) |
| `/about` | Why First Rungs exists; founding maintainer credit |
| `/sponsors` | Sponsors, credited; statement that sponsors never control content |
| `/news` | Short updates (Markdown in `docs/news/`) |
| `/license` | CC BY 4.0 for content, Apache 2.0 for code, how to credit |
| `/trademark` | How the First Rungs name and mark may be used |
| `/privacy` | No accounts, nothing that identifies a child, what the forms collect and why |
| `/conduct` | Code of Conduct (Contributor Covenant 2.1) and how to report |

## Forms

Each form posts to one small serverless function (a Cloudflare Pages Function). The function:

1. checks a spam challenge (Cloudflare Turnstile) and basic length limits;
2. opens a GitHub issue in `First-Rungs/ladders` with the matching label (`suggestion`, `new-ladder`, `credential-mapping`, `nomination`, `review`), using the same fields as the GitHub issue forms;
3. never puts the optional email in the public issue; it is passed privately to maintainers (or dropped, if Jordan rules so).

The function authenticates with a GitHub App installed only on `First-Rungs/ladders` with "Issues: write" permission, its key stored as a Cloudflare secret.

## Rules the site keeps

- **No accounts.** Nobody signs in to read or suggest.
- **No data about children.** No progress tracking, no profiles, no analytics that identify anyone. Cookie-free, privacy-first page counts at most.
- Links out to institutions are cited, never copied.
- Sponsors are labelled wherever they appear.
- **No third-party requests.** Fonts, icons, scripts and images are self-hosted. The only outside load is the cookieless Plausible script (`site/analytics.json`), and never on the Climb Card, the web app, the design system or the video sign-up page. `node tools/outbound.mjs` (a CI step after the site build) fails on anything else.

## Build order (when approved)

1. Astro skeleton, ladder and rung pages from the repo, deploy previews.
2. How it works, contribute (linking to GitHub forms first), license, privacy, conduct.
3. The serverless form function.
4. Remaining pages.
