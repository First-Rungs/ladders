# first rungs

**Automation is taking out the first career rungs.**
Explore fields with your child and be their first career mentor before finding the right expert to assist them toward mastery.

---

AI and robotics are taking over the entry-level work that used to be the first rungs of a career. First Rungs helps young people climb past those rungs in the field they choose, so they start work already past entry level.

First Rungs is an open standard of capability ladders for children and teens, their parents and caregivers, and their mentors. It has three pillars:

1. **Ladders: what mastery takes.** Capability ladders for every field, rung by rung.
2. **Mentor Checks: someone you trust confirms it.** An open protocol that lets a family's app ask a mentor the parent chooses to check can-dos, and get back a signed result. See [docs/MENTOR-CHECKS.md](docs/MENTOR-CHECKS.md) and the [adoption guide](https://firstrungs.org/developers/mentor-checks/).
3. **Portable records: the family keeps it, in any app.** Results are signed files the family owns, can move between apps and can delete. First Rungs never holds them, and holds nothing that identifies a child.

Each ladder shows what a person can do at every step of a field, from **0** (knows nothing) to **100** (master level: what a highly capable 24-year-old professional can do, with master's-degree depth in a knowledge field or master-craftsperson skill in a trade). Learners can keep climbing past 100.

Every field ladder's track has three zones: rungs 0–50 build the **foundations** of the chosen field, 50–80 is where the learner **commits** to it and climbs past entry level, and 90–100 is **master** level. Skill ladders are short ladders for one skill that count toward a rung of a field ladder.

AI and robots are taking the first rungs of more careers every year. The work that is left rewards real mastery. A young person who chooses a field early and climbs it with mentors the family trusts can start work already past entry level. Any school, college, apprenticeship or training program can use the ladders as a shared measuring stick.

Read the ladders at **[firstrungs.org](https://firstrungs.org)**.

## The two choices every ladder makes

1. **Kind: authored or reference.**
   - *Authored* ladders are written by First Rungs and checked by expert reviewers, rung by rung.
   - *Reference* ladders point to a leading institution's own standard and map its levels onto 0 to 100. We never rewrite or copy that standard, and we add no can-dos of our own.
2. **Size: field or skill.**
   - A *field ladder* covers a working life: always 0 to 100, with a rung at least every 10 and finer rungs where a step is too big.
   - A *skill ladder* is short: 3 to 5 named rungs that count toward rungs of a field ladder.

Many skills have both.

## What is on every rung

A number and title, a short summary, and 3 to 6 **can-dos** covering head (knows), hands (does) and heart (character and judgment). Every can-do starts with "Can", is yes/no observable, has a permanent ID, and comes with a one-line way for a mentor to check it. Each rung also lists evidence, what it looks like, signs of "not yet", prerequisites and next steps, safety notes, matching credentials, and at least three kinds of ways to learn.

Everything starts as **draft**, moves to **under review**, and becomes **expert-reviewed** only when experts in the field have signed off.

## How this repository is laid out

| Folder | What is in it |
|---|---|
| `ladders/` | The ladders. One folder per ladder. See [ladders/README.md](ladders/README.md). |
| `schema/` | JSON Schemas for `ladder.yaml`, rung files, and Mentor Check requests and records. |
| `templates/` | Copyable starting points for a field, skill or reference ladder. |
| `tools/` | The automatic checks (`npm run check`) and the link check (`npm run linkcheck`), which runs nightly and keeps one open issue listing the dead links. |
| `tests/` | Tests proving each check works (`npm test`). |
| `docs/` | The [feed guide](docs/FEED.md), the [Mentor Checks spec](docs/MENTOR-CHECKS.md) with signed examples and quickstart code, and plans. |

## How to contribute

There are two doors, and both lead to the same place:

- **On the website:** use the forms at [firstrungs.org/contribute](https://firstrungs.org/contribute). No account needed.
- **On GitHub:** open an issue using one of the forms, or send a pull request.

You can suggest a change to a rung, propose a new ladder, map a credential to a rung, nominate an expert, or review a whole ladder. See [CONTRIBUTING.md](CONTRIBUTING.md) for how changes are reviewed, and [GOVERNANCE.md](GOVERNANCE.md) for how Ladder Maintainers are chosen.

To run the checks yourself (Node 20 or newer):

```
npm ci
npm test
npm run check
```

## Licenses

- **Ladders and all written content** (everything in `ladders/`, `templates/` and the docs) are licensed under **[Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/)**. See [LICENSE](LICENSE).
- **Schemas, tools and other code** (`schema/`, `tools/`, `tests/`, `.github/`) are licensed under the **[Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)**. See [LICENSE-CODE](LICENSE-CODE).

When you contribute, you agree your contribution is licensed the same way.

We point to leading institutions and cite them. We never copy their text or take credit for their work. Sponsors are credited, and never control content. First Rungs holds nothing that identifies a child.

## Community

Everyone taking part follows our [Code of Conduct](CODE_OF_CONDUCT.md).

Founded and maintained by Jordan Clive. Founding supporter: Patrol Family (credit only, no say in the content).
