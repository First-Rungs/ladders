# Review: Conducting icon, conductor figure vs batch-4 baton and note

Reviewed by the Independent Review (a separate agent that did not write the change). Pull request #712, branch `site/conducting-icon`. Icons batch 4 (#718) had already put a baton-and-note drawing on main.

**Verdict: PASS (keep #712's conductor figure)**

## Comparison
Rendered both at 64 px and 24 px beside every music icon (Music Reading, Music Composition, Music Performance, Choir Singing, Voice Singing, Piano) with `tools/icon-sheet.mjs`; sheet at `brand/sheets/conducting-compare.png`.

1. **Reads as conducting.** The figure with a raised baton and a motion arc reads as a person leading. The batch-4 drawing reads at 24 px as a stick or wand beside a note; the green arcs above it are hard to place.
2. **Confusable with other music icons.** Four music icons already use a note (Music Reading, Music Composition, Music Performance, Voice Singing). The batch-4 note adds a fifth. The figure has no note, so it is the only music icon that is a person with a baton.
3. **Style (brand/ICONS.md).** 48 grid, ink line 2.25, round caps, one green element (the baton tip), one secondary element at `.45`, three shapes. Passes.

## Result
`icons/conducting.svg` on main is replaced by the conductor figure. No ICON-MAP change (same file name).
