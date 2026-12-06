# Review: Textile and Apparel Manufacturing 1.0.0 (field ladder, new draft)

Written by the Independent Review (did not write the draft), on branch `parallel-02/textile-and-apparel-manufacturing`. Trades & making. Rungs 0 to 100 by tens plus 5, 15 and 25; 14 rungs, 58 can-dos. Wave three, batch 02.

**Verdict: PASS WITH FIXES** (as a Draft). The Textile Institute's CText ATI sat at 100, but the Institute itself rates it equal to a good honours degree; it moves to 90, and managing a whole plant moves to beyond 100, so 100 reads as a recognised master practitioner with the master's degree kept as a label. One wrong link fixed, habits reordered, three safety notes tightened. The rung 40 Safety Gate is sound; option (a) stands, with small additions.

## Checks
1. **Build and tests.** Before and after fixes: `npm run check` (413 ladders, all checks passed), `node site/build.mjs` (413 ladders, 3122 rung pages) and `npm test` (215 of 216 pass; the one failure is "api/_ladders.js is up to date", expected this wave because of the new catalog row; `api/_ladders.js` was restored with `git checkout`, not committed). The check notes no `catalog/field-interests.csv` row for this field (follow-up).
2. **Diff.** `ladders/textile-and-apparel-manufacturing/`, `docs/dossiers/textile-and-apparel-manufacturing.md`, `icons/textile-and-apparel-manufacturing.svg`, this review, and one added line in `catalog/catalog.csv`. Nothing else.
3. **Format.** Field shape right (0 to 100 by tens plus 05, 15, 25), one file per rung; four or five can-dos per rung with head, hands and heart on every rung; IDs `textile-and-apparel-manufacturing-<NN>-<facet>-<n>`; every can-do starts with "Can" and has a mentor check; headings present; three or more kinds of ways to learn per rung; version 1.0.0, status draft, `counts_toward: []`, no parent. No "kid"/"kids", Patrol Family words, hype, exclamation marks, emoji, dates or named advisers.
4. **Catalog row.** `field`, `authored`, Trades & making, no parent; O*NET 51-6021, 51-6031, 51-6061, 51-6062, 51-6063, 51-6064, 51-6091 and 51-6099 are the textile, apparel and furnishings production codes and match the field-traits line (51-6099 has no Work Styles data and is rightly left out of `basis.careers`). CIP blank is honest. Apprenticeship `n` (no RAPIDS title confirmed). Youth sources "merit badge: Textile; 4-H: Sewing" are named under their owners. Priority 3 against 2 on the sibling wave-three rows, and the note reads "Added for wave three batch 02" where siblings say "Added for ops/parallel-200 wave three batch NN": wording only, for the consolidation pass.
5. **who_masters.** Checked against the field-traits line (release 31.0; styles Dependability 2.08, Attention to Detail 2.06, Cautiousness 1.82, Perseverance 0.73, Stress Tolerance 0.72; distinctive only Cautiousness +0.08; interests R then C; values Support then Relationships). Leading with Thinking before acting (the only distinctive style) is right. The draft then put Attention to detail ahead of Following through, against the `styles` order; swapped, with the summary following. Plain names and codes match `catalog/work-styles.csv`; every habit is a tendency grown on rungs that hold the can-dos named. Basis `onet-careers`, release "31.0", seven careers: correct.

## Sources verified
Opened this review (six pages, plus one catalog index):
- **Textile Institute, professional qualifications.** LTI: good knowledge with a specialism, one to five years. CText ATI: broad, high knowledge with a specialism, two to ten years, and "considered equivalent to a good honours degree". CText FTI: a major personal creative contribution to the industry. This drives finding 1.
- **NC State catalog, M.S. Textiles.** Thirty credits; specializations in textile design and fashion, branding and retail, textile technology and textile management; supervised or thesis research. Supports rung 100's label (the CHANGELOG's concentration names were close, now matched).
- **NC State catalog, Wilson College undergraduate index.** Lists the B.S. in Textile Technology and Textile Engineering; now the bachelor's link at rung 70.
- **O*NET 51-6031.00.** Monitoring machines, loading thread, positioning work under the needle, adjusting settings, inspecting and measuring, replacing needles. Supports rungs 40 and 50.
- **ASTM Committee D13.** Committee on Textiles, 312 standards. Supports rungs 50 to 100.
- **AATCC home page.** Test methods, online test method modules (colorfastness, laundering, color vision and evaluation), student chapters, proficiency testing. Supports the use.
- **PBS North Carolina, "From Field to Fabric".** An episode of a quilting television series that follows calico from cotton fields to a print works and finishing plant. The ways-to-learn title is accurate.
- Already cited on live ladders (counted as previously checked): Textile merit badge, DOL "what jobs are off-limits", OSHA Outreach, Wisconsin 4-H projects, Ohio State sewing safety rules, Spin Off, Craft Yarn Council, Open Library weaving book, Ellen MacArthur Foundation. Not opened (unverified): National Agriculture in the Classroom resource 787, University of Tennessee color guide, Utah State sewing supplies, Science Buddies tie-dye.

