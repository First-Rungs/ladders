# Review: Foundation ladders category first (site change)

Reviewed by the Independent Review (a separate agent that did not write the change). Branch `site/foundations`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `node site/build.mjs` and `npm test` (237 pass, 0 fail).
2. **Homepage (390 and 1280).** 13 category tiles; Foundation ladders first, linking to /ladders/#foundations.
3. **/ladders.** Jump nav and sections start with Foundation ladders, holding the six cards in the requested order.
4. **Counts.** The six copies carry `data-dup` and are left out of every count: `?kind=field` reports 196, `?kind=skill` reports 287 and hides the section, `?q=writing` and `?q=finance&kind=field` count each ladder once, an empty search hides the section.
5. **Ids, voice, tokens.** No duplicate ids, no page errors, plain voice, tokens only.

## Fixes applied
- The category was named "Foundations", the same as the 0 to 50 zone label on every track below it: renamed "Foundation ladders" (slug kept).
- The /ladders lede counted 12 categories while 13 sections showed: it now says the foundation ladders come first and also appear in their own categories.
- The app's category list leaves the tile out on purpose: comment updated.
- The hint said "Every career draws on these": now "The field ladders that career pages draw on."

## Open
- No family icon yet: the tile uses the plain ladder icon.
- The six ids are listed in site/build.mjs only. When the career pages land, both should read one catalog list.
