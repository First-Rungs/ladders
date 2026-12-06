# Review: Arts and Entertainment Management 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #522, branch `parallel-10/arts-and-entertainment-management`. Business & money. Rungs 0 to 100 by tens, 42 can-dos. Wave three, batch 10 (row 20 of `catalog/coverage/new-ladders.csv`).

**Verdict: PASS WITH FIXES** (as a Draft). Rung 100 was set one step too high and the Certified Venue Professional sat at 100 although it asks for three years of mid-level to senior venue management; both are recalibrated to match the Tourism, Recreation and Sport Management review. One automation reframe, one added safety note, one link replaced. No new Safety Gate.

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (all checks passed) and `node site/build.mjs` (405 ladders, 3045 rung pages) pass before and after fixes. `api/_ladders.js` changes only by the one line `tools/ladder-ids.mjs` adds for this id. The check reports no row in `catalog/field-interests.csv` or `catalog/breadth.csv` for this field (see Follow-ups).
2. **Format.** Rungs 0 to 100 by tens, each with its own file; 3 or 4 can-dos per rung with head, hands and heart on every rung; IDs `arts-and-entertainment-management-<NN>-<facet>-<n>` (plain id; no skill ladder holds the name); every can-do starts with "Can", is yes/no observable and has a mentor check; required headings present; three or more kinds of ways to learn on every rung. No ages, percentages, points, "kid"/"kids", Patrol Family words, hype or dates in ladder text. Version 1.0.0 and credit "First Rungs" are right.
3. **Catalog row.** O*NET-SOC 11-9199.00 (Managers, All Other), 13-1011.00 (Agents and Business Managers of Artists, Performers, and Athletes), 27-2012.00 (Producers and Directors) and 27-2041.00 (Music Directors and Composers) are real codes and appear (as SOC) in the new-ladders.csv row. The row's 25-1121 (postsecondary art, drama and music teachers) is left out, which is reasonable for a management ladder. CIP 50.1001 to 50.1004 and 50.1099 (the Arts, Entertainment and Media Management series) are real CIP 2020 codes and match the row. Family Business & money matches. The four related programs (Theater and Music merit badges, DECA Sports and Entertainment Marketing, International Thespian Society) are named under their owners as outside programs.
4. **who_masters.** Four habits (working well with others, attention to detail, noticing what others need, sticking with hard problems), each with its plain name and code from `catalog/work-styles.csv`, each a tendency grown on named rungs; every rung named holds the can-do described. No fixed-gift words. `basis: authored` is explained in the dossier, CHANGELOG and `ops/parallel-200/wave3-batch-10.md` (field-traits.csv not built yet). The summary's last clause pointed at "leading a department", which is now past 100; reworded.
5. **Links.** Opened this review: IAVM Certified Venue Professional, AAAE graduate standards, NEA Grants, Americans for the Arts home page, BLS Producers and Directors (all resolve and support their use), and the Kennedy Center parents' guide to the symphony (failed to load; replaced). Not opened (unverified): Grants.gov search, the Open Library search for *Fundamentals of Arts Management*, the IAVM Certified Venue Executive page (in sources only). Already live in other ladders: the Theater and Music merit badges, International Thespian Society, DECA compete and collegecompete, Copyright Office pages, Khan Academy, National Theatre videos. Six pages opened, no searches.

## Sources verified
- **IAVM CVP:** three years in mid-level to senior management at a public assembly venue or industry supplier, 100 points from professional development, service and experience, a 150-question multiple-choice exam, and an executive's letter. The dossier's summary is correct; it drives the calibration fix below.
- **AAAE Graduate Standards:** standards for postgraduate arts administration education, covering 17 subject areas, among them financial management, fundraising, marketing and audience development, legal and ethical environment, cultural policy, community engagement, creative placemaking, production and distribution, research methods and strategy. These match the subjects of rungs 60 to 100 closely and fairly. They are a curriculum framework, not a credential, as the dossier says.
- **Americans for the Arts:** a national arts advocacy organisation that also publishes research; the draft's link title "research and tools for arts organisations" overstated what the home page shows, so it now reads "national arts advocacy and research organisation".
- **NEA Grants** and **BLS Producers and Directors:** correct titles and use.

