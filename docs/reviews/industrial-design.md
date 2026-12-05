# Review: Industrial and Product Design 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #202, branch `parallel-08/industrial-design`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (134 ladders, all pass) and `node site/build.mjs` (134 ladders, 1124 rung pages) pass before and after the fixes.
2. **Format.** Rungs 0, 5, 10, 15, 20, 25, 30, then every ten to 100: 14 rung files, 3 to 5 can-dos each, head, hands and heart on every rung. IDs follow `industrial-design-<2-digit rung>-<facet>-<n>`; none were renamed. Every can-do starts with "Can" and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid" or Patrol Family words. One slang word ("coolest", rung 15) replaced.
3. **Sources and links.** Opened by review: O*NET 27-1021.00 (tasks match rungs 60 to 90), NASAD (searchable directory of accredited schools), Hachette page for The Design of Everyday Things, PBS KIDS Design Squad (a video hub, not activities), USPTO Patent Public Search page. The `ppubs.uspto.gov` app did not load for a fetch and now points to the USPTO's own Patent Public Search page. Opened by the drafter: Pratt MID catalog, IDSA, Inventing and Model Design and Building merit badges. Unverified: Onshape education, Tinkercad, Khan Academy Pixar in a Box (all three are already used on other live ladders).
4. **Originality.** Can-dos and summaries are in First Rungs' own words. Merit badges are cited as sources and credentials, never used as if ours. Pratt's outcomes are restated in different structure at rung 100.
5. **Automation check.** Rung 50 judges AI-made concepts, rung 70 directs AI tools against real constraints, rung 100 judges any proposal. Sound.

## Points checked hardest
- **Bottom rungs (0 to 30).** Small, real steps: notice, sketch an improvement, rough model, brief for a real user, working prototype, drawing to communicate, CAD and a refined prototype. Against Carpentry (20 drawing with sizes and a cut list; 30 sharp tools and joints), Robotics (30 an original robot with joints and a sensor) and Graphic Design (30 type, grids and palettes), rung 25's dimensioned drawing and rung 30's multi-part CAD sit at the same height. No change.
- **Top rungs (80, 90, 100).** As drafted, 80 (lead a team of designers across a product line or brand) and 90 (set design strategy for an organization; methods adopted across a company and taught at a university) described a design director with a long career. That is beyond 100, which is a highly capable 24-year-old at Master of Industrial Design depth, and it made 90 more senior than 100. Graphic Design 80 to 90 and Robotics 80 to 90 stay at student-team and first-client level. Fixed: 80 now leads a small team on a family of products; 90 chooses which problems are worth solving, creates a method or product other designers take up or a jury recognizes, and mentors through critique. Rung 100 is unchanged and now sits above both.
- **Safety at 20 and 30.** See below.

## Findings, ranked
1. **Rung 30 named a ladder that does not exist** (Digital Fabrication) for its machine rules, and "shop tools" was open-ended, so powered saws could slip in under a makerspace sign-off (fixed: rules written on the page, powered saws sent to the Carpentry 35 gate, Safety Gate proposed).
2. **Rungs 80 and 90 overshoot master level at 24** (fixed, above).
3. **Rung 15 Safety body had no front-matter entry** for interviewing people outside the family (fixed; also bars private online messages with strangers). Rung 20 user tests now point to the same rule.
4. **Design Squad listed as a website of activities**; it is a video hub (fixed: kind `video`, retitled, at 5, 10 and 15).
5. **Pixar in a Box titled "for product design"**; it teaches animation and storytelling (fixed: retitled; still a fair drawing resource).
6. **Patent search link** did not load (fixed, above).
7. **Spelling (minor, not changed).** The ladder uses British spellings (colour, moulding); most ladders use American. No house rule yet.

## Fixes made
- `rungs/015.md`: safety entry for interviews; "coolest" replaced; Design Squad kind.
- `rungs/020.md`: Safety body names each tool's rules, keeps power tools out, links user tests to rung 15; patent link replaced.
- `rungs/030.md`: Safety Gate written into the safety entry and body; hands-2 says hand tools instead of "shop tools".
- `rungs/080.md`, `rungs/090.md`: recalibrated (titles, can-dos, mentor checks, summaries, examples kept in sync).
- `rungs/005.md`, `rungs/010.md`, `rungs/025.md`: link kinds and titles.
- `ladder.yaml`: `builds_on` adds `sketching` (Sketching already feeds this ladder).
- `docs/dossiers/industrial-design.md`: safety paragraph matches the pages.

## Safety Gate for Jordan
- **Industrial and Product Design (draft, PR #202): rung 30 Safety Gate, 3D printers and laser cutters.** Rung 30 is the first rung with machines. A 3D printer or laser cutter is used only after the makerspace's or shop's own training and after a supervisor has watched the learner run it several times; while the learner is a minor a supervisor is present every time. Laser cutters are never left running, cut only materials the space approves (never PVC or vinyl, which give off toxic gas) and run with ventilation on and an extinguisher nearby. Powered saws and other blade machines are outside this gate and follow the Carpentry rung 35 gate. Rung 20 (craft knives, hot glue guns, hand saws) is a safety entry, not a gate: a mentor shows each tool and watches several uses before the learner works without an adult in the room, as Illustration 40 and Graphic Design 40 do for knives. Interviews and user tests outside the family (15, 20) need a parent's permission and a known adult present. Options: (a) approve as written; (b) also make rung 20 a gate, so craft knives and hot glue need a recorded sign-off like the machines; (c) keep laser cutters with a supervisor operating them until rung 40, and let the learner run only 3D printers at 30. Recommendation: (a); it follows the Robotics rung 35 pattern (shown, watched several times, adult present while a minor) and the space's own training already controls who runs a laser. (c) is the cautious choice for spaces without staff trained on lasers.

## Ready to merge
Yes, as a Draft, once the gate above is added to `ops/FOR-JORDAN.md` by whoever owns that file; gates are ratified with the ladder, so this does not block merging a draft.
