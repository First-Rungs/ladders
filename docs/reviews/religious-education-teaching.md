# Review: Religious Education Teaching 1.0.0 (skill ladder `religious-education-teaching`, new draft, unpaid callings U15)

Reviewed 7 Dec 2026 by the Callings A Independent Review run (did not write the draft). PR https://github.com/First-Rungs/ladders/pull/823, branch `callings-a/religious-education-teaching`. Precedents: Faith Leadership and Ministry (docs/reviews/religious-ministry.md), Teaching.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` "All checks passed" after the fixes; CI `checks` is the record.
2. **Format.** Skill ladder, five named rungs, order 1 to 5; 4 to 5 can-dos per rung (21 in all), head, hands and heart on every rung; IDs `religious-education-teaching-<order>-<facet>-<n>`; mentor checks throughout; 3+ kinds of ways to learn. Every can-do starts with "Can"; no ages, percentages, points or "kid"/"kids".
3. **Calibration (ruling 8b).** Rung 5 designs and leads training for a program's volunteer teachers and coaches them to the program's standard: a master practitioner who trains others. Rungs 1 and 2 are open to a young person (classroom aide; teaching with an adult teacher in charge). Counts toward Faith Leadership and Ministry 30 and 50 and Teaching 30.
4. **Neutrality.** The ladder judges how well and how safely the learner teaches, never what is taught; traditions are named as examples side by side (USCCB catechesis, the Jewish Education Project, ISNA, the Church of Jesus Christ of Latter-day Saints' teaching manual). No Patrol Family words; no founding-supporter mention.
5. **Sources.** All eleven URLs return 200 with browser headers (USCCB, Jewish Education Project, ISNA, churchofjesuschrist.org, MinistrySafe, Darkness to Light, Child Welfare Information Gateway, Open Library works).
6. **Originality.** Can-dos are in First Rungs' own words; lesson-structure terms are general teaching vocabulary.
7. **Automation check.** 5-head-2 sets rules for AI lesson help, with content checked by the community's leaders and children's information kept out.
8. **Safety tiers.** 1-hands-1 matches the ratified Teaching and Tutoring gate as Faith Leadership rung 30 applies it. 2-hands-1 was labelled "the ratified Teaching and Tutoring gate" but adds terms for adult teachers (the program's screening, a second screened adult present or within sight), which the ratified gate does not hold. 3-hands-1 (teaching a term) carried no entry ("follows the rung 2 gate"), against the rule to gate the can-do that does the risky thing. 4-hands-1 follows the held Faith Leadership 90 safeguarding gate. Fixed (below).
9. **Catalog, FOR-JORDAN, QUEUE, LOG.** catalog.csv row (skill, Leadership & service); `api/_ladders.js` lists the id; icon shares Faith Leadership and Ministry's. U15 ticked; one LOG line.

## Fixes made
- 2-hands-1: now says it follows the ratified gate with adult-teacher terms added and held for Jordan (entry and Safety section).
- 3-hands-1: added a Safety Gate with the 2-hands-1 terms, in the entry and the Safety section.
- ops/FOR-JORDAN.md: the item now lists the adult-teacher terms (2-hands-1, 3-hands-1) as held, with options and a recommendation, beside the rung 4 gate that waits on the Faith Leadership 90 ruling.

## Held for Jordan
Adult-teacher gate terms on 2-hands-1 and 3-hands-1; 4-hands-1 with the Faith Leadership 90 gate (ops/FOR-JORDAN.md, Safety Gates).

## Web use
11 link checks; no page reads.
