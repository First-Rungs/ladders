# Review: Electrical Trade 1.0.0 (field ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #43, branch `ladder/electrical-trade`.

**Verdict: PASS WITH FIXES** (as a draft). One ruling is open on where rung 100 sits; this review recommends holding the merge until Jordan rules, so rung 100's can-dos and IDs are not set twice.

## Checks
1. **Build and tests.** `npm ci`, `npm test` (42 pass, 0 fail), `node tools/check.mjs` (all pass, after merging main), `node site/build.mjs` (18 ladders) all pass.
2. **Format.** 12 rungs (0 to 100 by tens plus 45), 57 can-dos, 4 to 6 per rung, head, hands and heart on every rung. IDs follow `electrical-trade-<rung>-<facet>-<n>` (plain name; no skill ladder holds it). Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "children" or borrowed brand words in rung text. Version 1.0.0 is right for a first release. Founding maintainer credit matches the other ladders.
3. **Links.** All rung and ladder URLs resolve (200) or refuse scripted requests with 403 as on earlier reviews (scouting.org, osha.gov, dol.gov, esfi.org, skillsusa.org, commerce.utah.gov, ibewlocal26.org); the DOL fact sheet, Utah licensing page and Electricity merit badge page all opened in a browser fetch. Open Library was unreachable from this session (proxy dropped the connection), as on earlier reviews; the book IDs were not re-checked.
4. **Originality.** Can-dos, summaries and bodies are First Rungs' own words. No merit badge, NCCER, SkillsUSA, NEC or NFPA 70E text is reused.

