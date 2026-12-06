# Review: Ground Transportation Operations 1.0.0 (new skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #551, branch `review/ground-transportation-operations` (draft commit bc3a482).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** The draft was three commits behind origin/main, and `BASE_REF=origin/main npm run check` reported 172 false problems because Small Engine Repair, Forensic Science and Basketball Shooting had landed on main since the draft branched. origin/main was merged in with no conflicts. `node tools/ladder-ids.mjs` left `api/_ladders.js` unchanged, and the catalog keeps every row, including this ladder's one row. After the fixes, `npm test`, `BASE_REF=origin/main npm run check` and `node site/build.mjs` all pass. Against origin/main, the diff touches only the allowed files: the ladder folder, dossier, review, icon, its catalog row and `api/_ladders.js`.
2. **Format.** This is a skill ladder with five named rungs and 26 can-dos (6/6/5/5/4). Every rung has head, hands and heart. Every can-do starts with "Can" and has a mentor check. IDs use the rung order (`ground-transportation-operations-<order>-<facet>-<n>`). The version is 1.0.0 and the status is draft. Every rung has all the required headings. Each rung has three or more kinds of ways to learn, and none is a sponsor. There is no `who_masters` block, which is correct for a skill ladder.
3. **Voice.** There is no "kid" or "kids", no hype, no Patrol Family words, and no ages, percentages or points in rung text. The only dates are in the CHANGELOG, as house style allows.
4. **Originality.** The text is our own words. The NHTSA bus-stop advice and the FMCSA blind-spot tips are paraphrased, with no figures. The Railroading merit badge is cited as an outside program, and its title is never used as ours.

## Points checked hardest
- **`counts_toward` Occupational Safety 25, with Occupational Safety 20 as a prerequisite of rung 4: agreed.** Rung 4 meets each of the five Occupational Safety 25 can-dos one for one, written for this domain:
  - injuries are predictable, and the hazards of a first job (4-head-1)
  - rights, and where to check which jobs are allowed (4-head-2)
  - Safety Data Sheet sections (4-hands-1)
  - asking a supervisor (4-hands-2)
  - saying no and telling an adult (4-heart-1)

  Rungs 0 to 20 of Occupational Safety come in through the named prerequisite, which carries that ladder's own chain. This is the cumulative-rule pattern already merged for RC Cars (Mechanical Engineering 25, with 20 as a prerequisite of rung 4) and Fire Extinguisher Use (Firefighting 25, with 15 as a prerequisite). Safe Driving differs because it named no prerequisite and met no rung, so its empty list was right for that ladder and is not a precedent against this one. OSHA-10 counts toward 30, so the two skills sit consistently below and above each other. Rung 5 sits above 25 in substance but does not meet 30 (no safety project, incident report or risk ranking), so 25 is the honest placement. The fallback, an empty `counts_toward`, is not needed.
- **Forklifts and minors: accurate.** 29 CFR 570.58 (HO 7) names forklifts as high-lift trucks. Its only exceptions cover automatic passenger elevators and riding a freight elevator. It has no apprentice or student-learner exemption. OSHA's Powered Industrial Trucks page states the federal age bar and the training and evaluation duty under 1910.178(l), and it links two sets of sample daily checklists. Rungs 3 to 5 say this correctly and state no age.
- **Driving and minors (HO 2): accurate.** "Close most driving on public roads ... with one narrow exception for limited daytime driving" matches the wording already reviewed on Safe Driving.
- **CDL facts: one error, fixed.** FMCSA issues no CDLs: states issue them, one license comes from the home state, and endorsements cover doubles and triples, tanks, hazardous materials and passengers. All confirmed. ELDT applies to a first Class A or B license, an upgrade from B to A, and a first S, P or H endorsement, and the Training Provider Registry records completion. Confirmed. The error was rung 5's "a licensed CDL holder or instructor beside the learner". 49 CFR 383.25 requires a CDL holder with the proper class and endorsements in the front seat (on a passenger vehicle, directly behind the driver or in the first row behind). It also bars a learner's permit holder from carrying passengers or hazardous materials, or a loaded tank. An instructor without a CDL does not qualify. Fixed on rung 5 and in the dossier. The interstate/intrastate minimum sentence is correct and states no age.
- **Icon.** Rendered at 64 and 24 px beside Automotive Technology, Safe Driving, Railroading, RC Cars and Occupational Safety. The box truck reads clearly at 24 px. It uses two ideas (truck and road), ink stroke 2.25 with round caps, and one green accent (the dashed road). It has a `<title>`, about 4 units of padding, and no fills or text. It is not confusable with the car, steering wheel, train or hard hat. It meets brand/ICONS.md. The wheels slightly overlap the base of the box, which is invisible at both sizes, so this is not a finding.

