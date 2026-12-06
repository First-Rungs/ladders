# Review: Circus, Variety and Stunt Performance 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft), branch `parallel-02/stunt-and-circus-performance`. Arts. Rungs 0 to 100 by tens plus finer rungs 5, 15 and 25; 64 can-dos. Wave three (row 63 of `catalog/coverage/new-ladders.csv`).

**Verdict: PASS WITH FIXES** (as a Draft). The ladder is safe in structure, well calibrated and in First Rungs' own words. Fixes are small: the SAG-AFTRA stunt coordinator eligibility was described inaccurately, the rung 70 gate left out a minor's right to refuse hazardous work, one rung 30 example implied a real stumble, and the École nationale de cirque preparatory programs are taught in French. One catalog wording problem is listed as a follow-up. Two Safety Gates (25 and 70) go to Jordan.

## Checks
1. **Build and tests.** `npm run check` (all checks passed, 413 ladders) and `node site/build.mjs` pass before and after fixes. `npm test` fails only "api/_ladders.js is up to date" until `api/_ladders.js` is regenerated (expected this wave because of the new catalog row); after the build regenerates it, 216 of 216 pass. The coordinator regenerates it when landing. `api/_ladders.js` is not committed. The build notes no `catalog/breadth.csv` score for this field (follow-up).
2. **Diff.** Only `ladders/stunt-and-circus-performance/`, `docs/dossiers/stunt-and-circus-performance.md`, `icons/stunt-and-circus-performance.svg`, this review and one added line in `catalog/catalog.csv`.
3. **Format.** Fourteen rungs, each with its own file; 4 or 5 can-dos per rung with head, hands and heart on every rung; IDs `stunt-and-circus-performance-<NN>-<facet>-<n>` (plain id; no skill ladder holds the name); every can-do starts with "Can", is yes/no observable and has a mentor check; required headings present; three or more kinds of ways to learn on every rung. Version 1.0.0, status draft, credit "First Rungs". No ages, percentages, points, "kid"/"kids", Patrol Family words, hype, exclamation marks or dates. ("troupe" is the performers' word, not "troop".)
4. **Catalog row.** id, name, `field`, `authored`, family Arts, no parent, O*NET 27-2099.00 only (Models, 41-9012, rightly dropped as no honest match), CIP blank, apprenticeship `n` (none found), priority 3. The `youth_program_sources` cell is a finding (see 1 below).
5. **builds_on.** gymnastics, tumbling, dance, theater-acting and magic-tricks are all live ids. Every neighbour named in `scope` is live (filmmaking's display name is Filmmaking and Video).
6. **who_masters.** Five habits, each with its plain name and code from `catalog/work-styles.csv` (1.D.1.g, 1.D.2.d, 1.D.3.a, 1.D.1.h, 1.D.4.a), each a tendency grown on named rungs; every rung named holds the can-do described. No gift words. `basis: {method: authored}` is honest: the only O*NET row for the stand-in codes (`/home/user/frtools/w3/field-traits.rows`) comes from Models alone. That row's top distinctive style is Self-Confidence, which the draft leads with as "Trusting practised skill" from its own sources, so the order is sound either way.

## Sources verified (six pages opened this review)
- **StageLync on American Circus Educators:** ACE is the sister division of the American Youth Circus Organization; its Circus Arts Safety Program offers voluntary guidelines (Facilities and Operations, Curriculum and Staff, Policies and Practices) with a separate aerial Teacher Training track; recognition, not certification. Matches the rung 0 line and the dossier. The article does not say ACE runs youth programs.
- **IJA Youth Juggling Academy:** youth juggling resources, a one-week curriculum aiming at the three-ball cascade, Club YJA at the IJA festival. Supports rungs 0 to 20.
- **SAG-AFTRA safety tips for parents:** a minor asked to do hazardous work is entitled to a qualified stunt person; the minor or parent may always refuse; hazardous work is supervised by trained people. Supports rung 30 and the 70 gate; the right to refuse is now written into the gate.
- **SAG-AFTRA stunt coordinator eligibility:** 500 verified days as a stunt performer or coordinator on covered productions, about five years on average. The draft's "hundreds of documented stunt days under recognised coordinators" was loose; corrected.
- **Cirque du Soleil casting:** professional circus training or equal skill, live stage experience, aged eighteen or older. Supports 90 and 100.
- **École nationale de cirque preparatory programs:** three extracurricular tracks, taught in French, building acrobatics, trampoline, conditioning, flexibility, handstands, dance and acting toward school auditions. Supports 40 to 50.
- **Previously checked (already live elsewhere):** ETCP Certified Rigger (Technical Theater), DOL "what jobs are off limits" (Plumbing Basics, Woodworking Basics), SAFD training (Theater Acting), CDC HEADS UP (Soccer), Spolin and Mark Wilson on Open Library (Improv, Magic Tricks), The Magic Circle Young Magicians Club (Magic Tricks).
- **Unverified:** Down With Gravity (Stanford) juggling page, Circus Arts Conservatory Sailor Circus Academy, ENC auditions page, 4-H Video and Filmmaking, Shotcut, IBM join page, Red Cross CPR, the two merit badge pages, National Theatre YouTube. The ACE website itself was not opened by the drafter or by this review.

## Calibration
- **Top.** 100 is a featured or principal artist in a major company or a trusted stunt-team performer who co-creates acts and leads safety: the field's version of the wave-two "highly capable professional" bar. Cirque casting at 90, DEC graduation at 80, admission about 55 to 60, ENC preparatory work at 40 to 50 and the stunt coordinator roster past 100 are consistent with the sources.
- **Low rungs.** 0 to 10 are concrete and welcoming and need no equipment beyond scarves, balls and tape: a scarf toss, a floor line, a two-ball exchange, a ten-catch cascade, a clown bit with no real fall. 5, 15 and 25 split the big jumps (first class and safe falls; first partner and low aerial work; height and two-high) as wave-two note 4 asks. Breadth at 0 to 30 is good: juggling, balance, acrobatics, aerial, clowning, magic, puppetry and faked screen action all appear.
- **Neighbours.** Gymnastics and Cheerleading place their first height and flip gates at 25, the same rung as this ladder's height gate. Partner balances at 15 and two-high at 25 match Cheer Stunting's prep-level-first order. Stage combat stays with Theater Acting; this ladder only explains screen fights below 70.

## Can-do quality and automation
Every can-do is observable with a matching mentor check; heart lines (stop calls, declining a skill, near-miss reporting, refusing an unrehearsed stunt, leading a safety culture) are real. Little of the field is automated; rung 30 asks the learner to direct a stunt illusion with camera and edit, and 80 to 100 ask for judgement with coordinators and riggers. No reframe needed.

## Safety
- **Structure is sound.** No rung teaches an acrobatic, aerial, rigging, fire or stunt procedure. A qualified circus coach is named for every acrobatic, partner, balance-apparatus and aerial can-do from rung 0; a qualified rigger for every rigging point; a fire safety person and a stunt coordinator at 70 to 100. Fire, sharp props, real falls, fights and car work are explained at 40 and practised only at 70. Head-blow clearance at 0, 25 and 50.
- **Youth-labor and set rules.** The 70 gate names state child-performer rules and permits, the union's rules for minors, the right to a stunt double, never alone on a hazardous set, and the DOL hazardous occupations orders for driving and rigging jobs. Federal child labor rules exempt performers, so naming state rules in general terms is right. **Added:** the minor's and parent's right to refuse hazardous work, which the SAG-AFTRA page states plainly.
- **Proposed gate judged.** Options are real. (a) is right: (b) is already met in substance by the rung 0 line that a parent can ask how coaches are trained and whether the program follows a recognised safety program, and a required parent check would add a step few parents can judge; (c) would add a rung with no new expert, since 70 already names a different expert for fire and for stunts. The gate follows approved patterns: Gymnastics 0 and 25 (coached setting, mats, nothing at home or from video, head-blow clearance), Cheerleading 25 (coach signs off; a parent's word is not enough), Climbing (a qualified person signs off before height) and Technical Theater 45 and 55 (only a qualified rigger rigs).

## Originality
Can-dos, summaries and examples are First Rungs' own words; sources are summarised, not copied. ACE, IJA, ENC, Cirque du Soleil, SAG-AFTRA and ESTA appear only as outside programs or labels under their owners' names. Merit badges appear only as outside ways to learn.

## Findings, ranked
1. **Catalog `youth_program_sources` misnames ACE (follow-up, shared file).** "American Circus Educators: youth circus programs" reads as a program ACE runs; ACE writes safety guidelines and recognises studios, and its sister division, the American Youth Circus Organization, is the youth body. Suggested cell: `American Circus Educators: Circus Arts Safety Program; International Jugglers' Association: Youth Juggling Academy`. Both are labels under their owners, not presented as First Rungs' own.
2. **Stunt coordinator eligibility described loosely (fixed).** Now "several hundred stunt days as a stunt performer or coordinator on union-covered productions, verified by the union", about five years, in the crosswalk note, scope and dossier.
3. **Rung 70 gate missing the right to refuse (fixed).**
4. **Rung 30 example said "a trip in a wide shot" (fixed)**, which reads as a real fall on camera; now a stumble out of frame, matching the can-do's no-real-fall rule.
5. **ENC preparatory programs are taught in French (fixed)** in the crosswalk note, so a US family is not misled.
6. **Ten sources unverified** (listed above); none carries a safety or calibration claim alone.

## Fixes made
- `ladders/stunt-and-circus-performance/ladder.yaml`: scope's Beyond 100 note and SAG-AFTRA crosswalk note corrected; ENC crosswalk note says taught in French.
- `rungs/030.md`: What it looks like example.
- `rungs/070.md`: right to refuse added to both gate lines (front matter and Safety section).
- `docs/dossiers/stunt-and-circus-performance.md`: SAG-AFTRA eligibility corrected.

## Follow-ups
- `catalog/catalog.csv`: replace this row's `youth_program_sources` as in finding 1.
- `catalog/breadth.csv` and `catalog/field-interests.csv` rows for this field.
- `brand/ICON-MAP.csv` row for `icons/stunt-and-circus-performance.svg`.
- `catalog/institutions.csv` rows for American Circus Educators / AYCO, the International Jugglers' Association, École nationale de cirque and SAG-AFTRA if not present.
- `feeds` back-links on Gymnastics, Tumbling, Dance, Theater Acting and Magic Tricks in a later minor version.
- Regenerate `api/_ladders.js` when landing.

## Ready to merge
Yes, as a Draft, once the checks pass on this commit and Jordan rules on the Safety Gates at 25 and 70.
