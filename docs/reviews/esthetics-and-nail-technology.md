# Review: Esthetics and Nail Technology 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/esthetics-and-nail-technology`, 21 Dec 2026. Queue item C29, catalog priority 3, coverage gap rank 2, Trades & making. Also covers the Cosmetology and Barbering 1.0.1 and Nail Art 1.0.1 patches.

**Verdict: PASS WITH FIXES** (the wax gate let an instructor allow waxing on a client taking isotretinoin, and the rung 70 gate dropped the protections for a learner licensed while still a minor; both are corrected, with smaller safety and credential lines. Seven Safety Gates still held for Jordan. The nail path at 100 needs a nail educator)

## Checks
1. **On the draft, before any edit.** `npm test`: 410 tests, 410 pass, 0 fail. The other five commands were not run before the edits.
2. **After the fixes.** `npm test`: 410 pass, 0 fail. `npm run check`: 672 ladders, all checks passed (notice: 48 field ladders without a first-job marker, not this one). `node site/build.mjs`: 672 ladders, 5445 rung pages. `node tools/internal-links.mjs`: 404,258 links on 8,675 pages, none broken. `node tools/outbound.mjs`: 9,375 files, no third-party requests. `node tools/page-weight.mjs`: 8,675 pages within their limits.
3. **Format, by script.** 12 rungs, 65 can-dos. Every mentor check and safety text in a rung's body matches its front matter. 15 gate entries and 5 parent notes, as the dossier says. Every rung was read in full.
4. **Catalog and coverage.** The diff touches only rows for this field and its occupations. CRLF is kept on every line of the seven coverage files; the other CSV files stay LF. The six interest averages were recomputed and match (R 4.45, E 4.27, C 4.00, S 3.69). The rows read honestly; tanning consultant is `partial` with the reason given.
5. **Icon.** Already on main. Rendered at 64 and 24 px beside three others: on style, one green idea, not confusable. It shows a face and nothing for nails.
6. **Links.** 59 addresses in the draft requested once: 56 answered 200. skillsusa.org and experienceispa.com answered 403 to scripts. The German regulation did not connect by curl and was read with WebFetch. The two sources added in this review were read with WebFetch.
7. **Neutrality.** No borrowed word or hype word; "kids" appears only inside two outside web addresses.
8. **Originality.** A six-word overlap of the rungs against the saved text of 20 source pages finds only titles, names of bodies and web addresses. No can-do is close to another ladder's.

