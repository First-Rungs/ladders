# Independent review: founding supporter's logo and tagline on its adopter and app cards

Branch `site/adopter-patrol-family-mark`, PR #900. Reviewed 7 Dec 2026 by an independent reviewer (not the builder).

**Verdict: PASS.** One fix: the ops/LOG.md line said "held for Jordan, not merged". Jordan supplied the logo and tagline himself on 7 Dec at 5:40 PM and wanted them live that night, so the line now records the merge.

## Checks

- **The SVG.** `site/public/orgs/patrol-family-mark.svg` and the built `site/dist/orgs/patrol-family-mark.svg` are byte-identical (`cmp`) to the original 48×48 two-tone mark Jordan supplied. It is not recolored. The card's `<img>` alt is "Patrol Family" (the `logo_alt` falls back to the name), and the SVG's own `aria-label` is "Patrol Family".
- **Legibility.** The mark sits on a 64 px tile in `color.ink.900` (#14181F), a First Rungs neutral, in both themes. In light mode the band is `surface-sunken` and the dark tile carries the cream strokes. In dark mode the tile has an `ink.750` hairline border. Screenshots at 375 and 1100 px in light and dark themes on the home adopters row and /apps/ show all three chevrons clearly in every case.
- **"kids".** It appears only in the quoted `tagline` field of the two entries in community/adopters.yaml and community/apps.yaml. VOICE_ALLOW and tools/ are unchanged. In the built home, /apps/ and /adopt/ pages, the only "kids" is "Raise high-agency kids." on this card.
- **Separation.** The name appears in built HTML only on home, /apps/, /adopt/ (the existing adopters row, "#listed") and /about, as before. The separation test now allows only the logo file that the founding supporter's own entry names. The new `org-logo` tokens reference First Rungs primitives only. Neither Patrol Family color (#E2622A, #F3ECDD) appears in any stylesheet, token or build script, only inside its own SVG.
- **Generic slot.** `orgVisual` in site/build.mjs picks the banner if there is one, then the logo, then the initials band. It is driven by the optional `logo`/`logo_alt` fields, which are documented in both YAML headers. Tests check that a named logo file exists.
- **Layout.** At 375 and 1100 px, scrollWidth equals the viewport on home and /apps/. The card follows the existing horizontal adopters row at 375 px.
- **CI and local.** CI `checks` is green. `npm test` passed 347 tests with 0 failures (under the heavy-command lock), `npm run check` passed, and `node site/build.mjs` built.
