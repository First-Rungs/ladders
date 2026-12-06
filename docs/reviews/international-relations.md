# Review: International Relations 1.0.0 (new field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #510, branch `parallel-07/international-relations`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** The draft sat behind origin/main, so `BASE_REF=origin/main npm run check` first reported the ladders merged on main since (Snorkeling and others) as removed. origin/main was merged in (no conflicts). After the merge and the fixes, `npm test` (196/196), `BASE_REF=origin/main npm run check` (all checks passed) and `node site/build.mjs` (403 ladders) pass. The diff against origin/main touches only allowed files: `ladders/international-relations/`, its dossier, this review, `icons/international-relations.svg`, the ladder's own row in `catalog/catalog.csv`, the regenerated `api/_ladders.js` and the new `ops/parallel-200/wave3-batch-07.md` (ladder 1 of the batch).
2. **Format.** Fourteen rungs (0, 5, 10, 15, 20, 25, 30, then every 10 to 100), 65 can-dos (3/4/4/4/4/5/5/5/5/5/5/5/5/6). Every rung has head, hands and heart, every can-do starts with "Can" and has a mentor check, and IDs follow the pattern. Version 1.0.0, status draft, credits read "First Rungs, founding maintainer (drafted with AI)". Required headings are present. There are no ages, percentages, points, "kid" or "kids", hype words or Patrol Family words.
3. **who_masters.** Present, with three to five habits written as habits that grow, and no fixed-gift words. The drafter's premise was out of date: `catalog/field-traits.csv` now exists on main (O*NET 31.0, PR #489). It still has no row for this field, because the catalog row arrives in this pull request and there is no `catalog/field-interests.csv` row. So `basis: {method: authored}` stays honest. Review ran `tools/who-masters.mjs` locally and threw away the catalog changes. Only four of the eleven listed careers have Work Styles data, and none of the military officer codes do. The provisional row's distinctive styles are Intellectual Curiosity, Tolerance for Ambiguity, Innovation, Social Orientation and Integrity. The habits were brought in line with that row (see fixes).
4. **Sources.** curl to every outside host is refused by the proxy (403, "no rule or network setting allows this host"), so all 21 URLs show unverified in curl. The key pages were opened with the fetch tool:
   - Academic WorldQuest (worldaffairscouncils.org): a team competition for high school students on global affairs, geography, economics, history and cultures. This matches rung 40 and the crosswalk.
   - NSLI-Y (nsliforyouth.org): State Department program for American high school students, with homestays, summer and academic-year programs and a virtual beginner option, in Arabic, Chinese, Korean and Russian. This matches rung 60 and the Safety note's assumptions (an organized program with host families).
   - USIP Gandhi-King Global Academy (usip.org/academy, stored copy): free, self-paced online courses with certificates of completion, covering negotiation, mediation, conflict analysis and nonviolent action. This matches.
   - Citizenship in the World merit badge (scouting.org, stored copy): world and US citizenship, a current event and national interests, international law, trade or world organizations, types of government, and diplomacy, passports and visas. This fits rung 30. The badge's title is cited only as a credential, never as a rung title.
   - AP Comparative Government and Politics (College Board): five units and five practices, as the dossier says.
   - APSIA home page: graduates "trained to lead", on international, multicultural teams, presenting analysis clearly and briefly, across public, private, non-profit and multilateral sectors. This matches the rung-100 anchor, and no wording is reused.
   - **Unverified:** UNA-USA Model UN (the fetch tool is blocked by robots.txt), APSIA career guide, careers.state.gov, CFR Education, Peace Corps educators, National Geographic Education, SDGs, DocsTeach, Civic Online Reasoning, Open to Debate, 4-H programs, NSW peer mediation, NIST AI 100-1 and AP World History. Most are reused from reviewed live ladders, and their claims are modest.