## Points checked hardest
- **Wax (fixed).** The draft had no source for these lines. The American Academy of Dermatology's page supports the wrist test, taut skin and no wax on sunburned skin. It says not to wax within six months of isotretinoin, and to stop retinoids first. The draft left every skin medicine to the instructor. Isotretinoin is now a plain no; other medicines still go to the instructor.
- **Licensed minors (fixed).** Texas licenses both trades before adulthood, so a minor can reach 70. The rung 70 gate removed the instructor without keeping the rung 50 limits. They now stay: a parent's agreement, youth employment rules, no intimate waxing, never alone behind a closed door with a client. The gate also says that acids, adhesives and tint stay with adults.
- **Electrical current (fixed).** One device maker's manual agrees with the draft's list and adds heart conditions, inflamed skin and no alcohol-based products. These were added. That it catches fire from a spark is general knowledge.
- **Lash and brow color (fixed).** FDA's page and 21 CFR 73.2550 allow professional silver nitrate gel, for one minute at most and not for younger clients. The gate only pointed to "FDA color rules"; it now says this. The sentence that permanent dyes have caused blindness is confirmed.
- **Feet (fixed).** The diabetes rule began at 70, but pedicures on clients begin at 50. The rung 50 gate now carries it. Scripps Health's advice agrees.
- **Laser (fixed wording).** "Medical practice in many states" agrees with a survey reported by MDedge (18 states, March 2016). A colon made the eye protection rule read as if it applied where the service is not allowed. Lash extensions at 80 now point to the eye rules of the rung 70 gate.
- **Other safety facts confirmed on the page:** FDA on methacrylates, fire and airflow, and on acids and the sun (the week after included); EPA on foot basins; the dermatology academy on gel lamps, gloves, acetone and cuticles; the pediatrics academy on young skin.
- **Tiers.** Nothing hands-on is ungated, no Head or Heart can-do is gated, and medical procedures stay outside at every rung. The gates called ratified (Cosmetology 25 and 50, Nail Art 2) are in `ops/ratified`.
- **FOR-JORDAN item.** Its counts are right, and it was brought into line with the fixes. I agree with recommendation (a).
- **German examination.** Read through WebFetch (stored copy): project of about two working days, interview of up to 30 minutes, situation task of up to six hours with a skin assessment on an unknown model, two three-hour papers. The draft called nail care "one part of it". Nail design is named in its skills, but the hand and foot task is one of five from which a candidate picks three. The crosswalk and dossier now say so. Parts III and IV are only referred to.
- **Other credentials confirmed:** Texas (750, 600 and 800 hours, written and practical exams), Utah (1,200 hours or an apprenticeship; apprenticeship in place of school), ST0630 (15 months, without supervision), ST0635 (12 months, one to one), ST0211 (18 months), CIDESCO, WorldSkills version 1.3, WorldSkills UK, both SkillsUSA Florida outlines, both NIC practical bulletins. **Fixed:** in Utah chemical exfoliation also falls under the state's supervision rules; the note said this of laser only.
- **Calibration.** License at 70, first job at 50, contests at 60 and first touch at 25 match Cosmetology and Barbering. A 600-hour nail license is light for 70, and the crosswalk says so. Steps are even; 70 to 80 is the largest and is spread over a second qualification. 100 is demanding and still in reach.
- **Can-dos.** All start with "Can" and can be answered yes or no; head, hands and heart are genuine.
- **Wellbeing.** Nothing ranks looks or teaches that skin needs fixing. Skin tones are treated equally at 0, 25, 30, 40, 80, 90 and 100. The rung 30 story matched foundation to photographs, which does not work and did not fit its mentor check. **Fixed:** it now matches people who agreed.
- **Automation.** 40, 80, 90 and 100 ask the learner to question, test, limit and judge the tools. No can-do rests on work machines already do.
- **Neighbour patches.** No can-do changed; versions and changelogs are right; `counts_toward` rung 20 is sensible. **Fixed:** Nail Art was said to meet 20-head-1, but it does not cover laundered items, so it is now listed as met except for one part.

## Fixes made
- `rungs/030.md`: the shade-matching story.
- `rungs/050.md`, `060.md`, `070.md`, `080.md`: gate texts as above, front matter and body.
- `ladder.yaml`: Utah and Kosmetikermeister notes; two sources added.
- `docs/dossiers/esthetics-and-nail-technology.md`: safety sourcing and the German examination.
- `ops/FOR-JORDAN.md` (this item only) and Nail Art's last rung.

No can-do, mentor check, rung, ID or catalog row was changed.

## Findings left open
1. **100 on nails.** The can-dos work for a nail path, but the only credential, the story and the icon are about skin. The Japan Nailist Association names a first-grade nailist examination and an annual test for authorized educators, which may be the missing anchor. A nail educator should say what a full commission in nails is, and the story should gain a nail example.
2. **Extractions.** Clearing blocked pores is ordinary esthetician work (Utah's statute lists it), yet no can-do, scope line or gate names it. The rung 50 gate mentioned lancets in passing; it now says "any used sharp". An esthetician should say at which rung it belongs and under which gate.
3. **First job.** 50 is right by the method, but many U.S. readers will find that their state's first job is at 70. The note says so; the site's marker does not.

## Not verified
- One dip per spatula, the electric file rules, laser precautions, gloves and eyewash: general knowledge, no leading source read. The electrical current list rests on one maker's manual.
- The German text was not seen live, only WebFetch's stored copy.
- The general master regulation behind Parts III and IV; NIC's theory bulletins; SkillsUSA's national standards; U.S. apprenticeship work processes.
- That few states have a master esthetics license.
- OSHA's and NIOSH's nail salon pages (refused to the drafter, not tried again).
- Learning links not named above: status only, not read.

## Ready to merge
Yes, as a Draft. Follow-ups: Jordan on the seven gates; a dermatologist on the 60 and 70 gates; a licensed esthetician and a nail educator on findings 1 and 2; the Coordinator on the "part of a rung" reading.

## Web use
- 6 web searches, 7 pages read with WebFetch, 20 pages or files fetched with curl: 33, over the budget of about 25.
- Link status checks not counted.
