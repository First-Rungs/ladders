# Independent review: nightly link check and its issue (`tools/linkcheck.mjs`, `tools/linkcheck-issue.mjs`)

Branch `site/link-report`, PR #979. Reviewed 18 Dec 2026 by a separate review agent that did not write the change.

**Verdict: PASS WITH FIXES**

## What I checked

- **The fault is real.** The 17 Dec run log shows both errors: `could not add label: 'broken-link' not found` and `Body is too long (maximum is 65536 characters)`. The last issue filed is #116, 5 Dec.
- **Sorting.** Ran the new `classify` over the 864 failures in the 17 Dec log: 164 dead, 12 not secure, 688 unsure (164, 8 and 692 after fix 4). Malformed addresses, bad ports, addresses with a password in them, relative links, `mailto:` and an empty string all get a result without a crash. Exit code is 1 only for dead or not secure links.
- **Cut connections.** 300 responses broken off mid-body gave no unhandled errors.
- **The issue filer.** GitHub's REST API does return the workflow's own issues for `creator=github-actions[bot]` (read-only call: #116 and #88). The tool filters again on author and exact title, so it cannot edit or close a person's issue. A GitHub refusal or a missing report fails the run.
- **Size.** 18,000 dead and insecure links plus 9,000 unsure ones on very long host names gave 59,647 characters. A single 70,000-character address is left out and counted.
- **Untrusted text.** The filer uses no shell. Links and paths are shown as code, and backticks in links are escaped. A line break in a link would escape the code marks, but `npm run check` refuses line breaks, spaces and backticks in `url` fields, and the Markdown link pattern excludes white space. The token is passed only to the issue step. Workflow permissions are unchanged (read contents, write issues), and the workflow runs only on a schedule or by hand.
- **Website suggestion #977.** The queue item and draft reply match the issue and the current First Sprites rung. The reply promises only what is queued, plus the credit the contributor agreed to. Nothing private is included.
- **Tests.** The new tests and `npm run check` pass locally. The `checks` run on the PR passed.
- **Site output.** The diff touches nothing under `site/`, `ladders/` or `api/`, so no page changes.

## Fixed on the branch (by the author, after this review)

1. The issue showed at most 5 files per link while the queue item said it showed all of them. On the 17 Dec data that hid 147 of 617 file references. The limit is now 50 files, and the text still fits (about 45,700 characters on that data).
2. A check that found no links at all closed the issue and passed. It now fails the run.
3. Queue item 71 left out three of the most-used failing links (noisyplanet.nidcd.nih.gov, childwelfare.gov, americanwhitewater.org). They are listed as "confirm in a browser first".
4. A server that does not send its intermediate certificate is now unsure, not "not secure", since many browsers open such pages (from general knowledge, not tested in a browser).
5. Wording: no assumed pronouns in queue item 70, and the log says its counts come before the second look and the home-page rule.

## Known limits (left as is)

- A site that is really gone but answers 404 on its home page counts as unsure. The issue names only the 40 sites with the most unsure links; the run log has every link.
- If the list outgrows the limit, dead links fill the space first and "Not secure" links may be only counted.
- The count of 125 links confirmed from a second network was not repeated in this review.
- The workflow cannot be tried before merging. After the next nightly run, confirm that #116 was rewritten and #88 closed.
