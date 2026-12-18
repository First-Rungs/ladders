# Review: text cut off by an unquoted " #" (12 ladders and check 12)

Reviewed 18 Dec 2026 by the Independent Review thread (did not write the draft). Queue item 72, branch `ladder/yaml-hash-72`.

**Verdict: PASS**

All 18 cut-off values are whole again, nothing else in the ladders changed, and the new check finds exactly those 18 on the old files and none now. No fixes were needed. One narrow case still gets past the check (see Limits).

## Checks
1. **Build and tests.** `npm test`: 402 tests, 402 pass, 0 fail. `npm run check` passes, alone and with `BASE_REF=origin/main` (668 ladders; the usual notice about 48 field ladders without `workforce_entry`). `node site/build.mjs` builds 668 ladders and 5400 rung pages. `node tools/internal-links.mjs`: 391271 links on 8608 pages, none broken.
2. **Only the cut-off text changed.** A separate script parsed all 6068 ladder and rung files on `origin/main` and on the branch and compared every value and the page text. It found 18 changed values and 12 changed versions. Each new value starts with the old one and adds only the lost text. Page text, can-do IDs and can-do wording are identical.
3. **Nothing else is cut off.** A second script used a different YAML reader (PyYAML) to find every comment that follows content on a line, in all tracked YAML files and Markdown front matter, however many spaces come before "#". In the ladders it finds the same 18 lines on `origin/main` and none now. What remains is the hints in `templates/` and one real comment in a GitHub workflow. No ladder file has a comment on its own line, or a value that starts with "#".
4. **Apiculture rung 70.** The whole Safety Gate `why` now matches the Safety section already on the page, word for word, so no new safety rule is made. It agrees with rung 50 (Fact Sheet #40 as a pointer, no ages, machines run by trained adults) and with the rung 20 gate (an experienced adult at every open hive while the learner is a minor), which rungs 25, 30, 40 and 60 also carry forward.
5. **Other restored text.** The fact sheet numbers fit their subjects: 40 farm work, 43 work outside farming, 58 cooking and baking. Nathan Harmon's credit and the chart note both end with issue #955 as intended. No voice problem in any of them.
6. **The check, tested by hand.** It passes quoted values, block text, link fragments, page text and clean files with Windows line endings. It flags list items, values inside `[ ]` and `{ }`, values wrapped over lines, tabs before "#", and cut-off values in files with Windows line endings. File and line were right each time. About 200,000 generated values were compared with the YAML parser: no cut-off text missed outside the template exception. The only extra flags were a bare "#" with nothing after it, where nothing is lost.
7. **The template exception is needed.** Without it the templates fail, as their hints are written "two or more spaces, #, space".
8. **The tests do their job.** Six faults were put into a copy of the check, one at a time: no exception, exception too wide, headers skipped, rungs skipped, line number off by one, block text read as plain. Each made at least one of the three new tests fail.
9. **Values that start with "#".** `title: #58` reads as empty, and the schema check fails it. Tried on 11 fields, among them names, titles, can-do text, mentor checks, `role`, `used_for`, `why` and notes: all fail with "must be string" (or "must be array"). The message does not mention "#", but the text cannot be lost unnoticed. Not a real gap.
10. **Versions and changelogs.** One patch step and one line for each of the 12 ladders, in that ladder's own heading style. Each line names the right text. The sentence in CONTRIBUTING.md is right and its example works.

## Fixes made
None.

## Limits
- **Wrapped values.** If an unquoted value runs over several lines and a continuation line starts with "#", YAML drops that line and check 12 does not flag it: it looks like a comment on its own line. No file has this today, but 13 ladder files hold 164 wrapped unquoted values.
- Text written with two or more spaces before "# " and a space after it passes, by design.
- Check 12 reads `ladders/` only, not `community/*.yaml`, which also holds names and credits. Those files are clean now.
- The fact sheets and the book were not opened again; no web use was needed.

## Follow-ups
1. Flag a "#" line that sits deeper than the key of the unquoted value just above it. This needs the indent, so it is more than a review fix.
2. Run `cutOffValues` on `community/*.yaml` too.

## Ready to merge
Yes. No rulings needed from Jordan: the Safety Gate text was already on the page, no promotion, nothing sent in his name, no money.
