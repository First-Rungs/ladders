# Review: Camping 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/camping`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (all pass, 64 ladders) and `node site/build.mjs` (64 ladders, 651 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/camping/`, `docs/dossiers/camping.md` and this review. No icon file: the ladder shares `icons/wilderness-skills.svg`, which exists.
2. **Format.** Four named rungs (Backyard Night, First Campout, Sleeps Warm, Camps Well, Helps Run a Group Camp), 23 can-dos (5, 6, 6, 6), head, hands and heart on every rung. Every can-do starts with "Can", is yes/no and has a mentor check repeated in the body. IDs use the rung order (`camping-3-hands-2`). Body headings present; every rung has 4 kinds of ways to learn. Version 1.0.0, status draft, founding maintainer credit as on other ladders.
3. **Sources.** Opened by Review: NPS Backyard Camping (exists; start in the backyard, house close for bathroom, bad weather or nerves; supports rung 1), NPS Before the Trip (group limits, park rules on food storage, fires and pets, itinerary, test gear: all confirmed), USDA Forest Service food page (coolers and ice, raw apart from cooked, hand washing, vehicles, hanging food; "food lockers" appear as campground storage boxes: close enough), MSU Extension 4-H tent camping guide (tent assignments and youth and adult separation, site hazards incl. dead trees, lighting and overnight checks, weather plan: confirmed), Recreation.gov three steps (confirmed), American Camp Association home (accreditation and finding a camp: confirmed), Scouting America Camping merit badge (requirements compared below). NPS campground page: does **not** sort sites into drive-in, walk-in and backcountry as the draft said (finding 1). Previously checked on live ladders: CDC water treatment guide, NWS backcountry lightning PDF, Scouts BSA program page, Backpacker's Field Manual (Open Library), REI YouTube, 4-H home. Nothing left unverified.
4. **Originality.** Compared rung 4 with the merit badge's duty roster (4a), helping a group prepare (4b) and gear checklist (7a) wording: the ladder names the same topics in its own words; no requirement text is reused. The badge's title appears only as a cited credential, never as First Rungs' own. `camping-3-head-1`, `3-hands-1`, `3-hands-2` and `3-heart-1` closely follow Wilderness Skills 20's own can-dos, which is First Rungs' text and intended.
5. **Voice.** "The learner" throughout; no "kid(s)" (the only hit is inside the Recreation.gov URL, whose display title says "children"); no hype, exclamation marks, emoji, Patrol Family idiom, dates, months or years. Days of the week and "spring" in examples are fine.
6. **Automation check.** Forecast, booking and packing-list apps are reframed as things the learner judges (turn a forecast into a group plan, check a list against the bag). Agree.

## Points checked hardest
- **counts_toward wilderness-skills 20: agree.** All five Wilderness Skills 20 can-dos are met by the end of rung 3: tent site (`3-head-1`), own tent and warm night (`3-hands-1`), food and scented items stored per site rules (`2-hands-2`), water treated with an adult checking (`3-hands-2`), fair share of chores (`3-heart-1`). Rung 30 needs map and compass, weather signs and a stove, which this ladder leaves out by design, so 20 is the honest claim; rung 4's `next` to Wilderness Skills 30 is right. Calibration against Map and Compass (counts toward 30 from rung 3 of 5) is consistent.
- **Low rungs.** Backyard Night is concrete and welcoming (pack from a list, help pitch, spend the night, speak up when cold or scared, stay put and whistle if lost) and parent-attested. Each rung adds a real step: with a partner at a campground (2), alone with weather, water and kitchen (3), helping run a group (4).
- **Safety, no gate: agree.** An adult is present every night at every rung; fires and stoves stay with the adult in existing rings under that day's fire rules, and the ladder never hands the learner fire, fuel or a stove (Fire Building and Outdoor Cooking carry those gates). No fuel burned in a tent (carbon monoxide). First thunder: everyone into a hard-roofed building or closed vehicle (NWS). Water follows the Swimming pattern (lifeguard or qualified adult). Rung 4 never leaves the learner in sole charge of younger children and defers any such role to the Outdoor Leadership and Guiding rung 50 gate already with Jordan. Gates in this repo open where an adult steps back or a hazardous tool passes to the learner; neither happens here, so no new entry for Jordan is needed.
- **Icon.** Sharing Wilderness Skills' tent and tree is right: camping is that field's natural first step, and a tent is what a child would draw for both. If Backpacking or Wilderness Survival later want the same icon, they, not Camping, should get their own.

## Findings, ranked
1. **NPS campground page misdescribed (fixed).** It spans campground, RV and backcountry tent camping but does not define drive-in, walk-in and backcountry sites. `used_for` in ladder.yaml and the dossier's scope sentence reworded to what the page says.
2. **Qualified adult weaker than the parent rung (fixed).** Rung 3's safety entry described the qualified adult as "a parent with the skills for that trip"; Wilderness Skills 20, which this rung counts toward, says "skills and first aid training". Aligned in front matter and body.
3. **Dossier said the NPS backyard page was unopened (fixed).** Now notes Review opened it and that it supports rung 1.
4. **Water rule hangs on the tent can-do (minor, not changed).** Rung 2's no-swimming entry is attached to `2-hands-1` (pitching) because no can-do is about water; acceptable.
5. **Sibling ladders named before they exist (minor).** Safety and scope text names Fire Building, Outdoor Cooking, Backpacking, Leave No Trace and Wilderness Survival, all in batch 02; fine as long as the batch completes.

## Fixes made
- `ladders/camping/ladder.yaml`: NPS campground source `used_for`.
- `ladders/camping/rungs/sleeps-warm-camps-well.md`: qualified adult includes first aid training (front matter and body).
- `docs/dossiers/camping.md`: scope sentence and sources note.

## Ready to merge
Yes, as a Draft. No Safety Gate is needed. Follow-up for the consolidation pass: add `camping` to Wilderness Skills' `feeds` and a `camping,wilderness-skills` row to `brand/ICON-MAP.csv`. Status stays `draft` until an experienced camp director or outdoor educator reviews it.
