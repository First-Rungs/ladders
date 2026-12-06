# Review: Emergency Communications and Dispatch 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #587, branch `parallel-10/emergency-communications`. Leadership & service. Rungs 0 to 100 by tens, 44 can-dos. Wave three, batch 10 (row 70 of `catalog/coverage/new-ladders.csv`).

**Verdict: PASS WITH FIXES** (as a Draft). The bottom of the ladder is real and careful: knowing helpers, a role-played 911 call, clear reports and locations, radio procedure and a family plan, a communications post at an event, then observing a center. The top reached too high: rung 90 was a shift supervisor and rung 100 led a regional center's change. Both are recalibrated to a capable young professional, with supervision and management beyond 100. A CPR card can-do now backs the Heartsaver credential at 50, rung 80 quality review is reframed for automated call scoring, and the Safety Gate now names the old-phone risk and the agency's observer rules. The Safety Gate is held for Jordan, with a question below.

## Checks
1. **Build and tests.** `npm test` (217 pass, 0 fail), `npm run check` (all checks passed) and `node site/build.mjs` (450 ladders) pass before and after fixes. `api/_ladders.js` changes only by the one line `tools/ladder-ids.mjs` adds for this id; rerunning the tool changes nothing more. The check reports no row in `catalog/field-interests.csv` for this field (see Follow-ups).
2. **Format.** Rungs 0 to 100 by tens, each with its own file; 3 to 5 can-dos per rung with head, hands and heart on every rung; IDs `emergency-communications-<NN>-<facet>-<n>`; every can-do starts with "Can", is yes/no observable and has a mentor check; required headings present; three or more kinds of ways to learn on every rung. No ages, percentages, points, "kid"/"kids", Patrol Family words, hype or dates in ladder text. Version 1.0.0, status draft and credit "First Rungs" are right. The Emergency Preparedness and Radio merit badges appear only as Scouting America programs under their own names.
3. **Catalog row.** O*NET-SOC 43-5031.00 (Public Safety Telecommunicators), 11-9161.00 (Emergency Management Directors), 29-2042.00 (Emergency Medical Technicians) and 33-2011.00 (Firefighters) are real codes in the O*NET 31.0 data in the repository. The new-ladders.csv row gives only 43-5031 and no CIP codes; the row adds three neighbouring careers that dispatch work leads to or works beside (see Findings). CIP left empty, matching the new-ladders row. Family Leadership & service matches.
4. **who_masters.** Rerun with `tools/who-masters.mjs` in a scratch copy over the catalog row's careers: the dossier's numbers reproduce exactly (Stress Tolerance 3.0, Dependability 2.93, Self-Control 2.91, Integrity 2.74, Cooperation 2.46; distinctive Stress Tolerance +1.53, Self-Control +1.5, Cooperation +1.03, Leadership Orientation +1.02, Integrity +0.95). The block leads with the two most distinctive styles, then Integrity and Cooperation; skipping the generic Dependability is as docs/WHO-MASTERS.md allows. Plain names and codes match `catalog/work-styles.csv`; the summary says "tend to"; each habit names rungs that hold the can-do. No fixed-gift words. The summary's last clause now reads "steadying the floor through an outage" to match the new rung 90.
5. **Links.** Opened this review: APCO's PST course page, the BLS Occupational Outlook Handbook page for dispatchers, 911.gov's calling-911 questions and the Emergency Preparedness merit badge page; all resolve and support their use. The IAED certification page loaded with no content (script-built page) and NENA's ENP page did not load: both **unverified**, kept because they are the issuers' own pages. Not opened (unverified): OpenStreetMap home page. Already live in other ladders: Heartsaver CPR AED, FEMA IS-100.C and IS-700.B, Ready.gov kids and kit, ARRL Technician page, Fire and EMS Exploring, the Radio merit badge. Six pages opened, no searches.

## Sources verified
- **APCO PST 1 (8th edition):** 14 modules including interpersonal communication, call processing, computer-aided dispatch, radio, NIMS and ICS, liability and work-life balance; 40 contact hours (five-day virtual class or five-week online); final exam; for new telecommunicators. Supports rung 60.
- **BLS dispatchers:** high school diploma; on-the-job training, some states 40 hours or more; probation often about a year; many states require certification, EMD named; advancement to senior dispatcher or supervisor, with more education for management. Supports 60 to 70, the new 90, and supervision beyond 100. Added to `sources`.
- **911.gov:** stay on the line after a mistaken call; a phone with no calling plan can still dial 911; remove the battery from old phones given to children; text only when a call is not possible. Supports rungs 10 and 20 and led to the gate fix.
- **Emergency Preparedness merit badge:** family emergency plans and messenger service; no 911 content. Fits as a program at 30; fine as a general preparedness route at 0 to 20.

## Calibration
- **Rung 100 (fixed).** The draft's 100 led a regional center's text-to-911 launch; its 90 supervised a shift (staffing, call-ins, escalation). On the 0 to 100 scale, 100 is a highly capable young professional, not a supervisor or center director. Rung 90 is now a senior telecommunicator who works every position and steadies the floor in a crisis, then leads the team debrief; rung 100 adds designing and running simulated call scenarios for others, and keeps judging technology, leading an improvement to a measured result, presenting and mentoring. Supervising shifts and managing a center are named beyond 100 in the scope, beside ENP and directing a 911 authority.
- **Rung 70 (IAED EMD).** Plausible: the BLS names EMD as a common certification and many centers require it before working alone; 70 is the rung where the learner dispatches alone. IAED's own requirements are unverified.
- **Rung 50 (Heartsaver CPR AED).** Plausible: open to young learners, and dispatchers coach CPR at 70. The draft listed the card with no can-do; `-50-hands-3` now asks for a current card, checked rather than re-tested, as First Aid and EMS do.
- **Bottom (0 to 40).** Real things a young learner can do. Rung 40 (an event communications post under an adult coordinator, IS-100) sits beside Emergency Management 25 to 30 and does not repeat its can-dos.