5. **Originality.** The can-dos are written fresh. The concepts overlap with the merit badge, AP CED units and Model UN practice, but no requirement lists or descriptor text are reused.
6. **Calibration.** Anchors are sound. 0 is finding one's own country, 50 is AP Comparative Government plus Model UN resolution work (in line with AP-at-50 on Civics and Government, History and Debate and Rhetoric), and 100 is a top master's graduate in international affairs. 20 (vocabulary, both sides of a past dispute, school pen pal) and 80 (junior diplomat or analyst) fit. The 0 to 30 climb is well stepped, and 5, 15 and 25 are real half-steps. `npm run calibration` flags one drift: Citizenship in the World sits at 30 here, at 40 on Civics and Government, and Citizenship (skill) counts toward Civics 30. The dossier's reasoning holds: on a world-affairs ladder the badge is an introduction, and rung 30 also asks for Model UN work the badge does not. Kept, and noted below.
7. **Neutrality.** Strong. Positions are always assigned, mentor checks judge faithfulness and reasoning and never the view, and examples use settled history or neutral topics. Security studies is analysis only.
8. **Automation.** Good. Source checking at 25 and 40, checking AI summaries and translations at 80, and directing a team's AI use with checks at 90.

## Findings, ranked
1. **who_masters did not follow the field's O*NET evidence (fixed).** "Adjusting to change" (Adaptability) is neither strong nor distinctive for these careers. Integrity, skipped as "generic", is both strong and distinctive here, and the rungs already practise it at 25, 50, 70, 80 and 100. The Empathy habit also used a name of its own, where docs/WHO-MASTERS.md asks for the plain name from `catalog/work-styles.csv`.
2. **Model UN conferences at rungs 50 and 60 had no youth-protection note (fixed).** Rung 30's conference note was not carried to rung 50 (committee work) or rung 60 (chairing at a conference), and the "None for this rung" text at 50 was wrong.
3. **Rung 25 overstated UN limits for the Security Council (fixed).** The can-do offered the Security Council as an example and then asked "what it cannot make countries do". The Council can make binding decisions under Chapter VII, so the can-do now asks where a body's power over countries stops.
4. **Rung 100 example ran past the anchor (fixed).** "Two years after a master's degree" described someone past rung 100. It is now "in a first post after a master's degree".
5. **Duplicate way to learn at rung 5 (fixed).** The same National Geographic search URL was listed as both a website and a video. The website entry is removed, and three distinct kinds remain.
6. **Citizenship in the World calibration drift (not blocking).** 30 here and 40 on Civics and Government. The reasoning is recorded in the dossier, and the Coordinator may want to align Civics in a later pass.
7. **Foreign Service selection at 80 (not blocking).** Many entrants already hold a master's degree, so 80 is the floor of entry, not the typical entrant. The crosswalk's "about this rung" and "proposal" wording is honest enough for a Draft.

## Fixes made
- `ladder.yaml`: the who_masters summary and habits are now Digging deeper, Working without a full answer, Honesty in the work (1.D.3.d, new), Noticing what others need (renamed from "Seeing a question from each side") and Keeping composure. Adjusting to change was dropped. Each habit names its rungs. The basis stays authored.
- `rungs/025.md`: head-1 and its mentor check now ask about the limits of a UN body's power.
- `rungs/050.md` and `rungs/060.md`: conference youth-protection entries are added for `international-relations-50-hands-2` and `international-relations-60-hands-1`, on the rung 30 and Civics and Government 50 pattern.
- `rungs/100.md`: the "What it looks like" example is moved to a first post after the master's degree.
- `rungs/005.md`: the duplicate ways_to_learn entry is removed.
- `docs/dossiers/international-relations.md`: the who_masters paragraph is corrected (field-traits.csv exists, there is no row yet, and the provisional row is recorded), and the conference line covers 30, 50 and 60.
- `CHANGELOG.md`: the field-traits wording is corrected and the review changes are noted.

## Safety Gate
The drafter proposes one gate, at rung 60: exchange or study abroad as a minor, only through an organized program with trained staff, youth-protection rules and host-family screening, with a parent or guardian's permission and government travel advice checked, and never travelling alone to a place the advice says not to visit. Review agrees with holding it and recommends approving it as written. No earlier ladder has an international-travel line, and NSLI-Y-type programs already work this way. The conference entries at 30, 50 and 60 reuse the approved Civics and Government 50 pattern and need no new ruling.

## Ready to merge
Yes, as a Draft, with the rung 60 gate pending as for earlier drafts.
