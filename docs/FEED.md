# The First Rungs ladder feed

First Rungs is open ladders for every field, checked by mentors you trust. It has three pillars: **ladders** (what mastery takes), **Mentor Checks** (someone you trust confirms it) and **portable records** (the family keeps it, in any app). This feed serves the first and underpins the other two: Mentor Check requests and records name can-dos by the IDs published here. First Rungs holds nothing that identifies a child.

Apps, programs and other adopters can keep their copy of First Rungs ladders in sync automatically. The feed is static JSON, rebuilt every time a change merges, and free to use under the ladders' license (CC BY 4.0: credit First Rungs and link firstrungs.org).

## Conventions

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY in this document are to be interpreted as described in BCP 14 ([RFC 2119](https://www.rfc-editor.org/rfc/rfc2119) and [RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)) when, and only when, they appear in all capitals, as shown here. Lowercase forms carry their ordinary meaning. Terms such as rung, can-do, field ladder and skill ladder are used as defined in the [First Rungs glossary](https://firstrungs.org/glossary/).

## Endpoints

| URL | What it holds |
|---|---|
| `https://firstrungs.org/feed/v1/index.json` | Every published ladder: `id`, `name`, `size`, `kind`, `status`, `version`, `family` (category; skill ladders with no category show "More ladders"), `breadth` (field ladders, 0–100: how broadly the field applies to people; see `catalog/BREADTH.md`), `can_do_count`, `icon_url`, `page_url`, `json_url`, `content_hash` |
| `https://firstrungs.org/feed/v1/ladders/<id>.json` | One whole ladder: `ladder` (the header from `ladder.yaml`), `rungs` (every rung's front matter: can-dos with IDs, facets, text and mentor checks; prerequisites, next, safety (each entry `{ can_do, why, tier }`, where `tier` is `gate` for a Safety Gate or `note` for a parent note; a missing tier means `gate`; see MENTOR-CHECKS.md section 8), credentials, ways to learn; plus `sections`: summary, what it looks like, evidence, not yet), `icon_url`, `page_url`, `rescale_map`, `changelog` |

Responses allow cross-origin requests and MAY be cached for five minutes.

The list of every credential, with permanent IDs, is a separate file with its own guide: [CREDENTIALS.md](CREDENTIALS.md).

## How to sync

1. Fetch `index.json` at least once a day. A reader MAY fetch it more often; it is small.
2. For each ladder, compare `content_hash` with the one stored. Same hash: nothing changed. New ID or a different hash: the reader SHOULD fetch its `json_url`.
3. Compare the new `version` with the one stored and apply the change by its kind (below).
4. Store the new `version` and `content_hash`.

A ladder that disappears from the index has been withdrawn. A reader SHOULD hide it and MUST keep any earned credit on record.

## The version contract

Every ladder follows semantic versioning. Can-do IDs MUST NOT change within a major version.

| Change | Example | What it means for you |
|---|---|---|
| **Patch** (1.0.0 → 1.0.1) | Wording made clearer, with no change in meaning | Update the text. No credit changes. |
| **Minor** (1.0.0 → 1.1.0) | A new can-do or a new rung | Add them. Existing credits stand. Map your own activities to the new can-dos when ready. |
| **Major** (1.x → 2.0.0) | The ladder is re-scaled, or can-do IDs change | Migrate credits with `rescale_map`: each row is `old_id`, `new_id`, `wording`. `wording` is a short note for people, not a code: it usually starts with `unchanged` or `reworded` and may add detail, such as `unchanged (old rung 80 is new 55)`. Move credit from `old_id` to `new_id`. An `old_id` can appear on more than one row when one can-do was split in two; credit every `new_id` it maps to. A `new_id` of `retired` means the can-do is gone; keep the credit on record but stop showing it. |

`status` is `draft`, `under-review` or `expert-reviewed`. A reader that displays a ladder MUST either show its status or link to the ladder's `page_url`, which shows it, from the screen where the ladder appears. A reader MUST NOT say or imply that a ladder has been expert reviewed unless its `status` is `expert-reviewed`. A draft has been checked but not yet reviewed by named experts. `icon_url` gives the ladder's icon; a skill ladder and the field ladder above it may share one. `rescale_map` is `null` for a ladder that has never been re-scaled. Skill ladder rungs are ordered by `order` and keyed by `slug`; field ladder rungs by their `rung` number (0 to 100). `key` holds whichever applies. Reference ladders (`kind: reference`) carry no can-dos: their `can_do_count` is 0, each rung's `can_dos` is an empty list, and `ladder.external_standard` holds the standards they map (a list of `{name, publisher, url, note, level_mapping: [{external_level, rung, url, note}]}`; older files may hold a single object). `sections` keys are the rung page's headings in lower case with underscores (`summary`, `what_it_looks_like`, `evidence`, `not_yet`, and others a ladder adds, such as `safety`).

## Stability

The `v1` path will not change shape in a way that breaks a reader. New fields MAY be added, after notice (see below); a reader SHOULD read the fields it needs and MUST ignore fields it does not recognise. A breaking change would ship as `/feed/v2/` alongside `v1`.

## Changes to the feed format

The feed's format is its endpoints, the fields it carries and what each field means. Ladder content changes (new ladders, new versions, withdrawn ladders) are not format changes; they follow the version contract above.

- **30 days' notice.** First Rungs MUST announce every change to the feed format at least 30 days before it reaches the live feed, whether the change adds a field or ships a new path. The notice is a public issue in this repository whose title starts "Feed format:"; it says what changes and the date it takes effect.
- **Reasons in public.** Until at least two members of the steering group have no tie to any app built on First Rungs, the founder explains every feed-format decision in that issue. This is part of First Rungs' disclosure and adopter rule; see [GOVERNANCE.md](../GOVERNANCE.md).

## Mentor Checks

Apps that want a trusted adult to confirm can-dos can use the open [Mentor Checks protocol](MENTOR-CHECKS.md) (Draft v0.1; core choices decided). The adoption guide with tested code is at <https://firstrungs.org/developers/mentor-checks/>. Requests and records name can-dos by the IDs in this feed and pin the ladder's `version` and `content_hash`; records survive major versions through `rescale_map`.
