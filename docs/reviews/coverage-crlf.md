# Review: restore CRLF line endings in catalog/coverage/soc-coverage.csv

Reviewed by the Independent Review for the career gaps stream, 7 Dec 2026. Pull request #870, branch `gaps/coverage-crlf`.

**Verdict: PASS.** The file had CRLF endings from its first commit through #828; the conflict resolution when #834 (Office Administration) was landed rewrote it with LF (the reviewer's merge script read it in text mode; fixed since, so later merges keep each CSV's endings as main has them). This change restores CRLF. `git diff --ignore-cr-at-eol` against main shows no row changed; 1,017 lines carry CRLF, as before #834. One LOG line. No content, careers or public text change.
