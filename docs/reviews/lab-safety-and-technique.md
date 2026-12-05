# Review: Lab Safety and Technique 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Working tree, uncommitted.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (247 ladders, all pass), `node site/build.mjs` (247 ladders, 1997 rung pages) all pass before and after the fixes.
2. **Sources.** Six fetches. Opened: NSTA Safety (working hub with position statements, issue papers and safety acknowledgment forms); Society for Science potentially hazardous biological agents rules (confirms the gate exactly: nothing above BSL-2, no culturing at home even at BSL-1, an unknown culture counts as BSL-1 only while its dish stays sealed, BSL-2 only in a BSL-2 lab with SRC approval and a Qualified Scientist); CDC and NIH BMBL 6th edition landing page (working; level detail is in the full text); MIT OCW 5.301 (working); OpenStax Chemistry 2e (loads as a free textbook; table of contents not visible, so the measurement chapter is unverified); Flinn High School Biology Lab Safety Course (a paid, teacher-licensed sales page, removed). Unverified: ACS acs.org safety page, Khan Academy Chemistry. OSHA pictograms, both Flinn contracts and LibreTexts were opened by the drafter.
3. **Originality.** Can-dos and bodies are First Rungs' own wording. Rung 5 reuses the Chemistry 25 and Biology 35 can-dos in substance, which is intended (they are First Rungs' own text). No Scouting text; the Chemistry merit badge is cited only as a program and its title names no rung.
4. **Template and rules.** 5 named rungs; 5 to 6 can-dos each; head, hands and heart on every rung; IDs use the rung order; every can-do starts with "Can" and has a mentor check; required headings present. No ages, points, percentages, "kid(s)", Patrol Family idiom or hype. No company or family app.
5. **Calibration.** Rungs 1 to 3 use household or food-grade materials or none, matching Chemistry 0 to 20. Rung 4 is closely watched practice in a school or club lab, the "several sessions" the gate needs. Rung 5 meets both parent rungs (below). Skill ladder, so the calibration report has no credential placement to check.
6. **Safety.** Gated on the right can-dos, following the approved Chemistry 25 / Biology 35 lab pattern. No page gives instructions for anything hazardous: rung 1 says only that cleaning products are never mixed, rung 4 heats water or teacher-supplied solutions on equipment the teacher sets up, and rung 5 states that the how belongs to the teacher and the lab's approved procedures.
7. **Icon.** Safety goggles with a green lens line on each side: house style, two shapes, reads at 24 px, not confusable with Chemistry's or Biology's icons, Occupational Safety's hard hat, or Swimming. Not yet listed in `brand/ICON-MAP.csv` (outside this review's files).
8. **Automation check.** Sound: reading and judging hazards, watching one's own hands and speaking up stay human at the bench.

## Points checked hardest
- **Rung 5 fully meets all ten parent can-dos: yes.** chemistry-25-head-1 and biology-35-head-1 (label, data sheet, pictograms, protection, spill) → 5-head-1. chemistry-25-head-2 (hazard versus risk, four steps) → 5-head-1, second half. chemistry-25-hands-1 (eyewash, shower, extinguisher, spill kit, exits) → 5-hands-1, which adds the sharps and glass containers. chemistry-25-hands-2 and biology-35-hands-1 (goggles, clothing, glassware, hot plate, waste; gloves, no food, disinfect, wash) → 5-hands-2. biology-35-head-2 (biosafety levels, sealed unknown dish) → 5-head-2, word for word in substance. biology-35-hands-2 (sharps) → 5-hands-3. chemistry-25-heart-1 and biology-35-heart-1 → 5-heart-1, which carries both (own mistake; no unassigned experiment; nothing out of the lab). One gap fixed: 5-hands-2 said gloves "as the work calls for", weaker than Biology 35's "gloves on"; now gloves are on whenever chemicals, stains or specimens are handled.
- **Over-bundling at rung 5: acceptable at six, with one tightened check.** Ten parent can-dos go into six slots, and five of the merges are the same observation in both parents (one data sheet reading, one full session watched, one reporting habit). The one real bundle is 5-head-1, which joins the data sheet reading with the four-step talk-through. Splitting it would make seven. Moving it elsewhere only moves the bundle, because no other merge is natural. Kept it, and rewrote its mentor check: it asks for the two halves separately and counts the can-do as met only when every part is right, so it stays yes/no. 5-hands-2 is a long list, but it is one observation ("watch several full sessions"), as at both parents.
- **Same gate as the parents: yes.** A qualified science teacher signs off after watching several sessions, before the learner works at the bench without close watching (5-hands-1, 5-hands-2, 5-hands-3). A qualified adult stays in the room for all lab work while the learner is a minor. Nothing goes above BSL-2, and BSL-2 only with a qualified scientist and committee approval. No lab chemicals, equipment or cultures are used at home at any rung while a minor. Every rung page repeats the home rule.
- **Rung 3 head-3 over-bundled (fixed).** It joined hazard versus risk, the four steps and the biosafety levels. It is now split into 3-head-3 (hazard, risk and the four steps) and a new 3-head-4 (biosafety levels), giving six can-dos.

## Findings, ranked
1. **Paid product as a ways-to-learn course (fixed).** The Flinn High School Biology Lab Safety Course is a teacher-licensed sales page a learner cannot use. Removed; rung 5 keeps four kinds.
2. **5-hands-2 weaker than biology-35-hands-1 on gloves (fixed).**
3. **3-head-3 over-bundled (fixed by split).**
4. **5-head-1 bundles two parent can-dos (mentor check tightened; kept at six can-dos).** An expert may split it in a minor version.
5. **Icon not in `brand/ICON-MAP.csv`, and the Safety Gate not yet in `ops/FOR-JORDAN.md`** (open; files outside this review's scope; for the Coordinator).
6. **Unverified links:** ACS acs.org safety page (refuses scripted requests), Khan Academy Chemistry, and OpenStax's measurement chapter.

## Fixes made
- `ladders/lab-safety-and-technique/rungs/hazards-and-labels.md`: 3-head-3 split, with new 3-head-4 for the biosafety levels.
- `ladders/lab-safety-and-technique/rungs/ready-for-the-bench.md`: 5-head-1 mentor check asks for both halves separately; 5-hands-2 gloves wording; Flinn paid course removed from ways to learn.
- `docs/dossiers/lab-safety-and-technique.md`: mapping note for chemistry-25-head-2, Flinn removal, sources opened at review.

## Safety Gate
Agree with the dossier's option (a): rule it together with Chemistry 25 and Biology 35 as one lab gate, so passing rung 5 clears both field rungs. Rung 5 holds every can-do and every safety line of both parents.

## Ready to merge
Yes, as a Draft, once the Coordinator adds the icon pairing to `brand/ICON-MAP.csv` and the gate question to `ops/FOR-JORDAN.md`.
