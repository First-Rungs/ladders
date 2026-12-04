# Review: Illustration 1.0.0 (new field ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Branch `ladder/illustration`, uncommitted working tree (pull request not yet opened).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (33 pass, 0 fail), `npm run check` (18 ladders, all pass) and `node site/build.mjs` (18 ladders, 165 rung pages) pass, before and after the fixes. The build leaves no tracked files changed.
2. **Links.** `node tools/linkcheck.mjs` run on a folder holding only the Illustration ladder: 45 unique links, all resolve. Open Library work IDs confirmed for *The Dot*, *Drawing on the Right Side of the Brain*, *Figure Drawing for All It's Worth* and *Making Comics*; *Understanding Comics* (OL276032W) and *Writing with Pictures* (OL27265W) resolve but their titles could not be read this run (the proxy kept dropping Open Library); left for the nightly link check.
3. **Format.** 11 rungs, 0 to 100 by tens, 58 can-dos (4, 4, 5, 5, 6, 6, 6, 5, 6, 5, 6), matching the CHANGELOG. Head, hands and heart on every rung; every can-do starts with "Can", is yes/no observable and has one sensible mentor check. No ages, percentages or points. "Kids" rule kept in rung text; "Children's" appears only inside two proper names (Shulevitz's book title and SCBWI), which is right. IDs follow the pattern; none exist on main, so 1.0.0 is correct. Credit reads "First Rungs, founding maintainer (drafted with AI)". No kid data.
4. **Neutrality.** Grep for Patrol Family words, missions, bands and Expedition: none in the ladder, dossier or ops edits (the only hits are "commission" and "a blue band of sky").
5. **Icon.** `icon: illustration` set; `icons/illustration.svg` already exists from icon batch 1 and is in `brand/ICON-MAP.csv`. viewBox 0 0 48 48, ink stroke 2.25, round caps and joins, fill none, one green idea (the circle on the canvas), `<title>Illustration</title>`. Contact sheet at 64 and 24 px: reads as an easel, not confusable with Graphic Design, Arts (family), Photography or Filmmaking.
6. **Sources spot-checked (WebFetch).**
   - U.S. Copyright Office, NewsNet 1060 (29 Jan 2025, Part 2 report): human authorship required; "the mere provision of prompts" is not enough; using AI as a tool or including AI material in a larger human work does not bar protection. Matches the dossier and 80 head-2.
   - Scouting America Art merit badge: elements of art, six principles of design, one subject in four media, a useful design or a story picture or a logo, a museum or studio visit, art careers. The dossier summary and crosswalk note are accurate.
   - SVA MFA Illustration as Visual Essay: "Vision is not style", personal content, AI named as a coming challenge, Caldecott-winning alumni. Matches the dossier.
   - MICA MFA Illustration Practice: two years, 60 credits; independent second-year thesis with an exhibition and a case study book; research and writing on historical, social and cultural contexts; students chart their course as entrepreneurs. Matches.
   - CSUMB Science Illustration certificate: active, post-baccalaureate (bachelor's required), about 12 to 15 months including an internship, 18 students a year. Placement at 80 to 90 is sound.
   - Johns Hopkins: "Medical and Biological Illustration, MA", School of Medicine graduate programs. Name and issuer correct.
7. **Calibration.** Lines up with Writing: AP at 60 (AP English Language there, AP Drawing 4 or 5 here), BFA-level professional work at 80, master's at 100. Rung 50 (first real brief for a real use, figure from life, value and palette, deadline kept, basics of image ownership) is a strong end-of-high-school portfolio. Steps are even: observation (20), story and critique (30), planning and reference-vs-copying (40), brief (50), series and research (60), outside selection and first commission (70), paid professional work and pricing (80), long-form, directing one illustrator and rights (90), authored thesis, team direction, AI policy, mentoring (100). Art direction climbs cleanly from one illustrator (90) to several contributors (100); licensing from understanding (70) to pricing (80) to negotiating (90). Rung 100 is credible for a top MFA graduate at 24, not a 40-year career; awards, many books and CMI board certification sit in Beyond 100.
8. **Can-do quality and facets.** Facets fit. 50 heart-1 (keep a deadline others count on, warn early) and 90 heart-1 (finish a self-initiated project) are commitment, which is heart, as on other ladders. 60 heart-1 (credit every reference and tool, refuse to pass off another's work or style) is ethics, correctly heart.
9. **Originality.** Can-dos at 40 against the merit badge, 60 against the AP portfolio wording, 100 against SVA and MICA: concepts shared, wording fresh, with one exception fixed (see fixes). 40 hands-3 (one subject in several media) and 40 heart-1 (talk about a work after a museum or studio visit) share the badge's ideas but not its wording, and the crosswalk places the badge at this rung, so the overlap is intended.
10. **Automation.** Sound. Routine stock and spot images are never the top skill; the ladder climbs toward observation, research, story, personal vision, judging AI output (60), a documented and disclosed decision on AI tools (80), AI-training limits in contracts (90) and a studio AI policy (100). Content Credentials and Glaze are real and correctly described.
11. **Safety.** Entries are sensible and sized right: craft knives, solvents and sprays (40), clothed models in a supervised class (50), posting a portfolio online with a parent and no personal details (60), commissions while a minor (70, carried forward at 80). The FOR-JORDAN Safety Gate is a concrete question with three options and a recommendation, consistent with the Entrepreneurship and Software Development gates.
12. **Credentials.** All real and placed sensibly: 4-H Visual Arts exhibit (30 to 40), Art merit badge (40), AP Drawing 4 or 5 and regional Scholastic Gold Key (60), YoungArts (70), BFA and Society of Illustrators student selection (80), CSUMB certificate (90), MFA examples (SVA, MICA) and the Johns Hopkins MA (100). All labelled proposals.

## Findings, ranked
1. **60 hands-1 echoed AP Drawing's own phrase (fixed).** "Shows practice, experiment and revision" closely rewords College Board's "practice, experimentation, and revision". The can-do now says the same thing in First Rungs' words. ID kept. (The dossier and `sources` still name that phrase as a description of AP's portfolio, which is citation, not can-do text.)
2. **Dossier said "children's books" (fixed).** Now "books for kids".
3. **Rung 100 is full (note for expert reviewers, not blocking).** It asks for both a thesis-scale authored project and a commissioned, published body of work for several clients, plus team art direction. A top MFA graduate at 24 can have all of these, and the CHANGELOG and crosswalk say so honestly, but experts should confirm that requiring both the authored thesis and the client body of work is not too much for "highly capable at 24".
4. **Two Open Library titles not confirmed this run (left for the nightly link check).**
5. **Icon is an easel (follow-up, not blocking).** It reads well, but an easel also suggests painting. When the Drawing and Painting icon is drawn, make sure the two stay distinct.

## Fixes made
- `ladders/illustration/rungs/060.md`: `illustration-60-hands-1` reworded ("with the process documented, that shows them trying new approaches, dropping some and reworking pieces"). ID unchanged.
- `docs/dossiers/illustration.md`: "SCBWI for children's books" changed to "SCBWI for books for kids".

## Ops edits
`ops/QUEUE.md` marks item 24 done with the PR number to be added. `ops/FOR-JORDAN.md` adds the Illustration gate under Safety Gates; it keeps the blank line that already stood between the Swimming and First Aid entries, so it renders fine. Fill in the PR number in both when the pull request is opened.

## Web use
6 WebFetch calls (Copyright Office, CSUMB, Johns Hopkins, Scouting America, SVA, MICA) and a few Open Library API requests through curl (4 titles confirmed, 2 dropped by the proxy), plus the link check run.

## Ready to merge
Yes, as a Draft, once the PR number is filled in and `checks` pass on the pull request.
