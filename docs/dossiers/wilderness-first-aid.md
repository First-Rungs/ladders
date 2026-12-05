# Wilderness First Aid: source dossier (0.1.0 draft)

**Kind and size.** The catalog lists `wilderness-first-aid` as a reference skill ladder in Health & care that counts toward `wilderness-skills`. Wilderness medicine already has well-known provider courses (NOLS Wilderness Medicine, Wilderness Medical Associates International, SOLO, the American Red Cross), so First Rungs writes no can-dos. It maps each provider's levels side by side onto four named rungs, by level name and link only, and points to the certified course for everything else. Same format as `cpr` and `lifeguarding` (`kind: reference`, `size: skill`, version 0.1.0).

**The four rungs.** (1) Wilderness First Aid: NOLS WFA, WMA WFA, SOLO WFA, Red Cross Wilderness and Remote First Aid. (2) Wilderness Advanced First Aid: NOLS and WMA WAFA, SOLO AWFA (NOLS WAFA was found in review). (3) Wilderness First Responder: NOLS, WMA and SOLO WFR. (4) Wilderness EMT: NOLS and SOLO WEMT (WMA lists none, only a Wilderness EMS Upgrade for people already in EMS, not mapped; the Red Cross names no such level). The brief's "or instructor" is not a rung: no instructor course was found at NOLS, WMA or SOLO in the pages opened, and the Red Cross instructor trainer course is an entry-gated bridge for existing instructor trainers, so it is mentioned only in the Red Cross standard note. Desert Mountain Medicine and Wilderness Medicine Institute are not mapped: WMI is now part of NOLS Wilderness Medicine, and no Desert Mountain Medicine page was opened (unverified). Scouting America's expectation that adults on treks hold wilderness first aid training is context only; no Scouting America page was opened, so no requirement is stated (unverified). The Red Cross bridge page shows +ECSI "BSA Wilderness First Aid" as an accepted entry credential, which is not mapped.

**What the top means.** A current wilderness EMT certification: an EMT credential plus wilderness medicine. The ladder stops there; EMT licensure, paramedic work and patient care belong to Emergency Medical Services.

**How First Aid, EMS and Wilderness Skills place these.** First Aid rung 4 (Wilderness First Aid) asks for a certificate from a recognised provider such as NOLS or WMA plus CPR, and lists no WFR. Wilderness Skills rung 60 lists the Wilderness First Aid credential and its prerequisites include First Aid's Wilderness First Aid rung; rung 70 (leading others) names the Wilderness First Responder as about that rung, and rung 80 asks the lead to hold WFR or higher. EMS names no wilderness course; Licensed EMT sits at EMS 60, which is where WEMT's EMT part leads.

**counts_toward.** `wilderness-skills` rung 60. No Wilderness Skills rung is fully met by this skill alone, even by the top. Rung 60 asks for off-trail navigation, avalanche terrain, winter camping, stream crossings and turning back; rung 70 asks for leading groups, trip planning and judgement as well as a responder certificate (its can-dos include running the group's response to an injury, the part this skill supports). This follows `docs/reviews/cpr.md` and `lifeguarding.md`: counts_toward names the rung where the skill's credential counts, here where Wilderness Skills lists Wilderness First Aid as its credential and prerequisite. WFR is named at 70 only as a next step on rung 3, never as a claim that 70 is met.

**Bottom and middle.** The bottom is the roughly two-day wilderness first aid course (NOLS lists 16 hours; WMA a minimum of 16 hours in the US). The middle is the advanced first aid course and the responder course (NOLS WFR about 80 hours over 9 to 10 days; SOLO WFR 72 or more hours). Placing advanced first aid below the responder course is by course length and name, First Rungs' own.

**Safety.** First Rungs teaches no care technique. Every rung says skills are learned, practised in scenarios and judged only in a certified course, and that in a real emergency the learner calls for help, follows the trip leader and the group's emergency plan, and gives care only up to the certificate they hold (wording changed in review). No age, hour or course-length requirement is stated as a rule; provider-set minimum ages are not stated (SOLO's WFR page gives one, and it is not repeated). A reference ladder has no can-dos, so the "certified course only" gate is written under Held for Jordan.

**Automation check.** Satellite messengers, apps and telehealth already help a group call for advice. No machine assesses and cares for a patient miles from help, decides to evacuate, or carries someone out. The ladder is about the person who does.

**Build note.** Rung files carry `rung: <order>` beside `slug` and `order`, as in `cpr`, so the build matches reference levels; the build follow-up is already logged.

**Placement decisions to check hardest.** (1) counts_toward 60, not higher or lower. (2) Advanced first aid between first aid and responder. (3) WMA WFR and Advanced links: replaced in review by WMA's Wilderness Advanced First Aid page (`?p=24730`) and its Standard Courses page (`?p=7`) for the responder course; the earlier WFR URL could not be opened (site blocks automated readers). (4) The Red Cross level now links to its learner page, Wilderness and Remote First Aid (LP-00083300), found and opened in review. (5) SOLO per-course URLs were taken from the opened course list, except WFR, which was opened. (6) The NOLS book link was reused from the First Aid ladder, unreopened. (7) Next-step links to EMS 60 and Wilderness Skills 60 and 70 follow those ladders' own wording.

## Sources opened
- NOLS, Wilderness First Aid and course list: https://www.nols.edu/courses/wilderness-first-aid-WFA/
- NOLS, Wilderness First Responder: https://www.nols.edu/courses/wm/wilderness-first-responder-wfr/
- NOLS, Wilderness EMT (hybrid format): https://www.nols.edu/courses/wm/wilderness-emergency-medical-technician-emt-plus-wump-format-lemt/
- WMA, Wilderness First Aid: https://www.wildmed.com/?p=24720
- WMA, home page (no course names): https://www.wildmed.com/
- WMA, Courses: https://wildmed.com/courses/
- SOLO Schools, Courses: https://www.soloschools.com/courses/
- SOLO Schools, Wilderness First Responder: https://www.soloschools.com/courses/wfr
- American Red Cross, Wilderness and Remote First Aid Instructor Trainer Bridge: https://www.redcross.org/take-a-class/classes/wilderness-and-remote-first-aid-instructor-trainer-bridge-ol/a6R3o0000012ysP.html
- Opened in review: NOLS WFA (`courses/wm/wilderness-first-aid-wfa/`) and WAFA; WMA Wilderness Advanced First Aid (`?p=24730`) and Standard Courses (`?p=7`); SOLO wfa, awfa and wemt; Red Cross Wilderness and Remote First Aid learner page (LP-00083300).
- Not opened (unverified): Scouting America pages; the NOLS book link (reused from the First Aid ladder).
