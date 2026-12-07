# Independent review: BLS entry rows on career pages and /compare/ (PR #882)

Reviewer: independent reviewer (not the builder). Date: 7 Dec 2026.

## Checked

- Wording: "Typical education to enter", "Work experience needed", "On-the-job training", with values copied verbatim from BLS Employment Projections via catalog/career-data.csv (tests assert this for every value on /compare/).
- Citation: each career tile names BLS Employment Projections; the BLS credit line at the foot of the page and the /compare/ sources note cover the three new rows.
- Hiding: on career pages, experience and training tiles are hidden when BLS says "None"; education always shows; blank values show nothing. On /compare/, experience and training rows are dropped when every column reads "None" (checked: Electrical Trade, Nursing and Software Development drops "Work experience needed").
- Layout at 375 and 1100 px (built locally): airline pilot and accountant career pages and two /compare/ tables; no horizontal page overflow, no page errors. The compare table scrolls inside its own frame at 375 px, as before.
- Tests: tests/careers.test.mjs and tests/compare.test.mjs pass (19).

## Fix made by the reviewer

- Career-page tiles now carry the projection period, matching the Job outlook tile: "(BLS Employment Projections, 2025–35)". Test added.

## Verdict

PASS WITH FIXES. Showing the restored BLS data is coordinator-approved (7 Dec 2026), so it is not held for Jordan. A /compare/ cell that reads "None" shows "None", not a blank.
