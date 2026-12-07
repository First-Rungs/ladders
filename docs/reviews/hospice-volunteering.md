# Review: Hospice and End-of-Life Volunteering 1.0.0 (skill ladder `hospice-volunteering`, new draft, unpaid callings U22)

Reviewed 7 Dec 2026 by the Callings A Independent Review run (did not write the draft). PR https://github.com/First-Rungs/ladders/pull/856, branch `callings-a/hospice-volunteering`. Precedents: Family Caregiving, Gerontology, Dementia Caregiving.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` "All checks passed" after the fixes; CI `checks` is the record.
2. **Format.** Skill ladder, five named rungs, order 1 to 5; 3 to 5 can-dos per rung (20 in all), head, hands and heart on every rung; mentor checks; 3+ kinds of ways to learn. Every can-do starts with "Can"; no ages, percentages, points or "kid"/"kids".
3. **Calibration (ruling 8b).** Rung 5 leads hospice volunteer training with the coordinator and mentors new volunteers through first assignments: a master practitioner who trains others. Rungs 1 and 2 fit a young person (grief awareness; visiting through a program). Counts toward Family Caregiving 60 and 70.
4. **Content and neutrality.** Volunteers give no medical or personal care beyond the hospice's training and never give medicines; every faith and none respected, and 5-heart-1 corrects pushing beliefs. Medicare's volunteer rule (42 CFR 418.78) cited from eCFR. No Patrol Family words; no founding-supporter mention.
5. **Sources.** eCFR 418.78, NIA end of life, Alliance for Care at Home, CaringInfo, INELDA, Dougy Center, We Honor Veterans and Open Library (after retries) resolve.
6. **Automation check.** 5-head-2 keeps patients' information out of AI tools and keeps a person's presence and a nurse's judgment.
7. **Safety tiers.** 2-hands-1 follows the approved Gerontology rung 50 gate for visiting; 3-hands-1, 4-hands-1 and 5-hands-2 follow the approved Family Caregiving rung 70 gate; 4-hands-2 is the Family Caregiving rung 70 group gate; a wellbeing note on 1-heart-1. Compared with the approved texts: 4-hands-2 had dropped "at every meeting", and 3-hands-1 (home visits) lacked the approved Gerontology rung 50 ruling that minors visit homes only in pairs or with staff. Fixed (below). No new gates, so no FOR-JORDAN item.
8. **Catalog, QUEUE, LOG.** catalog.csv row (skill, Health & care); `api/_ladders.js` lists the id. U22 ticked; one LOG line.

## Fixes made
- 4-hands-2: restored "with a trained leader present at every meeting" (entry and Safety section).
- 3-hands-1: added the approved Gerontology rung 50 term, a minor visits homes only in pairs or with staff (entry and Safety section).

## Held for Jordan
Nothing.

## Web use
9 link checks plus Open Library retries; no page reads.
