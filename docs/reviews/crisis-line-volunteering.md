# Review: Crisis Line Volunteering 1.0.0 (skill ladder `crisis-line-volunteering`, new draft, unpaid callings U23)

Reviewed 7 Dec 2026 by the Callings A Independent Review run (did not write the draft). PR https://github.com/First-Rungs/ladders/pull/857, branch `callings-a/crisis-line-volunteering`. Precedents: Mentoring, Psychology, First Aid.

**Verdict: PASS**

## Checks
1. **Build and checks.** `node tools/check.mjs` "All checks passed"; CI `checks` is the record.
2. **Format.** Skill ladder, five named rungs, order 1 to 5; 3 to 5 can-dos per rung (19 in all), head, hands and heart on every rung; mentor checks; 3+ kinds of ways to learn. Every can-do starts with "Can"; no ages, percentages, points or "kid"/"kids".
3. **Calibration (ruling 8b).** Rung 5 teaches Mental Health First Aid as a certified instructor or leads a crisis service's volunteer training and coaches counselors on shift: a master practitioner who trains others. Rungs 1 and 2 are mental health literacy and peer support open to a young person (teen Mental Health First Aid, Sources of Strength-style peer activity under an adult advisor); crisis-line roles are adults only, as services require.
4. **Content.** Signs of suicide risk and how to reach 988 or emergency services; breaking a friend's secret when a life may be at risk (1-heart-1); peer helpers are not counselors (2-heart-1 note); volunteers work only inside a service and never diagnose or treat. No clinical advice. No Patrol Family words; no founding-supporter mention.
5. **Sources.** 988 Lifeline, Crisis Text Line volunteer page, Mental Health First Aid (main, teens, instructor), QPR Institute, Sources of Strength, NIMH suicide prevention and Open Library all return 200.
6. **Automation check.** 5-head-2: no person in crisis is left to a bot; conversations stay private; AI help to volunteers is checked against protocol.
7. **Safety tiers.** Notes on 1-heart-1 and 2-heart-1. 4-hands-1 (crisis conversations) and 5-hands-2 (supervising live conversations) are gates although contact is remote; the tier rule puts online-only contact under notes, but the packet says to choose gate when unsure with serious risk, and the FOR-JORDAN item lays out exactly that choice with options. Agreed.
8. **Catalog, FOR-JORDAN, QUEUE, LOG.** catalog.csv row (skill, Health & care); `api/_ladders.js` lists the id. counts_toward is empty because Counseling and Social Work is catalogued but not drafted; the queue line says so. U23 ticked; one LOG line.

## Fixes made
None.

## Follow-ups (do not block a Draft merge)
- When Counseling and Social Work is drafted, add counts_toward from this ladder.

## Held for Jordan
Two new Safety Gates: 4-hands-1 and 5-hands-2, and whether remote crisis work is gate or note (ops/FOR-JORDAN.md, Safety Gates).

## Web use
10 link checks; no page reads.
