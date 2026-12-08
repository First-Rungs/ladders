# Review: homepage hero slimmed (#898, brand/hero-slim-7dec)

Reviewer: independent review subagent, 7 Dec 2026. Ruling: Jordan Clive, 7 Dec 2026, 5:26 PM (not held).

## Result: pass

- **Hero matches the ruling word for word:** H1 "Get past the first rungs before the first job"; lede "Many entry-level jobs will be automated before your child grows up. Be their first career mentor: explore fields together, then find the expert who takes them to mastery."; buttons "Find the field that fits your child" and "Find a ladder"; note "Free. About five minutes. No names."; icon grid kept.
- **Removed from the hero:** stakes paragraph, "What was your child born to do?", descriptor block, the Mentor Checks / web-app paragraph and the three chips. Checked in the built `index.html`. Their unused constants and styles (`.stakes`, `.hero-q`, `.pchips`) are gone.
- **Moved, not lost:** the web-app paragraph is on /how-it-works/, with "(coming soon)" (site/app.json `publish: false`) and one "free" ("Free to use."). The chips are not duplicated there because the page already lists the same three pillars (Ladders, Mentor Checks, Portable records) with the same icons and links. The coordinator accepted this.
- **Unchanged:** footer lockup, share images, page title, og:title and og:description (kept as is, per the coordinator), and the visitor video. The "Why First Rungs" cards are unchanged here. Their 5:36 PM ruling ships separately on `brand/why-cards-7dec`.
- **Layout:** built locally and checked at 375 and 1100 px. There is no horizontal overflow on home or /how-it-works/. At 1100 the icon grid sits beside the copy, and the buttons share a row. At 375 the buttons stack, and the icon grid is hidden by the existing mobile rule (unchanged from main).
- **No Patrol Family wording** in the diff. The only match on the homepage is the existing adopter listing, which was already on main.
- **Checks:** CI `checks` green; `npm test` 347/347, `npm run check` passed, `node site/build.mjs` built (all run under the heavy-command lock).
- **Docs:** VOICE.md, launch-copy.md, DESIGN-RULES.md and PACKET.md record the change consistently.
