# Review: Law Enforcement 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/law-enforcement`, PR #723.

**Verdict: PASS WITH FIXES** (merges as Draft; seven Safety Gates at rungs 30, 35, 40, 50 and 60 and the weapons ruling held for Jordan)

## Checks
1. **Format.** Fifteen rungs (0, 5 to 40 by fives, then every ten), 68 can-dos, head, hands and heart on every rung; IDs follow the pattern; `workforce_entry` at 60, `who_masters` from O*NET 31.0 (field-traits row present), questionnaire row (RCE), breadth row on main. `node tools/check.mjs` passes after fixes and the merge of main.
2. **Calibration.** 0 to 25 civic and safety foundations; 30 to 50 career study, youth programs, ride-alongs as an observer and hiring readiness; 60 the academy recruit (first paid job; BLS: most agencies require candidates to be at least 21, cadet roles earlier); 70 the state peace officer certification, the base license at the bottom of the 70 to 80 band per the 4 Dec ruling; 80 investigator, CIT and field training officer; 90 sergeant and certified instructor; 100 program evaluation and policy at master's depth. Sound, and consistent with Security Management and Criminal Justice neighbours.
3. **Tactics, force and weapons (checked hardest).** Every can-do, Mentor Check, body section and resource below 60 was read: none teaches tactics, use of force, restraint, vehicle stops or weapon handling. Rungs 30 to 50 name these only to exclude them (30-hands-2, 35-hands-1, 50-hands-2), "even where the program offers them". Rung 60's skills are named, never taught, and gated to certified academies and adult recruits. Resources below 60 are civic, safety and career sources; the Exploring page (which lists pistol shooting) is cited with the exclusion stated.
4. **Ride-alongs and Explorer activities.** 35-hands-1 requires an agency-sponsored program with background-checked advisers, youth protection rules and written permission; 40-hands-1 keeps ride-alongs to the agency's observer rules with signed consent, observe only. Both defer to the program's own rules. Right.
5. **Sources.** Exploring (curl): open to young people who have completed sixth grade through age 20; classroom training, ride-alongs, pistol shooting listed. The draft said "into the early twenties"; corrected. IADLEST Model Standards for POST Administration (curl, revised February 2022): job task analysis, field training, licensing, decertification. Confirmed, but the cited URL returned 404; fixed to the live page. BLS OOH (fetch tool): at least 21, high school diploma, academy subjects, cadets, detectives start as officers. Confirmed. FBI training (fetch tool): 10-week National Academy by nomination of an agency head; 40-hour LEIS aligned with POST requirements in many states. Confirmed. NIJ de-escalation (curl): Louisville randomized trial of ICAT and supervisors not reinforcing training. Confirmed. Other links resolve; 911.gov refuses curl (unverified here, reused from live ladders).
6. **Originality.** First Rungs' own words; the merit badge is a topic check and a credential proposal only; nothing from IADLEST, PERF or the task force report is reused.
7. **Safety tiers.** Seven gates, one parent note, every entry tiered. Meeting adults outside the family, ride-alongs, event work and weapons training are gate-tier hazards, so new gates are right and held.
8. **Voice.** No kid/kids, ages in rung text, hype or Patrol Family words; contested questions judged on fairness, not sides.

## Fixes made
- IADLEST URL corrected in ladder.yaml, rungs 60 and 70 and the dossier.
- Exploring age range in ladder.yaml and the dossier stated as published.
- 40-hands-2 example "a parking area" replaced by "an information table", since the gate keeps posts away from moving traffic.
- Batch file and ops/FOR-JORDAN.md held entries updated with the review.
