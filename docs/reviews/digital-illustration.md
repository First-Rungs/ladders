# Review: Digital Illustration 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #164, branch `parallel-05/digital-illustration`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (102 ladders, all pass) and `node site/build.mjs` (102 ladders, 902 rung pages) pass before and after the fixes. The diff touches only `ladders/digital-illustration/`, `docs/dossiers/digital-illustration.md`, `icons/digital-illustration.svg`, `ops/parallel-200/batch-05.md` and this review.
2. **Format.** Five named rungs, 26 can-dos (5, 5, 5, 5, 6). Head, hands and heart on every rung. IDs use the rung order (`digital-illustration-5-heart-2`), as ruled for skill ladders. Every can-do starts with "Can", is yes or no observable and has a mentor check. Every rung has 5 or 6 ways to learn across at least three kinds. Required headings are present. Version 1.0.0, status draft, credit "First Rungs".
3. **Voice.** Formal and plain; "the learner" in summaries; no "kid" or "kids" outside the proper names "Art for Kids Hub" and "Tux Paint (... for children)"; no ages, percentages, points, hype words or Patrol Family idiom. Mentor checks say "ask them", as live ladders do.
4. **Sources.** 26 distinct URLs. 22 already appear in merged live ladders and count as previously checked. The 4 new Krita Manual pages were opened by web fetch and all load. Three reused links were reopened for spot checks (Ctrl+Paint, Open Library works OL276030W and OL276032W): all load. Curl is blocked by this session's proxy, so no link was tested by curl. Unverified: none of the ways-to-learn links; the reused `sources` entries (Copyright Office, AIGA, OSHA, W3C, National Core Arts Standards) were not reopened in this review.
5. **Claims spot-checked.**
   - Krita Drawing Tablets: pad and display tablets, pressure from a properly installed pen, manufacturer drivers. Confirmed.
   - Krita Layers and Masks: bottom-to-top stacking, groups, inherit alpha confining paint to the layers below, non-destructive masks. Confirmed.
   - Krita Selections: selection tools, Shift to add and Alt to subtract, painting a selection mask, Select > Deselect. Confirmed.
   - Krita Working with Images: PPI guidance for screen and print, Save versus Export of a copy, author information saved in the file's metadata. Confirmed. The page does not compare PNG and JPEG; the source note overstated this (fixed).
   - Ctrl+Paint: a free library of short digital painting videos. Confirmed.
6. **Originality.** Can-dos, summaries and bodies are First Rungs' own wording. Nothing from the Krita manual, Common Sense, AIGA or the Copyright Office is quoted or closely reworded. The Art merit badge is cited as a youth source and a way to learn, its title is not used as ours, and no Scouting text appears. Several can-dos deliberately echo the parent ladders' own can-dos (Illustration 30, Graphic Design 20) so the counts_toward claim can be checked line by line; that is reuse of First Rungs' own text, not of an outside source.
7. **Icon.** `icons/digital-illustration.svg`: 48 by 48 viewBox, ink stroke 2.25, round caps and joins, no fills or text, one green idea (two stacked layers on the screen), `<title>` is the ladder name, inside the padding. Distinct from Illustration, Sketching and Graphic Design. Follows brand/ICONS.md.

