# Review: ladder names in sentences (`site/names.mjs`, PR #1098)

Written by the Independent Review (did not write the change), on branch `site/names-in-sentences`, 1 Jan 2027.

**Verdict: PASS WITH FIXES.** The helper is right and now used in every running-text spot; four ladder names still rendered wrongly, and those are fixed on the branch.

## Checks
1. **Logic.** `inSentence` swaps proper phrases out for placeholders, lowercases each other word unless it is an acronym or in `PROPER_WORDS`, then puts the phrases back. It is sound. `lcName` in `site/build.mjs` is used by `draftChip` before its `const` line, but only when the function is called at build time, so there is no TDZ error (the build runs).
2. **All 713 ladder names** (`ladders/*/ladder.yaml`) went through the helper and were read one by one. Before the fixes, four were wrong:
   - `Civil Air Patrol Service` → "civil air patrol service". Civil Air Patrol is an organisation.
   - `Remote Pilot Certificate (Part 107)` → "(part 107)". Part 107 is the name of a rule.
   - `DJing` → "djing".
   - `Model United Nations` → "model United Nations". The activity's name is always capitalised.
   - One word was capitalised when it should not be: `Hiragana and Katakana`. English lowercases these script names mid-sentence (Hangul stays capitalised).
   No other proper noun is missed: no country, people, person or brand is left lowercase, and no common word is kept capitalised.
3. **Fixes (this branch).** Added the phrases `Model United Nations` (it comes before `United Nations` because a shorter phrase inside a longer one must come after it), `Civil Air Patrol`, `Leave No Trace` (a catalog entry that is not yet a ladder) and `Part 107`. Words that start with two or more capitals and then lowercase letters (DJing) are kept. Hiragana and Katakana are removed from `PROPER_WORDS`. Tests are updated to match.
4. **Catalog.** Names in `catalog/catalog.csv` that are not yet ladders do not pass through the helper: coming ladders are only lowercased for the search `data-text`. I checked them anyway; only "Leave No Trace" needed a rule, and it is now covered.
5. **Other lowercasing in `site/*.mjs`.** There are no ladder names left in running text. The remaining `toLowerCase` calls are search keys, slugs and `data-` attributes. Three lines (`build.mjs` ~1105, ~1819–1823) lowercase family names ("Trades & making", "Language & communication"), which hold no proper nouns, so I left them.
6. **Built site** (rebuilt after the fixes: 713 ladders, 5909 rung pages). The pages read: "experts in Russian", "American Sign Language", "Model United Nations", "CPR and AED", "Civil Air Patrol service", "remote pilot certificate (Part 107)", "DJing" and "hiragana and katakana". On the Russian review page: "Know Russian well?", "first rungs of Russian", "Your experience in Russian". `node tools/internal-links.mjs`: 432948 links on 9274 pages, none broken. `node --test tests/names.test.mjs`: 2 of 2 pass. I did not re-run the full `npm test`, because it had already passed (451/0) before the fixes. The fixes touch only `site/names.mjs` and its test.
7. **Playwright** (`/ladders/russian/` and `/ladders/russian/review/`, at 375 px and 1100 px). scrollWidth equals clientWidth at both widths, so there is no horizontal overflow. The banner reads "Draft. Written and checked, but not yet reviewed by named experts in Russian." and the call to action reads "Are you an expert in Russian?"
8. **Privacy.** The change is text only. The diff adds no URL, script, request, tracking or kid data. The one outside request on the page (the Plausible script) is already on `main`.
