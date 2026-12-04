# Contributing to First Rungs

Thank you for helping kids find their first rungs. You do not need to be a developer to help.

## Two doors in

**1. The website (no account needed).** Go to [firstrungs.org/contribute](https://firstrungs.org/contribute). Each form turns into a labelled issue on GitHub that maintainers review. You can leave your name for credit or stay anonymous.

**2. GitHub.** Open an issue with one of the forms:

| Form | Use it to |
|---|---|
| Suggest a change | Fix wording, a can-do, a link or anything wrong on a rung |
| Propose a new ladder | Ask for a field or skill that has no ladder yet |
| Map a credential | Say which rung a certificate, license, badge or degree matches |
| Nominate an expert | Suggest someone (or yourself) to review or maintain a ladder |
| Review a ladder | Read a whole ladder as an expert and say what to fix |

Every form asks the same few things: which ladder, which rung, what is wrong, your proposed wording, and your expertise. Your name and email are optional and only used for credit and follow-up questions. A nomination asks for the ladder, the expert, and how to reach them.

Or send a pull request directly. The pull request template asks which ladder and rungs, what changed, why, your sources, and the version bump.

## Writing rules

- Every can-do starts with **"Can"**, uses a concrete verb, and can be answered yes or no by watching.
- Every rung has head, hands and heart can-dos (3 to 6 in all).
- No points, percentages or ages in rung text.
- Plain words a 12-year-old and a master can both read.
- Say "kids", never "children".
- Cite leading institutions. Never copy or closely reword their text.
- No kid data, ever.
- Anything written with AI is marked `draft` until people review it.

The file format is described in [ladders/README.md](ladders/README.md), and `templates/` has copyable starting points.

## Versions

Each ladder has its own version in `ladder.yaml`, and a `CHANGELOG.md`.

- **Patch** (1.0.0 to 1.0.1): wording only, meaning unchanged.
- **Minor** (1.0.0 to 1.1.0): a new can-do or a new rung.
- **Major** (1.0.0 to 2.0.0): rungs re-scaled or can-do IDs changed. Can-do IDs are permanent otherwise, because programs and families rely on them.

## Automatic checks

Every pull request runs `npm run check`. It checks the file format, that field ladders have every rung from 0 to 100 in steps of 10, that each rung has head, hands and heart can-dos with correct IDs, the writing rules, the four required headings, and that reference ladders carry no can-dos. A nightly job checks every link still works.

## How changes are reviewed

| Change | Approvals needed |
|---|---|
| Wording fix (meaning unchanged) | 1 maintainer of that ladder |
| New can-do or new rung | 2 maintainers |
| Change of meaning | 2 maintainers |
| Status change (draft, under review, expert-reviewed) | 2 maintainers |

- Nobody approves their own change.
- **Lazy consensus for small fixes:** a small fix (a typo, a broken link, a wording fix) with no objection after **7 days** may be merged by any maintainer.
- **Disputes** that maintainers cannot settle go to the steering group (see [GOVERNANCE.md](GOVERNANCE.md)), whose decision is final.

## Credit

Everyone who contributes can be listed by name in the ladder's `contributors_and_reviewers`. Sponsors are credited and labelled, and never control content.

## Conduct

By taking part you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
