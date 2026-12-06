# Independent review: degree coverage matrix (PR #481)

## Review 1: the mapping (before the pull request)
Verdict: fix before use. Integrity checks passed (row counts, codes, ladder ids). In a 152-row sample the reviewer disagreed with 6 of 120 CIP rows and 5 of 24 HECoS rows. Main findings: HECoS had been mapped by subject group rather than subject by subject; some coverage was too generous (physician assistant, soil science, midwifery, political science, chiropractic, prosthetics and orthotics, information systems, general engineering); reserved codes were handled inconsistently; several proposed slugs duplicated existing ladders or each other.
Resolution: every proposed change applied; HECoS and ISCED-F remapped one subject at a time against the final slug list; slugs merged to 38; five broadenings recorded.

## Review 2: the pull request
Verdict: PASS WITH FIXES. All counts in DEGREES.md matched the CSVs except the broaden table; three HECoS BROADEN notes did not name their ladder; new-ladders.csv matched the slugs used; 40-row spot check found no wrong ladders; voice and licensing clean.
Resolution: broaden table recounted from the notes; notes corrected.
