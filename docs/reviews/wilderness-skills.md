# Review: Wilderness Skills 1.0.0 (field ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #46, branch `ladder/wilderness-skills`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (all pass, after merging main), `node site/build.mjs` all pass.
2. **Format.** Field ladder, rungs 0 to 100 every 10, 11 rung files, 57 can-dos (4 to 6 per rung). Head, hands and heart on every rung; every can-do starts with "Can" and has a mentor check. Plain IDs (`wilderness-skills-50-hands-1`), right for a field ladder with no skill ladder of the same name. No ages, percentages, points, "children" or borrowed brand words. Version 1.0.0 is right for a first release; founding maintainer credit matches the other ladders. No kid data.
3. **First Aid prerequisites: exact.** First Aid is on main with slugs `call-for-help`, `everyday-first-aid`, `certified-first-aid-cpr-aed`, `wilderness-first-aid`. Rung 30 needs `everyday-first-aid`, rung 50 `certified-first-aid-cpr-aed`, rung 60 `wilderness-first-aid`. All three match, and `builds_on: [first-aid]` is set.
4. **Links.** All URLs are https. 200 by curl: UIMLA, Mountain Training, AMGA, NPS (three pages), NWS lightning PDF, First Class PDF, NOAA, Orienteering USA, WTA, CalTopo, all YouTube channels. scouting.org, nols.edu, lnt.org, cdc.gov, avalanche.org, philmontscoutranch.org and wildmed.com answer 403 to scripts; the lnt.org, nols.edu and avalanche.org pages cited for claims opened in a browser fetch. Open Library work pages timed out from this runner and could not be fetched; the nightly link check should confirm the four book IDs point at the named titles.
5. **Originality.** Can-dos, summaries and bodies are First Rungs' own words. No merit badge requirement text or course descriptor is copied.

## Points checked hardest
- **WFA at 60, not 50: agree.** Rung 50 still has a qualified adult on every trip and asks for a certified first aid and CPR card. Rung 60 is the first adult-free rung, so the wilderness card belongs there. WMA's minimum student age is 16, which also puts it with older teens.
- **Mountain Leader at 80: agree.** Mountain Training's page: minimum age 18, 40 quality mountain days across three regions, at least 8 camping nights including 4 wild camps, a two-day first aid certificate, six days of training and a five-day assessment with a three-day expedition. Mountain Training gives an average of 3.3 years from training to passing assessment. Leading groups on multi-day trips for an organization at 80 is the right fit. (Mountain Training's page does not say "summer"; it lists the Winter Mountain Leader separately, so the dossier's "summer conditions" is a fair reading.)
- **International Mountain Leader and NOLS Instructor Course at 100: credible, not past 100.** UIMLA: IMLs lead groups in mountains worldwide where alpinism skills are not needed, including on snowshoes and high-altitude treks, but not on glaciers or permanent snow, or where a rope is planned. That matches the scope line exactly. NOLS: Instructor Course entry from 21, with a WFR of at least 70 hours (WFA not accepted), expedition experience and a record of leading groups; NOLS says the role is "not entry-level". Both are within reach of a highly capable 24-year-old who started early, and both are where an outdoor career starts, not where it peaks. That is the right master bar. Directing a school and the greater ranges are rightly kept in the Beyond 100 note. One small tension: `wilderness-skills-100-head-1` (risk plan for a whole program, with staff training) leans toward program director; a senior field instructor does write and defend these, so it stays, but an expert reviewer should look at it.
- **AMGA SPI not required: confirmed.** It is listed in the ladder's crosswalk with a "Not required" note and does not appear in the rung 100 credentials. Rope work goes to Climbing.
- **Scope boundary with `outdoor-leadership-and-guiding` (catalog row: field, Outdoors & movement): workable, with real overlap at 70 to 100.** This ladder covers leading non-technical wilderness trips and training those leaders. The scope sends clients, business and technical guide certifications to Outdoor Leadership and Guiding. When that ladder is drafted, its drafter should map rungs 70 to 100 here as shared ground and not write them again, and should cover the parts this ladder leaves out: program administration, client care and business, and leading across disciplines. Rung 70's safety entry mentions "paying clients"; it is a duty-of-care line and fine as it is.
- **Fire: confirmed stoves only.** No can-do asks for an open fire. The scope, the rung 30 stove safety entry and the dossier say so, and the Wilderness Survival merit badge's fire requirement is noted as not mirrored.
- **Leave No Trace citation: accurate.** lnt.org/7-principles has the seven principles in plain wording; principle 5 says to use a stove when you can and keep fires small, contained and legal. The NPS article (rung 0 ways to learn) gives the formal names, from Plan Ahead and Prepare to Be Considerate of Other Visitors, and credits the Leave No Trace Center for Outdoor Ethics. lnt.org/why/7-principles still refuses fetches. The instructor levels are right: Level 1 (formerly Trainer) is two days and teaches skills courses and workshops; Level 2 (formerly Master Educator) is a five-day field course and teaches Level 1 courses. NOLS Outdoor Educator graduates do earn the Level 2 certificate (minimum age 21).
- **Other sources.** NOLS WFR: 80 hours, two years, for guides, SAR, outdoor educators and trip leaders (confirmed). avalanche.org recreation track: Awareness, Level 1 and Avalanche Rescue, Level 2; the professional track is separate (confirmed).
- **Weather, water and navigation safety at every rung where relevant.** Rung 0: water, cliffs, the whistle. 10: heat, cold, water to drink, the way back. 20: adult on overnights, water treatment. 30 (fixed): weather turnaround and safe navigation practice added next to the stove entry. 40: overnights, emergency plan, hypothermia, and (fixed) water treatment limits. 50: lightning. 60: Safety Gate, avalanche, stream crossings, and (fixed) winter cold and carbon monoxide. 70 to 100: duty of care, medical scope, search and rescue, avalanche terrain for leaders, desert and canyon hazards, staying within your qualifications.

