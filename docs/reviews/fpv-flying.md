# Review: FPV Flying 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #191, branch `parallel-07/fpv-flying`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and files.** `npm test`, `npm run check` and `node site/build.mjs` pass before and after fixes. `api/_ladders.js` is unchanged. The diff against main touches only `ladders/fpv-flying/`, `docs/dossiers/fpv-flying.md` and this review. The icon is shared with the parent (`icon: drone-operations`).
2. **Format.** Five named rungs with 4, 5, 5, 5 and 5 can-dos. Head, hands and heart are on every rung. Every can-do starts with "Can" and has a mentor check. IDs use the rung order (`fpv-flying-3-hands-1`). The required headings are present. Version 1.0.0, status draft.
3. **Sources.** The proxy refuses curl, so the key pages were opened with a fetch tool. AMA document 550 (updated 2021) was opened. It says the spotter stands next to the pilot and keeps the aircraft in sight for the whole flight, range is limited to visual line of sight, and some video systems need FCC licensing because of their power or their use of the amateur band. It also says the spotter should be an experienced pilot who is ready to take control. The FAA Recreational Flyers page was opened. It confirms visual line of sight or a visual observer who is physically next to the flyer and in direct contact, registration at 250 g or more, Remote ID for registered drones outside a FRIA, TRUST, and the 400 ft limit in Class G. The FCC claim was checked against the drafter's background source (HamRadioPrep). It says most FPV video transmitters work in the 5.8 GHz amateur band and need at least a Technician license, Part 15 certified systems such as DJI's are license-free on their certified channels, and their high-power modes need a license. These pages were not opened this session and are **unverified**: MultiGP chapters, STAR, CDRA and the rule book; the Betaflight wiki and app; the FCC Amateur Radio Service page; and the ARRL Technician page. The live RC ladders already use the FAA TRUST page, the AMA handbook, the AMA ground school, RealFlight and Flite Test.
4. **Originality.** The wording is fresh. No AMA, FAA or MultiGP text is reworded, and no merit badge title is used. Simulators are named in the body text but not linked.
5. **Calibration.** The steps are simulator, then line-of-sight acro, goggles with an observer, repairs and Betaflight setup, and a club race or freestyle session. Each step is a real leap, and the order follows common club practice.
   - **Drone Operations 30** ("Flies FPV with a visual observer and repairs a small drone") is fully met by rungs 1, 3 and 4. 35 is rightly left as next, because soldering is not taught here.
   - **RC Aviation 30** ("Solos a trainer"): **keep.** RC Aviation's scope covers multirotors "where the same … flying skills apply" and names FPV as its own skill ladder. Each of its can-dos is met in multirotor form. Emergencies are covered by the failsafe (4-head-1) and the video-breakup plan (3-hands-2). The preflight with range and failsafe checks is 2-hands-1, after the range fix below. The solo takeoff, circuit and landing are 2-hands-2 by sight and 5-hands-1 in goggles. Callouts on a busy line are 5-hands-3. The balance point and runway are fixed-wing forms of the same checks.
   - Against RC Airplane Flying (counts toward 40, with aerobatics and an entry-class sequence), one step lower is right.
6. **Safety.** Gates are at rungs 2, 3, 4 and 5, each with a reason. The law statements are accurate after the fixes below.
7. **Voice.** No "kid", hype, Patrol Family words, ages, percentages or dates appear in the rung text.

## Findings, ranked
1. **Remote ID missing (fixed).** Most 5-inch FPV drones weigh 250 g or more, so they must be registered and must broadcast Remote ID outside a FRIA. 2-head-1 now says "register it and broadcast Remote ID when it weighs at or above the FAA's registration weight". The dossier says the same.
2. **Observer qualifications (fixed).** AMA 550 asks for an experienced, briefed spotter who can take control. 3-head-1 now includes "should be an experienced pilot". The rung 3 example now has "an experienced club pilot acting as observer" in place of "a friend".
3. **License wording for certified systems (fixed).** "Some higher-power modes need a license too" is now "used only in the settings they are certified for; their higher-power modes may need a license". The FCC certification of each product differs.
4. **Range check (fixed).** RC Aviation 30 asks for a radio range check. 2-hands-1 now lists "radio link and range".
5. **Charging sign-off aligned with the parent (fixed).** The Drone Operations review has an adult oversee charging from rung 20 until the 35 sign-off. Rung 2 here gates solo charging on the same sign-off, and the safety text now says "the same sign-off as Drone Operations 35".
6. **Call-sign identification (not fixed, note).** A licensed amateur video transmitter must identify with the operator's call sign, usually through the on-screen display. A later minor version could add this to rung 3's safety text.
7. **Unverified links.** The MultiGP and Betaflight subpages, FCC and ARRL should be confirmed by the next link pass.

## Fixes made
- `rungs/line-of-sight-pilot.md`: Remote ID in 2-head-1, range in 2-hands-1, and the charging sign-off wording in the safety text.
- `rungs/goggles-with-an-observer.md`: an experienced observer in 3-head-1 and in the example, and the license wording for certified systems in the safety text.
- `docs/dossiers/fpv-flying.md`: the RC Aviation 30 decision recorded, and Remote ID added.

## Safety Gate note
I agree with the drafter's recommendation (a) for every gate:
- **Rung 2:** TRUST, an allowed site and an adult at the first real flights. Charging is watched until sign-off (the Robotics 35 pattern, the same as Drone Operations 20 to 35).
- **Rung 3:** an observer for every goggles flight, as the FAA rule and AMA 550 require, and an adult at the first goggles flights. A parent or mentor confirms the video system's license status before the first goggles flight.
- **Rungs 4 and 5:** the battery is unplugged and propellers are off on the bench, and soldering follows the Soldering gate. Race events run under the organizer's rules, and a qualified adult approves freestyle sites.
