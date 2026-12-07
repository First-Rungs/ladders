# Independent Review: Cleanup A, links and wording (PR #889)

Reviewed Mon 7 Dec 2026 by a reviewer that did not write the change. Branch `cleanup-7dec/links-and-wording`.

## Verdict: PASS WITH FIXES

## Checked
- Field of the week breadcrumb: the separator is now "/", the same as every other breadcrumb built in site/build.mjs; the test is updated to match.
- Graphic Design 1.0.2: a patch version is right (scope wording and a related-ladder id; no rung or can-do changed, no IDs changed). The new scope line acts on follow-up 17 in docs/reviews/ux-design-2-1-0.md and uses the ruled name "UX and UI Design". Every `feeds` id now resolves to a ladder or catalog row.
- "Already done on main" items: claimed against #744 and #756; no change in this PR, so nothing to verify in the diff.
- Voice: formal and plain; no "kid"/"kids"; no Patrol Family wording.

## Fix made on the branch
- Web Development carried the same broken `feeds` id (`user-experience-design`). Now `ux-design`, as Web Development 1.1.1 (patch, changelog entry added). No rung or can-do changed.

## Merge
The PR changes wording visible on the live site (breadcrumb, two ladder scopes and related links), so it is held for Jordan as the builder marked it. It is ready to merge once he approves.
