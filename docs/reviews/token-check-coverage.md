# Review: Token check covers every markup file (PR 595)

Reviewed by the Independent Review (did not write the change). Branch `site/token-check-coverage`.

**Verdict: PASS**

## Checks
1. **Checker logic.** The pattern `style=(?:"([^"]*)"|'([^']*)')` reads both quote styles, and `m[1] ?? m[2]` selects the matching group. Missing files are skipped by `fs.existsSync`. When `checkTokens()` is called with a non-default `buildFile`, the MARKUP list is not scanned, so the call scans only that file, as before. The one difference is that single-quoted style attributes in that file are now scanned too. Pass.
2. **Planted values.** A raw value appended to each file was reported at the right file and line: `#123456` in site/design-system.mjs, `7px` in site/questionnaire.mjs and `13px` in site/app/app.js. The files were restored afterwards. The clean tree passes. Pass.
3. **DESIGN-RULES claim.** MARK_SVG, MOON and SUN in site/build.mjs are drawn in `#14181F` and `#0B7A53`. They reach the page through `themeSvg()` (MARK, `uiIcon` fallbacks, chart figures and icon sets). The favicon, and the app icons built from MARK_SVG, use the raw mark. After `node site/build.mjs`, no inline `<svg>` element in any page under site/dist contains either ink. The hex values that remain in index.html, ladders/welding/40/index.html and app/index.html are the favicon data URI and the token CSS definitions. Pass.
4. **Commands.** `npm test` passes 224 of 224. `npm run check` and `npm run check:tokens` pass.
5. **Voice.** Plain and formal. The LOG entry and the rule contain nothing private. Pass.

## Fixes required
None.
