# Review: Disaster Relief Volunteering 1.0.0 (skill ladder `disaster-relief-volunteering`, new draft, unpaid callings U19)

Reviewed 7 Dec 2026 by the Callings A Independent Review run (did not write the draft). PR https://github.com/First-Rungs/ladders/pull/847, branch `callings-a/disaster-relief-volunteering`. Precedents: Emergency Management, Community Volunteering, CERT.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` "All checks passed" after the fixes; CI `checks` is the record.
2. **Format.** Skill ladder, five named rungs, order 1 to 5; 4 to 5 can-dos per rung (21 in all), head, hands and heart on every rung; IDs `disaster-relief-volunteering-<order>-<facet>-<n>`; mentor checks; 3+ kinds of ways to learn. Every can-do starts with "Can"; no ages, percentages, points or "kid"/"kids".
3. **Calibration (ruling 8b).** Rung 5 leads local response or a shelter and teaches the organization's disaster courses as a certified instructor: a master practitioner who trains others. Rungs 1 and 2 fit a young person within each organization's youth rules. Counts toward Emergency Management 35 (affiliated volunteer) and 50.
4. **Content and neutrality.** Organizations (Red Cross, Medical Reserve Corps, National VOAD members) are examples; nobody self-deploys; medical and mental health care stay with licensed members. 5-heart-1 asks for fair help to everyone, including people who are undocumented. No Patrol Family words; no founding-supporter mention.
5. **Sources.** Red Cross (youth, volunteering, Disaster Action Team), NCTSN Psychological First Aid guide, National VOAD, FEMA IS-288.A and IS-700.B and Open Library resolve; ASPR's MRC page and ready.gov refuse automated readers.
6. **Automation check.** 5-head-2 sets rules for AI tools and apps holding client information.
7. **Safety tiers.** 1-hands-1 was labelled the ratified Community Volunteering rung 2 gate but kept only its first sentences. 2-hands-1 was labelled the ratified Emergency Management rung 35 gate but had dropped its youth protection sentence. The new rung 3 gate's text is about responding to home fires (3-hands-1) but was attached to 3-hands-2 (shelter work), leaving the home-fire can-do ungated. 4-hands-1 (deployment) is new and held. Fixed (below).
8. **Catalog, FOR-JORDAN, QUEUE, LOG.** catalog.csv row (skill, Leadership & service); `api/_ladders.js` lists the id; icon shares Emergency Management's. U19 ticked; one LOG line.

## Fixes made
- 2-hands-1: restored the ratified Emergency Management rung 35 youth protection sentence.
- 1-hands-1: restored the rest of the ratified Community Volunteering rung 2 terms (a parent on site for first shifts; never alone with one adult or a person served; no home visits, rides or online contact unless the parent arranges it).
- Rung 3: moved the new home-fire gate from 3-hands-2 to 3-hands-1, and gave 3-hands-2 (shelter work) the ratified Emergency Management rung 35 terms; Safety section and the FOR-JORDAN item updated to match.

## Follow-ups (do not block a Draft merge)
- 4-hands-2 and 5-hands-1 (supervising and leading shelter or response operations) carry no entries; they are adult roles inside the organization and its rung 3 and 4 gates, but a maintainer may want explicit entries.

## Held for Jordan
Two new Safety Gates: 3-hands-1 (home fires and disaster scenes) and 4-hands-1 (deployment) (ops/FOR-JORDAN.md, Safety Gates).

## Web use
11 link checks; no page reads.
