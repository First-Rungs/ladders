# Contributing to First Rungs

Thank you for helping young people climb past the first rungs of a field before they start work. You do not need to be a developer to help.

## How to help (no account needed)

Everything happens on [firstrungs.org](https://firstrungs.org/contribute/). Each form goes to the First Rungs team, and to the Ladder Maintainers of that ladder once it has them, who review it in the open. Leave your name for credit or stay anonymous; your email, if you give it, is never published.

| Form | Use it to |
|---|---|
| [Review a ladder](https://firstrungs.org/contribute/#review) | Go through a whole ladder as an expert, rung by rung: keep, change or remove each can-do |
| [Suggest a change](https://firstrungs.org/contribute/suggest/) | Fix wording, a can-do, a link or anything wrong on a rung |
| [Nominate an expert](https://firstrungs.org/contribute/nominate/) | Suggest someone, or yourself, to review or maintain a ladder (their name and contact stay private) |
| [Propose a new ladder](https://firstrungs.org/contribute/new-ladder/) | Ask for a field or skill that has no ladder yet |
| [Map a credential](https://firstrungs.org/contribute/credential/) | Say which rung a certificate, license, badge or degree matches |

## For developers

Behind the website, every contribution becomes an issue in the [First Rungs repository](https://github.com/First-Rungs/ladders), where ladders live as plain files. If you work with GitHub, you can open an issue there with the same forms, or send a pull request directly. The pull request template asks which ladder and rungs, what changed, why, your sources, and the version bump.

## Writing rules

- Every can-do starts with **"Can"**, uses a concrete verb, and can be answered yes or no by watching.
- Every rung has head, hands and heart can-dos (3 to 6 in all).
- No points, percentages or ages in rung text.
- Formal, plain wording that a young reader can follow and a master in the field would accept. Short declarative sentences; no exclamation marks, slang or hype words.
- In the standard, refer to the person climbing as **"the learner"**, in the third person. Use "child" and "children" where the text means other children (for example, the children a sitter cares for). Never "kid" or "kids".
- Use the defined terms of the [glossary](https://firstrungs.org/glossary/) (rung, can-do, field ladder, skill ladder, Safety Gate, Mentor Check) consistently.
- Cite leading institutions. Never copy or closely reword their text.
- No data about children, ever.
- The full voice guide is [brand/VOICE.md](brand/VOICE.md).
- Anything written with AI is marked `draft` until people review it.

The file format is described in [ladders/README.md](ladders/README.md), and `templates/` has copyable starting points.

## Versions

Each ladder has its own version in `ladder.yaml`, and a `CHANGELOG.md`.

- **Patch** (1.0.0 to 1.0.1): wording only, meaning unchanged.
- **Minor** (1.0.0 to 1.1.0): a new can-do or a new rung.
- **Major** (1.0.0 to 2.0.0): rungs re-scaled or can-do IDs changed. Can-do IDs are permanent otherwise, because programs and families rely on them.

## Automatic checks

Every pull request runs `npm run check`. It checks the file format, that field ladders have every rung from 0 to 100 in steps of 10, that each rung has head, hands and heart can-dos with correct IDs, the writing rules and the voice rules, the four required headings, that reference ladders carry no can-dos, and that no unquoted value in a ladder or community file is cut off at " #" or at a line that starts with "#" (put such a value in quotes: `title: "Fact Sheet #58"`). A nightly job checks every link still works.

## How changes are reviewed

| Change | Approvals needed |
|---|---|
| Wording fix (meaning unchanged) | 1 maintainer of that ladder |
| New can-do or new rung | 2 maintainers |
| Change of meaning | 2 maintainers |
| Status change (draft, under review, expert-reviewed) | 2 maintainers |

- Nobody approves their own change.
- **Lazy consensus for small fixes:** a small fix (a typo, a broken link, a wording fix) with no objection after **7 days** may be merged by any Ladder Maintainer.
- **Disputes** that Ladder Maintainers cannot settle go to the steering group (see [GOVERNANCE.md](GOVERNANCE.md)), whose decision is final.

## Becoming a maintainer

Contributors who work at the top of a field can become its maintainers. The criteria, steps, consent to be listed and duties are in [docs/MAINTAINERS.md](docs/MAINTAINERS.md).

## Credit

Everyone who helps can be listed by name in the ladder's `contributors_and_reviewers`. The site shows Ladder Maintainers and expert reviewers apart. The homepage counts expert reviewers: each person credited on any ladder with a role that names expert review, once, leaving out Ladder Maintainers and the founder, who appear in the Ladder Maintainers row. The project's own credit for work drafted with AI is not counted. Reviewers who agree can also appear on the homepage by name, with an optional short professional summary and link to their LinkedIn profile: see [community/contributors.yaml](community/contributors.yaml). Nobody is listed there without their consent. The review form also asks, optionally, who referred the reviewer; the answer is kept privately with their contact details, and their credit shows "Referred by" and that person's name only once both of them have agreed to be named (the `referred_by` field). On [/reviewers/](https://firstrungs.org/reviewers/) and at the bottom of each ladder page, Ladder Maintainers are listed first, then expert reviewers. Credit goes to the people who submit the forms (reviews, suggested changes, nominations) and are credited on the ladder, never to the account that merges a change. They are ordered by can-dos reviewed, then by lines changed by hand in the repository: a commit counts for its author and for anyone named in a `Co-authored-by:` line, and a commit drafted with an AI assistant or by a bot counts for nobody, whoever merged it. An expert reviewer's credit can carry `can_dos_reviewed`, the number of can-dos they checked on that ladder. Sponsors are credited and labelled, and never control content.

## Conduct

By taking part you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
