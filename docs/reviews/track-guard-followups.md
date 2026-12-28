# Independent Review: track-label guard follow-ups (#1059)

Reviewed Mon 28 Dec 2026 by an Independent Review subagent that did not write the change. Branch `site/track-guard-followups` at 8299f15, compared with `origin/main`. It closes the three follow-ups at the end of docs/reviews/label-icon-guards.md. No web use.

## Verdict: PASS WITH FIXES

One small fix made on the branch (below). Nothing blocks merging. The only change to a built page is site/design-system.css, on /design-system/ at 359 px and narrower. No changes to `api/`.

## What was checked

**Build and suites.** `node site/build.mjs`: 697 ladders, 5,733 rung pages, about 23 s. The rebuilt site matches the committed files (`git status` clean, `api/_ladders.js` unchanged). `npm test`: 437 of 437 pass. A first run had 2 failures because this review was rebuilding site/dist while the tests were still running. A clean rerun passed. `npm run check`, `node tools/internal-links.mjs` (420,569 links on 9,049 pages), `node tools/outbound.mjs` and `node tools/page-weight.mjs` all pass. With `PLAYWRIGHT_MODULE` set: `node tools/csp.mjs` (9,049 pages offline, 80 in Chromium, 0 problems), `node tools/icon-lint.mjs` (640 icons, 0 problems) and `node tools/track-labels.mjs` (4,380 track pages, 2,390 layouts, 4 demo tracks, closest rung numbers 5.2 px apart, exit 0, about 18 s) all pass.

**(1) Demo tracks are measured.** `measureEach()` measures each `.track` on /design-system/ on its own at all three widths. Reverting site/design-system.css to `origin/main` and rebuilding: exit 1, with 4 failures at 320 px ("Commit 50–80" and "Master 90–100" are 1.2 px apart on demos 1–2 and overlap by 4.8 px on demos 3–4). This matches the PR description. The branch was then restored and rebuilt. Can it pass by measuring nothing? No demo tracks fails, a demo with other than 3 zone names fails, and fewer than 2 rung numbers fails. But if the page itself was missing from the build, the step was skipped silently. Fixed (below).

**(2) Current rung must show.** Appending `.track li.on>span{visibility:hidden}` to site/dist/css/site.css gives exit 1 with 6,672 failures ("the current rung's number is not visible (0 shown)"), and demo track failures too. site.css was restored byte for byte (sha256 checked). The rung-page test, `/<li class="on[ "]/`, holds because the build always writes `on` as the first class. That was checked across every class combination in the built rung pages, for example `on minor mid` and `on feed job`. The new unit test covers each branch of `trackProblems()`. The refactor keeps the old "fewer than 2 numbers" check.

**(3) icon-lint honours PLAYWRIGHT_MODULE.** It uses the same import and `default` unwrapping as track-labels.mjs. It passes both with the variable set and without it, falling back to `createRequire`, which still resolves here.

**design-system.css fix.** `token(breakpoint.xs)` resolves to `max-width: 359px` in the built page. Measured in Chromium: the demo padding is 4 px at 320, 12 px at 375 and 20 px at 1100. The page is never wider than the viewport at 320, 375 or 1100, and there were no requests to other sites. Screenshots of /design-system/#c-track at 320, 375 and 1100 px look right in the First Rungs style: white, ink text, Rung Green track and First job mark, and the current rung 80 lit. Only the demo box edges move, and the tracks in it are now as wide as on a real page. At 320 px, "COMMIT" and "MASTER" in the lit demo are close but now pass the 2 px check.

**Docs.** "about 2,400 layouts across 4,400 pages" (2,390 and 4,380), "the four demo tracks" (4) and the new failure conditions in brand/DESIGN-RULES.md and docs/SITE-PLAN.md match what the tool does.

**Privacy.** No tracking, no third-party requests (the tool serves site/dist on 127.0.0.1), no data about children.

## Fixes made

- `tools/track-labels.mjs`: fails when site/dist has no /design-system/ page, instead of skipping the demo check silently. Checked: the full run still passes. With the page moved aside, it exits 1 with one line for each width. The page was restored.

## Follow-ups (not blocking)

- **Demo overflow at 320 px.** The header demo (#c-header) and tile demo (#c-tile) are 9 to 25 px wider than their demo boxes at 320 px. The page does not scroll sideways. This was already true before this PR: with main's 12 px padding the overflow is 8 px worse.
- **Demo current-rung check depends on `li.on`.** If the lit demo lost its `on` class, the demo current-rung check would just not run. That is low risk, since the rung pages cover the rule.
