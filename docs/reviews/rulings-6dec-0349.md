# Review: recording Jordan's rulings of 6 Dec 2026, 3:49 AM

Reviewed 6 Dec 2026 by an Independent Review run (did not write the change). Pull request #730, branch `coordinator/rulings-6dec-0349`.

**Verdict: PASS WITH FIXES**

## Checks against the rulings
- **Medicine, Veterinary Medicine and Dentistry (A).** PACKET's licensed-fields rule gains the one exception (100 = the graduating doctor, school entry at 70, full license past 100). All three scope notes say so; Dentistry and Veterinary Medicine now name the state license itself as past 100. Versions 1.0.1 with CHANGELOG entries; no rung or can-do touched (patch is correct).
- **Reference rung pages (B).** Recorded in PACKET under "Kind" with the light page's contents.
- **Reading vs Literature (A).** Marked ruled in `ops/parallel-200/batch-06.md`; the Reading change is PR #741.
- **Gunsmithing.** Logged; the batch file paragraph was still unmarked. Fixed (see below). CSV row already says approved.
- **Safety Gates.** 12 rows appended to `ops/ratified/held-safety-gates-2026-12-06.csv`: three skills-wave batch 02 gates and nine Aviation Maintenance gates. The nine can-do IDs match the nine `tier: gate` entries in `ladders/aviation-maintenance` exactly. QUEUE item 66 and batch-02.md marked.
- **Logged in ops/LOG.md:** careers accent blue; all 50 unpaid callings; 8b and Family & home; six questionnaire fixes; UX Design 2.0, maintainer path, disclosure rule, videos; roadmap removed; mentor video 3:50 script, cover dropped; intake token and Facebook scrape done; social accounts later; expert-contact ladders removed; four items parked. App name "First Rungs"; store builds on hold.
- **FOR-JORDAN.md.** Answered items removed (reference pages, Medicine, Veterinary Medicine, app name, intake token, app publishing, conduct mailbox, Aviation gates). One new open ruling (does First Rungs need an app at all), which matches Jordan's own question. New "Parked" section holds the four not-now items. No duplicated or resurrected items; one heading per section.

## Fixes made
1. The launch announcement still said the conduct mailbox "under Money and accounts comes first"; that item is done and removed. Now says the mailbox exists.
2. The Resend steps still waited on a mailbox; now says conduct@firstrungs.org exists and can be the `THANKS_REPLY_TO` address.
3. `ops/parallel-200/wave3-batch-02.md`: Gunsmithing marked ruled (host as drafted, rung 35 gate instructor only).

## Build
`npm test` and `node tools/check.mjs` pass on the branch (check: all checks passed).

## Merge note
Merging main brought a FOR-JORDAN conflict in Safety Gates: main still carried "None open" and the full Aviation Maintenance question (both answered at 3:49 AM) beside two new open gates (Nail Art #705, Wheelchair Basketball #696). Resolved by hand: the answered lines dropped, the two new gates kept. Checked for duplicates after the merge: none.
