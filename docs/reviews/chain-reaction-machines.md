# Review: Chain-Reaction Machines 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #328, branch `parallel-07/rube-goldberg-machines`.

**Verdict: PASS WITH FIXES**

Renamed after this review: the ladder id is now `chain-reaction-machines` (version 2.0.0; `rescale-map.csv` maps the old can-do IDs). File names and IDs below are as reviewed, under the old id; this review moved from `docs/reviews/rube-goldberg-machines.md`.

## Checks
1. **Build.** `npm test` (0 failures), `npm run check` (250 ladders, all pass) and `node site/build.mjs` (250 ladders) pass before and after fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/rube-goldberg-machines/`, `docs/dossiers/rube-goldberg-machines.md`, `icons/rube-goldberg-machines.svg` and this review. The parent, Mechanical Engineering, was read from main (#300). Brick Building is also on main now (#313).
2. **Sources.** curl gets no response from any outside host in this session, so the web fetch tool was used on four key pages.
   - Rube Goldberg contests page: it lists a live team contest (regionals, then a World Championship) and an online contest where entrants build, film and submit a working machine. The most recent online task was to open a box. Confirmed. The page says "Rube Goldberg" and "Rube Goldberg Machine Contest" are registered trademarks of Rube Goldberg Inc., which matches the dossier. The page does not say the live contest has a yearly task, so the wording now ties the yearly task to the online contest (see fixes).
   - Exploratorium Tinkering Studio, Chain Reaction: a group build where each person's section sets off the next, made from everyday objects. Confirmed; this matches rungs 1 and 5.
   - OpenStax Physics 9.2: potential and kinetic energy, conservation of mechanical energy, and energy lost to friction. Confirmed.
   - PhET Energy Skate Park Basics: an energy-and-friction simulation on tracks. Confirmed (PhET simulations are free; the page itself does not say so).
   - OpenStax Physics 9.3 and PhET Balancing Act were confirmed in the Brick Building review (#313). Unverified in this session: TeachEngineering, Crash Course Kids and 4-H STEM. All three are reused from live ladders.
3. **Originality.** Rung text is our own. Rungs 2 to 5 restate Mechanical Engineering's rung 5, 10 and 15 can-dos in chain-reaction terms. That is First Rungs' own text, reused on purpose so a mentor can sign both (the Coding Basics and Brick Building precedent). Nothing is copied from the contest or Exploratorium pages, and no merit badge title is used.
4. **Template.** Five named rungs with 4, 4, 5, 4 and 6 can-dos. Every rung has head, hands and heart. IDs use the rung order (`rube-goldberg-machines-<order>-<facet>-<n>`). Every can-do starts with "Can" and has a mentor check, and the required headings are present. Version is 1.0.0 and status is draft. `external_standard` is null, as an authored ladder needs.
5. **Calibration.** The dossier maps each Mechanical Engineering rung 5, 10 and 15 can-do to a rung here, and I checked every row against the parent on main. Field 5 is met by rungs 1 and 2, field 10 by rung 3, and field 15 by rungs 4 and 5. Under the cumulative ruling in `docs/reviews/brick-building.md`, `counts_toward: mechanical-engineering 15` holds on this ladder alone. The one exception is the field's rung 0 take-apart, and the scope discloses it. The rung 15 summary on the parent already names this ladder. Rung 20 (hand tools, a catapult and a graph of launches) is rightly out of reach. The steps are even: chain, fair test, levers and pulleys, gears and cranks, then a planned machine that does a job. All the materials are household objects, which suits wave two's focus on rungs 0 to 30. Neighbours agree: Simple Machines sits at 10, Brick Building at 15 and Catapults and Trebuchets at 20.
6. **Safety.** The draft covers:
   - choking on small parts, marbles and balloons (rungs 1 and 5);
   - low ramps with nothing heavy stacked above (rung 2);
   - small loads, never over anyone, hung from a point an adult has checked (rung 3, the parent's rung 10 pattern);
   - turning parts and an adult's stop call (rung 4, the parent's rung 0 can-do);
   - motors only from a set's own battery box, with loose lithium packs left to the rung 35 gate (rung 4);
   - no flame, aimed launcher, chemical reaction, mains device or loose lithium battery as a step (rung 5 and the scope);
   - filmed runs shared only through a parent-managed account (rung 5, the wave-two online pattern).

   No law is stated.
7. **Voice and trademark.** The ladder has no "kid" or "kids" in our own text ("Crash Course Kids" is a proper name), no hype, no Patrol Family words, no dates in plans, and no ages or percentages. "Rube Goldberg" appears only:
   - in the scope's trademark note;
   - as the cited contest, in its source entry and in one ways-to-learn entry labelled "cited as an example program, not an endorsement";
   - in the dossier;
   - in the catalog slug.

   The ladder name, rung titles, can-dos, summaries and icon title all say "Chain-Reaction Machines". The catalog display name is already "Chain-Reaction Machines".

## Findings, ranked
1. **The permanent id still carries the trademark (resolved later: renamed to `chain-reaction-machines` in 2.0.0).** The `rube-goldberg-machines` slug shows in the site URL and in every can-do ID. The contests page says written permission is needed to use the RUBE GOLDBERG trademark. The id is the catalog slug, and this PR may not change `catalog/` or `api/`. It is a slug, not our name, and the ladder never presents it as one. It is still the one place the mark is attached to First Rungs' own content. Recommendation for the consolidation pass or a ruling: rename the id to `chain-reaction-machines` while the ladder is a draft and its IDs are not ratified (catalog row, `api/_ladders.js`, folder, can-do IDs and the parent's text), or record a ruling that catalog slugs are exempt. The drafting thread should note this under "Follow-ups" in its batch file.
2. **Contest description overstated the live contest's task (fixed).** The source page confirms a yearly set task only for the online contest. The dossier, the `used_for` line and the rung 5 ways-to-learn title now say so.
3. **Stale branch references (fixed).** The dossier cited the Brick Building review and ladder "on branch `parallel-07/brick-building`". They are on main (#313) now.
4. **The trademark note named no owner (fixed).** The scope now says the mark is a registered trademark of Rube Goldberg Inc., as the source page states.

## Fixes made
- `ladder.yaml`: scope trademark sentence; contests source `used_for`.
- `rungs/machine-that-does-a-job.md`: contests ways-to-learn title.
- `docs/dossiers/rube-goldberg-machines.md`: trademark wording, contest description, and the Brick Building references now point to main (#313).

## Safety Gate
I agree with the drafter: no Safety Gate. The hazards are choking on small parts, light loads falling, turning parts and online sharing. Each is handled with a plain note, an adult check or the approved online pattern. Lithium packs stay behind the existing rung 35 gate on Robotics and Mechanical Engineering.
