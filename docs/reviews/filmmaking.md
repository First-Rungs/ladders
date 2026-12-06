# Review: Filmmaking and Video 1.0.0 (field ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #48, branch `ladder/filmmaking`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** After merging origin/main: `npm test` (42/42), `node tools/check.mjs` (all pass, 20 ladders), `node site/build.mjs` (20 ladders, 187 rung pages), `npm run calibration` (0 drift), link check on the filmmaking folder (39 links, all resolve). No conflict markers.
2. **Format.** id `filmmaking` (name "Filmmaking and Video" is fine; no skill ladder holds the plain name, so no `-field`). 11 rungs, 64 can-dos, 4 to 6 per rung, head, hands and heart on every rung, every can-do starts with "Can", IDs follow the pattern, semver 1.0.0 for a first draft. No ages, percentages or points; "kids", never "children". Every rung has 3+ kinds of ways to learn and a mentor check per can-do.
3. **Placement.**
   - **4-H at 30, Moviemaking merit badge at 40, Scholastic Gold Key at 60** match the other ladders (4-H projects sit at 20 to 30, merit badges at 40, Writing's Gold Key at 60); `npm run calibration` reports no drift.
   - **AAHSFF selection and SkillsUSA state medal at 50** fit: a peer crew, a screenplay, releases, a finished short. The AAHSFF category award at 60 is right.
   - **BFA at 80, MFA at 100.** USC's BFA and MFA objectives and AFI's directing curriculum (both opened) support the 80 / 90 / 100 split: two disciplines on a collaborative project (80), first-year conservatory depth with a director's book and cycle films (90), a festival-quality thesis made with department heads (100). A film professor would recognise the rung 100 filmmaker as a strong MFA graduate.
   - **Student Academy Awards finalist at 90: fine as an example credential.** It is rare, but the scale measures capability, not rarity, and credentials are "readiness, not requirement". A finalist film shows rung 90 to 100 craft in one film; rung 100 also asks for leading department heads on budget, AI rules for a production and mentoring, which one film does not show. The note already says "about rungs 90 to 100; a winning film reads at 100". Keep it. Eligibility ("college coursework only") could not be re-checked, because oscars.org refuses scripts.
4. **Ethics in heart.** Consent runs 0 ("May I film you?"), 10, 50 (signed releases), 70 (fair treatment of documentary subjects), 80 (consent for AI use of a face or voice). Music licensing runs 20, 30, 40 (copyright, fair use versus permission), 60 (everything cleared), 80 (clearance log). Credit runs 30, 80, 100 heart, plus saying what was AI-made at 60. A strong strand. Gap fixed: a minor cannot sign their own release.
5. **Safety.** Entries on every rung but 20, which is justified (home and friends, with rung 10's road rule still applying). They scale sensibly from an adult beside the kid (0) to licensed coordinators and no real firearms (100). **The rung 50 Safety Gate in ops/FOR-JORDAN.md is well framed:** concrete hazards, three real options, a reasoned recommendation, and its wording matches the rung pages. I agree with (a).
6. **Sources.** USC objectives, AFI curriculum, AAHSFF rules, 4-H (Minnesota, Colorado) and the merit badge page resolve and say what is claimed. **SkillsUSA:** the national contest descriptions page was reachable. The contest is now named **Video Production** (two-person team, plan and shoot a short video on location to a theme, edit on site, judged on production, audio and video quality and theme). It replaces the school chapter page. **CSATF:** the cited URL is a 404. Replaced with `https://www.csatf.org/production-safety/safety-bulletins/`, which lists the bulletins and addenda used (power line distances, electrical safety, generators, firearms).
7. **Originality, automation, neutrality.** The can-dos share concepts with USC, AFI and the merit badge, as they must, but no wording or list order is reused. The merit badge's requirement list is not reproduced. The AI can-dos (60, 80, 100) are framed as judging, consenting, crediting and rule-setting. No kid data.

## Findings, ranked
1. **Rung 70 safety was attached to the wrong can-do (fixed).** The grip and electric entry pointed at `70-hands-2` (screenplay drafts). It now points at `70-hands-1` (crew role, which includes gaffer).
2. **SkillsUSA cited from a school chapter page, under an old contest name (fixed).** Now cited from SkillsUSA's national contest descriptions as "Video Production (formerly Television Video Production)" in the crosswalk, on rung 50, in the sources and in the dossier.
3. **CSATF source 404 (fixed).** Replaced as above. The rung 70, 80 and 100 ways-to-learn links to csatf.org's home page still resolve.
4. **Releases for minors (fixed).** At rung 50, heart-2 now says a parent or guardian signs for a minor. Most people filmed at that rung are kids. This is a new draft, so the ID is unchanged.
5. **Scouting word in an example (fixed).** Rung 40's "A patrol of four … for their troop" is now "Four friends … for their club", to keep wording well clear of borrowed brand words.
6. **Overstated festival rule (fixed).** The sources and dossier said AAHSFF "can ask to see" releases. Its rules require licensed material and no breach of privacy or publicity rights. The wording now says that.
7. **Not blocking.** Rung 90 has one head can-do out of six (like Reading 90), and rung 100's "Real firearms never go on set" is stricter than current industry practice. It is the right line for a kids' standard. Flag both for expert reviewers.

## Fixes made
`ladders/filmmaking/ladder.yaml`, `rungs/040.md`, `rungs/050.md`, `rungs/070.md`, `docs/dossiers/filmmaking.md` as above. Ops log and queue updated with this verdict. A review note was added to the FOR-JORDAN entry, and every FOR-JORDAN entry was kept.

## Ready to merge
Yes, as a Draft, once Jordan or the Coordinator has seen the rung 50 Safety Gate.
