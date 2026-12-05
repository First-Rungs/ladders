# Review: App Making 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #331, branch `parallel-08/app-making`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `node tools/check.mjs` (all checks pass) and `node site/build.mjs` pass before and after the fixes.
2. **Format.** 4 named rungs, 18 can-dos (4, 4, 5, 5). Head, hands and heart on every rung. IDs use the rung order (`app-making-4-hands-2`), numbered in file order per facet. Every can-do starts with "Can", is observable and has a mentor check that matches the "How a mentor checks it" list. No ages, points, percentages, "kid", hype or Patrol Family words. The changelog version line is the only date. Brand names (MIT App Inventor, Code.org App Lab) appear only as tools and examples.
3. **Sources and links.** Opened: Apple Developer Program enrollment help (the account holder must be of the legal age of majority in their region: confirmed), FTC children's privacy page (COPPA hub with the six-step compliance plan, FAQs and parental-consent guidance: confirmed as a guidance hub), W3C WCAG overview (confirmed), MIT App Inventor tutorials (beginner tutorials listed: confirmed), Google Play Console account page (identity details only; it states no age rule). Unverified in this review: Congressional App Challenge, MIT App Inventor get-started page, Code.org CS Discoveries, CS50x, Colorado 4-H computer science project (the last three are reused from live ladders).
4. **Originality.** Rung text is First Rungs' own wording. Rungs 3 and 4 reuse Software Development rungs 20 and 40 closely; that text is First Rungs' own, as on Web Page Building.

## Points checked hardest
- **Calibration against Software Development rung 40: sound.** Rung 4 carries all five can-dos of field rung 40 (modules, a released app with interface and stored data, automated tests, an accessibility fix, collecting only needed data with a plain note). Rung 3 carries all five of field rung 20. `counts_toward: software-development 40` stands.
- **Computer Science rung 15: met by rungs 2 and 3.** Variables and stored data (2 head-1), if and else with a kept list or score (2 hands-1, hands-2), named parts (3 head-1) and a tester's change (3 heart-1). Stands.
- **Releasing while a minor.** Apple's enrollment page asks for the legal age of majority; the draft's parent-managed account is the right answer. Google Play's age rule was not confirmed on the page opened, so the source entry now names Apple only and the safety text says "held by adults (Apple asks that the account holder be a legal adult in their region)".
- **Data from children.** The draft wrote "no personal information from users under 13". That is an age in rung text and narrower than the law's framing. Reworded to the Web Development rung 60 wording: no personal information knowingly collected from children covered by children's privacy law (such as the U.S. COPPA rule) unless the adult responsible has met its parental-consent rules.
- **Contact with users.** Reviews and messages are read with a parent and no personal details are shared; now also in the `safety` entry, not only the body.
- **Automation check.** AI tools now generate screens and code. The ladder centres on designing for a real person, testing with them, accessibility, structure the learner can explain, and deciding what data not to collect. Acceptable.

## Findings, ranked
1. **Age threshold in rung text (fixed).** "under 13" replaced with the COPPA wording already used on Web Development 60 and UX Design 50.
2. **Source overclaimed Google Play (fixed).** The Apple URL was titled as Apple and Google requirements; now Apple only, with the confirmed age rule as `used_for`.
3. **Broken link (fixed).** Rung 1's MIT App Inventor beginner-videos page is now only a redirect placeholder; replaced with the App Inventor tutorials page (beginner tutorials confirmed).
4. **Contact with users missing from the `safety` entry (fixed).** Added to `app-making-4-hands-1`.
5. **Spelling (minor, not changed).** Rung 1 writes "colours"; no house rule yet; leave for Brand.

## Fixes made
- `ladders/app-making/rungs/release-to-real-users.md`: both safety entries and the Safety section reworded (adult-held store accounts, listing and money settings, user contact, COPPA wording without an age).
- `ladders/app-making/rungs/screens-and-buttons.md`: App Inventor tutorials link replaces the redirect.
- `ladders/app-making/ladder.yaml`: Apple source title and notes; FTC `used_for` wording.
- `docs/dossiers/app-making.md`: safety note and sources opened in review.

## Safety Gate for Jordan
None. No physical risk. Releasing follows the approved Software Development rung 50 open-source pattern and the Esports and Game Development online pattern: accounts within each platform's own rules, publishing through a parent-managed developer account while a minor, a parent approving each release and its money settings, user contact read with a parent and no personal details shared. Data collection follows the COPPA line already on Web Development rung 60.

## Ready to merge
Yes, as a Draft.
