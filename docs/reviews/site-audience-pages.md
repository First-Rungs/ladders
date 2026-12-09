# Review: /parents/, /mentors/ and /programs/ audience pages (site change)

Reviewed by the Independent Review (a separate agent that did not write the change). Pull request #911, branch `site/audience-pages`, 9 Dec 2026.

**Verdict: PASS WITH FIXES** (one wording fix committed to the branch)

## Checks
1. **Build and links.** `node site/build.mjs` builds 635 ladders with exit 0. Every internal link and `#fragment` on /parents/, /mentors/, /programs/, /how-it-works/ and the home page resolves to a built page and an existing id (0 broken). The home page's audience cards now point to the three new pages; /how-it-works/ keeps its sections and adds "More for parents" and "More for mentors" links.
2. **Plan and look.** docs/SITE-PLAN.md lists `/mentors`, `/parents` and `/programs`; each page covers what the plan says. Only existing classes are used (`.paths`/`.path` cards, `.lede`, plain lists, `adoptWays()`). All twelve icons are in `icons/ui/`. White background, ink rgb(20,24,31) = #14181F, Rung Green links. No breadcrumb on top-level pages, one h1, a lede before the first h2 (tests/design-system.test.mjs page-top rules).
3. **Phone and desktop.** Playwright at 375 px and 1100 px: scrollWidth equals viewport width on all three pages, no element overflows, body text 18 px / 20 px. Cards stack to one column on a phone. Screenshots looked at: readable, nothing clipped.
4. **Tracking and child data.** No new scripts, requests or forms. The only third-party request is the existing site-wide Plausible script; other external links are the existing footer and license links. No child data is collected.
5. **True to the site.** The audience text is moved into constants, unchanged, and shared with /how-it-works/. The card and list lines match /mentor-checks/ (the "What First Rungs never does" list is word for word), /safety/, /questionnaire/ ("ten fields that fit", "No names"), /mentor-programs/, /contribute/, /license/, /developers/ and the existing `adoptWays()` text. Every page ends with the standard Draft status note.
6. **Tests.** The full `npm test` run results are in the PR thread.

## Fix committed
- /parents/ "Keep in mind": the heading **"Nothing about your child."** overstated /privacy/. The optional research box on the questionnaire is ticked by default and sends an age band and answers about the child (nothing that identifies them). Changed to **"Nothing that identifies your child."** with "No accounts, no names and nothing that identifies a child are collected on this site." This matches /privacy/ ("holds no names, no accounts and nothing that identifies a child").

## Notes (no change needed)
- The /mentors/ "Mentor guides" card links to the Skiing guide as its example (the first ladder that has a guide is the fallback). If Skiing ever loses its guide, the example changes on its own.
- /how-it-works/ has no "More for programs" link. Its programs section is followed directly by the same `adoptWays()` list, so this is fine. One could be added later for consistency.
