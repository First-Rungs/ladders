# Review: Personal Safety and Crime Prevention 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/personal-safety`, PR #731.

**Verdict: PASS**

## Checks
1. **Format.** Five named rungs, 24 can-dos, head, hands and heart on every rung; IDs `personal-safety-<order>-<facet>-<n>`; every can-do starts with "Can" with a matching Mentor Check. `node tools/check.mjs` passes after merging main.
2. **counts_toward: Security Management 15, not the catalog's Family Life (confirmed right).** Checked can-do by can-do against the live rung files. Security Management 0 (trusted adults, people first, exits and staff, telling straight away), 5 (keys and codes private, lock-up with a parent, answering the door, saying no to a key or code), 10 (actions not looks, describing a scene, calm report plus the emergency number via 1-hands-1 and 3-head-2, facts and "I am not sure") and 15 (four design ideas, checklist survey, rank and do one fix, share without frightening) are all met. Rung 20 fails (kinds of security work, a private officer's limited powers, a career report). Family Life 0 asks for household jobs, putting things away, handwashing, thanks and respect for other families, none of which belong on a personal safety ladder, so Family Life cannot be claimed honestly. The follow-up to change `catalog/catalog.csv` parent_field to `security-management` and add the feeds back-link is filed in the batch file.
3. **Calibration.** Rungs follow the Security Management 0 to 15 sequence and add check-first, online tricks, outing plans and teaching younger children; sound for a short ladder.
4. **Sources (curl).** KidSmartz: teaches responding to situations rather than "stranger danger", and that most abducted children are taken by someone they know. Confirmed; the ladder does not copy its "4 Rules". NetSmartz, CyberTipline, NCPC home tips, CPTED Association, ReportFraud, PBS LearningMedia and the Crime Prevention merit badge page resolve. 911.gov refuses curl: **unverified** by this review (reused from reviewed live ladders).
5. **Originality.** Wording is First Rungs' own; the merit badge is cited as a topic check only.
6. **Safety.** No hands-on risk beyond daily life, so no Safety Gate is right. Five parent notes, each `tier: note`: where to get help (abuse hotline, emergency number, no medical or legal advice), door and home-alone rules, account controls and reporting sexual image requests to the platform, CyberTipline and police, outing limits, and an adult-led survey of the learner's own home only. No can-do has the learner confront, follow, investigate or catch anyone; self-defense is left to its own ladder.
7. **Voice.** "The learner" in the standard, "your child" in parent notes; no kid/kids (outside the proper name KidSmartz), ages, percentages, hype or Patrol Family words.
8. **Icon.** Main already carries a brand icon `icons/personal-safety.svg` and ICON-MAP row from the icons batch (#718); the merge keeps main's icon.

## Fixes made
- Merged main; kept main's icon on the conflict. No content changes needed.
