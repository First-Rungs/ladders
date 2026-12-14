# Independent Review: icons batch 12

Reviewed Mon 14 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-12`, uncommitted work on 906182f. Checked against `brand/ICONS.md` and `catalog/catalog.csv`. The batch gives 19 skill ladders that shared their field's icon an icon of their own. Rendered and viewed: the batch at 64 px and 24 px, plus comparison sheets against the old field icons and other near neighbours: drums and percussion, hand percussion, music performance; writing, postal and courier services, handwriting, creative writing, e-commerce; theater acting, voice and singing, technical theater, improv, music composition; geography, map and compass, GIS and mapping, surveying, geocaching; robotics, competitive programming, mechatronics, artificial intelligence; teaching, co-op teaching, read-aloud, reading, mentoring, family-education, babysitting; basketball, wheelchair basketball, throwing and catching, volleyball; wind and brass, flute, clarinet, trumpet, bugling; forensic science, digital forensics; meteorology, wind turbine technology; logic puzzles, chess, board game strategy, speedcubing, mental math; dance, ballet, hip-hop dance, partnership and marriage; digital content creation, filmmaking, video editing, photography, action camera filming; animal training and care, pet care, pet sitting, dog showing and agility, small animal care, animal shelter volunteering; history, historic preservation, museum curation, civics and government, architecture, family-heritage-and-history, docent and interpretation; cheerleading, tumbling, gymnastics, stunt and circus performance; animation; journalism, broadcasting and podcasting, oral history, personal safety, counseling and social work, communication studies. Padding measured with stroke included. `node tools/check.mjs` passes after the changes. No web use.

## Verdict: PASS WITH FIXES

Eighteen icons kept. Recorder is reverted to its field's icon: at 24 px it was the same picture as Clarinet. Four icons were redrawn in part (Letter Writing, Interviewing, Weather Observing, Crosswords and Word Games) and eight were nudged inside the padding. Nothing left blocks merging.

## Icons

**Style.** All files use `viewBox="0 0 48 48"`, ink `#14181F`, width 2.25, round caps and joins, `fill="none"`, and only `#14181F` and `#0B7A53`. Secondary lines use opacity .35 to .55. No text. Each icon has one green idea (two cymbals, two robot eyes and a fingerprint's ridges each count as one idea). After the fixes every icon stays inside x/y 3.9 to 44.4 with stroke, the extent already accepted in batch 9. Every `<title>` matches the catalog name, including the ones that differ from the id: "Letter Writing and Pen Pals", "Crosswords and Word Games", "Dog Care and Training", "Dribbling and Ball Handling" and "Stop-motion Animation".

**Nothing off-limits.** No brands, characters, flags or weapons. Robotics Competitions' trophy is a plain robot-faced cup, not any competition's mark; Crosswords and Word Games shows a blank grid, not a tile game's board. Weather Observing's original drawing had a religious-symbol problem, now fixed (see the table).

**Rationale.** Each of the 18 kept is a distinct activity with a picture of its own that a child would draw (a drum kit, not one drum; a letter in an envelope, not a pencil; a hoop and a shot, not a ball). Recorder is the exception: the honest picture of a recorder is a vertical tube with holes, which is already Clarinet, so it goes back to sharing Wind and Brass.

**ICON-MAP and ladder files.** `brand/ICON-MAP.csv` gains 17 `ladder_id,icon` rows and changes `tutoring,teaching` to `tutoring,tutoring`; the `recorder,recorder` row is removed. All 18 `ladder.yaml` `icon:` lines match their rows; `ladders/recorder/ladder.yaml` is back to `icon: wind-and-brass`. The `ICONS.md` sharing line now reads "Teaching a Skill uses Teaching's board", which is consistent: `teaching-a-skill` still has `icon: teaching` and its `teaching-a-skill,teaching` row, and Tutoring no longer shares.

