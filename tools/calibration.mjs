#!/usr/bin/env node
// First Rungs calibration report: do shared credentials and programs sit at
// consistent rungs across ladders?
//
//   npm run calibration                       reports on ./ladders
//   node tools/calibration.mjs path/to/ladders
//   node tools/calibration.mjs --json         machine-readable output
//
// Reads every ladder.yaml (credential_crosswalk, external_standard level_mapping)
// and every rung's front matter (credentials), groups listings of the same
// credential (same URL, or same name once parentheticals and issuer tags are
// stripped), and lists:
//   - drift: one credential placed at different rung levels on different ladders
//   - explained: a difference that a "Calibration" note accounts for
//   - within one ladder (informational): one credential listed on several rungs
// Skill ladders have no 0-100 rungs, so a credential on a skill ladder is
// placed at that ladder's counts_toward rung(s) instead; it is drift when the
// field ladder it counts toward places the same credential higher (finishing
// the skill ladder would then be worth less than one credential it lists).
//
// A URL only joins listings when no ladder uses it for two differently named
// credentials (one page for a whole program family is not an identity), when it
// has a path (a home page is not an identity), and when one name's words all
// appear in the other's (so "Cooking 101" and "Cooking 201" never join).
//
// A difference is reported as "explained" (not drift) when every ladder but one
// carries a crosswalk note for it starting "Calibration" (then a comma or
// colon) that says why the credential signals different depth in that field.
//
// Report only: always exits 0. It is not one of the automatic checks.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import matter from 'gray-matter';

const listDirs = (root) => (fs.existsSync(root)
  ? fs.readdirSync(root, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('.') && !d.name.startsWith('_'))
    .map((d) => path.join(root, d.name)).sort()
  : []);

export function normUrl(u) {
  if (typeof u !== 'string' || !u) return null;
  return u.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/[#?].*$/, '').replace(/\/+$/, '');
}

export function normName(n) {
  if (typeof n !== 'string' || !n) return null;
  return n.toLowerCase()
    .replace(/\([^)]*\)/g, ' ')                         // parentheticals
    .replace(/,?\s*(scouts bsa|scouting america|boy scouts of america)\b/g, ' ')
    .replace(/,\s*(score|exam score) of .*$/, ' ')       // "AP X, score of 4 or 5"
    .replace(/\bexam\b/g, ' ')
    .replace(/[^a-z0-9&+]+/g, ' ')
    .trim().split(' ').filter((w) => w && !['the', 'a', 'an', 'of'].includes(w))
    .sort().join(' ');                                    // word order does not matter
}

// URLs that name a whole program family, not one credential: never group on these.
const GENERIC_URL = /^(scouting\.org|scouting\.org\/merit-badges|apstudents\.collegeboard\.org|4-h\.org|redcross\.org)$/;

function readLadders(root) {
  const out = [];
  for (const dir of listDirs(root)) {
    const hp = path.join(dir, 'ladder.yaml');
    if (!fs.existsSync(hp)) continue;
    let header;
    try { header = YAML.parse(fs.readFileSync(hp, 'utf8')); } catch { continue; }
    if (!header || typeof header !== 'object') continue;
    const rungs = [];
    const rd = path.join(dir, 'rungs');
    if (fs.existsSync(rd)) {
      for (const f of fs.readdirSync(rd).filter((f) => f.endsWith('.md')).sort()) {
        try { rungs.push({ name: f, data: matter(fs.readFileSync(path.join(rd, f), 'utf8')).data || {} }); } catch { /* skip */ }
      }
    }
    out.push({ id: header.id || path.basename(dir), header, rungs });
  }
  return out;
}

