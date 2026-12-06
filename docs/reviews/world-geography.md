# Review: World Geography 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-03/world-geography`, uncommitted working tree.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (217 pass, 0 fail), `npm run check` (446 ladders, all pass) and `node site/build.mjs` (446 ladders, 3462 rung pages) pass before and after the fixes. The questionnaire warning lists field ladders only and does not apply to a skill ladder.
2. **Format.** Four named rungs (5, 5, 5 and 6 can-dos), head, hands and heart on each. IDs use the rung order (`world-geography-4-heart-1`), as ruled for skill ladders. Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words (the only matches are "Commission" and the NPS `/kids/` URL path). `counts_toward: geography 15` is the right id and rung. `who_masters` does not apply (skill ladder).
3. **Rung logic.** The World Map, then Countries and Capitals, then Features, Climates and Biomes, then Knows the World. This follows the National Geography Standards' order (spatial terms, places and regions, physical systems), and each rung is a real step up. Rung 4 widens the earlier rungs to every inhabited continent and adds coordinates both ways, the full sketch map and source checking.
4. **Sources (6 web fetches, the full budget).** CIA World Factbook page, International Academic Competitions olympiad page, geoolympiad.org, NPS Junior Ranger page, National Geographic MapMaker, Crash Course. All opened and confirmed except MapMaker (see fixes). Google Earth, Library of Congress maps, UNGEGN, National Geographic Education search and NCGE standards were not opened in this review. The drafter or the Geography threads opened them, so this review marks them unverified.
5. **Originality.** The rung 4 can-dos closely follow Geography 15's wording. Both are First Rungs' own text, and the overlap is deliberate so the rung can count toward 15. Nothing is taken from Scouting America, the NCGE standards or iGeo material, and no rung uses a merit badge title.
6. **Automation check.** Sound. The ladder keeps the mental map because that is how a learner notices a wrong answer. Rung 4 heart-1 checks a quick search or chatbot answer against a current atlas or official source.
7. **Safety.** No physical hazards and no Safety Gate. Online quizzes (rung 2 hands-1) follow the approved online-activity pattern used by Esports and Game Development. I agree with "no gate".
8. **Icon.** `icon: geography` reuses the existing `icons/geography.svg`, which the schema allows for a skill ladder under its field ladder. No new icon is added, so nothing can be confused with another icon.

## Points checked hardest
- **counts_toward Geography 15: fully met (after one fix).** I compared each can-do with its match.
  - head-1: same requirement. It asks for each continent's largest countries, which is stricter than 15's wording.
  - head-2: same, and it adds "and how".
  - head-3: same controls. It also asks for two places at the same latitude, which 15 asks only in its mentor check. It left out 15's list of example biomes, so that list is now added.
  - hands-1: same.
  - hands-2: same.
  - heart-1: same, and it adds "rather than trusting a quick search or chatbot answer".

  All six can-dos are now matched at the same or a larger size.
- **Respect and disputed places: sound.** No rung names a disputed territory or takes a side. Rung 4 heart-1 and its mentor check ask the learner to describe a disputed border "without taking sides as if it were settled". Not yet names "one side's view" stated as fact. Rung 2 heart-1 rules out stereotypes and calling a way of life "strange". Rung 3 heart-1 frames adaptation to hard climates as skill, not as being "behind". Rung 2 heart-2 covers endonyms and changing names. One small point for an expert: rung 1 says "the seven continents and the five oceans". That is the common English-language model, but some countries teach six or five continents (finding 3).
- **CIA World Factbook sunset: confirmed.** https://www.cia.gov/the-world-factbook/ is now an announcement dated 4 February 2026: "One of CIA's oldest and most recognizable intelligence publications, The World Factbook, has sunset." It also says the Factbook "is gone". The page does not literally say "no longer updated", so the dossier now quotes the page's own wording. Leaving the Factbook out of the citations is correct. Other ladders that cite it should be checked (follow-up, outside this review).
- **Competitions: real and accurately described.**
  - The IAC page states that the US Geography Championships exist so that American students have a way to qualify for iGeo. It says the top four Varsity Division national finishers form the team, with the fifth and sixth as alternates.
  - geoolympiad.org states that iGeo is held under the auspices of the International Geographical Union and organized by the IGU Olympiad Commission. It also confirms that teams come from national olympiads and that it has a written test, a multimedia test and a fieldwork exercise, for students older than this ladder's range.
  - The dossier's description ("older secondary students", "adds a multimedia test and a fieldwork exercise") and the publisher names in `ladder.yaml` are accurate.
  - Mapping no rung here to iGeo is right, because Geography maps Team USA at 70.

## Findings, ranked
1. **Rung 4 head-3 did not name the biomes Geography 15 lists (fixed).** I added the same examples so the match is plain to a reader.
2. **MapMaker link redirects (fixed).** `https://mapmaker.nationalgeographic.org/` returns 302 to a National Geographic launch-guide page, not the tool. I removed it from rung 1, which still has three resources of three kinds (tool, website, video). Other ladders that cite this URL may need the same check.
3. **Continent model (minor, not changed).** "Seven continents" is the usual English-language teaching model. An expert reviewer may add "in the model used here" for learners taught six or five.
4. **Dossier wording on the Factbook (fixed).** It now quotes the CIA page and gives its date.
5. **Five sources unverified in this review** (Google Earth, Library of Congress maps, UNGEGN, National Geographic Education search, NCGE). The drafter opened three of them, and the Geography threads opened the other two.

## Fixes made
- `ladders/world-geography/rungs/knows-the-world.md`: head-3 now names the example biomes (tropical rainforest, desert, grassland, temperate forest, tundra), matching Geography 15.
- `ladders/world-geography/rungs/the-world-map.md`: removed the redirecting MapMaker link.
- `docs/dossiers/world-geography.md`: Factbook wording and date corrected. The cited-unopened list now records what this review opened and why MapMaker was removed.

## Ready to merge
Yes, as a Draft. There is no Safety Gate. Finding 3 is for the expert reviewer, and the Factbook and MapMaker checks on other ladders are follow-ups for the Coordinator.
