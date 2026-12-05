# Tumbling: source dossier (1.0.0 draft)

**Kind and size.** An authored skill ladder with four named rungs, in the Athletics family. It is the floor strand of the Gymnastics field ladder (a reference ladder that maps the USA Gymnastics levels) pulled out as a short climb, so a learner in a recreational tumbling, gymnastics, cheer or dance-acrobatics class has a clear first path. It follows the one-strand pattern of Map and Compass, which is the navigation strand of Wilderness Skills.

**Scope.** Floor and mat tumbling in a coached class: rolls, body shapes, jumps and landings, cartwheels, handstands, backward rolls, bridges, the round-off, the handstand forward roll, short linked passes, walkovers and kickovers, and a short floor routine. Beam, bars and vault stay with Gymnastics; trampoline and double mini with the planned Trampoline skill ladder; obstacle movement with Parkour. Back handsprings, saltos (flips) and twists are deliberately left out: they are the next stage, and the Gymnastics ladder places saltos behind its rung 25 safety notes.

**How the top rung was defined.** Walkovers and a Floor Routine: a learner who does a back walkover or bridge kickover and a front limber or walkover alone once the coach agrees, performs a short floor routine linking the ladder's skills at a showcase or meet, judges their own form from a class video, and helps newer learners without spotting them. This is the floor work of a first compulsory or first Xcel season, and the level at which a coach would start a learner in USA Gymnastics' Trampoline and Tumbling preparatory levels. The skill content of the USA Gymnastics levels was not read in detail and is not reproduced; the skill list here is First Rungs' own, built from the common order in which coached classes teach floor skills.

**The rungs.**
1. Rolls and Shapes: forward roll, body shapes, log roll, two-foot landing, floor rules. About the Gymnastics ladder's rung 5 (first classes).
2. Cartwheels and Handstands: cartwheel on a line, handstand at a padded wall or with a spot, backward roll down an incline, bridge.
3. Round-Off and Connections: round-off with rebound, handstand forward roll, two or three linked skills, progressions, stop signs (dizziness, fatigue, lasting pain).
4. Walkovers and a Floor Routine: walkovers or kickovers, front limber, a short routine, form judged from video, helping newer learners.

**Counts toward: Gymnastics rung 10 (Level 1), floor strand only.** The Gymnastics ladder is a reference ladder with no can-dos; its rung 10 is USA Gymnastics Women's and Men's Level 1 on every event the program uses. This ladder covers only the floor. Rung 10 was chosen because a learner who finishes this ladder meets, on the floor, what a coach expects at the first compulsory level and beyond, and it is the lowest Gymnastics rung above first classes. Rung 15 (Level 2 and Xcel Bronze) was the other candidate: on the floor alone the top rung probably reaches it, but beam, bars and vault are not touched, so 15 would overstate the skill. As in Map and Compass, the higher reach is carried as `next` (Gymnastics rung 15) rather than in `counts_toward`. A reviewer who reads `counts_toward` as "the highest field rung on one strand" would choose 15.

**USA Gymnastics Trampoline and Tumbling (labels only).** USA Gymnastics runs Trampoline and Tumbling as its own discipline with three events (tumbling, trampoline, double mini). Its Development Program runs Level 1 to Level 10 plus Open; Levels 1 to 7 are compulsory, Levels 8 to 10 and Open optional, and its rules describe Levels 1 to 4 as preparatory levels that take a gymnast from first entering the gym to age-group readiness. The ladder lists those preparatory levels in `credential_crosswalk` at its top rung as a proposal, without tying any one level to a rung, because the level content was not read. The Gymnastics ladder did not map the Trampoline and Tumbling levels and left them to this ladder and Trampoline; this draft leaves the full mapping as an open question.

**Safety.** No new Safety Gate. Every rung carries the Gymnastics ladder's rung 0 pattern, which is in the Gymnastics hand-off for Jordan (pattern: Dance acrobatics, rung 30, plus Skiing/Snowboarding jumps): a qualified coach (for a USA Gymnastics club, a professional member meeting its safety, safeguarding and background-check requirements, which a parent can ask the club to confirm), proper mats, the coach spotting until the coach says ready, nothing practised at home, on a backyard trampoline, on furniture or on hard ground, nothing learned from video alone, lasting pain reported, and return after a blow to the head only with a health professional's clearance. Two lines are added from the sources: do not tumble when dizzy or overtired (USA Gymnastics Trampoline and Tumbling rules), and learners never spot one another (spotting is the coach's job). Per-skill entries name the risk on each inverted skill: handstands, backward rolls, bridges, round-offs from a run, the handstand forward roll, and walkovers. The AAP's trampoline advice (keep children off trampolines outside coached settings, no flips or somersaults, one jumper at a time, coached programs with trained instructors as a very different setting) supports the home and trampoline lines. Flips, back handsprings and twists are out of scope and point to the Gymnastics rung 25 notes. If Jordan rules differently on the Gymnastics gate, this ladder should follow.

**Automation check.** No machine can tumble for the learner. The one place software appears is video: coaches record passes and apps can slow or annotate them. The ladder asks the learner to judge form from a coach's video, not to produce analysis an app could do.

**Originality.** No USA Gymnastics routine, skill list or judging text is copied or closely reworded. Level and program names are USA Gymnastics' own and are used as labels only. Skill names (forward roll, cartwheel, round-off, walkover) are the sport's common vocabulary.

## Sources opened

- USA Gymnastics, Trampoline and Tumbling Development Program (https://usagym.org/tt/development/): events, levels, compulsory and optional split.
- USA Gymnastics, Trampoline and Tumbling Rules and Policies, Section V (https://static.usagym.org/PDFs/T&T/Rules/Rules%20and%20Policies/v_development.pdf): preparatory Levels 1 to 4; safety habits (registered coach supervising, shock-absorbing surface, clear and padded area, agree the pass with the spotter, progressions first, no tumbling when dizzy or overtired). Did not give per-level tumbling content.
- American Academy of Pediatrics, HealthyChildren.org, Trampolines: What You Need to Know (https://www.healthychildren.org/English/safety-prevention/at-play/pages/Trampolines-What-You-Need-to-Know.aspx): home trampoline and flips advice.
- USA Gymnastics YouTube channel (https://www.youtube.com/@usagymnastics): confirmed as the USA Gymnastics channel.
- Already cited by the live Gymnastics ladder, not re-opened: the Trampoline and Tumbling overview PDF and the Women's Development Program update.

## Open questions

- Which Trampoline and Tumbling tumbling levels match each rung, once a coach or the Development Code of Points is read.
- Whether counts_toward should be 15 on the floor strand (see above).
- Whether back handsprings deserve a fifth rung with its own gate, or stay with Gymnastics.
- Expert review by a USA Gymnastics professional-member coach.

## Independent Review changes

- Front limber and front walkover safety line now names the coach's spot, as the back walkover line does.
- `tumbling-4-head-1`: the class video is recorded by the coach or a parent and not posted online.
- `tumbling-4-heart-1`: helping a newer learner is by demonstrating or in words, without holding or supporting them.
- AAP source note matched to what the page says; rung 3 credentials line no longer ties the preparatory levels to that rung.
