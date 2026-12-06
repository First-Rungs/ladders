# Independent Review: Electrical Trade 1.0.0, rungs 60 to 100 reworked to the licensed-fields ruling (PR #43)

Reviewed 4 Dec 2026 by Independent Review (a fresh run that did not write the rework). Branch `ladder/electrical-trade`. Earlier review: docs/reviews/electrical-trade.md.

## Verdict: PASS WITH FIXES

The rework follows Jordan's 4 Dec ruling (licensed fields put master level at 100; base license about 70 to 80). One small fix made (ops formatting). Nothing blocks merging as a Draft; promotion beyond Draft still needs Jordan.

## What was checked

**Placement (60 to 100).** 60 early apprentice on real jobs (NCCER Level 2, apprentice license); 70 mid-to-late apprentice with load calculations, panels, motor controls and fault tracing (NCCER Levels 3 and 4); 80 licensed journeyperson and completed apprenticeship, wiring alone to final inspection; 90 journeyperson leading crews, estimating, settling code questions, crew lockout/tagout and mentoring, with an applied science degree on the side; 100 master electrician: designs for plan review, reviews others' plans (including software and AI output), pulls permits as the responsible master, runs jobs or a small shop, trains leaders, treats the license as a public trust. The steps are even, each rung adds real responsibility, and 100 reads as master-level practice, not a senior journeyperson. Coherent and credible.

**Fastest lawful route, verified by curl on dopl.utah.gov** (redirects to commerce.utah.gov/dopl/electrical/exam-information/; read 4 Dec 2026 with a browser user agent). Journeyman: a four-year apprenticeship education program (at least 576 classroom hours) plus 6,000 licensed-apprentice hours, or 16,000 hours. Master: an EAC/ABET electrical engineering bachelor's or master's plus 2,000 licensed-apprentice hours; or an Associate Degree in Applied Science plus 4,000 hours as a licensed journeyman; or 8,000 journeyman hours. Rung 100, the scope note, ladder.yaml credentials, the CHANGELOG and the dossier all state these correctly. A highly capable learner starting right after high school reaches the journeyman license in about four years and, with the degree earned alongside, the master exam about two working years later: the top of the scale. The "skill before paperwork" note for slower states is honest and needed.

**Calibration.** Carpentry puts its completed apprenticeship (journeyperson) at 80 and the lead carpenter at 90, matching Electrical's 80 and 90. Electrical 100 goes further than Carpentry 100 because the trade has a master license; that is the ruling, not drift. (Culinary Arts' apprenticeship at 90 is already flagged in ops/LOG.md for the next calibration pass.)

**Safety.** The mains voltage Safety Gate at 45 is unchanged, including the DOL youth-labor wording (most construction work barred for younger workers; minors kept from lifts and hoists, power saws, roofing and trenching; apprentice or student-learner exemptions open some but never lifts and hoists; states can be stricter). No rung teaches a live-wire procedure: every energized mention is either explaining NFPA 70E (70), naming qualified-person testing without teaching it (80-hands-3, with a safety entry saying so), or saying energized work stays the justified, permitted exception (90, 100). Services, transformers and generators at 80 carry a backfeed safety note. Every rung 60 to 100 repeats that the rung-45 gate still applies.

**Format and IDs.** Can-dos per rung: 5, 6, 6, 6, 6 for 60 to 100 (limit 3 to 6), head, hands and heart on each, all start with "Can", mentor check per can-do. IDs follow `electrical-trade-<rung>-<facet>-<n>`; none exist on main and no other ladder references them, so resetting 70 to 100 IDs in the unmerged 1.0.0 is fine and the version correctly stays 1.0.0. No ages, percentages, points, "children", borrowed brand words or kid data. Automation check met (80-head-2, 90-head-1 and 100-head-2 judge app, software and AI output).

**Sources and links.** Utah DOPL page read and confirmed (above). O*NET 47-2111.00, electrical training ALLIANCE, IEC, Mike Holt, NCCER electrical page, Open Library (Ugly's), NABCEP and Electrician U all return 200. Nothing copied: rung text is our own words; DOPL figures are stated as facts, not quoted.

**Ops files.** ops/PACKET.md records the rule under the scale definition ("Licensed fields (ruled 4 Dec 2026): 100 = master-level practice; the base license sits around 70–80."), clear enough. ops/FOR-JORDAN.md no longer lists the trades ruling as open (the Nursing entry notes it was ruled and likely settles Nursing as B, pending confirmation); no conflict markers before or after merging origin/main; all nine Safety Gate entries kept, plus the Electrical rung-45 gate entry, which correctly reflects the reworked rung 80.

**Tooling.** npm ci, npm test (92 pass after merging main), node tools/check.mjs (all checks passed), node site/build.mjs (54 ladders, 542 rung pages) all pass.

## Fix made (separate commit)
- ops/FOR-JORDAN.md: removed a stray blank line that split the Safety Gates list after the Electrical entry.

## Notes, not blocking
- 100-hands-1 "pull permits as the responsible master": in many states (Utah included) permits go to a licensed contractor whose qualifier is a master; the wording is fine for a master acting as that qualifier, and contracting itself sits Beyond 100.
- NCCER and SkillsUSA mappings stay proposals, as before.

## For Jordan
Nothing new. The rung-45 Safety Gate entry for Electrical Trade waits in ops/FOR-JORDAN.md; the Nursing (and EMS, Early Childhood) 100 placement still needs your confirmation that the licensed-fields ruling applies.
