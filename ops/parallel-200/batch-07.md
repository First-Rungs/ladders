# Batch 07: Electronics, radio, flight and readiness

Owner: parallel drafting thread 07. Only this thread edits this file. Work top to bottom; a field ladder always comes before the skills that count toward it.

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held (review failed twice, or PR left unmerged; reason on the line). Add the PR link and review verdict to the line when you tick it.

## Ladders

1. [x] `electronics` Electronics (field, authored; Technology; parent of: basic-circuits, soldering, morse-code, amateur-radio, rc-aircraft-building, robot-building; youth sources: merit badge: Electronics; merit badge: Electricity; **likely Safety Gate:** mains voltage out of scope; soldering) — merged: [#125](https://github.com/First-Rungs/ladders/pull/125), review PASS WITH FIXES (rung 35 added)
2. [x] `basic-circuits` Basic Circuits (skill, authored; Technology; counts toward: electrical-trade, electronics (this batch); youth sources: merit badge: Electricity; **likely Safety Gate:** batteries only; no mains) — merged: [#134](https://github.com/First-Rungs/ladders/pull/134), review PASS WITH FIXES
3. [x] `soldering` Soldering (skill, authored; Technology; counts toward: rc-aviation, electronics (this batch); youth sources: merit badge: Electronics; **likely Safety Gate:** heat and fumes (Robotics 35 pattern)) — merged: [#139](https://github.com/First-Rungs/ladders/pull/139), review PASS WITH FIXES
4. [ ] `broadcasting-and-podcasting` Broadcasting and Podcasting (field, authored; Language & communication; parent of: morse-code, amateur-radio; youth sources: merit badge: Radio)
5. [ ] `morse-code` Morse Code and Signals (skill, authored; Technology; counts toward: electronics (this batch), broadcasting-and-podcasting (this batch); youth sources: merit badge: Signs, Signals, and Codes)
6. [ ] `amateur-radio` Amateur Radio (skill, reference; Technology; counts toward: electronics (this batch), broadcasting-and-podcasting (this batch); reference: map the standard side by side, no can-dos, version 0.1.0; may gain light rung pages after the pending reference ruling; youth sources: merit badge: Radio; merit badge: Signs, Signals, and Codes; **likely Safety Gate:** antennas near power lines; RF exposure)
7. [ ] `drone-operations` Drone Operations (field, authored; Technology; parent of: drone-safety-test, fpv-flying, remote-pilot-certificate; **likely Safety Gate:** FAA rules, airspace)
8. [ ] `drone-safety-test` Recreational Drone Safety (TRUST) (skill, reference; Technology; counts toward: rc-aviation, drone-operations (this batch); reference: map the standard side by side, no can-dos, version 0.1.0; may gain light rung pages after the pending reference ruling; **likely Safety Gate:** FAA recreational test; reference)
9. [ ] `fpv-flying` FPV Flying (skill, authored; Technology; counts toward: rc-aviation, drone-operations (this batch); **likely Safety Gate:** goggles need a visual observer under FAA rules)
10. [ ] `remote-pilot-certificate` Remote Pilot Certificate (Part 107) (skill, reference; Technology; counts toward: rc-aviation, drone-operations (this batch); reference: map the standard side by side, no can-dos, version 0.1.0; may gain light rung pages after the pending reference ruling; **likely Safety Gate:** FAA Part 107; minimum age set by FAA)
11. [ ] `ground-school` Aviation Ground School (skill, authored; Technology; counts toward: rc-aviation; youth sources: merit badge: Aviation)
12. [ ] `rc-aircraft-building` RC Aircraft Building (skill, authored; Technology; counts toward: rc-aviation, electronics (this batch); youth sources: merit badge: Model Design and Building; **likely Safety Gate:** LiPo batteries, props)
13. [ ] `model-building` Scale Model Building (skill, authored; Trades & making; counts toward: rc-aviation; youth sources: merit badge: Model Design and Building)
14. [ ] `composite-layup` Composite Layup (skill, authored; Trades & making; counts toward: rc-aviation; youth sources: merit badge: Composite Materials; **likely Safety Gate:** resins and fibres; ventilation)
15. [ ] `aerospace-engineering` Aerospace Engineering (field, authored; Technology; parent of: model-rocketry; youth sources: merit badge: Space Exploration; merit badge: Aviation; 4-H: Engineering; **likely Safety Gate:** rocketry and propulsion)
16. [ ] `model-rocketry` Model Rocketry (skill, authored; Technology; counts toward: aerospace-engineering (this batch); youth sources: merit badge: Space Exploration; **likely Safety Gate:** NAR safety code; certified motors only)
17. [ ] `robot-building` Robot Building (skill, authored; Technology; counts toward: robotics, electronics (this batch); youth sources: merit badge: Robotics; **likely Safety Gate:** batteries and tools (Robotics 35 pattern))
18. [ ] `emergency-management` Emergency Management (field, authored; Leadership & service; parent of: emergency-preparedness, search-and-rescue-basics; youth sources: merit badge: Emergency Preparedness; merit badge: Search and Rescue; 4-H: Emergency Preparedness and Personal Safety; **likely Safety Gate:** disaster response roles)
19. [ ] `emergency-preparedness` Emergency Preparedness (skill, authored; Leadership & service; counts toward: emergency-management (this batch); youth sources: merit badge: Emergency Preparedness; 4-H: Emergency Preparedness and Personal Safety)
20. [ ] `search-and-rescue-basics` Search and Rescue Basics (skill, authored; Leadership & service; counts toward: emergency-management (this batch); youth sources: merit badge: Search and Rescue; **likely Safety Gate:** field searches only with an organized team)

## Held for Jordan

Safety Gates and rulings from this batch, each as a concrete question with 2 to 3 options and a recommendation, in the ops/FOR-JORDAN.md format. The coordinator moves them into ops/FOR-JORDAN.md once, after all ten batches finish.
- **Electronics (draft, rungs 20 and 25): soldering heat and fumes; lithium battery packs.** Rung 20: an adult is present for early soldering (ventilation, eye protection, iron in its stand) until a mentor signs the learner off. Rung 25: lithium packs are charged only with the matching charger on a fire-safe surface and never left alone, until a mentor has watched several charges. Options: (a) approve as written; (b) merge both gates into a single rung 25; (c) move both to a rung 35, as in Robotics. Recommendation: (a), so the Soldering skill ladder can count at 20. Pattern followed: Robotics 35. (Independent Review, PR #125: agrees with (a).)
- **Electronics (draft, rung 45): mains (wall) voltage.** Below rung 45 every circuit and measurement stays on batteries or low voltage, and the bench supply and oscilloscope at rung 35 are used on low-voltage circuits only. From rung 45, mains-powered equipment is opened or repaired only in a lab, program or workplace with a qualified person present and in charge; youth-labor rules apply, and no rung teaches live mains work. At rung 50 a board is powered up only while that person is present. Options: (a) approve as written; (b) also require a formal lab-safety certificate before rung 45; (c) cap the ladder's youth rungs at 40. Recommendation: (a). Pattern followed: Electrical Trade 45, best ruled with it. (Independent Review, PR #125: agrees with (a).)
- **Soldering (draft, skill ladder, rungs 1 to 4): heat, burns, flux fumes and solder.** As written: an adult is present for every soldering session until a mentor or qualified adult has watched several full sessions and signs the learner off at rung 4. Every rung asks for eye protection, a stand for the iron, a clamped board, fresh air or a fume extractor, and washing hands afterwards; lead-free solder is preferred; batteries are disconnected before rework; heat-shrink is shrunk with a heat gun, never a flame; soldering onto lithium packs is out of scope. Options: (a) approve as written; (b) move the sign-off to rung 3; (c) require the sign-off before the first joint (rung 2). Recommendation: (a), so it matches the Electronics rung 20 gate. Pattern followed: Robotics 35 / Electronics 20; best ruled with them. (Independent Review, PR #139: agrees with (a).)

## Follow-ups for the consolidation pass

Changes this batch needed in shared files but must not make: `feeds` back-links on parent ladders outside this batch, brand/ICON-MAP.csv rows, catalog name fixes, institutions.csv rows.
- electronics: add `feeds: electronics` on physics and mathematics, and `builds_on: electronics` on robotics and rc-aviation; institutions.csv rows for ETA International, IPC and NCEES; check the SkillsUSA standard cited (2021 copy) against the current edition; link-check every URL in a run where curl reaches outside hosts (the proxy refused curl here).
- basic-circuits: add `basic-circuits` to `feeds` on electrical-trade and electronics.
- soldering: add `soldering` to `feeds` on electronics and rc-aviation; ICON-MAP row `soldering,soldering`.

## Log

One line per ladder: id, PR, review verdict, web fetches used.
- electronics: PR #125, PASS WITH FIXES (rung 35 added, rung 50 power-up line tightened); about 19 drafting fetches, about 10 review fetches.
- basic-circuits: PR #134, PASS WITH FIXES (LED resistor reasoning added so Electronics 15 is fully met; coin-cell note matched to Poison Control); no gate (Review agrees); 4 drafting fetches, 4 review fetches.
- soldering: PR #139, PASS WITH FIXES (rung 4 heart can-do made observable, credentials wording aligned); 7 drafting fetches, 6 review fetches.
