---
ladder: microcontrollers
slug: reading-sensors
order: 3
title: Reading Sensors
can_dos:
- id: microcontrollers-3-head-1
  facet: head
  text: Can explain the difference between a digital and an analog signal, and how a microcontroller turns a sensor's voltage into a number its program can use.
  mentor_check: Ask why a button gives only two values while a knob gives many, and what the number from the sensor stands for.
- id: microcontrollers-3-head-2
  facet: head
  text: Can explain what each part of their own program does, including its variables, its if-else decisions and its loop.
  mentor_check: Point to three lines of their program and ask what each one does and what would change if it were removed.
- id: microcontrollers-3-hands-1
  facet: hands
  text: Can wire a knob, a light sensor or a temperature sensor to an analog input, send its readings to the computer screen, and record the readings under at least three different conditions.
  mentor_check: Watch the readings change as the knob turns or the light changes, and read their table.
- id: microcontrollers-3-hands-2
  facet: hands
  text: Can write a program that uses a sensor's readings to set an output, such as an LED's brightness through pulse-width modulation or a buzzer's pitch, with a threshold they chose from their recorded readings and then tested.
  mentor_check: Ask how they chose the threshold, then change the conditions and watch the output respond.
- id: microcontrollers-3-hands-3
  facet: hands
  text: Can track down a bug by printing values from inside the program and changing one thing at a time until the program behaves as intended.
  mentor_check: Put a small bug in a copy of their program and watch them find it.
- id: microcontrollers-3-heart-1
  facet: heart
  text: Can keep a project notebook with the wiring, each code change and the readings, and credit the tutorials and people whose code or ideas they used.
  mentor_check: Read the notebook and ask where a piece of borrowed code came from.
prerequisites:
- ladder: microcontrollers
  rung: breadboard-circuits
next:
- ladder: microcontrollers
  rung: motors-and-moving-parts
safety:
- can_do: microcontrollers-3-hands-1
  why: Temperature tests use warm or cold water in a sealed bag or a cup held by an adult, never a stove, flame or hot plate. Sensors stay on battery and USB circuits only.
  tier: note
credentials: []
ways_to_learn:
- kind: website
  title: Arduino documentation, Learn section (Arduino)
  url: https://docs.arduino.cc/learn/
  sponsor: false
- kind: website
  title: Raspberry Pi Foundation projects
  url: https://projects.raspberrypi.org/en
  sponsor: false
- kind: article
  title: Pulse Width Modulation (SparkFun Electronics)
  url: https://learn.sparkfun.com/tutorials/pulse-width-modulation
  sponsor: false
- kind: tool
  title: Tinkercad, free browser-based design tool with a circuits simulator (Autodesk)
  url: https://www.tinkercad.com/
  sponsor: false
---

## Summary

The learner reads the world through sensors. They turn a voltage into a number, record readings, choose a threshold from their own data and make an output respond, and they debug by printing what the program sees.

## What it looks like

The learner builds a night light for a younger sibling's room: a light sensor on an analog pin, readings sent to the laptop screen at noon, at dusk and with the curtains shut, and a threshold set between dusk and dark. The LED fades up through pulse-width modulation instead of snapping on. When it flickers at dusk, they print the readings, see them crossing the threshold back and forth, and add a gap between the on and off levels.

## Evidence

A mentor reads the notebook and the readings table and watches the output respond as conditions change (mentor-attested).

## Not yet

Picks a threshold by guessing; changes three things at once while debugging; cannot say what a line copied from a tutorial does.

## How a mentor checks it

- `microcontrollers-3-head-1`: Ask why a button gives two values while a knob gives many, and what the sensor number stands for.
- `microcontrollers-3-head-2`: Point to three lines and ask what each does and what would change if it were removed.
- `microcontrollers-3-hands-1`: Watch the readings change and read their table.
- `microcontrollers-3-hands-2`: Ask how they chose the threshold, then change the conditions and watch the output.
- `microcontrollers-3-hands-3`: Put a small bug in a copy of their program and watch them find it.
- `microcontrollers-3-heart-1`: Read the notebook and ask where a piece of borrowed code came from.

## Safety

- `microcontrollers-3-hands-1`: No stoves, flames or hot plates for temperature tests; battery and USB circuits only.

## Credentials

None at this rung.
