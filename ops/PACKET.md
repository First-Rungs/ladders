# First Rungs — thread packet (read this first)

Written Thu 3 Dec 2026 by the Coordinator. Every First Rungs thread works from this page.
Authoritative sources (read only if you need more than this page):
- Project doc "FIRST RUNGS — Context (read first).md" (Projects tool, project_read)
- Project Brief: https://claude.ai/artifact/LPSgqLFSnb3qZ4vZg8eeTt (Claude Docs connector; node 994f13d5-4bd4, container 9cffd3d8-6cf7-4ffa-aa14-6b8df8fdc263)
- Ladder Template & Authoring Process: https://claude.ai/artifact/8uN3cJfGtLCzo3QWUrP3AY (node 87f9f0cd-36f9, container 3fff9db7-f3d9-4018-9ef0-5ba961dd4491)

## What First Rungs is
Open source standard (firstrungs.org, GitHub org First-Rungs, repo `ladders`) of capability ladders for every field, 0 to 100, for children and teens of K–12 age, their parents and caregivers, and mentors; usable as a measuring stick for any school, college, apprenticeship or training program. Thesis: entry-level work is being automated in more careers every year; First Rungs helps young people find what they were born to do and climb its first rungs early.

## The model (all ruled by Jordan)
- **Scale:** 0 = knows nothing. **100 = master level**: what a highly capable 24-year-old can do — master's-degree depth in knowledge fields, master-craftsperson (master's license) skill in the trades. Learners can climb past 100.
  Licensed fields (ruled 4 Dec 2026): 100 = master-level practice; the base license sits around 70–80.
  Exception, the doctoral health fields (ruled by Jordan 6 Dec 2026, 3:49 AM): in Medicine, Veterinary Medicine, Dentistry and Podiatry, 100 is the graduating doctor (a graduating medical student ready for residency, a graduating veterinarian, a graduating dentist, a graduating podiatric physician ready for residency), entry to the doctoral school sits at 70, and the full license sits past 100. Each of these ladders says so in its scope note. Podiatry was added by precedent of this ruling (Coordinator, 6 Dec 2026; Jordan may overrule).
  Adult callings (ruled by Jordan 6 Dec 2026, unpaid callings 8b): for callings climbed mostly as adults (parenting, caregiving, foster care, court advocacy, ministry and other unpaid callings in `catalog/coverage/unpaid-callings.csv`), 100 is a master practitioner who trains others in the calling, at any age. Lower rungs still cover what a young person can do now; no rung is tied to an age.
