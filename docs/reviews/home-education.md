# Review: Home Education 1.0.0 (field ladder, new draft, unpaid callings U4)

Reviewed 6 Dec 2026 by an Independent Review run (did not write the draft). PR #769, branch `ladder/home-education`. Precedent: Parenting (docs/reviews/parenting.md).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build.** `npm run check` passes; `node site/build.mjs` builds `/ladders/home-education/` with eleven rung pages.
2. **Format.** Rungs 0 to 100 by tens, 3 to 5 can-dos per rung with head, hands and heart on each, IDs `home-education-<rung>-<facet>-<n>`, every can-do starts with "Can", no ages, percentages or points, mentor checks for every can-do, 3+ kinds of ways to learn.
3. **Calibration (ruling 8b).** 100 trains home-educating parents and co-op leaders, with master's depth in curriculum, instruction and the science of learning and a record across many learners: a master practitioner who trains others, at any age. 0 to 40 are open to a young person (curiosity, self-directed learning, teaching a younger sibling, a short unit, assisting a co-op class); 50 and 60 are running a year and teaching through high school; 70 to 100 serve other families. A self-directed teen climbs the same rungs, which the scope note says. Neighbours line up with Teaching (classroom work) and Tutoring.
4. **First job marker.** Rung 70, co-op or hybrid program instructor and tutor, `rung-text`: where the calling's own paid support work begins, per the rule and the Coordinator's 9:35 AM decision.
5. **Can-do quality.** Observable and yes/no; heart can-dos are real (persistence at 0, patience at 20, taking feedback at 30, fairness to every child at 40, widening the learner's world at 50, handing the plan to a teenager at 60, respecting other families' beliefs at 70 and 80, honest feedback without judging the choice at 90). Neutral across religious and secular families and across approaches; the ladder never says whether a family should home educate. 60-head-2 points learning differences to professional evaluation with a wellbeing note. 100-head-2 is a sound automation can-do.
6. **State law.** The ladder states that rules vary and never summarizes any state's law. As drafted, rung 50 and ladder.yaml also linked two nonprofit state-law trackers (HSLDA, CRHE); each summarizes state law, so they went beyond "only link the U.S. Department of Education state index". Removed. The ED index (https://www.ed.gov/birth-grade-12-education/education-choice/state-regulation-of-private-and-home-schools) was confirmed through the web reader: "State Regulation of Private and Home Schools", a selector with each state, DC and the territories. It returns 403 to curl (Azure WAF), so the nightly link check may flag it; it is a bot block, not a dead link.
7. **Voice.** No "kid"/"kids", idiom or hype. One example ("their mother") is a single illustration; elsewhere "parent", "family" and "families of different beliefs and approaches".
8. **Originality.** Six-word overlap against NHERI research facts, NCES fast facts and Reading Rockets curriculum pages: only titles and publisher names.
9. **Links.** All URLs return 200 to curl except the ED index (confirmed as above), the Johns Hopkins Homeschool Hub and WestEd (403 bot blocks; the web reader was not available for them, so they are **unverified** in this review). No can-do rests on either.
10. **Icon.** House with an open book in green: house style, distinct from Parenting, Family & home and Teaching.
11. **Catalog.** catalog.csv (Family & home, priority 1), breadth, field-interests, field-riasec and field-traits rows on the six listed careers, `api/_ladders.js`, ICON-MAP.
12. **Safety tiers and gate count.** Drafted: three gates, two notes. All three gates are in-person work with other families' children, which the three-tier rule makes gates. 40-hands-1 (assisting a lead teacher in an organized class with an adult in the room) is the Teaching and Tutoring gate for other people's children in programs that Jordan approved (`ops/ratified/held-safety-gates-2026-12-06.csv`, batch-08), so, as with Parenting's reuse of the Babysitting gates, it is not new. New and held: 70-hands-1, 80-hands-1.

## Fixes made (separate commit)
- Removed the HSLDA and CRHE state-law trackers from rung 50 and ladder.yaml sources; dossier updated.
- 40-hands-1 credited to the ratified Teaching and Tutoring gate.
- FOR-JORDAN entry rewritten (two new gates; option (c) now offers treating 70 as the ratified rung 50 Teaching gate); QUEUE and LOG updated.

## Held for Jordan
Two new Safety Gates: 70-hands-1, 80-hands-1.

## Web use
1 web-reader fetch (ED index), 2 blocked (JHU, WestEd), about 30 curl link checks and 3 curl reads for overlap.