## Findings, ranked
1. **Learner's-permit supervision was misstated on rung 5 (fixed).** The draft allowed "a licensed CDL holder or instructor". The rule requires a CDL holder with the right class and endorsements, seated in the front, and the permit bars passengers, hazardous materials and loaded tanks.
2. **"Never on a job" conflicted with the scope (fixed).** The scope lists employer forklift programs as authorised, but the gate said practice was never on a job. It now reads "never alone and never as a job duty before the program has signed them off". This still keeps minors off forklifts at work under HO 7.
3. **Flagging tied to "certification" everywhere (fixed).** States differ on whether a card is needed. ATSSA points to a state-requirements search. The gate and Not yet now say "the flagger training the state requires (a certification card where the state asks for one)".
4. **Rung 2 head-2 placed forklifts and work zones under one agency (fixed).** Workplace safety (OSHA) and road work-zone signs and flagging (the federal highway manual) are separate. The can-do now names them separately, still with no agency names in rung text.
5. **Branch behind main (fixed by merge).** The check failures were caused by the missing main commits, not by this ladder.

## Fixes made
- `rungs/training-at-the-controls.md`: the gate's CDL, job-duty and flagging wording (safety entry and the Safety section), and the Not yet line on flagging.
- `rungs/how-ground-transportation-works.md`: head-2 agencies.
- `docs/dossiers/ground-transportation-operations.md`: the gate text matches the rung, a section records what review checked, and the icon note is updated.
- `CHANGELOG.md`: a review line.
- Merged origin/main. `api/_ladders.js` was regenerated, with no change.

## Sources
Opened in review with WebFetch (the proxy refused curl to every host): eCFR 29 CFR 570.58, OSHA Powered Industrial Trucks, FMCSA ELDT, FMCSA CDL, eCFR 49 CFR 383.25, ATSSA Training and NHTSA School Bus Safety. All support the claims made, apart from the fix in finding 1. **Unverified in review** (not reopened, so the link check should cover them): FMCSA Our Roads tips page, Operation Lifesaver youth page, NIOSH Youth@Work: Talking Safety, DOL YouthRules, DOL jobs off limits, eCFR 29 CFR 570.52, the Apprenticeship.gov Job Finder and the Scouting America Railroading merit badge page. Most were reviewed on Safe Driving, Occupational Safety or Railroading.

## Safety Gate
**Rung 5 (`ground-transportation-operations-5-hands-1`): first training at the controls.** The rule, as now written: operation or flagging happens only as the law allows for the learner, inside an authorised program and under its qualified instructor, never alone, and never as a job duty before sign-off. The other conditions are:
- **CDL:** a state learner's permit, a properly licensed CDL holder in the front seat, none of the loads the permit forbids, and an ELDT provider on the Training Provider Registry.
- **Forklifts:** only in a program meeting 1910.178(l), and only past the federal minimum, since HO 7 has no student or apprentice exception.
- **Flagging:** a closed or simulated zone until the state's required training is done.
- **Rail:** only in a railroad's or college's program, on a simulator or under its certified crew.
- **Minimums:** no ages are stated, and the stricter rule applies.

Rungs 1 to 4 involve no operation of anything. Review agrees with the drafter's recommendation to approve as written (as fixed). The pattern is Safe Driving rung 4 plus Emergency Medical Services 50 (only inside an approved course, under a licensed professional, with the state's minimums). Hands-on commercial and forklift training is already governed by federal permit, training and youth-labor rules, and the gate defers to them rather than adding its own.

## Ready to merge
Yes, as a Draft, with the rung 5 Safety Gate held for Jordan in the batch file.
