# Review: Mentoring 1.0.0 (field ladder, new draft, unpaid callings U3)

Reviewed 6 Dec 2026 by an Independent Review run (did not write the draft). PR #768, branch `ladder/mentoring`. Precedent: Parenting (docs/reviews/parenting.md).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build.** `npm run check` passes; `node site/build.mjs` builds `/ladders/mentoring/` with eleven rung pages.
2. **Format.** Rungs 0 to 100 by tens, 3 to 5 can-dos per rung with head, hands and heart on each, IDs `mentoring-<rung>-<facet>-<n>`, every can-do starts with "Can", no ages, percentages or points, a mentor check for every can-do, 3+ kinds of ways to learn.
3. **Calibration (ruling 8b).** 100 trains mentor trainers and program leaders, with master's depth or EMCC EIA Master Practitioner standing: a master practitioner who trains others, at any age; the scope note says so and ties no rung to an age. 0 to 40 are open to a young person (learning from elders, showing a younger child, reading buddy, trained peer mentor, a year-long match); 50 and 60 are the volunteer mentor and the skill mentor; 70 to 100 are the profession. EIA levels sit at 80, 90 and 100; the Master Practitioner minimums (seven years, 500 client hours, 40 clients, a contribution to the profession) match EMCC's page.
4. **First job marker.** Rung 70, match support specialist and mentoring program coordinator, `rung-text`: where the calling's own paid support work begins, as the rule and the Coordinator's 9:35 AM decision (Parenting 70) set it.
5. **Can-do quality.** Observable and yes/no. Heart can-dos are real (confidentiality with a duty to report harm at 20, listening at 30, respecting a mentee's family and culture at 40, honest "not yet" at 50, sharing power at 60). Rung 50 and 60 tie mentoring to fair Mentor Checks, which fits the 9:35 AM mentorship ruling (organization-issued mentor credentials; First Rungs runs no matching or background checks); nothing in the ladder has First Rungs match anyone.
6. **Youth protection (verified).** Scouting America: one-on-one contact between adults and youth is prohibited inside and outside Scouting (scouting.org Barriers to Abuse safety moment, read through the web reader), and its Youth Protection director states that all digital contact with youth is copied to a parent or another leader (onscouting.org, 6 Apr 2015, read by curl). MENTOR's Elements, fifth edition (eepm.mentoring.org, read by curl) has sixteen elements including Mentor Screening ("screen mentors for safety and fit"), Mentor Preparation and Training, and Ongoing Caregiver Engagement; the ladder's stage list at 50 and 80 matches. The drafted rung 60 gate allowed one-to-one meetings "in open or observable places" with online contact "on channels the parent knows", and rung 50 deferred wholly to the program; both fell short of no private one-to-one contact and parent-visible communication. Fixed (below). Rungs 20 to 40 already require staff in sight; online contact there is now "where staff or a parent can see it". MENTOR's Elements are recommended practice, so 80 now says "recommend" rather than "require".
7. **Voice.** No "kid"/"kids", idiom or hype; mentees' families and cultures are respected; no family form is assumed.
8. **Originality.** Six-word overlap against EEPM, Search Institute's developmental relationships page, EMCC EIA, BBBS Become a Big and MENTOR's Becoming a Better Mentor: only titles, the program name and Search Institute's five element names, which are cited as its framework.
9. **Links.** Every URL returns 200 to curl. The MENTOR resource page was also read through the web reader (fifth edition, sixteen elements).
10. **Icon.** House style; mentor and a smaller mentee with a green guiding arm. It was nearly identical to the Family Caregiving icon; that icon was redrawn with a cane in #767, so the two now read apart.
11. **Catalog.** catalog.csv (Leadership & service, priority 1), breadth (42, 38), field-interests (SCE, six careers; Residential Advisors added to careers.csv), field-riasec and field-traits rows, `api/_ladders.js`, ICON-MAP.
12. **Safety tiers and gate count.** Drafted: seven gates, all in-person work with people outside the family, which the three-tier rule makes gates; none can be a parent note. But 20, 30 and 40 hands-1 (in an organized program, after its youth protection training, in sight of staff) are the Teaching and Tutoring gate for other people's children in programs that Jordan approved (`ops/ratified/held-safety-gates-2026-12-06.csv`, batch-08), so, as with Parenting's reuse of the Babysitting gates, they are not new. New and held: 50, 60, 70 and 80 hands-1.

## Fixes made (separate commit)
- 50-hands-1: with a minor mentee, no private one-to-one contact beyond what the program's youth protection rules permit with the parent's written agreement; messages copied to a parent or staff.
- 60-hands-1: rewritten to youth protection practice: parent agrees and knows every meeting; no one-to-one private contact (in view of other adults, or a parent or second adult present); every message, call or online session includes or copies a parent; adult mentors complete youth protection training first. The rung 60 example now shows this.
- 20, 30, 40: credited to the ratified Teaching and Tutoring gate; online contact visible to staff or a parent.
- 80: "as MENTOR's Elements recommend and state law requires".
- FOR-JORDAN entry rewritten (four new gates, options revised); dossier, QUEUE and LOG updated.

## Held for Jordan
Four new Safety Gates: 50-hands-1, 60-hands-1, 70-hands-1, 80-hands-1.

## Web use
1 search, 3 web-reader fetches (Scouting America safety moment, MENTOR Elements page, one blocked), 3 curl reads of primary pages, about 45 link checks. Blocked in the web reader: eepm.mentoring.org and onscouting.org (both read by curl instead); scouting.org/health-and-safety/gss/gss01/ did not load.
