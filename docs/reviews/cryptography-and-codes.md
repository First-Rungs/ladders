# Review: Codes and Ciphers 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #324, branch `parallel-08/cryptography-and-codes`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (252 ladders, all pass), `node site/build.mjs` (252 ladders, 2027 rung pages) pass before and after the fixes.
2. **Format.** 4 named rungs, 18 can-dos (4, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order (`cryptography-and-codes-4-hands-2`), numbered in file order per facet. Every can-do starts with "Can", is yes/no observable and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid", hype, exclamation marks or Patrol Family words. No dates outside the changelog version line.
3. **Sources and links.** Opened: CryptoClub Project about page, Simon Singh's The Code Book page, Code.org videos, CS50's Introduction to Cybersecurity, Signs, Signals, and Codes merit badge page. Unverified (not opened, all reused from live ladders): CS Unplugged, Khan Academy Computers and the Internet, picoCTF, CyberChef, First Rungs Cybersecurity page.
4. **Originality.** Can-dos, summaries and examples are First Rungs' own wording. Rungs 3 and 4 reuse the can-do text of Computer Science 20 and Cybersecurity 20 word for word; that is First Rungs' own text, and reuse is the existing pattern for skill rungs that meet a field rung. Nothing is taken from the merit badge requirements.
5. **Merit badge.** Signs, Signals, and Codes (Scouting America) appears only as a cited source in `ladder.yaml` and as an attributed outside program under ways to learn on rungs 1 and 2, the pattern used on many live ladders. It is never presented as a First Rungs badge or used as a rung name.

## Points checked hardest
- **Calibration: confirmed.** Bits and Packets carries all four Computer Science rung 20 can-dos (bits and binary to 31, packets, encode and decode, private information). Breaking and Defending carries all four Cybersecurity rung 20 can-dos (CIA triad, simple cipher vs modern encryption, beginner puzzles on a learner range, refusing to enter others' accounts) and adds frequency analysis. `counts_toward` stays at 20 for both. The ladder touches Computer Science 25 head (keyed substitution cipher) and Cybersecurity 30 (picoCTF), but does not meet the rest of either rung, so 20 is right.
- **Cybersecurity testing rule: now respected exactly.** The draft's rung 4 body and dossier said "never ... without written permission from its owner", which reads as if testing a real system is fine with permission. The testing rule for rung 20 is learner ranges, competitions or the learner's own devices only, never real systems. Fixed in the rung 4 safety entries, the Safety section and the dossier, using the Cybersecurity 20 wording (names the US Computer Fraud and Abuse Act and the UK Computer Misuse Act).
- **Online accounts.** picoCTF and similar ranges follow the approved online pattern (parent approves the account within the site's rules and knows the platforms). No new Safety Gate.
- **Automation check.** CyberChef breaks classical ciphers instantly; the ladder asks for hand methods plus judging why modern encryption resists them. Sound.

## Findings, ranked
1. **Testing-rule loophole on rung 4 (fixed).** See above.
2. **CryptoClub source note overclaimed (fixed).** The opened page supports "cryptography as a route into mathematics for middle grades" but does not set out an order of shift, substitution and keyword ciphers or frequency analysis; the `used_for` line now says only what the page supports.
3. **Book title vs page (fixed).** The Simon Singh page is about The Code Book and only mentions the young people's version; the ways-to-learn title now says so.
4. **Laser pointers (fixed).** Rung 2 light signalling now says a torch or lamp, never a laser pointer.
5. **Overlap with Morse Code and Signals (fixed in scope).** Scope now sends signalling in depth to that ladder.
6. **Spelling (minor, not changed).** "practise" and "torch" follow the British usage seen elsewhere; leave for Brand.

## Fixes made
- `ladders/cryptography-and-codes/ladder.yaml`: CryptoClub `used_for`; scope boundary with Morse Code and Signals.
- `ladders/cryptography-and-codes/rungs/breaking-and-defending.md`: both safety entries and the Safety section aligned with the Cybersecurity testing rule; book title.
- `ladders/cryptography-and-codes/rungs/signals-and-shifts.md`: no laser pointers; book title.
- `ladders/cryptography-and-codes/rungs/secret-alphabets.md`: book title.
- `docs/dossiers/cryptography-and-codes.md`: safety line and sources opened.

## Safety Gate for Jordan
None. Rung 4 follows the approved Cybersecurity testing rule and the approved online pattern.

## Ready to merge
Yes, as a Draft. No shared-file follow-up: the parent field ladders do not back-link their skill ladders (Cyber Hygiene is not listed either), the catalog row already names the ladder and the merit badge, and the ladder shares the Cybersecurity icon.
