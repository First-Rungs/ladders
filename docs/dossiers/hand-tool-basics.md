# Hand Tool Basics: source dossier (1.0.0)

**What finishing means.** A skill ladder, not a career. The top rung is a young person who builds a simple box, birdhouse or shelf from a drawing with hand tools only, makes two small fixes at home, keeps a toolbox in order and can read a how-to video, plan or AI assistant's steps and catch an unsafe or wrong step before starting. Below that sit naming the tools, gearing up and helping (rung 1); measuring, marking, reading a simple drawing and checking with a square and a level (rung 2); and safe cutting, driving and shaping with a handsaw, hammer, screwdriver, awl, utility knife and file (rung 3).

**Anchors.** Every rung was set against the live Carpentry ladder, read rung by rung from 0 to 35, and against the reviewed but unmerged Construction Management ladder on branch `parallel-09/construction-management`, rungs 0 to 15. Where a can-do covers the same ground it keeps the field's meaning, so a learner signed off on one is signed off on the other. Hand-tool practice was checked against the Canadian Centre for Occupational Health and Safety fact sheet on general hand tool operation (right tool for the job, inspecting handles and striking faces, eye protection, well-fitting rather than bulky gloves, edges kept sharp and covered, cutting away from the body, work in a clamp or vise, carrying points down and passing handle first, storage) and OSHA's Hand and Power Tools topic page. They are pointed to and described in our own words, never copied.

**Counts toward Carpentry 10 (the highest rung met whole with every rung below it).** The rule applied, from docs/reviews/lawn-care.md: the top rung counts toward a field rung only if every can-do of that rung and every rung below it is met by this ladder.
- Carpentry 0: head-1 tools named (1-head-1); head-2 tools not toys and glasses first (1-head-3); hands-1 hold a board, hand over the right tool, sweep up (1-hands-1); hands-2 tape to the whole inch or centimeter (1-hands-2); heart-1 wait for a go-ahead and stop (1-heart-1). Met.
- Carpentry 10: head-1 quarter inch or millimeter and a square line (2-hands-1); hands-1 handsaw on a clamped board (3-hands-1, same safety entry); hands-2 nails straight and screws into a pilot hole (3-hands-2); hands-3 simple box, birdhouse or shelf (4-hands-1); heart-1 keep at a crooked cut or bent nail (3-heart-1). Met.
- Carpentry 15: not met. It needs a drill/driver (15-hands-1), a sander (15-hands-2), a power-tool check (15-head-2), first aid for shop injuries (15-hands-3) and unplugging (15-heart-1). This ladder is hand tools only, so 15 and above are not claimed. The top rung's `next` is Carpentry 15.

**Construction Management (not listed; it is not merged yet).** Checked by the same rule against its rungs on branch `parallel-09/construction-management`:
- CM 0: head-1 the people who build and one thing each does (1-head-2); head-2 the site fence and signs (1-head-3, with the same safety entry); hands-1 a small structure that stands, and what holds it up (1-hands-2); hands-2 hand over tools, sweep, put tools away (1-hands-1); heart-1 wait and stop (1-heart-1). Met.
- CM 5: head-1 steps in order (2-head-2); head-2 glasses, gloves and closed shoes, what each protects and putting them on (1-head-3, 1-hands-1); hands-1 tape to the whole unit (1-hands-2); hands-2 gather and check parts and tools against a list (2-hands-3); heart-1 keep going and finish with help (4-heart-1). Met.
- CM 10: head-1 sizes from a drawing (2-head-1); head-2 scale such as one square for one foot (2-head-1); hands-1 quarter inch or millimeter and a square line (2-hands-1); hands-2 handsaw on a clamped board and a box or shelf from a drawing (3-hands-1, 4-hands-1); heart-1 check twice before a cut and speak up (2-heart-1). Met.
- CM 15: not met (drill/driver gate, first aid, hazard walk and one-page plan).
So, once Construction Management merges, `{ladder: construction-management, rung: 10}` can be added to `counts_toward` (follow-up).

