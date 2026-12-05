# Review: AI Literacy 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #127, branch `parallel-08/ai-literacy`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111 pass, 0 fail), `node tools/check.mjs` (66 ladders, all pass) and `node site/build.mjs` (66 ladders, 659 rung pages) all pass after fixes.
2. **Format.** 4 named rungs, 17 can-dos (4, 5, 4, 4) after review. Head, hands and heart on every rung. IDs use the rung order (`ai-literacy-2-head-3`), numbered in file order per facet. Every can-do starts with "Can", is yes/no observable and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid/kids", hype, exclamation marks or Patrol Family words in rung text ("Machine Learning for Kids" and "Quick, Draw!" are proper names). "The learner" in every summary. No dates outside the changelog version line.
3. **Sources and links.** All 16 URLs are already used on another live ladder. Opened five: Scouting America Artificial Intelligence merit badge (how AI learns and its limits, bias, privacy, deepfakes and their harm, personal usage guidelines, clear prompts; no age requirement): confirmed. Common Sense Education AI literacy collection (now titled K to 12; grades 6 to 12 lessons on checking AI output with SIFT, deepfakes and consent, responsible use): confirmed. Crash Course playlist (titled "Artificial Intelligence", published by CrashCourse): confirmed, publisher label fixed. Teachable Machine (no-code image, sound and pose training): confirmed. AI4K12 progression charts page (Five Big Ideas, grade bands K to 12, links to charts): confirmed. Unverified this review: UNESCO framework, Day of AI, Quick, Draw!, Experience AI, Machine Learning for Kids, Janelle Shane book page, Checkology, Elements of AI, Common Sense Privacy Program, Code.org AI, the First Rungs field ladder page.
4. **Originality.** Can-dos are First Rungs' own wording; several reuse the Artificial Intelligence field ladder's own can-do text, which is First Rungs' text. Nothing is copied or closely reworded from the merit badge or other sources; the badge is cited as a source and a proposed credential only.
5. **Automation check.** The whole ladder is about directing and judging AI: checking its facts, tracing its media, writing and improving requests, and choosing when not to use it. Nothing to reframe.

## Points checked hardest
- **counts_toward artificial-intelligence 30: holds.** Rungs 3 and 4 together meet all five rung 30 can-dos (next-word prediction, privacy settings, clear requests, checking every fact and saying which tool helped, school and family rules). The dossier also claimed rungs 1 to 3 carry everything in rungs 0 to 20; one rung 20 can-do (a picture as numbers, a sound as a wave, and why sensing fails in poor light or noise) was missing. Added to Teach by Example as `ai-literacy-2-head-3`, so a learner who finishes this ladder meets rungs 0 to 30 without a gap.
- **Safety.** Chatbot use at rung 1 had an adult beside the learner in the body but no `safety` entry, unlike the field ladder's rung 0. Added an entry on `ai-literacy-1-hands-1`. Rung 3's deepfake guidance (report to a trusted adult, never share; sexual or humiliating fakes of a minor may be a crime) is sound. Webcam, microphone and photos of others at rung 2 are covered by parent permission. Account sign-up limits at rung 4 are the parent's choice. No tools, heat, chemicals, money or contact with strangers. No Safety Gate needed, consistent with the field ladder's lower rungs.
- **Merit badge as the rung 4 credential.** The badge also asks for a project or a taught lesson and career research, which this ladder does not cover; it is marked a proposal ("about this rung"), which is right.

## Findings, ranked
1. **Gap against field rung 20 (fixed).** Added `ai-literacy-2-head-3` on sensing, with its mentor check and a summary line.
2. **Missing `safety` entry for supervised chatbot use at rung 1 (fixed).**
3. **Crash Course labelled "PBS Digital Studios" (fixed).** Now "CrashCourse, YouTube playlist", matching the page and the field ladder.
4. **Catalog parents (follow-up, not blocking).** `catalog/catalog.csv` lists writing and software-development as parents; the ladder rightly counts toward artificial-intelligence only and lists the others under `feeds`.
5. **Common Sense collection title (minor, not changed).** The page is now titled K to 12; the cited title "grades 6 to 12" matches the URL and the lessons used.

## Fixes made
- `ladders/ai-literacy/rungs/spot-ai.md`: `safety` entry for `ai-literacy-1-hands-1`; Safety section names it and why.
- `ladders/ai-literacy/rungs/teach-by-example.md`: new can-do `ai-literacy-2-head-3`, mentor-check line and summary sentence.
- `ladders/ai-literacy/rungs/check-what-ai-says.md`: Crash Course publisher label.
- `docs/dossiers/ai-literacy.md`: calibration and safety notes brought in line with the fixes.

## Safety Gate for Jordan
None.

## Ready to merge
Yes, as a Draft. Follow-up for the consolidation pass: catalog parent list (finding 4).
