# Review: Model Rocketry 1.0.0 (new skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #233, branch `parallel-07/model-rocketry`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test`, `npm run check` and `node site/build.mjs` pass before and after the fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/model-rocketry/`, `docs/dossiers/model-rocketry.md`, `icons/model-rocketry.svg` and this review.
2. **Format.** Five named rungs, 26 can-dos, each rung with head, hands and heart, each can-do starting with "Can" and carrying a mentor check. IDs follow `model-rocketry-N-facet-n`. Version 1.0.0, status draft, credits name First Rungs. Required headings present. No ages, percentages or dates in rung text. New icon drawn (a parachute over a rocket), distinct from the parent's.
3. **Sources.** curl is refused by the proxy (403), so the web fetch tool was used on the key pages:
   - NAR Model Rocket Safety Code: certified commercial motors used only as the maker intends, an electrical launch system with a safety interlock, a rod or rail within 30 degrees of vertical, a clear site with no dry grass near the pad, wind of 20 mph or less, a 60-second wait after a misfire with the interlock out, no recovery from power lines or tall trees, and model-rocket limits of 1,500 g and 125 g of propellant. Every claim the ladder makes about the code matches. The code itself sets no age or adult rule; the adult-in-charge rule is ours, from the parent.
   - NAR Junior HPR Level 1 Participation Program procedures: a junior candidate never handles the motor; a certified adult Flier of Record or sponsor handles it on every flight. Matches the corrected parent rung 50 and the fixed rung 5.
   - American Rocketry Challenge resources page: links the current rules, team handbook and starter kit, as rung 5 says. The mentors page lists NAR mentors for teams by state. The egg, altitude and duration targets were confirmed in the Aerospace Engineering review.
   - Space Exploration merit badge: requires building, launching and recovering a model rocket under the NAR code and naming its parts. Matches the crosswalk at rung 3.
   - OpenRocket: free, open-source model rocket simulator. Matches.
   - Reused from live ladders and not reopened: CAP aerospace education (Ground School), SparkFun Learn (Electronics), PhET Projectile Motion and SDSU Extension 4-H rocketry (Physics).
   - **Unverified in review:** NASA Glenn Beginner's Guide to Rockets, NASA Rockets Educator Guide, the Apogee Components YouTube channel, the nar.org home page, rocketrychallenge.org home page, and tripoli.org/Certification (opened in the Aerospace Engineering review, not here). The Tripoli Mentoring Program name is taken from the parent review.
4. **Originality.** Can-dos are written fresh. The safety code is summarized as a handful of named rules, not reworded line by line. No rung title uses a merit badge title; the badge appears only as a cited credential.
5. **Calibration.** Rung 1 (first launch, adult runs igniters and controller) sits just below Aerospace Engineering 15; rung 2 (kit build, motor codes, safety code, refusal) meets 15; rung 3 holds every can-do of Aerospace Engineering 20 (CG and CP, Newton's three laws, simulate and measure, honest flight log), so counts_toward 20 is right and the top rung meets it with room to spare. The dossier's reasons for not claiming 25 (wings and orbits) or 30 (aircraft and spacecraft systems) are sound, as is keeping Physics under feeds. Rung 5 as "ready to be a useful team member", with completed qualification flights left at the parent's 40, matches how Robotics separates practice from competition. Staging and clusters at rung 4 with an experienced mentor is reasonable. The 0 to 30 steps are even.
6. **Safety.** Real hazards are gated: launches under the code with an adult in charge at every rung, the Safety Gate at rung 2, hobby knives and glue, swing tests with no live motor, button batteries, staged and cluster flights with an experienced mentor and unaltered motors, the range safety officer at club launches, and high-power rocketry as a step beyond. Every rung repeats the no-homemade-motors line, and no page gives instructions for anything energetic.
7. **Voice.** No "kid"/"kids", hype words or Patrol Family idiom. "Young children" appears only in the button battery note, which VOICE.md allows.

## Findings, ranked
1. **Safety Gate was looser than its parent (fixed).** Rung 2 let a club or section leader relax the adult-in-charge rule "under the club's rules". Aerospace Engineering 15, which this gate follows, keeps an adult in charge of every launch with no relaxation, and a skill ladder should not be looser than the field rung it counts toward. Rung 2 now says an adult stays in charge of every launch at every rung of this ladder.
2. **High-power wording did not match the corrected parent (fixed).** Rung 5's safety note, its credentials section and the crosswalk said only that each organization sets its own rules and linked the NAR and Tripoli home pages. They now say full Level 1 is for adults, name the NAR Junior HPR Level 1 Participation Program and the Tripoli Mentoring Program, say a certified adult sponsor buys and handles every motor, and link the specific pages, with no ages in rung text. A way to learn and a source were added for the NAR procedures page.
3. **Several links unverified in review (not blocking).** See Checks 3; a curl link check should confirm them before promotion beyond Draft.

## Fixes made
- `rungs/kit-builder.md`: Safety Gate note (front matter and body) keeps an adult in charge of every launch at every rung.
- `rungs/team-flyer.md`: high-power safety note (front matter and body) and credentials line match Aerospace Engineering 50; NAR junior program procedures added as a way to learn.
- `ladder.yaml`: HPR crosswalk URL and note match the parent; Tripoli source points to its certification page; NAR junior program procedures added as a source.
- `docs/dossiers/model-rocketry.md`: safety paragraph and placement decision 3 updated; review additions recorded.

## Safety Gate note
- **Rung 2 (model rocketry):** agree with (a), as fixed: the Aerospace Engineering 15 pattern (NAR code, certified commercial motors only, no homemade motors or propellants, several launches confirmed by a mentor, fire danger and local rules checked) with an adult in charge of every launch and no club relaxation.
