# Review: Wind Turbine Technology 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/wind-turbine-technology`, 25 Dec 2026. Queue item C44, catalog priority 3, coverage gap rank 17, Trades & making. Also covers the Energy Systems 1.0.2, Electrical Trade 1.0.2, Industrial Maintenance 1.0.1 and Power Line Work 1.0.1 patches.

**Verdict: PASS WITH FIXES** (one sentence in the held turbine service gate contradicted the rungs it is applied to; it is corrected. The four held Safety Gates and their counts in `ops/FOR-JORDAN.md` are unchanged.)

## Checks

- `npm test`: 424 of 424 pass on the draft. Rerun after the fix: see the last line of this section.
- `npm run check`: all checks passed before and after the fix (687 ladders; 48 field ladders still have no first-job marker, not this one).
- `node site/build.mjs`: built 687 ladders and 5,621 rung pages, before and after the fix. GitHub answered 401 to the adopt counts request, so they were skipped.
- `node tools/internal-links.mjs`: 415,048 links on 8,902 pages, none broken. `node tools/outbound.mjs`: no third-party requests. `node tools/page-weight.mjs`: 8,902 pages within their limits. All four ran before and after the fix.
- Links: all 47 distinct addresses in the ladder folder were requested with a browser user agent. 44 answered 200. Skills England's two pages answer 405 to a HEAD request and 200 to GET. The IHK Bodensee-Oberschwaben page answers 403 to a bare request and 200 with ordinary browser Accept headers (the page title is "Industriemeister/-in Mechatronik"), so it refuses bots and is not broken. The two Pearson pages load a script-built page whose content was not checked.
- `npm test` after the fix: 424 of 424 pass.

## Points checked hardest

1. **100 is master level.** No wind master title exists; 100 follows the Industriemeister, as Industrial Maintenance and Mechatronics do, with DTU's MSc for the depth of knowledge. Rung 100 asks for whole-site commissioning, repowering or major repair from plan and cost to records, faults on unfamiliar turbine types, procedures proved in the field and training lead technicians. That is master-craftsperson breadth, not a senior technician's.
2. **Calibration against the neighbours.** First job at 50, completed registered apprenticeship at 70, lead at 80, site or foreman at 90 and a German master at 100 match Industrial Maintenance, Power Line Work and Solar Installation. The ruled 70 to 80 band for a base license is respected (wind has no state license; the apprenticeship sits at 70). Rung 45 puts the training tower before the first paid work, as Electrical Trade and Solar Installation use a 45.
3. **Step sizes.** 0 to 40 move from noticing wind to a school energy lab in even steps; 45 is a short gate rung; 50 to 60 is the two-year program or first apprenticeship years; 60 to 70 is the rest of a two-to-three-year apprenticeship, the largest step, as on the neighbours; 70, 80, 90 and 100 each add one clear layer (journey level, team lead and high voltage, site, master). No flat stretch.
4. **First job.** Rung 50, `credential`, with three roles that read after "a" or "an". GWO's own page says Basic Technical Training prepares people for supervised basic tasks, and the rung 50 can-dos are exactly that, inside the lead technician's isolation. O*NET's job zone 3 is consistent. Sources were opened by this review (O*NET, GWO entry-level and BTT pages, the work process schedule).
5. **Credentials.** RAPIDS 2000CB work process schedule read: 2 to 3 years, competency-based, commissioning and major component work, as the crosswalk says. GWO BTT and BST pages read. Skills England's ST0154 occupation page read: the wind option exists and asks the technician to locate and rectify faults on wind turbine plant. Placements are plausible; an associate degree at 60, above the first job at 50, matches Solar Installation.
6. **Can-dos.** All 62 start with "Can", are yes/no observable and have one mentor check. Head, hands and heart are on every rung; heart can-dos are conduct a mentor can see (reporting dropped objects, refusing a shortcut, standing a site down). No ages, percentages or points in rung text; "the learner" throughout; no "kid" or "kids". Rung 0 is "Before the first wind-powered model", which rung 10 achieves; rung 100 is "Leads turbine service and commissioning" (five words).
7. **Originality.** A six-word overlap check of the ladder against the saved text of six sources (O*NET 49-9081.00, GWO Basic Technical Training, GWO Basic Safety Training, GWO entry-level framework, Skills England OCC0154G, the RAPIDS 2000CB work process schedule) found only titles and codes. Read side by side, 70-head-2's commissioning list (fluid levels, terminations, first start and running in) is the closest echo of the schedule's commissioning competencies, but it is a list of technical step names in different words; 70-hands-1 shares only part names with O*NET's first task. No copying or close rewording.
8. **Automation check.** 60-head-2 (SCADA trends as a starting point for checks in the turbine), 80-head-1 (judging condition-monitoring, analytics and drone or crawler reports), 90-head-2 (fleet root cause from records), 90-hands-2 (testing new tools, robots and drone services against hand checks) and 100-head-2 (judging new turbines and monitoring systems) put the learner in the place of the person who directs, judges and improves the tools.
9. **Neutrality.** No borrowed idiom (the only "mission" hits are in "commissioning"), no hype words, no supporter named, in the new and changed files.
10. **Safety.** Every entry has a tier. Gates sit only on hands can-dos with real risk (model blades, hand tools, bench supply, shop, training tower, crew work, lockout, energized work, rope access, lifts). The two parent notes on drone inspection fit the note tier: the learner judges results and does not fly. Rungs 0 to 40 never go near a real turbine, and rung 50 is adults only, with Order 7 cited. The five reused gates were compared with their named sources' wording by the counts in the draft's own FOR-JORDAN line; each adds only a closing sentence.
11. **`ops/FOR-JORDAN.md`.** `git diff main` shows one added line and no other item changed. It is a concrete question with options (a) to (c) and a recommendation (a). Its counts are right: four gates on eight can-dos (45 and 50, both hands; 60-hands-1 and 60-hands-3; 70, both hands), four more that apply them (80-hands-1, 80-hands-2, 90-hands-1, 100-hands-1), five reused gates and two notes.
12. **Icon.** `icons/wind-turbine-technology.svg` (already in the repository and in `brand/ICON-MAP.csv`) was rendered at 64 and 24 px beside Energy Systems, Power Line Work and Solar Installation: 48 by 48 canvas, ink stroke 2.25 with round caps and joins, no fills, the three blades as the one green idea, `<title>` with the ladder name. It reads at 24 px and is not confused with its neighbours.
13. **Companion rows.** The catalog and coverage changes touch only this field's rows and its new career. The four neighbour patches change only scope wording, each with a version bump and a CHANGELOG entry and no can-do changed. `field-traits.csv` lists the same five careers as `who_masters.basis`.

