# Review: Careers public (PR #763, branch site/careers-public)

Independent review, 6 Dec 2026. Verdict: **PASS**.

Jordan asked for the career pages to be published (6 Dec 2026, 8:46 and 9:03 AM).

## Checked

- `noindex` is gone from /careers/ and all 676 career pages (0 of 676 built pages carry it).
- "Careers" sits second in the main navigation, after Ladders, in both the desktop bar and the phone menu, in the same markup as the other links. `aria-current` marks it on /careers/ and on each career page.
- /sitemap.xml: 6,853 URLs, built from every page without `noindex`. It holds the ladders, rung pages, the 677 career URLs and the other public pages. It lists nothing under /design-system/ or /card/; both keep `noindex`, so the filter leaves them out.
- robots.txt: `Allow: /` and `Sitemap: https://firstrungs.org/sitemap.xml`. It blocks nothing.
- No built page links to /design-system/ (the only "design-system" hrefs are an external NN/g article). `tests/design-system.test.mjs`: 12 of 12 pass, including "no other built page, feed or sitemap links to /design-system/".
- Career accent is blue (`--accent` #1F4E99, the career-accent token).
- 375 px and 1100 px (Playwright on a local build, /careers/ and /careers/actor/): no horizontal overflow, the phone menu shows all five links, the desktop bar fits.
- `node tools/check.mjs`: all checks passed. CI `checks` is green on the branch head. A local `npm test` run showed five failures in app, reviewers, first-job, Plausible and social tests. None touch this change, and the same commit passes in CI.

## Finding, not blocking

- "Coming" placeholders: the pay tile uses "Coming" where BLS pay is missing (16 pages). The job outlook tile also says "Coming" on 16 pages, and the experience section says "Coming" on 671 generated pages. Both of these predate this PR and are documented in docs/CAREER-PAGES.md. Changing that wording is a separate copy change.

## Fixes made

None.