## Can-do quality and automation
- Every can-do is observable with a matching mentor check. The heart line grows well: staying with a hurt friend (0), no prank calls (10), calm in drills (20), calming a younger child (30), privacy (40), talking over hard calls (50), a calm voice (60), self-care (70), noticing colleagues (80), sharing the load (90), mentoring (100).
- **Automation.** Location data, protocol software and CAD carry the routine; the ladder already asks for judgement. Rung 80 head-1 is reframed: software now scores recorded calls, so the can-do asks the learner to check automated scores against what was said and score fairly.

## Safety: one new Safety Gate, held for Jordan
**Real emergency lines and dispatch centers (rungs 10, 20, 50 and 60; on `-10-hands-1`, `-20-hands-1`, `-50-hands-1`, `-60-hands-1`), plus the First Aid manikin rule on the new `-50-hands-3`.** Consistent with First Aid (`call-for-help`: practice calls are role-plays, never dialled) and Emergency Medical Services 40 (ride-alongs follow the agency's observer rules, watching only, with a parent or guardian's signature). Two fixes: the draft allowed an "unplugged phone", but 911.gov says a phone with no service can still dial 911, so the gate now says practice uses a toy phone and an old mobile's battery comes out first; and the center visit now follows the agency's own observer rules (minimum ages, confidentiality, signature) in the same words as EMS 40. Real call-taking waits until the learner is hired and trained, under a certified training officer.

Suggested question for Jordan: *Emergency Communications: approve the gate on real emergency lines and dispatch centers (rungs 10 to 60)?* Options: (a) approve as written; (b) also require an adult to be present for any sit-along at a 911 center while the learner is a minor, even where the agency allows it alone; (c) keep minors to center tours and exercises only, with no sit-along on a live shift. Recommendation: (a), matching First Aid's practice-call rule and EMS 40's observer rule; (c) is a stricter choice for adopters without an Exploring post or agency program.

## Originality
Can-dos, summaries and examples are First Rungs' own words. APCO, BLS, 911.gov, NENA and IAED are pointed to and summarised in the dossier, not copied. No merit badge title is used as First Rungs' own.

## Findings, ranked
1. **New Safety Gate (held for Jordan).** Question above; recommendation (a).
2. **Rungs 90 and 100 set too high (fixed).** Shift supervision and leading a regional center's change replaced by senior telecommunicator work and scenario training; supervision and management moved beyond 100.
3. **Gate allowed an "unplugged phone" (fixed).** A phone with no service still reaches 911; now a toy phone, and an old mobile's battery out first. Observer-rule wording aligned with EMS 40.
4. **Heartsaver credential at 50 with no can-do (fixed).** `-50-hands-3` added, with the manikin safety line.
5. **Automation (fixed).** Rung 80 quality review now checks automated scores.
6. **Spelling and titles (fixed).** "centre" changed to "center" (the field's US term and the ladder's 911 setting); ARRL's page title restored to "Getting your Technician License". "Dialling", "judgement" and "carer" left as they are.
7. **Catalog careers broader than the field (note, not changed).** The new-ladders row names only 43-5031; the row adds 11-9161, 29-2042 and 33-2011, which give the field a Realistic interest lean from firefighting. The habits chosen hold for 43-5031 alone (its top styles are Stress Tolerance, Self-Control and Integrity), so the block is honest. Revisit when `catalog/field-interests.csv` gets its six careers.
8. **IAED and NENA unverified (note).** Their pages did not load; ENP eligibility rests on the drafting thread's reading of NENA's handbook.

## Fixes made
- `rungs/010.md`, `rungs/020.md`, `rungs/050.md`, `rungs/060.md`: Safety Gate text (front matter and Safety section); rung 10 hands-1 "toy phone".
- `rungs/050.md`: new `-50-hands-3` (CPR card) with safety line; summary.
- `rungs/080.md`: `-80-head-1` reframed for automated scoring.
- `rungs/090.md`: title, `-90-hands-1`, `-90-hands-2`, `-90-heart-1`, mentor check, summary, example, evidence, not-yet.
- `rungs/100.md`: title, new `-100-hands-3` (scenario training), `-100-hands-1`, summary, example.
- `rungs/030.md`, `rungs/040.md`: ARRL title. All rungs and `ladder.yaml`: "center".
- `ladder.yaml`: summary, scope (rung 90 and beyond 100), who_masters summary clause, crosswalk notes, APCO source note, BLS source added.
- `docs/dossiers/emergency-communications.md` and `CHANGELOG.md`: calibration, gate wording, pages opened in review.

## Follow-ups
- Add the Safety Gate to `ops/FOR-JORDAN.md` with the question above (shared file, for the Coordinator), and write it under "Held for Jordan" in `ops/parallel-200/wave3-batch-10.md` when the line is ticked; the draft commit did not add it there.
- `catalog/field-interests.csv` and `catalog/breadth.csv` need rows for this field (the draft added neither), then rebuild `catalog/field-traits.csv`.
- `brand/ICON-MAP.csv` row for `icons/emergency-communications.svg` (consolidation pass).
- `catalog/institutions.csv` rows for APCO International, NENA and the International Academies of Emergency Dispatch if not present.
- `feeds` back-links: Emergency Management, Emergency Medical Services and Amateur Radio may list this ladder under `builds_on` (consolidation pass).

## Ready to merge
Yes, as a Draft, after the checks pass on this commit. The Safety Gate stays held for Jordan; the ladder's status stays draft until a 911 training officer or center supervisor reviews it.
