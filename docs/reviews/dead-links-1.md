# Review: Dead links, first batch

Reviewed 18 Dec 2026 by the Independent Review thread (did not write the change). Queue item 71, branch `ladder/dead-links-1`. Dossier: `docs/dossiers/dead-links-2026-12-18.md`.

**Verdict: PASS WITH FIXES**

66 ladders and one article. Every new page was opened and carries the use it is put to, apart from the points fixed below.

## Checks
1. **New pages.** All 18 were opened: 13 web pages and 3 PDFs with a browser user agent, and the SPJ and American Canoe Association Level 1 pages in Chromium (SPJ answered 520 to a plain request). Titles and publishers were compared with ours. See the table.
2. **Every use in context.** A script listed each source, crosswalk row, credential, external standard level and way to learn that uses a new link, grouped by its wording. All were read against the page.
3. **Safety.** All six changed safety entries were read (five on Home Recording, one on Video Editing). No gate, tier or rule changed.
4. **Can-dos.** Parsed and compared with origin/main in all 161 changed rung files: every can-do object, ID, text and mentor check is identical.
5. **Versions and changelogs.** Every ladder has one patch bump and one changelog entry with one line.
6. **Ways to learn.** Every changed rung keeps three or more kinds, with no link listed twice. No ladder lists a source link twice.
7. **Old addresses.** Outside changelogs, reviews, dossiers and `ops/`, they remain only where the dossier says they were left: skateboarding rungs 0 to 20, the Junior Master Gardener credentials and sources, and the figure-skating and ice-skating sources.
8. **Dead claims.** The Noisy Planet host does not resolve here, with or without www. The ACMI, USA Skateboarding, Learn to Skate USA and USA Judo addresses answer 404. USIP and NAEYC answer 403, so leaving them is right. The other old addresses were not asked again.
9. **Voice and originality.** No "kid" or "kids" in our own wording, no supporter named, nothing closely copied. Level and course names are the issuers' own.

## Links

| New page | Finding |
|---|---|
| NIDCD, noise-induced hearing loss | Supports hearing protection, headphones, bands, mowers and tinnitus. Says nothing on volume limits (fixed). Written for a general reader; the new titles are plain and do not claim otherwise |
| Census at School (ww2.amstat.org) | Supports all uses. The page links a privacy statement, which was not opened |
| ACMI materials safety | Supports all uses, including no CL products for grade 6 and below |
| US Skateboard Education Association partnership | Supports certified educators, skateparks, camps and after-school programs |
| American Whitewater scale (PDF) | Supports Class 1 to Class 5, the rough-guide point and the extra margin |
| Learn to Skate USA elements (PDF) | Supports the level names, order and placement notes. Titles say it is from the competition manual |
| American Academy of Pediatrics, cheerleading | Supports every point now listed in the three sources. "Ground-first" was rightly dropped |
| Junior Master Gardener home page | Supports the ways to learn. Nothing on the certification, so leaving those is right |
| BLM, Can I Keep This? (PDF) | Supports amounts, fossils, cultural items and claims. Nothing on caves (fixed) |
| Mississippi State, Wildlife Habitat Education Program | Supports junior and senior contests and management plans. Does not name the national invitational; the first review of Ecology and Wildlife Biology found the same of the old page |
| SketchUp for Schools | Runs in a browser and on iPad. The site's own product list calls it free, so "free browser version" stands. The "free today" banner on the page is for a trial of the paid product |
| Fly Fishers International | Names the four instructor levels |
| SPJ Code of Ethics | Revised 4 October 2026; four principles as on the ladder |
| USA Judo, coach resources | "USA Judo Certified Coach" is the page's own term, so it is right as a credential name. The note matches the requirements |
| American Canoe Association Level 1 outline | Read to the end: revised 28 October 2025; the notes match |
| American Canoe Association course curriculum | Lists the Level 2 courses, so it is a fair credential link. Our canoe course name was not on it (fixed) |
| Penland metals; Penland clay | Support the reworded metals source and the kilns listed |

## Left alone
- **Partial replacements** (Learn to Skate USA, Junior Master Gardener, USA Skateboarding): each reason is sound.
- **Energy Saver:** the home upgrades page gives home energy assessments two sentences; the rest is tax credits and rebates. Not the same claim, so left.
- **World Athletics:** the hub describes the program but names no sprint or relay films or cards. Left.
- **National Greek Exam:** the exams page lists the exam, from beginning to advanced, but not its levels. Left.
- **Skate Louisville, USIP, NAEYC:** reasons sound. **Penn State poultry:** not reopened.

## Fixes made
1. **Home Recording and Video Editing:** the credit to NIDCD now follows listening breaks and protecting the ears, not the volume limit. The rule itself is unchanged. Changelogs say so.
2. **Earth Science and Geology:** a National Park Service page on cave law, opened in this review, is added to the sources for the cave rule at rung 35. Changelog says so.
3. **Paddlesports 30:** the credential "Essentials of Canoe Touring" is now "Essentials of Canoeing", the name on the page it links to. The note and changelog match.
4. **Judo changelog:** it said a credential was renamed. Judo has none; that part is removed.
5. **Ice Skating sources:** the old PDF now covers only the equipment check, as the changelog says. The level order and the spins and hops moved to the new PDF, which shows them.
6. **Dossier:** updated for these fixes and for the three pages opened for links left alone.

## Not confirmed
- Old addresses other than those in check 8 were not asked again.
- The privacy statement behind Census at School was not opened.
- The NIOSH page credited beside NIDCD was not reopened.

## Follow-ups
1. The next dead-links batch takes the links left alone; the dossier gives the next step for each.
2. Canoeing still names "Level 2 Essentials of Canoe Touring" and cites its own PDF for it. Check it against the association's current list.
3. The national invitational credential (Ecology and Wildlife Biology 50, Conservation and Natural Resources 50) needs a page that names it before promotion.
4. Other ladders credit volume limits to NIOSH or the World Health Organization. Check those pages say so.

## Build and tests
After the fixes: `npm test` 399 tests, 399 pass, 0 fail. `npm run check` passes, alone and with `BASE_REF=origin/main` (668 ladders; the usual notice about 48 field ladders without `workforce_entry`). `node site/build.mjs` builds 668 ladders and 5400 rung pages. `node tools/internal-links.mjs`: 391271 links on 8608 pages, none broken.
