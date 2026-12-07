# Review: Coming ladders on /ladders (PR #813, branch site/coming-ladders)

Reviewer: Independent Review thread, 7 Dec 2026. Did not write the change.

## Verdict: PASS

## What was checked

1. **Build and tests.** `node site/build.mjs` builds 558 ladders and 4444 rung pages. These test files pass (54 tests): coming-ladders, tokens, design-system, request-counts and api-guard. `npm run check` passes. The full `npm test` was not run because nothing outside /ladders and its test changed.
2. **Links.** Every `href="/..."` on site/dist/ladders/index.html resolves to a file in site/dist. None of the 123 Coming items is linked. The catalog note links to the GitHub catalog.csv.
3. **Site plan and look.** The change fits the SITE-PLAN /ladders row, which asks for filtering by kind and status. The CSS diff uses tokens only, with no raw colors. The icons (chevron-right, not-yet, ladder-field, ladder-skill) come from icons/ui. Coming chips have dashed borders on white, with green links and buttons.
4. **Phone and desktop.** Checked with Playwright at 375 and 1100 px:
   - No horizontal scroll.
   - All 16 Coming lists start collapsed. A click opens them. Keyboard focus on the summary shows a 3px outline, and Enter opens it.
   - The "Coming" filter shows exactly the 123 Coming items (status line "123 coming ladders").
   - A search for "roofing" shows only Roofing (Coming).
   - Summaries, Request buttons and filter labels are all 44px tall.
   - No console errors.
5. **Privacy.** The only third-party request is Plausible, which was already on the site and is approved. No tracking was added and no data about children is collected. Every Request ID is accepted by `isKnown('ladder', id)`, as the test confirms. No file under api/ changed.
6. **Wording.** Each item reads "Coming, not written yet". The page note says these are in the catalog and not written yet, and that requests are anonymous totals. Nothing suggests these ladders exist.

## Fixes

None.

## Notes (not blocking)

- After a search or filter is cleared, any Coming lists that it opened stay open. This is harmless.
- When only Coming items match a search, the status line says "1 ladder matches". It could say "1 coming ladder" later.
