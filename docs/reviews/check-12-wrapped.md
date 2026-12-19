# Review: check 12 widened to dropped lines and community files

Reviewed 18 Dec 2026 by the Independent Review thread (did not write the draft). Queue item 73, branch `ladder/check-12-wrapped`.

**Verdict: PASS WITH FIXES**

The check now finds a line that starts with "#" under an unquoted value, and it reads `community/*.yaml`. Two small faults were fixed in this review, each with tests. No ladder, community or template file is flagged.

## Checks
1. **Build and tests.** `npm test`: 404 tests, 404 pass, 0 fail. `npm run check` passes, alone and with `BASE_REF=origin/main` (668 ladders; the usual notice about 48 field ladders without `workforce_entry`). `node site/build.mjs` builds 668 ladders and 5400 rung pages.
2. **Compared with the YAML parser, random text.** For each "#" line, a separate script swapped "#" for a letter and asked the parser whether the line then became part of the value above. On about 76,000 valid documents (some 10,400 dropped lines; tabs, Windows line endings, anchors, tags, flow lists, block text, quoted keys) the fixed check missed none. The extra flags were on odd forms no file here uses, such as "? key", and on the deeper comments named under Limits.
3. **Compared with known answers.** A second script built about 130,000 valid nested documents, with "#" lines placed either deeper than the key (should be flagged) or lined up with it (should pass). This found the faults below. After the fixes: 121,133 dropped lines, none missed, no false alarm. No input crashed the check.
4. **File and line.** "#" lines were added to real ladder headers and rung front matter (which starts at line 2), with both kinds of line ending, 400 runs. File and line were right and comments lined up with the key passed. The only six cases not flagged were inside block text, where nothing is lost, so that is right. A bad line added to `community/apps.yaml` made `npm run check` fail with the right file and line; the file was then put back.
5. **The removed test case.** `a: x`, then `  # Book #1`, was on the "should pass" list. YAML drops that line, and without the "#" it would be part of the value, so it is right that it now fails. The same text is in the new "should flag" list, and a comment lined up with its key is tested as passing.
6. **The tests do their job.** Fourteen faults were put into a copy of the check, one at a time. Twelve make a check 12 test fail. The other two change nothing on the valid documents tried.
7. **Wording.** The line in `ops/PACKET.md` and the error message are right and plain, with the small addition below.

## Fixes made
1. **List dash alone on its line.** With Windows line endings, or a space or comment after the dash, the check put the list item too far right and missed a "#" line one or two columns deeper than the dash. Fixed, with four tests.
2. **Empty block text** (`a: >` with nothing under it, then a comment) raised a false alarm. This fault was already in the first version of check 12. Fixed, with two tests.
3. One more test, for a comment after a quoted list item.
4. The error message and `ops/PACKET.md` now say "lined up with the key or list dash", as a list item has no key.
5. `CONTRIBUTING.md` now names community files and lines that start with "#".

## Limits
- A "#" line lined up with the key always passes. If someone meant it as text, the check cannot tell.
- A real comment set deeper than the key is flagged, even when it was meant as a comment. The message says where to put it. In a list written with `[ ]` over several lines, a comment after the last item is flagged too, and so is a deeper "#" line below a comment that lines up with the key.
- A key that is itself in brackets (`[x]: value`) can raise a false alarm on a comment below it. No file uses one.
- As before, text written with two or more spaces before "# " on the value's own line passes, for the templates' hints.
- The check reads `community/*.yaml`, not YAML in other folders. Those files were read once here with the same function and are clean.

## Follow-ups
None needed.

## Ready to merge
Yes. No rulings needed from Jordan: a tool, its tests and its wording only.
