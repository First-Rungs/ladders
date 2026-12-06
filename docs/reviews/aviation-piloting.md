# Review: Aviation (Piloting) 0.1.0 (reference field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #424, branch `parallel-07/aviation-piloting`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (all pass, 341 ladders) and `node site/build.mjs` (341 ladders, 2617 rung pages) pass before and after the fixes. The diff against origin/main touches only `ladders/aviation-piloting/`, `docs/dossiers/aviation-piloting.md` and this review; `api/_ladders.js` is unchanged. The icon is the existing `icons/aviation-piloting.svg`.
2. **Reference-ladder rules.** `kind: reference`, `size: field`, version 0.1.0, no can-dos, `external_standard` a list of four columns (FAA certificates under part 61 as the spine; airplane ACS and PTS by document name and FAA number; glider PTS; youth programs as low anchors), plus a `credential_crosswalk`. Rungs 0 to 100 with finer rungs 5, 15 and 25, each a real step (passenger flight, ground knowledge, first solo).
3. **Rung pages.** Summary, Evidence and Safety in the body, credentials and ways to learn in front matter, no can-dos. This is the light page of the live Figure Skating and Gymnastics reference ladders (both with finer rungs 5, 15 and 25), and Piano and French use the same page without a Safety section. The Figure Skating and Gymnastics reviews record it as option B of the pending reference rung page ruling; this ladder follows it and does not pre-empt the ruling. The batch line ("may gain light rung pages after the pending reference ruling") is met in the same way as those two.
4. **Originality.** No ACS or PTS task, standard or tolerance text is used; document and certificate names are the FAA's own. Youth program names appear only as cited anchors and credentials, never as rung titles. The merit badge is named as Scouting America's.
5. **Voice.** No kid/kids, hype or Patrol Family words; no ages or percentages in rung text (ages live only in the `external_standard` note and the dossier, as on other licensed ladders).

