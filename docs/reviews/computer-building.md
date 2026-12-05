# Review: Computer Building 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #157, branch `parallel-08/computer-building`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (92 ladders, all pass) and `node site/build.mjs` (92 ladders, 840 rung pages) pass before and after the fixes.
2. **Format.** 4 named rungs, 16 can-dos (4, 4, 4, 4). Head, hands and heart on every rung. IDs use the rung order (`computer-building-3-head-2`) and are numbered in file order per facet. Every can-do starts with "Can", is yes/no observable and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid"/"kids", hype or Patrol Family words. Each rung has 3 distinct kinds of ways to learn. Only the changelog version line carries a date.
3. **Sources and links (spot-checked with a fetch).** U.S. EPA electronics donation and recycling (reuse, wiping data, separate battery recycling, no lithium-ion in the bin): confirmed. CompTIA A+ Core 1 and 2 (hardware, installing RAM, CPUs and storage, troubleshooting, OS installation): confirmed. Scouting America Digital Technology (compare computers, mobile devices and consoles; backups; e-waste recycling; taking apart an old device is suggested in its guidance, not required): confirmed, source note corrected. Cisco Networking Academy: the home page resolves but does not itself name IT Essentials; the course title is unverified (the same link is used on ten live ladders). Hello Ruby: the site resolves; the book title "Journey Inside the Computer" is not on the fetched page and is unverified. Unverified (not opened): Khan Academy, Raspberry Pi documentation, Colorado 4-H, CyberPatriot (all reused from live ladders). The firstrungs.org IT Support and Networking link is built by the site (page present in `site/dist`).
4. **Originality.** Can-dos and summaries are First Rungs' own wording. The merit badge is cited as a source and a program, never used as if it were ours. Rung 1 and rung 2 reuse wording from IT Support and Networking rungs 15, which is First Rungs' own text.
5. **Automation check.** Rung 3 head-2 asks the learner to judge parts lists from websites, stores and AI tools and find their mistakes. Right.
6. **Icon.** `icons/computer-building.svg` follows brand/ICONS.md: 48 grid, ink line 2.25, one green idea (the screwdriver), reads at 24 px, distinct from the IT Support and Networking router and the Robotics head. The screwdriver handle ran past the 4-unit padding on the right; fixed.

## Points checked hardest
- **counts_toward it-and-networking 30: right.** Rung 30 asks for parts that work together with trade-offs (rung 3 hands-1), assembly with OS and drivers (rung 4 hands-1), accounts, updates and backup (rung 4 hands-2, which goes further by restoring a file) and careful handling (rung 4 heart-1). Every rung 30 can-do is met. Rung 2 matches rung 15 as the dossier says.
- **Safety: sound, no new gate.** Rungs 2 and 4 carry the IT Support and Networking rung 15 and 30 rules (Robotics rung 35 pattern): unplugged, static discharged, power supply and monitors never opened, swollen batteries left to an adult, a mentor nearby for a first build. Spending money stays the parent's choice at rung 3. Rung 2 hands-2 (tracing cables inside an open computer) had no safety entry; added.
- **Step sizes.** Know the Parts (no tools) → Inside an Old Computer (open with an adult) → Plan a Build (no tools, money decisions) → Build and Set Up. Each is a real step up and fits the 0 to 30 range.

## Findings, ranked
1. **Rung 2 hands-2 not flagged in `safety` (fixed).** It is done inside an opened computer.
2. **Icon padding (fixed).** Handle corner reached about x 46 of 48; now inside the frame.
3. **Rung 4 head-1 vague (fixed).** "reading the motherboard's signals" is now "beep codes or warning lights".
4. **Rung 4 mentor check (fixed).** It asked the mentor to disconnect a cable "before the first start"; now done with the power off and names a cable or memory stick.
5. **Merit badge source note overstated (fixed).** Taking apart a device is suggested guidance, not a requirement.
6. **Unverified titles (open, minor).** Cisco "IT Essentials" and Hello Ruby "Journey Inside the Computer" were not confirmed on the fetched pages; an expert reviewer can check them.

## Fixes made
- `ladders/computer-building/rungs/inside-an-old-computer.md`: safety entry for `computer-building-2-hands-2`.
- `ladders/computer-building/rungs/build-and-set-up.md`: head-1 wording and its mentor check (front matter and body kept in sync).
- `ladders/computer-building/ladder.yaml`: Digital Technology source note.
- `icons/computer-building.svg`: screwdriver handle smaller and moved inside the padding.

## Safety Gate for Jordan
None. The ladder reuses the IT Support and Networking rung 15 and 30 rules (Robotics rung 35 pattern).

## Ready to merge
Yes, as a Draft. Follow-ups in shared files: add `computer-building,computer-building` to `brand/ICON-MAP.csv`; IT Support and Networking already names Computer Building in its scope and rung 30 summary, so it may also list `computer-building` in its related ladders if the Coordinator wants the back-link.
