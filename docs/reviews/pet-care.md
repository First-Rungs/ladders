# Review: Pet Care 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #140, branch `parallel-04/pet-care`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (111 pass, 0 fail), `npm run check` (77 ladders, all pass) and `node site/build.mjs` (77 ladders, 748 rung pages) pass before and after fixes.
2. **Format.** Five named rungs (Gentle and Safe Around Pets, Daily Pet Helper, Choosing a Pet and Its Home, Two Weeks in Charge, A Month of Care and a Better Life), 25 can-dos (6, 4, 5, 5, 5), head, hands and heart on every rung, each with a mentor check. IDs use the rung order (`pet-care-4-hands-2`), as ruled for skill ladders. Every can-do starts with "Can". No ages, percentages, points, "kid(s)", Patrol Family idiom, hype or dates in rung text. Credits name First Rungs. Version 1.0.0 is right for a first release.
3. **Icon.** `icons/pet-care.svg`: a fish bowl in ink with the fish in Rung Green as the one accent, water line at reduced opacity, 48 grid, 2.25 stroke, title set. Meets `brand/ICONS.md`; distinct from the parent's dog face. ICON-MAP row correctly left to Follow-ups.
4. **Scope.** The PR touches only `ladders/pet-care/`, `docs/dossiers/pet-care.md`, `docs/reviews/pet-care.md`, `icons/pet-care.svg` and `ops/parallel-200/batch-04.md` (line set to `[~]`, three Follow-ups, one Log line; allowed for this ladder).
5. **Sources spot-checked** (through the fetch tool; curl is blocked by this session's proxy).
   - CDC Reptiles and Amphibians: consider another pet where there are young children, older adults or people with weakened immune systems; young children do not handle these animals or their habitats; clean habitats outdoors or in a laundry sink or tub, never in food areas; tank water down the toilet; no kissing or holding near the face; no free roaming; adults at higher risk do not handle feeder rodents. Matches rungs 2 to 4, with the gaps noted in finding 2.
   - CDC Small Mammals: pregnant people avoid pet rodents (LCMV); wash a bite that breaks the skin at once even if the pet looks healthy; choose a bright, alert animal; a veterinary checkup soon after; never release a pet; keep pets away from the face; clean habitats away from food areas. Matches rungs 1 to 4.
   - CDC Fish: gloves when there are cuts; tank water in a tub, laundry sink or outdoors, not the kitchen sink; young children do not clean aquarium items; never release fish; rehome to another keeper, an aquarium or school, or through the veterinarian; signs of a healthy fish. Matches rungs 2 and 3. The page says nothing on electrics (finding 2).
   - ASPCA Animal Poison Control: live; for adults to call; links people foods and poisonous plants. Fine as a parent-facing tool.
   - WSU Extension 4-H Pets project: Pets 1 to 3 (Pet Pals, Scurrying Ahead, Scaling the Heights); choosing a pet, housing, basic care, observing behavior; small mammals, fish, reptiles, amphibians and invertebrates. Matches the dossier.
   - Scouting America Pets merit badge: months of care with a log, a written report on care, feeding, housing and local laws, a counselor-approved reading and one option. Longer than this ladder's month-long log (finding 3).
   - WOAH animal welfare: the Five Freedoms. Supports rung 5 head-1.
   - Coursera, University of Edinburgh, Animal Behaviour and Welfare: live and as titled.
   - Added in review: Ontario Secondary School Teachers' Federation bulletin on aquarium electrical hazards (GFCI, drip loops, no wet hands on cords or plugs) and PDSA on permethrin toxicity in cats (dog flea products with permethrin are extremely poisonous to cats).
6. **Originality.** No CDC, ASPCA, 4-H, WOAH or merit badge text is reused beyond short common phrases. The merit badge title appears only as a credential. Six can-dos at rungs 4 and 5 were close to the parent field ladder's wording (finding 1, fixed).
7. **Automation check.** Sound: feeders and reminder apps do the dispensing; the can-dos keep noticing change, judging welfare, choosing a fitting pet and deciding on an improvement from a month of notes.

## Points checked hardest
- **counts_toward `animal-training-and-care` 20: holds.** Each field rung on main is covered: 0 (daily needs, gentle stroking, handwashing, waiting for an adult) by rung 1; 5 (leave a busy animal alone, body signs, ask before greeting, loose-dog response, report bites) by rung 1; 10 (diet and harmful foods, feeding on a schedule, helping clean, quiet time) by rung 2; 15 (species needs and health signs, two weeks of daily care, handling a small pet, lifelong commitment and holiday plans) by rung 4; 20 (living well, routine veterinary care and same-day changes, a week in full charge, enrichment with records, a month's record leading to a change) by rung 5. Rung 25 is training the family dog, which this ladder leaves out, so 20 is the honest number. The field ladder's own scope says Pet Care counts toward about 15 to 20.
- **counts_toward `veterinary-medicine` 20: holds.** Rung 10 (diet and harmful foods, feeding, cleaning, reading do-not-touch signs) by rungs 1 and 2; rung 20 (daily, weekly and yearly care with checkups and vaccines; sickness signs told the same day; a week in full charge; picking up a small calm pet as shown; what a pet needs to live well) by rungs 4 and 5. "A change in droppings" is covered by diarrhea at 5-head-2 and droppings in the weekly look-over at 4-hands-3. Rung 30 (body systems, zoonoses in depth, a youth animal health project, talking with veterinary staff) is not met.
- **Pets merit badge at rung 5.** Consistent with both field ladders placing it at 20. The badge asks for months of care, a report and a reading, so rung 5 marks readiness rather than equivalence; the crosswalk note now says so (finding 3).
- **Rung steps.** Each is a real step: gentle and safe (with an adult); shared daily jobs with reminders; a choosing-and-setting-up rung with no field counterpart but well grounded in 4-H Pets and CDC (comparing species, never releasing, a working setup before arrival, healthy-animal signs, a family plan); two weeks in charge with handling and look-overs; a week in full charge with welfare, enrichment and a month's log. Good breadth for the many learners in the 0 to 30 range.
- **Safety Gate: none needed; rules added instead.** The learner works only with the family's own pets, an adult nearby or checking daily, and every hazard (heat, mains equipment near water, sick or unknown animals, medicine, choosing the animal) stays with adults. Care of other people's animals is left to the parent's rung 35 gate and bite prevention follows its rung 5. That reasoning holds, but the draft missed four concrete rules the sources give for reptiles, amphibians and tanks (finding 2). With them added, the ladder needs no gate of its own: no can-do asks the learner to do something risky without an adult, so there is nothing for Jordan to rule beyond the parent's gates.
- **Regulated care.** Every page says diagnosis, medicine and procedures belong to the veterinarian and the learner never gives medicine; look-overs are for noticing, not treating. Right.

## Findings, ranked
1. **Six can-dos near-copied the field ladder (fixed, IDs unchanged).** `pet-care-4-head-1`, `-4-hands-1` and `-4-hands-2` repeated Animal Training and Care rung 15; `pet-care-5-head-1`, `-5-hands-1` and `-5-heart-1` repeated its rung 20, 5-hands-1 almost word for word, although the dossier said they were written fresh. Reworded with the same meaning, as in the Gardening review; the dossier now says so.
2. **Reptile, amphibian and aquarium safety incomplete (fixed, no gate).** (a) CDC advises that young children not touch reptiles, amphibians or their habitats, nor clean aquarium items; rungs 1 and 2 let the learner touch pets and help clean tanks without saying so. Added without ages: young children leave these to older family members, and the adult decides when the learner may help. (b) Gloves over cuts and washing scratches from fins, gravel or rocks added at rung 2 (CDC Fish). (c) Aquarium electrics: rung 3 had adults keep cords away from water but no GFCI or drip loop, and rung 4's two weeks of solo care includes tank work with a heater and filter running. Added GFCI and drip loops at rung 3 and, at rung 4, a new safety entry: equipment switched off at the plug with dry hands before hands go into a tank. (d) Rung 4 now says feeder rodents, live or frozen, are handled by an adult and reptiles and amphibians do not roam the house (CDC).
3. **Pets merit badge crosswalk note overstated (fixed).** It said "care of a pet over months ... about rung 5". The badge asks for months of care, a report and a reading; the note now says rung 5 is readiness and that the badge asks more time than the month-long log.
4. **Flea-product claim had no source (fixed).** "Some dog flea products are deadly to cats" now names permethrin, with PDSA added to sources.
5. **Tank water wording (minor, not changed).** Rung 2 says tank water goes down the toilet or into a tub that is then disinfected. CDC says the toilet for reptile and amphibian water and a tub, laundry sink or outdoors for fish water; the wording fits both well enough.
6. **"Where next" names Dog Care and Training before it exists (minor, not changed).** Prose only, no link; the Follow-up to add it to `next` once it merges is already in the batch file.

## Fixes made
- `ladders/pet-care/rungs/two-weeks-in-charge.md`: three can-dos reworded; new safety entry and Safety line for 4-hands-1 (tank electrics, feeder rodents, no roaming).
- `ladders/pet-care/rungs/month-of-care.md`: three can-dos reworded; permethrin named in the medicine safety entry.
- `ladders/pet-care/rungs/gentle-and-safe.md` and `daily-helper.md`: young children and reptiles, amphibians and tanks; gloves over cuts.
- `ladders/pet-care/rungs/choosing-and-setting-up.md`: GFCI and drip loops.
- `ladders/pet-care/ladder.yaml`: Pets merit badge note; OSSTF and PDSA sources.
- `ladders/pet-care/CHANGELOG.md`: review fixes line.
- `docs/dossiers/pet-care.md`: originality and safety notes.

## Unverified URLs (not opened in this review)
CDC Healthy Pets, CDC Pets and other animals, CDC Rabies; ASPCA General pet care; AVMA Resources for pet owners; Merck Veterinary Manual (home, dog owners, cat owners); Utah State 4-H Companion Animals; the two GitHub tree links to the parent ladders (checked in the repo instead). Most were verified in the Animal Training and Care and Veterinary Medicine reviews; the nightly link check should cover them.

## Ready to merge
Yes, as a Draft. No Safety Gate is needed for this ladder; the parent's rung 5 and rung 35 patterns cover what it leaves out.