- **Kind:** authored (First Rungs writes it) or reference (a leading institution's standard, mapped to 0–100, never rewritten or copied; no authored can-dos). A reference ladder's rung page is the light rung page (ruled 6 Dec 2026, option B): a short summary in First Rungs' own words, the standards' levels at that rung (linked, built from ladder.yaml), evidence, credentials and ways to learn; no can-dos, no "What it looks like" or "Not yet".
- **Size:** field ladder (working-life sized, always 0–100, a rung at least every 10, finer where needed) or skill ladder (merit-badge sized, 3–5 named rungs, counts toward field-ladder rungs). Many skills have both.
- **Every rung has its own page:** number and title · summary (2–3 sentences) · 3–6 can-dos, head, hands and heart each present, each yes/no observable, each with a stable ID · evidence · what it looks like · not-yet signs · prerequisites and next · how a mentor checks it (one line per can-do) · safety (Safety Gates and parent notes, each with why and tier; see Safety tiers) · credentials matching the rung · ways to learn (3+ kinds: book, video, course, program, tool; checked links; sponsors labelled).
- **Writing rules:** every can-do starts with "Can"; concrete verbs; no points, percentages or ages in rung text; formal, plain words a young reader can follow and a master would accept; the standard calls the person climbing "the learner"; "child"/"children" are allowed and "kid"/"kids" are not (ruled 4 Dec 2026, brand/VOICE.md).
- **Rung 0 and rung 100 titles (Jordan, 6 Dec 2026):** never "Not started" or "Master level". Rung 0 is "Before the first ___", naming the first thing the next rung achieves in the ladder's own words; rung 100 names the master-level work in the field's own terms in two to six words, without the words "master level" (the page already says it). A governing body's own title stays where it fits, such as the US Chess Federation's Expert and Master on Chess.
- **Authoring order:** scope the field → research the top first (define 100 concretely from master's program outcomes, professional competency frameworks, licensing/apprenticeship standards, top instructor certifications; youth programs for the bottom) → anchor 100, 50, 0 → then 20 and 80 → then the rest → finer rungs where a leap is too big or a safety step needs its own gate → quality checks (originality vs sources; calibration vs neighbouring fields; automation check: any can-do AI or robots now do routinely is reframed toward directing, judging or improving that work).
- **First job (field ladders, added 6 Dec 2026).** Every new field ladder places `workforce_entry`: the rung where a typical entry-level hire in the field stands, one to three entry job titles and a basis (the rung's own text, or an entry credential or published entry requirements with sources). Choose the rung where the learner is first ready to be hired into the field's own paid, supervised work. Leave it unset only where the field has no paid entry role of its own, and say why in the PR. Method and limits: `docs/FIRST-JOB.md` (check 11).
- **Who masters this field (field ladders, added 6 Dec 2026).** Every field ladder carries `who_masters`: a two-to-three-sentence summary and three to five habits that people who master the field tend to share, each with one sentence on how the learner grows it on this ladder's rungs. Start from the field's row in `catalog/field-traits.csv` (O*NET Work Styles, Interests and Work Values averaged over the field's careers) and the plain names in `catalog/work-styles.csv`; write in First Rungs' own words and never copy O*NET's definitions. Habits are grown by practice, never fixed gifts: no "gifted", "natural talent", "born leader" (check 10). Where the field has no honest O*NET match, write it from the field's sources with `basis: {method: authored}`. Method and credit: `docs/WHO-MASTERS.md`.
- **Status:** draft → under review → expert-reviewed. Everything an AI writes is `draft`.
- **Evidence levels:** parent-attested, mentor-attested, credentialed.
- **Missions are not part of the standard.** No borrowed brand words or missions anywhere in First Rungs (brand/VOICE.md). Content reviews check for "no Kapow! words". The founding supporter is named in exactly five places (ruled 5, 6 and 22 Dec 2026): the README credit line; /about (Supporters: "Founding supporter: <name>", and the founder's disclosure under the founder's note); the same disclosure in GOVERNANCE.md; the homepage adopters and backers row as an organization card (`community/adopters.yaml`, also on /adopt/); and /apps/ as a featured app (`community/apps.yaml`). The card's banner, name, tagline and link are the organization's own; the frame and everything around it stay First Rungs'. Never in ladders, rung pages, ladder credits or any other file; ladder credits name "First Rungs". `npm test` enforces this list.
- **Licenses:** CC BY 4.0 (ladders), Apache 2.0 (schemas, code).
- **Guardrails:** point to leading institutions and cite them, never copy or closely reword their text (merit badge pamphlets are Scouting America's copyright); nothing that identifies a child anywhere (the parent questionnaire's anonymous research answers are the only data about children kept: no names, age band and month only, ruled by Jordan 6 Dec 2026); sponsors get credit, never content control. Ruled 4 Dec 2026: any sponsor, the founding supporter included, is credited and disclosed like any other, gets no special say, and uses the public feed and contribution forms like any adopter. Sponsorship goes to First Rungs' own legal home once it has one, not to Jordan personally.

### Safety tiers (ruled by Jordan 6 Dec 2026)

Mark a can-do in `safety` only when it needs one, and give every entry a `tier` (`npm run check` fails an entry without one):

- **`tier: gate` — a Safety Gate.** Only for real physical or serious risk in what the learner does with their hands: water (swimming, boats, wading, pool chemicals), fire, heat and hot tools, blades and sharp or power tools, heights, vehicles and traffic, animals that bite or kick, chemicals and lab work, mains electricity, high voltage, lithium batteries, lasers, contact sport and impact, firearms and archery, backcountry and overnight trips, meeting people outside the family in person or working for clients, patient care, and real legal risk such as testing other people's systems. A qualified adult teaches it, watches it done and confirms it; a Mentor Check needs an affirmed gate.
- **`tier: note` — a parent note.** Something a parent should know or set up, with no hands-on danger: setting up a device, app or account; app settings; privacy and location; posting or publishing online; contact with people only online; screen time, volume, posture and eye strain; asking before using family equipment; wellbeing and medical disclaimers. Shown with the can-do; never gated or confirmed.
- **No entry.** Everything else. Do not gate a Head or Heart can-do that only explains or recognizes a hazard, a can-do whose only risk is ordinary daily life, or a can-do that only repeats general supervision ("an adult is nearby"). Do not add an entry just to say a can-do follows another rung's gate; gate the can-do that does the risky thing.

When unsure between gate and note for something with real physical risk, choose gate and say so in the review. Write each `why` for its tier: a gate names the hazard and the adult; a note says what the parent sets up or watches for, in one or two sentences.


## Repo file format (ruled by Jordan, 4 Dec 2026)
The Template leaves "YAML or Markdown with front matter" open. Default until Jordan rules: **one folder per ladder, YAML header plus one Markdown file per rung with YAML front matter.**

```
ladders/
  <ladder-id>/
    ladder.yaml            # header
    rungs/
      000.md  010.md  020.md … 100.md   # field ladders (finer rungs e.g. 035.md)
      <rung-slug>.md                    # skill ladders, one per named rung, ordered by `order`
    CHANGELOG.md
schema/
  ladder.schema.json
  rung.schema.json
```

**Credentials (31 Dec 2026).** A new ladder's credentials need IDs before they show on `/credentials/`. After writing or changing a `credential_crosswalk` or a rung's `credentials`, run `npm run credentials -- --add`, check the new rows it adds to `catalog/credentials.csv`, and commit them. `docs/CREDENTIALS.md` has the rules. If the command stops and asks whether a wording is an existing credential, answer with `--same` or `--new`. A new wording with no ID is only a notice in `npm run check`; one that replaces an older wording is an error.

### ladder.yaml
```yaml
id: leadership                 # permanent slug, lowercase-hyphen
name: Leadership
kind: authored                 # authored | reference
size: field                    # field | skill
status: draft                  # draft | under-review | expert-reviewed
version: 1.0.0                 # semver
summary: >                     # 1–2 sentences: what mastery means
why_it_matters: >              # 1–2 sentences
who_masters:                   # field ladders only (docs/WHO-MASTERS.md)
  summary: >                   # 2–3 sentences: what people who master it tend to be like
  habits:                      # 3–5: [{habit, work_style?, how_it_grows}], strongest first
  basis: {method: onet-careers, onet_release: "31.0", careers: [...]}   # copy from catalog/field-traits.csv   # or {method: authored}
scope: >                       # boundaries; what belongs to neighbouring ladders
rungs: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]   # field: numbers; skill: list of {slug, name}
counts_toward: []              # skill only: [{ladder: culinary-arts, rung: 20}]
maintainers: []
contributors_and_reviewers:
  - name: First Rungs
    role: founding maintainer (drafted with AI)
related_ladders:
  builds_on: []
  feeds: []
entry_prerequisites: []        # [{ladder: skiing-field, rung: 40}]
external_standard: null        # reference only: a list of [{name, publisher, url, note?, level_mapping: [{external_level, rung, url?, note?}]}] (one object still accepted)
credential_crosswalk: []       # [{credential, issuer, rung, url, note}]
sources:                       # cited, never copied
  - title: …
    publisher: …
    url: …
    used_for: defining rung 100
license: CC-BY-4.0
```

### rungs/NNN.md
```markdown
---
ladder: leadership
rung: 50                       # field: number; skill: also `slug` and `order`
title: Runs something people come back to
can_dos:
  - id: leadership-50-head-1   # <ladder>-<rung, at least 2 digits: 00, 05, 10, 100>-<head|hands|heart>-<n>
    facet: head
    text: Can …
    mentor_check: Ask … / Watch …
prerequisites: [{ladder: leadership, rung: 40}]
next: [{ladder: leadership, rung: 60}]
safety: []                     # [{can_do: id, why: …, tier: gate|note}] or empty; see Safety tiers
credentials: []                # [{credential, issuer, url}]
ways_to_learn:                 # 3+ distinct kinds
  - kind: book                 # book | video | course | program | tool | website | article
    title: …
    url: …                     # checked
    sponsor: false
---

## Summary
## What it looks like
## Evidence
## Not yet
```

### Automatic checks (run on every pull request)
1. ladder.yaml and every rung file match their schemas.
2. Field ladders: rungs include 0 and 100 and every multiple of 10; each listed rung has a file; skill ladders have 3–5 rungs.
3. Every rung has 3–6 can-dos with head, hands and heart each present.
4. Can-do IDs follow the pattern, are unique, and match file ladder/rung/facet; IDs present on the base branch are unchanged unless the version's major number went up.
5. Every can-do starts with "Can"; no digits followed by "%" or "points", no "percent", no ages ("year-old", "years old", "age ") in rung text. Check 9 (voice) flags "kid"/"kids", borrowed idiom and hype words.
6. ways_to_learn has 3+ distinct kinds; every URL is https and resolves (link check, may run nightly rather than per-PR).
7. Required body headings present: Summary, What it looks like, Evidence, Not yet.
8. Reference ladders have external_standard and no can_dos.

Checks 9 (voice), 10 (who masters) and 11 (first job) are described where they apply above. Check 12: no unquoted value in ladder.yaml or rung front matter is followed on its line by " #", or runs on to a line that starts with "#", because YAML drops that text as a comment; quote the value (`title: "Fact Sheet #58"`). A real comment under a value lines up with its key or list dash. The check also reads community/*.yaml. The templates' hints (two or more spaces, "#", a space) pass.

### Parent questionnaire
- Every new field ladder adds a row to `catalog/field-interests.csv`: a three-letter Holland code from the interest profiles of the occupations it leads to, and six O*NET-SOC careers, each with its title in `catalog/careers.csv`. See docs/QUESTIONNAIRE.md. A field without a row is left out of the questionnaire's matches.

## How threads hand off
- The repo `First-Rungs/ladders` is the single source of truth (pushed 4 Dec 2026). Every thread reads `ops/` first and delivers work as a pull request on a branch; nothing goes straight to main.
- Scheduled runs cannot read the claude.ai Project. Everything a run needs lives in this repo: `ops/PACKET.md` (this file), `ops/QUEUE.md`, `ops/FOR-JORDAN.md`, `ops/LOG.md`, `ops/old-scale/`, `ops/ratified/`, `catalog/`.
- No thread approves its own work; Independent Review checks every draft.
- Only five things reach Jordan, batched in the morning digest: rulings; promotion beyond Draft; anything sent in his name; money and accounts; Safety Gates. Add anything of those kinds to `ops/FOR-JORDAN.md` (concrete question, 2–3 options, a recommendation) — never message anyone.
- Usage is budgeted to the weekly limit: one ladder per nightly run until the Coordinator raises it. Be economical: targeted searches, fetch only pages you will cite, no exploratory browsing.

## Rulings since this packet was first written (3 Dec 2026, late)
- Skiing and Snowboarding skill ladders ratified; their can-do IDs are final and use the rung's position: `skiing-1-head-1`. **Skill-ladder can-do IDs therefore use the rung order number (`<ladder>-<order>-<facet>-<n>`), not the rung slug.** tools/check.mjs must accept this.
- Leadership: old top sits at about 55–60 on the master scale; a rung for leading adults with real stakes added; 100 = a top master's graduate at 24.
- Field-ladder IDs (ruled 4 Dec): a field ladder takes `-field` only when a skill ladder holds the plain name (`skiing-field`, `snowboarding-field`); others stay plain.
- File format ruled as above (4 Dec). Eleven field families (Health & care, Food & farming added); twelve since the Athletics ruling below. Reference ladders map every major standard side by side (`external_standard` is a list).
- **Twelve field families (ruled by Jordan, 4 Dec 2026):** Athletics is split from Outdoors & movement. It holds sports and athletic performance (alpine skiing, snowboarding, cross-country skiing, aquatics and swimming, climbing, cycling, running, fitness and strength, martial arts, gymnastics, skating, team sports, tennis, golf, coaching, and their skill ladders). The rest is renamed **Outdoors** (wilderness skills, map and compass, outdoor leadership and guiding, backcountry travel, water craft, fishing, shooting sports, horses, land and animals). Dance stays in Arts. The CSV column is still `family`.
- **Mastery framing (Jordan, 4 Dec 2026; superseded 6 Dec):** First Rungs is about the first rungs of the job market, which AI and robots are taking; the world now demands mastery. On every field ladder, 0–50 is for **exploring** many fields, 50–80 is where the learner **commits** to one, and 90–100 is **master** level. Skill ladders are tasters that count toward a field's path to mastery. New descriptor: "Explore every field, master one."
- **Mastery framing (Jordan, 6 Dec 2026, superseding 4 Dec):** The purpose of First Rungs is that young people start work already past the first rungs of the field they choose, because AI and robots are taking over entry-level work. Not sampling many fields, not walking rungs 0 to 30. Tagline "Automation is taking out the first career rungs.", descriptor "Explore fields with your child and be their first career mentor before finding the right expert to assist them toward mastery." (ruled 6 Dec, 10:45 AM, replacing the earlier 6 Dec descriptor; it left the homepage hero 7 Dec 2026, 5:26 PM, when the hero became the H1 plus one lede sentence pair; homepage and share title "First Rungs · Get past the first rungs before the first job", ruled 7 Dec 2026, 12:27 PM) Rungs 0–50 are the **Foundations** zone (renamed from Explore), 50–80 **Commit**, 90–100 **Master**. Skill ladders are steps within a field, not tasters. The parent is the child's first mentor; a master's time is earned by self-driven, persistent progress. See brand/VOICE.md, "The purpose (ruled)".
- **Field ladders run alphabetically within each category (Jordan, 6 Dec 2026, replacing the 5 Dec breadth order).** Breadth scores stay as data, published in the feed. Scores live in `catalog/breadth.csv` (`life` + `work`, each 0–50); method in `catalog/BREADTH.md`. A change that adds a field ladder to `catalog/catalog.csv` adds its breadth row too.
- **Disclosure and adopter rule (Jordan, 6 Dec 2026, approved as drafted).** Changes to the feed format need 30 days' public notice (docs/FEED.md, "Changes to the feed format"). The founder explains every feed-format decision in public until at least two members of the steering group have no tie to any app built on First Rungs. The wording on /about, /governance and /apps/ is published by the Site & Repo task; threads do not rewrite it. The steering group has no members named yet.
- **The First Rungs app is a minimal reference app (Jordan, 6 Dec 2026).** It shows the open protocols working end to end; features beyond the protocols are left to apps built on First Rungs (docs/FAMILY-APP.md section 1).
