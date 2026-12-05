# Parallel drafting, wave two: 200 more ladders

The same ten parallel drafting threads each take a second batch of 20 once their wave-one batch is done: thread NN finishes `batch-NN.md`, then works `wave2-batch-NN.md` with the same loop. This page is the plan and the brief for wave two. Only the owning thread edits its batch file.

## What was picked and why

- **200 ladders: 50 field ladders and 150 skill ladders (75%), 5 fields and 15 skills per batch.** Wave two covers the hobbies, pastimes and interests children and teens in grades K to 12 take up most, and the field ladders those interests lead to. Skill ladders favor breadth on rungs 0 to 30: tasters a family can start this week.
- **Grounded in participation and career-interest data**, not guesswork:
  - Youth sports: the NFHS 2024-25 High School Athletics Participation Survey (largest boys sports: 11-player football, outdoor track and field, basketball, soccer, baseball, wrestling; largest girls sports: outdoor track and field, volleyball, soccer, basketball, softball, competitive spirit) and the Aspen Institute's State of Play 2025, from SFIA data (65% of ages 6 to 17 played a sport at least once in 2024; flag football the only team sport growing among ages 6 to 12; boys volleyball the fastest-growing high school boys sport).
  - Games and media: Pew Research Center, Teens and Video Games Today (2024): 85% of US teens play video games.
  - Arts: National Endowment for the Arts, Snapshots of Arts Education in Childhood and Adolescence (2025): music lessons rise from 10% of kindergartners to 26% of fifth graders; any arts class from 29% to 44%. YouGov (2022): guitar is the instrument adults under 30 most often learned.
  - Making, animals and food: Kansas 4-H member project enrollment: Foods and Nutrition is by far the largest project area, followed by visual arts, plant science, photography, shooting sports, clothing and textiles, beef, swine and health.
  - Careers: NSHSS 2026 Career Interest Survey (11,443 respondents): engineering 17%, sciences 16%, health 15%, business 15%, psychology 12%, technology 9%, arts 9%; top employers named include St. Jude, Mayo Clinic, the FBI and NASA.
  - O*NET codes for every new field are in `catalog/catalog.csv`; codes are the nearest occupation by judgment, and blank means no honest match.
- **Themes follow each thread's wave-one area**, so a thread keeps its sources, safety patterns and neighbors: thread 01 (athletics) takes team ball sports, thread 05 (crafts) takes comics, fashion and beauty, thread 07 (flight and readiness) takes engineering, flight and fire service, and so on.
- **Every skill counts toward a live field ladder, a wave-one ladder in the same thread's `batch-NN.md`, or a field earlier in the same wave-two batch.** No batch waits on another thread.
- **Left out on purpose:** everything live and everything in wave one; `dentistry`, `finance-and-investing`, `machine-learning` and `bioinformatics` (another thread is drafting them); shooting sports, archery and avalanche safety (wave one deferred them to a later pass for their Safety Gates); livestreaming by minors (the content-creation field covers publishing behind a parent-managed account instead).
- **Catalog:** this plan adds 164 catalog rows (the field ids that were not in the catalog yet and all new skill ids), marked "Added for ops/parallel-200 wave two batch NN", and regenerates `api/_ladders.js`, so drafting threads never touch `catalog/` or `api/`. `team-sports` stays in the catalog as a broad row; wave two drafts soccer, basketball, baseball and softball, football and volleyball as their own fields, as its note anticipated.
- **Reference fields:** ten fields map graded, certificate or proficiency levels side by side: gymnastics, aviation (piloting), guitar, drums and percussion, voice and singing, violin and strings, wind and brass, Japanese, Korean, and English as an Additional Language. Each line names its standards. Their skills still have authored rungs.

## The ten batches

