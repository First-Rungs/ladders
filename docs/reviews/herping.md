# Review: Reptiles and Amphibians 1.0.0 (skill ladder, id `herping`)

Reviewed by the Independent Review (did not write the draft). Working tree, uncommitted: `ladders/herping/`, `docs/dossiers/herping.md`, `icons/herping.svg`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 failures), `npm run check` (232 ladders, all pass), `node site/build.mjs` (232 ladders, 1854 rung pages) pass before and after the fixes. `npm run calibration` raises no flag for herping or the Reptile and Amphibian Study merit badge.
2. **Sources.** Five fetches and one web search. Opened: Scouting America Reptile and Amphibian Study merit badge page (identification, habitat and diet, protected species and state licensing, venomous snakes and a venomous lizard with what to do after a bite, myths; the live-animal requirement offers keeping an animal or regular observation at a zoo, aquarium or nature center: confirmed as the dossier's scope claim), PARC Amphibian and Reptile Education Resources (live; crafts, videos, amphibians-versus-reptiles activity, lesson plans, Project WILD, ethical outdoor practices link: confirmed), Wikipedia's HerpMapper article (volunteer-run 501(c)(3), records shared with research and conservation partners, point locations not shown publicly). HerpMapper's own site refused two automated fetches; app-store, GBIF and state data listings show it is live, so the ways-to-learn link is kept and the site itself is marked unverified. The six sources the drafter opened (FrogWatch USA, USGS NAAMP, CDC NIOSH venomous snakes, CDC Healthy Pets, PARC home, PARC disease resources) were not re-opened: unverified by this review. Also unverified: iNaturalist, NPS 7 Ways and Junior Rangers, OpenStax, Crash Course (all cited by live ladders).
3. **Originality.** Can-dos and bodies are First Rungs' own wording. The merit badge is cited for scope and as a credential only; no requirement is reworded, and its title ("Reptile and Amphibian Study") is not used as the ladder or a rung name. The id `herping` follows the catalog.
4. **Template and rules.** Four named rungs with 4, 5, 5 and 5 can-dos; head, hands and heart on every rung; IDs `herping-<order>-<facet>-<n>`; every can-do starts with "Can", is observable and has a mentor check. Required headings and Safety sections present. No ages, points, percentages, "kid(s)" (the only hit is the NPS URL path), Patrol Family idiom, hype, or company or family apps. Month names appear only in What it looks like, as in Birding.
5. **Calibration.** See below. Same arc and top as Birding, Insects and Their Lives and Mammals and Tracking.
6. **Safety.** No new Safety Gate needed (see below). Three safety lines tightened.
7. **Icon.** Style rules met (48 grid, ink line 2.25, one green idea: the throat sac). At 64 and 24 px it reads as a frog's face; not confusable with the owl of `ecology-and-wildlife-biology`, `birding`, `insect-study`, `mammal-tracking` or the fishbowl of `pet-care`.
8. **Automation check.** Sound. App suggestions are checked against a guide or recording and recorded only to the confirmed group (rung 2); unconfirmed records are left out or flagged (rung 4); night presence, calling-index judgement, biosecurity and protecting rare-species locations stay human.

## Points checked hardest
- **Top rung against Ecology and Wildlife Biology 20, all five can-dos, without handling: met.** `-20-head-1` habitat needs and food web → `herping-4-head-1` (breeding water, cover, basking, overwintering; three species' place in a local food web). `-20-head-2` seasons → `herping-4-head-2` (rainy-night migration, choruses, nesting, metamorphosis, basking, hibernation and brumation; winter and summer expectations). `-20-hands-1` identify a range of local species by sight, sound or sign with a field guide, recording date, place and habitat → `herping-4-hands-1` (sight, call or sign such as egg masses, tadpoles, sheds, nests; adds the evidence used). `-20-hands-2` checked observations to community science → `herping-4-hands-2` (adds project rules, hidden rare-species locations, flagged unsure records). `-20-heart-1` watch without disturbing → `herping-4-heart-1` (with herp-specific stress signs). Each is met on the top rung alone, and none needs catching or holding an animal: identification by sight, call and sign, with an adult lifting cover, is enough. Rung 25 (fair two-habitat comparison, a second group, invasive species, habitat help) is not met, so 20 is right.
- **Field rung 20's safety line on the top rung (fixed).** Field 20 adds keeping away from stinging insects and never handling bats or wild mammals (rabies) for the same field work. Herping 4 named venomous snakes only; the rest is now added (cover searches turn up wasps, shrews and mice).
- **Venomous snakes.** Rung 1: every snake kept away from. Rung 2: local venomous species and lizard named; first aid as knowledge only (move away, keep still and calm, remove rings, adult calls emergency services; no cutting, suction, tourniquet or ice), matching CDC NIOSH as the dossier reports it. No snake is handled at any rung, alive or dead.
- **Adult-only cover lifting (fixed).** The draft allowed lifting "only where venomous snakes are not expected or are known to the adult". "Known to the adult" was loose. Now: only an adult lifts, tipping toward themselves, and where venomous snakes may live only an adult who knows the local venomous species lifts cover while the learner stands well back until the adult says what is there. Hands stay out of unseen places; cover goes back exactly. No technique beyond that is taught.
- **Salmonella.** Handwashing after time by water and after searches on rungs 1, 3 and 4; the learner never touches the animals at any rung. Sound.
- **Biosecurity.** Rung 3 heart-1: clean and dry gear between wetlands by an agency-recommended method with an adult, never move animals, eggs or water, report die-offs, never pick up dead animals. Sound.
- **Protected species.** Rung 3 head-2 (state rules, licenses, no releasing pets) and rung 4 hands-2 (hide rare-species locations, consistent with HerpMapper not showing point locations). Sound.
- **Night and roadside surveys.** Rung 3: adult, never alone, permitted land, reflective vests and lights, car fully off the road, learner off the road. Rung 4: road-crossing animals reported to the adult, learner never steps into traffic. Rung 2's evening wetland listening lacked the near-water line that rungs 1, 3 and 4 carry (fixed).
- **Gate decision: agree with the drafter's option (no Safety Gate).** The ladder is no-handling throughout, the only hazardous step (lifting cover) is adult-only, and supervised handling waits for Ecology and Wildlife Biology 35, following the Biology 35 lab pattern. Nothing goes to `ops/FOR-JORDAN.md`.
- **Merit badge at rung 4.** Consistent with the field ladder's placement at 20; marked as a proposal, readiness not requirement. The badge's keeping option is not required here, and its observation option fits a no-handling learner.

## Findings, ranked
1. **Cover-lifting condition for venomous areas too loose (fixed).** Rung 3 safety entry and Safety section, and the dossier.
2. **Top rung missed part of field rung 20's safety line (fixed).** Stinging insects and bats and wild mammals added to `herping-4-hands-1` safety and the Safety section.
3. **Rung 2 evening wetland listening lacked an adult within reach near water (fixed).**
4. **Source notes said the merit badge and HerpMapper were not opened (fixed).** Notes in `ladder.yaml` and the dossier now say what this review confirmed and that HerpMapper's own site is unverified.
5. **HerpMapper site refuses automated fetches (open, minor).** The nightly link check may flag it; replace only if a human browser also fails.
6. **`brand/ICON-MAP.csv` has no `herping,herping` row (open).** Outside this review's files; the merging thread should add it.
7. **Spelling (minor, not changed).** "colour", consistent with other drafts.

## Fixes made
- `ladders/herping/rungs/surveys-and-safe-searching.md`: cover-lifting rule where venomous snakes may live.
- `ladders/herping/rungs/field-marks-and-frog-calls.md`: adult within reach near water.
- `ladders/herping/rungs/herps-through-the-year.md`: stinging insects, bats and wild mammals; cover-lifting rule carried forward.
- `ladders/herping/ladder.yaml`: merit badge and HerpMapper source notes.
- `docs/dossiers/herping.md`: cover-lifting rule; "Opened by the Independent Review" section.

## Ready to merge
Yes, as a Draft, once `brand/ICON-MAP.csv` gets its row. No Safety Gate to surface.
