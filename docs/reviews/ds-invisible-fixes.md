# Review: Design system, written rules and invisible fixes (PR 576)

Reviewed by the Independent Review (did not write the change). Branch `site/ds-invisible-fixes`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Class rename.** `kid`, `kidhead`, `kidcard` are now `child`, `childhead`, `childcard` in site/app.css, site/app/app.js and site/design-system.mjs. No leftover `kid` class in site/ or tests/ (only `.nokid` in styles.css, a different name, and `kid_*` code identifiers). site/build.mjs had no references. `.child` did not exist before; questionnaire.js only uses `dataset.child`. Pass.
2. **Phone overflow.** After `node site/build.mjs`, scrollWidth is 390 at 390px on /, /design-system/, /ladders/welding/, /contribute/suggest/ and /app/, with no overflowing elements. Pass.
3. **`.vh` anchoring regression.** `.vh` is also the real file input on /card/ (`input.vh#card-file`, site/build.mjs line 1334). With `top:0;left:0` it is placed at the top of the page, so focusing it by keyboard scrolls the page to the top (scrollY 287 before, 0 after; unchanged at 287 with the anchor removed). A person tabbing to "Open a card file" loses their place. Other `.vh` uses are non-focusable text, so they are unaffected.
4. **Focus rings.** With the three component rules removed, the global `:focus-visible` ring (3px solid, rgb(11,122,83), offset 3px) applies to `.sortbtn` (/institutions/), `.pstrip` (home, `tabindex=0`) and the app side switch buttons; screenshots checked. Pass.
5. **DESIGN-RULES.md against the code.**
   - FALSE: "Without JavaScript the page follows light." tools/tokens.mjs emits `@media (prefers-color-scheme: dark){:root:not([data-theme="light"])...}` and `meta color-scheme` is `light dark`, so with no JavaScript the page follows the device setting. The toggle is hidden without JavaScript (true).
   - Partly false: "Every page starts with a Skip to content link to `<main id="main">`." The app's skip link goes to `#app`, not `#main`.
   - True: theme order with JavaScript (saved choice, device, light); print hides match the `@media print` block; reduced motion rule present; live regions in the app and copy status.
   - Known: tap targets under 44px are listed for a ruling by Jordan; not a defect of this change.
6. **Voice.** Plain and formal, no exclamation marks, no "kid" outside identifiers, nothing private.
7. **Tests.** `npm test`: 217 pass, 1 fail (questionnaire "field profiles", 34 fields lack interest profiles; unrelated, also fails on main). `npm run check` and `npm run check:tokens` pass. The new design-system test passes.

## Fixes required
- site/styles.css line 220 (and site/climb-card.css line 7): keep the anchor but not for the file input, for example add `input.vh{top:auto;left:auto}` after the rule, or `position:fixed`-free alternative; re-run the focus-scroll check on /card/.
- brand/DESIGN-RULES.md, Dark mode: replace the no-JavaScript line with "Without JavaScript the page follows the device setting, and the theme toggle is hidden."
- brand/DESIGN-RULES.md, Accessibility: say the skip link goes to the main content (`#main` on the site, `#app` in the app).

## Fixes applied

- 1: `input.vh{top:auto;left:auto}` after the `.vh` rule in site/styles.css and site/climb-card.css, so the /card/ file input stays in place and focusing it does not scroll.
- 2 and 3: brand/DESIGN-RULES.md now says no-JS pages follow the device setting, and names both skip-link targets (`#main` on the site, `#app` in the app).
