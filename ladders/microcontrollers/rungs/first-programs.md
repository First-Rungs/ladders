---
ladder: microcontrollers
slug: first-programs
order: 1
title: First Programs
can_dos:
- id: microcontrollers-1-head-1
  facet: head
  text: Can explain that a microcontroller is a small computer on one chip that keeps one stored program, runs it over and over, reads inputs and switches outputs, and name several everyday things that have one inside, saying which of them run on batteries and which plug into the wall.
  mentor_check: Ask them what the board does after the program is uploaded and the cable is unplugged, and to name three things at home that contain a microcontroller and say how each is powered.
- id: microcontrollers-1-hands-1
  facet: hands
  text: Can write a block-based or text program that blinks a light or shows a pattern, try it in a simulator, upload it to a real board and change the timing so the change is visible.
  mentor_check: Ask them to change the blink speed and upload it again while you watch.
- id: microcontrollers-1-hands-2
  facet: hands
  text: Can make a board respond to one of its own inputs, such as showing a picture when a button is pressed or playing a tone when the board is tilted.
  mentor_check: Press the button or tilt the board and ask them to show the part of the program that responds.
- id: microcontrollers-1-heart-1
  facet: heart
  text: Can power a board only from a computer's USB port or a small battery pack fitted the right way round, explain why projects stay away from wall outlets and cords, and hand any loose coin battery straight to an adult.
  mentor_check: Ask how the board gets its power, why it never goes near a wall outlet and what they do with a loose coin battery, then watch them set up.
- id: microcontrollers-1-heart-2
  facet: heart
  text: Can keep going when an upload fails by checking the cable, the board chosen in the editor and the code one at a time, and ask for help after trying.
  mentor_check: Ask them to tell you about an upload that failed and what they checked.
prerequisites: []
next:
- ladder: microcontrollers
  rung: breadboard-circuits
safety:
- can_do: microcontrollers-1-heart-1
  why: Wall outlets carry electricity that can kill, so no project connects to the wall supply. Coin and button batteries cause severe internal burns if swallowed; adults keep them out of reach of younger children. A sealed USB power bank may power a board, but an adult charges it, as with any lithium pack.
  tier: note
credentials: []
ways_to_learn:
- kind: tool
  title: Microsoft MakeCode for micro:bit, a free block and text editor with a simulator
  url: https://makecode.microbit.org/
  sponsor: false
- kind: website
  title: Make it, code it, projects for the BBC micro:bit (Micro:bit Educational Foundation)
  url: https://microbit.org/projects/make-it-code-it/
  sponsor: false
- kind: tool
  title: Tinkercad, free browser-based design tool with a circuits simulator (Autodesk)
  url: https://www.tinkercad.com/
  sponsor: false
- kind: course
  title: Computer programming (Khan Academy)
  url: https://www.khanacademy.org/computing/computer-programming
  sponsor: false
---

## Summary

The learner meets a microcontroller: a small computer that runs one program for one job. They write a first program, try it in a simulator, upload it to a real board and make the board respond to a button or a tilt.

## What it looks like

At the kitchen table the learner drags blocks into a free editor to scroll their name across a small board's lights, watches it in the simulator, then plugs the board into a laptop and uploads it. They change the speed, add a picture that shows when a button is pressed, and explain that the board keeps running the program on a battery pack after the cable comes out.

## Evidence

A parent or mentor watches an upload and a change to the program, and hears the learner explain what the board is doing (parent-attested or mentor-attested).

## Not yet

Thinks the program runs on the laptop rather than the board; gives up when the first upload fails; leaves coin batteries lying on the table.

## How a mentor checks it

- `microcontrollers-1-head-1`: Ask what the board does after the cable is unplugged, and to name three things at home with a microcontroller inside and how each is powered.
- `microcontrollers-1-hands-1`: Ask them to change the blink speed and upload it again while you watch.
- `microcontrollers-1-hands-2`: Press the button or tilt the board and ask them to show the part of the program that responds.
- `microcontrollers-1-heart-1`: Ask how the board gets its power, why it never goes near a wall outlet and what they do with a loose coin battery, then watch them set up.
- `microcontrollers-1-heart-2`: Ask about an upload that failed and what they checked.

## Safety

- `microcontrollers-1-heart-1`: No project connects to the wall supply, on this rung or any other. Coin and button batteries are kept from younger children. An adult charges any lithium pack, including a sealed USB power bank.

## Credentials

None at this rung.
