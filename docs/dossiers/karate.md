# Karate: source dossier (1.0.0 draft)

**Kind and size.** An authored skill ladder with five named rungs, family Athletics. It is the karate strand of the Martial Arts field ladder taken as a short climb for a learner in a karate school or club. It has its own icon (`icons/karate.svg`, a figure in a front stance with a straight punch, the fist in green), because the field's icon is a uniform with a belt that judo, taekwondo and karate all share, and a child would draw karate as a punch.

**Name.** "Karate" is the generic name of the art, not a program name or trademark, so the catalog name is kept.

**Scope.** Karate in any style (Shotokan, Goju-ryu, Shito-ryu, Wado-ryu, Kyokushin and others) at the beginner and early intermediate stage: dojo etiquette, kihon, safe falling, prearranged partner drills, a first kata from memory, the rules and scoring of sport kumite and kata, and first controlled kumite. Out of scope: breaking boards, weapons (kobudo), full-contact or knockdown sparring, and competition, which starts at Martial Arts rung 30. Belt colors, kyu grades and dan ranks differ in order and number between styles and schools, so the ladder fixes no color order and awards no rank; every rank can-do is written as "the school's first grading" or "several gradings beyond the first", with examples. USA Karate (the national governing body, a member of the World Karate Federation) and WKF rules are named only as labels; the learner's school and event rules come first.

**What finishing means (top rung).** Controlled Kumite: a learner who holds several kyu grades, performs a first kata from memory, knows how sport kumite is scored and what is banned, and has been cleared by a certified instructor for short rounds of controlled kumite with matched partners and fitted gear. This is where the Martial Arts field ladder puts its Safety Gate for live practice (rung 25), so the top rung follows that gate.

**The rungs.**
- First Classes and Dojo Etiquette (1): what karate is; dojo rules and why; gi, belt and grooming; warm-up; stopping on command; bowing, staying with the class and taking corrections.
- Kihon: Stances, Strikes and Blocks (2): technique names in Japanese and English; safe falling; a short kihon set; a first grading; karate never used to start a fight.
- Prearranged Partner Drills (3): stop signals; basic one-step sparring at the instructor's speed with strikes stopped short; stopping every time; choosing partners and speaking up; skin and gi hygiene.
- First Kata and the Rules (4): kumite scoring and kata judging as labels, banned actions; concussion signs; judging a video against the instructor's teaching; a first kata from memory; several gradings; helping newcomers.
- Controlled Kumite (5): why matched partners, gear, a watching instructor and contact rules matter; fitting and checking gear; short rounds of controlled kumite; control under pressure; saying no to a round.

**Counts toward: Martial Arts rung 25 (checked can-do by can-do).**
- Field 0: `-00-head-1` by `karate-1-head-1`; `-00-hands-1` (copy a warm-up and a ready stance or bow) by `karate-1-hands-2` and `karate-1-heart-1`; `-00-hands-2` (stop on a call) by `karate-1-hands-3`; `-00-heart-1` (stay the whole session, keep hands to self) by `karate-1-heart-1`.
- Field 5: `-05-head-1` by `karate-1-head-2`; `-05-hands-1` by `karate-1-hands-1`; `-05-hands-2` by `karate-1-hands-2`; `-05-heart-1` by `karate-1-heart-1`.
- Field 10: `-10-head-1` by `karate-2-head-1`; `-10-hands-1` (safe falling) by `karate-2-hands-1`; `-10-hands-2` by `karate-2-hands-2`; `-10-hands-3` by `karate-2-hands-3`; `-10-heart-1` by `karate-2-heart-1`.
- Field 15: `-15-head-1` by `karate-3-head-1`; `-15-hands-1` by `karate-3-hands-1`; `-15-hands-2` by `karate-3-hands-2`; `-15-heart-1` by `karate-3-heart-1`; `-15-heart-2` by `karate-3-heart-2`.
- Field 20: `-20-head-1` (rules, scoring, banned actions, why) by `karate-4-head-1`; `-20-head-2` by `karate-4-head-2`; `-20-hands-1` (a form from memory) by `karate-4-hands-1`; `-20-hands-2` by `karate-4-hands-2`; `-20-heart-1` by `karate-4-heart-1`.
- Field 25: `-25-head-1` by `karate-5-head-1`; `-25-hands-1` by `karate-5-hands-1`; `-25-hands-2` by `karate-5-hands-2`; `-25-heart-1` by `karate-5-heart-1`; `-25-heart-2` by `karate-5-heart-2`.
- Field 30 is not met: it asks for a local tournament or demonstration, an intermediate rank held, a training season without weight cutting, sportsmanship in results and staying out of fights. Some of these are touched (`karate-2-heart-1`), but competition is left to the field ladder, following USA Karate's development model, which puts bracketed competition after a foundation of kihon, kata and safe kumite drills. The top rung's `next` is Martial Arts rung 30.

