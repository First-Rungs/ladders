# Review: Mock Trial 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/mock-trial`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (240 pass, 0 fail), `npm run check` (all 490 ladders pass), `node site/build.mjs` (490 ladders built), before and after fixes. `api/_ladders.js` unchanged. Only `ladders/mock-trial/`, `docs/dossiers/mock-trial.md` and this review are touched; no new icon (`icon: law`, which exists).
2. **Format.** Five named rungs, 30 can-dos, 6 per rung, head, hands and heart on every rung. IDs follow `mock-trial-<n>-<facet>-<n>`. Every can-do starts with "Can" and has a Mentor Check matching the "How a mentor checks it" list. Prerequisite and next chains are unbroken; the top rung's `next` is Law 10 and Debate and Rhetoric 30, one past each claimed rung. `counts_toward` names field ladders only, as WAVE-2 requires.
3. **Sources (2 WebFetch fetches; curl is refused by the proxy).**
   - Teach Democracy: the page says it was initially named Constitutional Rights Foundation (founded 1963) and lists Mock Trial; its news links a California mock trial for middle schools. The rename is confirmed; the `used_for` line, which said the page was not opened, is updated.
   - American Mock Trial Association: regional tournaments, then the Opening Round Championship Series, then the National Championship; sides alternate; rounds scored by panels of judges. Confirmed; rung 5 `head-1` said only "regional rounds" for college and now names the qualifying series step (finding 2).
   - **Unverified by this review:** nationalmocktrial.org and the Cornell Federal Rules of Evidence page (opened by the drafter), and the links reused unchanged from the reviewed Law ladder (Street Law, iCivics, Annenberg Classroom, Khan Academy, NSDA, uscourts.gov outreach).
4. **Originality.** Organizers are pointed to generically and in First Rungs' own words. No case packet, competition rule, objection list wording or scoring text is copied; the objection names (leading, relevance, hearsay, speculation, lack of personal knowledge, going beyond the packet) are common terms, explained in plain words of the learner's own. The worked example (a borrowed bicycle) follows Law 25. No merit badge title is used.
5. **Calibration.** Rung 1 sits at Law 0 to 5 and Debate and Rhetoric 0 to 10; rung 4's closing meets Debate and Rhetoric 20; rung 5 competes over a tournament, which is the competing strand of Law 50 but nothing else of that rung. Breadth on rungs 0 to 30 (WAVE-2 note 3): met.
6. **Safety.** No Safety Gate is needed: talk and paper, no physical risk, no paid work. Parent notes on rung 3 (simplified competition rules, not legal advice) and rung 5 (tournament consent, travel and supervision; no legal advice).
7. **Voice.** "The learner" throughout; no kid/kids, ages, percentages, points, hype, Patrol Family words, data about children or dated plans. The `why_it_matters` claim that mock trial is "how many young people first meet the law" was unsupported and is reworded (finding 3). `mock-trial-4-head-1` was two sentences; now one (finding 4).
8. **Automation check.** Sound: `4-head-3` checks a teammate's or AI-drafted opening or closing against the packet and the record and cuts invented facts. Live questioning, objections and witness work stay with the learner.
9. **Wave-two notes 1 to 8.** Note 3 met. Note 7: no brand is a subject. Note 8 (legal advice) met; see below. Notes 4 to 6 do not apply; 1 and 2 are drafting rules.

## Points checked hardest
- **counts_toward (kept: Law 5, Debate and Rhetoric 20).** Strict cumulative rule from docs/reviews/lawn-care.md, read against the parent rung files. Law 0 (`head-1` by 1-head-2, `hands-1` by 1-hands-3, `heart-1` by 1-heart-1) and Law 5 (`head-1` by 1-head-2, `hands-1` by 2-hands-1, `hands-2` by 5-hands-2, `heart-1` by 3-heart-1) are met whole. Law 10: `head-2` (a judge decides by the law) and `heart-1` (hear both sides) are met in substance. `law-10-head-1` (how a law differs from a rule; who makes laws for town, state and country) could honestly be met, since a case packet usually prints the statute or ordinance charged and a learner can say which body made it. But `law-10-hands-1` asks the learner to find and read a rule posted in a public place such as a park, library or pool; a statute printed in a packet is not that, and a can-do about walking to a posted sign would be padding. Since 10 cannot be met whole either way, no civics can-do was added. Debate and Rhetoric 0, 10 and 20 are met whole (mapping in the dossier checked line by line); 30 fails on `30-hands-1` (a classroom debate with set turns and times) and `30-head-1` (naming reasoning slips), neither natural to mock trial.
- **No legal advice.** Scope, rung 3 note and rung 5 `heart-2` hold the line. The rung 5 note is the Law 50 note word for word ("This ladder teaches about the law; it never gives legal advice. A family with a real legal question goes to a licensed lawyer, a legal aid office or the state bar's lawyer referral service."), checked against `ladders/law/rungs/050.md`. No can-do takes a side on a real legal question; sides are assigned.
- **Evidence rules.** Described throughout as the competition's or program's simplified rules (scope, 2-head-1, 2-hands-2, 3-head-2, 3-hands-1, rung 3 note), with the Federal Rules of Evidence only as background they simplify. Lay versus expert opinion, open questions on direct and leading on cross, keeping to the statement and fair inferences, closings only from trial evidence, impeaching with the statement, and the rung 3 example's "not offered for its truth" answer to hearsay and letting a leading question on an agreed fact pass are all accurate.
- **Organizers.** Generic and in our own words: Teach Democracy, state bar and law-related education programs (unlinked), the national high school championship and its state coordinators, and AMTA for college.

## Findings, ranked
1. **counts_toward (no change).** Law 5 and Debate and Rhetoric 20 confirmed under the strict rule; Law 10 not reachable without padding.
2. **College progression understated (fixed).** `mock-trial-5-head-1` and the AMTA `used_for` now name regional tournaments, a qualifying series and the national championship.
3. **Unsupported claim in `why_it_matters` (fixed).** Now "Mock trial lets the learner meet the law from the inside."
4. **Two-sentence can-do (fixed).** `mock-trial-4-head-1` joined with a colon.
5. **Teach Democracy source (fixed).** Rename verified; `used_for` and dossier updated.
6. **Unverified links (open, minor).** Listed above; the site's link check will cover them.

## Fixes made
- `ladders/mock-trial/ladder.yaml`: `why_it_matters`; Teach Democracy and AMTA `used_for`.
- `ladders/mock-trial/rungs/cross-examination-openings-and-closings.md`: `4-head-1`.
- `ladders/mock-trial/rungs/teamwork-competing-and-coaching.md`: `5-head-1`.
- `docs/dossiers/mock-trial.md`: AMTA wording; review fetches recorded; Teach Democracy moved out of "Not opened".
- `/home/user/frtools/w2/fol14.md`: rename marked verified; counts_toward note records the review's agreement. `held14.md` unchanged (no gate).

## Ready to merge
Yes, as a Draft. No Safety Gate; follow-ups (ICON-MAP row, Debate and Rhetoric `feeds` back-link, institutions.csv candidates) go to the consolidation pass.
