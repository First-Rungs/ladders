# Review: Gunsmithing 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft) on branch `parallel-02/gunsmithing`.

**Verdict: PASS WITH FIXES**

The ladder can merge as a Draft. Separately, Jordan must still rule on whether First Rungs hosts this field at all. That question is a matter of policy, and this review cannot settle it.

## Checks
1. **Build and tests.** These were run before and after the fixes. `npm test`: 215 pass and 1 fails. The failure is "api/_ladders.js is up to date", which the new catalog row makes stale. That is expected this wave, so `api/_ladders.js` was reverted and not committed. `npm run check` (413 ladders) reports all checks passed, and `node site/build.mjs` built 413 ladders. The build notes that gunsmithing has no interest profile in `catalog/field-interests.csv`, which is a follow-up and does not block.
2. **Diff scope.** The diff touches only `ladders/gunsmithing/`, `docs/dossiers/gunsmithing.md`, `icons/gunsmithing.svg`, this review, and one added line in `catalog/catalog.csv`.
3. **Catalog row.** The row is `gunsmithing,Gunsmithing,field,authored,Trades & making`, with no parent and blank O*NET and CIP columns. The coverage row lists 0 O*NET occupations, so the blanks are honest. Apprenticeship is `n` because no registered apprenticeship was confirmed. The youth sources are Rifle Shooting and Shotgun Shooting merit badges and 4-H: Shooting Sports, in the same form as the `shooting-sports` row. Priority is 3. All columns are sensible.
4. **Format.** There are 15 rungs: 0 to 100 by tens, plus 5, 15 and 25 as wave three requires, plus 35 as an extra gate rung. The ladder has 73 can-dos, 4 to 5 per rung, and every rung has head, hands and heart. IDs follow the `gunsmithing-NN-facet-n` pattern, every can-do starts "Can", and every can-do has a mentor check. All body headings are present, and the version is 1.0.0 draft. `builds_on` points to carpentry, cabinetmaking-and-furniture and welding, and all three are live ids.
5. **Who masters this field.** `field-traits.rows` says gunsmithing has no O*NET career data, so `basis: {method: authored}` is correct. The ladder lists five habits from `catalog/work-styles.csv`: 1.D.3.a, 1.D.3.b, 1.D.3.d, 1.D.1.h and 1.D.2.a. Each is described as a tendency and tied to real rungs, and the order is sensible, with caution and detail first for this trade.
6. **Sources opened.** I opened six, and each says what the ladder uses it for:
   - **ATF Q&A (node/26386):** a person in the business of engraving, customizing, refinishing or repairing firearms "is considered to be a gunsmith within the definition of a dealer". The page does not name the licence type.
   - **ATF licence types:** Type 01 is "Dealer in Firearms Other Than Destructive Devices" and Type 07 is Manufacturer. Together with the Q&A, this supports "normally Type 01" as a label.
   - **ATF Youth Handgun Safety Act notice:** persons under 18 are generally barred from possessing handguns, transfers of handguns to them are barred, and limited exceptions apply. The ladder names this as a label and gives no ages, which is correct.
   - **Scouting America Rifle Shooting merit badge:** the shooting work is done under a certified NRA rifle instructor and a certified range safety officer, and the badge covers state and community gun laws and rifle cleaning. No requirement wording is reused.
   - **Trinidad State College NRA summer program:** confirmed as NRA certified summer gunsmithing courses. No minimum age is stated on the page.
   - **Colorado School of Trades:** offers an Associate of Occupational Studies in Gunsmithing and is accredited by ACCSC.
   - **Previously checked:** the DOL hazardous-jobs page, OpenStax, PhET, WisTech, Paul Sellers, SkillsUSA, OSHA Outreach and Apprenticeship Finder are cited on live ladders.
   - **Unverified:** Shooting Illustrated's four rules, the American Gunsmithing Institute (AGI) "our story" page, the Gun Digest article on the American Custom Gunmakers Guild (ACGG), the Black River Technical College page, and the generic 4-H programs page. The generic 4-H page is used to stand in for 4-H Shooting Sports.

