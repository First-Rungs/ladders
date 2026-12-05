# Knots and Lashings: source dossier (1.0.0 draft)

**Kind and size.** Authored skill ladder, id `knots-and-lashings`, family Outdoors, five named rungs: Camp Knots, Ends, Coils and Care, Lines and Cleats at a Dock, Lashings, Camp Gadget and Team Structure. It counts toward Sailing rung 10 only (Wilderness Skills claim removed in review; see below).

**What the top means.** The top rung is a learner who plans and builds a small camp gadget alone and a low pioneering-style structure with a team under a qualified adult, understands the height and supervision limits, and stands clear while the adult runs the load test. The ladder as a whole is a ropework ladder: eight camp knots, ends and coils, boat lines and the cleat hitch at a dock, four lashings, then the build. The ladder never uses "Pioneering" as a title; the merit badge appears only as a cited credential.

**How the bottom and middle were anchored.** Topics follow the Scouting America Pioneering merit badge page (safety, rope, knots, whipping, lashings, anchoring, structures, camp gadgets), the University of Wyoming and Wisconsin 4-H ropecraft pages (knots, bends, hitches, natural and synthetic cordage, keeping rope from unraveling), and Animated Knots by Grog for names and types. Rung 1 needs nothing but cord. Rung 3 is at a dock only and needs no swimming, with a life jacket and an adult.

**Mapping to Sailing 10 (every can-do met, in the ladder's own words).** `sailing-10-head-1` names lines and fittings = `knots-and-lashings-3-head-1`; `-10-head-2` choose the right knot and why a slipping knot is a danger = `-3-head-2` (with `-1-head-1` for the camp version); `-10-hands-1` square knot, bowline, clove hitch, two half hitches, cleat hitch = `-3-hands-1` (all eight camp knots at `-1-hands-1`); `-10-hands-2` coil and stow = `-2-hands-3` and `-3-hands-2`; `-10-heart-1` patient knot work = `-1-heart-1` and `-3-heart-1`. Because the ladder is linear, the top rung requires rung 3 through its prerequisites.

**Placement for Wilderness Skills (removed in review).** The draft claimed Wilderness Skills 20 for the rope part only (tarp or tent line, camp gadget). Under the "fully meets" reading the Rowing, Fishing and Fly Fishing reviews use (a skill top counts toward the highest field rung it meets together with every rung below), a partial claim is not allowed. Review read every can-do of Wilderness Skills 0 to 40: rung 0 asks for what to do when separated from the group, packing a daypack, walking a trail between adults and carrying trash home; rung 10 the Ten Essentials, trail maps, layering, a half-day hike and a trip plan; rung 20 a tent site, tent and sleep system, food storage, water treatment and chores. Ropework meets none of these rungs in full (it touches only a tent line at 20 and a tarp at 40), so `wilderness-skills` was dropped from `counts_toward`; it stays in `feeds` as a related ladder. Wilderness Skills itself is not changed.

**Safety.** Cutting and fusing rope ends use the Culinary Arts 15 pattern: an adult cuts and handles knife, lighter or hot knife; the learner only does so after an adult has watched several sessions. The team build runs only under a qualified adult and the program's rules, stays low, is never climbed above low height, and the load test is run by an adult alone with everyone clear. No bridges or towers without qualified supervision. No knot on this ladder is trusted for life safety; climbing and rescue knots belong to the Climbing ladder with a certified instructor (stated on rungs 1, 4 and 5). Dock rung carries the life jacket, never-alone and water rescue lines. Gates are written in batch-01.md.

**Automation check.** Apps and videos show knots, but no tool ties them, lashes poles or judges whether a lashing holds in the learner's hands; the ladder asks for tying and judging rope condition, not for looking a knot up.

**Similarity.** Can-dos and mentor checks were compared with Small-boat Sailing, Sailing 0 to 25 and Wilderness Skills 10 to 40 by difflib. The highest ratio is about 0.6, on generic mentor-check phrasing; Sailing 10 and Small-boat Sailing rung 1 were rewritten from 0.7 down. The shared items (the eight or five knot names, the cleat hitch, the line names) are the same facts by necessity.

**Icon decision.** Own icon `icons/knots-and-lashings.svg`: two crossed poles with a green diamond lashing.

**Catalog note.** The catalog row also lists `heritage-crafts` among the parents; this draft counts toward wilderness-skills and sailing only, as assigned.

**Not opened.** Scouting America Safety Afloat and Guide to Safe Scouting texts, any rope manufacturer's working load limits, Climbing Wall and course pages for life-safety knots, and the 4-H Wisconsin PDF project sheet itself (only its landing page was read).

## Sources opened
- Scouting America, Pioneering merit badge: https://www.scouting.org/merit-badges/pioneering/
- Animated Knots by Grog: https://www.animatedknots.com/
- University of Wyoming Extension, Ropecraft info sheet: https://www.uwyo.edu/4-h/projects/_infosheets/ropecraft.pdf
- Wisconsin 4-H, Ropecraft project: https://4h.extension.wisc.edu/opportunities/projects/expressive-arts/ropecraft-project
- US Sailing, course books: https://www.ussailing.org/education/coursebooks/
- Reused unchanged from live ladders, not reopened: US Sailing youth programs, U.S. Coast Guard Boating Safety, wearing your life jacket.
