---
ladder: electric-motors
slug: choosing-and-driving-motors
order: 4
title: Choosing and Driving Motors
can_dos:
  - id: electric-motors-4-head-1
    facet: head
    text: Can tell a plain brushed DC motor, a gear motor, a hobby servo, a stepper motor and a brushless motor apart, and say which suits a fan, a slow strong wheel, a pointer that must stop at an angle, and a drone propeller, and why.
    mentor_check: Lay out several motors and ask them to name each and match it to a job.
  - id: electric-motors-4-head-2
    facet: head
    text: Can explain that gears trade speed for turning force, work out a gear ratio from two tooth counts, and say how it changes the speed and strength at the output shaft.
    mentor_check: Give them two tooth counts and ask for the ratio and its effect.
  - id: electric-motors-4-hands-1
    facet: hands
    text: Can wire a small motor to a battery pack through a double-pole double-throw switch so that one switch runs it forward, stops it and runs it backward, and draw the circuit.
    mentor_check: Watch the motor run both ways from the switch and read the drawing.
  - id: electric-motors-4-hands-2
    facet: hands
    text: Can measure the current of a small motor in their own switch circuit with a multimeter while it runs free and while it is briefly loaded through its wheel, drum or pulley, and explain why the loaded current is much higher and why a long stall heats the motor, the wires and the battery.
    mentor_check: Watch both readings and ask what the difference means for the battery and the wires.
  - id: electric-motors-4-hands-3
    facet: hands
    text: Can choose a motor, gearing and battery pack for a small battery-powered project such as a fan, a winch or a vehicle, build it, test it, and change one thing to make it work better, keeping notes of each test.
    mentor_check: Read the notes and watch the project before and after the change; ask why they picked that motor.
  - id: electric-motors-4-heart-1
    facet: heart
    text: Can switch off or unplug the battery before reaching near gears, wheels or propellers, tie back long hair and loose sleeves, and call a stop when anyone reaches into a running machine.
    mentor_check: Watch a work session and see the battery disconnected before every adjustment.
prerequisites:
  - ladder: electric-motors
    rung: motors-and-generators
next:
  - ladder: electrical-engineering
    rung: 15
  - ladder: robot-building
    rung: robot-from-parts
safety:
  - can_do: electric-motors-4-hands-2
    why: A loaded or stalled motor draws heavy current and heats quickly. Load it briefly and gently through a wheel, drum or pulley, never by gripping the bare shaft, with the motor clamped or its wheels off the ground, on an alkaline or nickel-metal hydride pack; a lithium pack only if an adult runs the test.
    tier: gate
  - can_do: electric-motors-4-hands-3
    why: Projects run on alkaline or nickel-metal hydride packs. Lithium packs are charged, stored and connected by an adult, on a fire-safe surface and never left charging alone, until the learner passes the Safety Gate at Electrical Engineering or Robotics rung 35. Propellers and fan blades turn only behind a guard or with everyone clear, and an adult is present for the first runs. No motor that plugs into the wall is used.
    tier: gate
  - can_do: electric-motors-4-heart-1
    why: Gears, wheels and propellers can start without warning and pinch or cut. The battery is disconnected before any adjustment.
    tier: gate
credentials: []
ways_to_learn:
  - kind: website
    title: TeachEngineering, free K-12 engineering lessons and activities (University of Colorado Boulder and partners)
    url: https://www.teachengineering.org/
    sponsor: false
  - kind: article
    title: How to Use a Multimeter (SparkFun Electronics tutorial; SparkFun sells kits and meters)
    url: https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter
    sponsor: false
  - kind: article
    title: Battery Safety (Worcester Polytechnic Institute, Environmental Health and Safety)
    url: https://www.wpi.edu/offices/environmental-health-safety/fire-safety/battery-safety
    sponsor: false
  - kind: book
    title: Physics, a free high school textbook (OpenStax, Rice University)
    url: https://openstax.org/details/books/physics
    sponsor: false
  - kind: program
    title: 4-H STEM programs, including robotics and engineering projects (National 4-H Council)
    url: https://4-h.org/programs/stem/
    sponsor: false
---

## Summary

The learner moves from building motors to using them: telling the main kinds apart, gearing them for speed or strength, running one both ways from a switch, measuring the current it draws, and choosing a motor and battery that suit a small project. This rung goes past Electrical Engineering rung 10 and covers part of rung 25 (measuring motor current free and under load, and why a loaded motor draws much more), leaving motor drivers, the microcontroller and programming to the Microcontroller Projects skill ladder.

## What it looks like

The learner wants a winch that lifts a toy bucket. A plain motor spins fast but stalls under the load, so they try a gear motor, work out its ratio, and the bucket rises slowly and steadily. They wire a reversing switch so the bucket goes up and down, measure the motor's current running free and when the bucket is full, and note that the loaded current is several times higher. After each test they unplug the battery before touching the drum.

## Evidence

A mentor or parent reads the project notes, watches the reversing switch and the two current readings, and hears why the motor was chosen (mentor-attested or parent-attested).

## Not yet

Picks the fastest motor for every job; holds a stalled motor until it smells hot; reaches into the gears with the battery still connected; grips a bare spinning shaft to stall it; cannot say why a loaded motor drains the battery faster.

## How a mentor checks it

- `electric-motors-4-head-1`: Lay out several motors and ask for names and jobs.
- `electric-motors-4-head-2`: Give two tooth counts and ask for the ratio and effect.
- `electric-motors-4-hands-1`: Watch the motor run both ways and read the drawing.
- `electric-motors-4-hands-2`: Watch both readings and ask what the difference means.
- `electric-motors-4-hands-3`: Read the notes, watch before and after, and ask why that motor.
- `electric-motors-4-heart-1`: See the battery disconnected before every adjustment.

## Safety

Safety Gate (batteries and moving parts, following the Robotics rung 35 pattern):
- `electric-motors-4-hands-2`: Load the motor briefly through a wheel, drum or pulley, never by gripping the bare shaft, with the motor clamped or its wheels off the ground; alkaline or nickel-metal hydride packs; lithium packs only with an adult running the test.
- `electric-motors-4-hands-3`: Alkaline or nickel-metal hydride packs. An adult charges, stores and connects lithium packs until the learner passes Electrical Engineering or Robotics rung 35. Propellers and blades behind a guard or with everyone clear; an adult present for the first runs. No plug-in motors.
- `electric-motors-4-heart-1`: Battery disconnected before any adjustment near gears, wheels or propellers.
- Soldering motor leads is not part of this ladder; it waits for the soldering gate at rung 35 of the parent fields.

## Credentials

None at this rung.
