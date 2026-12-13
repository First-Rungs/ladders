# Independent Review: accessibility audit in CI (PR #942)

Reviewed Sun 13 Dec 2026 by an Independent Review subagent that did not write the change. Branch `site/a11y-audit` at fdaef4c, reviewed as `git diff origin/main...site/a11y-audit`: tools/a11y.mjs (new), .github/workflows/checks.yml, package.json, brand/tokens.json, brand/DESIGN-RULES.md, site/build.mjs, site/styles.css. Checked against brand/DESIGN-RULES.md, ops/THREADS.md and ops/PACKET.md. No web use.

## Verdict: PASS WITH FIXES

The rung-track fix works and looks the same as before. The audit runs offline and fails when it should. I fixed one real gap in the audit: it was not sampling the page kinds it said it sampled, including the minor rung page this change affects. One small issue at 320px is left as a follow-up. Nothing left blocks merging.

## What I checked

**Build and links.** `node site/build.mjs` built 649 ladders and 5190 rung pages in 42 s. `node tools/internal-links.mjs` checked 378,201 links on 8,307 pages and found none broken. `node --test tests/tokens.test.mjs tests/design-system.test.mjs` passed 22 of 22.

**The audit itself.** `node tools/a11y.mjs` passed: 0 violations on every page, at 375px (light), 1100px (light) and 375px (dark). It ran on 38 pages as submitted and on 42 after my fix. Dark mode really applies under the emulated device setting (body `rgb(15, 19, 24)`, `data-theme="dark"`).

**It fails when it should.**
- A test page with no `lang`, an image with no alt, an empty link and low-contrast text failed with all four rules, and the tool exited 1.
- I ran the branch's tool against a build of `main` (FR_SITE_OUT). It exits 1 with `target-size ×7` on the field ladder page and its rung pages at 375px. That is the bug this PR fixes, so the check would catch it coming back.
- If axe or Playwright throws, the script crashes and exits non-zero.

**Look on phone and desktop.** I screenshotted `.track` on /ladders/3d-fabrication/ and /ladders/3d-fabrication/5/ at 375px and 1100px on both this branch and `main`. All four pairs are **pixel-identical**, and every dot sits at the same x position.
- On phones, rung 5's own page still shows its dot filled (`.on .mdot`, Rung Green fill).
- The feed state (rung 20's green ring) is kept.
- Hover still fills a dot green.
- Keyboard focus still reaches the remaining dots and shows the standard 3px Rung Green ring. The hidden minor links leave the tab order, which is correct.
- At 1100px every rung, minor ones included, stays linked as before.

**The trade-off.** The trade-off is sound, and both alternatives exist on the built pages:
- The ladder page's rung list (`.ladderviz`) links all 14 rungs of 3d-fabrication, including 5, 15 and 25.
- Rung pages have Previous/Next (`a.pn-prev`, `a.pn-next`) that step through every rung. Rung 10 links to 5 and 15, and rung 15 links to 10 and 20. Neither link is hidden on phones.

Every rung in the built tracks is a multiple of 5. So on phones the linked dots are the multiples of 10, about 30px apart at 375px, and their 24px-wide hit areas do not overlap. The current minor rung's `aria-current` link is hidden on phones, but the page's breadcrumb and title already say where the reader is.

**Privacy and CI.**
- No tracking and no kid data.
- The audit sends nothing over the network: axe-core is read from node_modules and injected into each page, and every request that does not go to the local server is aborted.
- In CI, axe-core is installed with Playwright in the "Page width" step, after the site build. The new "Accessibility" step runs after that step, and nothing in between prunes node_modules.
- axe-core is a CI-only tool and is never shipped to the site.

**Tokens and look.**
- The new `size.target-min` (24px) is used through `var(--size-target-min)`.
- The only raw px values in site/styles.css are in comments.
- `.mdot` reuses the dot's existing tokens: `--rung-track-dot-*`, `--rung-track-tick`, `--rung-track-fill` and `--bg`.
- Colors are unchanged: white, ink #14181F and Rung Green #0B7A53.
- The DESIGN-RULES.md text matches what the code does.

## What I fixed (tools/a11y.mjs)

1. **The page sample missed three of its page kinds.**
   - Field ladders were picked by `class="ladderviz"`, but every ladder page has the rung list, so that test matched any ladder.
   - The "skill" ladder test then matched nothing, so no skill ladder was ever audited.
   - Rung pages were found only from numeric folder names, so skill and reference rung pages (named folders such as `first-licence`) were never audited.
   - No minor rung page was audited. That is the page where the current rung's link is hidden on phones.

   Field ladders are now found by the rung track (`class="track"`). Rung pages are any subfolder other than mentor-guide, review and opportunities. A minor field rung (n % 10 ≠ 0) is added. The sample went from 38 to 42 pages: it now includes /ladders/3d-modeling/ and its rung assemblies-and-drawings, /ladders/amateur-radio/first-licence/ and /ladders/3d-fabrication/15/. All pass.

2. **An empty or partial build passed silently.** With a missing site/dist the page list was empty and the tool exited 0. It now exits 1 with a message if `/` is missing, if no field ladder is found, or if fewer than 20 pages are found.

## Follow-up (not blocking)

- **Very narrow phones, 320px wide.** At 320px (iPhone SE first generation, or a 1280px screen zoomed to 400%), the multiples-of-10 dots are just under 24px apart, and axe flags 11 targets on /ladders/3d-fabrication/5/. On `main` it flags 14. It passes from 330px up, where `main` still flags 7.
  - Fixing it means a small layout change below about 330px: tighter track padding, or showing only every 20th rung as a link. That is a design call for the Site & Repo thread.
  - Consider adding a 320px view to tools/a11y.mjs once that is settled.
