# First Rungs threads (operations manual)

Each thread has one job and runs as a scheduled task that starts in a fresh session, clones this repo, reads `ops/PACKET.md` first, and delivers work as a pull request. No thread approves its own work: every pull request gets a separate Independent Review subagent before it merges. Only five kinds of things go to Jordan, through `ops/FOR-JORDAN.md` and the morning digest: rulings; promotion beyond Draft; anything sent in his name; money and accounts; Safety Gates.

Schedules are Mountain time. Real work starts Mon 7 Dec 2026, after the weekly usage reset; batch sizes stay small until a week of runs shows the room.

| Thread | Owns | Never does | Runs |
|---|---|---|---|
| **Coordinator** | Triage, the morning digest, `ops/FOR-JORDAN.md`, keeping this manual and the Project Brief current | Drafting ladders | Digest daily 6:41 AM; Jordan's live chat |
| **Ladder Factory** | Research → draft of the next `ops/QUEUE.md` item: dossier, ladder, every rung page | Approving its own work | Nightly 1:13 AM (inside the nightly batch) |
| **Independent Review** | Fresh-eyes review of every pull request against sources, template and checks; pass, fix or reject, written to `docs/reviews/` | Drafting | Inside every thread's run, as a separate subagent |
| **Catalog & Taxonomy** | `catalog/`: refresh from O*NET, CIP, RAPIDS and youth programs; reference standards; re-rank `ops/QUEUE.md` | Writing rungs | Weekly, Sun 9:17 PM |
| **Site & Repo** | firstrungs.org (custom static build, `site/build.mjs`, deployed by Vercel on every merge to main), schema, checks, templates, forms that open GitHub issues, releases | Content decisions | Tue, Thu, Sat 2:37 AM |
| **Opportunity Research** | `articles/<ladder-id>.md`: data-backed articles with charts on what reaching 100 (field) or finishing (skill) opens up; every number cited and dated | Career advice or uncited claims | Weekly, Wed 2:23 AM, one article |
| **Experts & Community** | `ops/outreach/`: candidate expert reviewers and maintainers per draft ladder (public professional listings only), nomination intake, outreach drafts for Jordan to send | Sending anything as Jordan; contacting anyone | Weekly, Mon 3:11 AM |
| **Brand** | `brand/`: launch copy, README and site copy in the First Rungs voice and visual identity (white, ink #14181F, Rung Green #0B7A53, Atkinson Hyperlegible Next) | Patrol Family words, colors or marks | Weekly, Fri 2:41 AM |

## Shared rules for every run
- Read `ops/PACKET.md`, `ops/FOR-JORDAN.md` and the newest `ops/LOG.md` entries first. Skip work an open pull request already covers.
- Work on a branch named `<thread>/<topic>`. `gh pr …` commands do not work from these sessions (no GraphQL); use the REST API through `gh api`:
  - open: `gh api repos/First-Rungs/ladders/pulls -f title='…' -f head='<branch>' -f base='main' -f body='…' --jq .number`
  - check status: `gh api repos/First-Rungs/ladders/commits/<branch>/check-runs --jq '.check_runs[] | [.name,.status,.conclusion]'`
  - merge (only after a separate Independent Review subagent passes it and `checks` succeeded): `gh api -X PUT repos/First-Rungs/ladders/pulls/<n>/merge -f merge_method=squash`
  - list: `gh api 'repos/First-Rungs/ladders/pulls?state=all&per_page=20' --jq '.[] | [.number,.state,.title,.merged_at,.html_url]'`
  If a call is refused, leave the branch pushed and log it.
- Add one dated line to `ops/LOG.md` per run: what shipped, review verdict, web use.
- Economical: targeted searches, fetch only what you cite, stop when the job is done.
- Never message anyone, sign up for anything, spend money, or post publicly. Accounts and money go to `ops/FOR-JORDAN.md` with click-by-click steps.
- No kid data anywhere; nothing copied from sources; point to leading institutions, never take their credit.
