# Review: Simple Machines 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #307, branch `parallel-07/simple-machines`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (all checks pass, 228 ladders) and `node site/build.mjs` (228 ladders, 1827 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/simple-machines/`, `docs/dossiers/simple-machines.md` and this review.
2. **Format.** Four named rungs, 19 can-dos (4, 5, 5, 5), with head, hands and heart on every rung. Every can-do starts with "Can", is yes/no observable and has a mentor check. IDs use the rung order (`simple-machines-3-hands-1`), as ruled. Version 1.0.0, status draft, credits "First Rungs". Required headings are present. No ages, percentages, points, "kid" or "kids" in rung text ("PBS KIDS" and "Crash Course Kids" are publishers' own names). No Patrol Family words.
3. **Icon.** `icon: mechanical-engineering` is right: this skill is the field's natural first step at rung 10. `icons/mechanical-engineering.svg` is not on main yet; it arrives with the parent's PR, so the parent must merge first (the build falls back to the default icon meanwhile).
4. **Sources.** curl to outside hosts is refused by the proxy (CONNECT 403), so every source and ways_to_learn URL was opened with the web fetch tool instead.
   - OpenStax Physics 9.3: covers lever, wheel and axle, inclined plane, wedge, screw and pulley; force traded for distance; "complex machines" of two or more simple ones; friction losses. Matches the dossier's claims. Its pulley rule (count the supporting ropes) supports the movable-pulley test.
   - TeachEngineering: free, standards-aligned K-12 curriculum, a collaboration of the University of Colorado Boulder and partner institutions. Matches.
   - PhET Balancing Act: lever balance and torque simulation. Matches.
   - 4-H STEM (National 4-H Council): has an engineering and technology area. Matches.
   - Crash Course Kids (YouTube): STEM lessons for upper elementary grades. Matches.
   - Design Squad (pbskids.org/designsquad): live PBS KIDS page; it names no producer. The title said "Design Squad Global ... (PBS Kids, WGBH)"; fixed below.
   - Science Buddies physics project ideas: the cited URL now resolves at `/science-fair-projects/science-projects/physics`; fixed below.
5. **Originality.** Can-dos and page text are written fresh. No institution text or merit badge title is reused; no toy or kit brand is named.
6. **Calibration.** The top rung meets Mechanical Engineering rung 10 (read from `origin/parallel-07/mechanical-engineering`, not yet on main). Rung 10's five can-dos map one to one onto this ladder: name and find the six machines (4-head-1, same text), force for distance (4-head-2, same idea plus friction), balance unequal weights by moving the fulcrum (2-hands-1, same text and check), fixed and movable pulleys with a spring scale (3-hands-1, same text and check), share parts and put them back (4-heart-1, same text). The rungs are sequential prerequisites, so finishing rung 4 means all five are met. Rung 4's compound machine and finding machines inside tools sit below rung 15 (gears, cams, chain-reaction machines), which `next` points to. The steps from ramps to levers to turning and lifting machines to combining are even and each one is a real step. Consistent with the parent's rung 5 (fair test with a ramp) and with other early engineering skills.
7. **Physics.** Lever kinds (seesaw, wheelbarrow, broom as first, second and third class) are correct; tongs are a third-class lever; doorknob, screwdriver handle and crank as wheel and axle are correct; a screw as a wrapped ramp is correct.
8. **Safety.** Light loads throughout; the pulley at rung 3 hangs only from a point an adult has checked, never from a light fitting or curtain rod, and nothing is lifted over anyone, matching the parent's rung 10 note. Cutting by safety scissors or an adult, and small parts kept from younger children, match the parent's rung 15 note.
9. **Voice.** Plain, formal, third person; no hype, no dates in plans.

## Findings, ranked
1. **Movable pulley "halves the pull" (fixed).** That is true only ideally. With a spring scale the learner will read a little more than half, because the pulley's own weight and friction add to the pull. The rung 3 summary now says "nearly halves" and gives the reason, so a correct measurement is not mistaken for a failed one.
2. **Science Buddies URL moved (fixed).** Updated to its current address.
3. **Design Squad attribution (fixed).** The page is titled Design Squad on PBS KIDS and names no producer, so the title no longer says "Global" or "WGBH".
4. **Parent not yet on main (not blocking).** `counts_toward` and `next` point to Mechanical Engineering, and the shared icon lives in its PR. Merge Mechanical Engineering first.

## Fixes made
- `rungs/wheels-pulleys-and-screws.md`: summary says the movable pulley nearly halves the pull, with the reason.
- `rungs/machine-finder.md`: Science Buddies URL updated; Design Squad title corrected.
- `docs/dossiers/simple-machines.md`: Design Squad name and Science Buddies note updated to match.

## Safety Gate
Agree with the drafter: no Safety Gate. The only real hazard is a hanging load, and it is handled the same way as Mechanical Engineering rung 10: a safety note requiring an adult-checked hanging point and no lifting over anyone.

## Ready to merge
Yes, as a Draft, after Mechanical Engineering merges.
