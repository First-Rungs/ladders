# Independent Review: CI guards for rung-track labels and icon style (#1052)

Reviewed Sun 27 Dec 2026 by an Independent Review subagent that did not write the change. Branch `site/label-icon-guards` at 7e27932, compared with `origin/main` (8716741). It closes the "No CI check for label overlap" follow-up in docs/reviews/track-labels.md. No web use.

## Verdict: PASS WITH FIXES

Two small fixes made on the branch (below). Nothing blocks merging. No built page changes: the PR touches only tools, tests, the CI workflow, package.json scripts and three docs lines.

## What was checked

**Tests and runs.** `node --test tests/icon-lint.test.mjs tests/track-labels.test.mjs`: 7 of 7 pass. `node tools/track-labels.mjs` on the current build: 4,332 track pages, 2,378 distinct layouts, closest rung numbers 5.2 px apart, exit 0, about 15 s. `node tools/icon-lint.mjs`: 640 icons, 0 with problems, about 2 s.

**Does one layout key mean one drawing?** The key is the track's `<ol>` with link attributes blanked, plus whether it sits in a rung page's navigator (`.track.in-nav`) or on a ladder page (`.track`). `--fill`, `--at`, `has-job`, `on`, `near`, `mid`, `minor`, `job` and the "First job" text all live inside the `<ol>`, so they are in the key. Outside the `<ol>`, the zone names are byte-identical on all 4,332 pages, and the track's container differs only between the two contexts the key already separates. Checked empirically: 173 pages (a seeded random sample plus /ladders/automotive-technology/45/, about half with a First job mark, both contexts) opened directly at 320, 375 and 1100 px, then the same `<ol>` swapped into the tool's host page. The `<ol>` box, every visible number, First job mark and zone name had identical left and right edges in all 519 comparisons.

**Does it fail when the rule breaks?** Removing `.track li.near span` from the `sm` rule in site/dist/css/site.css: exit 1, 612 failures (for example "15" and "20" −2.6 px apart at 320 px on /ladders/3d-fabrication/15/). Setting `.zones` letter spacing to .5em at `xs`: zone-name failures at 320 px on both hosts. site.css restored byte for byte (sha256 checked). The zone check is meaningful: zone names are measured once per host page, which is valid because they are the same text on every page.

**Can it pass by checking nothing?** A missing build or fewer than 100 track pages, or no ladder-page or rung-page host, exits 1. But if `measure()`'s selectors stopped matching (for example rung numbers moved from `<span>` to `<b>`), every row came back empty and the step passed, printing "Infinity px apart". Fixed (below).

**Coverage.** `trackOf()` matches every `class="track"` and `class="track in-nav"` on the ladder and rung pages (320 + 4,016 in the build; the tool counts 4,332 pages because 4 of those are on /design-system/, which it does not visit). Careers pages use a different element, not `.track`.

**icon-lint refactor.** The `origin/main` version and the branch version give byte-identical output on all 640 icons, and on ten deliberately broken copies of an icon (wrong viewBox, foreign colour, square caps, style and opacity, stroke width, fill, missing title, text, tight padding, a filled non-script icon). The old version was run from a temporary file in tools/ (it finds icons/ relative to itself); the temporary files were removed. `styleProblems()` is the old loop body unchanged but for `add(n, …)` → `add(…)`. The new tests assert each rule's message on a hand-made good icon, that `mandarin` may be filled, and that every icon in icons/ passes; they import no Playwright, so `npm test` still runs before Playwright is installed.

**CI.** Both steps come after the "Page width" step that runs `npm i --no-save playwright@1.63.0` into the repo's node_modules. `import('playwright')` from tools/ and `createRequire(package.json)('playwright')` both resolve there, the same way tools/page-width.mjs, csp.mjs and a11y.mjs already do. Both modules run their browser code only when run directly, so importing them from tests is safe.

**Docs.** "about 2,400 layouts across 4,300 pages" (2,378 and 4,332) and "closest today: about 5 px at 320 px" (5.2 px) are exact. The ICONS.md and CI comments match what icon-lint checks. "every distinct track on the site" overclaimed slightly (the design-system demos are not checked); fixed.

**Privacy.** No tracking, no third-party requests (the tool serves site/dist on 127.0.0.1 and aborts every other request), no data about children.

## Fixes made

- `tools/track-labels.mjs`: fails when a host page shows other than 3 zone names, or a layout shows fewer than 2 rung numbers (the current rung and an end are always visible), so a selector that stops matching cannot pass silently. Checked: the full run still passes; with the number selector broken it exits 1. The failure heading now says "label problems", since not every failure is a crowded pair.
- brand/DESIGN-RULES.md and docs/SITE-PLAN.md: "every distinct track on the ladder and rung pages".

## Follow-ups (not blocking)

- **Design-system demos.** The four tracks on /design-system/ are not measured. Low risk (they use the same CSS), but a pass over that page would make "every track" true.
- **Cross-row and current-rung checks.** The earlier manual review also checked that the First job mark overlaps no number and that the current rung's number is always visible. Rows are 32 px apart today, so overlap needs a big CSS change; a check for the current number would be one line in `measure()`.
- **icon-lint and PLAYWRIGHT_MODULE.** icon-lint finds Playwright only through node_modules or NODE_PATH, unlike the other Playwright tools; fine in CI, a small inconsistency locally.
