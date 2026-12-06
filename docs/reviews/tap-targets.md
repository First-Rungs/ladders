# Review: 44px tap area on every small control

Reviewed by the Independent Review (did not write the change). Pull request #605, branch `site/tap-targets`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (225 pass, 0 fail), `npm run check` (all checks passed) and `npm run check:tokens` pass. `node site/build.mjs` builds. Voice is plain; nothing private in the diff, the rule text or the log entry.
2. **Existing `::before` rules.** The selector list does not meet any other `::before` in site/*.css (those sit on `.bars`, `.madeline`, `.steps-track`, `.ladderviz`, `.insttable td`, `.track li .fj`). `.track li .fj::before` is on a child, so it is untouched. `.sortbtn::after` (sort arrow, content "↑") and `.cid::after` still render. `.cid` already had `position:absolute`, so the added `::before` is anchored correctly (computed 44px).
3. **Layout.** Compared the PR build with main at 1440 and 390 for `/`, `/ladders/welding/40/`, `/institutions/`. Page heights are identical and `position:relative` on `.brand` and `.track li a` moves nothing. Some full-page PNGs differ by a few hundred bytes (anti-aliasing); `/ladders/welding/` at both widths and `/institutions/` at 390 are byte-identical.
4. **Dark mode and focus.** Dark-mode screenshots of `/` match main byte for byte. The `::before` has no background, border or outline. Tab focus still draws the 3px solid ring on the visible control.
5. **Click targets at 1440.** Visible center of every checked control (header links, theme toggle, breadcrumbs, chips, track dots, "Show all mentor checks", the `.cid` copy buttons, "How a mentor checks it" summaries, h1/eyebrow links, sort buttons) resolves to itself. 0 mismatches on four pages.

## Finding (must fix)
**Rung-track dots steal each other's clicks at 390px.** Dots are 10px wide at about 15px pitch. Each 44px-wide `::before` covers its neighbours, and later dots paint on top. `elementFromPoint` at the visible center of dot N returns dot N+1 for every dot except the last, on `/ladders/welding/` and `/ladders/welding/40/` (for example `/ladders/welding/0/` resolves to `/ladders/welding/5/`; welding/40 resolves to welding/45). Main has 0 mismatches. A learner who taps the dot they see lands one rung later. At 1440 the pitch is wide enough and nothing overlaps.

**Fix:** take `.track li a` out of the shared `::before` rule and give it a vertical-only area, so neighbours never overlap:
`.track li a::before{width:100%;height:max(100%,var(--size-touch))}` (keep `position:relative`). Update the test list and the DESIGN-RULES sentence: rung-track dots are 44px tall; they cannot be 44px wide at 390px without overlapping. Or, if the width must be met, at narrow widths drop to every labelled rung. Recommend the first.

## Not caused by this change (same on main)
- At 390px the Institutions sort buttons' centers hit the table row, not the button (7 of them). Same on main; leave for a separate fix.
- `.plink` (LinkedIn) at 390px on `/` has its center offscreen/clipped in both builds.

## Note
The ops log says "no change beyond sub-pixel anti-aliasing"; that matches what was seen, but it also should not say all small controls now answer to 44px until the dot fix lands.

## Fix applied

- `.track li a` left the shared rule; it now has its own `::before` 44px tall and as wide as the dot, so neighbouring dots no longer overlap. Test and DESIGN-RULES.md updated.
