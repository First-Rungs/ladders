# Review: Event Planning 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/event-planning`, 26 Dec 2026. Queue item C48, catalog priority 3, coverage gap rank 21, Hospitality & tourism. Also covers the Planning an Event 1.0.1, Project Management 1.0.1 and Floral Design 1.0.1 patches, the catalog and coverage rows, the QUEUE line and the new item in `ops/FOR-JORDAN.md`.

**Verdict: PASS WITH FIXES** (the five coverage CSVs had lost their CRLF line endings, which turned an 8-line change into a 17,962-line diff; CRLF restored. No ladder text changed. The five new or adapted Safety Gates stay held for Jordan; the follow-ups below do not block a Draft.)

## Checks

- `npm test`: 425 of 425 pass after the fix (the suite was first run after the fix, and again after this review was written).
- `npm run check`: all checks passed (691 ladders; 48 field ladders still have no first-job marker, not this one).
- `node site/build.mjs`: built 691 ladders and 5,667 rung pages. GitHub answered 401 to the request and adopt counts, so those were skipped.
- `node tools/internal-links.mjs`: 417,882 links on 8,962 pages, none broken. `node tools/page-weight.mjs`: 8,962 pages within their limits. `node tools/outbound.mjs`: 9,662 files, no third-party requests.
- All 40 distinct addresses in the ladder, rungs and dossier were requested with curl through the proxy (HEAD, then GET, following redirects). 36 answered 200 to HEAD. The two Skills England ST0168 pages answered 405 to HEAD and 200 to GET. ileahub.com and iso.org answered 403 to both. Both are known bot blocks, and ladder.yaml already says so. No dead links.

## Points checked hardest

1. **Calibration.** 100 is a highly capable graduate of a master's in event management. The example is NYU's M.S. in Event Management, and its page confirms 36 credits. Rung 100 asks the learner to lead a major event with authorities and many suppliers, critique research at master's depth, judge technology by evidence, complete a capstone or thesis, and train future leads. That is ambitious, but it matches Hospitality and Food Service Management 100 ("Leads hospitality enterprises and trains their leaders") and Project Management 100.
   - **Steps.** The steps are even. Help plan a family gathering (10); a small event with a written plan, risks, money and a review (20, the Planning an Event Event Plan level and the same as Project Management 20); one part of a public school event (30); lead a school or community event with peers (40); first job (50); coordinator for clients under a manager (60); lead planner for several hundred guests (70); thousands of guests, several venues or hybrid audiences (80); an organisation's whole programme or a bid (90); major city-wide or international events (100). The move from 40 (leading peers) to 50 (supporting a professional team) is a change of setting, not a step down, because rung 50's head can-dos are professional checking work.
   - **First job at 50** (`job-data`): event assistant and conference and events assistant. Skills England confirms that ST0168 v1.1 (Event assistant) took its last starts on 2 Dec 2026, and v2.0 (Event co-ordinator) took effect on 3 Dec 2026. Rung 50 sits above Hospitality's 30 (front desk) and Project Management's 40 (project coordinator). The dossier justifies this: event assistants check orders and plans and work across suppliers. Sensible.
   - **CMP at about 90.** Verified on the MPI Chicago Area page: 36 months of full-time work and 25 clock hours of continuing education. The 24-month route with a degree comes from the dossier's IMEX read and was not re-read here. With a bachelor's at 70, two years of work can just reach the CMP by 24, so about 85 to 90 is honest by time in the field. One cross-ladder point: Project Management places the PMP, which has a similar experience rule, at 60 (follow-up 1).
   - **Rung titles.** Rung 0 is "Before the first gathering planned", which names rung 10's first achievement. Rung 100 is "Leads major events and their strategy", six words, without "master level".
2. **Can-dos.** The count is 56 (3, 5, 5, 5, 5, 5, 6, 6, 6, 5, 5), matching the changelog and catalog note. All start with "Can", are yes/no observable and have one mentor check each, repeated in the body. Head, hands and heart are on every rung.
   - Head can-dos are knowledge and judgment: trade-offs, event stages, safety duties, access, contract terms, fire code basics, permits, sustainability, crowd dynamics, evaluation, research and formats.
   - Hands can-dos are doing: lists, invitations, plans, run sheets, quotes, risk assessments, on-site days, registration pages, coordinating, RFPs and negotiation, safety plans, bar plans, multi-day events, ISO 20121 systems, the capstone.
   - Heart can-dos are conduct: greeting, thanks, calm with unhappy guests, fairness to volunteers, curiosity, honest client updates, stopping for safety, steadiness in a crisis, mentoring, integrity under budget pressure.
   - 80-hands-3 (deciding where AI fits and setting rules) leans toward head. Setting and running the team's rules is doing, so it is acceptable.
   - Text rules: no ages, percentages or points in rung text; "kid"/"kids" appears only in the FEMA proper name "Ready Kids" and its URL at rung 40. brand/VOICE.md allows outside works' own titles, and four other ladders cite the same page. The dossier's "24-year-old" is outside rung text, as in other dossiers.
