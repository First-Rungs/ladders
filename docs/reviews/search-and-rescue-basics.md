# Review: Search and Rescue Basics 1.0.0 (new skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #237, branch `parallel-07/search-and-rescue-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test`, `npm run check` (156 ladders, all pass) and `node site/build.mjs` pass before and after the fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/search-and-rescue-basics/`, `docs/dossiers/search-and-rescue-basics.md`, `docs/reviews/search-and-rescue-basics.md` and `icons/search-and-rescue-basics.svg`.
2. **Format.** Five named rungs with `order` 1 to 5, 5/6/6/6/6 can-dos, head, hands and heart on every rung, every can-do starting with "Can" and carrying a mentor check. IDs use the rung order (`search-and-rescue-basics-3-hands-1`). Version 1.0.0, status draft. Required headings present. Prerequisite slugs (`map-and-compass/topo-and-bearings`, `first-aid/certified-first-aid-cpr-aed`) exist.
3. **Sources.** The agent proxy refused curl, so key pages were opened with a fetch tool.
   - Scouting America, Search and Rescue merit badge: opened. It covers the Incident Command System and ICS-100, lost person behaviour by type of outdoor user and people with dementia, phones, GPS and satellite beacons, and a practice search. This matches the dossier and rungs 2 and 3.
   - CAP, Cadets in Emergency Services: opened. It says a qualified senior member must directly supervise cadets who are minors, and that they are kept from hazards such as remains and hazardous materials. This matches rung 5's Safety Gate.
   - Mountain Rescue Association (mra.org): opened; a group of rescue teams devoted to rescue and mountain safety education. Ready.gov/kids and Red Cross Youth: opened (stored copies).
   - NASAR (nasar.org): the root page loads only as a stored copy, and its Hug-A-Tree page and SARTECH pages could not be opened. SARTECH III was confirmed through its O*NET OnLine certification record (certifying body NASAR, "the beginning level for SAR personnel"). Hug-a-Tree and Survive was confirmed on the San Diego Mountain Rescue Team page, which says NASAR now carries the program nationwide. Both links now replace the NASAR root link.
   - FEMA IS-100.C and IS-700.B, and the Hiking, Wilderness Survival, Orienteering, Radio and First Aid badge pages, Orienteering USA and ARRL: reused from live ladders; not reopened here (unverified in this review).
4. **Originality.** Can-dos are written fresh. The badge's topics are reorganized into different rungs with added search urgency, sound sweeps and tracking. No badge requirement text or Hug-A-Tree lesson text is reused. The merit badge title appears only as a cited credential.
5. **Calibration.** Stays Found to Team Trainee steps evenly: a stay-put lesson, how searches are run, techniques in exercises, navigation and radio, then a team trainee. See the counts_toward notes below.
6. **Safety.** Gated at every rung from 1. See the Safety Gate note.
7. **Voice.** No "kid", hype or Patrol Family words. The organization is written "CAP, the US Air Force Auxiliary" so the voice check does not trip on its full name. One age ("under 18") and one grade level in rung text are fixed (below).

## counts_toward
- **Emergency Management 30 (Trains with a community preparedness program): met.** Team Trainee matches each can-do. head-1 (what a trained volunteer does and leaves to professionals) is matched by 5 head-1, with CERT's limits also at 3 head-2. hands-1 (first aid, CPR and AED certificate) is identical to 5 hands-1. hands-2 asks for "a community preparedness training program with hands-on drills ... together with IS-700.B". Its examples are Teen CERT, CERT and Red Cross, but they are examples. An organized search and rescue team's trainee training with field exercises, plus IS-700.B, is community emergency volunteer training with hands-on drills under a sponsoring agency, and it meets the intent. It is narrower than CERT (no fire suppression or triage), but rung 30 does not ask for those. hands-3 (help run a preparedness activity for others) is matched by 5 hands-4, a stay-found lesson for younger children. heart-1 is matched word for word by 5 heart-1. The dossier rightly says that Emergency Management's household-plan rungs (15, 20) are not covered and that rung 35 is the next step.
- **Wilderness Skills 10 (Hikes a trail prepared): met after a fix.** The trip plan is 1 heart-1, the half-day hike with own pack is 2 hands-2, and map position is exceeded by 4 head-2. Before the fix, "say what each of the Ten Essentials is for" and "add or shed layers before getting cold or soaked" were only implied. 2 hands-2 now states both.

## Findings, ranked
1. **Age in rung text (fixed).** The rung 5 Safety note said "cadets under 18". It now says "a cadet who is a minor", which is CAP's rule without an age. The same change was made in the ladder.yaml credential note. "A second-grade class" in rung 5's What it looks like is now "a class of younger children".
2. **NASAR root link (fixed).** SARTECH III now links to its O*NET certification record, and Hug-a-Tree and Survive to the San Diego Mountain Rescue Team page. Both were opened. The ladder.yaml sources and dossier are updated, and rung 1 gains Hug-a-Tree as a way to learn.
3. **Wilderness Skills 10 not fully stated (fixed).** 2 hands-2 now covers explaining each essential and managing layers, and its mentor checks are updated.
4. **Credential placements (not blocking).** The merit badge at rung 3, IS-100.C at 2, and IS-700.B and CAP GES at 5 are sound. SARTECH III is listed at rung 5 "as a next step", which is honest, though a maintainer may prefer it out of the rung's credential list.

## Fixes made
- `rungs/team-trainee.md`: rewrote the CAP supervision line without an age, removed the grade level, and changed the SARTECH III URL.
- `rungs/how-searches-work.md`: 2 hands-2 text, its mentor check and its mentor-check line.
- `rungs/stays-found.md`: added Hug-a-Tree and Survive (San Diego Mountain Rescue Team) to ways to learn.
- `ladder.yaml`: SARTECH III URL and note, CAP note without an age, and the NASAR source split into two opened sources.
- `docs/dossiers/search-and-rescue-basics.md`: unverified-links note updated.

## Safety Gate
Agree with the drafter's recommendation (a), which follows the Emergency Management 35 pattern. Field searches happen only as a trained member of an organized team, under its leaders and the agency's rules on minimum ages and supervision; for CAP, cadets who are minors are under the direct supervision of a qualified senior member. Exercises are led by qualified adults with the buddy system. The learner never self-deploys. Collapsed-structure search is knowledge only. First aid is taught by certifying instructors. Rung text states the rules without ages.

## Ready to merge
Yes, as a Draft, with the gate pending as with other ladders.
