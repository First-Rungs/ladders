# The review portal: what exists and what is missing (Draft v0.1)

One row for each item of the scope in [PORTAL.md](PORTAL.md). "Before" is what the repository already had. "Closed" says what the first build, `portal/v0`, does about it: **yes** (built and tested, switched off in production), **preview only** (shown with made-up data), **part**, or **no**.

| # | Scope item | Before (file:line) | Missing | Smallest change that closes it | Closed by v0? |
|---|---|---|---|---|---|
| 1 | Who | Roles `docs/MAINTAINERS.md:17`, criteria `docs/MAINTAINERS.md:30`, vote `GOVERNANCE.md:16`, Lead Maintainer `GOVERNANCE.md:9` | Levels in code; a safety rule tied to them; a way to set a person as verified | Levels read from the person's record, one rule for who signs off, and a tool that sets `verified_fields` | **Part.** Rule `site/portal/rules.js:85`, levels `api/_portal.js:63`. No tool sets a person as verified yet |
| 2 | Getting in | Email links `api/_people.js:93`, confirm page `api/confirm.js:14`, 18 or older `api/_people.js:173`, private store `api/_people-store.js:25`; all off `api/_people.js:26` | A sign-in, a first-visit form | Reuse the signed links for a session; hold the profile until the link is used | **Part.** `api/_portal-people.js:29`; demo sign-in on previews. No email has been sent, and a signed-in person cannot change their profile yet |
| 3 | The card | Review form's answers `api/review.js:19` and pitch `api/review.js:20`; can-dos in the public feed `docs/FEED.md` | One-card screen; ways to climb as cards | One page over the public feed | **Yes** for can-dos. Ways to climb: 20 marked samples `site/portal/samples.json`, no private drafts |
| 4 | Needs a change | A note per can-do `api/review.js:19` | Speech, AI wording, before and after | One model call that returns one part's new wording; checked against the card | **Part.** `api/_portal.js:110`. Tested with a stand-in; no real model call has been made. Speech is the phone keyboard's microphone |
| 5 | The queue | None | Order, memory, progress | One pure function; progress kept on the phone | **Yes.** `site/portal/rules.js:111`. Progress stays on one phone; a second phone starts again |
| 6 | Sign-off records | None. Review issues hold no version | Version, level and time on each answer; a store to read them back from | Hash what the reviewer judges; write the record with the answer; later, one records file | **Part.** Hash `site/portal/rules.js:55`, status `site/portal/rules.js:97`. Live records are lines in issues, not yet read back |
| 7 | Where it goes | Public issue `api/review.js:119`, private contact note `api/review.js:126` | Routing for ways to climb; reading private drafts in live mode | Run the review form's own code for can-dos; send the rest to the intake | **Part.** Routing `api/_portal.js:186`, built and switched off. Live mode cannot read private drafts yet |
| 8 | Ladder Maintainer's view | Suggestions arrive as issues; pull requests by hand `CONTRIBUTING.md` | The whole view; a pull request from accepted edits | List open portal issues for a field, with accept and decline; open the pull request from the accepted ones | **No** |
| 9 | Lead Maintainer's view | None | Verify list, counts, unreviewed safety items, ratification queue | A page over the people store and the records file, with two buttons | **Preview only.** Read-only, three made-up people, counts from the phone's own answers |
| 10 | Invitations | "Who referred you?" `api/review.js:124`, Connectors `docs/MAINTAINERS.md:23` | Links per field that remember who invited | `/portal/?field=…&by=…` with a signed inviter; stored as `referred_by` | **No** |
| 11 | Credit and thanks | Thanks email `api/_thanks.js:111`, contributors `tools/contributors.mjs:51`, badge planned `docs/GROWTH.md:42` | The badge | Portal answers use the same credit path; build the badge image | **Part.** Same path. No badge |
| 12 | Safety and privacy | Limits `api/_guard.js:14`, site-wide limit `api/_guard.js:63`, adults only `docs/PEOPLE.md:59` | Interests beside sign-offs; no private text in public issues | Add interests to the record; route by card, not by wording | **Part.** `api/_portal.js:138`. Interests are lines in the issue, not yet shown on a page. A name typed into a sentence about a public can-do cannot be detected by code; the three rules ask people not to |
| 13 | Form | Home-screen icons and manifest of the family app `site/build.mjs:2234`, accessibility check `tools/a11y.mjs` | The portal's own page | Share the icon code; walk every screen in the check | **Yes.** `site/portal/`, `tools/portal-walk.mjs`. Not opened on a real phone |

## What is left, in build order

1. **Verify people** (1, 9): a reviewed tool that sets `verified_fields`, then the Lead Maintainer's approve and decline.
2. **Read private drafts in live mode** (3, 7): the function reads them from the private intake after sign-in, so they never enter this repository or a public page. Every answer about them already goes to the intake only.
3. **A records file** (6): sign-offs in one private place, so that status, progress on a second phone and the Lead Maintainer's counts all read from it.
4. **The Ladder Maintainer's view** (8): accept, decline, and a pull request for people to merge.
5. **Invitations** (10): a link per field that credits the inviter.
6. **The badge** (11).

## Known limits of v0

- "The rungs learners climb most" has no data behind it; the lowest rungs come first instead.
- In live mode the page shows a verified Reviewer the Contributor's wording until the server answers. The server's answer is the one kept.
- The review form accepts five sends in ten minutes from one visitor and forty an hour site-wide. A live portal needs its own allowance, or answers will wait on the phone.
- A change too long for the public review form (2,000 characters) goes whole to the private intake, for a person to file.
- The demo store is the function's memory and empties when the deployment restarts. The phone keeps its own copy.