// Every listing of a credential, with where it places a learner on a field ladder.
export function collectListings(root) {
  const listings = [];
  for (const l of readLadders(root)) {
    const h = l.header;
    const isSkill = h.size === 'skill';
    const counts = Array.isArray(h.counts_toward) ? h.counts_toward.filter((c) => c && c.ladder != null) : [];
    const placementsFor = (rung) => (isSkill
      ? counts.map((c) => ({ ladder: c.ladder, rung: Number(c.rung) }))
      : (Number.isFinite(Number(rung)) ? [{ ladder: l.id, rung: Number(rung) }] : []));
    const push = (src, c, rung, where) => {
      if (!c || !c.credential) return;
      listings.push({
        ladder: l.id, size: isSkill ? 'skill' : 'field', source: src, where,
        credential: c.credential, issuer: c.issuer ?? null, url: c.url ?? null, note: c.note ?? null,
        rung, placements: placementsFor(rung),
      });
    };
    for (const c of Array.isArray(h.credential_crosswalk) ? h.credential_crosswalk : []) push('crosswalk', c, c.rung, 'ladder.yaml');
    const ext = h.external_standard ? (Array.isArray(h.external_standard) ? h.external_standard : [h.external_standard]) : [];
    for (const s of ext) {
      for (const m of Array.isArray(s?.level_mapping) ? s.level_mapping : []) {
        push('external', { credential: `${s.name} ${m.external_level}`, issuer: s.publisher, url: m.url || null, note: m.note }, m.rung, 'ladder.yaml external_standard');
      }
    }
    for (const r of l.rungs) {
      const d = r.data;
      const rung = isSkill ? (d.slug ?? d.order) : d.rung;
      for (const c of Array.isArray(d.credentials) ? d.credentials : []) push('rung', c, rung, `rungs/${r.name}`);
    }
  }
  return listings;
}

// Every word of a name, parentheticals kept: used to decide whether two listings
// that share a URL are the same credential named two ways.
export function nameWords(n) {
  if (typeof n !== 'string' || !n) return new Set();
  return new Set(n.toLowerCase().replace(/[^a-z0-9&+]+/g, ' ').trim().split(' ')
    .filter((w) => w && !['the', 'a', 'an', 'of', 'and', 'or'].includes(w)));
}
const subset = (a, b) => [...a].every((w) => b.has(w));
// Two names on one URL are the same credential only when every word of one is in
// the other ("TRUST completion certificate" and "The Recreational UAS Safety Test
// (TRUST) completion certificate"). "Cooking 101" and "Cooking 201", or "Sportsman
// class" and "Intermediate class", stay apart even on one shared page.
export function sameOnUrl(a, b) {
  const wa = nameWords(a); const wb = nameWords(b);
  return wa.size > 0 && wb.size > 0 && (subset(wa, wb) || subset(wb, wa));
}

