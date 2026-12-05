# Review: Amateur Radio 0.1.0 (skill ladder, reference, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #172, branch `parallel-07/amateur-radio`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (102 ladders, all pass) and `node site/build.mjs` (102 ladders, 902 rung pages) pass before and after fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/amateur-radio/`, `docs/dossiers/amateur-radio.md`, `icons/amateur-radio.svg` and now `docs/reviews/amateur-radio.md`.
2. **Format.** Reference skill ladder in the shape of the live `cpr` and `lifeguarding`: `kind: reference`, `size: skill`, version 0.1.0, five named rungs, no can-dos, light rung pages (Summary, Evidence, Safety) carrying `rung: <order>` for the build. Two standards side by side (FCC/NCVEC/VEC and Ofcom/RSGB) plus the Radio merit badge as a youth on-ramp at rung 1, as the Junior Lifeguards row is in `lifeguarding`. Each rung has three or more kinds of ways to learn.
3. **Sources opened in review (WebFetch; the proxy refuses curl to outside hosts with 403).**
   - ARRL Getting licensed: Technician 35, General 35, Amateur Extra 50, taken in order; "anyone may hold one except a representative of a foreign government" (no lower age limit). Confirmed.
   - ARRL VEC Volunteer Examiners: General or higher, teams of three or more. Confirmed.
   - ARRL Become an ARRL VE: loads; points to the VE Manual for eligibility.
   - eCFR 47 CFR 97.509: VEs at least 18, accredited by the VEC, licence class by exam element (Extra needed to give the Extra exam), teams of at least three. Confirms the rung 5 summary; "team of three" corrected to "at least three".
   - NCVEC pool pages: 2026-2030 Technician, 2023-2027 General and 2024-2028 Extra all load and match.
   - RSGB Foundation page (Foundation licence, own call sign, online exam) and RSGB UK Licensing (Foundation, Intermediate, Full; Ofcom the regulator; framework from February 2024). Confirmed.
   - Unverified here (not reopened; left to the nightly link check): ARRL Technician, General and Extra pages, exam practice, class and session finders, youth and youth grant pages; RSGB course and exam finder; Ofcom amateur radio page; FCC Amateur Radio Service page; the rest of Part 97 (control operator and RF exposure rules, which are well established). Merit badge link reused from live ladders.
4. **Originality.** Summaries and notes are in First Rungs' own words; only level names come from the publishers. No question pool text. The merit badge is cited, not used as a level of ours.
5. **Voice.** "The learner" throughout; no "kid", ages, percentages, points, hype, dates in plans or Patrol Family words. "Adults" for volunteer examiners states the rule without an age.
6. **Icon.** `icons/amateur-radio.svg` matches brand/ICONS.md: 48 viewBox, about 5 units of padding, ink line at 2.25 with round caps, one green idea (the antenna), title set. Rendered at 64 and 24 px beside Broadcasting and Podcasting (microphone) and Electronics (LED): a handheld radio, reads at 24 px, not confusable. Its pairing is not yet in `brand/ICON-MAP.csv` (outside this review's allowed files; follow-up for the consolidation pass).

## Points checked hardest
- **counts_toward electronics 30 and broadcasting-and-podcasting 30: kept, follows precedent.** No rung meets either field rung in full: Electronics 30 also asks for a designed and soldered project, and Broadcasting 30 for a produced segment. The reviewed `cpr` ladder set the reading that counts_toward names the rung where the skill counts, provided the rung pages say what part it meets. They do: First Licence names the amateur radio part of Broadcasting 30 (`broadcasting-and-podcasting-30-head-1`, met by any licence), and Full Licence says the Extra pool covers the theory of `electronics-30-head-1` and that building belongs to Electronics. Electronics' own scope places Amateur Radio at about 20 to 30, so 30 agrees with the parent. Strictly, the "top rung fully meets" rule is not met; the same is true of `cpr` and `lifeguarding`, so this is a ladder-wide question for reference skill ladders, not a defect here.
- **Volunteer Examiner as the top rung: kept, with fixes.** It is a service role like the instructor rungs of `cpr` and `lifeguarding`, and the only accredited step past the licences, so it is a sensible last rung. But the draft required Full Licence first and said the rung "follows the Full Licence"; ARRL VEC and 97.509 accredit General holders. Prerequisite changed to Upgraded Licence; the summary now says it is a service role placed last, that only an Extra holder may give every exam, and that the adult rule means most learners reach it after school. Its `next` pointed back down to the two field rungs at 30; set to `[]`, as in `cpr`.
- **0 to 30 stepping.** Guest Operator and First Licence give young learners two real first steps (on air under a control operator, then a Technician or Foundation licence that has no lower age limit), which suits the many learners at levels 0 to 30.
- **UK placement in step with the US classes.** Reasonable for a 0.1.0 reference mapping; Ofcom's own comparison was not opened by drafter or review, and the ladder says placements are First Rungs' own.

## Findings, ranked
1. **Volunteer Examiner prerequisite was Full Licence; General suffices (fixed: prerequisite now Upgraded Licence, summary reworded).**
2. **"Team of three" examiners; the rule is at least three (fixed in the rung page, the standard's note and the source line).**
3. **Volunteer Examiner `next` pointed down to the field rungs at 30 (fixed: `[]`, as in `cpr`).**
4. **counts_toward rungs not met in full by any rung (not blocking; same as `cpr` and `lifeguarding`, and the rung pages say which part is met).**
5. **Icon not in `brand/ICON-MAP.csv` (follow-up; outside this review's files).**
6. **Several links unverified here (listed above; left to the nightly link check).**

## Fixes made
- `rungs/volunteer-examiner.md`: prerequisite, next, summary.
- `ladder.yaml`: "at least three" examiners; eCFR source line records 97.509 opened in review.
- `docs/dossiers/amateur-radio.md`: placement decisions (4) and (5) record the review's findings.

## Safety Gate
Agree with the drafter's recommendation (a): hold the gate as a ruling, as in `cpr`, since a reference ladder has no can-dos to attach it to. Antennas and masts only with a qualified adult and never near power lines, no tower or roof climbing by the learner, the station RF exposure evaluation done with a licensed adult mentor and redone when power, antenna or band changes, mains and amplifier work for adults, a parent or guardian in every application and aware of on-air operating, and the parent choosing the mailing address on the public licence record are all written on every relevant rung page and match the rules opened in review.

Ready to merge as Draft once checks pass on the pull request.
