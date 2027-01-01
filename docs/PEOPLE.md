# Reviewers: credit tied to a verified email

Status: **Draft, built and switched off.** The code is in the repository and does nothing until `PEOPLE_ENABLED=1` is set (see "Switching it on").

## The rulings

- Credit goes to the people who send the forms (reviews, suggested changes, nominations, new ladders, credential mappings), not the GitHub account that files or merges them.
- Contributions are tied to the sender's email address, confirmed by a link. There are no accounts and no passwords.
- The records are kept in the private intake repository, not a hosted database.

> **Ruled on 28 Dec 2026, replacing the second ruling in part:** contributors, mentors, Ladder Maintainers and the Lead Maintainer have accounts. Sign-in stays what this page describes, a link sent by email, with no password. Sending a form still needs no account. Mentors need one to sign a check ([MENTOR-CHECKS.md section 19](MENTOR-CHECKS.md#19-draft-v02-mentor-accounts-and-receipts)). The records move to a small private database (see [Where the data lives](#where-the-data-lives)).

## Why email, not accounts

Full accounts (sign-up, sign-in with email, GitHub or Google) were weighed against an email confirm link.

| | Email confirm link (chosen) | Full accounts |
|---|---|---|
| Effort for a reviewer | Click one link after sending a form | Create an account before or after contributing |
| What is held | Email, chosen name, credit choice, list of contributions | The same, plus sessions, sign-in providers, password resets |
| New services | None (Resend is already planned for the thank-you email) | An auth provider and a database |
| Cost | $0 | $0 to start, then per active user |
| Upkeep for the founder | None | Account recovery, provider keys, support |

An account adds nothing a reviewer needs. The confirm link proves the same thing an account would (this person controls this address), at the moment it matters. Ladder Maintainers already need GitHub to review and merge, so they need no separate sign-in either.

## How it works

1. **Someone sends a form** with their email. The site files the public GitHub issue as today, then records a *pending* contribution: the email, the name they gave, whether they agreed to be credited, the kind, the ladder, the issue number and the units (for a review, the can-dos it covers; otherwise 1).
2. **The thank-you email** carries a "Count it toward your name" link, signed by the site and valid for 30 days.
3. **The confirm page** (`/api/confirm/`) shows one button: "I sent this contribution, and I am 18 or older." Opening the link confirms nothing, so email scanners that open links cannot confirm by accident. Pressing the button ties the contribution to the person with that email, creating the person the first time. One verified email is one person.
4. **A Ladder Maintainer accepts** the contribution on GitHub: the label `accepted`, or closing the issue as completed. Only accepted contributions count.
5. **The public file** `community/form-contributions.json` is refreshed by `node tools/people.mjs export`. It lists each verified, credited person (a random public id, their name, and their accepted contributions) and totals for people who chose not to be named. It never holds an email address. The site's counts and rankings will read it once the switch is on and the ranking work lands.
6. **The manage link** (`/api/manage/`): a reviewer enters their email and gets a one-hour link to change their name, stop being named, or delete everything held about them.

## Counting and ranking

- A contribution counts when it is confirmed by email **and** accepted by a Ladder Maintainer.
- At most 10 contributions count per person per week.
- Once switched on, ladder pages will rank people by accepted contributions to that ladder, and the homepage and `/reviewers/` across the site. Ties go to more units (can-dos reviewed), then name. `rank()` in `api/_people.js` implements this.
- Lines changed in git by a merge account, and text drafted with AI tools, are credited to no person. (The ranking code itself belongs to the work on showing Ladder Maintainers and expert reviewers; it reads `community/form-contributions.json` once the switch is on, and ladder.yaml credits until then.)

## Ladder Maintainers

Ladder Maintainers stay named in each ladder's `maintainers` field, as `GOVERNANCE.md` describes. They confirm their own email like anyone else. A Ladder Maintainer marks a verified person as maintaining a ladder with `node tools/people.mjs set-maintainer <person id> <ladder id>`, matching ladder.yaml; the export then shows `maintainer_of`. It is never taken from a name someone typed, which anyone could copy. Ladder Maintainers work on GitHub; accepting an issue is how they give credit, and merging a change does not credit the person who merged it. Ladder Maintainers of a field ladder also look after its career page, *What reaching 100 opens up* (`articles/<ladder-id>.md`), and ask professionals in their field to review it and suggest fixes, so it stays accurate.

## Guarding against farmed credit

Sending forms earns nothing by itself; a Ladder Maintainer has to accept each contribution. On top of that:

- **Bots:** the existing hidden field, minimum time on page, per-visitor rate limit and site-wide cap (`api/_guard.js`) still apply.
- **Per address:** at most 5 confirm links per address per day.
- **Throwaway addresses:** addresses at known disposable-mail services can still send forms but get no confirm link.
- **Copied text:** each contribution keeps a fingerprint (a MinHash of word triples, which cannot be turned back into words). A form whose words closely match one sent from a different address gets the label `check-originality` for maintainers.
- **Weekly cap:** 10 counted contributions per person per week.
- **Taking credit back:** `node tools/people.mjs revoke <issue>` (label `credit-revoked`) or `revoke-person <id>`. A revoked address is kept as a keyed hash, so deleting and starting over does not restore credit.
- **Manage links:** at most 3 a day per address, and every answer takes the same time, so the form does not reveal who is a reviewer.

Planned next: a bot check on the form pages (Vercel BotID, included with the Vercel plan). It needs a small client script bundled into the static site, which the site build does not do yet, so it is a separate change.

## Privacy and age

- Forms are for adults, 18 or older; the confirm button requires the person to say so. First Rungs never collects reviewer data from children, which keeps it outside COPPA's rules for children under 13 (16 CFR Part 312). Legal review should confirm the wording.
- The email address is seen only by Ladder Maintainers, in the private intake repository, and never published.
- A contribution not confirmed within 60 days is removed from the records.
- If the store is slow (over 4 seconds), the form still succeeds; that contribution simply gets no confirm link.
- Deleting removes the person and all their contribution records. Public issues stay as published.
- The confirm and manage pages are not indexed, cannot be framed, send no referrer, and load no analytics or third-party scripts.
- The `/privacy/` page describes this once it is switched on.

## Where the data lives

**Ruled on 28 Dec 2026: a small private database**, which replaces the 6 Dec ruling for the private intake repository. A repository keeps every old version of a file, so a person who closed their account would not really be deleted, and it takes one write at a time.

- The tables are drafted in [`db/accounts.sql`](../db/accounts.sql), for Postgres, as Supabase runs it. Nothing has been created.
- Only First Rungs' own server reads or writes it. Every table has row security on and no policy, so a public key opens nothing. The server's key is a setting on the host and is never in this repository.
- It is kept in First Rungs' own project, apart from the data of any other app.
- Closing an account deletes the person, their keys and their verifications. Receipts and suggestions stay without a name. Backups hold the old copy until they expire.
- `tests/accounts-db.test.mjs` fails if the receipts table gains a column.

**Until it exists**, the switched-off code still reads and writes one JSON file, `people/store.json`, in the private repository `First-Rungs/intake` (`api/_people-store.js`). No real person's record should be put there now. The mentor app's accounts and receipts no longer use that file: they are written for the database (`db/accounts-functions.sql`, `api/_accounts.js`) and stay off without it. The review form and `set-maintainer` still use it and must move before either is switched on, so that nobody has two records.

## Cost

**The database** costs from $25 a month on Supabase's Pro plan (checked 28 Dec 2026). The free plan pauses after a week without use and has no backups, so it suits only a trial. Everything else is $0: GitHub private repositories, Vercel functions on the existing plan, and Resend's free plan (3,000 emails a month, 100 a day) cover it. Past 100 emails a day, Resend Pro is $20 a month.

## Moving over what exists

- `community/contributors.yaml` stays the place for public profiles (headline, summary, photo, LinkedIn), each added only with consent.
- `node tools/people.mjs migrate` reads the "Contact:" issues in the intake repository (each past form that left an email) and prints how many contributions and addresses there are. `--write` saves them as pending, with their original dates. `--send` also emails each address its confirm link, at most 90 a run (under Resend's free 100 a day). Sending emails people, so it runs only with the founder's go-ahead.
- Past contributions credited by hand in ladder.yaml (such as the Hiking review in issue 418) keep their credit.

## Switching it on

1. Resend set up for the thank-you email (`RESEND_API_KEY`, `THANKS_FROM`), as already planned.
2. The `GITHUB_TOKEN` used by the forms also gets **Contents: Read and write** on `First-Rungs/intake`.
3. In Vercel, add `PEOPLE_SECRET` (a random string of at least 32 characters) and `PEOPLE_ENABLED` = `1`, both for builds and functions, then redeploy. The site describes the confirm step only when both are set.
4. Labels `accepted`, `credit-revoked` and `check-originality` exist on `First-Rungs/ladders`.
