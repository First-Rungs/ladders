# Review: Caring for a Child with Special Health Care Needs 1.0.0 (skill ladder `special-needs-caregiving`, new draft, unpaid callings U14)

Reviewed 7 Dec 2026 by the Callings A Independent Review run (did not write the draft). PR https://github.com/First-Rungs/ladders/pull/821, branch `callings-a/special-needs-caregiving`. Precedents: Family Caregiving, Parenting.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` "All checks passed" after the fixes; CI `checks` is the record.
2. **Format.** Skill ladder, five named rungs, order 1 to 5; 4 to 5 can-dos per rung (21 in all), head, hands and heart on every rung; IDs `special-needs-caregiving-<order>-<facet>-<n>`; mentor checks throughout; 3+ kinds of ways to learn. Every can-do starts with "Can"; no ages, percentages, points or "kid"/"kids".
3. **Calibration (ruling 8b).** Rung 5 supports matched families as a trained support parent, leads family workshops and trains new support parents and family leaders: a master practitioner who trains others. Rungs 1 and 2 are open to a young person (including a sibling or classmate; helping with a sibling's care). Counts toward Family Caregiving 50 and 70 and Parenting 60.
4. **Content and neutrality.** Disability-affirming, the child's own voice at the center (2-heart-1, 4-hands-2, 5-heart-1); IDEA and Section 504 named and pointed to the Parent Centers, never interpreted; no medical, legal or educational advice. No Patrol Family words; no founding-supporter mention.
5. **Sources.** Family Voices, Parent Center Hub (find your center, IEP overview), AAP medical home, Sibling Support Project (Sibshops), Parent to Parent USA, HealthyChildren, Understood, Penguin Random House and Open Library resolve. HRSA's MCHB page refuses automated readers and is marked unverified; it now supports only the federal definition in the scope.
6. **Originality.** Can-dos are in First Rungs' own words.
7. **Automation check.** 5-head-2 sets rules for AI tools and apps holding children's health and school information.
8. **Safety tiers.** 3-hands-2 (clinical care tasks at home) is a new gate, held. 2-hands-2 (staying with a sibling) adapts the approved Parenting 50 and Family Caregiving 30 gates and adds a clinical-task line, held. 5-hands-1 follows the approved Parenting 80 and Family Caregiving 80 gates. Note on 2-hands-1. 5-hands-2 (training support parents) carries no entry, matching Family Caregiving 90 and 100.
9. **Catalog, FOR-JORDAN, QUEUE, LOG.** catalog.csv row (skill, Family & home); `api/_ladders.js` lists the id; icon shares Family Caregiving's. One FOR-JORDAN item with options and a recommendation; U14 ticked; one LOG line.

## Fixes made
- why_it_matters: "About one in four children ... has a special health care need" had no opened source (the HRSA page was unverified, and federal survey figures are nearer one in five); now "Millions of children ... have a special health care need". The HRSA source line now supports only the definition.
- 2-hands-2 gate: removed an internal reference to "the research row" from public text; it now says the clinical-task line is added and held for Jordan.

## Held for Jordan
One new Safety Gate (3-hands-2) and one added line (2-hands-2) (ops/FOR-JORDAN.md, Safety Gates).

## Web use
14 link checks; no page reads.
