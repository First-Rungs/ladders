---
ladder: microcontrollers
slug: motors-and-moving-parts
order: 4
title: Motors and Moving Parts
can_dos:
- id: microcontrollers-4-head-1
  facet: head
  text: Can explain how a microcontroller reads a sensor to decide what a motor does, how switching a DC motor on and off very quickly (pulse-width modulation) sets its speed, and how a servo uses a pulse to hold an angle.
  mentor_check: Ask them to explain the program and the wiring of their motor control, then ask how the servo knows where to stop.
- id: microcontrollers-4-head-2
  facet: head
  text: Can explain why a motor needs a driver board and its own battery rather than a board pin, and why a motor draws much more current when it is stalled.
  mentor_check: Ask what would happen if the motor were wired straight to the board pin, and why a stalled motor gets hot.
- id: microcontrollers-4-hands-1
  facet: hands
  text: Can wire a small DC motor through a motor driver to a microcontroller, and write or adapt a program that sets its speed and direction from a knob or a sensor.
  mentor_check: Ask for a demonstration, then ask them to change how the motor responds.
- id: microcontrollers-4-hands-2
  facet: hands
  text: Can measure a small motor's current running free and while briefly loaded, work out the power in each case, and compare the readings with the driver's and the battery's ratings.
  mentor_check: Watch the two measurements and ask whether the driver and the battery are big enough.
- id: microcontrollers-4-heart-1
  facet: heart
  text: Can test code from a friend, a tutorial or an AI tool on the bench one piece at a time before trusting it, and say what they changed and why.
  mentor_check: Ask them to show where borrowed code came from and how they tested it.
- id: microcontrollers-4-heart-2
  facet: heart
  text: Can unhook the motor battery before changing any wiring, and keep hair, fingers and loose sleeves clear of turning shafts, wheels and gears while a motor can run.
  mentor_check: Watch them change the wiring of a motor circuit and set up a test run.
prerequisites:
- ladder: microcontrollers
  rung: reading-sensors
- ladder: electrical-engineering
  rung: 20
next:
- ladder: electrical-engineering
  rung: 30
- ladder: robot-building
  rung: robot-from-parts
safety:
- can_do: microcontrollers-4-hands-1
  why: Motors are driven through a driver with their own alkaline or nickel-metal-hydride battery pack, never from a board pin. Lithium packs are charged by an adult until the learner passes Electrical Engineering rung 35 (the Robotics rung 35 pattern). Nothing connects to the wall supply.
  tier: gate
- can_do: microcontrollers-4-hands-2
  why: Loading is brief and gentle, through a wheel or pulley, never by gripping a bare shaft; long stalls overheat the motor, the driver and the battery.
  tier: gate
- can_do: microcontrollers-4-heart-2
  why: Turning shafts, wheels and gears can catch hair and pinch fingers, and a program can start a motor without warning. An adult is nearby for the first motor tests, the motor is clamped or the wheels are off the ground on the bench, and the battery is unhooked before wiring changes.
  tier: gate
credentials: []
ways_to_learn:
- kind: tool
  title: Arduino (open source microcontroller boards and software)
  url: https://www.arduino.cc/
  sponsor: false
- kind: website
  title: Raspberry Pi documentation, microcontrollers (Raspberry Pi)
  url: https://www.raspberrypi.com/documentation/microcontrollers/
  sponsor: false
- kind: article
  title: Battery Safety (Worcester Polytechnic Institute, Environmental Health and Safety)
  url: https://www.wpi.edu/offices/environmental-health-safety/fire-safety/battery-safety
  sponsor: false
- kind: program
  title: FIRST Tech Challenge (FIRST)
  url: https://www.firstinspires.org/robotics/ftc
  sponsor: false
---

## Summary

The learner makes things move: a DC motor through a driver, its speed and direction set by a sensor, a servo held at an angle, and currents checked against the ratings. Finishing this rung, on top of Electrical Engineering rung 20, counts toward Electrical Engineering rung 25 (Controls motors and sensors with a microcontroller). Field rungs build on each other, so field rungs 0 to 20 (electromagnets, motors and generators, measuring power and energy, solar and wind) come first; the Electric Motors and Solar Power Projects skill ladders are the usual way there.

## What it looks like

The learner builds a small desk fan that speeds up as a temperature sensor warms, with a motor driver and its own pack of rechargeable AA cells, and a servo that turns the fan toward whichever of two light sensors is brighter. They measure the motor's current running free and while a pencil eraser presses on the pulley for a moment, work out the power, and check both against the driver's rating. The program began as a tutorial and a suggestion from an AI tool; their notebook shows the line they changed after the motor started in the wrong direction.

## Evidence

A mentor watches the motor control demonstration, the two current measurements and a wiring change, and reviews the code and notebook (mentor-attested).

## Not yet

Runs a motor from a board pin; holds a shaft to stop it; changes wiring with the battery connected; uploads code from an AI tool and runs the motor without testing it piece by piece.

## How a mentor checks it

- `microcontrollers-4-head-1`: Ask them to explain the program and the wiring, then how the servo knows where to stop.
- `microcontrollers-4-head-2`: Ask what would happen if the motor were wired straight to the board pin, and why a stalled motor gets hot.
- `microcontrollers-4-hands-1`: Ask for a demonstration, then ask them to change how the motor responds.
- `microcontrollers-4-hands-2`: Watch the two measurements and ask whether the driver and battery are big enough.
- `microcontrollers-4-heart-1`: Ask them to show where borrowed code came from and how they tested it.
- `microcontrollers-4-heart-2`: Watch them change the wiring of a motor circuit and set up a test run.

## Safety

- `microcontrollers-4-hands-1`: Motors run through a driver on their own alkaline or nickel-metal-hydride pack. An adult charges lithium packs until Electrical Engineering rung 35. Nothing connects to the wall supply.
- `microcontrollers-4-hands-2`: Brief, gentle loading through a wheel or pulley only; never grip a bare shaft.
- `microcontrollers-4-heart-2`: Adult nearby for first motor tests; motor clamped or wheels off the ground; battery unhooked before wiring changes.
- Soldering motor or battery leads is not part of this ladder; it waits for the soldering gate at Electronics rung 20 and Electrical Engineering rung 35.

## Credentials

None at this rung.
