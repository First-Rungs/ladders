# Skill-ladder gaps: sports and instruments first

Owner: the skills-wave thread. Only this thread edits `ops/skills-wave/`.

On 6 Dec 2026 the repo held 474 ladders. Athletics had 15 field ladders and 29 skill ladders; Arts had 27 field ladders and 49 skill ladders, of which only 15 are musical-instrument or singing skills. Piano had no skill ladder at all. Wind and Brass had two (Recorder, Marching Band) and Violin and Strings had one (String Orchestra Playing), although a school band or orchestra seats a learner on one named instrument.

This list ranks what is missing. It leaves out every id already live, already in `catalog/catalog.csv`, or claimed in `ops/parallel-200/` (team ball sports, tennis, cross country and officiating stay with wave two batch 01).

## How the list was built

Each candidate is checked against the leading institution's own list, then ranked by how many young people take it up and whether its parent field ladder is already live (a skill must count toward a live field).

- **Sport:** the LA28 Olympic programme (IOC, https://www.olympics.com/ioc/news/la28-event-programme-marks-strong-commitment-towards-innovation-and-gender-equality) and Paralympic initial programme of 22 sports (IPC, https://www.paralympic.org/news/la28-paralympic-games-initial-sport-programme-feature-22-sports); NFHS high school participation and Aspen Institute State of Play 2025, as cited in `ops/parallel-200/WAVE-2.md`; each sport's US national governing body for level names.
- **Instruments:** the instruments ABRSM examines (its instrument pages list strings, woodwind, brass, percussion, keyboard, harp, harpsichord, organ, guitar and singing; https://us.abrsm.org/en/our-exams/other-instruments/), the RCM Certificate Program syllabi (https://rcmusic.com/syllabi), and the standard US school band and orchestra seating (NAfME). Grade and level names are used as labels only; no syllabus text is copied.

## Ranked gaps

Tier 1 has a live parent field and high youth participation; it is drafted first. Tier 2 also has a live parent but smaller numbers or heavier Safety Gates. Tier 3 needs a new field ladder first.

### Tier 1: drafted in batches 01 to 04

| Rank | id | Skill | Counts toward | Why |
|---|---|---|---|---|
| 1 | `violin` | Violin | violin-and-strings, music-performance | Most-taught orchestral instrument; ABRSM, RCM and Suzuki pathways |
| 2 | `flute` | Flute | wind-and-brass, music-performance | Largest woodwind section in school bands |
| 3 | `clarinet` | Clarinet | wind-and-brass, music-performance | Core band instrument |
| 4 | `trumpet` | Trumpet | wind-and-brass, music-performance | Core band and jazz instrument |
| 5 | `cello` | Cello | violin-and-strings, music-performance | Second string seat in school orchestras |
| 6 | `sprinting-and-relays` | Sprinting and Relays | running-and-athletics | Track and field is the largest US high school sport (NFHS); 4x100 mixed relay added for LA28 |
| 7 | `jumping-events` | Long, Triple and High Jump | running-and-athletics | Olympic athletics; every school meet |
| 8 | `throwing-events` | Shot Put and Discus | running-and-athletics | Olympic athletics; school meets; implement Safety Gate |
| 9 | `bouldering` | Bouldering | climbing | Olympic sport climbing (boulder and lead); youth gym growth |
| 10 | `futsal` | Futsal | soccer | US Youth Futsal; small-sided indoor soccer |
| 11 | `saxophone` | Saxophone | wind-and-brass, music-performance | Core band and jazz instrument |
| 12 | `trombone` | Trombone | wind-and-brass, music-performance | Core band instrument |
| 13 | `viola` | Viola | violin-and-strings, music-performance | Orchestra seat |
| 14 | `double-bass` | Double Bass | violin-and-strings, music-performance | Orchestra and jazz seat |
| 15 | `piano-first-steps` | Piano First Steps | piano, music-performance | Piano had no skill ladder |
| 16 | `snare-drum-and-rudiments` | Snare Drum and Rudiments | drums-and-percussion | Band percussion starts here (PAS rudiments) |
| 17 | `diving` | Springboard Diving | aquatics | Olympic aquatics; NFHS; water and height gate |
| 18 | `water-polo` | Water Polo | aquatics | Olympic; USA Water Polo youth pathway |
| 19 | `weightlifting` | Olympic Weightlifting | fitness-and-strength | Olympic; USA Weightlifting youth; lifting gate |
| 20 | `wheelchair-basketball` | Wheelchair Basketball | basketball | Paralympic; NWBA youth divisions |

### Tier 2: next batches

Sports with a live parent: `hockey-goaltending` (ice-hockey), `hurdles` (running-and-athletics), `rhythmic-gymnastics` (gymnastics), `artistic-swimming` (aquatics), `open-water-swimming` (aquatics), `para-swimming` (aquatics), `goalball` (fitness-and-strength or a future para field), `sport-and-lead-climbing` (climbing), `track-and-road-cycling` (cycling), `calisthenics` (fitness-and-strength), `inline-skating` (skateboarding), `speed-skating` (figure-skating), `brazilian-jiu-jitsu` and `wushu` (martial-arts), `freestyle-skiing` (skiing-field).

Instruments with a live parent: `french-horn`, `euphonium`, `tuba`, `oboe`, `bassoon` (wind-and-brass); `mallet-percussion`, `steel-pan` (drums-and-percussion); `fiddle` (violin-and-strings); `harp` (violin-and-strings or music-performance); `keyboard-and-synthesizer`, `organ`, `jazz-piano` (piano); `banjo`, `mandolin`, `classical-guitar` (guitar); `harmonica` (wind-and-brass); `music-theory`, `ear-training`, `sight-reading`, `jazz-improvisation` (music-performance, music-composition); `handbells`, `a-cappella-singing` (voice-singing, music-performance).

### Tier 3: needs a new field ladder first

These need a field row in the catalog and a field ladder before their skills: Golf (`golf`, in the catalog, not drafted; skills `golf-swing`, `putting-and-short-game`, `disc-golf`); Racket Sports (`badminton`, `table-tennis`, `pickleball`, `squash`; LA28 adds squash); Lacrosse (LA28); Field Hockey; Rugby (and wheelchair rugby); Cricket (LA28); Ultimate and disc sports; Fencing (Olympic and Paralympic); Bowling; Surfing (Olympic); Boxing (head-contact Safety Gate); Archery and shooting (deferred by wave one for their Safety Gates); Boccia (Paralympic).

## Other categories

Fields with no skill ladder yet, for a later pass: Health & care (10, among them Nursing, Medicine, Midwifery and Gerontology), Trades & making (16, mostly new wave-three fields), Leadership & service (6), Technology (5, among them UX Design and Aviation Piloting), Language & communication (French, Spanish, Mandarin Chinese and ASL have no skill tasters), Sciences & math (4, among them Physics and Environmental Science), Business & money (4), Arts (Conducting, Piano, Sculpture, Circus), Food & farming (2), Outdoors (1).
