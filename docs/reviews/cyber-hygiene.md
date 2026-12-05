# Review: Cyber Hygiene 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #128, branch `parallel-08/cyber-hygiene`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (111 pass, 0 fail), `node tools/check.mjs` (66 ladders, all pass), `node site/build.mjs` (66 ladders, 659 rung pages) pass before and after fixes.
2. **Format.** 4 named rungs, 16 can-dos (3, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order (`cyber-hygiene-3-hands-1`) and are numbered in file order per facet. Every can-do starts with "Can", is observable and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid/kids", hype, exclamation marks or Patrol Family words. "The learner" in every summary.
3. **Rung logic.** Guard the Door (passcode privacy, lock and log out, show a parent) → Strong Sign-ins (passphrases, manager, second step, privacy settings) → Spot the Trick (phishing signs, how harmful software arrives, checking links without clicking, reporting mistakes) → Keep Devices Safe (updates, backups, permissions, one home device with a parent, helping family, refusing unauthorised access). Each is a real step up.
4. **Sources spot-checked (opened).** CISA Secure Yourself and Your Family (phishing, strong passwords and a manager, MFA, updates): confirmed. CISA Secure Our World tip sheet PDF (the same four ways; do not click or engage with phishing): confirmed. Scouting America Cybersecurity merit badge (online safety, ethics, threats and defences including strong passwords and antivirus, internet-connected devices): confirmed, with one wording fix below.
5. **Unverified.** GenCyber (`public.cyber.mil/gencyber/` now redirects to `www.cyber.mil/gencyber`, which serves no readable content); NCSC top tips, CYBER.ORG standards, Common Sense Education, CyberPatriot books, Bitwarden, Khan Academy and Have I Been Pwned were not reopened (all already on the live Cybersecurity ladder).
6. **Originality.** No outside text is copied or closely reworded; the merit badge is cited as a source only. Rung 1 reuses the three can-dos of Cybersecurity rung 0 almost word for word, and rungs 2 and 3 reuse the four can-dos of Cybersecurity rung 10. This is First Rungs' own text and makes the counts_toward claim exact; noted, not changed.

## Points checked hardest
- **counts_toward cybersecurity 10: correct.** Every rung 10 can-do (passphrase and second-step reasoning, trick-message signs, passphrase in a manager with a second step, reporting quickly) is held by rungs 2 and 3. Rung 4 heart-2 matches Cybersecurity 20 heart-1, but the ladder has none of rung 20's CIA triad, ciphers or practice-range puzzles, so 20 would overclaim.
- **Safety.** No testing of any system; suspicious links are never opened to test them; the refusal to enter others' accounts starts the Cybersecurity testing rule. Two can-dos are done with a parent but had empty `safety` lists: rung 2 hands-1 (password manager and recovery) and rung 4 hands-2 (changing a connected home device). Entries added with reasons; body Safety sections already covered both. No new Safety Gate is needed: nothing involves tools, heat, testing or money, and online contact with strangers stays with a parent from rung 1.
- **Automation check.** Filters and auto-update catch much of this; the can-dos ask the learner to judge messages, check settings and help people, which stays human work.

## Findings, ranked
1. **Two parent-supervised can-dos had no `safety` entry (fixed).**
2. **Have I Been Pwned listed for the learner alone (fixed).** Now "with a parent", matching Cybersecurity rung 0.
3. **GenCyber attribution conflict (fixed by neutral title; link unverified).** The draft said National Security Agency; the live Cybersecurity ladder says Department of Defense and National Science Foundation. Title now names no sponsor. Recheck the URL across both ladders.
4. **Merit badge source overstated "at home" (fixed).** The requirement covers internet-connected devices generally.
5. **Plan context in the dossier (fixed).** Removed "already with Jordan" and "drafted later in this batch".
6. **`feeds: it-and-networking` points to a ladder not yet in the repo (open, not blocking).** Checks pass; the link resolves once that ladder lands.

## Fixes made
- `ladders/cyber-hygiene/rungs/strong-sign-ins.md`: safety entry for `cyber-hygiene-2-hands-1`.
- `ladders/cyber-hygiene/rungs/keep-devices-safe.md`: safety entry for `cyber-hygiene-4-hands-2`; Have I Been Pwned title says "with a parent".
- `ladders/cyber-hygiene/rungs/spot-the-trick.md`: GenCyber title made neutral.
- `ladders/cyber-hygiene/ladder.yaml`: merit badge `used_for` wording.
- `docs/dossiers/cyber-hygiene.md`: removed plan context; matched the source wording; noted the added safety entries.

## Safety Gate for Jordan
None.

## Ready to merge
Yes, as a Draft. Follow-ups for shared files: add `cyber-hygiene` to the Cybersecurity ladder's skill links or `feeds` back-link if the site uses them; verify the GenCyber URL on both ladders.
