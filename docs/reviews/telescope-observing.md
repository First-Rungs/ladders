# Review: Telescope Observing 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Working tree in /home/user/ladders, uncommitted.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (151 ladders, all checks passed), `node site/build.mjs` (151 ladders, 1248 rung pages) pass before and after the fixes. `npm run calibration` raises no flag for this ladder or Astronomy.
2. **Format.** 4 named rungs (Naked-Eye Sky, Binoculars and Star Charts, Setting Up a Small Telescope, Observing Log and Dark Skies); 4, 4, 4 and 6 can-dos. Head, hands and heart on every rung. IDs use the rung order (`telescope-observing-4-heart-1`). Every can-do starts with "Can", is yes/no observable and has a mentor check. No ages, points, percentages, "kid(s)", Patrol Family idiom or hype words. "A young person" in `why_it_matters` is the mission wording VOICE.md allows there. Credit is "First Rungs". Version 1.0.0, status draft.
3. **Rung logic.** Eyes → binoculars and charts → telescope setup and star-hopping → log, dark skies and the full rung 20 set. Each is a real step; star-hopping appears at rung 3 before it is required at rung 4.
4. **Sources (6 fetches).** Sky Puppy page: confirmed (15 constellations drawn and found without aids, five binocular deep-sky objects including the Pleiades, the Milky Way, North Star or Southern Cross, a log with date, time, seeing and transparency, a sketch of Jupiter's moons or a lunar crater, mentor sign-off or club officer review, no League membership needed). NASA Night Sky Network binoculars page: confirmed (the two numbers, binoculars first, steadying on a tripod, Moon craters, the Pleiades). AAS eye safety: confirmed (inspect and discard damaged viewers, pinhole projection, never look through unfiltered optics while wearing viewers, filters go on the front of optics). Constellation Hunter (northern): confirmed, with a wording fix below. DarkSky night sky quality survey and Globe at Night (ways-to-learn links): both load and say what is claimed. Unverified in this review: Astronomical League program list (`?p=8474`), Universe Sampler PDF, NASA Skywatching, Night Sky Network hub, Stellarium, OpenStax, NASA Space Place, Crash Course Kids, the Scouting America page; all are already cited by the live Astronomy ladder.
5. **Originality.** Can-dos are First Rungs' own wording. Rung 4 restates Astronomy rung 20 (First Rungs' own text) by design. Sky Puppy and NASA content are paraphrased as facts, not copied. The Astronomy merit badge is cited only, kept off the crosswalk, and no ladder or rung name uses a merit badge title.
6. **Automation check.** Sound: star-hopping without go-to, retracing the hop, logging only what was seen and flagging doubtful sightings keep the judgment with the observer.
7. **Icon.** `icon: astronomy` (telescope on a tripod with a green star) is the natural first-step share per brand/ICONS.md; the pairing is already in `brand/ICON-MAP.csv`.

## Points checked hardest
- **Top rung fully meets Astronomy 20: yes.** Line by line: 4-head-1 = 20-head-1 (mentor check adds the planet question); 4-head-2 = 20-head-2; 4-hands-1 = 20-hands-1; 4-hands-2 = 20-hands-2; 4-hands-3 = 20-hands-3 plus "over several weeks" and "only what they actually saw"; 4-heart-1 = 20-heart-1 plus "for the eyes alone". Evidence matches rung 20's (several weeks of log plus a watched session, mentor-attested). Rung 25 adds seasons and eclipses, light-years, data from telescopes and spacecraft, a checked observing program and community science, none of which this ladder teaches, so 20 is right and `next` → Astronomy 25 is right.
- **Solar safety: sound.** No rung puts any optics on the Sun. Rungs 1 and 2 allow only ISO 12312-2 glasses for the eyes alone, with an adult, or pinhole projection; binoculars are capped in daylight and the finder is lined up at night. Rungs 3 and 4 state that filtered solar telescope viewing is not part of this ladder and waits for the Astronomy rung 35 Safety Gate, with the one exception the live Astronomy 20 already allows (a club, school or observatory session where a qualified adult has fitted a full-aperture solar filter). Rung 3 said only "the filter"; now names a full-aperture solar filter to match Astronomy 20 and 35. No hazardous instructions anywhere.
- **Sky Puppy at rung 4: consistent.** Astronomy places it at rung 20 with the same caveat (it does not show the explanation or light-pollution can-dos). The program is limited to the youngest observers; the crosswalk note says the program sets its own eligibility without stating an age, which keeps ages out of ladder text.
- **Night safety** follows Astronomy 10 to 20 (trusted adult or adult-run event, cold, red light, roads, water and drop-offs, heavy mounts with an adult).

## Findings, ranked
1. **Rung 3 solar exception did not name a full-aperture filter (fixed).** Both the safety entry and the Safety section now match Astronomy 20's wording.
2. **Constellation Hunter described loosely (fixed).** Source note and dossier said the list is "planned around what is up each night"; the page is a checklist of the constellations north of the ecliptic, which the observer can draw up with a planisphere.
3. **Rung 3's solar safety line sits on the heart can-do (minor, not changed).** It would read more naturally on `telescope-observing-3-hands-1`, which already carries the daylight-cap rule; harmless as is.
4. **Sky Puppy also asks for two traditional constellation stories (minor, open).** The top rung does not cover them; the crosswalk is "readiness, not requirement", so this is not blocking.

## Fixes made
- `ladders/telescope-observing/rungs/setting-up-a-small-telescope.md`: solar exception names a full-aperture solar filter fitted by a qualified adult at a club, school or observatory session (safety entry and Safety section).
- `ladders/telescope-observing/ladder.yaml`: Constellation Hunter `used_for` corrected.
- `docs/dossiers/telescope-observing.md`: Constellation Hunter description corrected.

## Ready to merge
Yes, as a Draft. No new Safety Gate: the ladder stays below the Astronomy rung 35 gate and leaves filtered solar viewing to it, which this review agrees with.
