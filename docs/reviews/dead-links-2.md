# Independent review: dead links, second batch (queue item 71)

Reviewed 18 Dec 2026 by a separate agent that did not draft the change. Branch `ladder/dead-links-2`: 25 dead links replaced across 29 ladders and 3 articles. Dossier: [dead-links-2-2026-12-18.md](../dossiers/dead-links-2-2026-12-18.md).

**Verdict: PASS WITH FIXES**

## How it was checked

Every new address was opened by the reviewer: most by a plain request; Paddle UK's three pages and the ABO-NCLE pages in a browser. PDFs were turned into text and searched for the lines each note, title and source rests on; none was read cover to cover.

| New page | What the reviewer saw | Supports its uses |
|---|---|---|
| American Alliance of Museums, Code of Ethics | The code itself, adopted 1993, amended 2000 | Yes |
| Hackett, Familia Romana | Hans Ørberg's book, second edition in full color | Yes |
| NOAA, SciJinks | Says SciJinks.gov is retired and leads to its articles, videos and games. Written for middle and high school ages; the title does not say so | Yes |
| World Athletics, coaches | CECS Levels I (teens), II (under-20) and III (emerging senior athletes, international). All three notes match | Yes |
| ABO-NCLE handbook (Google Drive) | The 2025 edition. The issuer has since put out a 2026 edition at another Drive address | Replaced, see Fixes |
| IIBA: ECBA, CCBA, CBAP and handbook list | ECBA: no prerequisites and no training hours. CCBA: 3,750 hours, about 2 to 3 years. CBAP: 7,500 hours. The list page offers the ECBA as an online roadmap and the other two as handbooks | Yes |
| LTI Korea | The institute's English home page, with grants, translator training and library | Yes |
| National Latin Exam | Eight levels by name, and both sponsors | Yes |
| Maryland State Arts Council | Mentor artist and apprentice work together for one year. The FY 2027 guidelines define traditional arts as community-based. Pennsylvania's own page confirms that its program's funding is discontinued from 1 July 2026 | Yes |
| Wisconsin 4-H, Ropecraft | Knots, hitches, bends, natural and synthetic cordage, stopping fraying; "adapted with permission" from Wyoming. Nothing on lashings, and no title claims it | Yes |
| American Association of Woodturners, chapters | A chapter directory; nothing on mentors or demonstrations | Yes |
| New Mexico 4-H catalog | The macramé entry: three levels, and a guide with steps, exhibit items, leadership and citizenship | Yes |
| USDA Agricultural Research Service, pollinators | Lists its bee research laboratories | Yes |
| British Horse Society | Stage 1 as the basic care and riding level, Stage 2 and up | Yes |
| California State Fire Marshal, Filming in California | Only First and Second Class licensees may apply for an effects permit; Third Class is a trainee license under their direct supervision. Both crosswalk notes match | Yes |
| AICPA & CIMA, CPA Exam | Three core sections and one discipline section; education and experience too; jurisdictions differ | Yes |
| California, heat and frost insulators | Four years, 6,000 hours on the job, 576 of instruction; asbestos, lead and OSHA training; October 2010. First aid is not mentioned, so dropping it is right | Yes |
| Embry-Riddle, Uncrewed Systems | Regulation, platform and payload trade-offs, operational data, mission viability | Yes |
| Learn to Skate USA, Free Skate | Seven levels, then an Aspire program or a club | Yes |
| Boise's copy of the Free Skate curriculum | Pre-Free Skate and Free Skate 1 to 6 by name; the file dates from 2020 | Yes |
| Mineralogical Society, Mineral ID Key | The same kit. It includes dilute acid, which the ladder's source line already says is left out | Yes |
| NCECA, about and exhibitions | Conference, student exhibition, fellowships; undergraduate, post-baccalaureate and graduate entrants | Yes |
| New York Comic Con, cosplay rules | Dated 9 July 2025. Each point in the source line is there, including the banned items, tip color, daily check, size limits, makeup and respect for other cosplayers | Yes |
| The Magic Circle and the Young Magicians Club | A youth club for ages 10 to 18; magazine; monthly workshops | Yes |
| Paddle UK (three pages) and Paddle Scotland | Rebrand to Paddle UK Awarding Body in November 2026; instructors in very sheltered water; every leader award on the ladder by name; coach courses by sheltered, moderate and advanced water; the touring leader's water, grade 1 | Yes |
| SUNY ESF, Paper Engineering | Chemical-engineering-based, ABET-accredited, with an internship | Yes |

A script compared all 29 ladders with `origin/main`. The fields that differ are only version, credential crosswalk, sources, external standard, rung credentials and ways to learn. So 357 can-dos on the changed rungs (ID, text, mentor check), their 67 safety entries and every tier are identical, and no crosswalk placement moved. Each ladder has one patch bump and one changelog entry. Every changed rung has at least three kinds of ways to learn, and none lists an address twice. The old addresses were asked again: 20 of the pages in the batch, and the 2019 Free Skate file, answer 404, four hosts do not answer, and Wisconsin's refuses (403; the dossier saw 404 in a browser). No old address from this batch is left outside changelogs, dossiers, reviews and `ops/`. Text was checked for "kids", copied wording and any sponsor name: none.

## Fixes made in review

- **ABO-NCLE Basic, dental-and-optical-technology and optometry-and-vision-care.** The Google Drive file is the 2025 handbook, already replaced by a 2026 edition at a different address. Every use now points to the issuer's own [Basic Exams page](https://www.abo-ncle.org/ABONCLE/ABONCLE/ABO_NCLE/Basic-Exams.aspx), which states eligibility and links whichever handbook is current. Source and way-to-learn titles, both changelog entries and the dossier row follow.
- The dental note now says "no required experience", because that page says so outright. Leaving out the minimum age is right: neither the page nor the 2026 handbook gives one.

## Addresses kept, with a caution

- **State Fire Marshal guide**: the host name is a bare file server, but it is the address the Fire Marshal's own program page links to (seen through a web fetch tool, which can read that page). The program page itself says nothing about license classes and refuses requests from here, so the file is the better link. The guide is from 2012.
- **Free Skate curriculum**: a third-party copy, labeled as one. No copy was found on Learn to Skate USA's own site.
- **New Mexico 4-H catalog**: a county office's copy of the 2022-2023 edition.

## Could not confirm

- Which water the Paddlesport Leader award covers. The note no longer says. The course guides behind Paddle UK's pages were not opened.
- The Fire Marshal's program page was not opened directly.

## Follow-ups

1. dental-and-optical-technology still has dead ABO-NCLE Advanced and "Why Be Certified" links. The issuer's new Advanced Exams page sits beside the Basic one: `https://www.abo-ncle.org/ABONCLE/ABONCLE/ABO_NCLE/Advanced-Exams.aspx`. Opened here in a browser: an active Basic certification and one full renewal period (three years) first.
2. woodturning: the old safety pages first, as the dossier says.
3. ABO-NCLE pages answer a plain request with no visible text, so the link check can see that the page exists but not that its content has changed.
4. paddlesports, rung 70 and 80 credentials join a leader award and a coach award under one link, the leader page. Splitting them would let each link to its own page.
