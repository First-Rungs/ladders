# Golf: source dossier (0.1.0)

Drafted 30 Dec 2026 by the Ladder Factory (drafted with AI; status draft until Independent Review and practitioners review it: ideally one PGA of America member professional, one college golf coach and one state golf association handicap chair). Queue item C63; coverage gap rank 11 in `catalog/coverage/GAPS.md` (1 ESCO title, golf instructor, and 1 apprenticeship title, Professional Golf & Operations Manager, with no live field ladder).

**Kind and size.** One reference field ladder (Athletics), id `golf` (existing catalog row, priority 3, kind `reference`, reference standard World Handicap System; plain id because no skill ladder holds the name). Rungs 0 to 100 every 10, eleven light rung pages in the form ruled on 6 Dec 2026 (option B) and used by Tennis: summary in First Rungs' own words, evidence, safety, credentials and three kinds of ways to learn; no can-dos, no "What it looks like" or "Not yet". `external_standard` is a list of five standards side by side. Version 0.1.0, draft. No finer rung was needed: every band of the Handicap Index fits one rung, and with no can-dos there is no Safety Gate step to split out.

## Scope decisions

- **What the field is.** Playing golf, stroke play and match play, measured as the World Handicap System (WHS) measures it. There is no O*NET occupation for golf itself and no CIP code for playing it (CIP 31.0302, Golf Course Operation and Grounds Management, stays with Landscaping in `cip-coverage.csv`).
- **Teaching golf** belongs to Coaching, as tennis coaching does; the ESCO "golf instructor" row now lists `golf;coaching` as a partial fit (playing standard here, teaching method there).
- **Rules officiating** belongs to Sports Officiating. The Rules of Golf appear here only as what a player knows and applies to their own ball.
- **Course and turf care** (the golf course superintendent's work) belongs to Landscaping, whose scope already covers lawns and turf and running a grounds program, so it needed no patch. Lawn Care is home lawn work and does not reach golf courses.
- **Running a club's golf operation and budgets** (the Professional Golf & Operations Manager apprenticeship) is shared with Management. The apprenticeship coverage row now lists `golf;management`.
- **Beyond 100** (a note in scope, not a rung): a Handicap Index well past plus 3, the top of the World Amateur Golf Ranking (major amateur titles, the McCormack Medal), and professional tour play.
- **Skill ladders.** None exists for golf (`ladders/` and `catalog/catalog.csv` checked); nothing counts toward this ladder yet. A short skill ladder on putting and the short game could be added later.
- **Every placement is First Rungs'**, said so in scope. The publishers' own pages give each level its meaning.

## How 100 was defined

- **Calibration rule.** 100 is a highly capable 24-year-old at master level. Tennis put 100 at NTRP 6.0 (intensive training, top collegiate or international play, a national ranking) with world-class and tour play beyond. Gymnastics puts 100 at senior elite and Figure Skating at the Gold (senior) test; both are national-team standards in sports where careers peak early. Golf peaks later, and a strong 24-year-old amateur is a top college player or a recent graduate playing national amateur events.
- **The marker.** A plus Handicap Index of about 3.0 or better, qualifying for and playing in a national amateur championship (the U.S. Amateur took 312 players and the U.S. Women's Amateur 156 in 2026, each through 18-hole qualifying), a World Amateur Golf Ranking position from counting events, and play at the top of NCAA Division I golf. This is the golf counterpart of NTRP 6.0: intensive training, top collegiate play and a national standing, short of professional tour play.
- **Why not higher.** Tour players and the top of WAGR are the "world-class" end that Tennis also places beyond 100.

## How the scale was anchored

**0, 50, 100 first.** 0 is before a first hole (a first lesson or youth session booked). 50 is the R&A's and USGA's bogey player (Handicap Index about 20.0 for men, about 24.0 for women; R&A Rules of Handicapping, Definitions, read 30 Dec 2026), the average club golfer and the midpoint of a serious amateur's climb, like NTRP 3.5 on Tennis. 100 as above.

**Then 20 and 80.** 20 is a first Handicap Index: the WHS allocates no index above 54.0 (R&A Rule 5, read; USGA FAQ, read), and a first index needs acceptable scores from up to 54 holes as each national association sets (R&A Rule 4, read; the USGA FAQ says 54 holes in the United States). 80 is passing the PGA of America's 36-hole Playing Ability Test (PAT). The PAT target is twice the course rating plus 15 strokes over 36 holes in one day (PGA, "PAT Test Information", 26 Oct 2022, read), about seven or eight strokes over the course rating a round; First Rungs places it with a Handicap Index of about 4.0, the level at which a player can expect to meet that target on a test day.

**Then the rest.** The index bands in between are First Rungs' even placement by strokes, narrowing toward the top where each stroke is harder to gain: 30 about 36.0, 40 about 28.0, 60 about 13.0, 70 about 8.0, 90 at 0.0 (the scratch player; R&A Definitions). Rung 10 is before any index: play on short courses and forward tees.

## Every standard considered and how it maps

| Standard | Publisher | How it maps |
|---|---|---|
| WHS Handicap Index | The R&A and the USGA | Primary. 54.0 at 20; 36.0 at 30; 28.0 at 40; 20.0 at 50 (bogey player, men; 24.0 women); 13.0 at 60; 8.0 at 70; 4.0 at 80; 0.0 at 90 (scratch); plus 3.0 or better at 100. |
| Playing Ability Test | PGA of America | Entry score for the PGA Professional Golf Management program (one 18-hole PAT round at or under the 18-hole target plus 5) at 60; the 36-hole PAT, required before Level 3, at 80. |
| National amateur championship entry limits | USGA | Entry to the U.S. Amateur (Handicap Index 0.4 or lower in 2026) and the U.S. Women's Amateur (2.4 or lower) at 90; qualifying for and playing in the championship at 100. The women's limit falls between 80 and 90 on the index; both are placed at 90 because each marks eligibility for the national championship. |
| World Amateur Golf Ranking | The R&A, with the USGA | A ranking position from counting events at 100; the top of the ranking beyond 100. |
| US Kids Golf Player Pathway | US Kids Golf | Level 1 at 10, Level 5 (Gold Star) at 20, Level 10 (Platinum Player) at 30. Approximate: the pathway is played on short courses and forward tees (a Level 5 scoring check asks for a nine-hole score on a course of about 1,350 yards, per a city program's assessment page read 30 Dec 2026), and the public parent page does not give every level's checkpoint. |
| Golf merit badge | Scouting America | Credential crosswalk at 20 (rules, etiquette, safety and first play). Linked, never copied. scouting.org refuses scripts (403); the link follows the pattern used across the repo. |
| First Tee | First Tee | Not mapped: its programs advance by age group (7 to 9, 10 to 11, 12 to 13, 14 and over) with life-skill commitments, not by playing level. Listed as a way to learn at 0 and 20. |
| PGA Jr. League, Drive, Chip and Putt, AJGA | PGA of America; Drive, Chip and Putt; AJGA | Not mapped (team leagues and competitions without a level scale). Ways to learn at 10, 30, 40 and 70. |
| NCAA college golf | NCAA | Named in the 80 to 100 summaries as a setting (college play), not mapped: no level scale. Linked as a way to learn. |

## First job

**Decision: `workforce_entry` at 60, role "assistant golf professional", method `credential`.**

Tennis left `workforce_entry` unset because a tennis player's paid work is coaching, which belongs to Coaching, and docs/FIRST-JOB.md (Jordan, 6 Dec 2026) forbids borrowing a coaching or teaching role. Golf differs on the evidence:

- **Golf has its own profession with its own playing standard.** The PGA of America's path to becoming a PGA professional is open only to those who meet a playing standard measured in golf itself: one PAT round within the entry score to enter the PGA Professional Golf Management program, and the full 36-hole PAT before Level 3 (PGA, "PAT Test Information", read). No coaching credential plays that role in tennis.
- **The entry job is golf operations, not only teaching.** The U.S. Department of Labor recognized Professional Golf & Operations Manager (RAPIDS 3025HY, O*NET 11-1021.00, hybrid, about 8,000 hours) as an apprenticeable occupation on the PGA's application (Bulletin 2022-19, read 30 Dec 2026); its listed duties include organizing the club's golf operation, golf budgets and supervising assistant golf professionals. The assistant golf professional is the entry job beneath it: golf shop, events and rules for players under the head professional, with teaching one part of the work. That makes it golf's own paid entry role in the sense of docs/FIRST-JOB.md, not a borrowed coaching role; the teaching skills themselves stay on Coaching.
- **Why 60.** The rung where the learner is first ready to be hired into that work is where the PGA's entry score can be met: a Handicap Index of about 13.0 (one round within about the course rating plus 12 or 13 strokes, the 18-hole target plus 5). The full PAT, at 80, is needed later in the program, not to be hired.
- **Limits.** The PGA Associate Program's own eligibility page (pga.org, associate program overview) renders only by script and the fetch was refused, so employment rules for associates are not cited; the note says only what the PAT document and the DOL bulletin show. A reviewer who prefers Tennis' line can remove the block; nothing else on the ladder depends on it.

## Who masters this field

`catalog/field-traits.csv` held a placeholder for golf. This draft lists six careers in `catalog/field-interests.csv` (27-2021.00 Athletes and Sports Competitors, 27-2022.00 Coaches and Scouts, 27-2023.00 Umpires, Referees and Other Sports Officials, 11-9072.00 Entertainment and Recreation Managers, 11-1021.00 General and Operations Managers (the RAPIDS code for the PGA apprenticeship), 39-9032.00 Recreation Workers) and fills the `golf` rows of `field-traits.csv` and `field-riasec.csv` with the output of `tools/who-masters.mjs` and `tools/field-riasec.mjs` for those careers (other rows the tools would have rewritten were left untouched). Holland code ESC from the computed scores (E 5.54, S 4.21, C 4.14, R 3.84); the management careers pull golf toward Enterprising, unlike Tennis (RSE).

Habits, strongest first: Keeping composure (Self-Control, distinctive +0.73), Trusting practised skill (Self-Confidence, +0.84), Following through (Dependability, the top style), Steady under pressure (Stress Tolerance) and Taking the lead (Leadership Orientation, the top distinctive style at +1.51, which comes from the operations careers and is tied to rungs 60 and 70). Each `how_it_grows` line names rungs whose summaries say the same thing. No fixed-gift words.

## Calibration against neighbouring ladders

- **Tennis** (reference, Athletics): NTRP 3.5 at 50 and 6.0 at 100, beyond 100 world-class and tour play. Golf's bogey player at 50 and plus-handicap national amateur at 100 match in kind. Tennis has no first job; golf's is explained above.
- **Gymnastics and Figure Skating** (reference, Athletics): 100 at senior elite and the senior Gold test. Golf's 100 is a national amateur rather than a national-team standard because golf careers peak later; professional golf sits beyond 100 as tour tennis does.
- **Skiing (field), Snowboarding (field), Climbing, Cycling** (authored, Athletics): first job at 50 to 60 as instructors on their own credentials. Golf's first job at 60 sits in the same band.
- **Coaching**: first job at 50 (paid youth coach). A golf professional's teaching certification belongs there.

## Safety

No can-dos, so no Safety Gates and `safety` is omitted, as on Tennis. Every rung page carries one plain safety paragraph: warm-up, water, sun and heat; lightning (leave the course at the first thunder or siren for a building or hard-topped vehicle; open ground, lone trees and small open shelters are not safe, consistent with the National Weather Service's lightning safety guidance); checking that no one is near the club or in the line of the shot, and calling "Fore"; golf cars as vehicles, driven only with a parent's permission and where the course allows; and a coach building swing and practice volume to protect back, wrists and elbows. Rungs 0 to 20 add that an adult watches swing practice and keeps others back.

## Automation check

Launch monitors, swing-analysis apps and handicap software now measure and compute much of what a coach once judged by eye, and a Handicap Index is computed automatically. Playing the shot is not automated, and the ladder measures play itself. The assistant golf professional's work that software does (tee-sheet booking, handicap records) is not what places the first job; the playing standard and running events for players are.

## Sources (opened 30 Dec 2026 unless noted)

| Source | Publisher | Used for |
|---|---|---|
| The Rules of Handicapping, Rule 5 and Rule 4 (randa.org/roh) | The R&A | 54.0 maximum; a negative index is a plus handicap; first index from up to 54 holes |
| The Rules of Handicapping, Definitions | The R&A | Scratch player (0.0) at 90; bogey player (about 20.0 men, 24.0 women) at 50 |
| WHS FAQs: maximum Handicap Index; scores needed | USGA | 54.0 for every player; 54 holes for a first index in the United States |
| PAT Test Information (26 Oct 2022) | PGA of America | PAT target, entry score, PAT before Level 3; placements at 60 and 80; first job |
| Playing Ability Test page (pga.org) | PGA of America | Link target; the page renders by script, so its content was read from the PDF above |
| Bulletin 2022-19, Professional Golf & Operations Manager | U.S. Department of Labor | RAPIDS 3025HY, O*NET 11-1021.00, duties incl. supervising assistant golf professionals; first job and Management scope line |
| Fast Facts for 2026 U.S. Amateur | USGA | Entry limit 0.4, 312 players, 18-hole qualifying |
| Fast Facts for 2026 U.S. Women's Amateur | USGA | Entry limit 2.4, 156 players |
| What is WAGR? (2026) | USGA | WAGR run by The R&A with the USGA, counting events, uses |
| The Player Pathway (for parents) | US Kids Golf | Ten levels, Level 5 and Level 10 milestones |
| Level Five Assessments (charleston-sc.gov) | City of Charleston recreation | Checked only: the Level 5 scoring check is a nine-hole score on a short course; not linked from the ladder |
| Advancing through First Tee programs | First Tee | Age-group stages; not mapped |
| Lightning safety | National Weather Service | Checked for the safety paragraph's lightning guidance (link check only; linked nowhere on the rung pages) |

**Link check (curl with a browser user agent, 30 Dec 2026).** All randa.org, pga.org, apprenticeship.gov, wagr.com, firsttee.org, uskidsgolf.com, pgajrleague.com, drivechipandputt.com, ajga.org, ghin.com, ncaa.com and YouTube links return 200. usga.org and championships.usga.org pages answer 403 to scripts (the site refuses robots); each was opened through a fetch tool and read. scouting.org answers 403 to scripts as elsewhere in the repo. The pga.org associate program overview could not be read (script-rendered; fetch refused) and is not linked.

**Web use.** 7 searches and 20 fetches (27 in all; two fetches, the pga.org associate program overview and the scouting.org Golf merit badge page, were refused), plus curl link checks.
