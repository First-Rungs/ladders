---
ladder: robot-building
slug: robot-from-parts
order: 3
title: Robot from Parts
can_dos:
- id: robot-building-3-head-1
  facet: head
  text: Can explain why motors are wired through a motor driver with their own battery supply rather than straight to a board pin, and how a digital sensor signal differs from an analog one.
  mentor_check: Point to the driver on their robot and ask what would happen if a motor were wired to a board pin; ask which of their sensors gives on-off readings and which gives a range.
- id: robot-building-3-head-2
  facet: head
  text: Can explain why a lithium pack can catch fire when shorted, punctured, overcharged or swollen, and what to do with a pack that is damaged or hot.
  mentor_check: Show a photo of a swollen pack and ask what they would do with it and why.
- id: robot-building-3-hands-1
  facet: hands
  text: Can wire a microcontroller board, a motor driver, two motors, a sensor and a switched battery pack into a working robot, checking the battery voltage and each connection with a multimeter before first power-up.
  mentor_check: Watch them check the wiring with a multimeter, then switch on and drive the robot.
- id: robot-building-3-hands-2
  facet: hands
  text: Can solder wires and header pins to a small board so each joint is smooth, shiny and holds, keeping the iron in its stand between joints.
  mentor_check: Inspect their joints and watch how they handle the iron from switch-on to switch-off.
- id: robot-building-3-hands-3
  facet: hands
  text: Can charge the robot's lithium battery with its matching charger on a fire-safe surface, stay with it while it charges, and store it in a fire-safe bag or box.
  mentor_check: Watch them set up, charge and store a battery from start to finish.
- id: robot-building-3-heart-1
  facet: heart
  text: Can test code from a tutorial, a friend or an AI tool one piece at a time on the robot, and say what they changed in it and why.
  mentor_check: Ask them to show code they did not write themselves and walk through how they tested and changed it.
prerequisites:
- ladder: robot-building
  rung: sensors-and-simple-programs
next:
- ladder: robot-building
  rung: autonomous-challenge
safety:
- can_do: robot-building-3-hands-2
  why: Soldering irons are hot enough to burn skin and start fires, and flux fumes should not be breathed. An adult is present for early soldering, with ventilation, eye protection and a stand for the iron, until a mentor signs off (the Electronics rung 20 and Robotics rung 35 pattern). Lead-free solder is preferred; hands are washed afterwards.
  tier: gate
- can_do: robot-building-3-hands-3
  why: Lithium packs can catch fire if charged wrongly, damaged or shorted. A parent or mentor watches the learner charge and store packs several times, with a fire-safe bag or box and a clear surface ready, before the learner charges alone (the Robotics rung 35 and Electronics rung 25 pattern).
  tier: gate
- can_do: robot-building-3-hands-1
  why: A battery shorted by a loose wire can heat up fast. A mentor checks the learner's first wiring before power-up, and the battery stays switched off or unplugged while wires are moved.
  tier: gate
credentials:
- credential: 'Junk Drawer Robotics, Level 3: Mechatronics'
  issuer: 4-H (UC Agriculture and Natural Resources)
  url: https://ucanr.edu/site/uc-science-connect/junk-drawer-robotics
ways_to_learn:
- kind: tool
  title: Arduino (open source microcontroller boards and software)
  url: https://www.arduino.cc/
  sponsor: false
- kind: website
  title: Raspberry Pi microcontroller documentation, Pico series (Raspberry Pi)
  url: https://www.raspberrypi.com/documentation/microcontrollers/
  sponsor: false
- kind: article
  title: Adafruit Guide to Excellent Soldering (Adafruit Learning System)
  url: https://learn.adafruit.com/adafruit-guide-excellent-soldering
  sponsor: false
- kind: website
  title: Battery Safety (Worcester Polytechnic Institute, Environmental Health and Safety)
  url: https://www.wpi.edu/offices/environmental-health-safety/fire-safety/battery-safety
  sponsor: false
- kind: article
  title: How to Use a Multimeter (SparkFun Electronics)
  url: https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter
  sponsor: false
---

## Summary
The learner builds a robot from separate parts around a microcontroller board: motors through a driver, a sensor, and a switched battery. They solder simple joints, check their wiring before power-up, and handle lithium batteries under the safety rules an adult has shown them.

## What it looks like
They build a small two-motor robot on a Raspberry Pi Pico with a motor driver and a distance sensor, solder header pins onto the driver board, and check every connection with a multimeter before switching on. The robot backs away from a hand held in front of it. A mentor watches them charge its pack in a fire-safe bag.

## Evidence
A working robot built from parts, a mentor inspecting the solder joints and wiring, and a mentor watching battery charging and storage several times (mentor-attested).

## Not yet
Wires a motor straight to a board pin; switches on without checking the wiring; leaves the iron lying on the bench; walks away from a charging pack; pastes in code without testing it piece by piece.

## How a mentor checks it
- `robot-building-3-head-1`: Point to the driver on their robot and ask what would happen if a motor were wired to a board pin; ask which of their sensors gives on-off readings and which gives a range.
- `robot-building-3-head-2`: Show a photo of a swollen pack and ask what they would do with it and why.
- `robot-building-3-hands-1`: Watch them check the wiring with a multimeter, then switch on and drive the robot.
- `robot-building-3-hands-2`: Inspect their joints and watch how they handle the iron from switch-on to switch-off.
- `robot-building-3-hands-3`: Watch them set up, charge and store a battery from start to finish.
- `robot-building-3-heart-1`: Ask them to show code they did not write themselves and walk through how they tested and changed it.

## Safety
- `robot-building-3-hands-2`: Soldering irons are hot enough to burn skin and start fires, and flux fumes should not be breathed. An adult is present for early soldering, with ventilation, eye protection and a stand for the iron, until a mentor signs off (the Electronics rung 20 and Robotics rung 35 pattern). Lead-free solder is preferred; hands are washed afterwards.
- `robot-building-3-hands-3`: Lithium packs can catch fire if charged wrongly, damaged or shorted. A parent or mentor watches the learner charge and store packs several times, with a fire-safe bag or box and a clear surface ready, before the learner charges alone (the Robotics rung 35 and Electronics rung 25 pattern).
- `robot-building-3-hands-1`: A battery shorted by a loose wire can heat up fast. A mentor checks the learner's first wiring before power-up, and the battery stays switched off or unplugged while wires are moved.

## Credentials
- Junk Drawer Robotics, Level 3: Mechatronics (4-H (UC Agriculture and Natural Resources)), about this rung.
Credential mappings are proposals (about this rung) until the issuer or a maintainer confirms them. Readiness, not requirement.
