# Review: Drone Operations 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #181, branch `parallel-07/drone-operations`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and scope.** `npm test` (0 failures), `npm run check` (all checks pass, 109 ladders) and `node site/build.mjs` (109 ladders, 962 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged. The diff against `origin/main` touches only `ladders/drone-operations/`, `docs/dossiers/drone-operations.md` and this review. The icon `icons/drone-operations.svg` is already on main.
2. **Sources.** Direct link checks were refused by this session's proxy, so the key pages were opened through a fetch tool:
   - FAA Recreational Flyers. It confirms: at or below 400 feet in Class G; LAANC or DroneZone authorization in controlled airspace; TRUST passed and proof carried; registration from 250 grams; Remote ID for registered drones unless at a FRIA; and line of sight kept by the pilot or by a co-located visual observer in direct communication. The page does not name FPV goggles. The goggles rule follows from the observer requirement, which matches 49 U.S.C. 44809.
   - FAA TRUST. It confirms: free and online, given through FAA-approved test administrators, and proof shown on request.
   - FAA Part 107. It confirms: a minimum age (16), and the initial test taken at an FAA-approved Knowledge Testing Center.
   - Other pages opened: ASPRS Certification (Technologist and Mapping Scientist levels, UAS among the specialties, 3 and 6 years of experience), Kansas State Salina's UAS Flight and Operations bachelor's, Embry-Riddle's M.S. in Uncrewed Systems (the outcomes match the dossier) and the REC Foundation Aerial Drone Competition (programming and piloting).
   - **Unverified in this review:** the FAA LAANC, Remote ID, B4UFLY, Operations Over People, Part 107 Waivers and Study Guide pages; ASTM F38; OpenDroneMap; NOAA; FEMA IS-100.c and IS-700.b; AMA Youth and ground school; Scouting America Aviation; WPI; Adafruit; RealFlight; NASA Glenn; Flite Test; ArduPilot; MIT 16.06; Illinois and Maine 4-H. Most of these are already live in merged ladders. ASPRS does not say on its page that UAS is offered at the Technologist level, so that mapping is unverified.
3. **Originality.** The wording is fresh throughout, and no FAA, ASPRS, university or merit badge text is reused. The Aviation merit badge is cited only as a Scouting America credential.
4. **Template and format.** The ladder has 15 rungs (0, 5, 10, 15, 20, 25, 30, 35, 40, then every 10 to 100), and each has its own file. Every rung has 4 to 6 can-dos, with head, hands and heart present. Every can-do starts with "Can" and has a mentor check. IDs follow `drone-operations-NN-facet-n`. All required headings are present. Version 1.0.0, status draft. Each rung has 3 or more kinds of ways to learn.
5. **Calibration.**
   - 0 (parts, hazards, privacy), 50 (Remote Pilot Certificate and client work) and 100 (master's depth plus a chief pilot's judgment at scale) sit correctly on the scale, and they match the catalog's "Part 107 anchors a mid rung".
   - 0 to 35 is finely stepped: indoor hover, then programmed flights, TRUST and the first outdoor flights, solo flying, aerial photography, FPV, and the Safety Gate for batteries and tools. Each step is real and none is too big.
   - The skill targets fit: TRUST at 15, FPV with an observer at 30, Part 107 at 50.
   - **TRUST at 15 here and at 20 in RC Aviation: agreed.** TRUST is the legal step before any recreational outdoor flight. Outdoor drone flying starts at 15 here, and RC Aviation's first outdoor powered flying starts at 20. The credential notes explain the drift. Part 107 at 50 here and at 60 in RC Aviation (rules knowledge only) is explained the same way.
6. **Safety.** Gates sit at 5, 10, 15, 20, 25, 30, 35, 40, 50, 60, 70 and 90, and each gives a reason. Rung 35 reuses the Robotics 35 pattern. The law statements are accurate, and the Part 107 minimum age is left to the FAA in rung text.
7. **Voice.** No "kid" or "kids", no hype words, no Patrol Family words, no dates, ages or percentages in rung text. The draft mixed British and US spellings; it now uses US spelling throughout.

## Findings, ranked
1. **Flying over people was stated as an FAA recreational rule (fixed).** The rung 25 gate said "recreational flyers do not fly over people or moving vehicles". The FAA recreational page has no such rule. The operations-over-people categories apply only to Part 107 pilots. Community-based safety guidelines such as the AMA Safety Code bar flying over unprotected people and moving vehicles. The gate now keeps the same safety line and attributes it correctly. The dossier was updated to match.
2. **Battery charging came before its Safety Gate (fixed).** Rung 20 has the learner flying solo, but lithium charging is gated only at 35. The rung 20 gate now says a parent or mentor oversees charging and storage, using the maker's charger, until the rung 35 sign-off. Likewise, a motor swap at rung 30 that needs soldering is done with an adult until 35.
3. **FPV observer source (fixed in the dossier and ladder.yaml).** The FAA page states the co-located visual observer rule and does not name goggles. The source note now says this. The rung 30 can-do and gate were already correct.
4. **ASPRS UAS Technologist mapping at 80 is unverified.** The page lists UAS as a specialty and Technologist as a level, but not the combination. A maintainer should confirm it against the ASPRS Certification Guidelines.
5. **Rung 40 example (not blocking).** The school garden mapping example sits between recreational and educational use. The gate already requires supervision and sends any client work to rung 50, so no change was made.
6. **US-only law and FAA link checks.** The dossier notes that rules in other countries differ. faa.gov refuses automated checkers, as noted in earlier reviews.

## Fixes made
- `rungs/025.md`: the over-people wording in the Safety Gate is corrected. Spelling changed to US spelling (organizer, neighbor).
- `rungs/020.md`: battery charging is overseen until the rung 35 sign-off.
- `rungs/030.md`: a motor swap that needs soldering is done with an adult until rung 35.
- `rungs/000.md`, `040.md`, `090.md`: spelling changed to US spelling.
- `ladder.yaml`: the FAA recreational source note now names the co-located visual observer.
- Dossier: the observer rule and the over-people source are corrected. The Part 107 minimum age is recorded as verified.

## Safety Gate note
- **Rungs 5 to 35 (first flights, FAA recreational rules, FPV observer, LiPo, props): agree with (a).** These follow the Robotics 35 and RC Aviation pattern. The rung 20 charging line and the rung 30 soldering line added here keep the battery gate consistent with that pattern.
- **Rungs 40 to 90 (work flying, Part 107 minimum age with a certificated remote pilot in command until then, power-line inspection crews, public safety under agency authority, waivers): agree with (a).** These gates match FAA law as checked, and each defers to the responsible authority.

## Ready to merge
Yes, as a Draft. Finding 4 is for a maintainer to confirm.
