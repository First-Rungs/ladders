# Review: Remote Pilot Certificate (Part 107) 0.1.0 (skill ladder, reference, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #192, branch `parallel-07/remote-pilot-certificate`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test`, `npm run check` (116 ladders, all pass) and `node site/build.mjs` (116 ladders) pass before and after fixes. `api/_ladders.js` unchanged. The branch touches only `ladders/remote-pilot-certificate/`, `docs/dossiers/remote-pilot-certificate.md` and now `docs/reviews/remote-pilot-certificate.md`. No new icon; `icon: drone-operations` is reused.
2. **Format.** Same shape as CPR: `kind: reference`, `size: skill`, version 0.1.0, no can-dos, four light rung pages (Summary, Evidence, Safety) carrying `rung: <order>`, three standards side by side (FAA, Transport Canada, UK CAA), level names and links only, a credential crosswalk at rung 3. Prerequisite chain rungs 1 to 4; rung 3 points on to Drone Operations 50 and RC Aviation 60, rung 4 to Drone Operations 60.
3. **Sources opened in review (WebFetch; curl to outside hosts is refused by this session's proxy).**
   - FAA Become a Drone Pilot: confirms minimum age 16, English and fitness eligibility, IACRA FTN, approved testing center with photo ID, the UAG test, Form 8710-13, TSA vetting, temporary then permanent certificate, the Part 61 path (ALC-451, flight review in the previous 24 months), recurrent training every 24 calendar months (ALC-677; ALC-515 for current Part 61 holders), and that the certificate must be easily accessible on every flight.
   - FAA Part 107 Waivers: the waivable sections listed in the dossier match (107.25, .29, .31, .33, .35, .39, .51, .145); applications now go through AIS Services; hazards and mitigations decide approval; a night waiver is only for flying without anti-collision lighting.
   - FAA Part 107 Airspace Authorizations and UAS Data Exchange (LAANC): LAANC through approved service suppliers, FAADroneZone for other airports. Confirmed.
   - Remote Pilot ACS (PDF, FAA-S-ACS-10B): knowledge areas match the rung 1 topic list.
   - FAASafety ALC-677: "Part 107 Small UAS Recurrent", no cost.
   - Transport Canada Getting a drone pilot certificate and Advanced operations: Basic (online exam), Advanced (exam and flight review, minimum age 16; controlled airspace, closer to people, sheltered and EVLOS), Level 1 Complex (both exams, 20 hours of ground school, flight review, plus an operator certificate); none expire, skills must be kept current. The drafter's note is accurate.
   - UK CAA Remote pilot qualifications and its Level 1, 2 and 3 Remote Pilot Certificates and GVC page: GVC and RPC Level 1 are VLOS, broadly similar, valid five years, no minimum age; the GVC is being phased out and RPC Level 1 becomes the entry certificate; RPC Level 2 adds BVLOS where no other traffic is expected (age 18, RPC-L1, 50 logged Specific category hours); RPC Level 3 adds BVLOS among other traffic. The A2 CofC is an Open category qualification.
   - Unverified here (not reopened): PSI scheduling, IACRA, ALC-451, FAA Operations Over People, FAA Certificated Remote Pilots, the FAA study guide PDF, AMA online ground school (the last four reused from live or drafted ladders). Left to the nightly link check.
4. **Originality.** Summaries and notes are in First Rungs' own words; only course, form and certificate names are taken from the regulators. No merit badge title used.
5. **Calibration.** counts_toward Drone Operations 50 and RC Aviation 60 checked against the field rung texts (Drone Operations on its PR #181 branch): the certificate meets `drone-operations-50-hands-1` and the rules knowledge of head-1, and `rc-aviation-60-head-2` (when Part 107 applies). Neither field rung is met in full, which rung 3 says plainly, as CPR does; the placement follows where both parents put the certificate. The top (an authorization or waiver held as remote pilot in command) is sensibly short of Drone Operations 60 (mapping, inspection, fleet care), which rung 4 points to as next.
6. **Voice.** "The learner" throughout; no "kid", hype, Patrol Family words or dates. The minimum age stays out of rung text ("the FAA's minimum age"); 16 appears only in the external_standard note and dossier.
7. **Automation check.** Sound: LAANC automates approvals, but the accountable pilot's judgement is the point of the certificate.

## Findings, ranked
1. **UK mapping incomplete and partly unconfirmed (fixed).** The drafter could not confirm entry requirements or whether the GVC is being replaced. The CAA's GVC/RPC page confirms the GVC is being phased out in favour of RPC Level 1 and gives what each level allows. The UK note is rewritten from that page; GVC or RPC Level 1 stays at rung 3 (now linked); RPC Level 2 is newly placed at rung 4 by role, beside Transport Canada Level 1 Complex; RPC Level 3 and the A2 CofC are left unmapped with reasons; the page is added to sources and the dossier.
2. **Rung 4 listed night flight as an operation beyond the basic rules "under the current night rules" (fixed).** Under current rules a certificated pilot may fly at night with anti-collision lighting and current training; only night without lighting needs a waiver (which the rung already names). Reworded to "night flights, which need anti-collision lighting and current training".
3. **Rung 3 said the learner "carries the certificate on every flight" (fixed).** The FAA asks that it be easily accessible during all operations; reworded to "keeps the certificate easily at hand on every flight".
4. **Recurrent mapping omitted the Part 61 holders' course (fixed).** The ALC-677 note now says current Part 61 pilots take ALC-515 instead.
5. **Transport Canada Basic at rung 2 (kept).** It is a certificate in its own right but needs only an online exam and covers less than Part 107; placing it with the passed test is a defensible First Rungs placement and the note says why.

## Fixes made
- `ladders/remote-pilot-certificate/ladder.yaml`: UK note and mappings rewritten (GVC or RPC Level 1 at rung 3, RPC Level 2 at rung 4, both linked); ALC-515 added to the recurrent note; CAA GVC/RPC page added to sources.
- `rungs/advanced-part-107-operations.md`: night wording; UK RPC Level 2 named beside Transport Canada Level 1 Complex.
- `rungs/certificated-remote-pilot.md`: certificate "easily at hand" wording.
- `docs/dossiers/remote-pilot-certificate.md`: review update note and the new source.

## Safety Gate
Agree with the drafter's recommendation (a): gate at rung 3, as written. The FAA's minimum age for the certificate is confirmed (16); until then any flight for work is flown with a certificated remote pilot in command who stays responsible; paid work, client agreements, contracts and waiver applications are made with a parent or guardian while the learner is a minor; advanced operations only within the approved authorization, waiver or category and while recurrent training is current. This matches the Drone Operations 50 safety lines and needs no can-do, as with CPR.
