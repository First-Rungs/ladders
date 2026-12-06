---
ladder: microcontrollers
slug: breadboard-circuits
order: 2
title: Lights, Buttons and Breadboards
can_dos:
- id: microcontrollers-2-head-1
  facet: head
  text: Can explain that current needs a complete path, why an LED needs a resistor and which leg goes to the plus side, and use Ohm's law to choose a resistor for an LED on a board pin.
  mentor_check: Give them the pin voltage and a safe LED current and ask which resistor they would use, and why.
- id: microcontrollers-2-head-2
  facet: head
  text: Can read a resistor's colour bands and the schematic symbols for a battery, button, resistor, LED, capacitor and motor, and say what changes when two LEDs share a supply in series or in parallel.
  mentor_check: Show them a schematic and two resistors and ask them to name each symbol and each value.
- id: microcontrollers-2-hands-1
  facet: hands
  text: Can build a circuit on a solderless breadboard from someone else's schematic, with a button and an LED and its resistor wired to board pins, write a program in which the button switches the LED, then change the circuit and draw its new schematic.
  mentor_check: Hand them a schematic, watch the build and the test, then read the schematic they drew.
- id: microcontrollers-2-hands-2
  facet: hands
  text: Can use a multimeter to measure a battery pack's voltage and a resistor's resistance, and use the continuity setting to check jumper wires and sort everyday objects into conductors and insulators, choosing the setting before the probes touch anything.
  mentor_check: Watch them set the meter and take each reading, and look at their sorted objects.
- id: microcontrollers-2-hands-3
  facet: hands
  text: Can find why a breadboard circuit does not work by checking the power, each connection, the direction of each part and the program, one at a time.
  mentor_check: Turn one LED around or move one wire, and watch them find the fault.
- id: microcontrollers-2-heart-1
  facet: heart
  text: Can unplug the board at once when a part gets warm and tell an adult before trying again, measure only battery and USB circuits, and put parts back sorted at the end.
  mentor_check: Ask what they do when a part gets warm, and look at the parts box after a session.
prerequisites:
- ladder: microcontrollers
  rung: first-programs
next:
- ladder: microcontrollers
  rung: reading-sensors
- ladder: electronics
  rung: 20
safety:
- can_do: microcontrollers-2-hands-2
  why: A multimeter on a wall outlet, or on the wrong setting, can fail and cause a shock or an arc. The learner measures only battery and USB circuits; mains work waits for Electronics rung 45 under a qualified person.
  tier: note
- can_do: microcontrollers-2-heart-1
  why: A wrong wire can short a battery pack or a USB port and make parts hot enough to burn, or damage the computer. Packs are small alkaline or nickel-metal-hydride cells, and an adult checks the first circuits before they are powered.
  tier: note
credentials: []
ways_to_learn:
- kind: tool
  title: Tinkercad, free browser-based design tool with a circuits simulator (Autodesk)
  url: https://www.tinkercad.com/
  sponsor: false
- kind: article
  title: How to Use a Multimeter (SparkFun Electronics)
  url: https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter
  sponsor: false
- kind: course
  title: Circuits (Khan Academy)
  url: https://www.khanacademy.org/science/physics/circuits-topic
  sponsor: false
- kind: program
  title: Electronics merit badge (Scouting America)
  url: https://www.scouting.org/merit-badges/electronics/
  sponsor: false
---

## Summary

The learner moves from the board's own lights to circuits they build on a breadboard: LEDs with the right resistor, buttons on input pins, and a multimeter to check their work. Together with First Programs, this rung meets Electronics rungs 0 to 15.

## What it looks like

The learner works out that an LED on a board pin needs a resistor of a few hundred ohms, finds one by its colour bands and builds a two-button circuit from a schematic in a library book. One LED stays dark; they check the power, then each wire, and find the LED turned around. Afterward they draw the schematic of the version they changed and sort coins, foil, a pencil lead and an eraser with the meter's continuity beep.

## Evidence

A mentor watches a build from a schematic and the fault-finding, and reads the drawn schematic (mentor-attested). A parent may confirm the home sessions and the sorted parts box (parent-attested).

## Not yet

Wires an LED straight to a pin with no resistor; builds from a picture but cannot follow a schematic; turns the meter dial while the probes are on the circuit.

## How a mentor checks it

- `microcontrollers-2-head-1`: Give them the pin voltage and a safe LED current and ask which resistor they would use, and why.
- `microcontrollers-2-head-2`: Show them a schematic and two resistors and ask them to name each symbol and value.
- `microcontrollers-2-hands-1`: Hand them a schematic, watch the build and test, then read the schematic they drew.
- `microcontrollers-2-hands-2`: Watch them set the meter and take each reading, and look at the sorted objects.
- `microcontrollers-2-hands-3`: Turn one LED around or move one wire, and watch them find the fault.
- `microcontrollers-2-heart-1`: Ask what they do when a part gets warm, and look at the parts box after a session.

## Safety

- `microcontrollers-2-hands-2`: Battery and USB circuits only; the meter never goes near a wall outlet.
- `microcontrollers-2-heart-1`: Small alkaline or nickel-metal-hydride packs only; an adult checks the first circuits before power is connected.

## Credentials

None at this rung. The Scouting America Electronics merit badge is a good companion program; it is not mapped here.