## Safety Gate (rung 60): the review's recommendation
The drafter recommends (b): hold the WFA card and have led a rung-50 trip before the first adult-free overnight. I agree, with three additions: a party of at least three; a way to call for help that works there (a satellite messenger where phones have no signal); and the first snow camp and first off-trail travel in fog or dark done with a qualified adult first. I added the snow-camp line as a safety entry, since it is a plain safety step. The party size and the messenger change the gate, so they wait on Jordan's ruling in `ops/FOR-JORDAN.md`.

## Findings, ranked
1. **Rung 60 winter camping had no safety entry (fixed).** Added cold injury and carbon monoxide, with the first snow camps done with a qualified adult.
2. **Rung 30 weather and navigation can-dos had no safety entry (fixed).** Added a turnaround and lightning pointer, and safe practice with clear boundaries and a whistle.
3. **Rung 40 water treatment limits (fixed).** Added that treatment does not remove chemicals or toxic algae.
4. **NOLS Instructor Course note (fixed).** The crosswalk now says entry is from 21 and that NOLS calls it not an entry-level role, which supports the 100 placement.
5. **Leave No Trace source note (fixed).** `used_for` now names principle 5 and what it says about stoves and fires.
6. **Open Library IDs not confirmed (open, not blocking).** For the nightly link check.
7. **Rung 60 credentials show the standard "proposals… readiness, not requirement" line, though WFA is required there (minor, not changed).** The site build adds that line to every rung. The crosswalk note and the prerequisites make clear WFA is required. Worth a build tweak later so required credentials are shown differently.
8. **Spelling (minor).** "recognise", "practise"; no house rule yet; leave for Brand.

## Fixes made
- `ladders/wilderness-skills/rungs/030.md`, `040.md`, `060.md`: safety entries added (front matter and Safety section).
- `ladders/wilderness-skills/ladder.yaml`: NOLS Instructor Course note; Leave No Trace `used_for`.
- `ops/FOR-JORDAN.md`: review's recommendation added to the Wilderness Skills Safety Gate; all entries kept.
- `ops/LOG.md`, `ops/QUEUE.md`: verdict recorded.

## Ready to merge
Yes, as a Draft. The rung 60 Safety Gate waits on Jordan, as the other gates do, and does not block merging a draft. Status stays `draft` until an experienced outdoor leader (for example a NOLS instructor or a Mountain Leader) reviews it.