**Safety.** No new Safety Gate. Rung 1 carries the Carpentry rung 0 entry word for word (an adult does all cutting) and Construction Management's rung 0 site-fence entry. Rung 3 carries the Carpentry rung 10 handsaw entry word for word, with a line saying a sign-off on either ladder counts; the hammer entry asks for glasses and starting small nails with pliers or card; the utility-knife and file entry follows the same pattern as the Carpentry 10 and 30 entries (adult within reach until a mentor has watched the learner several times; an adult changes and disposes of blades; files only with handles; work clamped, never in the palm). Rung 4 quotes the Carpentry rung 15 drill and sander entries and the Carpentry rung 35 blade power tool and jigsaw entries word for word as pointers (sander and jigsaw added by the Independent Review), in the way Construction Management rung 20 does: a power-tool step in a project belongs to an adult or a learner who holds that sign-off. Home fixes are reachable from the floor; an adult checks walls for wires and pipes; anything wired or plumbed stays with Electrical Trade (rung 45 gate) and Plumbing; ladders wait for the Carpentry rung 40 entry. Chisels, planes and sharpening are left to Carpentry 30.

**Youth-labor note.** The Carpentry rung 35 entry quoted on rung 4 carries the federal note without ages: most paid work with power-driven woodworking machines and saws is closed to minors, with narrow apprentice and student-learner exemptions, and the rules do not cover home or school projects. Hand tools themselves are not a federal hazardous occupation; no legal advice is given.

**Automation check.** No can-do here is done routinely by AI or robots in a home or small shop. Instructions now often come from videos and AI assistants, so 4-head-2 asks the learner to judge such steps before following them (unsafe, needs a power tool, wrong for the tools at hand).

**Icon.** Hand tools are the natural first step of Carpentry, the live parent this ladder counts toward, so it shares that icon: `icon: carpentry` (icons/carpentry.svg exists). No new icon drawn. Construction Management, also a parent, has its own icon; brand/ICON-MAP.csv needs a row `hand-tool-basics,carpentry` (follow-up).

**Credentials.** The 4-H Woodworking Measuring Up level (Colorado State University Extension example), which Carpentry places at rung 10, is listed on rung 4. The Home Repairs merit badge appears only in ways to learn; its requirements did not load when the page was opened, so no rung claims it.

**Neighbours.** Carpentry (counts toward 10; feeds), Construction Management (would count toward 10 once merged), Treehouse and Fort Building and Painting a Room (drafted later in this batch), Home Repair, Electrical Trade and Plumbing (anything wired or plumbed).

## Sources opened (WebFetch; 5 fetches)
- OSHA, Hand and Power Tools: https://www.osha.gov/hand-power-tools (overview only; points to eTools and standards)
- OSHA, Hand and Power Tools, Hazards and Solutions: https://www.osha.gov/hand-power-tools/hazards-solutions (a list of references; not cited in rungs)
- Scouting America, Home Repairs merit badge: https://www.scouting.org/merit-badges/home-repairs/ (page loads; requirements did not load, so nothing is paraphrased)
- CCOHS, Hand Tools fact sheet index: https://www.ccohs.ca/oshanswers/safety_haz/hand_tools/
- CCOHS, Hand Tools, General Hand Tool Operation: https://www.ccohs.ca/oshanswers/safety_haz/hand_tools/general.html
- Tried and failed: CCOHS knives fact sheet (https://www.ccohs.ca/oshanswers/safety_haz/hand_tools/knives.html, client error); not cited.
- First Rungs Carpentry rungs 0 to 40 and Construction Management rungs 0 to 30 (branch), in this repo.

## Not opened
Reused unchanged from the reviewed live Carpentry ladder and not reopened in this draft: Woodshop for Kids (Open Library), Kids Workshops (The Home Depot), This Old House (YouTube), 4-H Woodworking project (Colorado State University Extension), SketchUp Free, Essential Craftsman (YouTube). Mark them unverified for this draft until the link check runs.
