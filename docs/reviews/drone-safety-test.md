# Review: Recreational Drone Safety (TRUST) 0.1.0 (reference skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #190, branch `parallel-07/drone-safety-test`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test`, `npm run check` and `node site/build.mjs` pass before and after the fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/drone-safety-test/`, `docs/dossiers/drone-safety-test.md` and this review.
2. **Shape.** Matches the CPR and Amateur Radio reference ladders on main: `kind: reference`, `size: skill`, version 0.1.0, three named rungs with slug, order and `rung: <order>`, no can-dos, Summary, Evidence and Safety sections, and an `external_standard` with per-level mappings. The CHANGELOG reads 0.1.0. The icon reuses `drone-operations`, so no new icon is needed.
3. **Sources (opened with the fetch tool; the proxy refuses curl to outside hosts).**
   - FAA TRUST page: free from every approved administrator; administrators keep no record; a lost certificate means retaking the test; proof must be shown if law enforcement or FAA personnel ask; the Academy of Model Aeronautics and Boy Scouts of America (now Scouting America) are among the administrators. It states no minimum age and no expiry. Rung text now says the certificate is carried and shown on request; it does not claim that the certificate never expires, because the page does not say so.
   - FAA Recreational Flyers page: the conditions match rung 3 (recreation only, TRUST, a recognized CBO's guidelines, registration at 250 grams or more, Remote ID for drones that must be registered unless flown at a recognized identification area, sight line kept by the flyer or a visual observer beside them, give way, authorization in controlled airspace, 400 feet in uncontrolled airspace).
   - FAA Recognized CBOs page: four CBOs (Academy of Model Aeronautics, First Person View Freedom Coalition, Flite Test Community Association, STEM+C), and membership is not required. Confirmed.
   - FPVFC and FTCA guideline pages: open and are what they claim. STEM+C's CBO page opens but shows no guidelines of its own (fixed in the mapping label).
   - FAA registration page: registration and marking, the 250-gram exemption for recreational flyers, and a minimum age of 13 to register. This supports the rung 3 line that a parent or guardian handles registration.
   - AMA `files/100.pdf`: opens as the AMA Member Safety Handbook, which contains the National Model Aircraft Safety Code (the FAA page links the same document at a newer path). This is reused from RC Aviation on main, so it is kept.
   - Unverified (reused unchanged from live or batch ladders, not reopened): B4UFLY, Remote ID, AMA Youth, AMA Introductory Pilot Program, Scouting America Aviation merit badge.
4. **Originality.** The text is fresh. No test questions or answers, no FAA or CBO wording copied, and no merit badge title used as our own.
5. **Calibration.** counts_toward drone-operations 15 and rc-aviation 20 follows the CPR precedent: rung 3 meets the rules and TRUST parts of both field rungs (Drone Operations 15 head-1, head-2 and hands-1; RC Aviation 20's rules can-do and its TRUST link), but not their flying can-dos, and rung 3's summary says so. Both are the rungs where each parent itself places TRUST. The `next` links (Drone Operations 20, RC Aviation 30) are the steps after those rungs. Three light rungs give a gentle 0 to 30 start: read the rules, pass the test, fly within the law.
6. **Safety.** Rung 1 is reading only. Rung 2 keeps account details with a parent or guardian. Rung 3 repeats Drone Operations 15's gate (first outdoor flights with a qualified adult at a legal site), and registration and authorizations go through the FAA with a parent or guardian.
7. **Voice.** No kid/kids, hype, Patrol Family words, dates in plans, or ages or percentages in rung text.

## Findings, ranked
1. **Rung 2 left out showing the certificate (fixed).** The FAA requires proof of passing to be shown when law enforcement or FAA personnel ask. Rung 2 now says the flyer carries it and shows it on request; rung 3 says the same.
2. **Rung 3 left out carrying proof of registration, the visual observer option and the altitude limit (fixed).** These are now named in plain terms from the FAA page.
3. **STEM+C mapping overclaimed "safety guidelines" (fixed).** The linked page is STEM+C's CBO page and shows no guidelines, so the label now says that the guidelines come through that page.
4. **Dossier's unverified notes (fixed).** FPVFC, FTCA, STEM+C and the registration page are now recorded as opened in review, with the registration age of 13.
5. **Certificate expiry not stated by the FAA page (not blocking).** No rung claims it either way. Leave it so unless an FAA page that says it is cited.

## Fixes made
- `rungs/trust-certificate.md`: carry the certificate and show it on request.
- `rungs/legal-recreational-flyer.md`: show on request, registration marking and proof carried, visual observer option, 400 feet in uncontrolled airspace.
- `ladder.yaml`: STEM+C mapping label.
- `docs/dossiers/drone-safety-test.md`: review's source checks recorded.

## Safety Gate
Agree with the drafter's recommendation (a): first outdoor flights only with a qualified adult at a legal site, with a parent or guardian handling registration, airspace authorizations and the test sign-up. It mirrors the gate already reviewed at Drone Operations 15, and the FAA's own minimum age of 13 to register supports the parent's role.

## Ready to merge
Yes, as a Draft, after Drone Operations (PR #181), whose rung 15 it counts toward.