3. **Originality.** A six-word overlap scan compared ladder.yaml, every rung, the changelog and the dossier with five sources fetched this review: the MBECS PDF, the ST0168 v2.0 page and assessment plan PDF, NYU's M.S. page and the FCCLA Event Management sheet. It found only titles and proper names: the MBECS title, the Canadian Tourism Human Resource Council, the Tisch Center, *Event Studies* (Getz and Page) and "level 3 Event co-ordinator apprenticeship". It also found course and assessment names quoted as facts in the dossier and a crosswalk note ("event operations and on-site delivery"; NYU's electives "business development, sport event management and event operations"). No can-do, summary or body text echoes a source. Facts spot-checked against the pages: NYU 36 credits; ST0168 dates; Maryland crowd manager page (one crowd manager per 250 people, NFPA 101 12.7.6.1 and 13.7.6.1, assembly occupancies over 50); CMP 36 months and 25 hours. Institutions are credited and nothing of theirs is claimed.
4. **Automation check.** Routine work that tools and AI now draft has been reframed toward checking and directing:
   - 50-hands-2 checks a tool-built registration page line by line.
   - 50-head-2 finds mistakes in orders and floor plans.
   - 60-hands-2 directs an AI tool or platform and corrects its schedule, seating and messages.
   - 80-hands-3 sets the team's rules for AI and decides when a person must decide.
   - 100-head-2 judges new technology by evidence.

   No can-do asks for unjudged routine drafting. Passes.
5. **Neutrality.** No borrowed brand word, purpose statement, colour or account (brand/VOICE.md) appears in the ladder, rungs, dossier, changelog, icon, catalog rows, scope patches or the FOR-JORDAN item. The founding supporter is not named. The credit is "First Rungs, founding maintainer (drafted with AI)".
6. **Safety.**
   - **Tiers.** 16 entries: 10 gates and 6 parent notes. The gates are 30-hands-1, 40-hands-1, 50-hands-1, 60-hands-1, 60-hands-3, 70-hands-1, 70-hands-2, 70-hands-3, 80-hands-1 and 100-hands-1. They cover meeting the public, leading a public event, work shifts, client work, crowd safety and alcohol, all of which PACKET lists for gates. The notes are 10-hands-2, 10-hands-3, 20-hands-1, 30-hands-3, 50-hands-2 and 50-heart-1. They cover addresses, allergies, money, accounts and talks with professionals. Head and heart can-dos that only explain hazards are not gated. Rungs 0 and 90 rightly carry no entry.
   - **Reused wording.** Each `why` was checked against its source rung file with fixed-string grep. Every claimed reuse contains its source word for word, with the same tier, followed only by a sentence naming the source:
     - the Hospitality and Food Service Management 20 gate at 30-hands-1;
     - the Planning an Event Small Gathering notes at 10-hands-2 and 10-hands-3;
     - the Event Plan note at 20-hands-1;
     - the Arts and Entertainment Management 30 note at 30-hands-3;
     - the Nuclear Engineering 50 note at 50-heart-1.

     The FOR-JORDAN item says Arts and Entertainment Management rung 50 treats a minor's public event as a parent note, and that is accurate.
   - **New gates.** All five are protective and specific, and each names the adult or authority responsible. The crowd safety gate keeps temporary structures with competent contractors and engineers and sends every plan to the venue and the fire authority. The alcohol gate writes no age and follows the Fermentation and Brewing pattern.