| Icon | Result |
|---|---|
| drum-kit-basics | **Nudged.** Bass drum, snare and two green cymbals on stands; a kit, distinct from Drums and Percussion's single drum with sticks. The right cymbal reached x = 46.1; shortened to end at 43. |
| letter-writing | **Redrawn in part.** Was a closed envelope with a green stamp, which at 24 px was the same envelope as Postal and Courier Services. Now a letter rising out of an open envelope with two lines of green handwriting: about writing a letter, not delivering mail. |
| musical-theater | Pass. One smiling mask and a green note; distinct from Theater Acting's two masks and Voice and Singing's head and note. |
| map-making | Pass. A sheet with a dashed route, an X and a green pencil drawing; distinct from Map and Compass (folded map and compass), Geography (globe) and Logic Puzzles (grid and pencil). |
| robotics-competitions | Pass. A trophy cup with a robot face and green eyes. Nearest is Robotics (robot head, green eyes); the stem and base keep it apart, but this is one of the closer pairs. |
| tutoring | **Nudged and tidied.** Tutor and tutee over a green open book; distinct from Teaching's board, Mentoring (two people, no book) and Read-Aloud and Reading (book only). The book reached y = 45.1; moved up 0.75. The tutor's shoulders were drawn twice (once at .55, once in ink); the duplicate is removed. |
| basketball-shooting | **Nudged.** Ball, green dashed arc and hoop with backboard; distinct from Basketball's ball. The ball reached x = 3.4; moved right 0.5. |
| fingerprinting | Pass. A fingerprint, outer ridge faint, inner ridges green. The only fingerprint in the set; distinct from Forensic Science (tube and magnifier). |
| weather-observing | **Redrawn in part.** Weather vane with a green arrow. The compass arms were a level crossbar high on an upright post, which at 64 px read as a Christian cross on a stand. Now the arms are drawn in perspective (one tilted, one fainter diagonal), so the post reads as a vane, not a cross. Distinct from Meteorology (cloud and bolt) and Wind Turbine Technology. Sits slightly left of centre (3.9 to 39.1) because of the arrow; acceptable. |
| word-games | **Redrawn in part.** A 4 by 4 grid. The green was a full row and a full column crossing, which made a green cross in a box (close to a medical cross or a Nordic-cross flag). Now one word across and one word down sharing a square, which is how a filled crossword looks. Distinct from Speedcubing and Logic Puzzles. |
| folk-and-social-dance | Pass. Two people holding hands, joined arms green; distinct from Dance (one dancer), Ballet and Partnership and Marriage. |
| online-video-making | Pass. A camera on a faint tripod with a green lens; distinct from Digital Content Creation (screen with play button), Filmmaking (clapperboard), Photography and Surveying (instrument on tripod). |
| dog-care | **Nudged.** A dog bowl with a green bone; distinct from Animal Training and Care (dog's face), Pet Care (fishbowl) and Pet Sitting. Sat low (y 13 to 41); moved up 2. |
| local-history | **Nudged.** A town building with a clock tower, clock green; distinct from Civics and Government (domed capitol), Family Heritage and History (columns), Historic Preservation and History (hourglass). The ground line reached x = 2.9 and 45.1; shortened to 5 to 43. |
| cheer-stunting | **Nudged.** Two bases holding up a green flyer; distinct from Cheerleading (megaphone and star), Gymnastics and Tumbling. The flyer's head reached y = 1.9; flyer moved down 2 and arms shortened. |
| stop-motion-animation | **Nudged.** A camera on a tripod and a green figure on a table; distinct from Animation (bouncing balls) and Online Video Making (the figure). Camera reached x = 2.9 and the table 45.1; both pulled in by 1. |
| ball-handling | **Nudged.** A ball on the floor with green bounce lines above; distinct from Basketball (ball alone) and Basketball Shooting. The middle line reached y = 2.9; lines moved down 1. |
| interviewing | **Redrawn in part.** Person and a green handheld microphone. The mic was a circle on a thin line, which at 24 px read as a magnifying glass (Forensic Science, Digital Forensics). Now a mic head with a faint grille line on a tapered handle. Distinct from Oral History (stand mic and bubble), Broadcasting and Podcasting and Journalism (newspaper). Person moved left 1 (reached x = 45.1). |
| recorder | **Reverted.** A vertical tube with green holes and a small flare: at 24 px the same picture as Clarinet (vertical tube, green holes, flared bell), and a recorder cannot honestly be drawn much differently. Back to `icon: wind-and-brass`. |

## Weakest at 24 px

Cheer Stunting (three small figures blur into a Y with dots, though the green flyer helps) and Robotics Competitions (close to Robotics; the pedestal is what separates them). Weather Observing is third: the vane arms are fine detail. None is confusable with another icon.

## What changed on the branch

- `icons/recorder.svg`: deleted; `ladders/recorder/ladder.yaml` restored to `icon: wind-and-brass`; `recorder,recorder` removed from `brand/ICON-MAP.csv`.
- `icons/letter-writing.svg`: letter with green writing rising from an open envelope (was confusable with Postal and Courier Services).
- `icons/interviewing.svg`: microphone redrawn with grille and tapered handle (read as a magnifier); person moved inside the padding.
- `icons/weather-observing.svg`: compass arms drawn in perspective (read as a cross).
- `icons/word-games.svg`: green changed to one word across and one down (was a green cross).
- `icons/drum-kit-basics.svg`, `tutoring.svg`, `basketball-shooting.svg`, `local-history.svg`, `cheer-stunting.svg`, `stop-motion-animation.svg`, `ball-handling.svg`: moved inside the padding; `dog-care.svg` re-centred; `tutoring.svg` duplicate stroke removed.
- `brand/sheets/batch-12.png`: re-rendered with the 18 kept icons and viewed after the changes.
