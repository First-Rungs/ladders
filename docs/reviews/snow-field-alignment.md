# Alignment: Alpine Skiing (skiing-field) and Snowboarding (snowboarding-field)

Written 4 Dec 2026 by the Ladder Factory, after the two field ladders' reviews (docs/reviews/skiing-field.md, docs/reviews/snowboarding-field.md) flagged that they place the same credentials and the same backcountry gate at different rungs.

## The single structure

| | Both ladders now |
|---|---|
| PSIA-AASI Level 1 (Alpine Level 1 / Snowboard Level I) | 50 |
| Backcountry Safety Gate, AIARE 1 and Avalanche Rescue | 60 (same as the Wilderness Skills avalanche line and its rung 60 gate) |
| Level 2 / Level II | 70 |
| Children's Specialist 1 | 70 |
| Children's Specialist 2 | 80 |
| AIARE 2 | 90, an option (same as Wilderness Skills Avalanche Level 2) |
| Level 3 / Level III | assessments passed in parts at 90, full certificate at 100 |

## Why this structure
1. **PSIA-AASI Alpine and AASI Snowboard are one organization with one level structure.** Level 1 means the same depth on either board, so it belongs on the same rung.
2. **Level 1 at 50, not 60.** Rung 40 on both ladders is the ratified skill ladder's Whole Mountain rung, and Level 1's own riding standard (green and easiest blue terrain, small features) sits below it; what Level 1 adds is teaching first-timers. Rung 50 is the first rung above Whole Mountain, so it fits. Both reviewers agreed with their own ladder's placement, but the Skiing review compared the two and leaned to 50 and 70.
3. **Level 2 at 70, Level 3 split 90/100.** PSIA-AASI's steps grow steeper as they go up (Level 3 has three separate assessments and far more recommended hours), so a 20-rung step from Level 1 to Level 2 and a 20 to 30-rung step from Level 2 to Level 3 fits better than even steps. CS 1 needs Level 1 and CS 2 needs Level 2 plus CS 1, so 70 and 80 follow.
4. **The gate at 60, not on a finer rung 65.** The Skiing review hoped a finer rung would keep the main line open to resort-only instructors, but on Snowboarding rung 70 required rung 65, so a finer rung changed nothing for them (the Snowboarding review said so). With no difference in who must pass it, 60 wins: it is the same number as the Wilderness Skills rung 60 avalanche line and gate, so parents see one backcountry rung across all three ladders. Whether resort-only professionals should climb past 60 without avalanche training stays an open question for expert reviewers, on both ladders alike.
5. **The finer rung 35 stays on Skiing only.** Finer rungs follow each ratified skill ladder: Skiing's five rungs map to 10, 20, 30, 35 and 40; Snowboarding's map to 10 (First Day and Green Runs), 20, 30 and 40. Both skill ladders are ratified and unchanged, so the finer rungs differ for a sound reason.

## What changed
- **Snowboarding field 1.0.0 to 2.0.0** (can-do IDs changed; `ladders/snowboarding-field/rescale-map.csv` maps all 61 old IDs). Rung 65 removed; its four gate can-dos move to rung 60, same wording, new IDs. Teaching first-timers moves from 60 to 50 with Level I; riding steep blacks and the medium park stays at 60 under its old IDs. Level II 80 to 70, CS 2 90 to 80, AIARE 2 now an option at 90. The gate's conditions now match Skiing's (practised gear, the accompanying adult with Level 1 avalanche training or higher, plan left at home, rescue practice on buried transceivers only). Two old rung-50 can-dos (helping a friend's turns, helping one newer rider) are retired because rung 50 now asks for real teaching.
- **Alpine Skiing field 1.0.0 to 1.0.1** (notes only, no can-do changes): crosswalk notes and the rung 60 gate name the matching Snowboarding rungs.
- **Why Snowboarding moved, not Skiing.** Either ladder needed a major change to put the gate at one rung number, because each gate rung is made of avalanche can-dos. Skiing's placements were the more defensible ones (points 2 to 4), so Snowboarding moved. The ratified Skiing and Snowboarding skill ladders are untouched.
- **ops/FOR-JORDAN.md:** the two backcountry gate entries are now one, covering both ladders and pointing to the Wilderness Skills rung 60 gate.

## Left open (not part of this alignment)
- First aid: Skiing asks for the certified first aid rung at 60 and offers OEC at 80; Snowboarding asks for the same first aid rung at 60 and Wilderness First Aid at 80; Wilderness Skills puts Wilderness First Aid at 60. The merged gate entry lets Jordan decide whether Wilderness First Aid comes before any tour without a qualified adult.
- Snowboarding still lists the Snow Sports merit badge at 30; Skiing's review removed it because the requirements page could not be opened. A maintainer should settle it for both.
- Credential names: PSIA-AASI regional pages write "Alpine Level 1"; the snowboard course catalog writes "Level I". Left as each source writes them.
