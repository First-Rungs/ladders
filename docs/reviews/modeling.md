# Review: Modeling 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #553, branch `parallel-08/modeling`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (216 pass, 0 fail), `node tools/check.mjs` (429 ladders, all pass) and `node site/build.mjs` (429 ladders built) pass after fixes.
2. **Format.** Four named rungs, 16 can-dos (4, 4, 4, 4), head, hands and heart on every rung. IDs follow `modeling-<order>-<facet>-<n>` in file order; every can-do starts with "Can" and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid", hype or Patrol Family words.
3. **Sources and links.** Opened: FTC Modeling scams (upfront fees, required photographers, pressure to sign), Model Alliance Child models (New York Child Model Act, federal bill, help lines), New York State DOL Child Model FAQ (permits, hours, schooling, trust accounts), U.S. DOL child entertainment table (state rules, models named in several states). All support what they are cited for. KidsHealth Stage fright returned a client error to the fetcher (likely bot blocking, not a dead page): unverified. Unverified: KidsHealth Body image, NDEO, Canva, Model Alliance home page. Replaced links reuse URLs already on live ladders.
4. **Originality.** Can-dos, summaries and safety notes are First Rungs' own wording; nothing copied or closely reworded from FTC, Model Alliance or the labour pages.
5. **Automation check.** Virtual models and generated images are named in the dossier; the ladder centres on live presence, crew teamwork, judging offers and rights over one's own image (rung 4 contract can-do asks who owns the images).

## Points checked hardest
- **Calibration: Fashion Design 10 not met; moved to 5.** Fashion Design 10 asks for woven and knit fabrics, fibres and care labels, a garment sketch on a figure template and a swatch page. This ladder teaches none of them. Fashion Design 5 asks for color matching and contrast, an idea board around a theme, putting a look together on purpose and kind talk about bodies. The mood board (rung 3), the kind-words and right-to-refuse heart can-dos (rungs 1 and 4) meet it once rung 3 head-1 names the colours, shapes and patterns chosen for each look; that wording was added.
- **Changing areas and fittings.** The draft had a dresser helping the learner change. Now the learner changes alone over a base layer, is never alone with an adult, and an agreed dresser helps only with fastenings; fittings follow the Fashion Design 25 fitting rules (close-fitting clothing, never underwear alone, open room, adult present, ask before touching, no weight talk, measurements private). No photos backstage.
- **Sexualisation and objectification.** No rung asks for anything sexualising. Made explicit: no swimwear, underwear, revealing outfits or adult-style poses; the learner can refuse any outfit, pose, makeup or location and the shoot stops when they do. Scope now says so.
- **Photos of minors online.** Rung 1 photos stay private; rung 3 sharing follows the approved Esports and Game Development online pattern, now with the parent-managed account under the platform's minimum age and location data removed. No new gate needed for this.
- **Scams.** Rung 3 heart-1 and rung 4 head-1 match the FTC signs; every offer goes to a parent and the learner never pays, sends photos or meets anyone.
- **Body image.** Rung 1 heart-1 (three things they like that are not about looks) is sound. Rung 4 heart-1 was not observable ("look after their health and body image"); reworded to explaining the right to refuse, including any request to change their body, and naming where to get help.
- **Professional paid work.** Rung 4 only studies the business, rules and contracts (practice only, nothing signed). Paid work while a minor is the Safety Gate below.
- **First Rungs' own site.** Not cited as a way to learn. The Fashion Design ladder is cited as a source for the placement (GitHub link, as Cosplay and Tie-Dye do), not as a way to learn.

## Findings, ranked
1. **counts_toward Fashion Design 10 overstated (fixed: now 5).**
2. **A dresser helping a minor change, no base layer or two-adult rule, and fittings not covered (fixed).**
3. **No explicit bar on revealing outfits or adult-style poses (fixed in rungs 2 and 3 and scope).**
4. **Misattributed video (fixed).** Rung 1 credited posture videos to SciShow Kids, which does not cover them; replaced with GoNoodle (movement and dance, used on live ladders).
5. **Bare-domain links (fixed).** Rung 2 linked the 4-H home page and the YouTube home page; replaced with the Missouri 4-H Fashion Revue page and the National Theatre channel, both on live ladders.
6. **Rung 4 heart-1 not yes/no observable (fixed).**
7. **Mixed spelling (minor, not changed).** This ladder uses British spellings; Fashion Design uses American. No house rule yet.

## Fixes made
- `ladders/modeling/ladder.yaml`: counts_toward fashion-design 5; scope bars revealing outfits and poses and paid work while a minor; Fashion Design source added for the placement and fitting rules.
- `ladders/modeling/rungs/walk-and-pose.md`: video link replaced; safety note says everyday clothes.
- `ladders/modeling/rungs/show-the-clothes.md`: hands-2 reworded (alone, base layer, dresser for fastenings only); safety entries for hands-1 and hands-2 with Fashion Design 25 fitting rules; Safety section rewritten; program and video links replaced; mentor check synced.
- `ladders/modeling/rungs/plan-a-shoot.md`: head-1 names colours, shapes and patterns; outfit and pose limits and right to stop; online sharing note completed; mentor check synced.
- `ladders/modeling/rungs/know-the-business.md`: heart-1 reworded; Safety section names the held gate.
- `ladders/modeling/CHANGELOG.md`, `docs/dossiers/modeling.md`: placement now Fashion Design 5.

## Safety Gate for Jordan
**Modeling: professional modeling while a minor.** Agencies, castings and paid shoots carry real risk of exploitation, scams, unsupervised contact with adults and pressure to change one's body. The ladder now stops at school and community shows, planned shoots with people the family knows, and studying the business. Should First Rungs:
(a) keep professional modeling while a minor outside the ladder: no rung asks for agency signing, castings or paid work, and rung 4 stays study only (contracts practice, nothing signed);
(b) allow professional work at rung 4 only through a licensed agency that charges no upfront fees, under the state's child performer permit, hours, schooling and trust-account rules, with a parent present at every booking, fitting and shoot;
(c) hold the whole ladder back from publication until a youth model advocate reviews it.
Recommendation: (a). The skill is complete without paid work, and (a) follows the same line as other gates that keep the riskiest step outside a minor's ladder. No approved pattern covers it; photos online follow the approved Esports and Game Development pattern and fittings follow the Fashion Design 25 fitting rules.

## Ready to merge
Yes, as a Draft. The Safety Gate waits on Jordan; as with other gates, it is ratified with the ladder and does not block merging a draft.
