# The open credentials list

Every credential that a First Rungs ladder lists, in one place: badges, exams, certificates, licenses, degrees and more, each with a permanent ID and the rungs it fits. Search it at [firstrungs.org/credentials](https://firstrungs.org/credentials/), or download it. It is free to use under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): credit First Rungs and link firstrungs.org.

The institutions on the list have not reviewed or endorsed it.

## Addresses

| URL | What it holds |
|---|---|
| `https://firstrungs.org/credentials/v1/credentials.json` | Every credential with its placements |
| `https://firstrungs.org/credentials/v1/credentials.csv` | The same list for a spreadsheet: one row for each placement, and one row for a credential with none |
| `https://firstrungs.org/credentials/v1/institutions.json` | Every institution that awards one: `id`, `name`, `url`, `type`, `facts_checked`, `replaced_by`, `credentials` (how many) |
| `https://firstrungs.org/credentials/?id=<id>` | One credential on the site. `?kind=`, `?institution=`, `?ladder=` and `?q=` open a filtered list |

The files are rebuilt each time a change merges. Any website or app may read them, and may keep a copy for five minutes. The JSON is about 4 MB before compression.

## A credential

| Field | Meaning |
|---|---|
| `id` | Permanent. It is a label: read nothing into its words, which stay the same even if the name changes |
| `name` | The credential's name |
| `also_known_as` | Other names it goes by. In the CSV, separated by `\|` |
| `issuer` | Who awards it, in words. This may be a group ("Accredited universities") or name one institution as an example |
| `institution_ids` | The institutions in `institutions.json`, when the issuer names any. Their IDs are permanent too. In the CSV, separated by `\|` |
| `kind` | `merit badge`, `AP exam` (any AP course's assessment, including those scored on a portfolio or a paper), `exam`, `certificate`, `license`, `degree`, `apprenticeship`, `award`, `course` or `other` |
| `url` | The best page we have for it, usually the issuer's own, or `null` |
| `page_url` | Its page on firstrungs.org |
| `status` | `listed`, or `withdrawn` when it is no longer offered or its record was merged |
| `replaced_by` | The `id` of the record that took over, or `null` |
| `note` | A short note about the record, or `null` |
| `waiting_for_ladder` | `true` when no ladder fits it yet |
| `placements` | Where it sits on the ladders. Empty when it is waiting or withdrawn |

## A placement

| Field | Meaning |
|---|---|
| `ladder_id`, `ladder_name` | The ladder |
| `ladder_size` | `field` (rungs 0 to 100) or `skill` (named rungs) |
| `ladder_status` | `draft`, `under-review` or `expert-reviewed`. Show it, or link to the rung, as [FEED.md](FEED.md) asks |
| `rung` | The rung number on a field ladder; `null` on a skill ladder |
| `rung_slug` | The rung's permanent name on a skill ladder; `null` on a field ladder |
| `rung_name`, `rung_url` | The rung's title and page |
| `wording` | How the ladder words the credential, when that differs from `name`. It can say that only part of the credential, or a certain score, fits the rung, so show it. Otherwise `null` |
| `note` | Why it fits this rung and what it leaves out, or `null`. In the CSV this column is `placement_note` |
| `state` | `proposed`, or `confirmed` when the issuer or a Ladder Maintainer confirmed it |
| `confirmed_by`, `confirmed_role` | Who confirmed it, and whether they are the `issuer` or a `maintainer`; `null` while proposed |

A placement says that earning the credential shows readiness for about that rung. It does not say that the rung requires it, and it never replaces a Safety Gate.

## What will not change

- An ID is never given to another credential and never removed. A credential that ends, or that turns out to be the same as another, keeps its record with `status: withdrawn` and, if another took over, `replaced_by`.
- An institution's ID is permanent in the same way: never removed and never given to another. If two turn out to be one, both stay in `institutions.json`, the old one names the new one in `replaced_by`, and its credentials move to the new ID. Following `replaced_by` once is always enough.
- A reader should ignore fields it does not know. A change that would break a reader would ship as `/credentials/v2/` beside `v1`.
- A change to the format of these files is announced at least 30 days before it goes live, in a public issue whose title starts "Credentials format:". New and corrected credentials are not format changes and come without notice.
- The list is separate from the [ladder feed](FEED.md), which it does not change.

## Where the data lives

The ladder files are the only source for which rung a credential sits on: `credential_crosswalk` in `ladder.yaml`, and `credentials` on each rung. Three files hold what a ladder cannot:

- `catalog/credentials.csv`, one row for each credential: the ID, name, kind, issuer, link and status. `listed_as` holds other wordings that ladders use for it. `wording @ladder` applies on one ladder and `wording @ladder/rung` on one rung.
- `catalog/credential-confirmations.csv`, one row for each confirmed placement: who confirmed it, in what role, when, and a link to the evidence. A note in a ladder file never makes a placement confirmed.
- `catalog/credential-removals.csv`, one row for each credential taken off its last ladder on purpose: its ID, the date and the reason.

`catalog/institutions.csv` holds the institutions. A credential is linked to every institution its issuer names there, by name or alias, so a new institution or alias links its credentials by itself.

## Adding and changing credentials

Without an account: [map a credential](https://firstrungs.org/contribute/credential/). It needs the issuer's own page and a rung that is on the ladder.

In the repository:

1. Add the credential to the ladder's `credential_crosswalk`, with the issuer, the link, the rung and a note that says it is a proposal.
2. Run `npm run credentials -- --add`. It gives an ID to every wording that has none. Check each new row's name, kind and issuer.
3. If a new wording looks like a credential that already has an ID, the command adds nothing and asks. Answer for each one: `--same new-id=existing-id` files the wording under the existing record, and `--new new-id` gives it an ID of its own.
4. If you cannot tell whether two names mean one credential, leave them as two records. They can be merged later: set one to `withdrawn` with `replaced_by`, and move its wordings to the other.
5. If you reword a credential in a ladder, run the same command, so the new wording finds the old record. If you take a credential off its last ladder on purpose, add it to `catalog/credential-removals.csv`.
6. To merge two institutions, put the ID of the one that stays in the other's `replaced_by` column in `catalog/institutions.csv`. Keep both rows.
7. If no ladder fits, add a row to `catalog/credentials.csv` only. It shows as waiting for a ladder.

`npm run check` fails if the ID of a credential or an institution is removed, if a credential loses a rung because its wording or its institution changed, if it leaves its last ladder and nobody said so, if a credential ID is repeated, if a record points at an institution or record that does not exist, or if a placement names a rung that its ladder does not have.
