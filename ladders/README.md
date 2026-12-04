# Ladders

One folder per ladder. The folder name is the ladder's permanent ID (lowercase, words joined by hyphens).

```
ladders/
  <ladder-id>/
    ladder.yaml          the ladder header: name, kind, size, status, version, scope, rungs, sources
    rungs/
      000.md 010.md ... 100.md    field ladders: one file per rung, three-digit number
                                  (finer rungs too, for example 035.md)
      <rung-slug>.md              skill ladders: one file per named rung (3 to 5)
    CHANGELOG.md         what changed in each version
```

Each rung file is Markdown with YAML front matter. The front matter holds the rung number (or slug and order), title, can-dos, prerequisites, next steps, safety notes, credentials and ways to learn. The body has four headings: **Summary**, **What it looks like**, **Evidence**, **Not yet**.

Can-do IDs look like `<ladder>-<rung>-<facet>-<n>`, with the rung written as at least two digits: `leadership-05-head-1`, `leadership-50-hands-2`, `leadership-100-heart-1`. Skill ladders use the rung's order (1–5) in place of the number: `skiing-2-hands-1`.

Reference ladders need only `ladder.yaml` with `external_standard`: one standard, or a list of every major standard in the field mapped side by side. Level names and links only, never the publisher's descriptions. Rung files are optional for them, need a **Summary**, and never carry can-dos. Example: [`mandarin-chinese`](mandarin-chinese/).

Start from a copy of a folder in [`templates/`](../templates/). The exact rules are in [`schema/`](../schema/) and are enforced by `npm run check`.
