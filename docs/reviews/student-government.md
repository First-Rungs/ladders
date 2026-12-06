# Review: Student Government 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/student-government`, PR #714.

**Verdict: PASS**

## Checks
1. **Format.** Five named rungs, 27 can-dos, head, hands and heart on every rung; IDs `student-government-<order>-<facet>-<n>`; every can-do starts with "Can" and has a Mentor Check matching the body list. Chain of prerequisites and next is unbroken; the top rung points on to Civics and Government 20 and Leadership 40. `node tools/check.mjs`: all checks passed after merging main.
2. **counts_toward (strict rule, checked can-do by can-do against the live rung files).** Civics and Government 15: every can-do of 0, 5, 10 and 15 is met (1-head-2, 1-hands-1, 1-heart-1, 1-head-3, 4-hands-3, 4-hands-4, 2-head-1, 2-head-2, 3-hands-2, 2-heart-1). Rung 20 fails (three branches, levels of government, own representatives, founding document), so 15 is right. Leadership 30: 0, 10, 20 and 30 met (1-hands-2, 1-head-1, 2-hands-1, 3-hands-3, 4-hands-1, 4-hands-2, 4-head-1, 4-hands-3, 4-heart-1). Rung 40 fails (recurring activity, hard group plan, asking why people came back, newest member's part), so 30 is right.
3. **Calibration.** A short ladder from class votes to a council officer who presents to a school board; sits sensibly below Civics 25 (public meeting) and Leadership 40.
4. **Sources (curl).** NASC About page: oldest and largest organization serving elementary, middle and high school councils; National Council of Excellence listed. Confirmed. Boys State: high school juniors selected by Legion posts, a week running mock governments. Confirmed. Robert's Rules In Brief page resolves (official site title). iCivics, Girls State, USA.gov, Crash Course playlist resolve. YMCA Youth and Government: Cloudflare challenge to curl; **unverified** by this review (drafter opened it).
5. **Originality.** Can-dos are First Rungs' own words; nothing from NASC, the Legion or Robert's Rules is reused.
6. **Safety.** No hands-on risk beyond school life, so no Safety Gate is right. Four parent notes (online campaigning, money held by the adviser, clean-ups with an adult, a parent or adviser at a recorded board meeting), each with `tier: note`.
7. **Voice and neutrality.** "The learner" throughout; no kid/kids, ages, percentages, hype or Patrol Family words. Politically neutral: mentors judge fairness, not sides.
8. **Icon.** Main already carries a brand icon `icons/student-government.svg` and ICON-MAP row from the icons batch (#718); the merge keeps main's icon.

## Fixes made
- Merged main; kept main's icon on the conflict. No content changes needed.
