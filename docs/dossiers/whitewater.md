# Whitewater: source dossier (1.0.0 draft)

**Kind and size.** `whitewater` is an authored skill ladder in Outdoors that counts toward `paddlesports`. Four named rungs: Know the River, First Current, River Safety, Class II Run. Four fit because the Paddlesports field already holds the paddling steps; the skill adds the river-specific steps in order: knowledge and gear on land, first Class I, the certified-course swim and throw-rope practices, then Class II.

**What the top means.** Class II Run is a Whitewater merit badge or ACA Level 2 to 3 river course completed with a certified instructor: a Class II run in a group of three or more boats with safety boaters, scouting and walking a rapid, a turn in each group role, a go, wait or cancel decision from a gauge, and speaking up when the day is wrong.

**counts_toward: paddlesports 40 (changed in Independent Review from 35).** Every Paddlesports 35 can-do is met: head 1 by whitewater 1 head 1; head 2 by 1 head 2 and 1 head 3; hands 1 by 2 hands 1 and 2 hands 2; hands 2 by 3 hands 1 and 3 hands 2; heart 1 by 2 heart 1. Every Paddlesports 40 can-do is also met: head 1 (read a Class II section, lines, eddies, hazards, flow) by 4 head 1; head 2 (gauge or flow forecast, go, wait or cancel) by 4 head 2; hands 1 (Class II in a group of three or more boats, helmet, life jacket, eddies and ferries) by 4 hands 1; hands 2 (self-rescue and throw-rope practices of a certified river course, as swimmer and as rescuer from shore) by 3 hands 1 and 3 hands 2; heart 1 (speak up for cancelling or shortening) by 4 heart 1. Rung 4 asks for a certified instructor where Paddlesports 40 allows trained partners, which is stricter, not weaker; both pages map the same credentials (ACA Level 3 river course, Whitewater merit badge). The draft's reasons for 35 (a stand-alone gauge judgement, rescuer-from-shore practice, Class II control) are each covered by the can-dos above. `next` on rung 4 now points to Paddlesports 50.

**Entry.** `entry_prerequisites` takes a list of rung refs and treats them as a set, so a choice cannot be expressed. The entry is Kayaking's top rung (`kayak-confidently`); the scope says the Canoeing top rung meets the same entry for a canoeist, and `builds_on` lists both. Rung 1 also needs Swimming Deep-Water Swimmer.

**Bottom and middle.** Rung 1 is land and talk (scale, hazards, signals, fitted helmet and whitewater jacket, gear, cancelling). Rung 2 is first Class I with an instructor, eddy turns and ferries named as outcomes, lead and sweep. Rung 3 is certified course only: defensive swimming, planned swim, throw rope as swimmer and thrower, rolling only as an outcome of a pool course (the can-do says "take part or say plainly not ready yet"). Rung 4 is Class II.

**Safety.** Moving water only with a certified instructor and safety boaters, never alone, never fewer than three boats, helmet and fastened whitewater life jacket, strainers, low-head dams, foot entrapment and cold water named as hazards, no technique in any can-do. Gates sit on `whitewater-2-hands-1`, `whitewater-3-hands-1` and `whitewater-4-hands-1`. The water rescue pattern line (call, reach, throw, row; never go in; nobody enters moving, flooded or cold water) appears on every rung.

**Automation check.** Nothing here is routine for AI or robots. Reading a gauge or forecast (rung 4 head 2) asks for a go, wait or cancel judgement against the river guide, not for reading a feed.

**HARD RULE check.** Can-dos were written fresh in whitewater terms; the Paddlesports 35 and 40 sentences share only the approved safety wording. A difflib comparison against every Paddlesports rung 35 and 40 can-do was run before commit (see the report).

**Icon.** Own `icons/whitewater.svg`: a kayak hull on wave lines with a green helmet above. Rendered at 64 and 24 px. Review redrew the helmet larger with a visor and ear cut, so it reads at 24 px.

**Placement decisions to check hardest.** (1) 35, not 40. (2) Rung 3 credentials: the ACA Level 2 Essentials of River Safety and Rescue skills course outline was opened in review and is mapped at rung 3. (3) Rung 3 hands 3 (pool wet-exit or rolling session) is an outcome of a pool course and optional; the reviewer should confirm no technique is stated. (4) The AW scale PDF was opened but only the class names were visible; the American Whitewater Safety Code (print edition) was opened in review and confirms the signals, helmets, life jackets, parties of three or more and the hazards; it is now cited. (5) Class III appears as a name in rung 1 only, to meet Paddlesports 35 head 1.

**Sources opened (4 WebFetch).**
- https://americancanoe.org/download/5028/sei-courses/23186/level_2_essentials_of_river_canoeing_skills_course.pdf
- https://americancanoe.org/download/5028/sei-courses/23316/level_3_river_canoeing_skills_course.pdf
- https://americanwhitewater.org/resources/repository/Scale%20of%20River%20Difficulty%20Safety%20Code%202024.pdf (class names only visible)
- https://www.scouting.org/merit-badges/whitewater/
- Reused unchanged from live, reviewed ladders and not reopened: USCG life jacket page, ACA certified instructor policies, Red Cross YouTube channel, ACA Level 2 PDF link in Paddlesports.