## Points checked hardest
- **No live-wiring procedure anywhere: confirmed.** No can-do or page says how to work on, test or touch an energized conductor. Every hands can-do from 45 up says de-energized, locked out, on a training rig, or under a journeyperson, and safety entries repeat that a qualified person de-energizes and locks out.
- **Rungs 0 to 40 battery, low-voltage or unpowered board only: confirmed, with one tightening.** Rung 30's room-mapping can-do had the learner touching breaker handles on the home panel (cover on, adult present). It is low risk and the Electricity merit badge asks for the same map, but it was the one place below 45 where a kid operated building power equipment. Fixed: the adult switches the breakers and the learner watches which lights and plug-in lamps go dark and records the map; the rung 30 heart can-do now has the kid tell an adult about a tripped breaker and leave resetting to them. Rung 40's practice board is "never plugged in, connected or energized", and its heart can-do is saying no to real outlet work.
- **Mains Safety Gate at 45: well framed.** Signed by a licensed electrician or electrical instructor; covers lockout/tagout and who decides a circuit is dead, youth-labor limits, PPE and stop-work. OSHA 10 is evidence but does not open the gate alone. The FOR-JORDAN entry has three concrete options and a recommendation (a); this review agrees with (a).
- **NFPA 70E energized work named, not taught, at 80: confirmed.** `electrical-trade-80-hands-2` names testing as a task for a person the employer has made qualified under NFPA 70E with a journeyperson in charge; its safety entry says "This ladder names the task; it does not teach the procedure." Rung 70 asks the learner to explain when work counts as energized and why de-energizing is the default, which is knowledge, not procedure.
- **Both merit badges at 30: sound.** The Electricity badge's topics (home safety, overloads, fuses and breakers, a room's wiring diagram to its breakers, reading the meter and bill, two small builds) and the Electronics badge's (schematics, soldering, Ohm's law, meters) match rungs 20 to 30, with 30 as the finishing rung. Kept as proposals.
- **Journeyman license at 90 and 100 = licensed journeyperson leading installs and mentoring: as drafted.** But see the ruling below.
- **Youth labor law (DOL Fact Sheet #43): one fix.** Rung 45's safety text said the apprentice or student-learner exemption could open lifts and hoists, power saws, roofing and trenching. Fact Sheet #43 lists the limited exemption for HOs 5, 8, 10, 12, 14, 16 and 17 only: power saws (HO 14), roofing (HO 16) and trenching (HO 17) yes, power-driven hoisting (HO 7) no. Fixed. The dossier already had this right. Under-16 workers barred from most construction work: accurate.
- **NFPA cited by name only: confirmed, now with official links.** The draft cited NFPA's codes list page because the drafter could not open the 70 and 70E pages. This review reached them: the source entry is split into NFPA 70 (`https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70`) and NFPA 70E (`https://www.nfpa.org/codes-and-standards/nfpa-70e-standard-development/70e`), and the "free read-only access" ways-to-learn entries now point to NFPA's free-access page (`https://www.nfpa.org/for-professionals/codes-and-standards/list-of-codes-and-standards/free-access`), which is what the title promised. Nothing is quoted.

## The ruling on rung 100
**What the packet says, exactly:** "100 = master level: what a highly capable 24-year-old can do — master's-degree depth in knowledge fields, master-craftsperson (master's license) skill in the trades." The catalog note for Carpentry also says "calibrate 100 = master carpenter/contractor", and the queue item for this ladder names only the ladder (the journeyperson definition came from the drafting run's brief, not the queue).

**So journeyperson-at-100 does contradict the packet.** The draft justified it by saying a master license is out of reach for nearly anyone at the top of the scale. That is too strong. Utah's licensing page gives three routes to sit the master exam: 8,000 hours as a licensed journeyman; an Associate Degree in Applied Science plus 4,000 hours as a licensed journeyman; or an ABET-accredited electrical engineering degree plus 2,000 apprentice hours. A highly capable person who starts an apprenticeship right after high school, finishes the journeyman requirements (four-year apprenticeship education plus 6,000 apprentice hours) and earns the associate degree can reach the master exam about two working years later, near the top of the scale.

**Recommendation: option B** (follow the packet). 100 = master-license skill, holding or ready for a master license by the fastest lawful route, plus leading installs and mentoring; journeyman license and working alone move to about 80 to 90; apprenticeship years compress into 50 to 80. That is a rework of rungs 60 to 100 by the Ladder Factory, not a reviewer fix. Hold the merge until Jordan rules: if he picks A, merge as is; if B, rework then merge, so rung 100's IDs are only ever set once. The FOR-JORDAN entry has been rewritten with the corrected facts and this recommendation.

## Findings, ranked
1. **Rung 100 placement contradicts the packet, and the draft's reason was overstated (ruling; FOR-JORDAN corrected).** See above. Scope note in ladder.yaml and the dossier also corrected.
2. **Kid operating home breakers at rung 30 (fixed).** Adult switches them; text, safety entry, "What it looks like" and the FOR-JORDAN gate entry updated.
3. **Youth-labor exemption overstated at rung 45 (fixed).** HO 7 has no apprentice or student-learner exemption.
4. **NFPA cited through a list page (fixed).** Official NFPA 70 and 70E pages and the free-access page linked.
5. **Rung 80 energized-testing can-do (kept).** It names the task and defers to the employer's NFPA 70E program; option (b) in the gate entry lets Jordan drop it.
6. **SkillsUSA cited through a school's posted copy of the contest sheet (minor, kept).** The official page refuses scripted fetches; an expert reviewer should confirm the current standard.
7. **Merge with main (done).** LOG conflict resolved keeping both sides; FOR-JORDAN has no conflict markers and every main entry is kept.

## Fixes made
- `ladders/electrical-trade/rungs/030.md`: hands-2, heart-1, safety entry and body.
- `ladders/electrical-trade/rungs/045.md`: youth-labor safety text.
- `ladders/electrical-trade/rungs/050.md`, `070.md`, `080.md`, `090.md`, `100.md`: NFPA free-access URL.
- `ladders/electrical-trade/ladder.yaml`: NFPA sources split and linked; placement note corrected.
- `ladders/electrical-trade/CHANGELOG.md`, `docs/dossiers/electrical-trade.md`: matching notes.
- `ops/FOR-JORDAN.md`, `ops/LOG.md`, `ops/QUEUE.md`: ruling corrected, verdict recorded.

## Ready to merge
As a draft, yes once the rung-100 ruling is made (recommended hold). The mains Safety Gate waits on Jordan as with other ladders and does not by itself block a draft merge. Status stays `draft` until a licensed electrician or electrical instructor reviews it.
