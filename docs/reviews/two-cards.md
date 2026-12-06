# Review: two cards only (site change)

Reviewed by the Independent Review (a separate agent that did not write the change). Pull request #632, branch `site/two-cards`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `node site/build.mjs`, `npm test` (232 pass, 0 fail), `npm run check` and `npm run check:tokens` all pass.
2. **App breakpoint.** The new rule in `site/app.css` is built into `site/dist/app/index.html` as `@media (max-width: 640px)`. No literal `token(` is left in the file.
3. **Measured in Chrome (/, /about/, /how-it-works/, /app/; 1440 and 390; light and dark).** `scrollWidth` equals the viewport everywhere and no card scrolls inside itself. Cards use a 14px corner and a 1px border (rgb(228,231,235) light, rgb(42,49,59) dark, so the dark border shows). `.rd-track` uses the 18px field-card corner. Padding at 1440/390: `.rungdemo` 20/16, `.path` 20/16, `.founder` 20/16, `.choice` 20/16, `.fam` and `.made li` 16/12-16 (the compact tile). Grid tiles still line up.
4. **Not rendered here.** `.rv-rung` (review page) and `.lt` (Climb Card tiles) are built by script and were not on the static pages, so only their CSS was checked.
5. **Voice and privacy.** Rule text and test are plain; nothing private.

## Required fix
- **`.pcard` does not get the mobile padding.** The sm rule `.card,.rv-rung,.path,.pcard,.founder{padding:var(--card-padding-mobile)}` sits at about line 478 of `site/styles.css`. The base `.pcard` rule is at about line 516, same specificity, so it wins. At 390, `.pcard` on /about/ and the home page is still 20px (measured). Fix: move `.pcard` into its own sm rule after the base rule, or add `.pcard` to the sm block at the end of the file.

## Note (not blocking)
- The new test checks only the radius, not padding, so it did not catch the `.pcard` order problem.

## Fix applied

- `.pcard` phone padding moved into an sm rule placed after its base rule; measured 16px at 390 on /about/.
