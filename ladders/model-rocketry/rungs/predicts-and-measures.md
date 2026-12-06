---
ladder: model-rocketry
slug: predicts-and-measures
order: 3
title: Predicts and Measures a Flight
can_dos:
  - id: model-rocketry-3-head-1
    facet: head
    text: Can explain center of gravity and center of pressure, and why a rocket flies straight only when its center of gravity sits ahead of its center of pressure.
    mentor_check: Ask them to mark both points on a drawing and say which way the rocket turns in a gust.
  - id: model-rocketry-3-head-2
    facet: head
    text: Can use Newton's three laws to explain why a rocket lifts off, why a heavier rocket climbs less on the same motor, and why it keeps rising after the motor burns out.
    mentor_check: Ask them to explain one flight with each law in turn.
  - id: model-rocketry-3-hands-1
    facet: hands
    text: Can find a rocket's center of gravity by balancing it with the motor's weight in place, compare it with the center of pressure from a simulator or a swing test, and add nose weight until the rocket is stable.
    mentor_check: Watch them balance the rocket, mark both points and explain the fix.
  - id: model-rocketry-3-hands-2
    facet: hands
    text: Can model a rocket in a simulator such as OpenRocket, choose a motor from the maker's list for the field size and wind, predict peak altitude, then measure the real altitude with an altimeter or by sighting the angle from a known distance, and compare.
    mentor_check: Look at the prediction and the measurement, and ask why they differ.
  - id: model-rocketry-3-heart-1
    facet: heart
    text: Can record every flight in a flight log, including failures, with the weather, motor, result and likely cause.
    mentor_check: Read their flight log and ask about one failed flight.
prerequisites:
  - ladder: model-rocketry
    rung: kit-builder
next:
  - ladder: model-rocketry
    rung: recovery-data-and-multiple-motors
safety:
  - can_do: model-rocketry-3-hands-1
    why: A swing test is done outdoors, clear of people, with a spent motor casing weighted to match and never with a live motor or igniter fitted.
    tier: gate
  - can_do: model-rocketry-3-hands-2
    why: Launches follow the National Association of Rocketry Model Rocket Safety Code, with commercial certified motors and an adult in charge. The motor is chosen to fit the launch site, the wind and the maker's list, never pushed beyond it. No homemade rocket motors or propellants are made or used at any rung.
    tier: gate
credentials:
  - credential: Space Exploration merit badge
    issuer: Scouting America
    url: https://www.scouting.org/merit-badges/space-exploration/
ways_to_learn:
  - kind: tool
    title: OpenRocket, a free and open-source model rocket simulator
    url: https://openrocket.info/
    sponsor: false
  - kind: website
    title: Beginner's Guide to Rockets (NASA Glenn Research Center)
    url: https://www.grc.nasa.gov/www/k-12/rocket/
    sponsor: false
  - kind: book
    title: Rockets Educator Guide (NASA; activities on Newton's laws, stability and altitude tracking)
    url: https://www.nasa.gov/stem-content/rockets-educator-guide/
    sponsor: false
  - kind: tool
    title: Projectile Motion (PhET Interactive Simulations, University of Colorado Boulder)
    url: https://phet.colorado.edu/en/simulations/projectile-motion
    sponsor: false
---

## Summary
The learner predicts a flight before it happens and checks the prediction afterward. They make an unstable rocket stable, choose a motor that suits the field and explain the gap between the simulation and the sky with physics.

## What it looks like
The learner enters a rocket into a simulator, sees a thin stability margin and adds clay to the nose cone. At the field they choose a smaller motor because the wind is up, fly the rocket, and a friend at a paced distance sights the peak with an angle tool. The measured height is close to the prediction, and the learner explains why it is lower.

## Evidence
A mentor sees the simulation, the measurement and the flight log (mentor-attested).

## Not yet
Thinks bigger fins always fix stability; picks a motor for the highest flight without thinking about the field; leaves failed flights out of the log; cannot say why a prediction missed.

## How a mentor checks it
- `model-rocketry-3-head-1`: Ask them to mark both points on a drawing and say which way the rocket turns in a gust.
- `model-rocketry-3-head-2`: Ask them to explain one flight with each law in turn.
- `model-rocketry-3-hands-1`: Watch them balance the rocket, mark both points and explain the fix.
- `model-rocketry-3-hands-2`: Look at the prediction and the measurement, and ask why they differ.
- `model-rocketry-3-heart-1`: Read their flight log and ask about one failed flight.

## Safety
- `model-rocketry-3-hands-1`: A swing test is done outdoors, clear of people, with a spent motor casing weighted to match and never with a live motor or igniter fitted.
- `model-rocketry-3-hands-2`: Launches follow the National Association of Rocketry Model Rocket Safety Code, with commercial certified motors and an adult in charge. The motor is chosen to fit the launch site, the wind and the maker's list, never pushed beyond it. No homemade rocket motors or propellants are made or used at any rung.

## Credentials
Space Exploration merit badge (Scouting America): its model rocket requirements sit near this rung. Readiness, not requirement; a proposal until the issuer or a maintainer confirms it.