## Calibration
- **Rung 100 (fixed).** The draft defined 100 by the master's degree and the CText ATI and asked the learner to "lead a plant". A plant manager's job is past what a highly capable 24-year-old does, as the Arts and Entertainment Management review found for department heads; ATI is an honours-degree equivalent with experience, a chartered practitioner rather than a master. Now: rung 100 leads a product line or development program to production, publishes an original method others use and sets a fair-work standard; the master's degree stays as a label with a note that it is not enough on its own; ATI sits at 90 beside cross-department leadership and standards work; FTI, a doctorate and plant management sit beyond 100.
- **Rungs 70 and 80** (bachelor's graduate as technologist or shift supervisor; LTI-level trials, statistics and costing) step evenly into the new 90 and 100.
- **Bottom (0 to 30).** Concrete and welcoming: labels and sorting the laundry (0), unravelling scraps under a lens (5), drop-spindle yarn (10), card-loom weaving, finger knitting and wet felting (15), food-color dyeing with an adult (20), a kitchen-table production line under the Sewing Basics gate (25), simple fabric tests and pass-or-reject inspection (30). Each is a real step and frames the craft as a way to see the industrial process, which keeps it apart from Fiber Arts and Tie-Dye.
- **Neighbours.** Tailoring and Sewing puts the industrial machine gate at 50 for a one-off workroom; here it sits at 40 in a training lab, which is reasonable for a production ladder whose 40 is about lab study. Fashion Design keeps design; scope says so.

## Can-do quality and automation
Can-dos are observable and in First Rungs' own words; nothing copied from the merit badge, 4-H, O*NET or the Textile Institute. Automation is handled well: software markers and instrumental color matches are judged (60), time studies and trials are read and improved (25, 50, 80), supplier and technology claims are tested (90). No change needed.

## Safety
- **Rung 20 (tightened).** Plant dyeing invites metal mordants; now alum only, no copper, tin or chrome.
- **Rung 30 (tightened).** Rung 20 uses vinegar and rung 30 adds bleach; added that bleach is never mixed with vinegar, ammonia or other cleaners.
- **Rung 40 Safety Gate (judged, small additions).** Qualified adult named (the program's instructor), trained and watched on each machine, guards, hair, sleeves, instructor in the room: this matches the approved Tailoring and Sewing rung 50 gate. Added from that gate and the O*NET task list: foot off the pedal and power off before hands go near the needle, knives or rollers; dye equipment and steam presses under the lab's heat and chemical rules with eye protection and the safety data sheet. Youth employment rules are named correctly (29 CFR 570.33 keeps 14- and 15-year-olds out of manufacturing workrooms and off power-driven machines; hazardous orders bar all minors from forklifts and from balers and compactors; states may be stricter). Plant visits observation only.
- **Options.** (b) a finer rung 35 would break the wave-three field shape (05, 15, 25 only) and, as the Tailoring and Sewing review found for its rung 45, adds little: no can-do below 40 needs an industrial machine. (c) an instructor beside the learner until 50 is stricter than the approved pattern and would stop rung 50's timed work. (a) is right.
- Rungs 25, 50, 60 and 70 notes (Sewing Basics gate reused, lab tests under the instructor, floor work as a supervised intern, lockout only by authorized workers) are sound.

## Findings, ranked
1. **CText ATI at 100 and "lead a plant" at 100 (fixed).** ATI moved to 90; plant management beyond 100; rung 100 reframed as a recognised master practitioner with the degree as a label.
2. **Rung 70 bachelor's credential linked to the M.S. page (fixed).** Now the NC State undergraduate textiles catalog page.
3. **Habits out of `styles` order (fixed).** Following through now precedes Attention to detail.
4. **Metal mordants not ruled out at 20; bleach mixing not named at 30 (fixed).**
5. **Rung 40 gate missing power-off and chemical rules (fixed).**
6. **Catalog row note wording and priority (follow-up, not changed).**

## Fixes made
- `ladders/textile-and-apparel-manufacturing/ladder.yaml`: summary, who_masters order and summary, Beyond 100 note, crosswalk (ATI to 90 with note, master's note, bachelor's URL), Textile Institute source use.
- `rungs/020.md`, `rungs/030.md`, `rungs/040.md`: safety text as above (front matter and body).
- `rungs/070.md`: bachelor's URL. `rungs/090.md`: CText ATI credential and evidence. `rungs/100.md`: head-1 and hands-1 wording (IDs unchanged), ATI removed, evidence and example.
- `CHANGELOG.md` and `docs/dossiers/textile-and-apparel-manufacturing.md`: follow the above; dossier points here. The dossier's open question on a rung 35 is answered above.

## Follow-ups (shared files)
- `catalog/catalog.csv`: align the row's note with siblings ("Added for ops/parallel-200 wave three batch 02 ...") and confirm priority 3.
- `catalog/field-interests.csv` and `catalog/breadth.csv` rows for this field.
- `api/_ladders.js` regeneration when landing.
- `brand/ICON-MAP.csv` row; `catalog/institutions.csv` rows for the Textile Institute, AATCC and ASTM if missing.
- Back-links: Sewing Basics and Fiber Arts may name this field in `feeds`; Tailoring and Sewing and Fashion Design in related ladders.

## Ready to merge
Yes, as a Draft, once the coordinator regenerates `api/_ladders.js`. The rung 40 Safety Gate is held for Jordan.
