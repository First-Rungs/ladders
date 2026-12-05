# Review: Hiking 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/hiking`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111 pass, 0 fail), `npm run check` (all checks passed, 64 ladders) and `node site/build.mjs` (64 ladders, 651 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/hiking/`, `docs/dossiers/hiking.md`, `icons/hiking.svg` and this review.
2. **Format.** Four named rungs with 6, 5, 6 and 6 can-dos. Head, hands and heart are on every rung. Every can-do starts with "Can", is yes/no and has a mentor check that is repeated in the body. IDs use the rung order (`hiking-4-head-2`). Body headings are present, with at least 3 kinds in ways to learn on every rung. Version 1.0.0, status draft, credit to First Rungs. No ages, numbers as targets, "kid(s)", Patrol Family idiom, hype words, dates or named advisers.
3. **Icon.** `icons/hiking.svg`: 48 grid, ink line 2.25, one green idea (the zigzag tread line under the boot), secondary lacing at .55 opacity, `<title>` Hiking. On a contact sheet at 64 and 24 px it reads as a boot. It cannot be confused with Wilderness Skills (tent and tree), Map and Compass, Outdoor Leadership and Guiding or the Outdoors family sunrise. Agree that it gets its own icon: a child would draw a boot, not a tent. The ICON-MAP row is a follow-up.
4. **Sources.** Opened with WebFetch:
   - Scouting America Hiking merit badge page. Requirements 3 to 5 cover conditioning, four long continuous hikes and one longer one, each with a written plan (route, clothing and gear list, trail lunch) approved in advance by the counselor, and a report after each hike. This matches the rung 4 topics and the crosswalk note. Requirements 1 and 2 load dynamically and were not visible, so they are **unverified**.
   - NPS Hike Smart (home.nps.gov). It covers knowing limits, letting the slowest hiker set the pace, a turnaround time, a trip plan left at home, yielding to uphill hikers and not relying on a phone. Confirmed.
   - NPS Ten Essentials. It lists the ten categories. Confirmed.
   - American Hiking Society Safety and First Aid index. Its 14 topics include blisters, dehydration, hot weather, sun, lightning, ticks and lost outdoors. Confirmed. I also opened two articles the drafter had not opened. Hot Weather Hiking gives the heat exhaustion and heat stroke signs and confirms that heat stroke is an emergency. Crossing a Stream says to assume water is faster and deeper than it looks, and that even shallow water has real force.
   - Wisconsin 4-H Hiking Curriculum Series. Its three levels run from trail and camp basics to single-day hiking (clothing, daypack) to backpacking. That supports the "youth progression check" use, and the level titles are correctly not reused.
   - Already cited on live ladders, so counted as previously checked: NPS Trip Planning Guide, WTA Tell someone your plan, USDA If You Get Lost, NWS backcountry lightning PDF, LNT 7 Principles, NPS Junior Ranger, CalTopo, Open Library OL2724511W (Curtis), and the REI and The Mountaineers YouTube channels.
5. **Originality.** The can-dos, summaries and bodies are First Rungs' own words. Merit badge requirements are cited by topic only, with no requirement wording. "Hiking merit badge" appears only as Scouting America's credential name. Several rung 1 and 2 can-dos and mentor checks repeat Wilderness Skills rungs 0 and 10 almost word for word. That is First Rungs' own CC BY text, kept that way so the two ladders agree. The dossier wrongly said "without copying wording" (fixed).

