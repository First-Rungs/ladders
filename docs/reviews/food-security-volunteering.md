# Review: Food Bank and Meal Service 1.0.0 (skill ladder `food-security-volunteering`, new draft, unpaid callings U28)

Reviewed 7 Dec 2026 by the Callings A Independent Review run (did not write the draft). PR https://github.com/First-Rungs/ladders/pull/865, branch `callings-a/food-security-volunteering`. Precedents: Community Volunteering, Culinary Arts, Food Handling, Disaster Relief Volunteering.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` "All checks passed" after the fix; CI `checks` is the record.
2. **Format.** Skill ladder, five named rungs, order 1 to 5; 3 to 4 can-dos per rung (19 in all), head, hands and heart on every rung; mentor checks; 3+ kinds of ways to learn. Every can-do starts with "Can"; no ages, percentages, points or "kid"/"kids".
3. **Calibration (ruling 8b).** Rung 5 trains volunteers and partner pantry leaders and mentors a new coordinator: a master practitioner who trains others. Rungs 1 and 2 fit a young person (family shifts and food drives; pantry and meal shifts). Counts toward Culinary Arts 20.
4. **Dignity and neutrality.** Respect for people served on every rung (1-heart-1, 2-heart-1, 4-heart-1, 5-heart-1); no benefits advice, pointing to SNAP and TEFAP through FNS. No Patrol Family words; no founding-supporter mention.
5. **Sources.** Feeding America, Meals on Wheels America, USDA FNS (SNAP, TEFAP), ServSafe Food Handler, First Rungs' Food Handling page and Open Library all return 200.
6. **Automation check.** 5-head-2: eligibility never decided by a tool; translations checked by a person.
7. **Safety tiers.** 1-hands-1 carries the ratified Community Volunteering rung 2 gate, but had dropped its never-alone, no-home-visit and no-ride terms (fixed below). 2-hands-1 follows the Culinary Arts rung 15 gate and the volunteering gates. 3-hands-2 (meal delivery: driving and visiting homes) is new and held.
8. **Catalog, FOR-JORDAN, QUEUE, LOG.** catalog.csv row (skill, Food & farming); `api/_ladders.js` lists the id. One FOR-JORDAN item with options and a recommendation; U28 ticked; one LOG line.

## Fixes made
- 1-hands-1: restored the ratified Community Volunteering rung 2 terms (never alone and out of sight with one adult or a person served; no home visits, rides or online contact unless the parent arranges it).

## Held for Jordan
One new Safety Gate: 3-hands-2, meal delivery (ops/FOR-JORDAN.md, Safety Gates).

## Web use
9 link checks; no page reads.
