# Review: Site, one button in two sizes and two styles (PR 624)

Reviewed by the Independent Review (did not write the change). Branch `site/one-button`.

**Verdict: PASS**

## Checks
1. **Build and tests.** `node site/build.mjs` builds 477 ladders and 3826 rung pages. `npm test` 231 pass, 0 fail. `npm run check` passes. `npm run check:tokens` reports "Site CSS uses design tokens only."
2. **App still gets its button rules.** `site/dist/app/index.html` contains `.btn.sm` and `.btn.danger`, so moving them from `app.css` to `styles.css` loses nothing. The welcome screen has no `.btn` (two cards, theme toggle at 44px). After "I'm a parent or caregiver" the "Add a child" primary button renders at 54px, no clipping, `scrollWidth` 390; light and dark, 390 and 1440.
3. **Pages looked at** (390 and 1440, light and dark): `/ladders/welding/40/`, `/contribute/suggest/`, `/questionnaire/`, `/`, `/card/demo/`. `/how-it-works/` has no button. No horizontal overflow anywhere (`scrollWidth` equals the viewport). No clipped text.
   - Regular `.btn` and `button.send` are the same height (54px at 390, 55px at 1440). `.showall` is 44px, the small size. Two sizes, as the rule says.
   - "Show all mentor checks": secondary look, readable, and the pressed state ("Hide all mentor checks", `aria-pressed="true"`) keeps the border and gains the soft accent fill. Dark: text rgb(94,210,158) on rgb(18,42,32), strong contrast.
   - `button.send` in dark is filled and bordered in the same green as the primary link buttons. Disabled is the shared 0.5 opacity (about 2.9:1 blended). Disabled controls are exempt, and this is unchanged by the PR.
4. **Anchor `.btn` text centering.** Measured text box against button box: offset 0.6px at 390 and 1.2px at 1440 (text slightly high). Not visible. `min-height` is only a floor here, because padding already makes the anchors taller than 44px, so no centering trick is needed.
5. **Voice and privacy.** DESIGN-RULES Buttons section and LOG entry are plain; nothing private.

## Notes (not blocking)
- `site/app.css` is left with three empty lines where the three rules were. Delete them.
- The new test checks `.btn`, `button.send` and `.showall` only. `.btn.danger` and `button.btn` are not covered. Fine for now.
