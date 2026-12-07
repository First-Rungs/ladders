# Review: Youth Group Leadership 1.0.0 (skill ladder `youth-group-leadership`, new draft, unpaid callings U10)

Reviewed 7 Dec 2026 by the Callings A Independent Review run (did not write the draft). PR https://github.com/First-Rungs/ladders/pull/809, branch `callings-a/youth-group-leadership`. Precedents: Mentoring, Coaching and Outdoor Leadership and Guiding.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `node tools/check.mjs` "All checks passed" after the fixes; CI `checks` (npm test, check, site build) is the record, since the shared heavy-command lock was saturated.
2. **Format.** Skill ladder, five named rungs, order 1 to 5; 4 to 5 can-dos per rung (22 in all), head, hands and heart on every rung; IDs `youth-group-leadership-<order>-<facet>-<n>`; a mentor check per can-do; 3+ kinds of ways to learn. Every can-do starts with "Can"; no ages, percentages, points or "kid"/"kids".
3. **Calibration (ruling 8b).** Rung 5 delivers an organization's new-leader training, staffs an advanced course such as Wood Badge and coaches new adult leaders to sign-off: a master practitioner who trains others. Rungs 1 and 2 are open to a young person (a youth office in their own group; a junior leader such as a den chief, 4-H teen leader or counselor-in-training under an adult). Rungs 3 to 5 are adult roles and say a minor is never the adult in charge; no rung is tied to an age. Counts toward Leadership 40 (junior leader) and 55 (leading with real stakes), which fit Leadership's own rungs.
4. **Neutrality.** Scouting America, Girl Scouts, 4-H, Boys & Girls Clubs, camps and faith groups are examples only; the ladder uses "group", "unit" and "club", teaches no doctrine and no single program's method. No Patrol Family words; no founding-supporter mention.
5. **Sources and mappings (spot-checked).** 4-H volunteer page: "over 500,000 volunteers" mentoring members, as the source line says. Den Chief Service Award (web reader): a year of service to a Cub Scout pack helping a den, matching rung 2. Girl Scouts volunteer and Safety Activity Checkpoints pages live. Wood Badge, Guide to Safe Scouting, Safeguarding Youth Training, Venturing (scouting.org) and Stewards of Children (d2l.org) refuse automated readers; the dossier marks them unverified and no can-do rests on their wording. Wood Badge's URL is already used on two other ladders.
6. **Originality.** Can-dos are in First Rungs' own words; no passage follows a source's wording.
7. **Automation check.** 5-head-2 sets rules for AI tools and apps leaders use with young people, keeping messages copied to parents and decisions in person.
8. **Safety tiers.** 2-hands-2 reuses the ratified Outdoor Leadership and Guiding rung 40 gate, adapted from camp to any youth group. 3-hands-1 combines the approved Mentoring 50 and Outdoor Leadership and Guiding 50 terms but adds "two screened adults present at every activity", which no ratified gate carries, so it is a new term (fixed below). 4-hands-2 (overnight camps and trips) is new and held. Head and heart can-dos about rules carry no entries, correctly; 3-hands-2 (keeping an emergency plan and forms) needs none.
9. **Catalog and site data.** catalog.csv row (skill, Leadership & service, parent Leadership); `api/_ladders.js` lists the id; icon shares Leadership's (easy to undo, noted in the PR).
10. **FOR-JORDAN, QUEUE, LOG.** One item under Safety Gates with options and a recommendation; U10 ticked with the PR link; one LOG line.
11. **Links.** 16 URLs curled with a browser user agent: 10 return 200; six 403s are bot blocking on scouting.org, d2l.org and cdc.gov (Den Chief confirmed through the web reader).

## Fixes made
- 3-hands-1: the gate now says the two-adult term is new and held for Jordan, in the safety entry and the Safety section.
- ops/FOR-JORDAN.md: the Youth Group Leadership item now lists two new gates (3-hands-1 two-adult term, 4-hands-2 overnight trips) with the options updated to cover both.

## Follow-ups (do not block a Draft merge)
- A maintainer with a browser should confirm the scouting.org and d2l.org pages in the nightly link check.
- Youth Ministry (U31) should take its youth protection gates from this ladder's rung 3 once Jordan rules.

## Held for Jordan
Two new Safety Gates: 3-hands-1 (two-adult term) and 4-hands-2 (overnight trips) (ops/FOR-JORDAN.md, Safety Gates).

## Web use
1 WebFetch (Den Chief), 1 curl page read (4-H volunteers), 16 link checks.
