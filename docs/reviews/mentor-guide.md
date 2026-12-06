# Independent Review: mentor guide pages (PR #682, branch `site/mentor-guide`)

**Verdict: PASS WITH FIXES**

Reviewed 6 Dec 2026 by the Independent Review thread, which did not write the change.

## What was checked

1. **Build and tests.** `node site/build.mjs` builds (504 ladders, 478 mentor guides). `node --test tests/mentor-guide.test.mjs tests/design-system.test.mjs tests/controls.test.mjs`: 17 of 17 pass. `node tools/check-tokens.mjs`: tokens only. Full `npm test`: 244 of 244 pass.
2. **Links.** Checked every guide page, not a sample: 478 guides plus the guide links on every rung page. Every href starting with "/" resolves to a page or file in site/dist, every fragment (same page and the rung pages' `#<can-do id>` links) resolves to an id, and no guide has a duplicate id. 0 broken.
3. **Plan and look.** Matches the SITE-PLAN row for `/ladders/{id}/mentor-guide` (every can-do with its one-line check, printable). Page top follows DESIGN-RULES: breadcrumb (Ladders / ladder), Draft banner, eyebrow, exactly one h1 on all 478 pages, one lede, h2s without skipped levels, content held to `--layout-measure`, `.btn secondary` for the Print button. CSS uses tokens only. Atkinson Hyperlegible Next, white, ink and Rung Green confirmed in screenshots.
4. **Words against docs/LEARNER-RECORD.md section 3.** Field rungs: parent up to 30, mentor above, as the policy says. Skill ladders: `skillParentOk` is true only when every `counts_toward` rung is 30 or lower or there are none (273 guides say a parent can check every rung, and the others say a mentor checks). Safety Gates: "Whoever checks it, parent or mentor, affirms that condition is met" matches the policy. "The parent chooses who checks" matches MENTOR-CHECKS.md and FAMILY-APP.md. Nothing about policy is invented.
5. **Phone.** Playwright at 375px and 1100px on ux-design, aviation-maintenance (gated field ladder) and acting-basics (skill ladder): scrollWidth equals the viewport on all six, and the pages have no script errors. In the screenshots the tick boxes, facet chips, check lines, gate badges and the `:target` highlight all read well at 375px. With JavaScript off, the Print button stays hidden. In print media the header and Print button are hidden.
6. **No tracking or kid data.** The guide adds no form, input, textarea, storage, fetch or third-party request. The only outside host loaded is the pre-existing site-wide plausible.io. The inline script only shows the button and calls `window.print()`. The page holds no data about children.
7. **Code quality.** All data in the new markup is escaped with `esc()` or goes through `inline()`, which escapes first. Ladder ids and rung labels are slugs and numbers, as elsewhere in build.mjs. `canDosSection(r, l)` keeps working with one argument: `l && hasGuide(l)` guards the new link, so site/design-system.mjs is unaffected (design-system tests pass).

## Fixed on the branch

- **"Back to the ladder" showed in print.** DESIGN-RULES (Print) hides back and next links. The guide's Print button and back-link row now has the class `mg-tools`, and print CSS hides it (`[data-print],.mg-tools{display:none!important}`). Rebuilt, and the targeted tests and token check passed again.

## Left as is (nits, no action needed)

- The links in rung headings (`.mg-rung h2 a`) have no underline until hovered, so they don't look like links. This is acceptable for heading links, but a later polish pass could add a subtle cue.
- A gated rung at or below 30 says "A parent can check this rung." That is correct, but the condition (affirming the gate) is stated once in "How to use it" rather than on each gated rung.
- The FOR-JORDAN #563 draft cites ux-design version 2.0.0 (PR #625). The guide shows 1.0.0 until #625 merges. The two PRs don't conflict.
