# Review: Physics 1.0.0 (field ladder, new draft)

Reviewed 5 Dec 2026 by the Independent Review thread (did not write the draft). Branch `ladder/physics`, uncommitted worktree changes.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111 pass, 0 fail), `npm run check` (61 ladders, all checks pass), `node site/build.mjs` (61 ladders, 625 rung pages) all pass, before and after fixes.
2. **Format.** Twelve rungs (every multiple of 10 plus the Safety Gate at 35), 68 can-dos after fixes (67 drafted), 5 or 6 per rung, head, hands and heart on every rung. IDs follow `physics-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). New ladder, so no base-branch IDs to protect; 1.0.0 is right. Every can-do starts with "Can" and has a one-line mentor check a mentor can carry out.
3. **Calibration.** Matches Chemistry, Biology and Mathematics: Science Olympiad Division B at 40 and Division C at 50; AP exams (4 or 5) at 60; olympiad invitation (USAPhO) at 60 and national camp at 70, as the chemistry olympiad; accredited bachelor's with a senior project at 80; master's with thesis at 100. 50 is the end of a strong high school program (same title as Chemistry 50), 60 first-year calculus-based university physics, 70 the core of the major, 90 first graduate year. Step sizes even; no leap too big. The finer rung 35 sits where Chemistry 25 and Biology 35 put their lab gates.
4. **Can-do quality.** Observable and concrete throughout. Two can-dos held two things (fixed); two still do (follow-ups). One facet mislabel (fixed). No ages, percentages, points; "child" used correctly; "Kids" appears only in proper names (SciShow Kids, Crash Course Kids).
5. **Originality.** Spot-checked against the Scouting America Nuclear Science requirements, UMass Lowell MS outcomes and the AAPT U.S. Physics Team student page. Facts in notes match the sources (about 400 USAPhO invitations, about 20 to camp, ten days at Maryland, F=ma 25 questions in 75 minutes, USAPhO three hours). One can-do (`physics-30-head-3`) followed the merit badge's "time, distance and shielding ... dose" wording closely; reworded (fixed). The rest is First Rungs' own wording.
6. **Automation check.** Sound: AI or tool output is checked at 50 (`physics-50-hands-2`), 60 (`physics-60-head-3`), 80 (`physics-80-hands-3`) and directed and judged at 100 (`physics-100-hands-2`); hand measurement and estimation are kept at 20 and 30.
7. **Neutrality.** `grep -ri patrol` finds nothing in the ladder, dossier or icon. Credits name "First Rungs". No Patrol Family idiom.
8. **Icon.** `icons/physics.svg` (already on main, batch 3) is mapped in `brand/ICON-MAP.csv` and set with `icon: physics`. Three orbit ellipses in ink at 2.25, round caps and joins, no fills or text, nucleus in Rung Green (one accent), about 6 units of padding, title "Physics". Meets brand/ICONS.md.
9. **Safety.** Toys, ramps and batteries only at 0 to 20 with an adult close by; magnets and button batteries out of reach; laser and sun rules; rocketry at 30 under the NAR code with commercial certified motors and an adult in charge; Safety Gate at 35 with a qualified teacher's sign-off before power supplies, lasers, sealed sources and launchers; mains and high-voltage equipment stays with the teacher; the no-hazardous-physics-at-home line is on every rung; from 70, institutional training per hazard and no working alone. No page gives build steps for anything hazardous. The rung 30 page mentioned building a cloud chamber with no safety entry (fixed).
10. **Safety Gate item in `ops/FOR-JORDAN.md`.** Concrete, three options, a recommendation. This review agrees with (a): rocketry is already governed by the NAR code with an adult in charge and runs outside school labs in 4-H and Scouting, and (c) would open home shock hazards the rest of the standard keeps in labs. Agreement noted in the entry.
11. **Links.** 56 unique https URLs in the ladder and dossier. 55 answer curl with 200; nar.org/ModelRocketSafetyCode answers 403 to scripts and was confirmed live with a fetch tool (motor, interlock, 60-second misfire wait and launch-site rules as cited).

## Fixes made
- `ladders/physics/rungs/000.md`: `physics-00-hands-1` held shadows and sounds; now shadows only (sound is at rung 10); mentor check to match.
- `ladders/physics/rungs/035.md`: `physics-35-hands-2` held the sealed source and eye protection; split into `-hands-2` (sealed source) and a new `physics-35-hands-3` (eye protection whenever something can fly), each with its own mentor check.
- `ladders/physics/rungs/060.md`: checking an AI-written derivation is head work; `physics-60-hands-3` relabelled `physics-60-head-3` (new ladder, no IDs on main) and listed with the head can-dos; `docs/dossiers/physics.md` updated to the new ID.
- `ladders/physics/rungs/030.md`: `physics-30-head-3` reworded away from the merit badge's phrasing; new safety entry for the cloud chamber (dry ice and isopropyl alcohol handled by an adult, no flames, ventilated room, no radioactive source at home).
- `ladders/physics/CHANGELOG.md`: 68 can-dos.
- `ops/FOR-JORDAN.md`: review agreement added to the Physics Safety Gate entry (no other entry touched).

## Follow-ups (judgment calls, left to the drafter or an expert reviewer)
1. `physics-50-hands-2` bundles writing a simulation, comparing it with data and fixing an AI tool's version; rung 50 already has six can-dos, so splitting needs one moved or merged.
2. `physics-80-heart-1` bundles team work and explaining physics to non-specialists; same six-can-do limit at 80.
3. PhysicsBowl award tier names at 40 and 50 are still unconfirmed (the draft says so).
4. Phys21 is cited from its landing page only; an expert reviewer should confirm it supports rung 80.
5. Expert review by a physicist and a physics teacher before promotion beyond Draft.

## Web use
Five fetches: four WebFetch spot checks (NAR safety code, Scouting America Nuclear Science, UMass Lowell MS outcomes, AAPT U.S. Physics Team students page) plus one scripted curl pass over all 56 URLs.

## Ready to merge
Yes, as a Draft. The Safety Gate at 35 waits on Jordan in `ops/FOR-JORDAN.md`; as with other ladders, gates are ratified with the ladder and do not block merging a draft.
