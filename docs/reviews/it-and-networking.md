# Review: IT Support and Networking 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #142, branch `parallel-08/it-and-networking`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (80 ladders, all pass), `node site/build.mjs` (80 ladders, 769 rung pages) pass before and after the fixes.
2. **Format.** Rungs 0, 5, 10, 15, 20, 25, 30, then every ten to 100; 14 rung files, 3 to 5 can-dos each, head, hands and heart on every rung. IDs follow `it-and-networking-<2-digit rung>-<facet>-<n>`; every "How a mentor checks it" list matches its can-dos. Every can-do starts with "Can". No points, percentages, retired or hype words, or borrowed idiom from other projects. One age reference found and removed (rung 100, "by their mid-twenties").
3. **Sources.** Seven new URLs opened. Confirmed: CompTIA Network+ (five domains, A+ plus 9 to 12 months of experience recommended, which fits rung 60); O*NET 15-1232.00 and 15-1231.00 (support and network support tasks, rungs 40 to 60); U.S. EPA electronics recycling (remove batteries, lithium-ion never in household bins, rung 15); Raspberry Pi documentation (getting-started hub). The CCNA and CCNP Enterprise URLs land on Cisco's Enterprise certifications overview, which names each credential in order (CCST, CCNA, CCNP, CCIE) and links to its own page: acceptable, not ideal. Opened by the drafter: CCIE Enterprise Infrastructure, CompTIA A+, Digital Technology merit badge. Unverified this run (already cited on live ladders): Cisco Networking Academy, Packet Tracer, Carnegie Mellon INI, NIST NICE, Khan Academy, Common Sense Education, CISA, MDN, OverTheWire, CyberPatriot, Hello Ruby, Colorado 4-H, apprenticeship.gov, Raspberry Pi projects.
4. **Originality.** Can-dos and summaries are First Rungs' own wording. CompTIA, Cisco and O*NET are named as credentials and sources only; the merit badge is cited as a source and a way to learn, never as a rung title.

## Points checked hardest
- **Calibration 0 to 30: small enough steps.** 0 device care, 5 files and connecting, 10 own-device upkeep, 15 inside the computer, 20 troubleshooting method, 25 home network, 30 build and set up. Each step adds one idea. Cybersecurity 30 (addresses, names, ports, Linux command line) and IT 25 to 40 agree; Electrical Trade 30 (solder, breaker map with an adult) is a comparable hands-on load to IT 30.
- **Calibration 50 and 100.** Rung 50 (entry IT support, CompTIA A+) matches Electrical Trade 50 (ready for an apprenticeship) and Software Development 50 as the start of the Commit zone. Rung 100 (CCIE level, design, judging automated change, growing engineers) matches the shape of Cybersecurity 100 and Software Development 100. CCIE is usually earned after years of work, so the evidence line rightly accepts a master's degree with an expert record instead. This is not a licensed field, so no license band applies.
- **Credential placements.** A+ 50, Network+ 60, CCNA 70, CCNP 80, CCIE 100. CCNA at 70 is generous (many earn it within a year or two of A+), but rung 70 asks for more than CCNA (identity, cloud, multi-site, restores), and mappings are proposals. Leave for expert review.
- **Automation.** 50 judges automated fixes, 80 and 100 direct and check automated changes. Two gaps fixed: rung 20 now judges AI assistant answers as well as search results; rung 70 scripts include AI-drafted ones the learner tests and reviews.
- **Safety Gate decision.** Physical risk (opening a computer, power supplies, swollen batteries) is real but modest and appears first at rung 15: one gate there, carried to the first full build at 30. Network testing at 25 and 60 is not a new gate: the can-dos need ownership or written authorization, which is the Cybersecurity testing rule already before Jordan, so those rungs point to it. Rung 25's ping can-do is harmless on one's own devices and public sites; its safety note was overstated and is now precise.

## Findings, ranked
1. **Age reference in rung 100 summary (fixed).**
2. **Rung 25 safety note overstated** ping as a legal risk (fixed: names what may be checked and what waits for the testing rule).
3. **Automation gaps at 20 and 70 (fixed).**
4. **"a child" in rung 0 standard text (fixed to "the learner").**
5. **Dossier said "later in this batch" and "the batch file" (fixed).** Plan context does not belong in a public dossier.
6. **CCNA and CCNP URLs resolve to an overview page** (open, minor; point each to its own Cisco page when an expert reviews).
7. **`feeds` lists computer-building**, a planned skill ladder that counts toward this one rather than one this ladder feeds; harmless while it does not exist (open; Coordinator may drop it when Computer Building lands).
8. **Rung 50 printer work:** body now says a laser printer's fuser cools first.

## Fixes made
- `rungs/000.md`: Safety says "the learner".
- `rungs/020.md`: hands-2 covers AI assistant answers; mentor check synced.
- `rungs/025.md`: hands-1 safety why rewritten.
- `rungs/050.md`: fuser note in Safety.
- `rungs/070.md`: hands-2 reframed for AI-drafted scripts; mentor check synced.
- `rungs/100.md`: age reference removed.
- `docs/dossiers/it-and-networking.md`: plan wording removed; sources-opened list updated.

## Safety Gate for Jordan
**IT Support and Networking (draft, PR #142): rung 15 Safety Gate, opening computers.** Rung 15 is a finer rung for the first time the learner opens a computer. An adult is present; the computer is unplugged and static discharged; the learner removes and refits parts such as memory and a drive. The power supply, old monitors, microwaves and anything marked high voltage are never opened by anyone at this level, and swollen or damaged lithium batteries are left to an adult for proper recycling. Rung 30 (first full build or upgrade) keeps the same rules with a mentor or qualified adult nearby for the first build, and the power supply installed whole. Network work does not add a gate: router changes at 25 are made with the parent who owns the router, and traffic capture at 60 happens only on networks the learner owns or is authorized in writing to monitor, under the Cybersecurity testing rule. Options: (a) approve as written; (b) move the gate to rung 30 and let rung 15 be picture-and-model only, with no opening of a real computer; (c) no gate, keep the rules as safety notes only, since the risk with an unplugged, closed power supply is low. Recommendation: (a). It follows the Robotics rung 35 pattern for tools and batteries, the first hands-on look inside is where the rules are learned, and the network rungs reuse the Cybersecurity testing gate rather than adding a second rule.

## Ready to merge
Yes, as a Draft. The Safety Gate goes to `ops/FOR-JORDAN.md` (not edited by this review); as with other ladders, gates are ratified with the ladder and do not block merging a draft.
