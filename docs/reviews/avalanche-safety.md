# Review: Avalanche Safety 0.1.0 (skill ladder, reference, new draft)

Independent Review (did not write the draft). Fri 11 Dec 2026. Branch `ladder/avalanche-safety`, uncommitted working tree.

Reviewed: `ladders/avalanche-safety/` (ladder.yaml, five rung pages, CHANGELOG.md), `docs/dossiers/avalanche-safety.md`, and the notes column of the `avalanche-safety` row in `catalog/catalog.csv`. The coordinator's C3 item in `ops/QUEUE.md` was not reviewed.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` passes before and after the fixes (375 tests, 0 fail). `npm run check` (all checks passed, 646 ladders) and `node site/build.mjs` (646 ladders, 5157 rung pages) pass before and after the fixes. The built ladder and rung pages show no "[object Object]", "undefined" or "NaN"; the standards table fills every rung for AIARE and A3, rungs 1 to 4 for Avalanche Canada and rung 5 for the CAA.
2. **Format.** Reference skill ladder in the `cpr` and `wilderness-first-aid` format: `kind: reference`, `size: skill`, version 0.1.0, five named rungs, `external_standard` as a list of four standards (AIARE, A3, Avalanche Canada, CAA ITP), level names and links only, no can-dos, no `safety` entries. Light rung pages (Summary, Evidence, Safety) with `rung: <order>` for the build, as in `cpr`.
3. **Icon.** `icons/avalanche-safety.svg` exists (in the repo already), is listed in `brand/ICON-MAP.csv` as `avalanche-safety,avalanche-safety`, and `icon: avalanche-safety` follows the `icons/<ladder-id>.svg` rule in `brand/ICONS.md`. Style matches: 48 viewBox, ink stroke 2.25, one green accent (the fracture line), `<title>` with the ladder name.
4. **Links.** All 27 URLs in the ladder, rung pages and dossier checked with `curl -sIL`: 26 return 200 (avalanche.org returns 200 with curl's own user agent). The Mountaineers Books page for *Staying Alive in Avalanche Terrain* returns 403 to curl (bot block); the drafter opened it with WebFetch; not reopened here, left to the nightly link check. A made-up avtraining.org path returns 404, so its 200s are real pages.
5. **Voice.** "The learner" throughout; no "kid", ages, percentages, points or hype. "Admits adults only" stands in for the CAA's minimum ages without stating a number. "Ski patrol" appears only as the generic job name, as on the Alpine Skiing ladder. No Patrol Family words. Neutral between providers: each rung names the US and Canadian course side by side, and every standard's note ends "Placements are First Rungs' own".
6. **Automation check.** Sound for a reference ladder: forecasts, apps and transceivers help, and the person who chooses terrain, rescues a partner or runs an avalanche program stays. No rung text implies work now done by machines.
7. **Safety.** No can-dos, so no `safety` entries and no new Safety Gate. The scope says First Rungs never teaches avalanche technique and that the backcountry Safety Gate lives at rung 60 of the Alpine Skiing and Snowboarding field ladders, beside the Wilderness Skills rung 60 avalanche line. Every rung's Safety section points there or to the professional's employer program; rung 3 restates in substance (does not add to) the approved gate's minor-supervision terms. Rescue practice "on buried transceivers and packs, never people" matches the field ladders.

## Points checked hardest
- **Rescue placed below Level 1 (kept).** A3's recreational page lists Avalanche Rescue as an eight-hour course "often combined with Level 1 or taught separately", against at least 24 hours for Level 1; AIARE lists no prerequisite for either. Placing the shorter course lower is sensible, and rungs 2 and 3, the AIARE note and the dossier all say the two may be taken in either order. Rung 3's prerequisites list only Awareness, so the order is not enforced.
- **Pro 2, Operations Level 2 and the AIARE instructor course on rung 5 as its upper end (kept).** A3 Pro 2 asks for Pro 1 and two operational seasons after it; AIARE's instructor course asks for PRO 1, the full recreational series and five years of backcountry travel; CAA Operations Level 2 asks for about 100 days of operational work. All are within reach of a highly capable young adult who started early, and they are the honest master level for this skill. What lies past them (AIARE Course Leader, which requires PRO 2; CAA Operations Level 3; A3 Pro AvSAR for incident team leaders; blasting; mountain guide certification) is named in the scope as past the top. A separate rung for Pro 2 was considered: with only one "leader" course per body it would be a thin rung, and the upper-end notes carry the distinction.
- **CAA AvSAR Level 1 at rung 5 (kept).** The CAA page calls it "the first stage" of its Industry Training Program, for snow and avalanche workers responding as first responders or team members, and Operations Level 1 lists it as mandatory. It is a professional course, not a companion rescue course, so rung 5 is right. The A3 Pro AvSAR course (prerequisite Pro Rescue, for team leaders) is correctly left unmapped and past the top; the two share a name but not a level.
- **counts_toward skiing-field 60, snowboarding-field 60, wilderness-skills 60 (kept).** Opened all three rung files. Alpine Skiing 60 and Snowboarding 60 name AIARE 1 and AIARE Avalanche Rescue as credentials and in the gate; Wilderness Skills 60 names "Avalanche Level 1 and Avalanche Rescue (recreation track)" as a credential and in its avalanche Safety line. Rungs 2 and 3 together supply exactly that credential part, and no field rung is met by this skill alone (each also asks for riding or travel skill, a tour plan and trips). Same reading as `docs/reviews/cpr.md` and `docs/reviews/wilderness-first-aid.md`. Rung 4's pointer to Wilderness Skills 90 and its mention of AIARE 2 as an option at Alpine Skiing and Snowboarding 90 match those rungs' text and do not claim to meet them. Rung 5's next links (Search and Rescue 70, Outdoor Leadership and Guiding 70) match those rungs' technician and technical terrain lines.

## Sources opened in review
- A3 Recreational Avalanche Education and Professional Avalanche Education.
- AIARE Recreational Training (`/recprogram/`), Avalanche Rescue, PRO 2, Instructor Training Program.
- Avalanche Canada Training and Companion Rescue Skills; Instructing AST.
- CAA AvSAR Level 1, Avalanche Operations Level 1, Avalanche Operations Level 2.

## Findings, ranked
1. **Close rewording of course outcomes (fixed).** Rung 4's summary followed AIARE 2's four published learning outcomes in order and nearly word for word ("using weather, snow and avalanche observations to choose terrain"); rung 3 followed AIARE 1's outcomes in the same way, less closely; rung 5 opened with A3's own sentence and list ("for those who work in avalanche terrain: ski patrollers, mountain guides, avalanche forecasters, highway..."); the A3 Pro 2 note repeated A3's "for senior professionals and supervisors"; the CAA Operations Level 2 note reworded the CAA's one-line description closely. All five rewritten in First Rungs' own words. The dossier's line "No course outcomes ... are restated" was not true of the draft; it is true now.
2. **Prerequisites stated for all providers that only AIARE sets (fixed).** Rung 2 said rescue "is required before Level 2" and rung 4 said "providers ask for Level 1 and a rescue course first". Avalanche Canada's AST 2 asks for AST 1 and backcountry experience, not Companion Rescue Skills. Both now attribute the rescue requirement to AIARE. Rung 4 keeps `avalanche-rescue` as a prerequisite in its front matter: First Rungs' own order, and the field ladders ask for both.
3. **CAA pathway described wrongly (fixed).** The CAA note called Operations Level 1 "the entry point" and named only the rescue course before it. The CAA says AvSAR Level 1 opens the program, and Operations Level 1 also requires an online Introduction to Avalanche Operations. Note and rung 5 summary corrected.
4. **Pro 1 experience overstated (fixed).** Rung 5 said entry asks for "seasons of relevant experience"; A3 asks for at least one winter season. Now "at least a season".
5. **Refresher interval not in the sources (fixed).** Rung 2 said providers advise "a refresher course every few years"; AIARE says the course is meant to be retaken regularly and Avalanche Canada offers it as a refresher, with no interval. Now "taking the course again from time to time".
6. **AST 1 and AST 2 share one URL (not blocking).** Avalanche Canada's training page holds both; no separate pages exist.
7. **Mountaineers Books link returns 403 to curl (not blocking).** Bot block; opened by the drafter with WebFetch.
8. **Catalog note (no change).** The added notes text is accurate and keeps the original "Safety Gate before any backcountry rung" phrase; the CSV quoting is correct.

## Fixes made in review
- `ladder.yaml`: CAA ITP note (AvSAR Level 1 first; online introduction also required); CAA Operations Level 2 note and A3 Pro 2 note reworded.
- `rungs/avalanche-professional.md`: opening sentence reworded; CAA online introduction added; "at least a season".
- `rungs/recreational-level-2.md`: summary reworded; prerequisites attributed correctly.
- `rungs/recreational-level-1.md`: summary topic list reworded.
- `rungs/avalanche-rescue.md`: AIARE 2 requirement attributed to AIARE; refresher wording.

## Follow-ups
- Add `backcountry-skiing` and `ski-patrol-and-mountain-rescue` to counts_toward when those field ladders are drafted (dossier says so).
- Add `avalanche-safety` to the related_ladders of Alpine Skiing, Snowboarding and Wilderness Skills field ladders in the consolidation pass.
- A3 Pro 2 prerequisites change for the 2027/28 season and Pro Rescue becomes a Pro 2 prerequisite later; nothing on the ladder states them, so no change is due, but a maintainer should recheck the A3 page each season.
- A European or UK reviewer could add the Swiss and European education links as ways to learn (dossier note).
- An avalanche professional (A3 or CAA member) should confirm the five rungs before promotion beyond Draft.

## Web use
No WebSearch or WebFetch. 12 page fetches by curl (A3 x2, AIARE x4, Avalanche Canada x3, CAA x3) and one status pass over all 27 URLs (plus one 404 control).

Ready to merge as Draft once checks pass on the pull request.
