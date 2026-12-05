# Review: Insects and Their Lives 1.0.0 (skill ladder, `insect-study`)

Reviewed by the Independent Review (did not write the draft). Working tree, uncommitted.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (92 ladders, all pass), `node site/build.mjs` (92 ladders, 840 rung pages) all pass before and after the fixes. `npm run calibration` raises no flag for this ladder.
2. **Sources (7 fetches).** OSU Extension, Collecting insects: confirmed (ethyl acetate or nail polish remover jars, dizziness from fumes, label POISON and keep out of reach of children, freezing in a sealed bag for an hour or two as the alternative, permission first, a permit needed in national parks and federal facilities). LSU AgCenter 4-H collection page: confirmed (4-H members make ethyl acetate plaster jars; labels with where, when and by whom; grouped by order). Monarch Larva Monitoring Project: confirmed (Monarch Joint Venture, developed at the University of Minnesota, trained volunteers, data portal, activities and datasheets). Monarch Watch: confirmed (tagging, rearing at home or in class, Waystations; University of Kansas only through its ku.edu address, as the dossier says). Xerces Society community science: confirmed for bumble bees, fireflies and monarchs; dragonflies only through Odonata Central, which Xerces lists but does not run (fixed). 4-H STEM: loads, but names no entomology (fixed). Scouting America Insect Study page: opened for the originality check. Unverified: iNaturalist and OpenStax Concepts of Biology (both opened for live ladders, not reopened here).
3. **Originality.** Can-dos, summaries and bodies are First Rungs' own wording. One mentor check (rung 2) used the badge's butterfly-and-grasshopper pairing for comparing life cycles; changed to a ladybird and a cricket. The ladder and rung names do not use the merit badge title. No requirement text copied.
4. **Template and rules.** 4 named rungs, 21 can-dos (4, 5, 5, 6). Head, hands and heart on every rung; every can-do starts with "Can", is yes/no observable and has a mentor check. IDs use the rung order (`insect-study-4-hands-3`). "The learner" throughout; no ages, points, percentages, "kid(s)", Patrol Family idiom, hype, dates or company or family-app references. Ways to learn have 3+ kinds on every rung.
5. **Calibration.** Same shape as Birding (four rungs, top counts toward Ecology 20, merit badge at rung 4). Credential placement consistent with Biology 30.
6. **Safety.** See below. No hazardous instructions anywhere: the killing jar is named only to say it is not made or used at home.
7. **Icon.** A beetle seen from above, green midline marking the wing split; ink line, one accent, `<title>` set, padding right. Reads at 24 px (contact sheet rendered). Not confusable with Biology (magnifier and leaf), Ecology (owl), Birding or any other icon in `icons/`.
8. **Automation check.** Sound: an app's photo suggestion is always checked against a guide or key (rung 2), orders in the collection are confirmed (rung 3), and unconfirmed insects are left out or flagged in submitted records (rung 4).

## Points checked hardest
- **Biology 30, every can-do: fully met.** `-30-head-1` (sun's energy through a food web, decomposers return matter to soil) → `insect-study-4-head-1`, which asks for both explicitly and its mentor check asks for both. `-30-head-2` (changed, measured, kept the same, why repeats matter) → `insect-study-4-hands-3`, which names all four. `-30-hands-1` (fair test on living things with repeats, table and graph) → `insect-study-4-hands-3` (mealworms damp or dry, Biology's own pill-bug test in insect form). `-30-hands-2` (careful observations to a community science project scientists use) → `insect-study-4-hands-2`. `-30-heart-1` (a test that does not hurt the animals; return them safely) → `insect-study-4-heart-1`, last clause, with the mentor check asking how test insects were treated during and after. Biology 30's safety lines (invertebrates only at home; no culturing) hold: home tests use mealworms. Biology 20's life cycles are covered at rung 2. Biology 35 (lab gate) is correctly not claimed.
- **Ecology and Wildlife Biology 20, every can-do: fully met for insects.** head-1 (habitat needs, food web) → 4-head-1; head-2 (seasons: migration, hibernation, breeding, metamorphosis) → 4-head-2 with winter-and-summer expectations; hands-1 (range of local species in the field with a field guide; date, place, habitat) → 4-hands-1, which adds order and count; hands-2 (checked observations to community science) → 4-hands-2; heart-1 (distance, quiet, nests and burrows left alone, back away at stress) → 4-heart-1. Ecology 25 (two habitats compared fairly, plants, invasive species, second group) is not met, so 20 is right.
- **Safety Gate, rung 3 collecting and killing specimens: agree with option (a).** Photographs as the default; specimens only where allowed, of common unprotected species, with a parent; killing by freezing only at home; no chemical jar made or used at home while a minor; in a 4-H, school or museum program the adult leader prepares and handles any jar. This follows the Chemistry 25 / Biology 35 pattern (hazardous chemicals stay with trained adults in a supervised setting) and is stricter than the 4-H page, which has members make jars themselves, in line with OSU's warnings about fumes and children. Option (b) (photographs only) would cut off the 4-H and school collections where many learners begin; option (c) is stricter than the established lab pattern needs. The gate sits on the right can-do (3-hands-1), with stinging species, allergy and collecting permission on their own can-dos.

## Findings, ranked
1. **Rung 1 ways-to-learn title overclaimed (fixed).** "4-H STEM projects, including entomology": the page names no entomology. Retitled to "4-H STEM programs, through local clubs and schools (4-H)". A dedicated 4-H entomology page would be a better link in a later version.
2. **Xerces source note overclaimed dragonflies (fixed).** The Society runs bumble bee, firefly and western monarch projects; dragonflies appear only through Odonata Central, which it lists. `used_for` and the dossier now say so.
3. **Mentor check echoed the merit badge's pairing (fixed).** Rung 2 head-1 check now uses a ladybird and a cricket.
4. **Safety Gate needs Jordan (open, for the Coordinator).** This review did not edit `ops/FOR-JORDAN.md` (outside this ladder's files); the gate and its options are in the dossier ready to copy.
5. **Icon pairing not yet in `brand/ICON-MAP.csv` (open, for the Coordinator).** Add `insect-study,insect-study`.
6. **Minor, not changed.** Rung 4 heart-1 bundles field conduct with test-animal care; both are observable and the bundle is what carries Biology 30 heart-1. Rung 4 has six can-dos, the maximum.

## Fixes made
- `ladders/insect-study/rungs/first-insects.md`: 4-H STEM link title.
- `ladders/insect-study/rungs/orders-and-life-cycles.md`: head-1 mentor check.
- `ladders/insect-study/ladder.yaml`: Xerces `used_for`.
- `docs/dossiers/insect-study.md`: Xerces and 4-H STEM notes.

## Ready to merge
Yes, as a Draft, once the Coordinator adds the Safety Gate to `ops/FOR-JORDAN.md` and the icon row to `brand/ICON-MAP.csv`. Gates are ratified with the ladder, so the gate does not block merging a draft.
