# Independent Review: rung track numbers on phones (#965)

Reviewed Wed 16 Dec 2026 by an Independent Review subagent that did not write the change. Branch `site/track-labels` at df28941, compared with `origin/main` (2cdc0da). It closes the "Crowded labels on rung pages" follow-up in docs/reviews/track-320.md. No web use.

## Verdict: PASS

No fixes needed. Nothing blocks merging.

## What was checked

**The change.** Four files. On rung pages, `rungTrack()` adds `near` to every rung less than 10 away from the current rung (never to the current rung, never on a ladder page, where `current` is undefined). At `sm` and narrower, `.track li.near span` is hidden, next to the existing `.mid` rule. At `xs` and narrower, `.zones` drops its wide letter spacing. `.track li.on span` keeps `display:block!important`, so the current number always wins. Only the `span` labels are hidden: the dots, the links and their `aria-label`s, and the "First job" marker (`em.fj`) are untouched. `.zones` is only used by the rung track, so the `xs` rule reaches nothing else.

**Builds and checks.** `node site/build.mjs` (660 ladders, 5312 rung pages; `api/_ladders.js` unchanged), `npm run check`, `npm run check:tokens`, `node tools/internal-links.mjs` (none broken), `node tools/outbound.mjs` (no third-party requests), `node tools/page-width.mjs` and `node tools/a11y.mjs` (42 pages × 3 views plus 8 rung-track pages at 320 px) all pass. The built CSS carries `@media (max-width: 359px){.zones{letter-spacing:normal}…`, so the `breakpoint.xs` placeholder is replaced. `npm test` was not rerun: this review changed no code.

**Every rung page measured.** With Playwright, every numbered rung page with a track (3,637 pages) at 320, 360 and 375 px: no two visible `.track li > span` labels come within 2 px of each other, the "First job" label overlaps no number, the current rung's number is always visible, no label or marker runs off screen, COMMIT and MASTER never come within 2 px, and no page scrolls sideways. The same script on a build of `origin/main` fails on rungs 15, 45, 55, 65 and 75 in the sample (for example 40/45/50 overlap by 4 px at 320 px and 1.7 px at 375 px on /ladders/automotive-technology/45/, and COMMIT and MASTER are 1.9 px apart at 320 px), so it catches what this change fixes.

**Sample pages, closest gaps.** 3d-fabrication 0, 5, 15, 90, 100 and its ladder page; automotive-technology/45; climbing/55 and entrepreneurship/55; medical-laboratory-science/60, 65 and 70 (65 is its only in-between rung); nursing/65 and the nursing ladder page; aviation-maintenance/75. At 320 px the closest number gap is 5.2 px (80, 90, 100 on rung 90), 8 px elsewhere; at 375 px 9.9 px. COMMIT to MASTER is 8.2 px at 320 px (1.9 px on main) and 29.4 px at 360 and 375 px.

**Desktop unchanged.** At 1100 px, `.rnav` (or `.track` on ladder pages) screenshots of all 15 sample pages are byte-for-byte identical to `origin/main`. Every multiple of 10 plus the current rung shows, as before.

**Look.** Screenshots of `.rnav` at deviceScaleFactor 1 at 320 and 375 px, branch beside main. On rung 45 the track reads 0 20 45 60 80 100; on 55, 0 20 40 55 80 100; on 65, 0 20 40 50 65 80 100; on 5, 5 20 40 … 100. The current number stands alone in ink, as the rule says. The rule uses existing classes and no new colours, sizes or raw px.

**What hiding loses.** Judged acceptable. On rung 5 the "0" end label goes (the rail still starts at a visible dot and "Back · Rung 0" names it). On rung 45 the "50" under the "First job" tick goes; the tick and its label still point at that dot, and "Next · Rung 50" names it. A rung 95 page would lose "100" the same way; none exists yet. Desktop and the ladder page keep every label.

**Accessibility.** Number labels and zone names are `aria-hidden`; the track's `role="group"` label "… rungs, 0 to 100", the `.vh` zone text, and every link's `aria-label` (with "(first job)") are unchanged, so nothing a screen reader hears changes.

**Docs.** The new Design Rules line and the `xs` breakpoint line render on /design-system/. Both match what the CSS does.

**Privacy.** No tracking, no new requests and no data about children.

## Follow-ups (not blocking)

- **Rule wording.** "Desktop shows every multiple of 10" leaves out that desktop also shows the current in-between rung (for example 0 5 10 on rung 5). A few words in brand/DESIGN-RULES.md would make it exact.
- **Rung 90 at 320 px** is the tightest spot left: 80, 90 and 100 sit 5.2 px apart. Fine now; if the label size or track padding grows, recheck it.
- **No CI check for label overlap.** tools/a11y.mjs cannot see it (the labels are `aria-hidden`). A small Playwright check of visible `.track li > span` boxes on the 320 px rung-track pages would guard this rule the way the 320 px axe run guards the dot spacing.
