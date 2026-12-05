# Review: Dog Showing and Agility 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #389, branch `parallel-04/dog-showing-and-agility`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (119 pass, 0 fail), `npm run check` (303 ladders, all pass), `node site/build.mjs` (303 ladders, 2336 rung pages) pass before and after the fixes.
2. **Format.** Five named rungs, 28 can-dos (5, 6, 6, 6, 6). Head, hands and heart on every rung; IDs use the rung order; every can-do starts with "Can" and has a mentor check. No ages, percentages, points, dates, "kid(s)", hype or Patrol Family words. Scope: only the ladder folder, its dossier, review and icon.
3. **Sources opened (11 web lookups).** AKC Getting started in junior showmanship: the judge assesses the handler's presentation, not the dog; a junior handler number is required; Novice and Open classes by count of first-place wins (confirmed). AKC Getting started in agility: start with a class at a local club; the dog must be sound and up to date on vaccines; the Agility Course Test is suggested as a first test; obstacles include tunnels, weaves, tire, seesaw and table (confirmed). AKC Get started in rally: six levels; Novice on leash; the handler may talk, clap and encourage; 10 to 15 signs; three qualifying scores for the title (confirmed). Cornell NYS 4-H agility classes: jumps set from the dog's height at the withers with a 4-H height card, lower preferred heights, flat buckle collar or none with nothing hanging, no food, toys or devices in the ring, sneakers or turf shoes, Pre-Novice to Masters (confirmed). Michigan 4-H Dog Agility Manual: jump heights by withers height, yearly equipment inspection, young dogs held to some obstacles to avoid injury (confirmed; supports pointing to the veterinarian). Oklahoma 4-H showmanship PDF: a rules sheet (Novice and Open, handler judged), not a skills guide (relabelled). UKC Junior Program: juniors with purebred or mixed-breed dogs at UKC events (confirmed; link replaced the home page). NADAC home: flowing courses with distance between obstacles and Junior Handler divisions (confirmed); "lower jump heights" not found (dropped). USDAA: Junior Handler Program classes, which jump one height category lower (confirmed from a USDAA title page). Purdue summary of the AVSAB Humane Dog Training statement: reward-based methods for all training, no evidence aversives are needed (confirmed; the named tools match the Dog Care review's check of the full statement).
4. **Originality.** Can-dos are in the drafter's own words. Pattern names (down and back, L, triangle, T), obstacle and rally sign names are the sports' common terms. No sentence from AKC, 4-H or agility pages is reused. No merit badge title is used.

## Points checked hardest
- **counts_toward animal-training-and-care 30: honest after a small fix.** Rung 30 asks for the four consequences with rewards first (met by 5-head-1), the main kinds of animal care and training work (5-head-2; the draft listed only dog-sport roles, now widened to kennel or shelter work and behavior consulting), a full youth companion animal project with records (5-hands-1), a written plan with a log shown in a new place (5-hands-2) and knowing when a problem is beyond the learner (5-heart-1). Rung 25 is met through Dog Care and Training. Rung 35 and the Canine Good Citizen at 40 are not claimed.
- **builds_on dog-care: little repetition.** Body language, daily care, first cues, the leash gate and the two-month log are not repeated. Two light echoes remain and are acceptable because each moves to a new setting: 3-hands-3 (small-step sessions, now in new places for rally and obedience) and 5-heart-1 (problems beyond the learner, now framed by event welfare and needed for rung 30).
- **Program facts.** AKC Junior Showmanship, rally and agility facts match the pages; class and level names are used without copied text. Novice obedience: AKC no longer has a group stay in Novice, so 3-hands-2 now says "a sit or down stay", with group stays only where a class has them.
- **Veterinary line.** Rung 4 head-2 told the learner a young or heavy dog "may do only flatwork, tunnels and low jumps", which is a prescription. Reworded so the dog is held to fewer or lower obstacles until the veterinarian clears more; jump heights stay set by the class rules for the dog's measured height or lower as the veterinarian advises. No growth-plate or timing advice remains.
- **Reward-based only, heat and bites.** Rewards only and no shock, prong, choke collars or leash corrections on every relevant rung (AVSAB). Heat plans at rungs 2, 4 and 5. Unfamiliar dogs and bites reuse Dog Care rung 1 and Animal Training and Care rungs 5 and 30.
- **Is the agility gate new?** Yes, and it is warranted. Neither existing animal gate covers it: Animal Training and Care 35 is about other people's animals, Dog Care rung 4 about walks. Agility adds equipment (teeter, A-frame, dog walk) and a physical clearance for the dog, both new. The gate has the familiar shape (a qualified instructor, several watched sessions on lowered contact obstacles before running them without the instructor beside the learner), so it can be ruled with the Robotics 35 and Animal Training and Care 35 group. Review added one missing rule: contact obstacles only on the class's checked equipment, never home-built, with home practice limited to what the instructor approves (the draft named a home teeter only as a not-yet sign).
- **Icon.** An agility bar jump with a green bar and a faint arc: house style, one green idea, three shapes. Distinct from Animal Training and Care's dog face and from Jump Rope. Alone it could read as a track hurdle; acceptable because the title sits beside it.

## Findings, ranked
1. **Rung 4 veterinary wording prescribed obstacles for young dogs (fixed).**
2. **Gate did not forbid home-built contact equipment (fixed).**
3. **Careers can-do narrower than Animal Training and Care 30 head-2 (fixed).**
4. **Group stays no longer in AKC Novice obedience (fixed).**
5. **Source labels: Oklahoma PDF is a rules sheet, NADAC "lower jump heights" unconfirmed, UKC linked to its home page (fixed).**
6. **Mixed-breed "4-H guide" in 2-head-1 named a document not found (fixed to a leader's description of sound build).**
7. **Catalog family (not changed).** The catalog row says Food & farming; parent and sibling are Outdoors. Left as a side-file follow-up for the consolidation pass.

## Fixes made
- `rungs/agility-foundations.md`: 4-head-2 reworded to defer to the veterinarian; gate and Safety section add class-equipment-only contact obstacles and no home-built teeter, A-frame or dog walk.
- `rungs/rally-and-obedience.md`: sit or down stay; group stays only where a class has them.
- `rungs/a-season-of-dog-events.md`: careers list widened.
- `rungs/showmanship-and-junior-handling.md`: mixed-breed wording; Oklahoma PDF relabelled; UKC Junior Program link.
- `ladder.yaml`: source notes corrected for Oklahoma, UKC, USDAA and NADAC.
- `docs/dossiers/dog-showing-and-agility.md`, `CHANGELOG.md`: review notes.

## Unverified
- https://www.akc.org/sports/conformation/junior-showmanship/junior-showmanship-faqs/
- https://www.akc.org/sports/juniors/
- https://www.akc.org/expert-advice/sports/rally/how-to-watch-akc-rally/
- https://cals.cornell.edu/nys-4-h-animal-science-programs/companion-animals/dogs/rally-classes and .../obedience-classes
- https://www.usdaa.com/ (home page; the program was confirmed on another USDAA page)
- https://avsab.org/resources/position-statements/, https://www.avma.org/resources-tools/pet-owners/dog-bite-prevention, https://www.cdc.gov/healthy-pets/, https://www.akc.org/dog-owners/training/canine-good-citizen/, https://www.onetonline.org/link/summary/39-2011.00, the University of Minnesota and Purdue 4-H dog pages (shared with Animal Training and Care and Dog Care; not reopened)

## Ready to merge
Yes, as a Draft. The rung 4 Safety Gate is held for Jordan in the side file; a pending gate does not block a Draft merge.
