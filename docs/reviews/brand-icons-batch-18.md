# Independent Review: icons batch 18

Reviewed Sun 20 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-18` at `2800234`, compared with `origin/main`: 3 changed icons (`cello`, `tide-pooling`, `hair-braiding`) and `brand/sheets/batch-18.png`. Checked against `brand/ICONS.md` and each ladder's `scope`. Rendered and viewed at 64 px and 24 px beside the old versions, beside likely lookalikes, at 24 px enlarged, and against all 635 icons in `icons/`. Padding measured from a rendered image with stroke included. `node tools/check.mjs` passes. No web use.

## Verdict: PASS WITH FIXES

All three follow the style rules, but each needs one change. None should be reverted: the cello and tide pooling icons already beat the old ones, and hair braiding needs a new drawing, not the old one back.

## Required fixes

Each replacement goes after the unchanged `<title>`. Each was rendered at 64 px and 24 px beside its lookalikes and keeps at least 3.9 units of padding. The drawer may solve it another way.

1. **hair-braiding: the braids are not braided.** Each braid is two separate ovals, which read as beads or bobbles. At 24 px they blur into grey blocks with green feet beside a blank face, so the picture says "child with pigtails". The ladder is about braiding itself, in many styles and for every kind of hair, and one center-parted pigtail look is a narrow stand-in. The old icon did show strands crossing but was a dark knot at 24 px. Draw one large braid with three open crossings and a green tie:
   `<path d="M13 5c0 5 5 8 11 10.5C30 13 35 10 35 5M13 11c-3 6 3 10.5 11 13.5 8-3 14-7.5 11-13.5M13.5 20.5c-2 6 3.5 9.5 10.5 12.5 7-3 12.5-6.5 10.5-12.5"/><rect x="18" y="33" width="12" height="4.5" rx="2.25" stroke="#0B7A53"/><path d="M21 37.5l-2.5 5.5M27 37.5l2.5 5.5"/>`
2. **tide-pooling: the claws are not claws, and the picture sits low.** Each claw is a flat bar across the end of the arm, so it reads as an arrowhead or a hammer. There are 12.8 units of space above and 4.8 below. Open the claws upward into pincers, which also fills the space:
   `<g stroke="#0B7A53"><path d="M14 23c0-4.5 4.5-7 10-7s10 2.5 10 7-4.5 7-10 7-10-2.5-10-7z"/><path d="M21 16v-4M27 16v-4M14.5 20C11 19 9 16.5 9 13.5M33.5 20c3.5-1 5.5-3.5 5.5-6.5M5.5 8c-.5 3.5 1 5.5 3.5 5.5S13 11.5 12.5 8M35.5 8c-.5 3.5 1 5.5 3.5 5.5S43 11.5 42.5 8M14.5 26l-6 3M33.5 26l6 3"/></g><path d="M5.5 39q4.625-4 9.25 0t9.25 0 9.25 0 9.25 0"/>`
3. **cello: the bow stops in the middle of the body.** It looks like a stick poked into the cello, and the picture leans right (8.8 units of space on the left, 3.9 on the right). Center the cello and carry the bow right across, as the old icon did. Keep the new scroll and body:
   `<path d="M22 22.5V8.5c0-4 5-4 5-0.8 0 1.8-2 2-2.5 1"/><path d="M22 17c-5 0-8 2-8 5.5 0 2.8 2.5 3.4 2.5 5.5S12 31 12 34.5C12 38.5 16.5 40 22 40s10-1.5 10-5.5c0-3.5-4.5-4.4-4.5-6.5s2.5-2.7 2.5-5.5c0-3.5-3-5.5-8-5.5z"/><path d="M22 40v3"/><path stroke="#0B7A53" d="M6 33.5L42 22"/>`

Re-render `brand/sheets/batch-18.png` after the fixes.

## Icons

**Style (all 3).** Correct viewBox, stroke width, caps and joins; only `#14181F` and `#0B7A53`; no fills or text. One green idea each (the bow, the crab, the hair ties). Every `<title>` matches the ladder `name`. Nothing off-limits.

| Icon | Smallest padding | Better than the old one? | Result |
|---|---|---|---|
| cello | 3.4 | Yes. The curled scroll and wider lower body look more like a cello than the old pin head did. | **Fix 3.** |
| tide-pooling | 4.3 | Yes, clearly. The old pool read as a bucket or a horned animal with a star. A crab over a wave is what a child would draw. | **Fix 2.** |
| hair-braiding | 4.8 | Not yet. Cleaner at 24 px, but it loses the braid. | **Fix 1.** |

**Lookalikes.** None of the three, as drawn or as suggested, is confusable with another icon.

- **cello:** Violin and Strings has its bow standing beside it; Guitar, Electric Guitar and Instrument Making and Repair have no crossing bow.
- **tide-pooling:** the only crab in the set. Insect Study is an ink beetle; Marine Biology is a whale tail; Oceanography is a buoy.
- **hair-braiding (suggested):** Military Service has straight chevrons pointing up under a star; Cosmetology is a comb through hair; Friendship Bracelets is a wide band; Bioinformatics is a helix in braces.

The sheet is byte-identical to a fresh render of the three SVGs. The `brand/ICON-MAP.csv` rows for all three are correct and need no change.

## Watch items (not blocking)

- **The suggested geometry is this reviewer's own.** A re-check can confirm it was applied correctly, but it will not be an independent review of the design.
- **tide-pooling** shows a wave, not a pool. The crab carries the idea, and Marine Biology and Oceanography use waves too; do not add another sea creature in green over a wave.
- **cello** is still fine-lined at 24 px, where the scroll becomes a small dark hook. The bow and body carry it.

## Re-check

All three fixes were applied with the reviewer's geometry unchanged, and `brand/sheets/batch-18.png` was rendered again. Because the reviewer drew the replacements, the Brand thread (which did not) looked at them at 64 px and 24 px beside Violin and Strings, Embroidery, Genetics and Molecular Biology, and Forestry. Each one reads and none is confusable. This is a second look by the thread that owns the batch, not a fresh independent review.

**Verdict after fixes: PASS.**
