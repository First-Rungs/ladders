# Review: Car Care and Maintenance 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/automotive-maintenance`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (all 218 ladders pass), `node site/build.mjs` (218 ladders, 1757 rung pages; the five rung pages build) pass before and after fixes. `api/_ladders.js` unchanged. Only allowed files touched: `ladders/automotive-maintenance/`, `docs/dossiers/automotive-maintenance.md`, and this review. No new icon: `icon: automotive-technology` exists and `brand/ICON-MAP.csv` already maps `automotive-maintenance` to it.
2. **Format.** Five named rungs, 28 can-dos, 5 or 6 per rung, with head, hands and heart on every rung. IDs follow `automotive-maintenance-<order>-<facet>-<n>`. Every can-do starts with "Can" and has a mentor check, and every page has the required headings. Prerequisites and `next` run 1 to 5, with rung 5 pointing to Automotive Technology 30. `counts_toward: automotive-technology 25` (see below).
3. **Sources.** The following were opened with the fetch tool:
   - Scouting America Automotive Maintenance merit badge: requirements 1 to 10 and 12 are required, and requirement 11 asks for two of four options (cost comparison, clean and wax, jack and tire change, oil and filter change). The badge has **no jump-start and no emergency-kit requirement**; see finding 2.
   - NHTSA Tires: confirms checking cold tires, including the spare, monthly; using the vehicle maker's pressure, not the sidewall number; and replacing a tire when the tread is level with the wear indicator.
   - Ready.gov Car: lists jumper cables, flares or a reflective triangle, an ice scraper, a phone charger, a blanket, a map, and sand or cat litter, so the roadside kit is sound.
   - EPA used oil: says to keep used oil in a leak-proof container and to take oil and filters to collection points.

   The following were not reopened here and are **unverified** for this draft: the Car Care Council home page, NHTSA Recalls, WeberAuto (YouTube) and the American Red Cross First Aid course. All four are carried over from the reviewed Automotive Technology ladder.
4. **Originality.** The can-dos are First Rungs wording. Where they match Automotive Technology they reuse the parent's own text, which is intended. No merit badge requirement text appears anywhere. The ladder's name is Car Care and Maintenance, and "Automotive Maintenance" appears only in source, evidence and ways-to-learn entries, each attributed to Scouting America.
5. **Calibration.** Rung 1 sits at Automotive Technology 0 (plus washing from 5), rung 2 at 5 and 10, rung 3 at 15, rung 4 at 20 and rung 5 at 25. Each step is about the size of one or two parent rungs, a sensible spacing for a merit-badge-sized skill. The top rung stops short of the parent's rung 30 (systems, codes, full inspection), and `next` says so honestly.
6. **Safety.** See "Points checked hardest".
7. **Voice.** The pages say "the learner" and contain no "kid", no ages, no percentages and no hype. "Children and pets" appears only in the coolant hazard line, which copies the parent word for word. "Safe Driving ladder, drafted later" in the dossier is a pointer, not a dated plan.
8. **Automation check.** The automation reasoning is sound. Cars already report tire pressure and oil life, so the can-dos treat a gauge and the dipstick as the check on those reports, a reminder is reset only after the work is done, and a shop quote is weighed against the car's record.

## Points checked hardest
- **Counts toward Automotive Technology 25 (fixed).** Every can-do on parent rungs 0, 5, 10, 15, 20 and 25 was compared line by line. Rungs 10 to 25 are fully met: rungs 3, 4 and 5 mirror parent 15, 20 and 25, with additions only. On parent rung 5, the light walk-round, washing, tread, reporting and placard items are all met. Two gaps were found against parent rung 0:
  - 0-head-1 names the tires and lights, but the skill's 1-head-1 named only parts under the hood. Fixed: tires and lights are added to the can-do and its mentor check.
  - 0-heart-1 says "wait to be asked before touching anything", but the skill limited this to "anything under the hood". Fixed: it now says "anything while an adult is working on the car", which matches the parent's "during a job" mentor check and still allows washing the car alone.

  With these fixes the placement at 25 is honest.
- **Gates at rungs 3 and 5.** Both Safety Gate entries match parent rungs 15 and 25 word for word. Each adds one closing sentence: "This is the Automotive Technology rung N gate; a learner signed off there has met it." The supporting entries also match: chocks for 15, the negative cable for 25, and for 20 the rule about hot oil, ramps or stands and carbon monoxide in a closed garage, with "rung 15 rules" correctly changed to "rung 3 rules". The scope rules out lifts and shop tools (parent 35), customer cars (45), refrigerant, compressing springs, multi-piece or split rims and mounting tires on rims, opening coolant or radiator caps, and driving. A roadside flat is handled by the adult driver, and practice happens in a driveway. The ban on orange high-voltage parts appears in scope and on rungs 1, 2 and 5. The brake-dust rule (never blown or brushed dry; wipe damp with gloves) is on rung 3. Running an engine in a closed garage is barred on rung 4. Nothing invites an unsupervised attempt: both gates need a mentor or qualified adult to watch several times before signing off.
- **Merit badge cited, not copied (fixed).** No badge text is copied and its title is never used as ours. However, rung 5's Evidence, the ladder.yaml source `used_for` and the dossier all claimed a jump-start option, and the badge has none. Fixed: the jump-start claim is removed from rung 5's Evidence, ladder.yaml and the dossier. The badge stays as evidence at rungs 3 (tire change) and 4 (oil change, cost comparison), and in ways to learn on rungs 1 to 5.
- **Youth-labor note.** I agree with the drafter: this is unpaid home work on the family's car, and federal youth-labor rules do not reach it. I added one line to `scope` anyway, because rung 5 hands the learner to the parent ladder and paid car-washing or oil changes for neighbours are an obvious next step: "This is unpaid work on the family's own car; paid car work follows Automotive Technology rungs 35 and 45, which carry the federal youth-labor rules." The dossier now notes this line.

## Findings, ranked
1. **Parent rung 0 not fully met (fixed).** The tires and lights were missing from 1-head-1, and "ask first" was limited to the hood in 1-heart-1.
2. **Merit badge jump-start requirement claimed but does not exist (fixed).** The claim was in rung 5's Evidence, the ladder.yaml source and the dossier.
3. **No pointer for paid work (fixed).** One scope line now points to parent rungs 35 and 45.
4. **EPA wording (fixed, minor).** The source note now says "leak-proof, sealed container", as the page does.
5. **Four ways-to-learn links not reopened (minor, unverified).** They are carried over from the reviewed parent ladder. The nightly link check will cover them.

## Fixes made
- `ladders/automotive-maintenance/rungs/know-the-car.md`: 1-head-1 (tires and lights) and its mentor check; 1-heart-1 wording.
- `ladders/automotive-maintenance/rungs/battery-care.md`: the merit badge jump-start sentence is removed from Evidence.
- `ladders/automotive-maintenance/ladder.yaml`: the youth-labor and paid-work line in scope; the merit badge `used_for` (no jump-start); the EPA `used_for` wording.
- `ladders/automotive-maintenance/CHANGELOG.md`: a review-fixes bullet.
- `docs/dossiers/automotive-maintenance.md`: the badge topics, the rung 0 mapping, the credentials paragraph and the youth-labor note.

## Ready to merge
Yes, as a Draft. No new Safety Gate is needed: rungs 3 and 5 reuse the Automotive Technology 15 and 25 gates, so whatever Jordan rules on the parent's FOR-JORDAN entry should carry over to these two rungs unchanged.
