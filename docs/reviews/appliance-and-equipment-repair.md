# Review: Appliance and Equipment Repair 1.0.0 (field ladder)

Written by the Independent Review for stream Parallel leftovers (did not write the draft), on branch `wave-left/appliance-and-equipment-repair`, 7 Dec 2026.

**Verdict: PASS WITH FIXES** (four new Safety Gates held for Jordan; merged as Draft with the gate text in place)

## Checks
1. **Build and checks.** `node tools/check.mjs` passes after the fix; the full `npm test` and site build run in CI `checks`, which must be green before merge.
2. **Scope of the change.** The ladder, a new icon (an appliance with a green wrench, one-color line style like its neighbours) and ICON-MAP row, new rows in field-interests (RCI), field-traits, field-riasec, careers, career-traits and career-interests, the held entry in ops/FOR-JORDAN.md, one LOG line and the ticked batch line. Catalog and breadth rows were already on main.
3. **Format.** Rungs 0 to 100 at every 10, 35 can-dos, head, hands and heart on every rung; every can-do starts with "Can" and is observable; required headings present; three or more kinds of ways to learn. Rung 0 "Before the first look inside a machine"; rung 100 "Leads repair and service at scale". `workforce_entry` at 40 with a rung-text basis; `who_masters` from the field-traits row, habits grown on named rungs.
4. **Sources and links (7 Dec 2026).** EPA Section 608 certification, O*NET Home Appliance Repairers, Repair Café, iFixit, ETA International, UL, apprenticeship.gov, Open Library and two YouTube channels return 200. The DOL youth-labor page returns 403 to this network (already cited elsewhere in the repo; unverified here). **`https://www.nastec.org/` now serves an unrelated spa business**; see finding 1. Laws and codes are pointed to, never restated.
5. **Originality.** Rung text is First Rungs' own.

## Points checked hardest
- **Safety.** The four gates are the right ones and correctly drawn: (20) only unplugged practice units, never microwave ovens, picture tubes, refrigerant, gas or swollen lithium batteries; (30) mains-powered repair for use only unplugged and tested by a qualified adult before use; (40) employer training, lockout and youth-labor limits checked by employer and parent; (50) rated meters, Section 608 for refrigerant, gas only where licensed or allowed by code, a leak check every time. Routine care at rung 10 is done unplugged and is ordinary household work, correctly without an entry. Agree with recommendation (a) in ops/FOR-JORDAN.md. Informational: the held entry is in ops/FOR-JORDAN.md; the batch file's Held section gains a pointer line (see finding 2).
- **Calibration.** Section 608 at 50 matches its role as the legal floor for refrigerant work; independent major-appliance repair at 50, senior and commercial at 70, service management at 80 and repairability leadership at 90 give a clear top.
- **Automation check.** Rung 60 judges when manufacturer diagnostics point the wrong way; rung 90 decides what remote diagnostics can do and what needs a technician. Sound.

## Findings, ranked (fixed on the branch)
1. **Dead credential link.** The NASTeC credential at rung 60 (already marked unverified) linked to a domain that now belongs to an unrelated business. Removed from the crosswalk, sources, rung 60 credentials and ways to learn; rung 60 now names ETA International's technician certifications (already in the crosswalk at 60), keeping three kinds of ways to learn.
2. **Held gates only in ops/FOR-JORDAN.md.** Added a pointer in the batch file's "Held for Jordan" section and a Log line, as COMMON.md asks.
