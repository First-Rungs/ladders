# Review: Weather Observing 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Batch 03, working tree in /home/user/ladders, uncommitted.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (204 ladders, all pass), `node site/build.mjs` (204 ladders, 1665 rung pages) all pass before and after the fixes. `npm run calibration` reports nothing for this ladder (it maps no credential).
2. **Format.** 4 named rungs, 23 can-dos (5, 6, 5, 6). Head, hands and heart on every rung. IDs use the rung order (`weather-observing-4-hands-1`), as ruled for skill ladders. Every can-do starts with "Can", is yes/no observable and has a mentor check. All four body headings plus Safety. No ages, percentages, points, "kid(s)" (only in the proper names of two outside resources), Patrol Family idiom or hype. `icon: meteorology` reuses `icons/meteorology.svg`, as a skill ladder under its field ladder may; no new icon to judge.
3. **Rung logic.** Sky, Sun and Wind (about Meteorology 5 to 10) → Instruments and a Weather Record (about 15) → Clouds, Fronts and Forecasts (between 15 and 20) → A Weather Station and the Weather Map (20). Each is a real step: a shaded thermometer and three cloud shapes, then a sited gauge and honest two-week record, then all ten cloud types, map symbols and a checked week of forecasts, then the full station, map and community science reporting. Fine-grained enough for the 0-30 band it serves.
4. **Sources.** Six fetches, all on links the dossier marked not opened (see Points checked hardest). None broken.
5. **Originality.** Rung 4 restates Meteorology 20 and rungs 1 and 2 reuse a few Meteorology 10 and 15 can-dos: First Rungs' own CC BY text. Other can-dos and bodies are original. Nothing from the Weather merit badge requirements is copied or closely reworded; the ladder and rung names are not the badge title.
6. **Automation check.** Sound. Rung 2 forbids filling missed days from an app, rung 3 checks forecasts against the learner's own observations, and rung 4 asks the learner to explain a large difference from an official station or app reading rather than copy it.

## Points checked hardest
- **Top rung FULLY meets Meteorology 20: yes.** Each of the six rung 20 can-dos is matched one for one on rung 4. head-1, head-2, hands-2 and hands-3 are word for word. hands-1 is the full field text plus a comparison with an official station or app. heart-1 is the full field text with "or ask to be driven" added, a superset. Rung 4's mentor checks match or extend the field's, and its three `safety:` entries copy the field's rung 20 entries. `next` points to Meteorology 25, which adds air masses, global winds, radar and satellite and dew point that this ladder does not teach; 20 is the right count.
- **Safety: no new gate, correctly.** Nothing here passes Meteorology 20. Storm spotter reporting and balloon launches stay out (Meteorology 35 gate), no storm chasing, no roof, ladder or mast work by the learner, no flood water, a parent signs a minor up for CoCoRaHS or GLOBE. The flood wording ("a few inches ... can knock a person over, and a little more can float a car") is consistent with the NWS page (about six inches, about a foot).
- **NWS safety links (lightning, flood, heat).** Flood page confirmed. Lightning and heat pages resolve but are index pages; the specific tips (half-hour wait, hard-topped car, heat illness signs) sit on linked subpages, not opened. The guidance matches the live Meteorology 20 wording, already reviewed. Links kept.
- **Weather merit badge page.** Opens; its topics match the dossier's cross-check (safety and watch versus warning, pressure and fronts, clouds by height, water cycle, instruments or a log). Cited only, not on the crosswalk.
- **Ready.gov preparedness page for children and the Weather Prediction Center.** Both resolve. The Ready.gov page offers a family plan; it does not itself name an emergency kit (fine for a ways-to-learn link). The WPC text fetch returned only forecast discussions, so the maps (images) are unverified by text; the site is the right home for them.

## Findings, ranked
1. **Sources marked "not reopened" though now checked (fixed).** `ladder.yaml` notes for lightning, flood, heat and the merit badge updated to say what the review confirmed and what it did not.
2. **Dossier lacked a record of the review's fetches (fixed).** Added "Opened by the Independent Review".
3. **Unverified links (open, minor).** SciJinks, the Complexly video channel and the NWS CoCoRaHS Chicago page were opened by neither the drafter nor this review in this draft; all are carried over from the live, reviewed Meteorology ladder. The nightly link check covers them.
4. **Rung 4 Safety body names tornado shelter, which has no `safety:` entry (minor, not changed).** It mirrors Meteorology 20, which does the same; the shelter rule is gated on rung 2.

## Fixes made
- `ladders/weather-observing/ladder.yaml`: source notes for NWS lightning, flood and heat pages and the Weather merit badge page corrected.
- `docs/dossiers/weather-observing.md`: section "Opened by the Independent Review" added.

## Ready to merge
Yes, as a Draft. No Safety Gate to send to Jordan: the review agrees with the dossier's option of no new gate, since every hazard is covered by Meteorology's existing rung 10 to 20 safety entries and the rung 35 gate is not reached.