**Safety.** Safety Gate on the top rung (`karate-5-hands-2`), following the Martial Arts rung 25 gate (itself on the Climbing belay-check pattern: a certified instructor decides readiness and signs off; a parent's word is not enough). The gate text is the field's, with "live practice" read as kumite, with one sentence dropped and one added: the field's line on chokes, strangles and joint locks is left out because karate kumite uses none of them; a line is added that kumite happens only in class or at a referee-run event, never at home or with friends (the field already lists sparring outside class as a "not yet" sign). No new gate pattern is needed. Other safety notes: a parent nearby and health conditions told to the instructor (1); falls taught on mats and sweeps only once the learner falls safely, pad work held by a trained adult, no board breaking (2); strikes stopped short with no head or face contact in drills, skin checks (3); concussion signs and a doctor's clearance (4); gear checked by the instructor (5). USA Karate's U12 guidance (natural body weight, no dehydration or food restriction, no rise in training load for an event) supports the field ladder's no-weight-cutting rule at 30; this ladder sets no weight target anywhere.

The WKF kumite rules allow light, controlled contact to the head in youth categories, with distance limits and a helmet and body protector compulsory for the youngest categories. The AAP discourages blows to the head for children. The gate wording handles both: head contact discouraged, and where division rules allow any, the instructor keeps it light and controlled.

**Automation check.** Kata videos and apps now demonstrate every kata and many schools film gradings. `karate-4-head-3` asks the learner to judge a video against the instructor's teaching and to ask the instructor which version to follow. Matching partners, setting contact and clearing a learner for kumite stay human work for the instructor.

**Calibration.** Against the Martial Arts field ladder rungs 0 to 30 (wording kept close to the field's so the mapping is exact, with karate's own vocabulary), and against Yoga for skill-ladder shape. Rungs 1 and 2 are concrete and need only a class, because most learners will climb only these.

**Sources and what each was used for (web searches and fetches: 6; three searches, three fetches).**
- USA Karate, American Development Model, summary version (opened): ladder shape (play and kihon first; kihon, kata and safe kumite drills next; bracketed competition later under modified rules; no early specialization). Stage names used only in this dossier, never in rung text.
- USA Karate, ADM guidance for the U12 category (opened): natural body weight, no dehydration or food restriction, training load not raised for an event. It gives no kumite contact or equipment rules.
- World Karate Federation, Kumite Competition Rules (opened, first part): three scores of rising value (yuko, waza-ari, ippon), control and distance, protective equipment (mitts, gum shield, body protector, shin and foot protection, groin guard, helmet and external body protector for the youngest category), kinds of prohibited behaviour. Used for `karate-4-head-1`, `karate-5-hands-1` and this dossier; never copied.
- American Academy of Pediatrics, Martial arts handout; USA Karate Coaching Certification Program and Officials licensing requirements; NFHS skin-infection protocol; American Red Cross first aid course and video channel; CDC activity guidelines; Scouting America Personal Fitness merit badge: already cited on live ladders in this repo, not refetched.

**Not opened or not used.** The USA Karate membership and club pages (seen in search results only) are not cited. The rest of the WKF kumite rules (past the first part) and the WKF kata rules were not read.

**Open questions for an expert reviewer.**
- Whether safe falling (`karate-2-hands-1`) is taught early enough in most karate styles to sit at rung 2, or whether it belongs at rung 3 with sweeps.
- Whether the first kata examples (Taikyoku Shodan, Heian or Pinan Shodan, Gekisai Dai Ichi) are fair across the common styles.
- Whether USA Karate's youth event rules set face-contact or equipment limits for its youngest divisions beyond the WKF rules; if so, the gate could name them as labels.
- Whether the added sentence in the gate (kumite only in class or at a referee-run event) should go back into the Martial Arts field gate too.
