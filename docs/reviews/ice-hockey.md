# Review: Ice Hockey 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/ice-hockey`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (296 ladders, all checks passed) and `node site/build.mjs` (296 ladders, 2305 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/ice-hockey/`, `docs/dossiers/ice-hockey.md`, `icons/ice-hockey.svg` and this review.
2. **Format.** Fourteen rungs (0, 5, 10, 15, 20, 25, 30, then by tens to 100), 72 can-dos, four to six per rung, head, hands and heart on every rung. IDs follow `ice-hockey-<rung>-<facet>-<n>`; the plain id is right (the skill ladder is `hockey-skills`). Every can-do starts with "Can", is yes/no observable and has a mentor check repeated in the body. Required headings, safety, credentials and three or more kinds of ways to learn on every page. Version 1.0.0, status draft, credit to First Rungs. No ages, numeric targets, "kid(s)", Patrol Family idiom, hype, exclamation marks, dates or named advisers in rung text; years appear only inside source URLs, which cannot be changed (precedent on live ladders).
3. **Sources.** Opened with WebFetch or WebSearch:
   - USA Hockey Coaching Education Program overview: Level 1 for every new coach, Levels 2 and 3 in the second and third years, Level 3 valid two seasons, Level 4 for coaches of national tournament teams and no further clinics after it, an age-specific online module for every coach. Level 5 and a minimum coaching age are not on it. Confirmed as the ladder uses it.
   - USA Hockey news article on neck laceration protectors: required of youth, girls', high school and junior players in all games and practices, and of on-ice officials who are minors; recommended for adults. This contradicts the dossier's "First Rungs' advice" (finding 1).
   - NFHS rules comparison chart (NCAA, NFHS, USA Hockey): penalties for a missing neck laceration protector under NFHS and USA Hockey rules; coloured mouthguard required; USA Hockey's body-check definition centred on gaining the puck. Supports the gear lines and rung 25.
   - USA Hockey officiating program page: Levels 1 to 4, Level 1 the entry level, online modules at 2 to 4, SafeSport and screening by age; no per-level game list. Used for the new crosswalk entry.
   - USA Hockey rule-change page, current casebook (first 100,000 characters), 2025-26 rule-change PDF, board minutes and online rulebook rule 604 pages: none states the classification where body checking begins; the rulebook site returns metadata only. 15U **not confirmed**.
   - Previously checked (cited on live ladders): Learn to Skate USA, Minnesota DNR ice thickness, Red Cross first aid and channel, SafeSport locker-room guide, HealthyChildren.org, CDC guidelines.
   - Unverified this review: the older rulebook PDF (`forms/cx/usah-rulebook.pdf`), the Declaration of Player Safety PDF and the competitive contact article (the drafter opened them; the dossier says what each holds).
4. **Originality.** Rung text is First Rungs' own. USA Hockey, NFHS and Hockey Canada appear as labels and level names; no rule text, ADM wording or CEP descriptor is copied; no program name is presented as First Rungs' own.

