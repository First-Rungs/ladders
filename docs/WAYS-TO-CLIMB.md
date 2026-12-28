# Ways to climb

A **way to climb** is an activity that practices one or more of a rung's can-dos. The rung page folds them into one closed line above Ways to learn, so they add no text until someone opens it (Jordan, 28 Dec 2026).

- It is guidance beside the standard, not part of it. Finishing one confirms nothing; a Mentor Check does. Ways to climb are not in the ladder feed.
- Every one is a **draft** until a named expert in the field has reviewed it, and the page says so.
- **Nothing is listed on a rung that carries a Safety Gate or a parent note** until a qualified person has reviewed it. `node tools/check.mjs` fails otherwise, so adding a gate to a rung means taking its activities off.
- No ages: a parent or caregiver decides what suits the learner (see "Rungs, not ages" in the glossary).
- No places, dates, products, prices, contacts or rewards. `brand/VOICE.md` applies.

## The files

`ways-to-climb/<ladder>.json` holds the activities whose first rung is on that ladder.

| Field | What it holds |
|---|---|
| `id` | Permanent. Never renamed or reused. |
| `name`, `summary` | What the learner does and what exists at the end |
| `time` | `a weekend`, `a week or two`, `a few weeks`, `a season` or `ongoing` |
| `steps` | `name`, `do` (the tasks) and, when it is not the learner's, `who`: `family` or `parent` |
| `helps` | The rungs it helps with: `ladder`, `rung` (number, or slug on a skill ladder) and `can_dos`. An empty `can_dos` means the rung as a whole. |
