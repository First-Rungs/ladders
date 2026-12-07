# Review: Pastoral Care and Volunteer Chaplaincy 1.0.0 (skill ladder `pastoral-care-and-chaplaincy`, new draft, unpaid callings U29)

Reviewed 7 Dec 2026 by the Callings A Independent Review run (did not write the draft). PR https://github.com/First-Rungs/ladders/pull/866, branch `callings-a/pastoral-care-and-chaplaincy`. Precedents: Faith Leadership and Ministry, Mentoring, Hospice and End-of-Life Volunteering.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` "All checks passed" after the fix; CI `checks` is the record.
2. **Format.** Skill ladder, five named rungs, order 1 to 5; 3 to 4 can-dos per rung (19 in all), head, hands and heart on every rung; mentor checks; 3+ kinds of ways to learn. Every can-do starts with "Can"; no ages, percentages, points or "kid"/"kids".
3. **Calibration (ruling 8b).** Rung 5 trains lay caregivers or volunteer chaplains, leads their supervision group and matches care receivers, as a Stephen Leader or volunteer chaplaincy coordinator does: a master practitioner who trains others. Rungs 1 and 2 fit a young person (listening; visiting with an adult on a care team). Counts toward Faith Leadership and Ministry 50 and 60; professional chaplaincy (CPE, board certification) stays with that field.
4. **Neutrality.** Serves every faith and none, never presses a belief (1-heart-1, 2-heart-1, 4-hands-2, 5-heart-1); traditions' programs cited side by side (Stephen Ministries, bikur cholim, hospital spiritual care, N-DIN disaster spiritual care). No medical, psychological or legal advice. No Patrol Family words; no founding-supporter mention.
5. **Sources.** ACPE, APC, Spiritual Care Association, Stephen Ministries, Bikur Cholim, N-DIN, FEMA IS-505, 988, Dougy Center and Open Library works return 200 (two Open Library works timed out here; one is already used by Faith Leadership and Ministry rung 70).
6. **Automation check.** 5-head-2: care receivers' information protected; no tool stands in for presence.
7. **Safety tiers.** 2-hands-1, 3-hands-2, 4-hands-1 and 5-hands-1 follow the Faith Leadership and Ministry gates held since 6 Dec and, where one exists, an approved gate (Gerontology 50 visiting; Family Caregiving 70). Note on 1-heart-2. 3-hands-1 (one-to-one care of a person outside the family over months, Stephen Minister style) carried no entry; fixed (below).
8. **Catalog, FOR-JORDAN, QUEUE, LOG.** catalog.csv row (skill, Health & care); `api/_ladders.js` lists the id. U29 ticked; one LOG line.

## Fixes made
- 3-hands-1: added a Safety Gate from the approved Mentoring rung 50 terms (assigned by the program after its screening and training, meeting as it allows, in its supervision group, concerns to the leader at once), with one new term: a minor takes no one-to-one care assignment. Entry, Safety section and the FOR-JORDAN item updated.

## Held for Jordan
The gates that wait on the Faith Leadership and Ministry ruling, and the new minor term on 3-hands-1 (ops/FOR-JORDAN.md, Safety Gates).

## Web use
16 link checks plus Open Library retries; no page reads.
