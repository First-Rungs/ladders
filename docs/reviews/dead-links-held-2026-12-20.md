# Independent review: the thirteen ladders held back from dead-link batches 6 and 7

Reviewed 20 Dec 2026 by a separate agent that did not draft the changes. Pull requests #995 (six ladders) and #996 (seven ladders). Earlier reviews: [dead-links-6-held.md](dead-links-6-held.md) and [dead-links-7.md](dead-links-7.md), "Could not confirm".

**Verdict: PASS WITH FIXES for twelve of the thirteen ladders. Ten are confirmed as drafted and two with small wording fixes. Electrical Trade is NOT CONFIRMED: its new page was not opened, so it keeps its old link.**

## Verdict per ladder

| Ladder | Pull request | Verdict |
|---|---|---|
| paper-crafts | #995 | CONFIRMED |
| whitewater | #995 | CONFIRMED |
| kayaking | #995 | CONFIRMED |
| literature | #995 | CONFIRMED |
| gaming-and-recreation-operations | #995 | CONFIRMED |
| modeling | #995 | CONFIRMED |
| hockey-goaltending | #996 | CONFIRMED |
| hockey-skills | #996 | CONFIRMED |
| ice-hockey | #996 | CONFIRMED WITH FIX |
| health-administration | #996 | CONFIRMED |
| letter-writing | #996 | CONFIRMED |
| video-editing | #996 | CONFIRMED WITH FIX |
| electrical-trade | #996 | NOT CONFIRMED |

## How each page was read

Each page was searched for first, then opened with the page-reading tool. That tool answers questions about a page's text; it does not hand over the whole page. "Stored copy" means the tool said its answer came from a stored copy, which supports what the page says but not that the address opens today. The other pages carried no such mark.

| Page | Read | What it shows |
|---|---|---|
| Iowa PBS, Paper Quilling | Opened | Crafts From the Past, season 1; a video and written steps; strips curled with the fingers or a slotted tool, adjusted by hand, glued on one edge; French and Italian nuns in the 15th century; a pastime in 18th-century England |
| American Whitewater, Safety Code (PDF) | Opened | Revised 2024; stop, help and all-clear signals; whitewater helmets, life jackets; three or more in a party; running alone strongly discouraged; wood and strainers, low-head dams, foot entrapment, not standing in fast water |
| American Canoe Association, course curriculum | Opened | Names Level 2: Essentials of Kayak Touring and links its current document, which was not opened |
| Stanford Bulletin, Comparative Literature PhD, learning outcomes | Opened, from the link on the program's page (that page was a stored copy) | Three outcomes, for the PhD: original contributions, teaching literary analysis, applying it across fields |
| Nemours KidsHealth, playground safety | Opened | Written for parents; rules to teach children, among them one child at a time on the slide platform, which fits the can-do at rung 0 |
| Nemours KidsHealth, nerves | Opened | Five ways, for teens, to handle nerves before a performance |
| USA Hockey, 2025-29 rules and casebook (PDF) | Opened in three parts: the start, Section Three, and Rules 507 to 640. The rest was not read | See "Hockey" |
| USA Hockey, rule book and resources | Stored copy, asked twice | Names the 2025-29 rulebook. The text given to the reviewer showed no list of changes and no link to the rulebook file |
| Scouting America, Health Care Professions | Stored copy, at the address with a closing slash | A career-focused badge on a wide range of health care roles; it replaced the Medicine badge |
| Student Television Network, convention contests | Opened | Crazy 8s, music video and movie trailer contests, each with a middle school version; no contest for editing alone; no contest labelled high school |
| Purdue Online Writing Lab, email etiquette | Stored copy, dated 20 Dec 2026 | Subject line, greeting, concise writing, signature, privacy, attachments |
| Electrical Construction Wiring, 2021 (Nebraska) | Not opened | See "Not confirmed" |

## Hockey

All of this was read in the 2025-29 file.

- Section Three is the equipment section. Rule 302: hockey skates only.
- Rules 303(b) and 304(c), (d) and (g): certified helmet, full facemask and neck laceration protector in every classification below Adults.
- Rule 304(f): a colored internal mouthpiece from 12 and under through Youth 18 and under, high school, and Girls' 19 and under.
- Rule 604: no body checking at 12 and under youth and below, or in girls' and women's play; a local body may bar it in any classification. Competitive contact is encouraged in all age classifications. The standard of play says the purpose of a body check is to gain possession of the puck.
- Rule 621 covers high sticks. Rules 610, 614, 618 and 625 cover the goalkeeper stopping or holding the puck, and the crease.

That the replaced link opened a 2013-17 rulebook rests on the earlier review; it was not opened again.

## Fixes made in review

- **ice-hockey, source line for the rules page.** It said the page shows where the rule changes are listed. It now reads: "the current edition of the rules, 2025-29; the rules can change with each edition, which is why rung pages name the rule rather than a classification".
- **ice-hockey, changelog.** "linked from USA Hockey's own rules page" is removed, for the same reason, and "that rules page" now reads "USA Hockey's rules page".
- **video-editing, source line, and the entry on the rung "cuts and pacing".** Both said the contests are for middle and high school, and the source line said the entries are edited. The page states neither. They now name the contests, "each with a middle school version".

## Not confirmed

**electrical-trade:** https://www.education.ne.gov/wp-content/uploads/2021/06/Electrical-Construction-Wiring-2021.pdf. The search returned the same file on the department's cdn address, which redirects to this one. Opening this one waited for a permission that was not given in time. It was not tried again or another way. The change stays on branch `ladder/dead-links-7-held`.

## Diff integrity

`main` had not changed any of the thirteen ladders since either branch left it. A script compared the twelve applied ladders with `origin/main`. On the 25 changed rungs only one way to learn differs each: the 127 can-dos with their mentor checks, the 29 safety entries, the credentials and the page text are identical. In the `ladder.yaml` files only version and sources differ; no level, placement or status moved, and all twelve stay draft. Each has one patch bump. Every changed rung keeps at least three kinds of ways to learn and no address twice. Of the replaced addresses searched for in `ladders/`, `articles/`, `site/` and `data/`, only Electrical Trade's is left.

`npm test`: 410 of 410 passed. `npm run check`: all checks passed, 668 ladders.

## Follow-ups

1. Open the Nebraska file, with someone present to allow it, and merge or fix Electrical Trade.
2. The notes in the sixth and seventh dossiers and reviews that say these ladders are waiting are now out of date for twelve of them.
3. Hockey Goaltending's gear lists still leave out the neck laceration protector and the mouthpiece. This reading of Rules 303 and 304 supports the point already raised with the owner.

Web use: 12 searches and 19 page requests, 31 in all, against a guide of about 30. One request was refused and one returned only a redirect.
