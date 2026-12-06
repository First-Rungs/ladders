# Review: request buttons and counts (site, API)

Reviewed by an Independent Review subagent (did not write the change). Pull request #780, branch `site/request-counts`. Jordan approved the feature on 6 Dec 2026, 10:41 AM.

**Verdict: PASS**

## Checks
1. **Tests and build.** `checks` is green on the PR head. Locally, `tests/request-counts.test.mjs` (16 tests) and the guard, review and submit API tests all pass (39 of 39). `node tools/check.mjs`: all checks passed. `node site/build.mjs` builds 553 ladders and 4393 rung pages; the counts step met a GitHub 401 here and skipped quietly, as designed. The full `npm test` run had 6 failures in this low-memory sandbox, none in the files this PR touches; CI runs the same suite green.
2. **Scope.** The function, its store, the nightly rebuild, the build step, the generated career-ID allowlist (`api/_careers.js`, which a test keeps up to date), the button markup, CSS, one cron in `vercel.json`, the log and the FOR-JORDAN steps. No unrelated churn.

## Security review of `/api/request`
- **Input and file paths.** `kind` must be an own key of `{ladder, career}` (`Object.hasOwn`, so no prototype keys), and `id` must be in the generated ladder or O*NET-SOC allowlist. Neither value reaches a path: the file name is the server's own UTC date (`requests/YYYY-MM-DD.json`), and `kind:id` is only a JSON key. The build step only fetches names matching `^\d{4}-\d{2}-\d{2}\.json$` and drops keys that are not a known kind with a plain ID and a positive count, so a tampered day file cannot inject markup or paths. Rendered IDs pass through `esc()`.
- **Personal data.** Only per-day totals are written; no IP, time of day, user agent or name. The rate limiter keeps a salted hash of the IP prefix in instance memory only (existing `api/_guard.js`). Logs carry only GitHub status codes. Nothing ties a request to a person.
- **Token.** `GITHUB_TOKEN` is used only server-side and at build time; it is never in page script, responses, logs or the committed `catalog/request-counts.json` (a test checks the last).
- **Abuse.** Per-visitor limits (60 in 10 minutes, 300 a day) plus a site-wide cap of 20,000 a day, after which the function answers 429 and writes nothing. Body parsing failures, non-objects and unknown IDs get 400 before the limiter runs; GET gets 405; foreign `Origin` gets 403. Writes use the file's `sha`, retry on 409/422 with jitter up to 5 times, then fail with a plain 502.
- **Nightly rebuild.** Skips with 200 when `DEPLOY_HOOK_URL` is unset; refuses a hook that is not on `api.vercel.com`; honours `CRON_SECRET` when set; claims the run in `rebuild/last.json` with a conflict-safe write and rebuilds at most once in 20 hours, so a public caller can at worst trigger the one nightly build early.

## Client, voice and layout
- One request per page per device per day: localStorage key `fr-req:<kind>:<id>` holding the local date, read and written in try/catch, so private modes still work. On press the button shows "Requested", sets `aria-pressed="true"` and ignores further presses; checked in a browser at 375 px, including after reload. The Plausible event `Request` with props `{kind, id}` is sent only when `window.plausible` exists.
- Buttons appear only on field ladder pages (not skill ladders), on every career page, and under each of the 340 "No field ladder yet" careers on /careers/, where a visually hidden "for <career>" names each button. Counts read "A few requests", then rounded down ("120+ requests"), and nothing at 0.
- 375 px: no horizontal overflow on a field ladder page, a career page or /careers/; buttons meet the touch size. CSS uses tokens only. Voice is plain; no "kid(s)", no Patrol Family words.

## Follow-ups (not blocking)
- **Shared GitHub limits.** Each request is one commit through the same `GITHUB_TOKEN` the review and submit forms use. GitHub limits content-creating calls per account (roughly 80 a minute, 500 an hour), so a flood from many addresses could briefly slow the forms too. At current traffic this is unlikely. If it happens, give request counting its own fine-grained token, or buffer counts and write them in batches.
- **Directory listing.** The build step lists `requests/` through the contents API, which returns at most 1,000 entries; after about 2.7 years of day files, older days would be missed. Roll up old days into a yearly file before then.
- **Page weight.** The 340 small buttons add about 190 KB raw (compresses well) to /careers/, already about 1.3 MB.
- `CRON_SECRET` is optional; setting it would stop public calls to `/api/nightly-rebuild/` altogether.
