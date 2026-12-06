# Chain-Reaction Machines: source dossier (1.0.0 draft)

**Scope and name.** A short skill ladder on chain-reaction machines, in which each step sets off the next, built from dominoes, marbles, cardboard tubes, books, string, cups, toy cars, construction-set parts and other household objects. Five rungs: first chain reactions, ramps and fair tests, simple machines as steps, gears and cranks as steps, and a machine that does a job. The ladder id is `chain-reaction-machines` (renamed from `rube-goldberg-machines` in version 2.0.0, while still a draft, so the id carries no trademark). "Rube Goldberg" and "Rube Goldberg Machine Contest" are registered trademarks of Rube Goldberg Inc. (as the contests page states), so the ladder's name, rung titles and rung text say "chain-reaction machines"; the Rube Goldberg Machine Contest (Rube Goldberg Institute) is cited only as an example program, labelled "not an endorsement", and never as First Rungs' own name (wave-two note 7). Simple machines tested on their own stay with Simple Machines; set-part gears and chain reactions with Brick Building and Construction Sets; throwing machines and hand tools with Catapults and Trebuchets; programmed triggers with Robotics and Robot Building; the algebra of energy with Physics.

**What the top rung means, and counts_toward.** Mechanical Engineering (on main, #300) names this ladder at "about rung 15", and its rung 15 summary says Chain-Reaction Machines counts toward that rung. Field rungs are read cumulatively (ruling in `docs/reviews/brick-building.md` on main, #313, following the Robot Building, Rowing and Fly Fishing reviews): the ladder must meet rungs 5 and 10 too, through its own rungs or a listed prerequisite. Mapping:

| Field rung and can-do | Met by |
|---|---|
| 5 head-1 (fair test) | rung 2 head-1 |
| 5 hands-1 (ramp at several heights, measured, table) | rung 2 hands-1 |
| 5 hands-2 (build from picture instructions, then change one part) | rung 1 hands-2 (copy a chain from a picture, change one step) |
| 5 heart-1 (keep going after a failure, name a change) | rung 1 heart-1 |
| 10 head-1 (six simple machines, examples at home or school) | rung 3 head-1 |
| 10 head-2 (force for distance) | rung 3 head-2 |
| 10 hands-1 (lever balance by moving the fulcrum) | rung 3 hands-1 |
| 10 hands-2 (fixed and movable pulley, spring scale) | rung 3 hands-2 |
| 10 heart-1 (share parts, put them back) | rung 3 heart-1 |
| 15 head-1 (gears, belts, chains, cranks; gear and belt direction) | rung 4 head-1 |
| 15 head-2 (trace energy through a chain-reaction machine) | rung 5 head-1 |
| 15 hands-1 (mechanism to own plan that changes one motion into another) | rung 4 hands-1 |
| 15 hands-2 (four or more steps, reset, runs again) | rung 5 hands-1 |
| 15 heart-1 (fix the one failing step) | rung 5 heart-1 |

Rungs 3 and 4 restate Mechanical Engineering rungs 10 and 15 in chain-reaction terms on purpose so a mentor can sign both (the Coding Basics and Brick Building precedent). Of the field's rung 0, the keep-clear-of-turning-parts can-do is rung 4 heart-1 and the build-and-knock-down can-do is rung 1; only the take-apart of an old mechanical object is not taught here and stays on Mechanical Engineering, as the scope says. Field rung 20 asks for hand tools, a throwing machine and a graph of measured launches, none of which this ladder teaches, so the honest target is 15, the one the batch line expected. `counts_toward` names Mechanical Engineering rung 15; the top rung's `next` points to field rung 20.

**How the rungs were cut.** The order follows what a builder meets: a domino line and a marble that starts it (1), the ramp made reliable by a fair test (2), levers and pulleys as steps (3), gears, cranks, cams and corners (4), then a planned, logged, resettable machine that finishes a set job, built with a partner (5). The Exploratorium Tinkering Studio's Chain Reaction activity shows household-object chain reactions built as a group, each part setting off the next, which grounds rungs 1 and 5. The Rube Goldberg Institute's contests page describes a live team contest, with regionals and a World Championship, and an online contest where entrants build, film and submit a working machine for a yearly task (the most recent online task was to open a box), which shaped rung 5's "set job" and team can-dos. OpenStax Physics 9.2 (stored and moving energy, losses to friction) grounds the energy can-dos; 9.3 grounds the six simple machines and force for distance. PhET Energy Skate Park Basics gives a free ramp-energy simulation. Every rung is written fresh; nothing is copied from a source.

**Calibration.** Mechanical Engineering puts a fair test and an instruction build at 5, simple machines at 10, and mechanisms plus a four-step resettable chain reaction at 15. Neighbours: Simple Machines tops out at 10; Brick Building and Construction Sets at 15 in set parts (on main, #313; its review supplied the cumulative ruling); Catapults and Trebuchets aims at 20. A family can run rungs 1 and 2 with dominoes, marbles, books and a tape measure; rung 3 needs a ruler, a pencil, a pulley and a spring scale; rungs 4 and 5 need cardboard, string and a few gears or bottle caps. That suits wave two's breadth on rungs 0 to 30.

**Automation check.** A chain-reaction machine is physical and built by hand; no can-do is something AI does routinely. Planning could be handed to a tool, so rung 5 asks the learner to draw the plan, compare it with the build and use a run log to judge which step to improve, which is directing and judging the work.

**Safety.** No Safety Gate. Notes on the rung pages: marbles, balloons and small parts kept away from younger children (1, 5, the parent's rung 15 note); ramps low with nothing heavy stacked above (2); pulley loads and drop weights small, never over anyone, hung from a point an adult has checked (3, the parent's rung 10 note); fingers, hair and sleeves clear of turning parts and an immediate stop on an adult's call (4, the parent's rung 0 can-do); motors only from a set's own battery box with ordinary batteries, loose lithium packs left to the rung 35 Safety Gate on Mechanical Engineering and Robotics (4); no flames, aimed launchers, chemical reactions, mains-powered devices or loose lithium batteries as steps (5, scope); a filmed run for an online contest shared only through a parent-managed account within the platform's sign-up rules, with no personal details (5, the wave-two online pattern).

**Icon.** `icons/chain-reaction-machines.svg`, drawn new: a green marble at the top of a ramp that leads into three dominoes, the first tipping, the last faint. A chain reaction is a distinct activity a child draws differently from the field's gears, so it does not share the parent's icon. Contact sheet checked at 64 px and 24 px.

**Fetched and blocked.** curl returned no response for every outside host in this session, so links were checked with the web fetch tool (five fetches): Rube Goldberg Institute home page and contests page; Exploratorium Tinkering Studio Chain Reaction; PhET Energy Skate Park Basics; OpenStax Physics 9.2. Reused without a new fetch from live ladders or siblings: TeachEngineering, Crash Course Kids, 4-H STEM programs, PhET Balancing Act, OpenStax Physics 9.3. A link check from a session that allows curl should confirm every URL.

## Sources opened
- Rube Goldberg Institute, Rube Goldberg Machine Contests: https://www.rubegoldberg.org/rube-goldberg-contests/
- Exploratorium Tinkering Studio, Chain Reaction: https://www.exploratorium.edu/tinkering/projects/chain-reaction
- OpenStax Physics, 9.2 Mechanical Energy and Conservation of Energy: https://openstax.org/books/physics/pages/9-2-mechanical-energy-and-conservation-of-energy
- PhET, Energy Skate Park Basics: https://phet.colorado.edu/en/simulations/energy-skate-park-basics
- First Rungs, Mechanical Engineering ladder.yaml and rungs 0, 5, 10, 15 and 20 (main); Brick Building ladder, dossier and review (main, #313); Simple Machines ladder.yaml (branch parallel-07/simple-machines)
