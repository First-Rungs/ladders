# Batch 02: Camp, trail, snow and fitness

Owner: parallel drafting thread 02. Only this thread edits this file. Work top to bottom; a field ladder always comes before the skills that count toward it.

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held (review failed twice, or PR left unmerged; reason on the line). Add the PR link and review verdict to the line when you tick it.

## Ladders

1. [x] `camping` Camping (skill, authored; Outdoors; counts toward: wilderness-skills; youth sources: merit badge: Camping) · PR https://github.com/First-Rungs/ladders/pull/154 · review: PASS WITH FIXES
2. [x] `hiking` Hiking (skill, authored; Outdoors; counts toward: wilderness-skills; youth sources: merit badge: Hiking) · PR https://github.com/First-Rungs/ladders/pull/156 · review: PASS WITH FIXES
3. [x] `leave-no-trace` Leave No Trace (skill, authored; Outdoors; counts toward: wilderness-skills; youth sources: merit badge: Camping) · PR https://github.com/First-Rungs/ladders/pull/159 · review: PASS WITH FIXES
4. [ ] `outdoor-cooking` Outdoor Cooking (skill, authored; Food & farming; counts toward: culinary-arts, wilderness-skills; youth sources: merit badge: Cooking; merit badge: Camping; **likely Safety Gate:** fire and stoves)
5. [ ] `backpacking` Backpacking (skill, authored; Outdoors; counts toward: wilderness-skills; youth sources: merit badge: Backpacking; **likely Safety Gate:** backcountry travel; ties to the pending backcountry gate)
6. [ ] `geocaching` Geocaching (skill, authored; Outdoors; counts toward: wilderness-skills; youth sources: merit badge: Geocaching)
7. [ ] `fire-building` Fire Building (skill, authored; Outdoors; counts toward: wilderness-skills; youth sources: merit badge: Wilderness Survival; **likely Safety Gate:** fire; local fire rules)
8. [ ] `wilderness-survival` Wilderness Survival (skill, authored; Outdoors; counts toward: wilderness-skills; youth sources: merit badge: Wilderness Survival; **likely Safety Gate:** overnight alone is out of scope; adult nearby)
9. [ ] `conservation-and-natural-resources` Conservation and Natural Resources (field, authored; Outdoors; parent of: sustainability-practices; youth sources: merit badge: Soil and Water Conservation; merit badge: Fish and Wildlife Management; 4-H: Natural Resources)
10. [ ] `forestry` Forestry (field, authored; Outdoors; parent of: tree-identification; youth sources: merit badge: Forestry; **likely Safety Gate:** chainsaws and felling out of scope for minors)
11. [ ] `tree-identification` Tree Identification (skill, authored; Outdoors; counts toward: forestry (this batch); youth sources: merit badge: Forestry)
12. [ ] `sustainability-practices` Sustainability Practices (skill, authored; Sciences & math; counts toward: conservation-and-natural-resources (this batch); youth sources: merit badge: Sustainability)
13. [ ] `mountain-biking` Mountain Biking (skill, authored; Athletics; counts toward: cycling; youth sources: merit badge: Cycling; **likely Safety Gate:** helmet, terrain grading)
14. [ ] `rock-climbing-basics` Rock Climbing Basics (skill, authored; Athletics; counts toward: climbing; youth sources: merit badge: Climbing; **likely Safety Gate:** belay and anchor checks (Climbing pattern))
15. [ ] `terrain-park` Terrain Park Riding (skill, authored; Athletics; counts toward: skiing-field, snowboarding-field; youth sources: merit badge: Snow Sports; **likely Safety Gate:** jumps and rails (Skiing/Snowboarding pattern))
16. [ ] `fitness-and-strength` Fitness and Strength Training (field, authored; Athletics; parent of: strength-training; youth sources: merit badge: Personal Fitness; 4-H: Health and Wellness)
17. [ ] `strength-training` Strength Training (skill, authored; Athletics; counts toward: fitness-and-strength (this batch); youth sources: merit badge: Personal Fitness; **likely Safety Gate:** loaded lifts with a qualified coach)
18. [ ] `figure-skating` Skating (field, reference; Athletics; parent of: ice-skating; reference: map the standard side by side, no can-dos, version 0.1.0; may gain light rung pages after the pending reference ruling; youth sources: merit badge: Skating)
19. [ ] `ice-skating` Ice Skating (skill, authored; Athletics; counts toward: figure-skating (this batch); youth sources: merit badge: Skating)
20. [ ] `planning-a-service-project` Planning a Service Project (skill, authored; Leadership & service; counts toward: leadership; youth sources: 4-H: Service)

## Held for Jordan

Safety Gates and rulings from this batch, each as a concrete question with 2 to 3 options and a recommendation, in the ops/FOR-JORDAN.md format. The coordinator moves them into ops/FOR-JORDAN.md once, after all ten batches finish.

## Follow-ups for the consolidation pass

Changes this batch needed in shared files but must not make: `feeds` back-links on parent ladders outside this batch, brand/ICON-MAP.csv rows, catalog name fixes, institutions.csv rows.

- `camping`: add `camping` to `feeds` on wilderness-skills; ICON-MAP row `camping,wilderness-skills`; add sibling batch-02 ladders to `related_ladders` once live.

- `hiking`: add `hiking` to `feeds` on wilderness-skills (and consider map-and-compass); ICON-MAP row `hiking,hiking`; institutions.csv candidates: American Hiking Society, Wisconsin 4-H.

- `leave-no-trace`: catalog display name "Leave No Trace" → "Low-Impact Outdoor Ethics" (the Center's program name; id unchanged); add `leave-no-trace` to `feeds` on wilderness-skills (and conservation-and-natural-resources once live); ICON-MAP row `leave-no-trace,leave-no-trace`; institutions.csv: Tread Lightly! if new. Idea for later: let `counts_toward` map single-strand skills (this, Map and Compass) rung by rung.

## Log

One line per ladder: id, PR, review verdict, web fetches used.

- `camping`: PR #154, PASS WITH FIXES, about 8 web fetches drafting plus 7 in review; no gate

- `hiking`: PR #156, PASS WITH FIXES, about 7 web fetches drafting plus 7 in review; no gate

- `leave-no-trace`: PR #159, PASS WITH FIXES, about 9 web fetches drafting plus review checks; no gate
