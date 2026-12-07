# Independent Review: wide tables and back to top (PR #893)

Reviewed Mon 7 Dec 2026 by a reviewer that did not write the change. Branch `ui-7dec/tables-and-top`. Jordan asked for both changes from his iPhone on 7 Dec (relayed by the Coordinator), so this is not held for him.

## Verdict: PASS

All checks were run in Playwright Chromium at 375 × 812, mobile and touch, on a fresh build.

- **No page wider than the screen.** `tools/page-width.mjs` passes on all 35 pages at 375 px. That includes the widest reference ladders (Food Handling and Lifeguarding, 6 standards each; Ballet, French, German, Gymnastics, Aviation Piloting), rung pages, opportunities pages, compare with four fields, institutions and the design system. I reran it with the `html,body{overflow-x:clip}` backstop removed from every built page. All 35 pages still fit at 375 px, so the tables are fixed and the backstop does not just hide overflow.
- **Back-to-top overlap.** I scrolled 12 pages in 300 px steps: home, contribute, the nominate form, the questionnaire, institutions, ladders needing contributors, Food Handling, an Aviation rung, Field of the week, an opportunities page and compare. At each step I checked the button against every button, link button, input and select, plus the Field of the week close control. Once each fade settles, it never covers one. On the home page it correctly steps aside over "Become a connector for First Rungs". The Field of the week bar sits at the top of the page and the button appears only after about 1.5 screens, so the two cannot meet. Short form pages (nominate, questionnaire) never show the button.
- **Reduced motion.** With `prefers-reduced-motion: reduce`, a click jumps to the top at once and the button's own transition is 0s. Without it, the scroll is smooth. Either way, focus moves to the logo link.
- **Stacked cards.** On ladders needing contributors at 375 px, the rows are cards (`display:block`), the header row is hidden, the data labels show ("Rank", and so on), there is no scroll pill and no sideways scroll in the wrapper, and the page is 375 px wide. The category filter still filters (Transportation & logistics shows 11 rows).
- **Code and docs.** Every table goes through one `tableWrap()` (labelled region, `tabindex="0"`), and header cells gain `scope`. The arrow-up icon renders in `currentColor` and is listed in brand/UI-ICONS.csv. Print hides the button. The Climb Card and mentor guide leave it out. brand/DESIGN-RULES.md and /design-system/ document both patterns. The check, design-system test (13 pass) and build all pass.

## Note
The `checks` workflow now installs Playwright Chromium on every run, which adds about a minute or two to CI.