| Batch (thread) | Theme | Fields | Skills | Likely Safety Gates | Ladders, in drafting order |
|---|---|---|---|---|---|
| 01 | Team ball sports | 5 | 15 | 9 | `soccer`, `soccer-skills`, `goalkeeping`, `futsal`, `basketball`, `basketball-shooting`, `ball-handling`, `baseball-and-softball`, `hitting`, `pitching`, `fielding`, `american-football`, `flag-football`, `throwing-and-catching`, `volleyball`, `volleyball-passing-and-setting`, `volleyball-serving`, `beach-volleyball`, `cross-country-running`, `sports-officiating` |
| 02 | Gymnastics, martial arts, ice and wheels | 5 | 15 | 16 | `gymnastics`, `tumbling`, `trampoline`, `parkour`, `martial-arts`, `karate`, `taekwondo`, `judo`, `wrestling`, `self-defense-basics`, `ice-hockey`, `hockey-skills`, `skateboarding`, `roller-skating`, `bmx-riding`, `cheerleading`, `cheer-stunting`, `cheer-jumps-and-motions`, `yoga`, `jump-rope` |
| 03 | Animals, fossils, minds and puzzles | 5 | 15 | 10 | `psychology`, `memory-techniques`, `mindfulness`, `marine-biology`, `tide-pooling`, `aquarium-keeping`, `snorkeling`, `paleontology`, `fossil-hunting`, `forensic-science`, `fingerprinting`, `geography`, `world-geography`, `map-making`, `speedcubing`, `logic-puzzles`, `board-game-strategy`, `math-competitions`, `chess-tactics`, `science-fair-projects` |
| 04 | Cooking, pets, farm animals and business | 5 | 15 | 9 | `animal-science`, `goat-raising`, `livestock-showing`, `small-animal-care`, `cat-care`, `reptile-care`, `dog-training`, `food-science`, `cooking-basics`, `kitchen-science`, `cake-decorating`, `cookie-baking`, `economics`, `money-basics`, `stock-market-basics`, `marketing`, `advertising-and-promotion`, `management`, `customer-service`, `pet-sitting` |
| 05 | Comics, fashion, beauty and crafts | 5 | 15 | 9 | `comics-and-cartooning`, `comic-making`, `manga-drawing`, `character-design`, `fashion-design`, `fashion-sketching`, `tie-dye`, `cosplay`, `embroidery`, `jewelry-making`, `friendship-bracelets`, `beading`, `sculpture`, `polymer-clay`, `origami`, `paper-crafts`, `candle-making`, `cosmetology`, `hair-braiding`, `nail-art` |
| 06 | Instruments, singing and dance | 5 | 15 | 5 | `guitar`, `guitar-chords`, `electric-guitar`, `bass-guitar`, `ukulele`, `drums-and-percussion`, `drum-kit-basics`, `hand-percussion`, `voice-singing`, `singing-basics`, `musical-theater`, `violin-and-strings`, `string-orchestra`, `wind-and-brass`, `recorder`, `marching-band`, `beat-making`, `djing`, `hip-hop-dance`, `magic-tricks` |
| 07 | Engineering, flight and fire service | 5 | 15 | 10 | `mechanical-engineering`, `simple-machines`, `brick-building`, `rc-cars`, `rube-goldberg-machines`, `catapults-and-trebuchets`, `electrical-engineering`, `microcontrollers`, `electric-motors`, `solar-power-projects`, `civil-engineering`, `bridge-building`, `engineering-design-process`, `aviation-piloting`, `paper-airplanes`, `kite-making-and-flying`, `flight-simulation`, `firefighting`, `fire-extinguisher-use`, `home-escape-planning` |
| 08 | Coding, games, design and planning | 5 | 15 | 5 | `computer-science`, `block-coding`, `python-basics`, `competitive-programming`, `cryptography-and-codes`, `app-making`, `game-modding`, `sandbox-world-building`, `pixel-art`, `using-ai-tools`, `cad-and-drafting`, `technical-sketching`, `architecture`, `floor-plan-drawing`, `architectural-models`, `interior-design`, `room-design`, `project-management`, `planning-an-event`, `time-management` |
| 09 | Yards, engines, building and the law | 5 | 15 | 10 | `landscaping`, `lawn-care`, `composting`, `landscape-design-basics`, `small-engine-repair`, `small-engine-basics`, `go-kart-building`, `construction-management`, `hand-tool-basics`, `treehouse-and-fort-building`, `painting-a-room`, `car-detailing`, `law`, `mock-trial`, `know-your-rights`, `model-un`, `student-government`, `law-enforcement`, `personal-safety`, `community-volunteering` |
| 10 | Media, languages and myths | 5 | 15 | 5 | `digital-content-creation`, `online-video-making`, `social-media-safety`, `blogging`, `japanese`, `hiragana-and-katakana`, `korean`, `hangul`, `english-as-an-additional-language`, `english-conversation`, `latin-and-classical-greek`, `greek-and-roman-mythology`, `latin-roots`, `fan-fiction`, `book-reviewing`, `spelling`, `word-games`, `letter-writing`, `screenwriting`, `slam-poetry` |

