# Skills wave, batch 02: track, field, climbing and futsal

Owner: the skills-wave thread. Only this thread edits this file. Each ladder follows the loop in `ops/parallel-200/README.md` with the wave-two notes in `ops/parallel-200/WAVE-2.md`: Draft only, an independent reviewer that did not draft it, Safety Gates held for Jordan. Catalog rows for these ids are added by a separate catalog PR before drafting; drafting PRs never touch `catalog/` or `api/`.

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held.

## Ladders

1. [x] `sprinting-and-relays` Sprinting and Relays (skill, authored; Athletics; counts toward: running-and-athletics) · PR https://github.com/First-Rungs/ladders/pull/626 · review: PASS WITH FIXES
2. [x] `jumping-events` Long, Triple and High Jump (skill, authored; Athletics; counts toward: running-and-athletics; **likely Safety Gate:** pit and landing area) · PR https://github.com/First-Rungs/ladders/pull/630 · review: PASS WITH FIXES
3. [x] `throwing-events` Shot Put and Discus (skill, authored; Athletics; counts toward: running-and-athletics; **likely Safety Gate:** throwing sector and implements) · PR https://github.com/First-Rungs/ladders/pull/635 · review: PASS WITH FIXES
4. [x] `bouldering` Bouldering (skill, authored; Athletics; counts toward: climbing; **likely Safety Gate:** falls and mats, reuse Climbing pattern) · PR https://github.com/First-Rungs/ladders/pull/647 · review: PASS WITH FIXES
5. [x] `futsal` Futsal (skill, authored; Athletics; counts toward: soccer) · PR https://github.com/First-Rungs/ladders/pull/650 · review: PASS WITH FIXES

## Held for Jordan

Ruled by Jordan 6 Dec 2026 (3:49 AM Mountain): all three gates below approved as written, option (a) on each. Record: `ops/ratified/held-safety-gates-2026-12-06.csv`.

**Long, Triple and High Jump (draft, PR #630): high jump landings and triple jump progressions.** A learner high jumps only onto a landing system built for the event, scissors and feet-first first, a back-first landing only after the coach clears it, never alone; triple jump only through the coach's progression. Options: (a) approve as written, the coach's clearance as the gate (the Running and Track and Field rung 40 pole vault pattern); (b) scissors only in this skill ladder, back-first landings left to the field ladder from rung 20; (c) as (a), plus a coaching certificate (USATF Level 1 or the NFHS course) for whoever clears a minor. Recommendation: (a). (Independent Review: agrees with (a); (b) is the cautious fallback.)

**Shot Put and Discus (draft, PR #635): beginner-weight shot and discus at rung 4, and rubber or training shot at rung 3.** The field's rung 20 throwing gate applies (coach in charge, marked sector, one thrower at a time, retrieve on the clear call), plus discus only from a cage the coach has checked, a turn only once the coach clears it, and metal implements never thrown at home. Javelin and hammer are left out. Options: (a) approve as written, ruled with the field's rung 20 gate; (b) rubber and training implements only in this skill ladder; (c) as (a), plus a coaching certificate for the coach in charge. Recommendation: (a). (Independent Review: agrees; (b) would leave a shot put ladder without a shot.)

**Bouldering (draft, PR #647): first outdoor boulders while a minor.** First outdoor days with a certified climbing instructor or guide; after that, a certified instructor or an adult the parent approves who has bouldered outdoors on pads with trained spotters; first aid on site; never alone or with only peers. Options: (a) approve as written (the Climbing and Rock Climbing Basics rung 5 pattern); (b) any experienced adult the parent approves from the first day; (c) no outdoor bouldering in this skill ladder, left to Climbing rung 30. Recommendation: (a). (Independent Review: agrees with (a).)

## Follow-ups for the consolidation pass

- `feeds` back-links: sprinting-and-relays, jumping-events and throwing-events on running-and-athletics; bouldering on climbing; futsal on soccer.
- ICON-MAP rows for all five (each shares its parent's icon).
- Climbing: consider a bouldering route on rungs 10 and 20, which would let Bouldering count toward Climbing 20 instead of 0.
- Running and Track and Field: if the one-strand precedent (Tumbling and Trampoline count toward Gymnastics 10 on one apparatus) is applied, the jump and throw ladders could drop their short-run and relay can-dos.

## Log

- Batch 02: five sports skill ladders. counts_toward: running-and-athletics 15 (sprints), 10 (jumps, throws); climbing 0 (bouldering, honest: Climbing 10 needs rope work); soccer 10 (futsal). Every review PASS WITH FIXES (main fixes: can-dos too close to parent and neighbour wording, futsal rewritten in its own terms, rubber shot gated, safety tiers). Three gates held for Jordan.
