# Review: index tidy (PR #783, site/index-tidy)

Independent review, 6 Dec 2026. Verdict: PASS.

Scope (per Jordan's ruling, 6 Dec 10:32):
- Draft notes removed from the listing pages only: the /careers/ "Preview" banner, "(preview)" in its title and "draft" in its description, and the per-column "Draft" tag in the /compare/ table. /ladders/ had no banner. Ladder, rung and career pages still carry their Draft status lines and banners (checked in the built site).
- Intros cut to one sentence each on /ladders/ and /careers/.
- "Compare ladders side by side" button on /ladders/ links to /compare/?kind=ladders, which loads and lists field ladders first.

Diff touches only site/build.mjs, site/careers.mjs, site/public/js/compare.js and ops/LOG.md; nothing unrelated. The BLS claim in the /careers/ intro is backed by catalog/career-data.csv. No Patrol Family branding and no hero change.

Layout: /ladders/, /careers/ and /compare/ at 375 and 1100 px, no horizontal overflow; button and intro read cleanly.

Tests: npm run check passes; node site/build.mjs builds. The full npm test run on this shared machine failed 6, then 2, build-spawning tests, each a build child killed by SIGKILL (out of memory from other jobs' builds). The failing files (first-job, social) pass when rerun alone. The failures are environmental, not from this change.
