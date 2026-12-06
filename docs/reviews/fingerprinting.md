# Review: Fingerprinting 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-03/fingerprinting`, uncommitted worktree changes.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (216 pass, 0 fail), `npm run check` (427 ladders, all checks pass), `node site/build.mjs` (427 ladders, 3260 rung pages) pass before and after fixes.
2. **Format.** Four named rungs, 4, 4, 4 and (after fixes) 6 can-dos, head, hands and heart on every rung. IDs `fingerprinting-<n>-<facet>-<k>`; new ladder, so 1.0.0 is right. Every can-do starts with "Can", is yes/no observable and has a mentor check. No ages, points or percentages; "Kids" only in proper names (SciShow Kids, Crash Course Kids); no Patrol-Family idiom, hype or company/app mentions.
3. **Calibration.** Rungs 1 to 3 sit between Forensic Science 10 and 15, prints only; same shape as other skill ladders that feed one field rung between 15 and 30. Merit badge credential at the top rung matches Forensic Science 20. `who_masters` does not apply (skill ladder).
4. **Originality.** The visible Scouting America requirements (clear set of prints; identify the three basic pattern types and subcategories; careers) are not copied; our wording is our own. The ladder name is the catalog's generic name; the merit badge title appears only as a credential and link title. The top-rung can-dos deliberately follow Forensic Science 20 (our own text), which is how a skill ladder shows it meets its target.
5. **Automation check.** Sound: `fingerprinting-4-head-2` (software lists candidates, people judge and state limits) and blind verification by a second person.
6. **Safety and consent.** Household materials only (washable ink, pencil graphite, tape, cocoa or cornstarch, clay or soap) with an adult for powder lifts; commercial and magnetic powders, fuming and chemical developers are named only as out of scope and wait for the Forensic Science 25 Safety Gate, which this ladder does not reach. No procedure for any hazardous method. Consent (and a parent's for a child) at rungs 1, 2, 3 and 4; cards private, never posted or put into apps or online tools, returned or destroyed; no dusting other people's belongings or devices; no identifying real people or matching real crimes; a real scene is left alone and reported. No new Safety Gate; nothing for the Safety Gate list. Agrees with the drafter's option (follow the Forensic Science 10 to 25 entries).
7. **Icon.** `icon: forensic-science` (existing, approved); no new SVG. Acceptable; a dedicated fingerprint icon can come later.
8. **Sources.** Opened: Science Buddies (exists; loop, arch, whorl comparison across siblings; signed consent and parent consent for under-18s), Scouting America Fingerprinting page (partly rendered; requirements 4 to 6 visible), Science Olympiad Forensics C (live; scenario-based event, fingerprint resources only linked), AAFS careers (live; criminalistics listed, latent prints not named, so the rung 4 link is a general careers pointer), 4-H STEM (live). FBI Biometric Training and NIST IR 7842 were opened by the drafter and not reopened. Unverified: SciShow Kids, Crash Course Kids, Understanding Science (reused from live ladders). The rung 1 claim that loops are the most common pattern is standard but not supported by the Science Buddies page itself.

## Points checked hardest
- **Counts toward Forensic Science 20 (six can-dos).** The draft met `forensic-science-20-head-1` (why prints are evidence; visible, impressed, latent) only through rungs 2 and 3, and `-hands-1` (ten-print card) and `-hands-2` (household-powder lift with an adult) only as items "held in the portfolio" without the card's labelled boxes and pattern names or the lift method. Under the strict rule the top rung must meet every can-do itself. Fixed: new `fingerprinting-4-head-3` and a widened `fingerprinting-4-hands-2` (with a mentor watching one portfolio lift). The top rung now holds six can-dos and maps one-to-one.
- **Consent and privacy** on every rung that handles another person's prints: present and consistent with Forensic Science 20.

## Findings (ranked)
1. Top rung did not on its own meet `forensic-science-20-head-1`, `-hands-1` and `-hands-2` (fixed).
2. The widened portfolio can-do now includes a powder lift but had no safety entry at rung 4 (fixed).
3. Science Buddies was cited-unopened (now opened and confirmed; dossier and ladder.yaml updated).
4. `fingerprinting-4-hands-2` now bundles card, lift, comparison and blind check; it is one portfolio, but an expert may prefer to split it if a can-do is merged elsewhere (follow-up).

## Fixes made
- `ladders/fingerprinting/rungs/comparing-by-ridge-detail.md`: added `fingerprinting-4-head-3` (why prints are evidence; three kinds of print and how each is made) with a mentor check; widened `fingerprinting-4-hands-2` to a clear, labelled ten-print card with pattern types named and an own latent print lifted with household powder, brush and tape with an adult, mounted and labelled, with a mentor check that watches one lift; new safety entry for `fingerprinting-4-hands-2`; summary says the rung on its own meets Forensic Science 20.
- `ladders/fingerprinting/ladder.yaml`: scope and Forensic Science source `used_for` now say the top rung itself meets rung 20; Science Buddies `used_for` says opened at review.
- `docs/dossiers/fingerprinting.md`: counts-toward mapping rewritten to top-rung can-dos; "what finishing means" updated; Science Buddies moved to opened.
- `ladders/fingerprinting/CHANGELOG.md`: notes the six-can-do top rung and the review fix.

## Follow-ups
1. Consider splitting `fingerprinting-4-hands-2` if an expert finds it too bundled.
2. Expert review by a latent print examiner or forensic science teacher before promotion beyond Draft.
3. Possible dedicated fingerprint icon.

## Web use
Five WebFetch calls (Science Buddies, Scouting America, Science Olympiad, AAFS, 4-H). No curl.

## Ready to merge
Yes, as a Draft.
