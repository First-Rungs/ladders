# Review: Search and Rescue 1.0.0 (field ladder `search-and-rescue`, new draft, unpaid callings U17)

Reviewed 7 Dec 2026 by the Callings A Independent Review run (did not write the draft). PR https://github.com/First-Rungs/ladders/pull/845, branch `callings-a/search-and-rescue`. Precedents: Search and Rescue Basics, Outdoor Leadership and Guiding, Emergency Medical Services, Coaching.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` "All checks passed" after the fixes; CI `checks` is the record.
2. **Format.** Field ladder, rungs 0 to 100 by tens; 3 to 4 can-dos per rung (43 in all), head, hands and heart on every rung; IDs `search-and-rescue-<rung>-<facet>-<n>`; mentor checks; 3+ kinds of ways to learn. Rung 0 "Before the first stay-found plan" names what rung 10 achieves; rung 100 "Trains and certifies searchers". No ages, percentages, points or "kid"/"kids".
3. **Calibration (ruling 8b).** 100 designs a team's training, evaluates for national certification and mentors leaders: a master practitioner who trains others. 0 to 30 are open to a young person (staying found, how searches work, youth trainee). 40 field member (SARTECH III), 50 WFR or EMT and low-angle rope, 60 field team leader (SARTECH I), 70 one technical discipline at technician level (NFPA 2500), 80 planning section, 90 incident commander. Steps are even and line up with Emergency Medical Services, Outdoor Leadership and Guiding and Emergency Management.
4. **First job and who masters.** `workforce_entry` at 60 (seasonal park SAR technician, coordinator assistant) with a rung-text basis that says most land SAR is volunteer; reasonable. `who_masters` uses the new field-traits row (Dependability, Stress Tolerance, Self-Control, Perseverance, Adaptability), in First Rungs' words, each habit grown on named rungs; no fixed-gift wording.
5. **Catalog rows.** catalog.csv (Outdoors, 33-9092.00, CIP 43), breadth, field-interests (RCS, six careers), field-riasec and field-traits rows present; `api/_ladders.js` lists the id. Search and Rescue Basics 1.0.1 now counts toward rung 30 and feeds the field.
6. **Sources and mappings.** NFPA 2500, ASTM F32, Mountain Rescue Association, FEMA IS-100.C, IS-200.C and IS-700.B, the Scouting America merit badge, Civil Air Patrol cadets in emergency services, O*NET's SARTECH III record and Open Library resolve. NOLS pages and ready.gov refuse automated readers; NASAR's own pages too, so SARTECH II and I stay marked as proposals.
7. **Automation check.** 80-head-2 directs and checks planning software, drone imagery, phone data and AI tools against field reports.
8. **Safety tiers.** 30-hands-1 applies the ratified Search and Rescue Basics Team Trainee gate; 50-hands-1 the EMS patient-care gate; 50-hands-2 follows the approved Climbing anchor and belay gates; 100-hands-2 the approved Outdoor Leadership and Guiding rung 80 gate. New and held: 40-hands-2 (real searches), 60-hands-1 (leading a field team), 70-hands-1 (technical rescue). Head and heart can-dos carry no entries, correctly.
9. **Neutrality.** No Patrol Family words; no founding-supporter mention.
10. **FOR-JORDAN, QUEUE, LOG.** One item with options and a recommendation; U17 ticked; LOG lines.

## Fixes made
- Crosswalk: "SARTECH II, then SARTECH I" at rung 50 contradicted 60-hands-2 (SARTECH I at 60); split into SARTECH II at 50 and SARTECH I at 60.
- 30-hands-1: restored the ratified Team Trainee wording "the requesting agency's rules on minimum ages and supervision".
- catalog.csv: Search and Rescue Basics now lists `search-and-rescue` among its parent fields, matching its new counts_toward (easy to undo).

## Held for Jordan
Three new Safety Gates: 40-hands-2, 60-hands-1, 70-hands-1 (ops/FOR-JORDAN.md, Safety Gates).

## Web use
15 link checks with browser headers; no page reads.
