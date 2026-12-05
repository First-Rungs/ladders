# Review: Emergency Preparedness (skill, authored, 1.0.0)

Reviewed by the Independent Review (did not write the draft). Pull request #236, branch `parallel-07/emergency-preparedness`.

## Verdict
PASS WITH FIXES.

## Checks
- **Build:** `npm test`, `npm run check` and `node site/build.mjs` pass; `api/_ladders.js` unchanged; the diff touches only `ladders/emergency-preparedness/`, `docs/dossiers/emergency-preparedness.md` and this review.
- **Sources:** the proxy refuses curl, so key pages were opened with a web fetch. Confirmed: Red Cross Prep Champion (online lessons for grades 3 to 5: coping and staying calm, home fire safety with smoke alarms and escape plans); the Red Cross Pillowcase Project URL now opens the Prep Champion page, as the dossier says; Ready.gov youth pages (make a plan, tools for families and people who work with youth); Ready.gov Emergency Supply List (basic kit, additional items such as medicines, infant and pet supplies, maintenance, kits at home, work and car; flashlight, no candles); NOAA Weather Radio (carries non-weather hazards too); Scouting America Emergency Preparedness merit badge (requirement 1 is the First Aid merit badge); Nemours KidsHealth 911 article (giving the dispatcher the facts; it does not itself describe role-play). Unverified (not reopened, reused from live ladders): NFPA escape planning, 4-H programs page, Red Cross First Aid app, American Red Cross YouTube.
- **Originality:** no copied or closely reworded institution text; the merit badge is named as Scouting America's and listed as readiness at the top rung, not a requirement. The ladder name is the catalog's plain field name; rung titles are our own.
- **Template and format:** five rungs, 4 or 5 can-dos each with head, hands and heart present; IDs use the rung order; every can-do starts with "Can"; required headings present; version 1.0.0, status draft.
- **Calibration:** see findings. Counts toward Emergency Management 15, confirmed after two small fixes.
- **Safety:** see the Safety Gate note.
- **Voice:** no "kid"/"kids", hype, ages, percentages or dates in plans; no Patrol Family words.

## Findings (ranked)
1. **Emergency Management 10 and 15 had two small gaps.** EM 10's role-play call includes staying on the line until told to hang up; rung 1's call did not. EM 15's alert-channel can-do includes why the family uses more than one; rung 3's did not (only its Not-yet line said so). Both added, so every can-do of EM 10 and 15 is met. EM 20 is rightly not met (its everyday first aid can-do is left to First Aid; rung 5's `next` points to both). EM 25 is not met (no IS-100.C). Counts toward EM 15 is sound.
2. **Family Life: not added to counts_toward.** The top rung meets no Family Life rung whole. Family Life 5 asks the learner to point out what at home is for adults only (knives, the stove, medicines, cleaning products) and Family Life 0 asks for handwashing and naming household jobs; neither is a can-do here, and rungs 10 and above add chores and laundry. Unlike Home Repairs, which has an explicit adults-only can-do, here the adult-only items sit in safety notes. Family Life stays in `feeds`; this ladder covers the emergency-plan can-dos of Family Life 10 and 30 but not those rungs whole.
3. **Source claims tightened.** "Free" was dropped from the Prep Champion titles (the page does not say so) and replaced with its stated grades 3 to 5; the KidsHealth `used_for` now says what the article supports (what to tell a dispatcher) and that the role-play practice is the ladder's own.
4. Minor, left as is: rung 5's tabletop and "follow the people in charge" can-dos closely echo Emergency Management 25 (both First Rungs text, so not an originality issue; they make the step to EM 25 smooth).

## Fixes made
- `emergency-preparedness-1-hands-2`: adds "and staying on the line until told to hang up".
- `emergency-preparedness-3-hands-1`: adds "say why the household uses more than one".
- Prep Champion titles in rungs 1 and 5 and in sources: "free" replaced with "grades 3 to 5".
- `ladder.yaml` sources: KidsHealth `used_for` reworded to match the article.

## Safety Gate
Agree with the drafter's recommendation (a), gate at rung 3: utility shutoffs are pointed out only; adults operate the water valve and panel, and only an adult or the gas company touches the gas; generators are run only by adults, outdoors and away from openings, because of carbon monoxide; kits use flashlights, never candles, and an adult packs medicines, matches, lighters and fuel; drills use no real smoke or flame and practice calls are role-plays without dialling. Group projects and lessons for younger children run with a responsible adult in charge, and no can-do trains a role in a real response (that stays on Emergency Management with trained instructors). This matches the Home Repairs and Family Life gates for gas and mains electricity.
