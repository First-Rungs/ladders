# Review: Go-Kart Building 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/go-kart-building`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (216 pass, 0 fail), `npm run check` (all 436 ladders pass), `node site/build.mjs` (436 ladders built), before and after fixes. `api/_ladders.js` unchanged. Only `ladders/go-kart-building/`, `docs/dossiers/go-kart-building.md`, `icons/go-kart-building.svg` and this review are touched.
2. **Format.** Five named rungs, 28 can-dos (6, 5, 5, 6, 6), head, hands and heart on every rung. IDs follow `go-kart-building-<n>-<facet>-<n>`; every can-do starts with "Can" and has a Mentor Check; the "How a mentor checks it" lists match the front matter. Prerequisite and next chains are unbroken; rung 4 also needs Small Engine Repair 15; the top rung's `next` is Small Engine Repair 20. `counts_toward` names a field ladder only (small-engine-repair, earlier in this batch); `feeds: [small-engine-repair]`.
3. **Sources (3 WebFetch fetches; curl is refused by the proxy).**
   - Snell standards index: karting K standards (K2015, K2020, K2025) and the Snell/FIA children's motorsport standards (CMR/CMS2007, CM2016) are listed. Matches the rung 5 gate's "karting and children's motorsport standards exist". Confirmed.
   - International Soap Box Derby, Getting Started: car kits from the online store with written build plans, divisions by size and weight, How To Build clinics run by local race cities, races under a rule book. Matches the `used_for` and rungs 1 to 3. Confirmed.
   - World Karting Association: series, a rules section (technical documents, code of regulations), a Master Track program and a helmet certification rule. Matches rung 5. Confirmed.
   - **Unverified by this review:** Illinois and Wisconsin 4-H Small Engines, CDC carbon monoxide, DOL YouthRules, NIOSH noise and Talking Safety, PhET, TeachEngineering, Red Cross first aid, 4-H STEM and the YouTube channels. All but PhET and TeachEngineering are reused from reviewed ladders (Small Engine Repair, Small Engine Basics, others).
4. **Originality.** Soap Box Derby, Snell, WKA and 4-H are pointed to and described in First Rungs' own words; no rule-book, standard or merit badge text is reused, and no merit badge title is used as the ladder's own.
5. **Calibration.** Rung 1 tracks Small Engine Repair 0 (several can-dos are the parent's wording, which keeps the strands aligned); rung 4 tracks Small Engine Repair 10 and 20 head-1 on the kart's engine; rung 5 adds powered driving behind its own gate. The top rung sits near Small Engine Repair 15 to 20 on the engine strand, within the wave-two note 3 band.
6. **Safety.** See points checked hardest.
7. **Voice.** "The learner" throughout; "a young person" only in why_it_matters, as VOICE.md allows; no kid/kids (Crash Course Kids is a proper name), no Patrol Family words, hype, ages, percentages or points; no data about children; no dated plans. "Hired younger teens" follows the parent's paid-work note.
8. **Automation check.** Sound: rung 5 head-2 judges a set-up from a video, app or AI answer against the kart's brakes, frame, track and rules. Building and driving stay hands-on.
9. **Wave-two notes 1 to 8.** Note 3 met (five rungs, counts toward field rung 15). Note 7: no brand is the subject. Notes 4, 5, 6 and 8 do not apply (karting governing bodies are pointed to at rung 5 all the same); 1 and 2 are drafting rules.

## Points checked hardest
- **counts_toward small-engine-repair 15 (kept), strict rule from docs/reviews/lawn-care.md.** Every can-do of Small Engine Repair 0 to N, read from the parent's rung pages. Rungs 0 and 10 are met by the kart's own rungs (1 and 4 carry `-00-*`, `-10-head-1`, `-10-head-2`, `-10-hands-1/2` and `-10-heart-1` on the kart's engine). Rungs 5 and 15 are met only through rung 4's prerequisite (Small Engine Repair 15): `-05-hands-2` (a mower's wheels, handle, guards and grass bag) and `-15-hands-2` (tipping a walk-behind mower) are mower-only. Rung 20 fails: `-20-head-2` (stale fuel and stabiliser; rung 5 hands-2 uses stabiliser but no can-do explains it) and `-20-hands-1` (oil change on a four-stroke mower engine). So 15 is the honest claim. The prerequisite was on rung 4 only, with `entry_prerequisites: []`; the Goalkeeping, Fly Fishing and Landscape Design Basics precedent names it at ladder level too, so it was added (finding 1).
- **automotive-technology dropped (agreed).** Automotive Technology 0 asks for the engine, battery, tires, lights, dipstick and washer filler on a car and red versus yellow dashboard lights (`-00-head-1`, `-00-head-2`). No kart rung meets either, so no rung can be claimed. Follow-up to fix the catalog's parent_field stands.
- **Carried gates.** The rung 4 safety entries quote the Small Engine Repair rung 15 and rung 25 Safety Gates; both quotations were compared by script against the parent's rung pages and match word for word. The added sentences only map rung numbers, set aside the blade part, and add kart-specific stricter rules (stand, drive wheels clear, nobody beside the chain). Welding 25/35/45 and Carpentry 15 pointers match those ladders' gates.
- **Rung 5 powered-driving Safety Gate.** Watched pre-drive inspection, brake and kill switch tests at walking pace and several drives before sign-off; an adult present at every drive after it; closed private track or lot only; no passengers; full-face motorsport-standard helmet and protective clothing; governor as the maker set it; more than one kart only at an organised track under its own rules. Follows the approved watched-several-times pattern with the adult-always-present rule. The held07 entry is in FOR-JORDAN format (bold title with draft, size and PR, gate description, earlier and later entries, paid-work note without ages, options (a) to (c), recommendation, pattern).
- **Gravity runs, rung 3.** Safety entry, not a gate (adult present every run). A "driveway" could run out into a street; tightened (finding 2).

## Findings, ranked
1. **counts_toward prerequisite not named at ladder level (fixed).** `entry_prerequisites: small-engine-repair 15` added; rung 4 still holds the prerequisite, so rungs 1 to 3 stay open. Dossier updated to match.
2. **Gravity-run course could reach a street (fixed).** Rung 3 safety now reads "a driveway or lane with no traffic whose run-out stops well short of any street".
3. **Held entry wording (fixed).** held07 now says "hair tied back or under the helmet", as the rung does, carries the rung 3 run-out wording and records the review's agreement.
4. **Unverified links (open, minor).** Listed above; the site's link check will cover them.

## Fixes made
- `ladders/go-kart-building/ladder.yaml`: `entry_prerequisites`.
- `ladders/go-kart-building/rungs/brakes-and-gravity-runs.md`: rung 3 safety entry (front matter and Safety section).
- `docs/dossiers/go-kart-building.md`: prerequisite placement sentence.
- Hand-off files: /home/user/frtools/w2/held07.md and fol07.md updated.

## Ready to merge
Yes, as a Draft. The rung 5 Safety Gate waits for Jordan's ruling (recommendation (a)); the catalog parent_field fix, the Small Engine Repair `feeds` back-link and the ICON-MAP row are follow-ups.
