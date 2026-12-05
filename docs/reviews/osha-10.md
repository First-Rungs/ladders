# Review: Workplace Safety Card (OSHA 10) 0.1.0 (skill ladder, reference, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/osha-10`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (all checks passed, 256 ladders), `node site/build.mjs` (256 ladders, 2054 rung pages), before and after fixes. `api/_ladders.js` unchanged. Only `ladders/osha-10/`, `docs/dossiers/osha-10.md` and this review are new.
2. **Format.** Matches the live reference skill ladders (CPR, Food Safety and Handling, Recreational Drone Safety (TRUST), Lifeguarding): `kind: reference`, `size: skill`, version 0.1.0, no can-dos, `external_standard` as a list with `level_mapping` on every entry, `credential_crosswalk: []`, three light rung pages (Summary, Evidence, Safety; `credentials: []`), the reference ruling's option B shape. Prerequisites and `next` chain cleanly (1 → 2 → 3; rung 1 → occupational-safety 25; rung 2 → occupational-safety 30; rung 3 → occupational-safety 50). `feeds` names only live ladders.
3. **Sources (fetch tool; curl refused by the proxy).** Opened: OSHA Outreach Training Program, Outreach overview, Outreach FAQ, authorized online providers, The Facts About Obtaining an OSHA Card, Young Workers, OSHA Disaster Site Worker page, OTI Education Centers, NIOSH Talking Safety. Unverified (not opened): the construction, general industry and maritime course pages, the Safety merit badge page, DOL jobs off limits, YouthRules (the last three reused from reviewed live ladders).
4. **Originality.** No OSHA course content, topic lists or hour breakdowns restated; OSHA's sentences are paraphrased, not copied. The merit badge is cited only as a youth path.
5. **Calibration.** Placements match Occupational Safety's crosswalk (10-hour card at 30, 30-hour at 50, Talking Safety at 25). The trade ladders' different numbers (10-hour at 45 on Electrical Trade, Plumbing, Automotive Technology and Electronics, 50 on Carpentry; 30-hour at 90 on Carpentry and Plumbing) are checked and stated correctly on the rung pages.
6. **Safety.** Every rung says classroom or online learning only, the card authorizes no hazardous work, employers still give hazard-specific training, and federal youth-labor rules still apply; no ages. Rung 2 has a parent or guardian help choose an authorized provider and handle accounts and payment.
7. **Voice.** "The learner" throughout; no kid words, ages, percentages, points, hype or dated plans.
8. **Automation check.** Sound (dossier): the card is already delivered and scored online; the judgement it trains lives on Occupational Safety's can-dos.

## Points checked hardest
- **Structure against the reference siblings.** Same fields, same light rung pages, same boilerplate evidence line, same 0.1.0. Sound.
- **OSHA facts.** Verified on OSHA's pages: the program is voluntary and does not meet the training requirements of any OSHA standard; none of its courses is a certification; cards are issued by authorized trainers or, for online classes, the authorized online provider; courses are Construction, General Industry and Maritime (10- and 30-hour) and Disaster Site Worker (7.5- and 15-hour, which do not meet HAZWOPER requirements); construction, general industry, maritime and disaster site cards do not expire; there is no minimum age; some states, cities, employers and unions require it and the requiring body decides; OSHA lists one youth-focused online provider; no job guaranteed. Three claims went past the pages and were softened (findings 1 to 3). The Disaster Site page itself gives no lengths; they come from the main Outreach page, which is the cited source.
- **Rung 1, a no-card rung.** Appropriate. All four reference siblings open with a no-card preparation rung (Hands-Only CPR, Safe Food at Home, Knows the Recreational Rules, pre-lifeguard), mapped to free public material. Rung 1's title mirrors Occupational Safety rung 25 ("Knows young workers' safety rights and job hazards"), the rung where that ladder places Talking Safety, and its `next` points there. NIOSH confirms Talking Safety is a free curriculum for teachers and job-placement staff with no certificate, so "completion is evidence" is fair.
- **counts_toward occupational-safety 30.** Consistent: it is the rung Occupational Safety's crosswalk and its rung 30 page give the 10-hour card (rung 30 also has a can-do on what the 10-hour course covers). Same pattern as Food Handling (culinary-arts 40, the handler card) and CPR (EMS 30): counts_toward names the rung of the ladder's namesake credential, and the 30-hour rung goes in `next`.
- **Gate notes on rung pages.** Sensible and in an approved pattern: they defer the hazardous work to the employer and to federal youth-labor rules, as Food Handling defers to Culinary Arts. No hazardous procedure is taught.

## Findings, ranked
1. **"A 30-hour course does not require a 10-hour course first" stated as OSHA's word (fixed).** The FAQ sets no prerequisite but says this only indirectly. Reworded in the standard's note and the FAQ source line to "OSHA sets no 10-hour course as a prerequisite"; rung 3's "most learners take it first" (unsourced) became "many learners take one".
2. **"Online courses only from listed providers" (fixed).** The providers page says OSHA cannot validate training from unlisted vendors; source note reworded to that. The ladder's scope line (cards only from authorized trainers and providers) stays: the card facts page says only authorized trainers issue cards.
3. **"The card many employers and some states ask for" (fixed).** OSHA says some states, cities and employers; reworded (and a broken line wrap in `why_it_matters` repaired).
4. **Rung 2 said "the card is not a certification" (fixed).** OSHA says none of its courses is a certification; reworded to that, with "the card shows completion".
5. **YouthRules named on rung 1 but not in sources (fixed).** Added, reused from Occupational Safety.
6. **OTI Education Centers as a `program` link (minor, open).** The page describes OSHA-authorized non-profit training organizations but does not itself list Outreach classes. Acceptable as a way to find a trainer; a maintainer may prefer OSHA's authorized-trainer lookup if a stable URL exists.

## Fixes made
- `ladders/osha-10/ladder.yaml`: `why_it_matters` wording and wrap; 30-hour prerequisite note; FAQ and online-provider source notes; YouthRules source added.
- `ladders/osha-10/rungs/osha-10-hour-card.md`: certification wording.
- `ladders/osha-10/rungs/osha-30-hour-card.md`: prerequisite wording.
- `ladders/osha-10/CHANGELOG.md`: review fixes line.
- `docs/dossiers/osha-10.md`: the same two softened facts; review note listing what was opened.

## Ready to merge
Yes, as a Draft. No new Safety Gate is needed, as with Food Safety and Handling: the ladder holds a classroom or online course and card, authorizes no work, and defers hazardous work to the employer and federal youth-labor rules. If the Coordinator still wants a FOR-JORDAN line, suggested text: "Workplace Safety Card (OSHA 10), reference: courses are classroom or online only; the card authorizes no hazardous work; employer hazard-specific training and federal youth-labor rules still apply; a parent or guardian helps a young learner pick an OSHA-authorized trainer or provider. Recommendation: approve as written."
