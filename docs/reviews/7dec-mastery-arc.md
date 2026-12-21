# Independent review: mastery arc, experiences catalog, Field of the week pause, legal-home plan (7 Dec 2026)

Branch `coordinator/7dec-mastery-arc`, commit d730f38. Reviewer did not draft this work.

**Verdict: PASS WITH FIXES**

## What was checked

- Jordan's 7 Dec rulings 1 to 5 against docs/MASTERY-ARC.md, the /mastery-arc/ page (site/build.mjs), docs/VIDEOS.md, docs/EXPERIENCES.md, ops/PACKET.md, ops/QUEUE.md, docs/GROWTH.md and GOVERNANCE.md.
- Voice against brand/VOICE.md: no "kid(s)", no borrowed idiom (mission, patrol, troop, expedition, adventure, quest, bold agency), no hype words. "Experiences" is used throughout the new copy; "mission" appears only in internal notes (ops/PACKET.md, ops/LOG.md) that state the rule or the ruling.
- The founding supporter is not named in GOVERNANCE.md, EXPERIENCES.md, MASTERY-ARC.md, VIDEOS.md or QUEUE.md.
- The arc never makes sampling the goal: the lede, the Explore row ("to find the ones worth narrowing to") and the zone table all point at mastery of one chosen field.
- Rulings carried correctly: phase per field (not per child or skill ladder); ages typical, not gates; early commitment after real exploration, never ending exploration elsewhere before about 16; Explore scored on enjoyment and repeat exposure with no check-offs shown to the child; young people earn mentors' investment in Narrow; Commit re-openable, not a vow, first step lining up expert mentors; early-start fields flagged (E4).
- The arc's ages line up with Côté's sampling (about 6 to 12), specializing (13 to 15) and investment (16 and over) years. Montessori's absorbent mind spans 0 to 6; the arc's 0 to 3 matches its unconscious first half, and "in the first years of life" is accurate.
- `npm run -s check`: all checks passed. `node --test tests/field-of-week.test.mjs`: 15/0. `node --test tests/check.test.mjs`: 37/0. The built site has no Field of the week bar, home section or page; /mastery-arc/ is built, in the sitemap and linked twice from /how-it-works/. `catalog/field-of-week.csv` is untouched.

## Citations

- Côté (1999), *The Sport Psychologist* 13(4), 395–417: correct.
- Côté, Baker and Abernethy (2007), in Tenenbaum and Eklund (Eds.), *Handbook of Sport Psychology* (3rd ed., pp. 184–202), Wiley: correct. The page had dropped the editors; restored.
- Bloom (Ed.) (1985), *Developing Talent in Young People*, Ballantine Books; 120 people in six fields (concert pianists, sculptors, research mathematicians, research neurologists, Olympic swimmers, tennis players); early, middle and later years: correct.
- Montessori (1949), *The Absorbent Mind*: correct (first published in English in 1949, Adyar, Theosophical Publishing House); publisher added.

## Fixes made (working tree, not committed)

1. site/build.mjs, /mastery-arc/: Côté 2007 citation now names the editors and uses "pp.", matching the doc; Bloom line adds "and its early, middle and later years", matching the doc; Montessori adds the publisher; rule 1 adds "they do not have phases of their own" (the ruling covers skill ladders); Explore rule now says "out of your child's sight" (was "out of sight", which could read as hiding check-offs from the parent too).
2. docs/MASTERY-ARC.md: Montessori publisher added.
3. site/field-of-week.mjs `fowPaused`: a present but unreadable or malformed site/field-of-week.json now fails closed (stays paused), and only an explicit `"paused": false` lifts it while the file exists. Before, a bad edit to the file would silently bring the public call back, against the ruling. No file still means not paused; FR_FOW_PREVIEW=1 still shows it. tests/field-of-week.test.mjs updated to match (broken file and `{}` both pause).
4. ops/QUEUE.md E2: "Held until Jordan's written contribution" changed to "Held until the catalog owner's written grant", matching docs/EXPERIENCES.md (who owns the catalog is not settled; see below).

## Findings left for Jordan or the Coordinator

1. **Who signs the catalog grant (Jordan).** The catalog was built for the founding supporter's app. If that company, not Jordan personally, owns it, the CC BY 4.0 grant has to come from the company. Docs now say "the catalog's owner" without deciding.
2. **"President" under a foundation (Jordan).** GOVERNANCE.md and docs/MAINTAINERS.md still say the Lead Maintainer becomes President "when First Rungs has its own legal home". As a program of the 21st Century Parenting Foundation, First Rungs would have a program lead, and the foundation its own officers. Pick the future title (for example "Program Director") or keep President.
3. **GOVERNANCE "Until it is formed" (minor).** States the domain, GitHub organization, hosting and any trademark are held by Jordan personally. Consistent with known facts (personal Vercel team, Namecheap) and says nothing has been filed, so it does not overstate; it is a new written commitment, so worth Jordan's glance.
4. **Sunday run while paused (Coordinator).** tools/field-of-week.mjs keeps adding weekly rows, and the 8-week skip treats hidden weeks as featured. When the pause lifts, the field shown is whatever row is current, not necessarily Public Speaking, and recently hidden fields are skipped. Consider pausing the Sunday run too, or re-picking when lifting.
5. **Minor.** docs/EXPERIENCES.md mentions "merit badge pamphlets" and a "merit badge change check". Acceptable as a copyright guardrail and an internal job name (ops/PACKET.md does the same), but it is the only Scouting reference outside the uses VOICE.md allows; reword if the doc is ever surfaced on the site.


## Note, 21 Dec 2026 (Coordinator)

docs/EXPERIENCES.md and queue items E1 to E3 were removed before landing: the 21 Dec ruling put activities for every rung in First-Rungs/intake (stable `fr-` ids), which replaces that plan. E4 and E5 are now M1 and M2. Nothing else in this review changed.