## Points checked hardest
- **AI can-dos against Illustration.** Rung 5 head 2 asks the learner to set an AI picture beside their own sketch, name where it departs from their plan and choose to change the instruction, repaint by hand or keep their own drawing. Illustration 60 judges an AI image against a full brief for anatomy, logic, story and originality; 80 explains copyright of AI-assisted work; 100 writes a studio AI policy. The ladder's version is a single comparison against the learner's own sketch, clearly below 60. Rung 5 heart 1 (label references and any AI use; never present AI or another artist's work as one's own drawing) is the honest-credit habit that Graphic Design 10 and 30 already ask at low rungs; it leaves out influence and style, which Illustration 60 adds. Calibration is right. The mentor may supply the AI image, so no learner has to use an AI tool to climb the rung, and the safety entry keeps any use within the tool's rules, with adult agreement and an adult-controlled account.
- **File-format and resolution can-dos against Graphic Design.** Rung 5 head 1 (pixels and resolution for screen and print; native file versus PNG versus JPEG) and hands 1 (export a screen copy and a print-resolution copy, print and compare) sit above Graphic Design 20 and below Graphic Design 40, which adds raster versus vector, RGB versus CMYK, bleed and color mode for a print-ready run. Graphic Design 30 has no file-format can-do, so nothing here overreaches. Right.
- **counts_toward Illustration 30.** All five Illustration 30 can-dos are met: light and shadow (3 head 1), depth (3 hands 2), poses and expressions (4 hands 1), several-panel comic with balloons (4 hands 2), critique (4 heart 1). Illustration 40 adds several media, a museum visit and illustrating another's text, so 30 is the right ceiling. Gap below: Illustration 20 asks for drawing from life and three materials, which a digital-only ladder does not cover; the ladder builds on Sketching, which does. Now stated in the dossier.
- **counts_toward Graphic Design 20.** Reading order (4 head 1), text and picture lined up in a digital piece (5 hands 2), room test (5 hands 2), permitted pictures with sources (3 heart 1) are met. Text contrast checked in grayscale was only implied (picture grayscale at 3 hands 1; "strong light and dark difference" at 5 hands 2); now explicit (fixed). Graphic Design 30 adds typeface classes, grids, reading a CC license and scheme-based palettes, so 20 is the right ceiling.
- **Rungs 0 to 30 stepping.** Rung 1 (first canvas, pressure, save and reopen, undo) is a true beginner step, rung 2 (layers and selections) and rung 3 (color, value, depth, brushes) are each a modest climb, and rungs 4 and 5 reach the Illustration 30 and Graphic Design 20 bars. Well stepped for the range most learners will use.
- **Safety.** No Safety Gate is needed: ordinary computers and tablets. Posture and screen breaks (OSHA workstation guidance), AI tools within their rules with an adult's agreement, and posting online with a parent's agreement and no personal details (including the file's author field) are covered with a qualified adult's part. Reference photos of people and online critique carry short notes. Agree with the draft that no gate goes under "Held for Jordan".
- **Automation check.** Sensible: the ladder treats a polished image as cheap and keeps planning, layered correction, judging and directing AI output, and honest disclosure as the human work.

## Findings, ranked
1. **Graphic Design 20 grayscale text-contrast check only implied (fixed).** Rung 5 hands 2 and its mentor check now ask for the lettering contrast to be checked in grayscale.
2. **Krita "Working with Images" source note overstated (fixed).** The page covers resolution, save versus export and author metadata but does not compare PNG and JPEG; the `sources` note and the dossier now say so.
3. **Lower Illustration rungs not fully covered (dossier note added).** Drawing from life and three materials (Illustration 20) come from Sketching, not this ladder. counts_toward 30 stands, because the top rung meets every Illustration 30 can-do, the convention other skill ladders use.
4. **Open Library work OL276030W (minor, not changed).** The work page is Making Comics, but the edition it shows first is a Chinese translation. A reader can find English editions on the same page.
5. **Common Sense Digital Citizenship Curriculum is being replaced (minor, open).** Already noted in the dossier; a later patch may move the link.

## Fixes made
- `ladders/digital-illustration/rungs/ready-to-share.md`: rung 5 hands 2 text and mentor check add the grayscale check (ID unchanged).
- `ladders/digital-illustration/ladder.yaml`: Krita "Working with Images" source note corrected.
- `docs/dossiers/digital-illustration.md`: Illustration 20 gap and the PNG/JPEG source note stated.
- `ops/parallel-200/batch-05.md`: log line now carries this verdict.

## Ready to merge
Yes, as a Draft. No Safety Gate. Follow-ups (ICON-MAP row, `builds_on` back-links on Illustration and Graphic Design, `feeds` on Sketching) are already listed under Follow-ups in the batch file.