## Points checked hardest
- **No firearm at rungs 0 to 30: confirmed.** I read every page. Rung 0 covers the rules as knowledge and a role play with a picture card. Rungs 5 to 25 use scrap, a practice stock blank and household mechanisms (a lock, stapler or hub). Rung 20 treats action types as knowledge from labelled diagrams, and its Not yet line says that treating a firearm diagram as instructions is a fail. Rung 30 covers law, history and checkering on a practice board. Every page repeats the no-firearm line.
- **No how-to: confirmed.** Nothing on the ladder covers conversion, manufacture, 3D printing, reloading, trigger or action work, suppressors, automatic fire or barrel shortening. The scope states the ban in words, and rung 80's Not yet line names "work that alters a firearm's legal class" as a fail. Mechanism content stays at the level of principle: how actions feed, fire, extract and eject (50), headspace and why a failed gauge check is not returned to service (60), and heat treatment as a reason not to alter parts (70). The professional can-dos (recrown 70, rebarrel 80, factory-part replacement 60) name competencies and outcomes, and leave the method to the programme or the licensed gunsmith. Rung 35's "field-strip" goes no further than the owner's manual under the instructor.
- **Law named accurately, as labels: yes.** FFL Type 01 is described as a business licence, not a skill credential. The handgun restriction is named without ages. Rung 30 says nothing on it is legal advice. Federal youth-labor hazardous-occupations rules are named at rungs 40 and 60, including the explosives-storage order. Whether that order applies to ammunition stock is open, and the dossier says so.
- **Product promotion: reduced (fixed).** AGI, a commercial home-study video course, appeared in ways to learn at rungs 25, 50, 60, 80 and 90. At rung 25 that pointed a no-firearm learner to firearm-repair videos. At rung 50 it sat beside the rule "never at home" while selling home study. I removed it everywhere except rung 60, where it is the credential label and the entry now says "knowledge only, with hands-on work done under a licensed gunsmith, never at home". No maker is promoted, and armorer courses are named generically.
- **The proposed Safety Gate.** The structure is sound and follows an approved pattern: Welding 35 (the hazardous step only where a qualified instructor runs it) and Robotics 35. One part is weak: the parent-or-guardian route for cleaning. It let rung 35 be evidenced by handling a firearm at home, and a parent cannot certify that handling. That clashed with the rung's own line, "does not handle firearms at home ... because of this rung". What a family lawfully does at home stays the family's business, but the standard should not attest to it. **My recommendation is (b): the certified instructor only.** I applied it on the rung 35 page, in the scope and in the dossier.

## Findings, ranked
1. **The parent-or-guardian cleaning route at rung 35 let a youth standard attest to handling a firearm at home.** Fixed by applying option (b).
2. **A commercial home-study firearm course was listed five times, including at the no-firearm rung 25 and at rung 50, where it conflicted with "never at home".** Fixed: it is now listed only at rung 60, with a caveat. Rung 25 gets the WisTech Blueprint Reading book in its place, and rung 90 gets Apprenticeship Finder.
3. **Rung 100's "build ... a firearm" ignored the manufacturer licence, which the ladder's own Beyond 100 note covers.** Fixed: it now reads "a custom build or a restoration ... under the licences the work requires".
4. **Rung 50's safety entry repeated the same sentence twice.** Fixed by removing the repeat.
5. **Rung 25 said the learner "blues the high spots", which could be read as using bluing chemicals at a rung where they are banned.** Fixed: it now says "marks the high spots with a felt pen".
6. **Rung 80's ways to learn had only two distinct kinds.** Fixed by adding OSHA Outreach (course).
7. **Rung 0 said "younger child", and rung 90 had a century phrase ("nineteenth-century").** Fixed.
8. **Not fixed, needs an expert reviewer:**
   - The 4-H Shooting Sports link goes to the generic 4-H programs page.
   - Placing the NRA short courses at 50 and AGI at 60 needs checking.
   - A licensed gunsmith and a certified firearms instructor should review the ladder before it moves past Draft, as the CHANGELOG says.
   - This does not block the merge.

## Fixes made
These are listed above. The fixes changed:
- the ladder files: `ladder.yaml` (scope), rungs 000, 025, 035, 050, 060, 080, 090 and 100;
- the dossier, so it records the (b) change.

The icon is a buttstock with green checkering, with no barrel and nothing pointed. It is acceptable.

## Follow-ups for shared files
- `catalog/field-interests.csv` has no interest profile for gunsmithing.
- `api/_ladders.js` needs regenerating at landing.
- When Shooting Sports and Archery is drafted, its rung for first firearm handling should match this gate (certified instructor only, ammunition out of the room). Otherwise this entry should be amended to match it.

## Ready to merge
The ladder is ready to merge as a Draft once the PR checks pass, after the coordinator regenerates `api/_ladders.js`. Jordan's items are the Gunsmithing Safety Gate entry and the policy ruling on hosting the field.
