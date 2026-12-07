# Review: First Rungs Facebook group link (branch site/facebook-group, PR #896)

Independent review, 7 Dec 2026. Result: **pass**, merged.

Jordan supplied the group link on 7 Dec 2026 and asked for it on the site, so this change is not held for him.

## Checked
- **URL:** exactly `https://www.facebook.com/groups/1682104017051578`, set once (`FACEBOOK_GROUP` in site/build.mjs) and used in all three places. Every link has `rel="noopener"`.
- **Footer:** an icon-only link on every page, with `aria-label` and `title` "First Rungs Facebook group". The SVG is `aria-hidden`.
- **/contribute/:** "Join the Facebook group" in *More ways to help*, right after *Nominate an expert*.
- **/contribute/connectors/:** a "Join the Facebook group" help line under the expert calls to action.
- **Icon and tokens:** new `icons/ui/facebook.svg` uses only `#14181F` ink, so the build swaps it to `currentColor`. It is listed in brand/UI-ICONS.csv and documented in brand/ICONS.md as the set's one third-party mark. The footer button uses the theme toggle's tokens (size, hairline border, pill radius, hover border, motion) with no raw values.
- **Layout:** screenshots at 375 and 1100 px, in light and dark, for the footer, /contribute/ and /contribute/connectors/. The icon matches the footer in both schemes, and the help lines line up with the rows around them. No page scrolls sideways (scrollWidth 375 and 1100).
- **Scope:** no Patrol Family wording or links in the diff. LinkedIn is left out because no First Rungs LinkedIn page exists yet.
- **Checks:** `node site/build.mjs`, `npm test`, `npm run check` and `npm run check:tokens` pass locally, and CI `checks` is green.

## Fixed on the branch
- ops/LOG.md: removed "Held for Jordan (site change)". The line now records that Jordan supplied the link and that the change merged after review.
- ops/FOR-JORDAN.md: the "resolved" hold note now says the work is done, #376 is closed as superseded, and there is nothing to do.

## Follow-up
- Closed #376 (branch site/social-links) as superseded by #896.