## Points checked hardest
- **counts_toward wilderness-skills 10: agree.** Wilderness Skills 10 ("Hikes a trail prepared") covers the Ten Essentials, finding one's place on a trail map, layering, a half-day hike carrying one's own kit, and a trip plan with check-in. Rung 2 here meets all of it, and the top rung meets it with room to spare. Wilderness Skills 20 is all overnight campcraft and 30 is map, compass and stoves, so neither is met. Rung 4 does more than field rung 10 asks for: it plans and leads a day hike, much like Outdoor Leadership and Guiding 20 (gear list, head counts, an adult in charge). It does not fully meet that rung, which also asks for leading younger children and taking the adult's call, so I added it as `next` and in `feeds`, not to `counts_toward`.
- **Beginner calibration.** Rung 1 is concrete and welcoming for young learners on a family walk: markers, water, the whistle, saying when they need a stop. The steps are real: a short family walk, then a half-day prepared hike, then a full day with judgment (weather, turnaround, hot spots, heat and cold), then planning and leading peers. This compares well with Map and Compass (Finds North to Any Conditions) and Wilderness Skills 0 to 10.
- **Safety and no Safety Gate: agree.** An adult is on every hike at every rung. Each rung page says so, and so does the scope. At rung 4 a qualified adult approves the plan, answers for the group and can overrule any decision. Adult-free travel is left to the gates already with Jordan (Wilderness Skills 60, Map and Compass Any Conditions). No can-do asks for anything a gate would cover: no fire, no overnight, no off-trail travel, no treatment beyond hot spots. Lightning guidance follows the NWS. The heat and cold can-do is about recognizing a problem and fetching the adult, and it names emergencies. Wilderness Skills 0 to 50 likewise carry no gate.
- **Automation check: passes.** `hiking-4-head-2` asks the learner to judge an app's or guidebook's distance, climb and time against the map and the group's real pace. It does not ask the learner to produce numbers an app gives. Rung 4's "Not yet" names copying an app's time.

## Findings, ranked
1. **Stream crossings left open (fixed).** The scope put only "stream crossings above the knee" out of scope, which implied that knee-deep wading was fine. Moving water at that depth can knock over a young hiker, and the AHS article warns that even shallow water has real force. The scope now says the learner crosses only on a bridge or dry stepping stones, or turns back, and rung 3's safety entry says the same.
2. **Heat stroke sign (fixed).** The emergency signs at rung 3 said "hot dry skin". A hiker in exertional heat stroke may still be sweating, so "dry" can delay the call. It now reads "very hot skin (dry or still sweating)" in both front matter and body.
3. **"Qualified adult" undefined at rung 4 (fixed).** It now says what qualified means for a day hike: knows the route, can give first aid and carries a way to call for help. Fixed in both places.
4. **Leadership content had no onward path (fixed).** Outdoor Leadership and Guiding 20 was added to rung 4 `next` and to `feeds`.
5. **Dossier inaccuracies (fixed).** It claimed no wording was reused from Wilderness Skills, and it called Curtis's book a "NOLS" manual. Both are corrected.
6. **Crosswalk note (tightened).** It now says the badge's hikes are each planned and approved by a counselor.
7. **Merit badge requirements 1 and 2 unverified (open, not blocking).** The crosswalk is "about this rung" and labelled a proposal.
8. **US-only sources (minor).** These are NPS, USDA, AHS and Scouting America. A later minor version could add other countries' hiking bodies.

## Fixes made
- `ladders/hiking/ladder.yaml`: scope (no wading), `feeds` adds outdoor-leadership-and-guiding, crosswalk note, AHS `used_for`.
- `ladders/hiking/rungs/reads-the-day.md`: heat stroke sign wording; no-wading line in the `hiking-3-hands-2` safety entry (front matter and body).
- `ladders/hiking/rungs/leads-a-day-hike.md`: definition of the qualified adult (front matter and body); `next` adds Outdoor Leadership and Guiding 20.
- `docs/dossiers/hiking.md`: reuse note, book attribution, stream-crossing scope, next note.

No can-do text or ID was changed.

## Follow-ups (shared files, for the consolidation pass)
- `brand/ICON-MAP.csv`: add `hiking,hiking`.
- `ladders/wilderness-skills/ladder.yaml`: add `hiking` to `related_ladders.feeds` or `builds_on` as the parent's back-link.

## Safety Gate
None proposed, and none needed. Every hike at every rung has an adult on it.

## Ready to merge
Yes, as a Draft. Status stays `draft` until a hiking leader or outdoor educator reviews it, especially the rung 3 heat and cold wording.