## Fixes made

1. **Turbine service gate (60-hands-1, 60-hands-3, 80-hands-1, 90-hands-1).** The gate said "Electrical work at this rung is on de-energized circuits only; energized testing waits for rung 70." Applied word for word at 80 and 90, where 80-hands-2 switches high voltage and tests energized as an authorized person, it contradicted the rung. It now reads "Electrical work under this gate is on de-energized circuits only; energized testing and switching fall under the rung 70 gate." The meaning at 60 is unchanged and the FOR-JORDAN summary ("de-energized electrical work only") stays true.

## Findings left open

- **100-hands-2** ("prove them in the field") and **90-hands-2** (checks by hand on the site) carry no gate, though proving a procedure or checking a tool means working in a turbine. 100-hands-1 and 90-hands-1 are gated on the same rungs. A maintainer may apply the turbine service gate to both, with a closing sentence, at the next patch; that would make six can-dos that apply the gates, and the FOR-JORDAN line would need the new count.
- **who_masters order.** The method says to lead with a habit from `distinctive`; the block leads with Following through (strongest overall) and puts Thinking before acting (Cautiousness, the most distinctive at +0.61) third. Not wrong under "strongest first", but a reorder would follow docs/WHO-MASTERS.md more closely.
- The `workforce_entry` source titled "Entry Level Wind Technician Framework; ACP guidelines ... (news, 4 Oct 2023)" links the framework page; the news item has its own address in `sources`. A maintainer may split the title.
- The dossier says every address answered 200 to curl; Skills England (405 to HEAD) and IHK (403 without browser headers) do not to a bare request. They load in a browser.
- As the dossier says, rotor locks, accumulator discharge, hub confined-space practice, weather limits, offshore transfer and rope access lines rest on general trade knowledge. A lead wind technician and a GWO training provider should check them first.
- `gaps.csv`, `GAPS.md` and the coverage totals still show this field as planned until they are next regenerated.

## Not verified

- GWO's Advanced Rescue, Blade Repair, High Voltage, Slinger Signaller and Instructor standards were checked for loading only.
- NFPA 70E, 29 CFR 1910.146 and 1910.269, the Industriemeister regulation and the Servicemonteur regulation were not read.
- The ways to learn were checked for loading only, not read.

## Web use

Six page or file reads for originality and credential checks (O*NET 49-9081.00, GWO Basic Technical Training, GWO entry-level framework, Skills England OCC0154G, the RAPIDS 2000CB work process schedule, GWO Basic Safety Training), no searches, plus one status request for each of the ladder's 47 addresses (with GET retries for three, and two title checks of the Pearson pages and one of the IHK page).
