# Independent Review: Electrical Trade 1.0.3, new source link for rung 50 (PR #1090, `ladder/electrical-trade-link`)

Reviewed 2026-12-31 by an Independent Review subagent that did not write the change.

## Verdict: PASS

The old source for rung 50, a school's copy of the SkillsUSA Electrical Construction Wiring sheet on mbit.org, is gone (404). The new link is live, it is the contest's own standards, and the new `used_for` line says no more than the document does. This is the one link from the seventh dead-links batch that no earlier review could open (`docs/reviews/dead-links-7.md`, "Could not confirm"). This review opened it. No fixes were needed.

## What was checked

**The new page, opened this time.** `curl` fetched https://www.education.ne.gov/wp-content/uploads/2021/06/Electrical-Construction-Wiring-2021.pdf: HTTP 200, `application/pdf`, 146 KB. The PDF's title is "Electrical Construction Wiring 2021", last changed June 2021. `pdftotext` gave the full text, and it is the SkillsUSA Championships contest standards for Electrical Construction Wiring. Each part of the new `used_for` line is in it:
- **Residential or commercial wiring at workstations:** the skills portion is a series of workstations with instruction sheets for wiring a residence or completing a commercial installation.
- **Panels:** the technical committee supplies the wiring panels. The competencies include installing a main service panel and sub-panel, and roughing in a 120–240 V distribution panel.
- **Boxes:** standard ECW 7.0 covers installing switch and outlet boxes: hangers, recessed, octagon and surface-mount boxes.
- **Devices roughed in and installed:** ECW 9.0 is a list of devices to rough in, connect and install, among them switches (single-pole, three-way, four-way), duplex receptacles and GFCI.
- **Conduit bends:** ECW 10.0 covers PVC and EMT conduit, with 90-degree, offset, back-to-back and saddle bends from measurements.
- **The National Electrical Code:** all work must meet the latest NEC, and contestants bring their own copy.

The line ends "a 2021 edition, so the kind of work is used, not details". That is a fair limit for a five-year-old edition. The document also supports the rung's can-dos: NEC lookup, box and device layout, a training-wall rough-in, and EMT bends to a 90, an offset and a saddle. No can-do changed, and none needed to.

**Publisher line.** "SkillsUSA (posted by the Nebraska Department of Education)" is accurate. The text is SkillsUSA's contest standards, and the file is hosted on education.ne.gov. The Electronics ladder already cites a sibling file from the same Nebraska folder.

**Nothing copied.** The source entry and the changelog line are in our own words. The only phrase shared with the PDF is its title plus a few words of trade vocabulary ("rough in", "conduit bends", "National Electrical Code").

**Version and changelog.**
- 1.0.2 → 1.0.3 is a patch bump, which fits a changed source link with no can-do changed.
- The new entry `## 1.0.3 (31 Dec 2026)` uses the same heading style as the ladder's earlier entries and ends "No can-do changed.", as those do.
- No ladder still points at mbit.org.

**Checks.** The branch is rebased on `origin/main` with nothing to replay. `npm run check`: all checks passed (709 ladders). Status stays Draft.

## Follow-ups (not blocking)

- Once this merges, PR #996 (`ladder/dead-links-7-held`) holds nothing that has not shipped and can be closed. Two lines will then be out of date, and either can be noted later:
  - `docs/dossiers/dead-links-7-2026-12-20.md`: "Only electrical-trade still waits in #996".
  - the "Could not confirm" row in `docs/reviews/dead-links-7.md`.
- Web use: one download of the PDF named above. No other page was fetched.
