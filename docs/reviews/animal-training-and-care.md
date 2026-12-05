# Review: Animal Training and Care 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #131, branch `parallel-04/animal-training-and-care`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (111 pass, 0 fail), `npm run check` (64 ladders, all pass) and `node site/build.mjs` (64 ladders, 662 rung pages) pass before and after fixes. `npm run calibration` reports one drift for this ladder: the Dog Care merit badge at 25 here and 20 on Veterinary Medicine (judged below).
2. **Format.** Fifteen rungs (0, 5, 10, 15, 20, 25, 30, Safety Gate 35, then 40 to 100 by tens), 72 can-dos, 4 to 5 per rung, head, hands and heart on every rung, each with a mentor check. IDs follow `animal-training-and-care-<rung>-<facet>-<n>`; new ladder, so 1.0.0 is right. Every can-do starts with "Can". No ages, percentages, points, "kid(s)", Patrol Family idiom, hype or dates in rung text. Credits name First Rungs.
3. **Icon.** `icons/animal-training-and-care.svg`: a dog's face in ink with a Rung Green ball as the one accent, 48 grid, 2.25 stroke, title set. Meets `brand/ICONS.md`. ICON-MAP row correctly left to the consolidation pass (Follow-ups).
4. **Scope.** The PR touches only `ladders/animal-training-and-care/`, `docs/dossiers/animal-training-and-care.md`, `icons/animal-training-and-care.svg`, `ops/parallel-200/batch-04.md` and this review.
5. **Sources spot-checked** (through the fetch tool; curl is blocked by this session's proxy).
   - CCPDT dog trainer certification: CPDT-KA needs at least 18 and a high school diploma or equivalent, 300 hours of dog training in the last 3 years, a signed attestation from a certificant, veterinarian or other approved professional, and a 200-question multiple-choice exam; CPDT-KSA needs a current CPDT-KA and a video of assigned exercises. Matches rungs 70 and 80 and the crosswalk.
   - CCPDT CBCC-KA candidate handbook: 300 hours of canine behavior consulting in the last 3 years (at least 225 on behavior modification for fear, anxiety or aggression), at least 18, attestation, a multiple-choice exam. Supports CBCC-KA as the work of rung 90, held at master's depth for 100.
   - IAABC certified credentials: suggested minimum of four years and 500 hours of behavior consulting and 400 hours of coursework, seminars and mentorships. Matches the crosswalk.
   - Animal Behavior Society: ACAAB needs a master's in a biological or behavioral science with an animal behavior emphasis, a research thesis and two years of professional experience; CAAB needs a doctorate and five years, or a veterinary doctorate, a behavior residency and three more years. Placing both past 100 is right.
   - O*NET 39-2011.00: "Animal Trainers", lists Animal Trainer as a title approved by the U.S. Department of Labor for registered apprenticeship. The RAPIDS code 0871 and the term were not confirmed (the New Mexico apprenticeship page refused the fetch again).
   - Scouting America Dog Care page: a two-month care log (feeding, exercise, training, weight, grooming, veterinary care, costs), three obedience commands shown, a visit to a veterinary hospital or shelter, local dog laws. Cited for placement only; not restated.
   - 29 CFR 570.33(e): hired younger teens in non-farm jobs may not operate power-driven machinery except office machines (floor-cleaning machines allowed under 570.34). The draft did not name this; see finding 2.
   - Purdue Center for Canine Welfare summary of the AVSAB humane training statement: reward-based training for all training, no evidence aversives are needed. Supports the ladder's stance.
   - Purdue Extension 4-H Dog Project and Utah State 4-H Companion Animals pages: live and as described.
6. **Originality.** Can-dos and page text are First Rungs' own wording. No CCPDT, IAABC, ABS, AVSAB, AKC, 4-H or merit badge text is reused beyond short common phrases; merit badge titles appear only as credentials, never as rung names.
7. **Automation check.** Sound: rung 80 judges training advice from social media and AI tools; rung 100 judges AI and sensor tools before an organization relies on them. Reading animals, coaching owners and case judgment carry the top.

## Points checked hardest
- **Where 100 sits.** A master's-depth behavior professional with a thesis-quality study, leading complex cases (including aggression) with veterinarians to the CBCC-KA or IAABC standard, and leading an organization's program. IAABC's four years is a lot by the top of the scale, and the ladder asks for "work to this standard", not the credential. ACAAB, CAAB and veterinary behaviorists sit past 100. A true master level, reachable by a highly capable learner. With no license in the field, CPDT-KA at 70 plays the role the licensed-fields ruling gives a base license; consistent with Veterinary Medicine 70.
- **Dog Care merit badge at 25 (vs 20 on Veterinary Medicine).** Agree with 25 here. The badge asks for obedience commands and a two-month care log including training, which is exactly rung 25 ("cares for and trains a family dog with rewards"); rung 20 on this ladder is pet care with no training. Veterinary Medicine puts it at 20 because its rung 20 is pet care and it has no training rungs. The one-rung drift reflects the two ladders' different rung content and is defensible; the calibration report should mark it explained rather than change either ladder.
- **Room for the skill ladders.** Rungs 15 and 20 are pure pet care (short stretches with daily checks, then a week in full charge with enrichment and a month's record), so Pet Care can fully meet 15 or 20. Rung 25 is dog-specific; rung 30 adds a written plan, the four consequences, a full project year and knowledge of animal jobs. Dog Care and Training should target 25, and 30 only if its top rung covers the written plan, a finished project and the careers can-do. Rung 30 also listed the Dog Care and Pets merit badges as its completed project, which contradicted their 20 and 25 placements (finding 1, fixed).
- **0 to 30 fine-grained.** Seven rungs, each a real step (gentle and handwashing; bite prevention; shared daily care; two weeks with daily checks and small-pet handling; a week in charge with welfare and enrichment; training the family dog; a written plan and project). Good for the many learners who start here.
- **Explore, Commit, Master.** 40 volunteering and Canine Good Citizen; 50 supervised animal care work as the start of Commit; 60 assistant trainer; 70 certified trainer; 80 specialty and program lead with CPDT-KSA; 90 behavior consultant in training; 100 master. Sensible.
- **Safety Gate at 35.** Follows the Horticulture 35 and Robotics 35 shape: several watched sessions with a mentor or qualified adult before adult-free care of other people's animals; only calm, healthy, vaccinated pets with no reported bite history; one dog at a time and never one that can pull the learner over; bite-history, sick, stray, wild and large animals stay with trained adults; a parent or guardian involved in paid arrangements. Bite first aid stops at washing and telling an adult. Agree with (a).
- **Bite prevention for young learners (rung 5).** Sound: greeting only with the owner's and the learner's own adult's agreement, never a tied, fenced, in-car or unattended dog; the loose-dog response practised as a drill with an adult and never by approaching a loose dog; any bite or scratch washed and told at once. Rung 0 already keeps an adult beside the learner with any animal and away from strays and wildlife.
- **Regulated care.** Every page repeats the note that diagnosis, prescribing, drugs and surgery belong to veterinarians and that no rung teaches a restraint method, procedure, drug or dose; the learner never gives medicine; euthanasia decisions rest with the owner and veterinarian (80 to 100). Rung 50's example used a slip lead, a tool that can act as a choke, which sat badly with the "no choke collars" rule (finding 3, fixed).

## Findings, ranked
1. **Rung 30 counted the merit badges as its project (fixed).** `animal-training-and-care-30-hands-1` named the Dog Care or Pets merit badge as a finished rung-30 project while the crosswalk puts them at 25 and 20. Now "a full year of a 4-H dog, cat or small pet project"; Evidence no longer names a merit badge counselor.
2. **Non-farm youth labor rule missing at rung 50 (fixed).** Grooming clippers and high-velocity dryers are power-driven machinery, which hired younger teens may not operate in non-farm jobs. Added to rung 50's safety entry and Safety section (no ages), with 29 CFR 570.33 as a source and a dossier note; the batch entry mentions it.
3. **Slip lead in rung 50's example (fixed).** Now "on leash the way the manager taught".
4. **Apprenticeship row overstated (fixed).** The crosswalk named RAPIDS 0871 as fact. Now says what O*NET confirms (Animal Trainer is a DOL-approved registered apprenticeship title) and that the code and term are unconfirmed.
5. **Fear Free certification at 60 (minor, not changed).** It is a set of online modules and might sit at 50; left as the drafter's proposal, already marked for a maintainer to confirm.
6. **`feeds: [veterinary-medicine]` (minor, not changed).** The two are siblings more than a sequence; acceptable, and the back-link is correctly left to the consolidation pass.

## Fixes made
- `ladders/animal-training-and-care/rungs/030.md`: project can-do and Evidence.
- `ladders/animal-training-and-care/rungs/050.md`: youth labor line (front matter and Safety section); example wording.
- `ladders/animal-training-and-care/ladder.yaml`: apprenticeship crosswalk row; 29 CFR 570.33 source.
- `ladders/animal-training-and-care/CHANGELOG.md`: review fixes line.
- `docs/dossiers/animal-training-and-care.md`: O*NET confirmation; youth labor note.
- `ops/parallel-200/batch-04.md`: Held-for-Jordan entry now "PR #131" with the Independent Review's agreement with (a). Log and tick left to the coordinator.

## Unverified URLs (not opened in this review)
RAPIDS code 0871 and the New Mexico Animal Trainer apprenticeship page (refused); O*NET 39-2021.00; CCPDT CPDT-KA handbook PDF; IAABC accredited credentials; AVSAB position statements page and behavior consultant PDF; Purdue "How to find a behavior expert"; Cooperative Extension certification overview; Fear Free and Fear Free Shelters; University of Edinburgh MSc pages; Skills England ST0398 (seen in search results only); AKC Canine Good Citizen, S.T.A.R. Puppy and 4-H manual; University of Minnesota 4-H Dog Project; Scouting America Pets page; CDC, ASPCA, AVMA, Merck, WSAVA, WOAH, Coursera and DOL pages (reused from Veterinary Medicine, verified there). The nightly link check should cover these.

## Ready to merge
Yes, as a Draft. The rung 35 Safety Gate waits on Jordan in the batch file; as with earlier ladders, a pending gate does not block merging a draft.