## Points checked hardest
- **FAA minimum ages (eCFR opened for 61.83, 61.103, 61.123, 61.153, 61.183, 61.305; Cornell LII for 61.96).** All correct: student 16 (14 glider or balloon); sport 17 (16 glider or balloon; 61.305 recently amended by the light-sport rule, age unchanged); recreational 17; private 17 (16 glider or balloon); commercial 18; flight instructor 18; ATP 23, or 21 for applicants under 61.160. The FAA student pilot page confirms the certificate is needed before solo, not before lessons, and the IACRA application routes.
- **Medical classes (61.23, opened).** First class for ATP pilot in command, second for commercial (not gliders or balloons), third for student, recreational and private; none for glider or balloon privileges; driver's license for sport pilots under 61.23(c). Correct. One gap: see finding 2.
- **ACS and PTS names (FAA ACS and PTS index pages, opened).** FAA-S-ACS-6C, 7B, 8C, 25 and 11A; FAA-S-8081-29B (sport, the current edition), 3B (recreational), 9E (CFII), 22A, 23B and 8C (glider). All match. No recreational or glider ACS exists, as the note says.
- **ATP at 100, restricted ATP at 90.** Agree. The full ATP is the FAA's highest certificate and its minimum sits just below the house anchor for 100; the restricted ATP is the same ACS on less time and, per Embry-Riddle's R-ATP page (opened), does not allow pilot-in-command service at a part 121 carrier. Mapping the ATP ACS once, at 90, and explaining the step to 100 as experience and the unrestricted certificate is sound. CFI at 70 fits the licensed-field rule (base working license about 70 to 80).
- **Aviation merit badge at 15 here, 30 on RC Aviation and Aerospace Engineering.** Not an inconsistency to fix. Each ladder places the badge by what it shows in that field: on RC Aviation its model option (TRUST, a powered model's takeoff and landing) is real model piloting, while for crewed flight it is ground knowledge with an optional simulator or discovery flight, below the student pilot rung. The badge's level note already says this. A later calibration pass may want Aerospace Engineering's note ("as RC Aviation places it") to give its own reason.
- **Youth anchors (opened).** Young Eagles: free first flight, ages 8 to 17, EAA member volunteer pilots. CAP: joins 12 through 18; orientation flights free, flown by FBI-screened adult members holding FAA certificates with more than 200 hours as pilot in command, cadets may hold the controls aloft. Cadet Wings: merit-based support toward the private certificate. Merit badge: five areas, a model or drone option, and simulator or discovery-flight options. All as the draft states.
- **CAP naming.** Model Rocketry and Search and Rescue Basics write "CAP, the US Air Force Auxiliary". This draft mostly wrote "CAP (the US Air Force Auxiliary)", which in the Safety sections produced nested parentheses. Changed to the live form (finding 1).

## Findings, ranked
1. **CAP naming did not match the live form (fixed).** Every "CAP (the US Air Force Auxiliary)" in rungs, ladder.yaml, CHANGELOG and dossier now reads "CAP, the US Air Force Auxiliary"; credential and link titles put it in trailing parentheses as Search and Rescue Basics does ("Cadet Wings (CAP, the US Air Force Auxiliary)"). The three Safety sections that said only "or CAP" now match the other eleven.
2. **Instructor medical rule missing (fixed).** Rungs 70 and 80 said flying for pay needs a second-class medical, which reads as if it covers flight instruction. Under 61.23(a)(3)(ii) and (b)(7) an instructor acting as pilot in command needs at least a third-class medical and one not acting as pilot in command needs none. A sentence now says so.
3. **Remote Pilot Certificate in `feeds` (fixed).** Remote Pilot Certificate lists `feeds: [..., aviation-piloting]`, and in this repo the broader ladder `builds_on` the one that feeds it. Moved to `builds_on`.
4. **BasicMed not mentioned (fixed).** The third-class medical crosswalk note now names BasicMed (14 CFR part 68) as an alternative some licensed private pilots use.
5. **Not fixed, recorded only.** Aviation Ground School's `counts_toward` names only RC Aviation 10, though this ladder places its top between rungs 20 and 30 and lists it in `builds_on`; a follow-up for that ladder's owner. Paper Airplanes and Flight Simulation are not live yet (named in scope only, allowed). Helicopter and other categories are out of scope by design.

## Fixes made
- `ladders/aviation-piloting/rungs/*.md`: CAP naming in Safety and titles; instructor medical sentence (070, 080).
- `ladders/aviation-piloting/ladder.yaml`: CAP naming in scope and publisher; Remote Pilot Certificate moved to `builds_on`; BasicMed in the third-class note.
- `ladders/aviation-piloting/CHANGELOG.md`, `docs/dossiers/aviation-piloting.md`: CAP naming; a changelog line for these fixes.

## Safety Gate
Agree with the drafter's recommendation, for Jordan: real flight only with a parent's or guardian's permission, as a passenger with a program's screened volunteer pilot (Young Eagles, CAP cadet orientation flights) or in a lesson with an FAA-certificated flight instructor; student certificate and solo only within the FAA's minimum ages, the instructor's endorsement and the medical rules; no passengers as a student. Practice away from the airport is books, simulators and models. The base text is on every rung page and the higher-rung additions (passengers, currency, instrument weather, commercial rules, instructor duties, ATP medical) are accurate. CAP's own page confirms the screening of its orientation pilots, so naming screened program pilots beside certificated instructors is sound.

## Follow-ups
- Aviation Ground School: add `counts_toward` aviation-piloting (its top at rung 20 or 30) once this ladder is live.
- Aerospace Engineering: give the merit badge's rung 30 its own reason rather than "as RC Aviation places it".
- Before promotion: recheck ACS and PTS edition letters, which the FAA revises.

## URLs unverified
Opened: FAA ACS index, PTS index and student pilot page; eCFR 61.23, 61.83, 61.103, 61.123, 61.153, 61.183, 61.305; Cornell 61.96; EAA Young Eagles; CAP cadet programs, orientation flights and Cadet Wings; Scouting America Aviation merit badge; Embry-Riddle R-ATP. The review's proxy refused direct curl to all outside hosts, so the rest are unverified here: the ACS and PTS PDFs, FAA handbook pages and Instrument Flying Handbook PDF, testing supplements, IACRA, FAA Part 107 page, EAA youth page, NASA Glenn Beginner's Guide and AOPA You Can Fly (most reused from live ladders).