7. **FOR-JORDAN.** `git diff ops/FOR-JORDAN.md` shows one added line and no earlier item touched. The item asks a concrete question with three options and a recommendation, and its counts match the rung files: 5 new or adapted gates, 4 applying and 1 reused make 10. Agree with recommendation (a): gate (1) covers the riskiest youth event on the ladder.
8. **Icon.** `ladder.yaml` has `icon: event-planning`; `icons/event-planning.svg` already exists (committed earlier) and `brand/ICON-MAP.csv` maps it. It has viewBox 0 0 48 48; ink `#14181F` at 2.25 with round caps and joins; `fill="none"`; and `<title>Event Planning</title>`. It shows a calendar with one green star, in two or three shapes. It is distinct from `icons/planning-an-event.svg` (a clipboard with a green balloon). The skill counts toward both Project Management and this ladder, so under brand/ICONS.md ("counts toward several fields and belongs to none of them") its own icon is right. Not rendered this review.
9. **Catalog and coverage.** Ten CSV files changed, each by whole-line edits or added rows for this field only:
   - **Catalog row:** youth sources and the note.
   - **Field rows:** new field-interests (ECS, six careers, all in `catalog/careers.csv`) and field-riasec rows. The field-traits row is rebuilt over the same six careers, and E 6.54, C 4.80 and S 3.99 give ECS. Two careers are appended to career-traits.
   - **Coverage:** SOC 13-1121.00, seven ESCO titles, CIP 52.0907, HECoS 100083 and RAPIDS 2067HY move to this ladder.
   - **Line endings:** the catalog files stay LF. The coverage files were CRLF at HEAD and had been rewritten as LF (fixed, below).
   - **who_masters:** it follows the rebuilt row (the five most distinctive styles, with Dependability as "Following through"). Every rung each habit cites says what the habit claims. No fixed-gift words.
10. **Scope patches.** Planning an Event 1.0.1 adds `counts_toward` event-planning rung 20, lists the ladder in `feeds` and adds one scope sentence. Project Management 1.0.1 and Floral Design 1.0.1 each change one scope sentence. Each has a changelog line, no can-do changed, and so patch bumps are right. Rung 20 is the Event Plan level in First Rungs' own words.

## Fixes made

1. **CRLF line endings restored** in `catalog/coverage/apprenticeship-coverage.csv`, `cip-coverage.csv`, `esco-coverage.csv`, `hecos-coverage.csv` and `soc-coverage.csv`. Every line had been converted from CRLF to LF. Each line now ends in CRLF again, so `git diff --numstat` shows only the 10 real row changes (1, 1, 6, 1, 1), not about 18,000 lines.

## Follow-ups (not blocking a Draft)

1. **CMP and PMP across ladders.** Two credentials with a similar 36-month experience rule sit at different rungs: PMP at 60 on Project Management and CMP at about 90 here. The reasons differ: this ladder ties 90 to time in the field after a degree at 70, and Project Management's 60 is "leads projects as a professional". A calibration pass should line the two up or say why they differ.
2. **Unplaced credentials.** PCMA Digital Event Strategist, IAEE CEM and NACE CPCE were not placed because their eligibility pages could not be read. An event professional reviewer could place them (likely 70 to 90).
3. **CMP eligibility** was read only from MPI Chicago Area and IMEX, not the Events Industry Council's own page, which builds its text with scripts. Confirm on eventscouncil.org at expert review.
4. **Coverage refresh.** `gaps.csv` (rank 21, write-planned) and `GAPS.md` still list this field as a gap until they are next regenerated. QUEUE C48 is still marked claimed (`[~]`).
5. **Client-meeting gate at 80.** The client and supplier gate is applied at 70-hands-1 but not at 80-hands-2 (negotiating a major contract). That fits PACKET's rule against repeat entries, because the learner is an adult professional by then. A maintainer may still want the pattern stated in the scope note.

## Not verified

- The ILEA CSEP and ISO 20121 pages (403 bot blocks); the CSEP facts rest on the drafter's WebFetch read.
- The Events Industry Council CMP page text (script-built), and the 24-month route with a degree (from the drafter's IMEX read).
- MPI's CMM eligibility and the HSE, Event Safety Alliance and Purple Guide content beyond a 200 status.
- The icon was checked by its source, not rendered on a contact sheet.

## Ready to merge

Yes, as a Draft, once the `checks` run passes. The five new or adapted gates ratify with the ladder and do not block a Draft.

## Web use

No WebSearch or WebFetch calls. Seven page reads with curl: the MBECS PDF, the ST0168 v2.0 page and assessment plan PDF, NYU's M.S. page, the FCCLA Event Management PDF, the Maryland crowd manager page and the MPI Chicago Area CMP page. Plus one HEAD (and, where needed, GET) status request for each of the 40 addresses.