## Brief for each drafting thread

Use the brief in `README.md` unchanged (sync, branch, research and draft, icon, checks, independent review, tick, PR, next), with these wave-two notes:

1. **Start wave two only after your wave-one file is done** (every line `[x]` or `[!]`). Branch names are `parallel-NN/<ladder-id>`, as before.
2. **Your list is `ops/parallel-200/wave2-batch-NN.md`.** The "may change" list now includes that file as well as `batch-NN.md`.
3. **Skill ladders: breadth on rungs 0 to 30.** Three to five rungs; most should count toward field rungs 10 to 30. A skill's top rung rarely needs to reach beyond field rung 40.
4. **Field ladders: extra care on rungs 0 to 30**, with finer rungs (5, 15, 25) where a step is too big. Sports fields set 100 at the level of a highly capable 24-year-old professional or national-team player, and say where coaching licenses, officiating grades and governing-body pathways sit.
5. **Sports, dance and martial arts: point to national governing bodies and their youth pathways** (for example US Soccer, USA Basketball, USA Baseball and USA Softball, USA Football, USA Volleyball, USA Gymnastics, USA Hockey, USA Wrestling, USA Cheer, USA Judo, USA Taekwondo, USA Skateboarding), and to the NFHS rules where school sport applies. Use their level names; never copy their text.
6. **Online activity (videos, blogs, fan fiction, game servers, modding, apps, AI tools):** follow the approved Esports and Game Development pattern: accounts made within each platform's own age rules, a parent sets privacy, contact and spending controls, no personal details posted, and publishing only through a parent-managed account while the learner is under the platform's minimum age.
7. **Brand names:** never name a toy, game or app brand as the subject of a ladder (`brick-building`, `sandbox-world-building`, `block-coding`, `speedcubing`). Name brands only as examples where needed, and never imply endorsement.
8. **Wellbeing-adjacent ladders** (`mindfulness`, `psychology`, `personal-safety`, `know-your-rights`): no rung diagnoses, treats or gives legal advice; each says where a parent or caregiver should go for professional help.

Budget: as wave one, about 6 web fetches per skill ladder and 12 per field ladder while drafting, plus the review's checks.

## Shared files

The wave-one rule stands unchanged (see `README.md`): a PR touches only its own ladder's files, its own dossier and review, its own icon, and its own batch files. Never `catalog/`, `api/`, `ops/QUEUE.md`, `ops/LOG.md`, `ops/FOR-JORDAN.md`, `brand/ICON-MAP.csv`, `site/`, `tools/`, `tests/`, `schema/`, templates, or another ladder's folder. Safety Gates and rulings go under "Held for Jordan" in your wave-two file; shared-file changes go under "Follow-ups".

## Consolidation pass

As in wave one, one short coordinator PR after all ten wave-two batches finish: Safety Gates into ops/FOR-JORDAN.md grouped by pattern, ICON-MAP rows, `feeds` back-links on parents, catalog wording fixes, institutions.csv rows for new governing bodies and credential issuers, and one ops/LOG.md entry per batch.

## The Ladder Factory in the other account

ops/QUEUE.md already tells the Factory to skip every id listed in `ops/parallel-200/`. The wave-two files live in that folder, so the Factory skips these 200 ids with no change on its side.

## Usage budget

Wave two is the same size as wave one (200 ladders; 50 fields here against 53) and the same loop, so it costs about the same: roughly 2,600 drafting fetches plus 200 independent reviews. Running it straight after wave one, in the same week, roughly doubles this week's drafting spend. Threads cannot see the weekly meter, so the stop rule is the guard: when a run's research budget runs out, finish and merge the ladder in hand, set the next line back to `[ ]`, log it, and stop. Every batch file is resumable, so a paused thread loses nothing.
