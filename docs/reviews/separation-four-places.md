# Review: the founding supporter named only in the four ruled places

Reviewed 6 Dec 2026 by an Independent Review run (did not write the change). Pull request #115, branch `coordinator/separation-cleanup`.

**Verdict: PASS**

## Against Jordan's rulings of 5 and 6 Dec 2026
- **README credit line:** unchanged, the only README mention.
- **/about:** Origins paragraph, link and in-kind note removed; Supporters reads "<name>: founding supporter." then "Supporters get credit, never a say in what the ladders contain." Matches the ruling.
- **Homepage adopters and backers row:** organization card from `community/adopters.yaml`; the same card on /adopt/ (the adopters listing the ruling names). Built: present.
- **/apps/:** featured app from `community/apps.yaml`. Built: present.
- Guardrails (`brand/VOICE.md`, `ops/PACKET.md`, `ops/THREADS.md`, `tools/check.mjs`) state the four places without naming the supporter. Banned idiom list unchanged; only the messages say "borrowed idiom".

## Verification
- `node site/build.mjs` (532 ladders): the name appears only in `index.html`, `about/`, `adopt/` and `apps/` of the built site.
- The new test reads the name from the README credit line and walks every text file except `ops/`, `docs/reviews/`, `tests/` and `dist`. Neither excluded folder is published by `site/build.mjs`.
- Tried a fifth mention twice: a link to the supporter's domain in an article, and the name in a second /about sentence. The test failed both times, then passed again once reverted.
- Supporter, adopters and apps tests pass after merging current main; CI `checks` is the full run.

## Notes (no action)
- About 70 review notes and some log lines were reworded to "the founding supporter". They are internal records, so this is housekeeping, not a ruling.
