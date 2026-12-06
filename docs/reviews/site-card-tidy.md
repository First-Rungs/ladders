# Review: field-card tidy and Draft article banners (site change)

Reviewed by the Independent Review (a separate agent that did not write the change). Pull request #711, branch `site/card-tidy`. Approved by Jordan, 6 Dec 2026.

**Verdict: PASS**

## Checks
1. **Zone words off cards.** `rungBar()` no longer appends `zoneLabels('zones zl')`; the now-unused `.rbar .zl` rule is removed. No other code uses `.zl`. Zone labels remain on the full rung track of each ladder page (`.track .zones`), where they explain the scale.
2. **Counts above the dotted line.** `.fmeta` (rungs, skill ladders counting toward it, Reference) now sits before the rung bar; the bar gets a small bottom margin from a spacing token. Drafter's screenshots at 1100 and 375 show counts then the dotted line, one column at 375, no sideways scroll.
3. **Draft article banners.** The "Source and data" GitHub link is gone; "Offer to review it" (internal link) stays. The chart-data link under the article is unchanged, so the data is still reachable.
4. **Accessibility.** The bar stays `aria-hidden`; the counts are real text read in a sensible order. Colors unchanged (tokens).
5. **Voice.** No new wording.
6. **Build.** Left to the green CI `checks` run (machine short on memory).
