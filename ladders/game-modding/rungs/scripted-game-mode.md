---
ladder: game-modding
slug: scripted-game-mode
order: 4
title: Scripted Game Mode
can_dos:
- id: game-modding-4-head-1
  facet: head
  text: Can explain how a game's difficulty should rise across levels, and why a game that is too hard or too easy loses players.
  mentor_check: Ask them to describe how the challenge grows across their levels.
- id: game-modding-4-hands-1
  facet: hands
  text: Can build a scripted mod that adds a new game mode or level set with several levels, a score or progress, sound and a start and end screen or message, using the game's modding interface.
  mentor_check: Play the mode from start to end and ask them to show the script for scoring.
- id: game-modding-4-hands-2
  facet: hands
  text: Can find and fix bugs that players report, and keep a list of what was fixed, with the mod in version control.
  mentor_check: Ask for their fix list and to roll back to an earlier version.
- id: game-modding-4-hands-3
  facet: hands
  text: Can make their mod playable by more people, such as with clear text, colour choices that do not rely on red and green alone, no rapid flashing and adjustable difficulty.
  mentor_check: Ask them to show one change they made for players with different needs.
- id: game-modding-4-heart-1
  facet: heart
  text: Can credit every person whose work their mod uses, follow each license and share the mod only through a parent-managed account.
  mentor_check: Read the mod's credits and ask how it was shared.
prerequisites:
- ladder: game-modding
  rung: first-mod
next: []
safety:
- can_do: game-modding-4-heart-1
  why: Publishing a mod means public accounts and comments from strangers; while under the platform's minimum age, it goes through a parent-managed account.
  tier: note
credentials: []
ways_to_learn:
- kind: book
  title: Luanti Modding Book (free online)
  url: https://rubenwardy.com/minetest_modding_book/en
  sponsor: false
- kind: website
  title: Luanti Lua modding API reference
  url: https://api.luanti.org/
  sponsor: false
- kind: website
  title: Pro Git book (free online)
  url: https://git-scm.com/book/en/v2
  sponsor: false
- kind: program
  title: Game Design merit badge (Scouting America)
  url: https://www.scouting.org/merit-badges/game-design
  sponsor: false
---

## Summary
The learner scripts a mod that adds a whole new game mode with levels, scoring and sound. They fix bugs players report, keep versions, design for more players and credit others.

## What it looks like
The learner writes a capture-the-flag mode for an open source block game with three arenas that get harder, a score display and a victory sound. Testers report the flag sometimes vanishes; they log it, fix it and roll back once when a change breaks spawning.

## Evidence
A scripted mod with several levels, its fix list and version history, and its credits (mentor-attested).

## Not yet
Copies a whole mod and changes the name; ignores bug reports; uses others' art with no credit.

## How a mentor checks it
- `game-modding-4-head-1`: Ask them to describe how the challenge grows across their levels.
- `game-modding-4-hands-1`: Play the mode from start to end and ask them to show the script for scoring.
- `game-modding-4-hands-2`: Ask for their fix list and to roll back to an earlier version.
- `game-modding-4-hands-3`: Ask them to show one change they made for players with different needs.
- `game-modding-4-heart-1`: Read the mod's credits and ask how it was shared.

## Safety
Mods are shared only where the game's policy allows, through a parent-managed account while the learner is under the platform's minimum age. A parent sets privacy, contact and spending controls; no personal details go in the mod, its page or its credits; comments are read with a parent, and contact with players stays on the platform's public pages.
