# Review: RC Airplane Flying 1.0.0 (skill ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #23, branch `ladder/rc-airplane-flying`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (29/29), `node tools/check.mjs` (all pass, 6 ladders) and `node site/build.mjs` (6 ladders, 51 rung pages) all pass. Link check: every RC link resolves except the three FAA pages (403 to scripts). A search confirms all three are the FAA's current canonical URLs: the TRUST page (`/uas/recreational_flyers/knowledge_test_updates`), Recreational Flyers (`/uas/recreational_flyers`) and B4UFLY (`/uas/getting_started/b4ufly`). Keep them.
2. **Format.** Five named rungs, 25 can-dos (4, 5, 6, 5, 5), head, hands and heart on every rung. Every can-do starts with "Can", is yes/no and has a mentor check. IDs use the rung order (`rc-airplane-flying-3-hands-2`), as ruled. No ages, percentages, points or "children". Required headings are present. The icon is the shared `rc-aviation.svg` (exists). Credited as "founding maintainer" in the same way as the other ladders. No kid data.
3. **Version.** The draft shipped as 0.1.0. PACKET.md's format gives `version: 1.0.0`, and Smoothie Making (the other new draft in this batch) uses 1.0.0. Set to 1.0.0 in ladder.yaml, CHANGELOG, dossier and LOG. Note for the Coordinator: `templates/*/ladder.yaml` still say 0.1.0, and Skiing and Snowboarding are ratified at 0.1.0, so the templates should be brought in line with PACKET.
4. **Rung logic.** Simulator and buddy box (1), buddy-box takeoffs and landings (2), solo checkout with stall recovery and a power-off landing (3), basic aerobatics (4), entry-class sequence, test flights and field conduct (5). This matches the AMA Introductory Pilot Program and the AMA Flight School sample club training program. Each step is a real leap, and none is too big.
5. **Top rung and AMA/NSRCA.** Checked against the AMA RC Aerobatics 2024-2025 rule book. Outdoor classes are Sportsman, Intermediate, Advanced and Masters, plus FAI. The advancement order starts at Sportsman, and the NSRCA Sequence Committee develops the sequences. "Ready to enter Sportsman, not placed in it" is accurate. (The rule book lets a first-time competitor choose any class, so "entry class" means the bottom of the advancement order. It is not a gate.) The 2024-2025 book is still current: no 2026-2027 file is posted yet.
6. **Safety gates.** Rung 1: buddy box only, with the mentor arming the motor. Rung 2: arming and the propeller, plus buddy-box takeoffs and landings. Rung 3: LiPo charging, the solo sign-off and airspace. Rung 5: test flights. All are present, and each gives a reason. LiPo handling at rung 3 is sound: lithium charger, fireproof container, non-flammable surface, never unattended, never in the model, damaged packs retired. This agrees with the AMA Member Safety Handbook. Field conduct agrees with the AMA Safety Code (effective 1 Jan 2018, checked): visual line of sight, yield to crewed aircraft, safety line, distance from people. FAA rules are stated accurately: TRUST, the altitude limit in uncontrolled airspace, authorization (LAANC or DroneZone) for controlled airspace, registration at the weight threshold, and Remote ID unless at a FRIA.
7. **Buddy-box teaching.** This is left to the field ladder. At rung 5, heart is simulator coaching and spotting, and the Safety section says buddy-box teaching is a club mentor's job. Correct.
8. **Originality and automation.** The can-dos are in fresh wording, and no club checklist or AMA text is reused. The automation check holds: hand flying without stabilizer assist, plus the judgment calls (fit to fly, legal site, when not to fly).

## Findings, ranked
1. **counts_toward rc-aviation rung 30 is unreconciled (not blocking).** rc-aviation is being drafted in parallel and is not on any branch yet. Whoever reviews rc-aviation should check that its rung 30 describes a confident solo sport pilot, and move this mapping if it doesn't. The `next` link at rung 5 points to the same place.
2. **3-head-1 misstated controlled airspace (fixed).** It said "keeping clear of … controlled airspace". Recreational flyers may fly there with FAA authorization. It now reads "getting FAA permission before flying in controlled airspace". The rung 3 Safety section says the same.
3. **Crashed LiPo packs (fixed).** The Safety section said every crashed pack is "never charged again". That is stricter than the AMA handbook, which retires damaged packs and sets crashed ones aside to watch first. Reworded: swollen or punctured packs are never charged again, and a pack from a crash is set aside and watched before anyone handles or charges it. The can-do already says this correctly.
4. **Open Library IDs not confirmed.** Both IDs (Boddington OL6620465W, Pratt OL3992701W) resolve in the link check. This review could not open them to match the titles, so the next link pass should confirm them.
5. **US-only law.** The FAA rules are US-specific. The dossier notes this, and a later minor version could map other countries' rules.
6. **FAA 403s.** Consider a linkcheck allowlist for faa.gov so the nightly check stays green.

## Fixes made
- Version 0.1.0 → 1.0.0 (ladder.yaml, CHANGELOG, dossier, LOG), consistent with PACKET.
- `rungs/solo-pilot.md`: controlled-airspace wording in 3-head-1 and in Safety; crashed-pack wording in Safety.
- LOG and QUEUE: "needs review" replaced with this verdict.

## Ready to merge
Yes, as a Draft. Finding 1 is to be reconciled when rc-aviation lands.
