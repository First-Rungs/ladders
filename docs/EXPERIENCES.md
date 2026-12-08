# The experiences catalog

Status: Draft plan, 7 Dec 2026. Ruled by Jordan Clive, 7 Dec 2026: the catalog of real-world experiences comes under First Rungs, overseen by each field's Ladder Maintainers. Nothing is published yet; the work is queued as E1 to E5 in ops/QUEUE.md.

## Why it belongs in First Rungs

Many careers expect experience before a first job, and a young person often has to create that experience on their own. An **experience** is something a young person actually does in the world that builds toward the can-dos of a rung: trail work under a land manager, an oral-history interview with a grandparent, a day skiing every lift on a mountain, a first paid shift. Ladders say what mastery takes; experiences are ways to get there by doing. With an open catalog, any parent can help a child gain experience in any field without anyone's permission.

## Rules

1. **Not part of the standard.** No ladder, rung or can-do depends on an experience, and adopters may ignore the catalog. Experiences are licensed CC BY 4.0, like the ladders.
2. **First Rungs' own words.** In First Rungs they are called experiences (brand/VOICE.md keeps borrowed brand words out). Every entry is written fresh in First Rungs' voice. Nothing is copied from merit badge pamphlets or any other copyrighted source; sources are cited and linked.
3. **Linked to rungs.** Each experience names the ladder, rung and can-do IDs it builds toward, and the phase of the mastery arc it suits (docs/MASTERY-ARC.md): Explore, Narrow or Commit.
4. **Safety Gates apply.** An experience that touches a gated can-do carries that gate's text and never weakens it.
5. **No data about children.** The catalog describes experiences; it never records who did them. Records stay with the family, as with Mentor Checks.
6. **Maintained like ladders.** Each field's Ladder Maintainers review and keep current the experiences linked to their ladders, under CONTRIBUTING.md. Facts that drift (permits, seasons, closures, program dates) carry a source and a last-checked date, and are re-checked on a schedule.

## Data model (draft for E1)

One file per experience, `experiences/<id>.yaml`:

```yaml
id: adopt-a-trail-section            # stable, like can-do IDs
name: Adopt a trail section
summary: One or two sentences on what the young person does.
builds_toward:                       # at least one
  - {ladder: wilderness-skills, rung: 40, can_dos: [wilderness-skills-40-hands-2]}
arc_phase: [explore, narrow]         # explore | narrow | commit
setting: outdoors                    # outdoors | home | community | workplace | online
group: [family, group]               # solo | family | group
time: {from_hours: 4, to_hours: 40}  # honest range
season: any                          # or a list of months
cost: low                            # free | low | medium | high
steps: [Find the land manager's program, Sign the agreement, Learn the work, Keep the section through the year]
safety: [wilderness-skills-40-hands-2]   # gated can-dos it touches; gate text shown from the ladder
sources: [{title: ..., url: ...}]
facts_checked: 2026-12-07            # for anything that can drift
status: draft
```

## The first import

The founder built a catalog of about 2,060 experiences (179 source files) before First Rungs existed. It becomes the starting point.

**Before the import:** a written grant from the catalog's owner contributing it to First Rungs under CC BY 4.0, so it is not later assigned to any company. Each entry is then rewritten, not copied: First Rungs' voice, linked to rungs, facts re-checked, anything derived from copyrighted program material rewritten from first principles or dropped.

**Order:** a pilot batch of 20 (E2) in the fields with the most finished ladders (Skiing, Snowboarding, Wilderness Skills, Family History, Reading), independently reviewed; then batches through the Ladder Factory schedule, field by field, highest demand first.

**Scheduled checks:** the park freshness and park opportunity checks and the twice-yearly merit badge change check now serve this catalog. They keep running as they are until the import reaches those entries, then they read and report against `experiences/`.
