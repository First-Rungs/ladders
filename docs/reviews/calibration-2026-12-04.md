# Calibration pass — 4 Dec 2026

Coordinator batch. Aim: shared credentials and programs sit at consistent rungs across ladders, and drift is caught automatically from now on.

## The new check

`tools/calibration.mjs` (`npm run calibration`, report only, never fails a build; tests in `tests/calibration.test.mjs`).

- Reads every `ladder.yaml` (`credential_crosswalk`, `external_standard` level mappings) and every rung's front matter (`credentials`).
- Treats two listings as the same credential when their names match once parentheticals, Scouting tags, score clauses and word order are set aside, or when they share a specific URL and every word of one name appears in the other. A URL only joins listings if no ladder uses it for two differently named credentials, and a bare home page never does. Shared program pages, like one page for 4-H Cooking 101 to 401 or one for every pattern class, would otherwise merge different things.
- Field ladders: reports one credential at different rung numbers on different ladders.
- Skill ladders: compares the skill ladder's `counts_toward` rung. It reports drift only when the field ladder places the same credential higher, because then finishing the skill ladder would count for less than one credential it lists. A credential on an early skill rung that sits at or below `counts_toward` is consistent.
- A difference counts as **explained** when every ladder but one has a crosswalk note for it that starts with "Calibration". That note says why the credential signals different depth in that field.
- A credential listed on more than one rung of the same ladder is shown for information only.

Run on main before this PR: 131 distinct credentials and programs, 5 cross-ladder drift findings, 8 within-ladder listings.

## Findings and what was done

| # | Credential | Placement | Verdict | Action |
|---|---|---|---|---|
| 1 | AP Computer Science Principles (3+) | Artificial Intelligence 30 · Software Development 40 | Legitimate difference | **Annotated** (AI 1.0.1). The course is not AI-specific and shows only the data and impact-of-computing part of AI depth, not building a model, which is AI rung 40. Moving it to AI 40 would overstate it. |
| 2 | AP Computer Science A (3+) | Artificial Intelligence 40 · Software Development 50 | Drift (changed at Independent Review) | **Removed as an AI credential** (AI 1.0.1). It teaches Java and no machine learning, so it shows none of AI rung 40's can-dos. It is listed under rung 40's ways to learn as a foundation. |
| 3 | ServSafe Food Handler | Culinary Arts 40 · Smoothie Making top rung (counts toward Culinary Arts 10 and Nutrition 10) | Drift | **Aligned** (Smoothie Making 1.0.1). Removed from Own Recipe's credentials and its Credentials section. It stays under ways to learn as a next step, and the source's `used_for` now says so. |
| 4 | Sportsman class, RC Aerobatics (pattern) | RC Aviation 50 · RC Airplane Flying, Field-Ready Pilot (counts toward RC Aviation 40) | Legitimate difference | **Annotated** (RC Airplane Flying 1.0.2). The skill ladder lists readiness to enter the class. RC Aviation 50 is flying in it. |
| 5 | Scholastic Art & Writing Awards | Reading 55 (Critical Essay, any regional award) · Writing 60 (writing categories, regional Gold Key) | Legitimate difference | **Annotated** (Reading 1.1.1). Different award levels. Both ladders' notes already span 55 to 60/65. |

Checked and consistent: Cooking merit badge (Culinary Arts 40, Nutrition 40). TRUST (RC Aviation 20; RC Airplane Flying lists it at Solo Pilot, and the whole ladder counts toward 40, so it sits below). No Red Cross, Common Core or other AP exam is listed as a credential on more than one ladder. Each merit badge appears on only one ladder.

### Within one ladder (informational, no change)

These are listed on two or more rungs of one ladder. Each one reads as intended: a rung page lists it as covering part of that rung, or the credential has levels mapped rung by rung.

- Family History: Genealogy merit badge at 30 (interview and family-tree requirements) and 40.
- Reading: public library summer reading at 10 and 20. Reading merit badge at 30 and 40.
- Writing: 4-H Creative Writing exhibit at 30 and 40.
- Mandarin Chinese: YCT at 10 and 20. HSK, HSK 7 to 9 and ACTFL OPI on every rung where a level is mapped.

The next Independent Review of those ladders could confirm that each rung page says which part it covers.

## Version and ID discipline

These are all patch bumps with a CHANGELOG line: Artificial Intelligence 1.0.0 → 1.0.1, Reading 1.1.0 → 1.1.1, RC Airplane Flying 1.0.1 → 1.0.2, Smoothie Making 1.0.0 → 1.0.1. No can-do text or IDs changed. `BASE_REF=origin/main node tools/check.mjs` passes.

## Rulings needed

None. The three annotations are judgement calls that a maintainer or expert reviewer can reverse. Scholastic is no longer grouped by the tool after Independent Review (the two listings share only the home page and are different categories and award levels); the Reading note stays because it is true. See docs/reviews/calibration-tool.md.
