# Review: Aviation Ground School 1.0.0 (new skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #203, branch `parallel-07/ground-school`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (all pass, 128 ladders) and `node site/build.mjs` pass before and after the fixes. `api/_ladders.js` is unchanged. The diff touches only `ladders/ground-school/`, `docs/dossiers/ground-school.md` and this review. `icon: aviation-piloting` resolves to `icons/aviation-piloting.svg`, and brand/ICON-MAP.csv already maps ground-school to it.
2. **Format.** Four named rungs, version 1.0.0, status draft, kind authored, size skill. Each rung has head, hands and heart can-dos that start with "Can", each with a mentor check; IDs follow `ground-school-<n>-<facet>-<k>`. Required headings are present. No ages, percentages or dates in rung text.
3. **Sources.** curl is refused by the proxy, so WebFetch was used:
   - FAA ACS index: confirms Private Pilot for Airplane Category ACS is FAA-S-ACS-6C, links its PDF and the computer testing supplements.
   - FAA computer testing supplements: the supplement's full title is "Airman Knowledge Testing Supplement for Sport Pilot, Recreational Pilot, Remote Pilot, and Private Pilot" (FAA-CT-8080-2H). The draft left out Remote Pilot (fixed).
   - EAA Young Eagles: a free first flight; names Sporty's Learn to Fly Course as a next step but does not say it is free or call it online ground school. The draft said EAA "offers" an online ground school (fixed).
   - AOPA You Can Fly high school curriculum: free to US schools, districts, nonprofits and homeschool co-ops that apply; lessons aligned to the FAA ACS. The page does not call it knowledge-test prep, so the source note now says "aligned to the FAA ACS" (fixed).
   - CAP cadets aerospace education page: lessons, activities and STEM kits for cadets. Matches its use.
   - Unverified: the ACS PDF itself, PHAK, Airplane Flying Handbook, NASA Beginner's Guide, Scouting America Aviation merit badge and AMA learning site (all already live in other ladders).
4. **Originality.** Can-dos are fresh wording. No ACS or PHAK text is copied. The merit badge is cited only as a source; the rung titles are our own.
5. **Calibration.** Rung 1 restates every RC Aviation 10 can-do (four forces; build a hand-launched glider; trim it; repair and keep testing), and rung 4 holds rung 1 through prerequisites, so the top rung fully meets RC Aviation 10. RC Aviation 20 and above each ask for flying (simulator and buddy box at 20, solo at 30), and 20's rules can-do is about model aircraft rules, which ground school does not teach. No higher RC Aviation rung is knowledge-only and met, so 10 is the right and only claim. It looks low only because RC Aviation is a flying ladder; the real home is the Aviation Piloting field ladder, which is still a reference entry in the catalog. The dossier rightly records the follow-up (likely 20 to 30 there once it is drafted). Steps: rung 1 is a broad beginner rung, rungs 2 and 3 split charts and weather from systems and planning, and rung 4 is "ready to pass", with the passed test as the matching credential. Sound.
6. **Safety.** No can-do flies a real aircraft. Ramp gate at rung 1 (adult beside, engine off, clear of the propeller arc), systems gate at rung 3 (instructor or mechanic, ignition off, keys out), test eligibility at rung 4 (instructor endorsement or home-study course certificate, approved testing center; correct under 14 CFR 61.35). Radio practice does not transmit on aviation frequencies. Every real flight is with a certificated pilot or flight instructor.
7. **Voice.** No banned words or hype. "Patrol" appears only inside the gocivilairpatrol.com URLs; the name is written "CAP, the US Air Force Auxiliary", which check.mjs accepts.

## Findings, ranked
1. **EAA claim overstated (fixed).** The Young Eagles page names Sporty's Learn to Fly Course as a next step; it does not say EAA offers a free online ground school.
2. **Testing supplement title incomplete (fixed).** The title includes Remote Pilot; the number FAA-CT-8080-2H is now given.
3. **AOPA source note overstated (fixed).** The curriculum is aligned to the ACS, not presented as knowledge-test preparation.
4. **counts_toward stops at RC Aviation 10 (not blocking, correct).** Add a counts_toward entry for Aviation Piloting when that field ladder is drafted.

## Fixes made
- `ladder.yaml`: supplement title and number; EAA and AOPA source notes.
- `rungs/knowledge-test-ready.md`: Young Eagles way to learn reworded.
- `docs/dossiers/ground-school.md`: records what review opened and confirmed.

## Safety Gate
Agree with the drafter's recommendation (a): ramp and propeller contact only with an adult and the engine off, systems study on a real airplane only with an instructor or mechanic, no transmitting on aviation frequencies, and any flight only with a certificated pilot or flight instructor.
