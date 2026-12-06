---
ladder: soldering
slug: rework-and-repair
order: 4
title: Rework and Repair
can_dos:
  - id: soldering-4-head-1
    facet: head
    text: Can explain how desoldering braid and a solder pump each remove solder, why too much heat lifts a copper pad, and when a joint or board is not worth repairing.
    mentor_check: Show a board with a lifted pad and ask how it happened and how they would avoid it.
  - id: soldering-4-hands-1
    facet: hands
    text: Can remove a part with desoldering braid or a pump without lifting the copper pad, clear the holes and solder in a new part that works.
    mentor_check: Ask them to swap one part on a practice board while you watch, then test it.
  - id: soldering-4-hands-2
    facet: hands
    text: Can solder a wire to a terminal or connector pin and splice two wires with heat-shrink tubing over the joint, so the joint is strong and no bare metal shows, with no battery connected.
    mentor_check: Inspect the joints, tug them gently and look for bare copper.
  - id: soldering-4-heart-1
    facet: heart
    text: Can run several whole soldering sessions in a row safely without reminders (fresh air, glasses, iron in its stand, switching off, warning others nearby that it is hot, washing hands).
    mentor_check: Watch several sessions without prompting before signing the learner off.
prerequisites:
  - ladder: soldering
    rung: working-kit
next:
  - ladder: electronics
    rung: 25
safety:
  - can_do: soldering-4-hands-1
    why: Desoldering heats parts and can flick molten solder; a solder pump can spring back. Glasses are worn and the board is held in a clamp or helping hands, not in fingers.
    tier: gate
  - can_do: soldering-4-hands-2
    why: Heat-shrink is shrunk with a heat gun set on the bench, never with an open flame; the gun nozzle stays hot after it is switched off. Battery leads and connectors are soldered only with no battery attached; soldering onto a lithium pack is out of scope here (Electronics rung 25 gates lithium packs).
    tier: gate
  - can_do: soldering-4-heart-1
    why: This is the Safety Gate sign-off. An adult stays present for every session until a mentor or qualified adult has watched several full sessions and signs the learner off (the Robotics rung 35 and Electronics rung 20 pattern). After sign-off, someone at home still knows when the iron is on.
    tier: gate
credentials: []
ways_to_learn:
  - kind: website
    title: "How to Solder: Through-Hole Soldering, including desoldering (SparkFun Electronics)"
    url: https://learn.sparkfun.com/tutorials/how-to-solder-through-hole-soldering
    sponsor: false
  - kind: video
    title: Adafruit Industries video channel (soldering and project build videos)
    url: https://www.youtube.com/@adafruit
    sponsor: false
  - kind: article
    title: Controlling health risks from rosin (colophony)-based solder flux fume (Health and Safety Executive, UK)
    url: https://www.hse.gov.uk/pubns/indg249.htm
    sponsor: false
  - kind: program
    title: Electronics merit badge (Scouting America)
    url: https://www.scouting.org/merit-badges/electronics/
    sponsor: false
---

## Summary
The top rung is rework and repair. The learner removes and replaces parts without damaging the board, makes strong wire joints, and runs every session safely enough that a mentor signs them off to solder without an adult beside them. Finishing this ladder meets Electronics rung 20.

## What it looks like
A friend's kit has a burnt-out LED. The learner clamps the board, lays braid over the joint, lifts the old part out cleanly and fits a new one, then tests the kit. Later they solder new leads to a small motor and cover each joint with heat-shrink. Their mentor has watched several sessions like this and signs them off.

## Evidence
A reworked board with intact pads and a working replacement part, sound wire joints, and the mentor's sign-off after watching several full sessions (mentor-attested).

## Not yet
Lifts pads by holding the iron on too long or pulling a part while the solder is still solid; leaves bare wire at a splice; shrinks tubing with a lighter; still needs reminders about glasses, fumes or the stand.

## How a mentor checks it
- `soldering-4-head-1`: Show a board with a lifted pad and ask how it happened and how they would avoid it.
- `soldering-4-hands-1`: Ask them to swap one part on a practice board while you watch, then test it.
- `soldering-4-hands-2`: Inspect the joints, tug them gently and look for bare copper.
- `soldering-4-heart-1`: Watch several sessions without prompting before signing the learner off.

## Safety
- `soldering-4-hands-1`: Desoldering heats parts and can flick molten solder; a solder pump can spring back. Glasses are worn and the board is held in a clamp or helping hands, not in fingers.
- `soldering-4-hands-2`: Heat-shrink is shrunk with a heat gun set on the bench, never with an open flame; the gun nozzle stays hot after it is switched off. Battery leads and connectors are soldered only with no battery attached; soldering onto a lithium pack is out of scope here (Electronics rung 25 gates lithium packs).
- `soldering-4-heart-1`: This is the Safety Gate sign-off. An adult stays present for every session until a mentor or qualified adult has watched several full sessions and signs the learner off (the Robotics rung 35 and Electronics rung 20 pattern). After sign-off, someone at home still knows when the iron is on.

## Credentials
No credential matches this rung on its own. The Scouting America Electronics merit badge covers this ladder's soldering and safety requirements and more (see the ladder's crosswalk). Beyond this ladder, industry workmanship credentials, the Certified IPC Specialist in IPC J-STD-001 (requirements for soldered assemblies) and in IPC-A-610 (acceptability of electronic assemblies), mark professional hand soldering; the Electronics field ladder places them at about rung 60. See [IPC certification programs](https://www.electronics.org/ipc-certifications).
