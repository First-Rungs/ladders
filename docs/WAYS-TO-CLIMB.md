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

## Expert reviews

Experts review activities on the form they already use for the ladder, `/ladders/<ladder>/review/`. Each rung with activities has one closed line, and inside it the expert chooses keep, change or remove for each and can add a note. All of it is optional: an expert may review only the activities, or only the can-dos. An activity that helps several rungs of the ladder is asked about once.

- The review arrives as the same public issue as any ladder review, labelled `review` and `ladder:<id>`. The `ways-to-climb` label is added when it covers activities, so maintainers can filter for them.
- The issue names every activity the expert answered on, kept ones included, by its permanent `id`.
- Can-dos and activities are counted apart in the issue.
- A review changes nothing by itself. A maintainer edits `ways-to-climb/<ladder>.json`; a removed activity's `id` is never reused.
