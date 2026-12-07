# Review: Community Emergency Response (CERT) 0.1.0 (reference skill ladder `cert`, new draft, unpaid callings U16)

Reviewed 7 Dec 2026 by the Callings A Independent Review run (did not write the draft). PR https://github.com/First-Rungs/ladders/pull/824, branch `callings-a/cert`. Precedents: reference skill ladders such as Amateur Radio and CPR and AED; Emergency Management rung 30.

**Verdict: PASS**

## Checks
1. **Build and checks.** `node tools/check.mjs` "All checks passed"; CI `checks` is the record.
2. **Kind and format.** Reference skill ladder (the queue's research row asks for FEMA's course levels), five named rungs, no can-dos, `external_standard` mapping each rung to a FEMA level with links; light rung pages (summary in First Rungs' own words, evidence, safety paragraph, ways to learn with 3+ kinds). Version 0.1.0, status draft.
3. **Mapping.** IS-317.A (online introduction) at 1, CERT Basic Training with Teen CERT and Campus CERT at 2, active membership with the sponsor's supplemental training and exercises at 3 (the mapping note says this is not a single FEMA course), E/L 0427 Program Manager at 4, E/L 0428 Train-the-Trainer at 5. The course codes and titles match FEMA's EMI catalog entries. Rung 5 meets ruling 8b (a master practitioner who trains others).
4. **Scope and safety.** First Rungs teaches no CERT skill; everything is learned in a sponsor's course under its instructors, and members serve only when the sponsor activates the team. Each rung page carries a safety paragraph; with no can-dos there are no Safety Gates, as on other reference ladders.
5. **Neighbours.** Counts toward Emergency Management 30, whose hands can-do names Teen CERT and CERT Basic Training; Basic Training points on to Emergency Management 35 without claiming it. Emergency Preparedness, First Aid, Search and Rescue Basics and Disaster Relief Volunteering are named as neighbours.
6. **Originality and neutrality.** Summaries are short and in First Rungs' own words; no FEMA course text is copied. No Patrol Family words; no founding-supporter mention.
7. **Links.** Nine URLs: seven return 200 with browser headers (all EMI pages, Red Cross, Open Library); fema.gov/CERT and ready.gov/kids refuse automated readers (fema.gov/CERT is already used by Emergency Management).

## Fixes made
None.

## Follow-ups (do not block a Draft merge)
- The EMI catalog pages for E/L 0427 and E/L 0428 load their text with scripts; a maintainer with a browser should confirm each course's prerequisites. If Train-the-Trainer does not require Program Manager, rung 5's prerequisite could point to Active CERT Member instead.

## Held for Jordan
Nothing.

## Web use
1 WebSearch (E/L 0427 and 0428 prerequisites; the state PDFs it found were not retrievable), 9 link checks, 1 curl page read.