## Calibration
- **Rung 100 was one step too high (fixed).** "Leads a department of an arts or entertainment organisation with its staff and budget" is a department head's job, which the sibling Tourism, Recreation and Sport Management review placed past 100. The hands can-do (same ID) now asks the learner to design a new program, series or audience initiative from evidence and lead it through its first full season with an honest evaluation; title, summary, example and evidence follow. Research presented, work held to a published standard and mentoring stay. Leading a department moves to the Beyond 100 note.
- **Certified Venue Professional moved from 100 to beyond 100 (fixed).** Three years in mid-level to senior venue management cannot sit inside the reach of a 24-year-old master's graduate; the TRSM review moved the CPRE for the same reason. The crosswalk is now empty; the CVP stays in rung 100's ways to learn as the credential a manager works toward next.
- **Rungs 70 to 90** (degree graduate with internships managing productions and venue days; programming a small venue's season or managing an emerging artist for a year; assistant or deputy director writing strategy with a board and leading a major campaign) fit the degree band and now step evenly into the recalibrated 100. No credential exists for this band that a reviewer could confirm; none is invented.
- **Bottom (0 to 50).** Real steps a young learner can take: audience behaviour (0), a home show (10), running order, correct program and ushering (20), box office and promotion with an adult (30), student house or business manager with an usher briefing and access changes (40), a small concert series or art show and a grant draft (50). Rung 40's student house manager is a common high-school theatre role.
- **Neighbours.** Technical Theater and Theater and Acting cover making and staging shows; this ladder stays on audiences, money, rights, venues and artists and does not repeat their can-dos. TRSM's recalibrated 90 and 100 now sit level with this ladder's.

## Can-do quality and automation
- Every can-do is observable with a matching mentor check. Heart lines (crediting every helper, upset audience members, access, fair treatment of artists, community voice, artists' long-term interests, open disagreement, widening who enters the field) are genuine.
- **Automation (fixed).** `-70-hands-2` asked the learner to run box office data in a ticketing system and report sales, attendance and audience mix, which ticketing software now produces on its own. It now asks the learner to check those reports against the box office count and decide what they mean for pricing and promotion, with a new mentor check. Rung 50 head-1 and rung 80 already ask for judgement.
- Rung 50's example said a lunchtime series showed "early afternoon shows drew more people", which a lunchtime-only series cannot show; now about how far ahead concerts were announced.

## Safety
Notes, not a new Safety Gate: money, takings and contracts with an adult while a minor (30, 50); front of house under the adult house manager with exits and evacuation known (40); crowd safety under the venue's plans and training (70). **Added:** rung 50 hands-1 (running a public arts event) had no note; it now says the event is held in a school or approved venue with a responsible adult in charge of the venue, its emergency plan and any electrical or stage equipment, and that the adult signs any booking or artist agreement. These follow the existing youth-helper and money-with-an-adult notes and need nothing from Jordan.

## Originality
Can-dos, summaries and examples are First Rungs' own words. IAVM and AAAE pages are summarised in the dossier, not copied. Merit badges, DECA and the International Thespian Society appear only as outside programs under their owners' names; no merit badge title is used as First Rungs' own.

## Findings, ranked
1. **Rung 100 set at department-head level (fixed).** Recalibrated to leading a new program through its first season; department leadership moved past 100.
2. **Certified Venue Professional at rung 100 (fixed).** Moved to the Beyond 100 note; crosswalk and rung 100 credentials emptied.
3. **Ticketing report can-do at 70 is routine software work (fixed).** Reframed toward checking and judging the reports.
4. **No safety note on running a public event at 50 (fixed).**
5. **Kennedy Center link failed to load (fixed).** Replaced at rungs 0 and 20 by the National Theatre's backstage videos, already live in other ladders.
6. **Americans for the Arts link title overstated (fixed).**
7. **Rung 50 example inconsistent (fixed).**
8. **Spelling (minor, not changed).** British forms ("organisation", "torch", "programme" as a verb at rung 60) as in the sibling TRSM ladder; no house rule yet; leave for Brand.

## Fixes made
- `ladders/arts-and-entertainment-management/ladder.yaml`: summary and who_masters summary follow the new rung 100; Beyond 100 note names department leadership and the CVP; crosswalk emptied; IAVM CVP source note.
- `rungs/000.md`, `rungs/020.md`: Kennedy Center link replaced; Americans for the Arts title corrected on every rung that cites it.
- `rungs/050.md`: public-event safety note added; example corrected.
- `rungs/070.md`: hands-2 reframed with a new mentor check; summary follows.
- `rungs/100.md`: title, hands-1, summary, example and evidence recalibrated (IDs unchanged); credentials emptied; CVP kept as a way to learn with its place explained.
- `CHANGELOG.md` and `docs/dossiers/arts-and-entertainment-management.md`: calibration, credential placement and safety notes updated; dossier points to this review.

## Follow-ups
- `catalog/breadth.csv` and `catalog/field-interests.csv` need rows for this field (shared files, for the consolidation pass).
- `brand/ICON-MAP.csv` row for `icons/arts-and-entertainment-management.svg` (consolidation pass).
- Rebuild `who_masters` with `basis: onet-careers` once `catalog/field-traits.csv` exists.
- `feeds` names Event Planning and Nonprofit and Community Service, which are catalogued but not live; when each is drafted, check its rungs against this ladder's and add the back-link there. Theater and Acting, Technical Theater and Marketing may add this ladder to their related ladders in a later minor version.
- `catalog/institutions.csv` rows for IAVM and AAAE if not present.

## Ready to merge
Yes, as a Draft, after the checks pass on this commit. No Safety Gate or ruling is held for Jordan.