## Points checked hardest
- **Puck-skills strand at 10 to 30: coherent, with two conditions for `hockey-skills`.** The strand is 10 hands-2/3/4, 15 hands-2/3/4, 20 hands-2/3, 25 hands-2/3 and 30 hands-2/3, separate from skating (hands-1 lines), rules and conduct; that matches the one-strand precedent (Tumbling, Yoga, Map and Compass). Scope now names puck protection in the strand, as the dossier does. Conditions: (a) the 15, 20 and 30 puck can-dos are proved in games or scrimmage ("one shift in a game", "rushes in a game or scrimmage", "shots on goal in a game"), so the skill ladder's top rung must include game or scrimmage use if it is to count toward 30; otherwise it should count toward 20 or 25. (b) 15 hands-4, 25 hands-3 and 30 hands-3 carry a goaltender alternative; the skill ladder may be skater-only, and that is fine under the one-strand precedent, but it should say so.
- **100: sound.** A key role in a top professional league or the senior national team, season after season, game understanding at that depth, judging video and analytics by what they miss, running a high-level clinic. Medals, long careers, head coaching and top officiating sit beyond 100. Matches wave-two note 4 and Martial Arts' shape.
- **Coaching placements: plausible.** CEP Levels 1 to 4 at 50 to 80 are time-in-role credentials (year 1, 2, 3, then national tournament teams), not skill tests; the notes say "about this rung" and "proposal". Level 5 past 100 until confirmed is honest. Rung 50's helper never coaches alone and is never counted as the adult.
- **Officiating: was missing a placement (fixed).** Wave-two note 4 asks where officiating grades sit; the draft only had a rung 50 can-do. Now: Level 1 crosswalked at 50, Levels 2 and 3 around 60 to 70 and Level 4 around 80 in the scope, top professional and IIHF officiating past 100, all marked as proposals.
- **Neck laceration protector: a rule, not advice (fixed).** The rung 0 and 5 safety lines listed it beside the HECC helmet without saying who requires it, and the dossier called it First Rungs' advice. It is a USA Hockey requirement for every youth, girls', high school and junior player and an NFHS requirement; the rung pages and the rung 40 gate now say so, and the USA Hockey article is a source.
- **Body checking gate at 40.** Right rung: after 25's competitive contact and 30's full season, and at the high school and travel stage. It names the rule, not a classification, which stays correct across rule cycles and leagues; the girls' and women's ban and local-body bar are stated; a certified coach decides readiness; banned hits, concussion clearance and parent notice are there. It follows the Climbing belay-check pattern (certified sign-off before the first partner-risk activity; a parent's word not enough). 15U could not be confirmed; kept as an open question.
- **Low rungs.** 0 and 5 are welcoming (borrowed gear, falling and getting up, a whistle) and every step to 30 is real. Shots only in coach-run drills (10, 15), outdoor ice only maintained or adult-checked (10), concussion removal at 20.
- **Automation check.** Video, tracking and analytics judged at 50, 80, 100. Sound.

## Findings, ranked
1. **Neck laceration protector presented without its rule, and called First Rungs' advice in the dossier, though USA Hockey and NFHS require it (fixed).**
2. **No officiating placement (wave-two note 4) (fixed: crosswalk at 50, scope placements, source added).**
3. **Body checking start classification (15U) unconfirmed** by the drafter and by review. Open question; the gate works without it.
4. **Strand coherence depends on the skill ladder** reaching game use and saying whether it covers goaltenders. Follow-up for the `hockey-skills` drafter.
5. **Three sources unverified this review** (older rulebook PDF, Declaration PDF, competitive contact article). Not blocking.

## Fixes made
- `ladders/ice-hockey/rungs/000.md`, `005.md`: safety lines (front matter and body) say USA Hockey and NFHS require the neck laceration protector.
- `ladders/ice-hockey/rungs/040.md`: the gate's gear line says the listed gear is required of youth and high school players.
- `ladders/ice-hockey/ladder.yaml`: scope adds puck protection to the strand, the neck protector and officiating placements; crosswalk adds USA Hockey Officiating Level 1 at 50; sources add the neck protector article and the officiating page.
- `ladders/ice-hockey/CHANGELOG.md`: anchors line.
- `docs/dossiers/ice-hockey.md`: neck protector, officiating and open questions.

## Ready to merge
Yes, as a Draft, once Jordan sees the Safety Gate. Follow-ups: `hockey-skills` counts toward `ice-hockey` 30 only if its top rung includes game or scrimmage use (else 20 or 25) and should state whether goaltenders are covered; add `hockey-skills` to `feeds` on this ladder when it lands; ICON-MAP row `ice-hockey,ice-hockey`; institutions rows for USA Hockey, HECC, NFHS and Hockey Canada if missing; an expert to confirm the classification where USA Hockey body checking begins.
