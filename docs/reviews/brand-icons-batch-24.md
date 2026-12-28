# Independent Review: icons batch 24

Reviewed Sat 26 Dec 2026 by an Independent Review subagent that did not write the change. Branch `brand/icons-batch-24` (PR #1048), compared with `git diff origin/main...HEAD`: 33 edited icons, a new `tools/icon-lint.mjs`, three changed lines in `brand/ICONS.md`, a new `brand/sheets/batch-24.png` and a new top entry in `ops/LOG.md`. Each icon was compared line by line with its `origin/main` version. Both versions were rendered at 64 px and 24 px with `tools/icon-sheet.mjs` and viewed side by side. Retitled icons were checked against `ladders/<id>/ladder.yaml`. Every icon's `<title>` was checked against its ladder's `name:` where a ladder folder exists, and none differ. No web use.

## Verdict: PASS WITH FIXES

All 33 edits are small geometry or attribute changes. Every icon still shows the same thing, and at 64 px and 24 px the old and new sheets look nearly the same. The committed `brand/sheets/batch-24.png` is byte-for-byte the same as the reviewer's render of the 33 icons. `node tools/icon-lint.mjs` reports 640 icons checked, 0 with problems, in about 4.5 s. `npm run check` passes, and `node --test tests/design-system.test.mjs` passes 13 of 13. The reviewer fixed one count in the log entry and made the lint less easy to fool.

## Fixes applied by the reviewer

1. **Log count.** The entry said "24 whose ink came within 1.8 to 2.4 units of the edge" but lists 23 icons. The diff agrees with 23: 23 + 5 + 3 + 2 = 33 edited files. The entry now says 23.
2. **`tools/icon-lint.mjs` false passes.**
   - The color regex `#[0-9a-fA-F]{3,6}\b` never matched an 8-digit color such as `#14181F80`, and it ignored named colors (`red`, `currentColor`). The lint now also reads every `stroke`, `fill`, `color` and `stop-color` value and accepts only `#14181F`, `#0B7A53` and `none`.
   - The dot regex accepted `h1` (a 1-unit dash) as a zero-length dot. It now accepts only `h0`, `h.01` or `h0.01` (and the same for `v`, with an optional minus sign).
   - It now also flags caps or joins that are not round on the `<svg>`, any `style=""` attribute (which would hide a width or color from the attribute checks), and any `opacity` outside `.35` to `.55`.
   - A child element that sets `stroke-width="2.25"` again is no longer reported as a problem.
   - `ROOT` uses `fileURLToPath`, so a checkout path with spaces works.

   The reviewer checked each new rule against a throwaway test icon: `h1` at 3.5, dots at 3, `#14181F80`, `red` and `opacity=".8"` are all reported, while `h.01`/`v.01` dots at 3.5 and an explicit 2.25 line pass. All 640 icons still pass. The `ICONS.md` lint line and the tool's header comment now list round caps and opacity.

## Icons

| Change | Icons | Result |
|---|---|---|
| Ink pulled in from the edge (edge-to-ink gap was 1.8 to 2.4 units, now at least 2.5) | aerospace-engineering (flame), american-sign-language (outer wave), avalanche-safety (small ball), djing (deck narrowed), education-administration (flag), embroidery (needle), esports (cable), genetics-and-molecular-biology (helix shortened), improv (bodies), kayaking (paddle), lab-safety-and-technique (strap), marine-biology, oceanography, paddlesports, rowing, snorkeling (lower wave), negotiation (bubbles), outdoor-leadership-and-guiding (small figure), paper-crafts (scissors), personal-and-household-services (hanger hook), sales (cuffs), skiing (skis), throwing-and-catching (hands) | Same picture; differences are invisible at 24 px. Pass |
| Line widths set to 2.25 | mock-trial (base 3.5), student-government (slot 3.5), tennis-strokes (handle 3.5), tile-and-stone-setting (green cross 3), bicycle-mechanics (spokes 1.5, opacity .55 to .45) | Each still reads. The gavel base and racket handle are a little lighter but still clear. The bicycle spokes are heavier but stay quiet at .45, and the wrench still leads. Pass |
| Dots 3 to 3.5 | drywall-and-plaster, sustainability-and-esg, wind-and-brass | Now the same as the rest of the set. Pass |
| Title is the ladder name | 3d-fabrication ("Digital Fabrication"), wilderness-skills ("Wilderness Skills") | Matches each `ladder.yaml` `name:`. The catalog's parentheticals stay in `catalog/catalog.csv`. 3d-printing and camping share these icons, and the field name suits them. Pass |

**Style.** All 33 use `viewBox="0 0 48 48"`, ink `#14181F`, one green idea in `#0B7A53`, stroke 2.25 (3.5 only on zero-length dots), round caps and joins, `fill="none"`, no text, and opacity between .4 and .55. The negotiation redraw keeps the right bubble closed and mirrored with the left one (traced by hand). No icon became confusable with another: no shape changed, only position or width.

## The tool

It reads only `icons/*.svg` from the checkout. It renders each icon from a `data:` URL on a local canvas in Playwright's Chromium. It loads nothing from the network: no `goto` and no external `href`, and an SVG drawn into an `<img>` cannot fetch anything. It is not wired into `npm run check` or CI, as the log says.

## Wording

The new `ICONS.md` lines are plain and match the page. The 2.5-unit minimum is a clear floor under "about 4 units". The dot rule describes the 9 dot paths in the set accurately. The lint step sits correctly under step 2 of the process. The log entry is accurate after fix 1: 640 files (622 ladder icons, 17 family icons and `ladder.svg`), 728 of 728 covered (matches `brand/ICON-MAP.csv`; all 622 distinct icons exist), the lists match the diff, and the review result has been added. "Patrol" appears only in two existing ladder ids (Civil Air Patrol, Ski Patrol), which this PR does not touch, and in the existing ban list in `VOICE.md`. There are no Patrol Family words, colors or marks.

## Watch items (not blocking)

- **The lint cannot judge what needs a person.** It does not check "one green idea", whether an icon reads at 24 px, or whether two icons are confusable. Those still need a reviewer's eyes, as `ICONS.md` step 3 says.
- **Wiring it in.** At about 4 s, the lint could run in `npm run check` or CI. That is a choice for Site & Repo, not this PR.
- **Dots in relative moves.** The dot check splits only on uppercase `M`. A dot set written with relative `m` moves would be wrongly reported (a false problem, not a false pass). No icon does this today.
