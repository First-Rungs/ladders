# Independent Review: one layout standard for every page (PR #561, branch site/layout-standard)

**Verdict: PASS WITH FIXES.** One markup fix before merge; nothing else blocks it.

Scope: 7 files (brand/tokens.json, site/build.mjs, site/styles.css, site/design-system.mjs and .css, tests/design-system.test.mjs, ops/LOG.md). Diffed against a4d7804, built with `node site/build.mjs` (432 ladders, 3315 rung pages).

## Findings

1. **Removed tokens: no references left.** A search outside node_modules, site/dist and .git for `--page-max-width`, `--page-max-width-wide`, `--page-gutter`, `--page-gutter-mobile`, `page.max-width` and `page.gutter` returns nothing.
2. **Other shells: none with their own width.** The only `<header` and `class="wrap` shells are in `page()` and the /app/ shell in site/build.mjs (lines 279 to 285 and 1460 to 1461). The `<header class="cc-head">` in site/public/js/climb-card.js is inside the card, not a page header. No `.wrap.wide` rule remains.
3. **Defect: `.col` is opened and never closed.** In `page()` (site/build.mjs line 284) the non-wide branch opens `<div class="col">`, but the closing is still a single `</div></main>`. Built /how-it-works/ has 5 `<div` and 4 `</div>`; the wide home page is balanced (17 and 17). Browsers close it at `</main>`, so nothing looks wrong today, and the new test does not catch it because it checks only the opening tags. **Fix:** `${body}</div>${wide ? '' : '</div>'}</main>` on line 284, and add a div-balance assertion to the test.
4. **Measured at 1440 (Playwright, Chrome).** Header, main and footer wrap: left 160, width 1120 on all seven pages. `.col`: left 180, width 880 on /ladders/welding/40/, /how-it-works/, /card/demo/, /questionnaire/ and /app/. Home and /design-system/ are full-container as intended. `scrollWidth` equals 1440 on every page.
5. **Measured at 390.** Every wrap is 390 wide with an 18px gutter (`.col` left 18, width 354). `scrollWidth` is 390 except `/` (399) and `/design-system/` (412). Both are identical on a4d7804, so they pre-date this PR (not caused by it). Worth a separate ticket.
6. **Screenshots viewed:** /how-it-works/ at 1440 (title, lede, cards and footer share the left edge at 180) and /design-system/ at 390 (nav pills and title align). No regressions seen.
7. **Checks.** `npm test` 217 pass, 0 fail. `npm run check` and `npm run check:tokens` pass.
8. **Layout section matches the CSS.** lg: three- and four-column grids drop to two and `.hero-art` hides (styles.css line 459). md: `nav.top` hides and the Menu button shows (line 460). sm: narrower gutter, smaller headings, one-column grids (line 461). Gutter values 20 and 18px match the tokens. The added sheets (app.css, design-system.css) in the breakpoint scan are correct.
9. **Voice and privacy.** The added text has no exclamation marks, no "kid(s)" and no hype words. Nothing private in the diff.

## Rulings for Jordan

None. Apply the fix in finding 3; then merge.

## Fix applied

- Finding 3 fixed: `page()` now closes `.col` (`${body}${wide ? '' : '</div>'}</div></main>`), and tests/design-system.test.mjs asserts every `<div>` inside `<main>` is closed on every built page. `npm test` 217 pass, 0 fail.
