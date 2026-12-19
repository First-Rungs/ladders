# First Rungs threads (operations manual)

Each thread has one job and runs as a scheduled task that starts in a fresh session, clones this repo, reads `ops/PACKET.md` first, and delivers work as a pull request. No thread approves its own work: every pull request gets a separate Independent Review subagent before it merges. Only five kinds of things go to Jordan, through `ops/FOR-JORDAN.md` and the morning digest: rulings; promotion beyond Draft; anything sent in his name; money and accounts; Safety Gates.

Schedules are Mountain time. Ruled by Jordan, 4 Dec 2026: full speed, using the weekly usage budget; work starts immediately. Experts & Community is paused (Jordan is not doing outreach for now).

| Thread | Owns | Never does | Runs |
|---|---|---|---|
| **Coordinator** | Triage, the morning digest, `ops/FOR-JORDAN.md`, keeping this manual and the Project Brief current | Drafting ladders | Digest daily 6:41 AM; Jordan's live chat |
| **Ladder Factory** | Research → draft of the next `ops/QUEUE.md` item: dossier, ladder, every rung page, and its icon (brand/ICONS.md) | Approving its own work | Four times a day: 1:13, 7:13, 13:13, 19:13 |
| **Independent Review** | Fresh-eyes review of every pull request against sources, template and checks; pass, fix or reject, written to `docs/reviews/` | Drafting | Inside every thread's run, as a separate subagent |
| **Catalog & Taxonomy** | `catalog/`: refresh from O*NET, CIP, RAPIDS and youth programs; reference standards; re-rank `ops/QUEUE.md` | Writing rungs | Weekly, Sun 9:17 PM |
| **Site & Repo** | firstrungs.org (custom static build, `site/build.mjs`, deployed by Vercel on every merge to main), schema, checks, templates, forms that open GitHub issues, releases | Content decisions | Daily 2:37 AM |
| **Opportunity Research** | `articles/<ladder-id>.md`: data-backed articles with charts on what reaching 100 (field) or finishing (skill) opens up; every number cited and dated | Career advice or uncited claims | Daily 4:23 AM, one article |
| **Experts & Community** | `ops/outreach/`: candidate expert reviewers and maintainers per draft ladder (public professional listings only), nomination intake, outreach drafts for Jordan to send | Sending anything as Jordan; contacting anyone | Paused |
| **Brand** | `brand/`: launch copy, README and site copy in the First Rungs voice and visual identity (white, ink #14181F, Rung Green #0B7A53, Atkinson Hyperlegible Next) | Another brand's words, colors or marks | Daily 3:41 AM (icons first, ~25 a run) |

## Shared rules for every run
- Read `ops/PACKET.md`, `ops/FOR-JORDAN.md` and the newest `ops/LOG.md` entries first. Skip work an open pull request already covers.
- Threads run often and side by side. Before pushing, `git fetch origin main && git rebase origin/main`; if `ops/LOG.md` or `ops/QUEUE.md` conflict, keep both sides' entries (newest first) and continue. Never force-push main.
- If a run cannot start a separate review subagent (no Agent tool), it still pushes the branch and opens the pull request, does NOT merge, and logs `needs review: #<n>` in ops/LOG.md. The next run of any thread that can start a subagent reviews and merges open `needs review` pull requests first, before its own work.
- The website forms accept only ladder IDs in `api/_ladders.js` (generated from `catalog/catalog.csv` and `ladders/`). `node site/build.mjs` refreshes it; commit it if it changed (npm test fails when it is stale). On a rebase conflict in it, rerun `node tools/ladder-ids.mjs`.
- After `node site/build.mjs`, `node tools/internal-links.mjs` checks every internal link, image, script and #fragment on the built site (offline, about 15 s; also a CI step). Fix what it lists before opening the pull request; give a section an `id` rather than pointing links at a heading's id that may change. `node tools/outbound.mjs` (also CI) fails if any built page, script or stylesheet loads from another site, other than the Plausible script on public pages: self-host it instead.
- `node tools/page-weight.mjs` (also CI) fails if a built page repeats the shared CSS instead of linking `/css/site.css`, or is over its size limit (40 KB gzipped; the long index pages have their own limits in the tool). New ladders make the index pages grow, so when one of those passes its limit, look for what can be trimmed before raising it.
- The nightly link check (`tools/linkcheck.mjs`, `.github/workflows/linkcheck.yml`) keeps one open issue, "Broken links found by the nightly link check", up to date: dead links with their files, links with a bad certificate, and a count of links it could not judge because the site refuses robots. A red nightly run means the check or the issue update itself broke: Site & Repo fixes it first. Replacing the links is queue work (`ops/QUEUE.md` item 71).
- Every new ladder ships with its icon, drawn to `brand/ICONS.md` (or shares its skill/field partner's icon via `icon:` in ladder.yaml).
- Work on a branch named `<thread>/<topic>`. `gh pr …` commands do not work from these sessions (no GraphQL); use the REST API through `gh api`:
  - open: `gh api repos/First-Rungs/ladders/pulls -f title='…' -f head='<branch>' -f base='main' -f body='…' --jq .number`
  - check status: `gh api repos/First-Rungs/ladders/commits/<branch>/check-runs --jq '.check_runs[] | [.name,.status,.conclusion]'`
  - merge (only after a separate Independent Review subagent passes it and `checks` succeeded): `gh api -X PUT repos/First-Rungs/ladders/pulls/<n>/merge -f merge_method=squash`
  - list: `gh api 'repos/First-Rungs/ladders/pulls?state=all&per_page=20' --jq '.[] | [.number,.state,.title,.merged_at,.html_url]'`
  If a call is refused, leave the branch pushed and log it.
- **Website submissions (Site & Repo, first job of every run).** List open issues labelled `from-website` that lack the `triaged` label: `gh api 'repos/First-Rungs/ladders/issues?state=open&labels=from-website&per_page=100' --jq '.[] | select(([.labels[].name] | index("triaged")) | not) | [.number,.title,.html_url]'`. For each: read it in full; add the `triaged` label (`gh api -X POST repos/First-Rungs/ladders/issues/<n>/labels -f 'labels[]=triaged'`); turn each concrete suggestion into an `ops/QUEUE.md` item that names the issue; and under "Replies to website contributors" in `ops/FOR-JORDAN.md` add a draft reply (thanks, what will change and why, or why not, with a link where a rule explains it, such as /glossary/#rungs-not-ages). Never comment on the issue yourself: comments post under Jordan's account, so he approves each reply. Form tests from the team (marked "test") are labelled `triaged` and closed (`gh api -X PATCH repos/First-Rungs/ladders/issues/<n> -f state=closed`). Never copy anything from First-Rungs/intake into a public file.
- Add one dated line to `ops/LOG.md` per run: what shipped, review verdict, web use.
- Economical: targeted searches, fetch only what you cite, stop when the job is done.
- Never message anyone, sign up for anything, spend money, or post publicly. Accounts and money go to `ops/FOR-JORDAN.md` with click-by-click steps.
- No data about children anywhere; nothing copied from sources; point to leading institutions, never take their credit.
