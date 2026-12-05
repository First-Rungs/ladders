# Microcontroller Projects: source dossier (1.0.0 draft)

**Scope.** Hobby and classroom microcontroller boards powered from a computer's USB port or a small battery pack: block and text programming, uploading, built-in inputs, breadboard circuits with LEDs and buttons, analog sensors, pulse-width modulation, servos and small DC motors through a motor driver. Boards appear only as examples (a micro:bit, an Arduino Uno, a Raspberry Pi Pico); the rung text names no brand, and link titles name publishers only to identify the resource. Out of scope: anything connected to the wall supply (never), soldering, charging lithium packs, circuit boards, whole-project design from requirements (Soldering, Electronics, Electrical Engineering), complete robots (Robot Building, Robotics) and motors in depth (Electric Motors).

**What the top rung means.** Rung 4, Motors and Moving Parts, is written to meet Electrical Engineering rung 25 ("Controls motors and sensors with a microcontroller", drafted on branch `parallel-07/electrical-engineering`) can-do for can-do: 25-head-1 (sensor reading and pulse-width modulation for speed) is 4-head-1, which adds servos; 25-head-2 (driver and own battery, stall current) is 4-head-2; 25-hands-1 (motor through a driver, speed and direction from a knob or sensor) is 4-hands-1; 25-hands-2 (free and loaded current against driver and battery ratings) is 4-hands-2, which adds the power calculation from field rung 15; 25-heart-1 (testing borrowed or AI code on the bench) is 4-heart-1. The parent's own text is restated on purpose (the Brick Building and RC Cars precedent). 4-heart-2 adds the moving-parts habit from the parent's safety line. Field rungs are cumulative (Brick Building and RC Cars reviews), and this ladder does not teach field rungs 5 to 20 (magnet poles and compass, electromagnets, motors and generators, home energy and the bill, solar and wind), so rung 4 lists Electrical Engineering rung 20 as a prerequisite, as RC Cars lists Mechanical Engineering 20. Rungs 1 to 3 stay open to any learner. Counts toward **electrical-engineering rung 25**.

**Electronics: the honest rung is 15.** Electronics rung 25 ("Programs a microcontroller to sense and act") looks like the natural match, but it rests on rung 20 (soldering a kit) and contains 25-hands-2, the learner charging a lithium pack under the battery gate. This ladder leaves soldering to Soldering and Electronics, and leaves lithium charging to an adult, in line with Electrical Engineering 25 and 35. Claiming Electronics 25 would need both added (a soldering prerequisite and a gated charging can-do); that would make a breadth skill heavier and would contradict the Electrical Engineering parent, so it is not claimed. Rungs 1 and 2 meet Electronics rungs 0 to 15 in full:
- Electronics 0 (battery and wall power, outlets dangerous, battery orientation, coin batteries to an adult): 1-heart-1 and 1-head-1.
- Electronics 5 (complete path and switch, a kit circuit, fault-finding by connection, putting parts away): 2-head-1, 2-hands-1, 2-hands-3, 2-heart-1.
- Electronics 10 (conductors and insulators, LED resistor and polarity, series and parallel, breadboard circuits, unhooking a warm battery): 2-hands-2, 2-head-1, 2-head-2, 2-hands-1, 2-heart-1.
- Electronics 15 (Ohm's law, colour bands and symbols, multimeter voltage, resistance and continuity, drawing and following schematics, battery circuits only): 2-head-1, 2-head-2, 2-hands-2, 2-hands-1, 2-heart-1.
Counts toward **electronics rung 15** (the same rung as Basic Circuits).

**How the rungs were anchored.** Rung 1 (First Programs) is the first afternoon with a board: a block program in a simulator, an upload, a change, and a built-in button or tilt, as the Micro:bit Educational Foundation's beginner projects do. Rung 2 is the first breadboard and meter. Rung 3 brings analog input, recorded data, thresholds, pulse-width modulation for brightness, and debugging by printing values (topics the Arduino Learn section and SparkFun's pulse-width modulation tutorial cover; cited, never copied). Rung 4 is anchored to Electrical Engineering 25 as above.

**Youth sources.** The Scouting America Electronics merit badge is cited as a companion program on rung 2, not mapped as a credential. FIRST Tech Challenge is where motor control leads next. Free tools: block and text editors with simulators, Tinkercad Circuits, the Raspberry Pi Foundation projects.

**Safety.**
- Mains voltage: never, on every rung. Power comes from a computer's USB port or a small battery pack.
- Coin and button batteries (rung 1): kept from younger children; loose cells handed to an adult (Electronics 0 pattern).
- Shorts (rung 2): small alkaline or nickel-metal-hydride packs; an adult checks the first circuits before power; the multimeter measures battery and USB circuits only (Electronics 15 pattern).
- Temperature tests (rung 3): warm or cold water, never a stove or flame.
- Batteries and moving parts (rung 4; Robotics 35 pattern, as the batch file expected): motors through a driver on their own alkaline or nickel-metal-hydride pack; an adult charges every lithium pack, including sealed USB power banks, until the learner passes Electrical Engineering 35; brief, gentle loading only, never gripping a shaft; hair, fingers and sleeves clear; adult nearby for first motor tests; battery unhooked before wiring changes. Soldering leads is outside this ladder.
- The batteries and moving parts point is held for Jordan as a Safety Gate on rung 4, but it adds no new rule: it defers to the pending Electrical Engineering 35 and Robotics 35 gates.

**Automation check.** AI tools now write beginner microcontroller code routinely. The ladder therefore asks the learner to explain each line of their own program (3-head-2), choose thresholds from their own data (3-hands-2), debug by evidence (3-hands-3) and test borrowed or AI code on the bench piece by piece before trusting it (4-heart-1). Wiring, measurement and judging whether a driver and battery are big enough stay with the learner.

**Calibration notes.** Basic Circuits counts toward Electronics 15; this ladder reaches the same Electronics rung and goes further on programming. Robot Building's Robot from Parts rung asks for soldering and supervised lithium charging and counts toward Electronics 25; this ladder deliberately stops short of both, and rung 4 points to Robot from Parts as a next step.

**Placement decisions to check hardest.** (1) Electronics 15, not 25. (2) Electrical Engineering 20 as a prerequisite on rung 4 only. (3) Sealed USB power banks treated as lithium packs that an adult charges.

## Sources opened
- Micro:bit Educational Foundation, Make it: code it projects: https://microbit.org/projects/ (fetch tool; publisher not printed in the fetched text, known as the foundation's site)
- Arduino, documentation Learn section: https://docs.arduino.cc/learn/ (fetch tool)
- SparkFun Electronics, Pulse Width Modulation: https://learn.sparkfun.com/tutorials/pulse-width-modulation (fetch tool)
- Reused, already live in other ladders: MakeCode for micro:bit, Tinkercad, Khan Academy Computer programming and Circuits, SparkFun How to Use a Multimeter, Scouting America Electronics merit badge, Raspberry Pi Foundation projects, Raspberry Pi microcontroller documentation, Arduino, WPI Battery Safety, FIRST Tech Challenge.

Link check note: the agent proxy refused direct curl requests to these hosts (403) on 5 Dec 2026; the three new pages were opened through the fetch tool.
