# Independent Review: icons batch 16

Reviewed Fri 18 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-16`, based on `4650e89b`; reviewed before the batch was committed. 22 changed icons and one `brand/ICON-MAP.csv` line, checked against `brand/ICONS.md` and each ladder's `ladder.yaml` (three icons have no ladder yet: Blacksmithing and Metalsmithing, Chinese Calligraphy, Technical Writing; checked against `catalog/catalog.csv`). Rendered and viewed at 64 px and 24 px beside the old versions, beside likely lookalikes, at 24 px enlarged, and against all 635 icons in `icons/`. Padding measured from the rendered geometry with stroke included. `node tools/check.mjs` passes. No web use.

## Verdict: PASS (after fixes)

First verdict: PASS WITH FIXES. Nineteen icons passed and three needed a redraw; all three are now fixed (see Re-check). The sections from Required fixes to ICON-MAP describe the first round. No old version is better and none should be restored: the replaced drawings were either lookalikes (Wilderness Survival and Sports Officiating, Emergency Communications and Esports, Citizen Science and Biology, Hospitality and Food and Beverage Service, Tourism and Education Administration) or hard to read (Gunsmithing, Terrain Park, Trail Stewardship, Action Camera Filming).

## Required fixes

Each suggestion was rendered at 64 px and 24 px and keeps at least 3.9 units of padding. The drawer may solve it another way.

1. **wilderness-survival: the green flame is off-scope.** The ladder's `scope` sends building and lighting fires to Fire Building, which has its own Safety Gate. Its own rungs are staying put, packing, shelter and signals. The flame also reads as a water drop at 24 px and repeats Wildland Fire's. Keep the lean-to and make the green idea a signal, a bright flag on the post (rung 3 is "Shelter and Signals"):
   `<path d="M5 42h38M7 38l22-22M29 42V6"/><path d="M11 34 9 27M17 28l-2-7M23 22l-2-7" opacity=".45"/><path d="M29 6h13l-4 5 4 5H29" stroke="#0B7A53"/>`
2. **whitewater: it draws calm water.** A level boat on a gentle swell reads as a rowing boat on a lake and sits close to Paddlesports. The paddle also runs into the gunwale at 24 px. Tilt the boat, keep the paddle clear of the hull and make the green water steep and choppy:
   `<g transform="translate(0 -1) rotate(-14 24 24)"><circle cx="24" cy="10" r="4"/><path d="M24 14v10M12 14l24 6"/><path d="M6 23c4 6 10 8 18 8s14-2 18-8c-5 1.5-11 2-18 2s-13-.5-18-2z"/></g><path d="M5 42l7-6 6 6 7-7 6 7 6-7 6 7" stroke="#0B7A53"/>`
3. **emergency-communications: the headset reads as a hood.** With no ear cups, the green line at 24 px is a hood or helmet outline. Add cups and tighten the band (shoulders unchanged):
   `<circle cx="24" cy="18" r="6.5"/><path d="M8 43c0-8 6-12 16-12s16 4 16 12"/><g stroke="#0B7A53"><path d="M13 16a11 11 0 0 1 22 0"/><rect x="11" y="16" width="4" height="7" rx="1.5"/><rect x="33" y="16" width="4" height="7" rx="1.5"/><path d="M35 23c0 3-3 4.5-7 4.5"/></g>`

Re-render `brand/sheets/batch-16.png` after the fixes.

## Icons

**Style (all 22).** Correct viewBox, stroke width, caps and joins; only `#14181F` and `#0B7A53`; no fills or text (Chinese Calligraphy's 人 is the allowed script mark). One green idea each. Every `<title>` matches the ladder or catalog name. Nothing off-limits.

