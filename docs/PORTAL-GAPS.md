# The mentor app: what exists and what is missing (Draft v0.2)

One row for each part of [PORTAL.md](PORTAL.md). **Yes** means built, tested and switched off in production. **Preview only** means shown with made-up people. **Part** and **No** say what is missing.

| # | Part | Built? | Where | What is missing |
|---|---|---|---|---|
| A | Home screen with two jobs | **Yes** | `site/portal/portal.js` | Not opened on a real phone |
| B | Check | **Yes** | `site/portal/check.js`, protocol in `site/app/protocol.js` | Real checks wait for a separate decision. The Sample Family App in the preview stands in for an app that has built in First Rungs, `site/portal/family.js` |
| C | Accounts and receipts | **Preview only** | `site/portal/account.js`, rules `site/app/receipts.js` | A private store on a server, the question a family's app asks, and sign-in by email from the signing step. Live mode keeps no receipt yet |
| 1 | Who | **Yes** | Rules `site/portal/rules.js`, levels `api/_portal.js` | Nobody is verified yet |
| 2 | Getting in | **Part** | `api/_portal-people.js` | No email has been sent. A signed-in person cannot change their profile yet |
| 3 | The four cards | **Yes** for can-dos, credentials and ways to climb. **Preview only** for routines | `site/portal/core.js`, the public drafts in `ways-to-climb/`, 8 marked sample routines in `site/portal/samples.json` | A hazard level and safety lines in the public files, without which no way to climb can be signed off. First Rungs has no routines yet |
| 4 | Needs a change, and something is missing | **Part** | `site/portal/improve.js`, `api/_portal.js` | AI wording is tested with a stand-in; no real model call has been made. A missing item is kept only in the preview |
| 5 | The queue | **Yes** | `site/portal/rules.js` | Progress stays on one phone |
| 6 | Sign-off records | **Part** | `site/portal/rules.js` | Live records are lines in issues, not yet read back |
| 7 | Where it goes | **Part** | `api/_portal.js` | Reviews of credentials and ways to climb go to the private intake. The public review form now takes ways to climb, but the app does not send them there yet, and it has no place for credentials |
| 8 | Ladder Maintainer's view | **Preview only** | `site/portal/decide.js`, pull request text `api/_portal-change.js` | A shared store for suggestions and decisions, and opening the pull request on GitHub |
| 9 | Lead Maintainer's view | **Part** | Screens `site/portal/decide.js`, preview only. Verifying `api/_portal-people.js` and the tool `tools/people.mjs`, live and switched off | The live screen for verifying |
| 10 | Invitations to Improve | **No** | | A link per field that credits the inviter |
| 11 | Credit and thanks | **Part** | Same path as the review form | The badge |
| 12 | Safety and privacy | **Part** | `api/_guard.js`, `api/_portal.js` | A name typed into a sentence about a public can-do cannot be detected by code; the three rules ask people not to |
| 13 | Form | **Yes** | `site/portal/portal.css`, `tools/portal-walk.mjs` | |

## What is left, in build order

1. **One private store for accounts, receipts, suggestions and decisions** (C, 4, 8): today they live in one browser. Ruled on 28 Dec 2026: a small private database, with its tables drafted in `db/accounts.sql`. Until it exists, no receipt is real and a maintainer cannot see what another person suggested.
2. **Open the pull request** (8): the text and files are ready; a person presses the button that opens it, and a person merges it.
3. **A hazard level and safety lines for the public ways to climb** (3), so that a verified Reviewer can sign them off and rungs with a safety line can have some.
4. **The live screen for verifying** (9). The server side and the tool exist.
5. **Invitations** (10), then **the badge** (11).

## Known limits

- Signing needs a browser from about 2025 or later (Ed25519). An older phone is told to update.
- The mentor's key lives in one browser. A mentor who changes phones signs with a new key, and the family's app asks the parent to accept them again.
- A mentor who opens the email link in another browser does not find their answers there. A short code typed into the first screen would avoid that.
- A mentor's name on a check is what they typed. The parent knows who they asked; the app does not prove it.
- "The rungs learners climb most" has no data behind it; the lowest rungs come first instead.
- In live mode the page shows a verified Reviewer the Contributor's wording until the server answers. The server's answer is the one kept.
- The review form accepts five sends in ten minutes from one visitor and forty an hour site-wide. A live app needs its own allowance, or answers will wait on the phone.
- A suggested way to climb gets its ID from its name. If one with the same name was removed before, a person has to choose another name, because an ID is never reused and the app cannot see removed ones.
- A change too long for the public review form (2,000 characters) goes whole to the private intake, for a person to file.
- The demo store is the function's memory and empties when the deployment restarts. The phone keeps its own copy.