export function groupListings(listings) {
  const parent = listings.map((_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const union = (a, b) => { parent[find(a)] = find(b); };
  // A URL identifies one credential only if, inside each ladder, every listing
  // that uses it has the same name. Shared program pages (one page for 4-H
  // Cooking 101 to 401, or for every pattern class) never merge listings.
  const urlNames = new Map(); // ladder|url -> Set(names)
  for (const x of listings) {
    const u = normUrl(x.url);
    if (!u) continue;
    const k = `${x.ladder}|${u}`;
    if (!urlNames.has(k)) urlNames.set(k, new Set());
    urlNames.get(k).add(normName(x.credential));
  }
  const ambiguous = new Set();
  for (const [k, names] of urlNames) if (names.size > 1) ambiguous.add(k.slice(k.indexOf('|') + 1));
  // Same normalised name: same credential.
  const seen = new Map();
  listings.forEach((x, i) => {
    const n = normName(x.credential);
    if (!n) return;
    if (seen.has(n)) union(i, seen.get(n)); else seen.set(n, i);
  });
  // Same specific URL: same credential only when the names are compatible
  // (checked pair by pair, so a shared page used by two ladders for two
  // different credentials never joins them). A bare domain (no path) is a
  // home page, not an identity.
  const byUrl = new Map();
  listings.forEach((x, i) => {
    const u = normUrl(x.url);
    if (!u || !u.includes('/') || GENERIC_URL.test(u) || ambiguous.has(u)) return;
    if (!byUrl.has(u)) byUrl.set(u, []);
    byUrl.get(u).push(i);
  });
  for (const idx of byUrl.values()) {
    for (let a = 0; a < idx.length; a += 1) {
      for (let b = a + 1; b < idx.length; b += 1) {
        if (sameOnUrl(listings[idx[a]].credential, listings[idx[b]].credential)) union(idx[a], idx[b]);
      }
    }
  }
  const groups = new Map();
  listings.forEach((x, i) => {
    const r = find(i);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r).push(x);
  });
  return [...groups.values()];
}

const isExplained = (x) => typeof x.note === 'string' && /^\s*calibration\b/i.test(x.note);
const fmt = (p) => `${p.ladder} ${p.rung}`;

export function analyse(root) {
  const groups = groupListings(collectListings(root));
  const drift = [];
  const explained = [];
  const internal = [];
  for (const g of groups) {
    const name = g.find((x) => x.source === 'crosswalk')?.credential || g[0].credential;
    // internal: a field ladder's crosswalk and its rung pages disagree
    const byLadder = new Map();
    for (const x of g) if (x.size === 'field' && x.source !== 'external') {
      if (!byLadder.has(x.ladder)) byLadder.set(x.ladder, new Set());
      byLadder.get(x.ladder).add(Number(x.rung));
    }
    for (const [lad, set] of byLadder) {
      if (set.size > 1) internal.push({ credential: name, ladder: lad, rungs: [...set].sort((a, b) => a - b) });
    }
    // cross-ladder
    const ladders = new Set(g.map((x) => x.ladder));
    if (ladders.size < 2) continue;
    // Field ladders: the rung each places it at (lowest crosswalk entry, else lowest rung page).
    const fieldAt = new Map();
    for (const x of g.filter((y) => y.size === 'field')) {
      const r = Number(x.rung);
      if (!Number.isFinite(r)) continue;
      const cur = fieldAt.get(x.ladder);
      const xc = x.source === 'crosswalk';
      const cc = cur && cur.source === 'crosswalk';
      // a crosswalk entry beats a rung page; otherwise the lower rung wins
      if (!cur || (xc && !cc) || (xc === cc && r < cur.rung)) fieldAt.set(x.ladder, { rung: r, source: x.source });
    }
    const lines = [];
    const fieldRungs = new Set([...fieldAt.values()].map((v) => v.rung));
    let differs = fieldRungs.size > 1;
    for (const [lad, v] of fieldAt) lines.push(`${lad} places it at ${v.rung}`);
    // Skill ladders: finishing the skill ladder is worth its counts_toward rung, so a
    // credential it lists must not sit higher than that on the same field ladder.
    const skillSeen = new Set();
    for (const x of g.filter((y) => y.size === 'skill')) {
      for (const p of x.placements) {
        const key = `${x.ladder}>${p.ladder}`;
        if (skillSeen.has(key)) continue;
        skillSeen.add(key);
        const f = fieldAt.get(p.ladder);
        const high = f && f.rung > p.rung;
        if (high) differs = true;
        lines.push(`${x.ladder} (skill) counts toward ${fmt(p)}${f ? (high ? `, below the ${f.rung} that ${p.ladder} gives it` : `, at or above the ${f.rung} that ${p.ladder} gives it`) : ''}`);
      }
    }
    if (!differs) continue;
    // explained if, on every ladder but one, a listing carries a Calibration note
    const perLadder = new Map();
    for (const x of g) {
      if (!perLadder.has(x.ladder)) perLadder.set(x.ladder, []);
      perLadder.get(x.ladder).push(x);
    }
    const unexplained = [...perLadder.entries()].filter(([, xs]) => !xs.some(isExplained)).map(([k]) => k);
    const entry = { credential: name, levels: lines, ladders: [...ladders].sort() };
    if (unexplained.length <= 1) explained.push(entry); else drift.push(entry);
  }
  return { drift, explained, internal, groups: groups.length };
}

function print(r, root) {
  const out = [];
  out.push(`First Rungs calibration: ${root} (${r.groups} distinct credentials/programs)`);
  out.push('');
  out.push(`Drift (${r.drift.length}): one credential at different rungs on different ladders`);
  for (const d of r.drift) {
    out.push(`  ! ${d.credential}`);
    for (const l of d.levels) out.push(`      ${l}`);
  }
  out.push('');
  out.push(`Explained (${r.explained.length}): different rungs, with a crosswalk note starting "Calibration" saying why`);
  for (const d of r.explained) out.push(`  ~ ${d.credential}: ${d.levels.join('; ')}`);
  out.push('');
  out.push(`Within one ladder (${r.internal.length}, informational): one credential listed on more than one rung; fine when a rung page says it covers part of that rung`);
  for (const d of r.internal) out.push(`  ! ${d.ladder}: ${d.credential} at ${d.rungs.join(' and ')}`);
  out.push('');
  out.push('Report only; this never fails a build.');
  return out.join('\n');
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = process.argv.slice(2);
  const json = args.includes('--json');
  const root = args.find((a) => !a.startsWith('--')) || 'ladders';
  const r = analyse(root);
  console.log(json ? JSON.stringify(r, null, 2) : print(r, root));
}
