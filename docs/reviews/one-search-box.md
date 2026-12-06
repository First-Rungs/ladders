# Review: one search box (site change)

Reviewed by the Independent Review (a separate agent that did not write the change). Pull request #615, branch `site/one-search-box`.

**Verdict: PASS**

## Checks
1. **Build and tests.** `node site/build.mjs`, `npm test` (226 pass, 0 fail), `npm run check` (466 ladders, all pass) and `npm run check:tokens` all pass.
2. **Search boxes, light and dark, 1440 and 390.** Measured in Chrome on /ladders/, /institutions/, the home page, the review picker on /contribute/ and the design-system page. In every case the field (or select) and the button have the same top and the same height (44px). `scrollWidth` equals the viewport (1440 and 390) on all of them. Focus shows the green field border (1px) plus the existing ring. Button text on fill: white on rgb(11,122,83) in light, rgb(6,19,13) on rgb(70,192,139) in dark; both are well above 4.5:1.
3. **App search.** `input.search` is 44px tall with the new padding, no overflow at 390, border visible in both themes (checked by placing the field in the app shell with `app.css`; the real fields route needs a set-up mentor side, which was not driven).
4. **Min-height on all fields.** On /contribute/suggest/, /contribute/new-ladder/, /questionnaire/ and the design-system samples, text, email, url and select are 44px; textareas stay 114px (their own minimum), so they are unchanged. No overflow, no layout change seen. The /card/ file picker is `type=file` and not covered by the rule.
5. **Search works.** Typing "cook" in /ladders/ filters the list and says "7 ladders match".
6. **Voice and privacy.** Rule text in DESIGN-RULES.md and the LOG entry are plain; nothing private. A test guards the rule.

## Findings (not blocking)
- At 390 the /ladders/ placeholder is cut off ("...writin"). Shorter placeholder text would fix it.
