---
ladder: robotics-competitions
slug: competition-robot-team
order: 5
title: Competition Robot Team
can_dos:
- id: robotics-competitions-5-head-1
  facet: head
  text: Can choose a motor and gear ratio for a mechanism (an arm, a lift or a drivetrain) from the motor's speed and torque, and show the working.
  mentor_check: Ask for the working behind one gear ratio.
- id: robotics-competitions-5-hands-1
  facet: hands
  text: Can explain their robot's design and code to judges without notes, including what they tried that failed and why they changed it.
  mentor_check: Run a practice judging interview.
- id: robotics-competitions-5-hands-2
  facet: hands
  text: Can tune a feedback controller (such as PID) so an arm or lift reaches and holds a position quickly and steadily, and show the before and after.
  mentor_check: Ask for the before and after data or video.
- id: robotics-competitions-5-hands-3
  facet: hands
  text: Can make a robot keep track of where it is on the field during autonomous, using wheel odometry, a gyro or camera targets, and correct its path.
  mentor_check: In a cleared area, nudge the robot off course during a practice autonomous run, watch whether it recovers and ask how it knows where it is.
- id: robotics-competitions-5-heart-1
  facet: heart
  text: Can teach a newer teammate a skill they have mastered and let the teammate do the work, even when doing it themselves would be faster.
  mentor_check: Ask the newer teammate what they learned and now do alone.
prerequisites:
- ladder: robotics-competitions
  rung: drive-team-and-pit
- ladder: robotics
  rung: 35
next: []
safety:
- can_do: robotics-competitions-5-hands-2
  why: An arm or lift being tuned under power can swing, overshoot or drop; tuning is done with hands clear, a teammate ready to disable the robot and a mentor in the room (Robotics rung 35).
  tier: gate
- can_do: robotics-competitions-5-hands-3
  why: Full-size competition robots are heavy, fast and run on large batteries; autonomous tests happen in a cleared area with everyone behind a line, a driver ready to disable the robot and a mentor present (Robotics rung 50).
  tier: gate
credentials: []
ways_to_learn:
- kind: program
  title: FIRST Robotics Competition (FIRST)
  url: https://www.firstinspires.org/robotics/frc
  sponsor: false
- kind: program
  title: FIRST Tech Challenge (FIRST)
  url: https://www.firstinspires.org/robotics/ftc
  sponsor: false
- kind: website
  title: FIRST Tech Challenge documentation
  url: https://ftc-docs.firstinspires.org/
  sponsor: false
- kind: course
  title: Modern Robotics (Northwestern University)
  url: https://hades.mech.northwestern.edu/index.php/Modern_Robotics
  sponsor: false
---

## Summary
The learner helps build, program and tune a competition robot with a high school team. They choose motors and gears with working, tune controllers, make the robot know where it is in autonomous, explain it all to judges and teach newer members.

## What it looks like
The learner picks the gear ratio for the lift from the motor's curve, tunes its controller until it stops overshooting, adds odometry so autonomous corrects its path, and spends the last weeks coaching a new member to take over the code.

## Evidence
The robot and its notebook, controller and autonomous data, a judging interview and a newer teammate's work (mentor-attested).

## Not yet
Picks gears by guessing; tunes by luck; writes code no one else can maintain.

## How a mentor checks it
- `robotics-competitions-5-head-1`: Ask for the working behind one gear ratio.
- `robotics-competitions-5-hands-1`: Run a practice judging interview.
- `robotics-competitions-5-hands-2`: Ask for the before and after data or video.
- `robotics-competitions-5-hands-3`: In a cleared area, nudge the robot off course during a practice autonomous run, watch whether it recovers and ask how it knows where it is.
- `robotics-competitions-5-heart-1`: Ask the newer teammate what they learned and now do alone.

## Safety
- `robotics-competitions-5-hands-2`: An arm or lift being tuned under power can swing, overshoot or drop; tuning is done with hands clear, a teammate ready to disable the robot and a mentor in the room (Robotics rung 35).
- `robotics-competitions-5-hands-3`: Full-size competition robots are heavy, fast and run on large batteries; autonomous tests happen in a cleared area with everyone behind a line, a driver ready to disable the robot and a mentor present (Robotics rung 50).

Follows the Robotics rungs 35 and 50 patterns and the team's own shop and pit safety rules. Drills, saws and soldering irons are used only after a mentor has signed off on each, as at the Robotics rung 35 gate. Travel to events is with the team under the program's youth protection and travel rules, or with a parent or caregiver.
