# Review: Civics and Government 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/civics-and-government`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (all 297 ladders pass), `node site/build.mjs` (297 ladders, 2310 rung pages), before and after fixes. `api/_ladders.js` unchanged. Only allowed files touched: `ladders/civics-and-government/`, `docs/dossiers/civics-and-government.md`, `icons/civics-and-government.svg`, and this review.
2. **Format.** Fourteen rungs (0, 5, 10, 15, 20, 25, 30, then every ten to 100), 3 to 6 can-dos per rung, head, hands and heart on every rung, IDs `civics-and-government-<rung>-<facet>-<n>`, every can-do starts "Can" with a mentor check mirrored in "How a mentor checks it". Prerequisite and next chains are continuous. No counts_toward (field ladder); Citizenship and Running a Meeting are drafted next in this batch.
3. **Sources (fetch tool; curl refused by the proxy).** Opened: NASPAA 2024 standards document and official standards page, College Board AP US Government course page, Center for Civic Education We the People, USCIS study page, Junior State of America site, the three Scouting America citizenship merit badge pages, The Congressional Award. Not reopened here (unverified in this review; reused from reviewed live ladders or opened by the drafter): iCivics, CIRCLE, USA.gov, Vote.gov, Close Up, Khan Academy, Checkology, Civic Online Reasoning, DocsTeach, National Archives, Open to Debate, UNA-USA Model UN, 4-H links.
4. **Originality.** Can-dos and pages are First Rungs' own wording. No merit badge, NASPAA, College Board or USCIS text reused; no merit badge title presented as First Rungs' own.
5. **Calibration.** 100 = top MPA or MPP graduate early in a strong career, matching History, Leadership, Debate and Rhetoric and Journalism (master's level at 100). 50 = AP plus a structured civic simulation, like AP-level work at the middle of History and Debate. 70 = strong bachelor's graduate or junior legislative or agency staff. Spacing is even.
6. **Safety.** No Safety Gate needed; approved youth-protection patterns cover online privacy (20, 25, 30), accompanied attendance at meetings and court (25), adult-supervised volunteering (10, 30), chaperoned overnight programs (50), public records and poll-worker law (60), and protests.
7. **Voice.** "The learner" throughout; no kid words, Patrol Family idiom, hype, ages, percentages, points or dated plans.
8. **Automation check.** Sound: 90 corrects AI-drafted bill and comment summaries; 30 and 40 check claims before sharing; judgement, cross-party briefing and fair public process stay human.

## Points checked hardest
- **Political neutrality.** Read every can-do, example and mentor check. No party, ideology, candidate, cause or position is favoured or used as a loaded example; examples are bus routes, library hours, park hours, a permit system, water rights, a youth job program. Mentor checks on the message (30), essay (50), comment (60) and memo (70) say to judge accuracy, fairness and conduct, never the side; the voting check says never ask how anyone voted. Protest is never required and the note applies to every cause. Tightened (finding 2): "both sides" and "both parties" assumed a two-sided, two-party frame; the rung 30 message and rung 50 essay could be read as requiring the learner to state a personal position.
- **Merit badges.** "Citizenship in Society" appears nowhere. Community and Nation at 30, World at 40: confirmed against the Scouting America pages (Community: attend a council, school board or court session, a local issue, work with a local charity; Nation: Constitution, branches and checks, founding documents, writing to a member of Congress; World: government types, international law or organizations, diplomacy). Placements fit.
- **Top anchor.** NASPAA's official standards page names the 2024 Standards as current (adopted 2009, last amended 2023); Standard 5 has five universal competency domains (leading and managing, the policy process, critical reasoning with evidence, a public service perspective, communicating with a diverse public). Rung 100's six can-dos map onto these without copied text.
- **Program facts.** Junior State of America: site confirms closing effective 31 Aug 2024; not cited. House page program (ended 2011): not cited. AP US Government: five units and five skills as the dossier says. We the People: elementary, middle and high school levels with simulated congressional hearings; confirmed. USCIS page: 100-question pool, up to 10 asked (rung text states no numbers). Congressional Award: four areas confirmed; placed at 60 as a service signal only, which is honest.
- **Icon.** Dome with a bare spire (no flag), a green check in the dome, columns and steps. Distinct from Heritage & history (pediment temple) and Running a Meeting (people at a table). One green idea; follows ICONS.md.

## Findings, ranked
1. **Rung 50 safety entry on the wrong can-do (fixed).** The chaperone and overnight-program entry pointed at `50-hands-2` (the essay); moved to `50-hands-1` (the civic simulation).
2. **Neutrality framing (fixed).** Rung 20 heart can-do and summary now ask for each side of a question ("there are often more than two"); "both parties" examples at 80, 90 and 100 now read "of different parties", "every party on the committee", "across parties"; rung 30 message may ask for information instead of taking a position; rung 50 essay is "from an assigned or chosen side".
3. **Voting can-do excluded non-eligible learners (fixed).** Rung 60 now lets a learner not yet eligible (including non-citizens) work from a sample ballot; mentor check adds "or would vote"; evidence updated.
4. **USCIS test version (minor, noted).** USCIS has a revised 2025 civics test; the stored copy of the study page did not say which version it describes. The crosswalk states no numbers; dossier note added.
5. **4-H Service source not opened (minor, open).** Reflected only through the generic 4-H programs link, as the dossier says.

## Fixes made
- `ladders/civics-and-government/rungs/020.md`, `030.md`, `050.md`, `060.md`, `080.md`, `090.md`, `100.md`: findings 1 to 3.
- `docs/dossiers/civics-and-government.md`: neutrality changes and USCIS version note.

## Ready to merge
Yes, as a Draft. No Safety Gate; nothing for Jordan's Safety Gate list. Nothing open for the Coordinator beyond the 4-H Service source.
