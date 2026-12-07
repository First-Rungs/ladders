# Review: Animal Shelter Volunteering 1.0.0 (skill ladder)

Written by the Independent Review for stream Callings B (did not write the draft), on branch `callings-b/animal-shelter-volunteering`, PR #875. Queue line U41.

**Verdict: PASS WITH FIXES, held for Jordan's Safety Gate ruling (not merged)**

## Checks
1. **Format.** Four named rungs (Helping the Shelter, Shelter Volunteer, Foster Caregiver, Volunteer Leader), 3, 4, 4 and 4 can-dos. Head, hands and heart on every rung; every can-do starts with "Can", is observable and has a mentor check. IDs use the rung order. Required headings present; three kinds of ways to learn on every rung. Version 1.0.0, status draft, credit to First Rungs. No ages, numeric targets, "kid(s)", hype or borrowed brand words. `node tools/check.mjs` passes.
2. **Catalog.** New id with catalog row (Outdoors; parent animal-training-and-care), ICON-MAP row, icon and API id. U41 ticked with the PR link.
3. **Calibration (ruling 8b).** Family helper, trained volunteer with handling levels, foster caregiver, then a volunteer leader who runs orientations and mentors new volunteers through handling levels. The top trains others.
4. **Sources.** ASPCApro (three pages), Best Friends (two pages), the Association of Shelter Veterinarians' Guidelines and ASPCA resolve. Handling levels, foster logs and sanitation are described in First Rungs' words.
5. **Safety.** 2-hands-1 carries the ratified Animal Training and Care rung 40 shelter gate word for word; 4-hands-1 the same plus a minor mentoring only under the volunteer manager. Parent notes on family visits and on foster animals living with family pets are the right tier. 3-hands-1 (fostering at home) combines the ratified rung 35 and 40 gates and adds that a parent or guardian is the foster caregiver of record while the learner is a minor and present for handling until shelter and parent agree. The builder listed that addition in ops/FOR-JORDAN.md with options and a recommendation (approve as written). It is new gate text, so under the run rules **this PR is left open, reviewed and ready to land once he rules.**

## Fixes made on the branch
1. Dossier and CHANGELOG said "no new gate" while the PR holds a gate element for Jordan; both now say so.
2. Removed a stray `node_modules` symlink the branch had committed.

## For Jordan
Foster gate on rung 3: parent or guardian is the shelter's foster of record while the learner is a minor, present for handling until shelter and parent agree. Recommendation (a), approve as written: shelters already require an adult foster, and it matches the ratified rung 35 pattern for animals that are not the learner's own.
