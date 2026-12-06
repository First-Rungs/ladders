# Review: Community Volunteering 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/community-volunteering`, PR #736.

**Verdict: PASS WITH FIXES** (merges as Draft; Safety Gates at rungs 2 and 3 held for Jordan)

## Checks
1. **Format.** Four named rungs, 17 can-dos, head, hands and heart on every rung; IDs `community-volunteering-<order>-<facet>-<n>`; every can-do starts with "Can"; 3+ kinds of ways to learn per rung. `node tools/check.mjs` passes after fixes and the merge of main.
2. **counts_toward: Leadership 20 (confirmed).** Leadership 0 (who leads and the goal, do the part, stay to the end) by 1-head-2 and 1-hands-1; 10 (what a leader is for, introduce themselves, "I'll do it") by 3-head-2, 2-hands-2, 2-heart-1; 20 (explain steps to two or three, lead with an adult standing by, go first at the worst part; reason for a busy peer, invite and host a peer they do not know well, invite again after a "no") by 4-hands-2 and 4-hands-1. Rung 30 fails (list an activity's needs, plan and run it for four or more), so 20 is right.
3. **Calibration.** Beside a parent, then finding a trustworthy organization, then a regular volunteer, then bringing others along; sound, and it hands on to Planning a Service Project and Leadership 30.
4. **Sources (curl).** Youth Service America: MLK Day of Service, Global Youth Service Day, grants and tools. Confirmed. Feeding America, Red Cross, 211, VolunteerMatch on Idealist, Points of Light, DoSomething.org and PBS LearningMedia resolve (200). Organizations are named as examples, not endorsed.
5. **Originality.** First Rungs' own words; no organization's youth policy text is reused.
6. **Safety.** Meeting adults outside the family in person is a gate tier, so the rung 2 gate (first shifts, established organization, named coordinator, parent on site until satisfied, never alone and out of sight with one adult or a person served, no rides, home visits or online contact unless the parent arranges it) and the rung 3 gate (shifts without a parent only where the policy allows and named staff are present) are right and new, so held for Jordan as recorded in the batch file and ops/FOR-JORDAN.md. Every entry has a tier.
7. **Voice.** "The learner" throughout; no kid/kids, ages, percentages, hype or Patrol Family words; faith-based service described neutrally.

## Findings and fixes
1. **Care settings under a parent note while the approved Creative Arts Therapy 25 treats the same activity as a Safety Gate (fixed).** The scope includes hospitals and care homes. The rung 3 parent note on 3-heart-1 is replaced by the Creative Arts Therapy rung 25 gate, carried word for word on 2-hands-1 (the first role), with a sentence that a sign-off on either ladder counts. Not a new gate. Dossier, CHANGELOG, batch file and ops/FOR-JORDAN.md entries updated to match.
2. Main already carries a brand icon `icons/community-volunteering.svg` from the icons batch (#718); the merge keeps main's icon.
