# Review: expert-review prompt on Draft ladder pages (site change)

Reviewed by the Independent Review (a separate agent that did not write the change). Pull request #710, branch `site/expert-cta`. Approved by Jordan, 6 Dec 2026.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` and `node site/build.mjs` (526 ladders) pass after merging main; tests left to the green CI `checks` run.
2. **What it shows.** Every Draft ladder page has a bordered card under the expert-reviewer count: "Are you an expert in <field>?", one line on time and no account, and a "Review this ladder" button to `/ladders/<id>/review/` (exists for every ladder). The duplicate inline link beside the count is dropped on Draft pages only. Acronyms stay capitals ("CPR and AED").
3. **Phone (375).** Drafter's screenshot of /ladders/accounting/: card fits the column, button full-size, no sideways scroll.
4. **Accessibility.** The question is a styled paragraph inside `<section aria-label="Expert review">`, so heading order (h1, then h2 "The rungs") is unchanged. Border, background and text use tokens (`--accent`, `--card-bg`, `--text`).
5. **Voice.** Plain and formal; no "kids", no hype. Consistent with the VOICE rule that experts give review time, not mentoring.

## Fix applied
- **Review time as a friendly phrase** (coordinator's decision, easy to undo). The time is still computed from the ladder (4 minutes a rung, at least 10), then rounded: about 10, 15, 20, 30 or 40 minutes; "about an hour" for 45–75 minutes; "about an hour and a half" up to 105; then whole hours. Accounting (14 rungs, 56 minutes) now reads "about an hour"; First Aid and CPR read "about 15 minutes". Applied on the ladder page and the review page.
