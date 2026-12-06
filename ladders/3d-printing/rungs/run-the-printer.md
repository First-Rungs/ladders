---
ladder: 3d-printing
slug: run-the-printer
order: 3
title: Run the Printer
can_dos:
- id: 3d-printing-3-head-1
  facet: head
  text: Can explain the space's rules for the printer, including what to do if a print fails, a nozzle clogs or something smells of burning.
  mentor_check: Ask what they would do if the printer started smoking.
- id: 3d-printing-3-hands-1
  facet: hands
  text: Can load filament, prepare the bed, start a print and check the first layer, after the space's induction and with a supervisor present.
  mentor_check: Ask the supervisor about the learner's last print.
- id: 3d-printing-3-hands-2
  facet: hands
  text: Can fix common print problems, such as poor first layers, warping or stringing, by changing one setting at a time.
  mentor_check: Ask how they fixed their last failed print.
- id: 3d-printing-3-heart-1
  facet: heart
  text: Can leave the printer clean, unloaded or ready, and log problems for the next person.
  mentor_check: Ask the space's staff about the learner.
prerequisites:
- ladder: 3d-printing
  rung: slice-and-prepare
next:
- ladder: 3d-printing
  rung: parts-that-work
safety:
- can_do: 3d-printing-3-hands-1
  why: 'Safety Gate. First rung where the learner runs the printer: only after the space''s own induction and after a supervisor has watched the learner run it several times, with a supervisor present every time while the learner is a minor.'
  tier: gate
- can_do: 3d-printing-3-hands-2
  why: Clogs are cleared only with the printer turned off and the nozzle left to cool, as NIOSH advises; nothing is reached into while the printer runs.
  tier: gate
credentials: []
ways_to_learn:
- kind: course
  title: Prusa Academy (Prusa Research; beginner courses free with some printers, others paid)
  url: https://help.prusa3d.com/article/prusa-academy_326256
  sponsor: false
- kind: article
  title: Approaches to Safe 3D Printing (NIOSH)
  url: https://www.cdc.gov/niosh/docs/2024-103/pdfs/2024-103.pdf
  sponsor: false
- kind: website
  title: Material guide (Prusa Research)
  url: https://help.prusa3d.com/category/material-guide_220
  sponsor: false
---

## Summary
The learner runs a desktop filament printer themselves after the space's induction, troubleshoots common problems one change at a time and leaves the machine ready for others.

## What it looks like
The learner loads PETG, cleans the bed, starts a bracket print, sees the first layer peeling at one corner, stops the print, cleans the bed again and the second attempt sticks.

## Evidence
The space's induction record and a supervisor's account of several prints (mentor-attested).

## Not yet
Starts a printer without induction; changes several settings at once; leaves failed prints on the bed.

## How a mentor checks it
- `3d-printing-3-head-1`: Ask what they would do if the printer started smoking.
- `3d-printing-3-hands-1`: Ask the supervisor about the learner's last print.
- `3d-printing-3-hands-2`: Ask how they fixed their last failed print.
- `3d-printing-3-heart-1`: Ask the space's staff about the learner.

## Safety
This rung holds a Safety Gate for machines, following the Robotics rung 35 pattern and matching the Digital Fabrication rung 30 gate. The printer is run only after the makerspace's, library's or school's own induction and after a supervisor has watched the learner run it several times; while the learner is a minor a supervisor is present every time. Printers run in a ventilated room; the learner keeps hands out while the printer moves, and clears clogs only with the printer turned off and the nozzle left to cool. Resin printers are outside this ladder and follow the Digital Fabrication rung 50 rules.
