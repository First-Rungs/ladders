# Review: Motherhood 1.0.0 (skill ladder `becoming-a-mother`, new draft, unpaid callings U9)

Reviewed 7 Dec 2026 by the Callings A Independent Review run (did not write the draft). PR https://github.com/First-Rungs/ladders/pull/808, branch `callings-a/becoming-a-mother`. Precedents: Fatherhood (docs/reviews/becoming-a-father.md) and Parenting (docs/reviews/parenting.md).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** CI `checks` run on the branch (npm test, npm run check and the site build); local runs queued behind the machine's heavy-command lock, so CI is the record.
2. **Format.** Skill ladder, five named rungs with `order` 1 to 5; 5 to 6 can-dos per rung (28 in all), head, hands and heart on every rung; IDs `becoming-a-mother-<order>-<facet>-<n>` per the skill-ladder ruling; a mentor check per can-do, repeated under "How a mentor checks it"; 3+ kinds of ways to learn on every rung. Every can-do starts with "Can"; no ages, percentages, points or "kid"/"kids". Required headings present.
3. **Calibration (ruling 8b).** Rung 5 leads a new-mothers program as its developer designed it and trains facilitators to the program's standard (Northwestern's Mothers and Babies Facilitator Certificate and Trainer role): a master practitioner who trains others. Rungs 1 and 2 are open to a young person (helping with a baby in the family with a parent beside them; a few hours alone with a newborn after a class and a pediatric CPR certificate). No rung is tied to an age. Counts toward Parenting 10, 25, 50, 70 and 80, as Fatherhood does; the rungs line up with Babysitting (Trusted Sitter) and First Aid.
4. **Neutrality and inclusion.** Every family form is named in the scope; no way of feeding is ranked (2-head-3, 4-heart-1, 5-heart-1); no parent role is ranked above another; pregnancy, birth and feeding problems are left to clinicians, with medical and wellbeing notes at 2-head-3, 3-head-2 and 3-heart-2. La Leche League is one route among several at rung 4, with its own prerequisites stated as LLL's.
5. **Sources and credential mappings (spot-checked).** Mothers and Babies training page: introduction, live training, a first year of delivery with monthly consultation, the Facilitator Certificate, eligibility to be trained as a Trainer "to train others in their program", certificates valid three years; matches the crosswalk and rung 5. LLL USA leader page: prerequisites include personal breastfeeding experience and support for LLL's philosophy; accreditation through reading, observing meetings, workshops and talking with Leaders; matches the rung 4 note. WIC peer counseling page live. No ratings are claimed from the California Evidence-Based Clearinghouse (only its home page is linked).
6. **Originality.** Text compared against the Mothers and Babies training page and the LLL leader page: no closely reworded passages; the only shared phrases are program and credential names.
7. **Automation check.** 5-head-2 sets rules for AI tools and apps used with new mothers and keeps clinicians and trained facilitators deciding; the rest is hands-on care and human support.
8. **Safety tiers.** Gates only on hands can-dos with a baby or other families: 2-hands-1 (Parenting 25), 3-hands-1 and 3-hands-2 (Parenting 50), 4-hands-1 (Parenting 70), 4-hands-2 (Parenting 70 terms, practice doll only) and 5-hands-1 (Parenting 80 plus Fatherhood's held added line). Notes on 1-hands-2, 2-head-3, 3-head-2 and 3-heart-2. Reused gate texts compared word by word with Fatherhood and Parenting: one ratified sentence was missing (fixed below).
9. **Catalog and site data.** catalog.csv row (skill, Family & home, parent Parenting) in the Fatherhood form; `api/_ladders.js` lists the id; icon reuses Parenting's (easy to undo, noted in the PR). Skill ladders need no breadth or interest rows.
10. **FOR-JORDAN, QUEUE, LOG.** One added item under Safety Gates, with options and a recommendation, tied to Fatherhood's held decision; no other item changed. U9 ticked with the PR link; one LOG line.
11. **Links.** All 24 URLs curled with a browser user agent: 21 return 200; three 403s are bot blocking (cdc.gov, used on many ladders; cebc4cw.org, used on six other ladders; firstrungs.org's own Babysitting page).
12. **Neutrality from Patrol Family.** No Patrol Family words, no founding-supporter mention.

## Fixes made
- 4-hands-1: restored the ratified Parenting rung 70 sentence "The program, state law and the employer set the minimum staff age.", which the draft had dropped (Fatherhood rung 4 keeps it).

## Follow-ups (do not block a Draft merge)
- If Jordan rules Fatherhood 4-hands-2 differently, align Motherhood 4-hands-2 (FOR-JORDAN item says so).
- A maintainer may want Motherhood's own icon later; it shares Parenting's for now.

## Held for Jordan
4-hands-2 and the added line in 5-hands-1 follow Fatherhood's held gate decision (ops/FOR-JORDAN.md, Safety Gates).

## Web use
3 curl reads of primary pages (Mothers and Babies training, LLL leader page, link list) and 24 link checks.
