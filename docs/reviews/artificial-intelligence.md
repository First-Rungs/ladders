# Review: Artificial Intelligence 1.0.0 (field ladder, draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #30, branch `ladder/artificial-intelligence`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (all pass, 9 ladders), `node site/build.mjs` (9 ladders, 77 rung pages) all pass. Link check: no failures from this ladder (the 8 failures are other ladders' known 403 hosts).
2. **Format.** 11 rungs, 46 can-dos (3 to 5 per rung), head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. IDs follow `artificial-intelligence-<rung>-<facet>-<n>` (plain id, no `-field`, correct since no AI skill ladder exists). No ages, percentages, points, "children", borrowed brand words or kid data. Version 1.0.0, status draft. "First Rungs" credited as founding maintainer, matching every other ladder on main.
3. **Placement.**
   - **100** matches master's outcomes: CMU's MS in Machine Learning core (intro or advanced ML, deep learning, graphical models, ML in practice, optimization, probability or statistics, plus a full-time practicum) was checked on CMU's curriculum page and matches the dossier. UMD's MS in Applied Machine Learning resolves. Adding NIST AI RMF governance (govern, map, measure, manage) and directing AI tools is the right reading of "highly capable at 24".
   - **30** (merit badge plus AP CSP): the Artificial Intelligence merit badge exists under that name on scouting.org (topics: key concepts, AI basics, automation basics, ethics, deepfakes, developing AI skills, practical application, careers), and rung 20 and 30 cover the same ground in First Rungs' own words. AP CSP's data and impact-of-computing ideas fit 30's knowledge.
   - **40** (AP CSA): acceptable only as a programming foundation, which both the crosswalk note and the rung page say.
   - **60** (neural networks with the calculus and linear algebra worked by hand) is upper-division undergraduate; **70** a shipped model on an internship; **90** the master's practicum. Step sizes are even and comparable with Leadership and Reading.
   - **80** (Google Cloud Professional Machine Learning Engineer): name confirmed on Google's page. Google recommends three or more years of industry experience, which sits awkwardly with the dossier's "new graduate in an ML role". The exam's skills (serving and scaling, pipelines, monitoring, collaboration) do fit 70 to 90, so 80 stands; the note now says skills, not the experience bar, set the placement.
4. **Using-AI-wisely strand.** Present from rung 0 (check an answer with a trusted source; ask before sharing personal details) through 10 (catch an AI error; a chatbot is not a friend), 20 (trace a suspect image; no deepfakes of real people), 30 (why chatbots make things up, privacy settings, check every fact, honest use), 50 (review AI-written code), 70 (test sets for AI features), 100 (direct AI tools and catch their errors). Strong and age-appropriate.
5. **Sources.** AI4K12 Five Big Ideas named correctly (Perception; Representation and Reasoning; Learning; Natural Interaction; Societal Impact), checked on the progression-charts page. UNESCO is cited at UNESCO's own article page in ladder.yaml (resolves); the dossier now also names the official UNESDOC record (pf0000391105) and no longer gives the third-party mirror URL. NIST AI 100-1 and the AI RMF Core page resolve. CSTA pages refuse scripts (403); not re-verified this run, titles look right.
6. **Originality.** Can-dos describe outcomes in plain words; no merit badge requirement text, AI4K12 chart text, UNESCO competency statements or NIST subcategory wording reused. Seven NIST trustworthy characteristics are listed by name in the dossier only, which is citation, not copying.
7. **Safety Gates (ops/FOR-JORDAN.md).** Well framed: a concrete question, three options, a recommendation (a) with a reason. Gates at 0 and 10 (parent sets up chatbot use and stays beside the kid) and 80 (red-teaming only on own systems or with the owner's written permission, scope set by a supervisor) are the right places; the 80 gate is about legal risk rather than physical, which the text says plainly.
8. **Relation to Software Development (PR #29, drafted in parallel).** Scopes agree: SD hands "building AI systems" to AI, AI hands general programming to SD; AI `builds_on` SD and SD `feeds` AI. Overlap is complementary (SD 50 and 100 cover owning AI-suggested code in general; AI 50 and 100 are ML-specific). One cross-ladder difference: SD maps AP CSP to 40 and AP CSA to 50, AI maps them to 30 and 40. Defensible (different content measured, AI's notes say partial), but adopters may read it as inconsistent.

## Findings, ranked
1. **AP credentials sit one rung lower here than in Software Development (not blocking).** Either keep with the existing notes or drop AP CSA from the AI crosswalk, since it is not AI. Coordinator to decide when both ladders are in.
2. **Google ML Engineer experience bar (fixed in notes).** Flag to expert reviewers whether 80 or 90 suits it.
3. **CSTA sources unverified by script (minor).** Both 403 to bots; confirm in a browser on the next CSTA-citing review.
4. **Rung 90 jargon (fixed).** "Removal studies" replaced with "ablation studies (taking out one part at a time)"; ID unchanged.

## Fixes made
- `ladder.yaml`: Google Cloud crosswalk note states the three-year recommendation and that the rung's skills can come first.
- `rungs/090.md`: plain-words fix to `artificial-intelligence-90-hands-1` (wording only, before first merge).
- `docs/dossiers/artificial-intelligence.md`: UNESCO cited by its official UNESDOC record; mirror URL removed; Google placement reasoning clarified.

## Ready to merge
Yes, as a Draft, once `checks` passes. Safety Gates await Jordan's ruling in ops/FOR-JORDAN.md; they do not block merging a draft.
