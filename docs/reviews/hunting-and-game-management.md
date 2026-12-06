# Review: Hunting and Game Management 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #617, branch `parallel-08/hunting-and-game-management`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (225 pass, 0 fail), `node tools/check.mjs` (470 ladders, all pass), `node site/build.mjs` (470 ladders, 3744 rung pages) all pass before and after the fixes.
2. **Format.** Field ladder, rungs 0 to 100 by tens, 3 to 5 can-dos each with head, hands and heart. IDs follow `hunting-and-game-management-<2-digit rung>-<facet>-<n>`; mentor-check lists match the can-dos. Every can-do starts with "Can". No ages, points, percentages, "kid", hype, exclamation marks or Patrol Family words.
3. **Sources (5 opened).** IHEA-USA course finder (state map, also bowhunter education): confirmed. IHEA-USA hunter education standards (mass.gov copy): confirmed; covers safe handling, zones of fire, obstacle crossing, elevated stands and fall arrest, law, fair chase, shot placement, recovery and game care. HUNTERcourse.com treestand course (free, with the Treestand Manufacturers Association): confirmed; the page itself does not name the harness, which Wisconsin DNR covers. Texas Parks and Wildlife table of state and provincial requirements: confirmed, with supervised and deferral options (it does not list "mentored programs" as such). AAP HealthyChildren.org firearm-injury page: confirmed (locked, unloaded storage, ammunition locked separately). Unverified: Junior Duck Stamp pages, Hunter-ed.com study guide, fws.gov hunting, Wisconsin DNR tree stand page, The Wildlife Society certification page, 4-H, Ducks Unlimited, NOLS, Open Library searches.
4. **Originality.** Can-dos and bodies are First Rungs' own wording. The rung 0 found-gun rule is the common safety message, phrased in our own words; no curriculum text is copied. Scouting America and 4-H titles appear only as cited sources.
5. **Calibration.** Rung 70 (licensed guide or wildlife technician) matches Ecology and Wildlife Biology 70 and Conservation and Natural Resources 70; rung 80 (Associate Wildlife Biologist, graduate depth) matches both at 80; rung 60 assistant guide matches Outdoor Leadership and Guiding 60. 100 is master's depth with Certified Wildlife Biologist. Rungs 0 to 30 are small steps: watching wildlife, journal and rules, hunter education, first mentored hunt.
6. **Automation.** Rung 80 checks a model against field counts; rung 100 sets how an agency uses AI and models. Sound.

## Points checked hardest
- **Rung 0.** No firearms. The found-gun rule is asked without any real or toy gun present. The AAP page says teaching children is not what prevents injuries; the Safety section now says so and puts locked storage first.
- **Rung 20.** Firearms are handled only on a hunter education field day or supervised range under a certified instructor. The safety entry sat on the heart can-do (speaking up); moved to hands-1, the can-do that handles a firearm.
- **Rung 30 (Safety Gate).** Wording is sound: first hunt only after hunter education or under an apprentice or mentored license, after a mentor signs off on range handling, licensed adult mentor within reach and in control while a minor, blaze orange, unloaded transport, locked storage. The two safety entries were off by one (the gate sat on the clear-shot can-do and the clear-shot reason on the heart can-do); now the gate is on hands-1 and the clear-shot reason on hands-2.
- **Rung 40.** Tree stand and knife entries were also off by one (knives on the tree stand can-do, tree stands on the tagging can-do). Fixed: hands-1 (armed big game hunt, under the rung 30 gate), hands-2 (knives), hands-3 (tree stand with harness and lifeline after a course, mentor present).
- **No shooting technique.** None is taught. Shot placement at 40 is the anatomy and ethics content of the IHEA standard, not marksmanship. Rungs 20 and 30 now say marksmanship is learned from certified instructors.

## Findings, ranked
1. **Safety entries on the wrong can-dos at rungs 20, 30, 40 and 60 (fixed).** A Safety Gate attached to the wrong ID would mark the wrong step on a Climb Card.
2. **Rung 0 HealthyChildren.org link was the homepage (fixed)** to the AAP page on preventing firearm injuries.
3. **Rung 70 had no safety entry** for leading armed clients (fixed), and its "guide licensing" link pointed to fws.gov (title fixed to say what the page is).
4. **Ways-to-learn titles overstated their pages (fixed):** Texas table at 30 and 40 was called a mentored-hunt program; rung 60 instructor link is the course finder.
5. **No `workforce_entry` (fixed):** rung 60, assistant hunting guide or check station worker, from the rung text.
6. **`related_ladders` empty (fixed):** builds on Wilderness Skills; feeds Conservation and Natural Resources and Outdoor Leadership and Guiding.

## Fixes made
- `rungs/000.md`, `020.md`, `030.md`, `040.md`, `060.md`, `070.md`: safety entries, Safety text and link titles as above.
- `ladder.yaml`: `workforce_entry`, `related_ladders`. `CHANGELOG.md`: review fixes noted. Dossier: safety, first job, sources opened.

## Safety Gate for Jordan
**Hunting and Game Management (draft, PR #617): rung 30, the first hunt.** The learner carries a loaded firearm or nocked arrow on a hunt only after hunter education (or under the state's apprentice or mentored license), after a qualified mentor has watched safe handling on a range and signed that the learner is ready, and while a minor with a licensed adult mentor within reach and in control for the whole hunt. Earlier rungs: no firearms at 0 and 10 (found-gun rule, locked storage at home); firearms only under a certified instructor at a hunter education field day or range at 20. Later: tree stands only with a harness after a course and knives with a mentor at 40; hunting without an adult only where state law allows at 50. No shooting technique is taught. There is no approved firearms pattern yet (Shooting Sports is not live), so this gate sets one. Options: (a) approve as written; (b) also require the mentor to be a certified hunter education instructor or an agency mentor-program volunteer; (c) hold rung 30 and above until a Shooting Sports firearms pattern is ratified. Recommendation: (a); it follows state law and IHEA-USA practice, and (b) would shut out most families, where a licensed parent is the mentor.

## Ready to merge
Yes, as a Draft. The Safety Gate goes to Jordan; as with other gates it is ratified with the ladder and does not block merging a draft.
