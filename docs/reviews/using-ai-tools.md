# Review: Using AI Tools Well 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #366, branch `parallel-08/using-ai-tools`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (290 ladders, all pass), `node site/build.mjs` (290 ladders, 2262 rung pages) pass before and after fixes.
2. **Format.** 5 named rungs, 21 can-dos (4, 4, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order (`using-ai-tools-3-hands-1`), numbered in file order per facet. Every can-do starts with "Can", is observable and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid", hype or Patrol Family words. "Be Internet Awesome" is a program name in a ways-to-learn title; check.mjs passes it, as on eleven other live ladders.
3. **Sources.** Opened: Common Sense AI literacy lessons (lists "How to SIFT with AI", deepfakes and consent, AI policy lessons; supports checking answers and honest use), Scouting America AI merit badge (prompting, deepfakes, ethics, privacy, personal guidelines), MIT RAISE Day of AI curriculum page. Unverified: Harvard University Press page for Make It Stick (site refused automated access; book exists, not used on another ladder), and the links reused from live ladders (Code.org AI, Elements of AI, Experience AI, Checkology, Privacy Program, Be Internet Awesome, Coursera, Janelle Shane).
4. **Originality.** Can-dos and summaries are First Rungs' own wording; the merit badge is cited as a source and labelled, never used as ours.
5. **Automation check.** Every can-do is about directing, checking or judging AI work. Passes.

## Points checked hardest
- **Distinct from AI Literacy? Yes, after the fix.** AI Literacy (live) covers how AI works, bias, checking AI answers and media, and judged use; its top two rungs already hold most of Artificial Intelligence 30. This ladder's own ground is Study Partner (AI to practise and get feedback without skipping the learning), Make and Credit (making, labelling and checking terms for AI media) and Right Tool, Good Request (choosing between AI, search, calculator and a person; examples and steps; comparing tools; stopping when a tool fails). That is a real practical companion, worth having. But the draft's top rung copied the five Artificial Intelligence 30 can-dos word for word, which made the capstone a duplicate of the field rung and of AI Literacy rungs 3 and 4, and its "write a clear request" step was easier than rung 4's. Fixed: rung 5 now meets each field can-do in a practical form (points to the parts of a real AI answer that need checking; sets privacy with a parent; carries a project through a series of requests; checks all AI-written work and adds a note on AI help; chooses to work without AI when it would cheat the learning).
- **Calibration: counts toward Artificial Intelligence 30, kept.** Rewritten rung 5 covers all five AI 30 can-dos (next-word prediction and confident error; privacy settings; clear goal, background and format with improvement; checking every fact, number and quote and saying which tool helped; school and family rules and when AI cheats learning). Rung 3 also covers AI 20 heart-1 (fakes of real people).
- **Boundary overlap at the bottom (minor, not changed).** Rung 1 restates AI Literacy rung 1 and AI rung 0 (ask with an adult, check, a program not a friend, keep details out). Acceptable for a ladder that can be started without AI Literacy; `builds_on: ai-literacy` reads as "companion" and an expert may move it to a cross-link.
- **Safety.** Rung 1 follows the approved Artificial Intelligence rung 0 and 10 pattern (parent or teacher sets up the tool within the service's sign-up rules and stays beside the learner). Later rungs follow the approved Esports and Game Development pattern for online tools. Deepfakes of real people are refused and reported to a trusted adult the same day.

## Findings, ranked
1. **Top rung copied the field rung verbatim (fixed).** See above.
2. **Rung 3 image and voice generation had no safety entry (fixed).** Many generators exclude younger users; added an entry on hands-1 (school-provided or parent-approved tool, nobody's face, voice or name without permission).
3. **Rung 4 Safety said "None" although it asks the learner to use two AI tools (fixed).** Now states the sign-up rules, parent-set privacy and no private details.
4. **Day of AI link pointed to page 7 of a curricula listing (fixed).** Replaced with the Day of AI curriculum page.
5. **Rung 1 overlap with AI Literacy rung 1 (minor, open).** See above.

## Fixes made
- `ladders/using-ai-tools/rungs/check-and-own-the-result.md`: five can-dos, mentor checks and body list rewritten (IDs unchanged); privacy set with a parent in the summary and example.
- `ladders/using-ai-tools/rungs/make-and-credit.md`: safety entry for hands-1.
- `ladders/using-ai-tools/rungs/right-tool-good-request.md`: Safety section.
- `ladders/using-ai-tools/ladder.yaml`, `rungs/study-partner.md`, `rungs/make-and-credit.md`: Day of AI URL.
- `docs/dossiers/using-ai-tools.md`: boundary note and sources opened in review.

## Safety Gate for Jordan
None. The ladder follows the approved Artificial Intelligence rung 0 and 10 gate and the Esports and Game Development online pattern.

## Ready to merge
Yes, as a Draft.
