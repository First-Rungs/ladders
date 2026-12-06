# Parallel drafting: the next 200 ladders

Ten parallel drafting threads each own one batch of 20 ladders and work through it one ladder at a time: draft, independent review, merge, then the next, until all 20 are merged. This page is the plan and the brief every one of those threads follows. Each batch has its own file (`batch-01.md` to `batch-10.md`), and only its owning thread edits it.

## What was picked and why

- **200 ladders: 147 skill ladders (74%) and 53 field ladders.** Most visitors will climb rungs 0 to 30, so the list favors broad, beginner-friendly skill ladders: tasters a family can start this week. Field ladders are included where they give orphan skills a parent, so every skill counts toward a field rung.
- **Every skill counts toward a live field ladder, or a field ladder drafted earlier in the same batch.** No batch depends on another batch.
- **Left out on purpose:** `asl-basics`, `chinese-characters` and `chinese-calligraphy` (wait on the reference-ladder ruling); `heritage-of-scouting` (one youth organization's own history; not a neutral standard); `rifle-shooting`, `shotgun-shooting` and `archery` (firearms and a new shooting-sports field bring many Safety Gates at once; a later pass); `avalanche-safety` (waits on the backcountry gates already with Jordan); a few narrow ones (`energy-auditing`, `metalworking-basics`, `fingerprinting`, `scuba-certification`) to keep the count at 200.
- **Taken over from ops/QUEUE.md:** `data-science` (batch 08), `welding` (batch 09) and `teaching` (batch 08), because they are parents of skills here. Their queue items are marked claimed.

## The ten batches

| Batch | Theme | Fields | Skills | Likely Safety Gates | Ladders, in drafting order |
|---|---|---|---|---|---|
| 01 | Water, boating and lifesaving | 5 | 15 | 18 | `lifesaving`, `cpr`, `lifeguarding`, `paddlesports`, `canoeing`, `kayaking`, `rowing`, `fishing-and-angling`, `fishing`, `fly-fishing`, `sailing`, `small-boat-sailing`, `knots-and-lashings`, `seamanship-and-boating`, `motorboating`, `water-skiing-and-wakeboarding`, `whitewater`, `wilderness-first-aid`, `running-and-athletics`, `triathlon` |
| 02 | Camp, trail, snow and fitness | 4 | 16 | 9 | `camping`, `hiking`, `leave-no-trace`, `outdoor-cooking`, `backpacking`, `geocaching`, `fire-building`, `wilderness-survival`, `conservation-and-natural-resources`, `forestry`, `tree-identification`, `sustainability-practices`, `mountain-biking`, `rock-climbing-basics`, `terrain-park`, `fitness-and-strength`, `strength-training`, `figure-skating`, `ice-skating`, `planning-a-service-project` |
| 03 | Nature, earth and space science | 6 | 14 | 7 | `scientific-investigation`, `ecology-and-wildlife-biology`, `birding`, `insect-study`, `botany-and-plant-science`, `plant-identification`, `astronomy`, `telescope-observing`, `earth-science-and-geology`, `rock-and-mineral-identification`, `meteorology`, `weather-observing`, `environmental-science`, `mammal-tracking`, `herping`, `lab-safety-and-technique`, `microscopy`, `mental-math`, `chess-play`, `nuclear-science-basics` |
| 04 | Animals, farm, kitchen and money | 4 | 16 | 10 | `animal-training-and-care`, `pet-care`, `dog-care`, `meal-planning`, `bread-baking`, `knife-skills`, `food-handling`, `food-preservation`, `crop-farming`, `beekeeping`, `farm-mechanics`, `livestock-and-ranching`, `raising-poultry`, `equestrian`, `horseback-riding`, `budgeting`, `saving-and-investing`, `starting-a-small-business`, `selling`, `bookkeeping` |
| 05 | Drawing, crafts and collecting | 5 | 15 | 4 | `drawing-and-painting`, `sketching`, `watercolor`, `digital-illustration`, `logo-and-poster-design`, `calligraphy-and-lettering`, `handwriting`, `fiber-arts`, `knitting-and-crochet`, `quilting`, `heritage-crafts`, `basketry`, `leathercraft`, `wood-carving`, `ceramics`, `wheel-throwing`, `photo-composition`, `collecting`, `sales`, `negotiation` |
| 06 | Music, stage and screen | 5 | 15 | 1 | `music-reading`, `choir-singing`, `music-composition`, `songwriting`, `audio-production`, `home-recording`, `bugling`, `acting-basics`, `improv`, `stage-lighting-and-sound`, `ballet`, `folk-and-social-dance`, `video-editing`, `animation`, `stop-motion-animation`, `action-camera-filming`, `literature`, `book-discussion`, `accounting`, `photo-editing` |
| 07 | Electronics, radio, flight and readiness | 5 | 15 | 15 | `electronics`, `basic-circuits`, `soldering`, `broadcasting-and-podcasting`, `morse-code`, `amateur-radio`, `drone-operations`, `drone-safety-test`, `fpv-flying`, `remote-pilot-certificate`, `ground-school`, `rc-aircraft-building`, `model-building`, `composite-layup`, `aerospace-engineering`, `model-rocketry`, `robot-building`, `emergency-management`, `emergency-preparedness`, `search-and-rescue-basics` |
| 08 | Computing, design and teaching | 6 | 14 | 5 | `coding-basics`, `ai-literacy`, `cyber-hygiene`, `web-page-building`, `it-and-networking`, `computer-building`, `game-development`, `game-design-basics`, `esports`, `data-science`, `statistics-basics`, `industrial-design`, `3d-fabrication`, `3d-modeling`, `3d-printing`, `inventing`, `teaching`, `tutoring`, `teaching-a-skill`, `disability-awareness` |
| 09 | Trades, home and civic life | 8 | 12 | 14 | `cabinetmaking-and-furniture`, `woodworking-basics`, `woodturning`, `family-life`, `home-repairs`, `plumbing`, `plumbing-basics`, `bicycle-mechanics`, `bike-repair`, `automotive-technology`, `automotive-maintenance`, `occupational-safety`, `safe-driving`, `osha-10`, `welding`, `welding-basics`, `civics-and-government`, `citizenship`, `running-a-meeting`, `fire-safety` |
| 10 | Words, stories and history | 5 | 15 | 2 | `essay-writing`, `keyboarding`, `speech-giving`, `read-aloud`, `debate-basics`, `research-and-citation`, `creative-writing`, `storytelling`, `poetry`, `journalism`, `interviewing`, `building-a-family-tree`, `record-research`, `archives-and-records`, `photo-and-document-preservation`, `museum-curation`, `local-history`, `railroading`, `archaeology`, `archaeology-fieldwork` |

## Brief for each drafting thread

You are parallel drafting thread NN. Your list is `ops/parallel-200/batch-NN.md`. Read `ops/PACKET.md`, `ops/THREADS.md`, `brand/VOICE.md` and `brand/ICONS.md` first, and copy `templates/skill-ladder/`, `templates/field-ladder/` or `templates/reference-ladder/` for each ladder.

Loop, one ladder at a time, until all 20 lines in your batch file are `[x]`:

1. **Sync.** Fresh clone or `git fetch origin main`. Take the first `[ ]` line in your batch file. Skip it if a merged or open PR already covers it.
2. **Branch** `parallel-NN/<ladder-id>` from the newest `origin/main`.
3. **Research and draft** to ops/PACKET.md: `docs/dossiers/<id>.md`, `ladders/<id>/` (ladder.yaml, every rung, CHANGELOG.md), version 1.0.0 draft (reference ladders 0.1.0, no can-dos). Skill ladders have 3 to 5 rungs and `counts_toward` the field rung their top rung fully meets, using the targets on your batch line; most should land at field rungs 10 to 30. Field ladders get extra care on rungs 0 to 30 (add finer rungs such as 5, 15 or 25 where a step is too big), because that is where most learners will be. Point to leading institutions and youth programs; never copy their text, and never use a merit badge's title as if it were ours (see the **wording** notes). **Field ladders also carry `who_masters`** (added 6 Dec 2026): three to five habits that people who master the field tend to share, from the field's row in `catalog/field-traits.csv`, in our own words, each framed as a habit the rungs grow (ops/PACKET.md, docs/WHO-MASTERS.md). If the field has no row yet, write it with `basis: {method: authored}` and note it under Follow-ups.
4. **Icon.** Share the parent's icon with `icon: <parent-id>` in ladder.yaml when the skill is the field's natural first step; otherwise draw `icons/<id>.svg` to brand/ICONS.md.
5. **Checks.** `npm ci` once, then `npm test`, `npm run check`, `node site/build.mjs`. `api/_ladders.js` should not change (every id here is already in the catalog); if it does, stop and log it.
6. **Independent Review.** Start a separate, fresh reviewer subagent that did not draft the ladder. It checks sources (curl; anything unopened is marked unverified), originality, the template, calibration against neighboring live ladders, and safety, and writes `docs/reviews/<id>.md` with PASS, PASS WITH FIXES or REJECT. Apply its fixes. On REJECT, fix and review once more; if it fails again, leave the PR open, mark the line `[!]` with the reason, and move on.
   If this run cannot start a separate reviewer subagent, still push and open the PR, do not merge it, mark the line `[!] needs review: #<n>` in your batch file, and move on; a later run that can start a subagent reviews and merges it first.
7. **Tick your batch file** in the same PR: `[x]`, PR link, verdict. Write any Safety Gate or ruling under "Held for Jordan" in your batch file, and any shared-file follow-up under "Follow-ups". Add one line under "Log".
8. **Open the PR** with `gh api` (ops/THREADS.md), wait for `checks` to succeed, and squash-merge. If main moved and the merge is refused, merge `origin/main` into your branch (never rebase a pushed branch, never force-push), rerun the checks, and merge.
9. **Next ladder.** Repeat from step 1.

Budget: be economical. Aim for about 6 web fetches per skill ladder and 12 per field ladder while drafting, plus the review's checks. If the web research budget runs out, finish and merge the ladder in hand, set the next line back to `[ ]`, log it in your batch file, and stop.

## Shared files: who may touch what

Ten threads merge into one main branch all day. To keep their PRs from colliding, each PR touches only files that belong to its own ladder or its own batch:

- **May change:** `ladders/<id>/`, `docs/dossiers/<id>.md`, `docs/reviews/<id>.md`, `icons/<id>.svg`, and your own `ops/parallel-200/batch-NN.md`.
- **Must not change:** `ops/QUEUE.md`, `ops/LOG.md`, `ops/FOR-JORDAN.md`, `catalog/` (all of it), `brand/ICON-MAP.csv`, `api/`, `site/`, `tools/`, `tests/`, `schema/`, templates, and any ladder folder that is not on your list. That includes adding `feeds` back-links to a live parent ladder: note it under "Follow-ups" instead.
- **Held for Jordan:** only Safety Gates and rulings, written in your batch file in the ops/FOR-JORDAN.md format (a concrete question, 2 to 3 options, a recommendation). Reuse the approved patterns already in ops/FOR-JORDAN.md (Swimming and Aquatics for water, Culinary Arts 15 for knives and heat, Robotics 35 for tools and batteries, Chemistry 25 and Biology 35 for labs, Climbing for belay, Technical Theater for stage) and say which pattern you followed, so the gates can be ruled in groups. A pending gate never blocks the merge of a Draft ladder; that is how earlier drafts were handled.
- Nothing is promoted beyond Draft. Nothing is sent, posted or signed up for.

## Consolidation pass (after all ten batches)

One short PR by the coordinator: move every "Held for Jordan" item into ops/FOR-JORDAN.md, grouped by safety pattern; append ICON-MAP rows; add `feeds` back-links on parent ladders; fix catalog display names flagged under **wording**; add institutions.csv rows for new credential issuers; add one ops/LOG.md entry per batch.

## The Ladder Factory in the other account

The scheduled Ladder Factory (four runs a day) uses this same repo. To keep it off these 200 ids:

- Queue items for `data-science`, `welding` and `teaching` are marked `[~]` claimed by this plan, so the Factory skips them.
- ops/QUEUE.md now says that when the Factory picks from the catalog, it skips every id listed in `ops/parallel-200/`.
- It keeps item 60a (Web Development 1.1.0), which no batch touches.
- Simplest of all: pause the Ladder Factory for the day while the ten threads run. That is Jordan's choice and is done in that account.
