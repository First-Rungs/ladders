# Review: Fire Extinguisher Use 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #472, branch `parallel-07/fire-extinguisher-use`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (all checks pass, 376 ladders) and `node site/build.mjs` (376 ladders) pass before and after the fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/fire-extinguisher-use/`, `docs/dossiers/fire-extinguisher-use.md`, `icons/fire-extinguisher-use.svg` and this review.
2. **Sources.** The agent proxy refused curl to every outside host (403), so the key pages were opened with WebFetch:
   - USFA, Choosing and Using Fire Extinguishers: confirms classes A, B, C, D and K, the multipurpose labels, the six-question fight-or-leave checklist, PASS and the home checks (gauge, damage, clear access, recharge or replace).
   - OSHA 29 CFR 1910.157: confirms the monthly visual inspection in (e)(2), the yearly maintenance with a record in (e)(3), the hydrostatic test intervals in (f), and education on first hire and every year after in (g). It also confirms that units are kept fully charged and in their places in (c)(4).
   - OSHA eTool, Fire Extinguisher Use: confirms that pulling the pin breaks the tamper seal, aiming within the effective range, keeping the escape path clear, backing away for a flare-up, leaving when the unit is empty or in doubt, and the warning about the cold carbon dioxide horn.
   - OSHA eTool, Portable Extinguishers: calls the choice of who fights and who leaves a critical planning decision. The `used_for` wording is fair.
   - Scouting America, Fire Safety merit badge: the page loads. Its requirements include an extinguisher demonstration and lighting matches, candles and campfires, so the credential note is accurate.
   - NFPA, Home fire extinguishers: only the title and summary came back. The body is **unverified**, and the draft already says so.
   - **Unverified**, because they were not reopened here: Sparky.org, OpenStax Chemistry 2e, the NFPA cooking and lithium-ion battery pages, and the Red Cross YouTube channel. Each is reused unchanged from a reviewed live ladder.
   - NFPA 10 itself is paywalled. Its widely published points agree with the draft: monthly inspection, yearly maintenance by a certified person, recharge after any use, and carbon dioxide units checked by weight. The draft names NFPA 10 and does not quote it.
3. **Originality.** The can-dos are in our own words. The fight-or-leave list follows the USFA checklist's ideas, not its wording. No merit badge title is used as a rung name. Fire Safety appears only as a credential and a program. Rung 1 hands-2 and rung 3 heart-1 are deliberately close to Firefighting 20's own can-dos, because this skill is written to meet them. The dossier discloses this.
4. **Template.** The ladder has four named rungs and 20 can-dos (5 each), with head, hands and heart on every rung. IDs use the order number. Required headings, the mentor-check lines and the Safety and Credentials sections are present. Version is 1.0.0. Each rung lists four ways to learn of at least three kinds. The icon is the ladder's own, valid SVG.
5. **Calibration.** Firefighting (PR #463, read from `origin/parallel-07/firefighting`, not yet on main) was checked can-do by can-do. Every can-do on Firefighting 20 and 25 is met by this ladder's rungs, as the dossier maps it. Rung 4 lists Firefighting 15 as a prerequisite, which follows the cumulative reading in the Brick Building and RC Cars reviews. Rungs 0 to 15 (escape plan, drills, alarms, closed doors) belong to Fire Safety and Home Fire Escape Planning. Firefighting 30 is not met: it needs ICS, first aid and CPR, and community risk reduction work. The `next` link points to it. counts_toward Firefighting 25 holds. Against Fire Safety rung 4 (a skill that counts toward Family Life 5), this ladder goes deeper on one topic, which justifies the higher field rung. The four rungs step up evenly: know, check, decide, practise.
6. **Safety.** Every hands can-do that touches equipment or a stove has a safety entry. The pin stays in until rung 4. Discharge happens only on trainers. Servicing is left to technicians, and adults handle batteries, chargers and mounting. Every rung repeats the line about what to do in a real fire.
7. **Voice.** No "kid"/"kids", hype words or Patrol Family words. No dates in rung text, and no ages or percentages.

## Findings, ranked
1. **Live-fire props were left half-open (fixed).** The scope and the rung 4 gate said "never on a live-fire or burn-pan prop outside a certified training program". That reads as if a certified live-fire session could count toward this rung. Fire Safety rung 4 is firmer: no live-fire training at any rung, and programs that run flame demonstrations do so under their own rules. The gate (YAML and body), the scope, the dossier and the CHANGELOG now say that no live-fire or burn-pan prop is part of this ladder, and that certified programs that use one run it under their own rules and instructors. This matches Fire Safety rung 4 and Firefighting 25.
2. **Gauge check overstated (fixed).** Rung 2 hands-1 asked that "the gauge needle is in the green" on every unit. Carbon dioxide extinguishers have no gauge and are weighed at service. The can-do now says so.
3. **Class D household example (fixed).** Rung 1 head-1 asked for a household example of each class, but USFA places class D metals in factories and class K mainly in commercial kitchens. The can-do now asks for examples of A, B, C and K and notes that most homes hold nothing that makes a class D fire.
4. **Who does the monthly check (fixed).** Rung 2 head-1 said "anyone can do" the monthly check. It now says the household or building staff do it. The OSHA line now names monthly inspection, yearly maintenance with a record, and training, matching 1910.157(e) and (g).
5. **Distance "printed on the label" (fixed).** Not every label prints a starting distance, and the OSHA eTool gives only "the effective range". Rung 3 hands-1 now reads "the starting distance the label gives, where it gives one".
6. **Parent not yet on main (not blocking).** counts_toward and the prerequisite rest on Firefighting 15, 20, 25 and 30 as they stand on PR #463. If that review changes those rungs, recheck the mapping in the dossier.

## Fixes made
- `ladders/fire-extinguisher-use/ladder.yaml`: live-fire wording in scope.
- `rungs/fire-classes-and-labels.md`: 1-head-1 class examples.
- `rungs/checking-extinguishers.md`: 2-hands-1 carbon dioxide gauge; 2-head-1 monthly check and OSHA wording.
- `rungs/fight-or-leave.md`: 3-hands-1 label distance.
- `rungs/pass-on-a-trainer.md`: Safety Gate wording (front matter and body).
- `docs/dossiers/fire-extinguisher-use.md` and `CHANGELOG.md`: live-fire wording.

## Safety Gate
The drafter recommends one gate at rung 4: discharge only on a water-only training extinguisher or a digital or laser simulator, with a fire department member or a qualified fire safety trainer in charge. No discharge at a real fire, and no practice discharge of dry-chemical or carbon dioxide units. **Agree**, with the live-fire wording tightened as in Finding 1, so the gate matches Fire Safety rung 4 and Firefighting 25 exactly. The lower rungs need no further gate: the pin stays in, nothing is discharged, the stove stays cold, and an adult is present.
