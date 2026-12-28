# The mentor app: what exists and what is missing (Draft v0.2)

One row for each part of [PORTAL.md](PORTAL.md). **Yes** means built, tested and switched off in production. **Preview only** means shown with made-up people. **Part** and **No** say what is missing.

| # | Part | Built? | Where | What is missing |
|---|---|---|---|---|
| A | Home screen with two jobs | **Yes** | `site/portal/portal.js` | Not opened on a real phone |
| B | Check | **Yes** | `site/portal/check.js`, protocol in `site/app/protocol.js` | Real checks wait for a separate decision. The Sample Family App in the preview stands in for an app that has built in First Rungs, `site/portal/family.js` |
| C | Accounts and receipts | **Part** | `site/portal/account.js`, rules `site/app/receipts.js`, server `api/_accounts.js`, the question a family's app asks `api/receipt.js`, database `db/` | The database itself: nothing has been created. The server code is tested against a throwaway one |
| 1 | Who | **Yes** | Rules `site/portal/rules.js`, levels `api/_portal.js` | Nobody is verified yet |
| 2 | Getting in | **Part** | `api/_accounts.js` | No email has been sent |
| 3 | The four cards | **Yes** for can-dos, credentials and ways to climb. **Preview only** for routines | `site/portal/core.js`, the public drafts in `ways-to-climb/`, 8 marked sample routines in `site/portal/samples.json` | A hazard level and safety lines in the public files, without which no way to climb can be signed off. First Rungs has no routines yet |
| 4 | Needs a change, and something is missing | **Part** | `site/portal/improve.js`, `api/_portal.js` | AI wording is tested with a stand-in; no real model call has been made. A missing item is kept only in the preview |
| 5 | The queue | **Yes** | `site/portal/rules.js` | Progress stays on one phone |
| 6 | Sign-off records | **Part** | `site/portal/rules.js` | Live records are lines in issues, not yet read back |
| 7 | Where it goes | **Part** | `api/_portal.js` | Reviews of credentials and ways to climb go to the private intake. The public review form now takes ways to climb, but the app does not send them there yet, and it has no place for credentials |
| 8 | Ladder Maintainer's view | **Preview only** | `site/portal/decide.js`, pull request text `api/_portal-change.js` | A shared store for suggestions and decisions, and opening the pull request on GitHub |
| 9 | Lead Maintainer's view | **Part** | Screens `site/portal/decide.js`, preview only. Verifying `api/_accounts.js` and the tool `tools/people.mjs`, live and switched off | The live screen for verifying |
| 10 | Invitations to Improve | **No** | | A link per field that credits the inviter |
| 11 | Credit and thanks | **Part** | Same path as the review form | The badge |
| 12 | Safety and privacy | **Part** | `api/_guard.js`, `api/_portal.js` | A name typed into a sentence about a public can-do cannot be detected by code; the three rules ask people not to |
| 13 | Form | **Yes** | `site/portal/portal.css`, `tools/portal-walk.mjs` | |

## What is left, in build order

1. **Create the private database** (C). Ruled on 28 Dec 2026: a small private database. Its tables and functions are in `db/`, and the server code for accounts and receipts is written and switched off. Until the database exists, no receipt is real.
2. **Suggestions and decisions on the server** (4, 8): the tables are drafted, but today both live in one browser, so a maintainer cannot see what another person suggested.
3. **One record for each person.** The public review form and naming a Ladder Maintainer (`tools/people.mjs`) still use the older JSON file (`api/_people-store.js`). They must move to the database before either is switched on, so that nobody has two records.
4. **Open the pull request** (8): the text and files are ready; a person presses the button that opens it, and a person merges it.
5. **A hazard level and safety lines for the public ways to climb** (3), so that a verified Reviewer can sign them off and rungs with a safety line can have some.
6. **The live screen for verifying** (9). The server side and the tool exist.
7. **Invitations** (10), then **the badge** (11).

## Known limits

- Signing needs a browser from about 2025 or later (Ed25519). An older phone is told to update.
- The mentor's key lives in one browser. A mentor who changes phones signs with a new key. It joins the same account at the next receipt, and the family's app asks the parent to accept it.
- A mentor who opens the email link in another browser does not find their answers there. The code in the same email avoids that.
- A receipt that could not be sent waits on the phone until the page is next opened online.
- A mentor's name on a check is what they typed. The parent knows who they asked; the app does not prove it.
- "The rungs learners climb most" has no data behind it; the lowest rungs come first instead.
- In live mode the page shows a verified Reviewer the Contributor's wording until the server answers. The server's answer is the one kept.
- The review form accepts five sends in ten minutes from one visitor and forty an hour site-wide. A live app needs its own allowance, or answers will wait on the phone.
- A suggested way to climb gets its ID from its name. If one with the same name was removed before, a person has to choose another name, because an ID is never reused and the app cannot see removed ones.
- A change too long for the public review form (2,000 characters) goes whole to the private intake, for a person to file.
- The demo store is the function's memory and empties when the deployment restarts. The phone keeps its own copy.