| Icon | Result |
|---|---|
| action-camera-filming | Pass, with a watch item. Clear green camera on a mount; the old one looked like a loaf of bread. |
| blacksmithing-and-metalsmithing | Pass. Padding only; hammer top now 3.5 from the edge. |
| chinese-calligraphy | Pass. The brush now says calligraphy. Distinct from Chinese Characters (same 人, but in a practice square). |
| citizen-science | Pass. A leaf on a phone; clear of Biology's magnifier and of the other phones (Personal Safety, App Making, UX Design). |
| electric-motors | Pass. Padding only. |
| emergency-communications | **Fix 3.** Right idea, no longer Esports' headset. |
| fiber-arts | Pass. Centring only. |
| food-handling | Pass. A thermometer in a pot is literal; Boilermaking's gauge sits on a closed tank. The old one read as a signpost. |
| gunsmithing | Pass. A long gun lying level over a bench line with a green screwdriver: repair, pointed at no one. Distinct from Rifle Shooting (diagonal, scope). The old one read as a megaphone. |
| hair-braiding | Pass, with a watch item. Centring only. |
| hospitality-management | Pass. Luggage cart. The green case is not the Hospitality & tourism family icon (a large ink suitcase with a green tag). |
| mental-math | Pass. Centring only. |
| music-composition | Pass. Note on a staff plus a green pencil says writing music; distinct from Music Reading (boxed sheet) and Writing. |
| psychology | Pass, with a watch item. Centring only. |
| service-club-leadership | Pass. A club banner with a heart; the hanging rod keeps it apart from the Cybersecurity and Law Enforcement shields. The old one read as a target. |
| snowboarding | Pass. Moved up 4; board no longer near the bottom edge. |
| technical-writing | Pass. Padding only. |
| terrain-park | Pass. A rider in the air over a kicker; works for skis or a board. |
| tourism-recreation-and-sport-management | Pass. Signpost; distinct from Weather Observing (arrow vane) and Cross-Country Running (hills with a small sign). |
| trail-stewardship | Pass. Trail and green shovel; far clearer than the old one. |
| whitewater | **Fix 2.** Better than the old cap-and-boat, but the water is calm. |
| wilderness-survival | **Fix 1.** The lean-to is good; the flame is not this ladder's. |

## ICON-MAP

`model-rocketry,model-rocketry` is correct. The ladder sets no `icon:`, `icons/model-rocketry.svg` exists, so `iconFor` in `site/build.mjs` already shows it; the old line (`aerospace-engineering`) was wrong. Comparing every ladder to the map finds no remaining row that disagrees with the site.

## Re-check

The three redrawn icons and the re-rendered `brand/sheets/batch-16.png` were viewed at 64 px and 24 px beside their lookalikes. All three are confirmed. They use the geometry suggested in this review, so this pass checks the drawn result but is less independent than the first.

- **wilderness-survival:** Pass. Shelter with a green signal flag, no fire. Distinct from Golf (flag with hole and ball), Education Administration and Wilderness Skills.
- **whitewater:** Pass. The tilted boat over steep green water reads as rough water, and the paddle clears the hull. Distinct from Paddlesports, Rowing and Kayaking.
- **emergency-communications:** Pass. Reads as a person in a headset at 24 px. Distinct from Esports (headset alone).

Padding is at least 3.9 units on every side, titles are unchanged, the sheet matches the SVGs and `node tools/check.mjs` passes.

**Final verdict: PASS.** No required fixes remain.

## Watch items (not blocking)

- **whitewater**'s paddle is a plain line with no blades. It reads at both sizes because of the boat and water; add blades only if there is room.
- **334 published ladders have no row in `ICON-MAP.csv`** (for example `whitewater`, `terrain-park`, `gunsmithing`), although `brand/ICONS.md` says every pairing is recorded there. This was so before the batch. Generate the map from `iconFor`, or check it in `tools/check.mjs`.
- **psychology and hair-braiding are still tight.** Psychology keeps 2.0 to 2.4 units on every side and Hair Braiding 2.0 top and bottom, against "about 4". Better centred than before, but only a smaller redraw will fix them.
- **action-camera-filming** is the third camera on a stand, after Online Video Making and Stop-Motion Animation. Colour and proportions separate it, but nothing says "action". Do not add another camera on a stand.
- **terrain-park** has a cramped figure at 24 px; the board and kicker carry it.
- **trail-stewardship**'s two curves could be read as a stream; the shovel carries it.
