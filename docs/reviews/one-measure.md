PASS WITH FIXES

Scope: HEAD only (6448c94, "Site: one text width"). Built with `node site/build.mjs`; `npm test` 238/238 pass; `npm run check:tokens` passes; over.mjs at 390px on every built page reports no horizontal overflow.

## 1. Removed tokens
No reference left. Grep for max-width-prose/note/chart, home-measure, max-width.prose/note/chart, component.home.measure across CSS, .mjs, .js, tokens, docs and site/dist: no hits. `layout.measure` (tokens.json:386) still aliases `max-width.text`, so `--layout-measure` resolves to 680px. Other 560/640/720px literals are unrelated (breakpoint sm, table-min, HTML email in api/_thanks.js:81,92).

## 2. Visual
- site/styles.css:155 `figure.chart` grew 560 -> 680. Chart SVGs use viewBox 0 0 400 212, 13px text, width:100%, so text renders at 13 x 1.4 = 18px before and 13 x 1.7 = 22px now, larger than the 16px body text beside it. This is the one visibly changed element. It matches the rule (charts at the measure), so it is not a bug; the owner should look at one opportunities page (for example /ladders/climbing/opportunities/) before merge. If the old size is wanted, the chart needs a different design (smaller SVG text), not a new width token.
- site/app.css:90 `dialog` and :93 `.flash` went 720 -> 680 (shrank, nothing set width by the removed token). Fine.
- No element relied only on a removed token for its width; no 390px overflow found.

## 3. DESIGN-RULES accuracy (brand/DESIGN-RULES.md:63)
- "No component sets a width of its own" is not quite true. `.vid.full{max-width:none}` (site/styles.css:543) is an exception, and the test and CSS also allow `--size-grid-*` and `--layout-container`. The home visitor video is `.vid.full` (site/build.mjs:596, asserted in tests/videos.test.mjs:38), so "videos ... stop at the measure" is also untrue for it. Fix: change the bullet to say "videos (except the full-width home video)" and replace the last sentence with "Only grids (`--size-grid-*`) and the `.vid.full` home video set another width."
- Not stated: the toast (`.flash`) and the climb card also sit at the measure. Optional to add.

## 4. Test (tests/design-system.test.mjs:130-136)
Meaningful but narrow. It would catch a new `max-width:var(--max-width-*)` or any non-layout token, and a reintroduced removed token (it is not in the allowlist). It would not catch:
- a literal such as `max-width:640px`, `36rem` or `calc()/min()` (regex only matches `var(--x)`); api/_people-pages.js:25 already has `max-width:36rem` outside the scanned files.
- `width:` set on a component.
Fix: also fail on literal widths. Add to the test:
`assert.doesNotMatch(sheets, /max-width:\s*(?!none|100%|var\()[^;}]+/, 'no literal max-width');`
(`.vid.full{max-width:none}` and `max-width:100%` at app.css:101 and design-system.css:40 pass that pattern.)

## 5. Other
- ops/LOG.md:3: heading does not follow the dated pattern "## Sun 6 Dec 2026 — Site & Repo: ... (branch site/one-measure)". It also states "Approved by Jordan as change 5 of six"; I could not verify that from the repo.
- No independent review file link in LOG yet (previous entries add one); add after this review.

## Fix applied

- Chart figures keep a graphic size of their own, `size.chart` (560px), so chart labels stay near body size. The rule names it as a graphic size, not a text width.
- DESIGN-RULES "Text width" now excepts the full-width home video and names the only other widths (grid tiles, chart figures).
- The test now also fails on any literal `max-width` outside media queries, `none` and `100%`.
- LOG heading follows the dated pattern and links this review.
