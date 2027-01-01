#!/usr/bin/env node
// Institutions our ladders point to: every institution that issues a credential a
// ladder lists (ladder.yaml credential_crosswalk and each rung's front matter
// `credentials`), ranked by how many distinct credentials we point to.
//
//   node tools/institutions.mjs            prints the table and any issuer not yet matched
//   node tools/institutions.mjs --json     machine-readable output
//
// Credentials are counted by their record in catalog/credentials.csv
// (tools/credentials.mjs), so one credential listed on three ladders counts once.
// Reference standards' levels (external_standard level_mapping) are levels, not
// credentials, and are left out.
//
// Issuer strings are matched to a row of catalog/institutions.csv by name or
// alias: first the whole string, then with parentheticals and tails such as
// ", one example of many accredited programs" removed, then each part split on
// ";". An alias may sit on more than one row ("ACES, The Society for Editing,
// and the Poynter Institute" credits both). Issuers that name no single
// institution ("Accredited universities", "Each state") match nothing and are
// listed as unmatched.
//
// An institution's ID is permanent, because /credentials/v1/ publishes it. To merge two rows, keep both
// and put the other's ID in replaced_by: every name and alias of the old row then counts for the new one.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { credentialGroups } from './credentials.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const CSV_COLUMNS = ['id', 'name', 'aliases', 'url', 'founded', 'headquarters', 'type', 'source_url', 'verified', 'replaced_by'];

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let q = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i += 1; } else if (c === '"') q = false; else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i += 1;
      row.push(cell); cell = '';
      if (row.some((x) => x !== '')) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((x) => x !== '')) rows.push(row);
  const [head, ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), (r[i] ?? '').trim()])));
}

export function loadInstitutions(root = ROOT) {
  const file = path.join(root, 'catalog', 'institutions.csv');
  return parseCsv(fs.readFileSync(file, 'utf8')).map((r) => ({
    ...r,
    aliases: r.aliases ? r.aliases.split('|').map((a) => a.trim()).filter(Boolean) : [],
  }));
}

export const issuerKey = (s) => String(s ?? '').toLowerCase()
  .replace(/[‐-―]/g, '-').replace(/[‘’]/g, "'").replace(/\s+/g, ' ')
  .trim().replace(/[.\s]+$/, '').replace(/^the /, '');
const stripParens = (s) => s.replace(/\s*\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
const stripTail = (s) => s.replace(/,\s*(one example|two examples|on the recommendation|through |with each state|or another).*$/i, '').trim();

export function matcher(insts) {
  const byKey = new Map();
  const add = (k, id) => { const key = issuerKey(k); if (!key) return; if (!byKey.has(key)) byKey.set(key, new Set()); byKey.get(key).add(id); };
  for (const i of insts) { const id = i.replaced_by || i.id; add(i.name, id); i.aliases.forEach((a) => add(a, id)); }
  const look = (s) => byKey.get(issuerKey(s));
  return (issuer) => {
    if (!issuer) return [];
    const raw = String(issuer);
    for (const cand of [raw, stripParens(raw), stripTail(stripParens(raw))]) { const hit = look(cand); if (hit) return [...hit]; }
    const out = new Set();
    for (const part of stripParens(raw).split(';')) {
      const p = part.trim();
      const hit = look(p) || look(stripTail(p));
      if (hit) hit.forEach((x) => out.add(x));
    }
    return [...out];
  };
}

// The ranked table: one row per institution with at least one credential.
export function institutionTable(root = ROOT) {
  const insts = loadInstitutions(root);
  const byId = new Map(insts.map((i) => [i.id, i]));
  const match = matcher(insts);
  const groups = credentialGroups(root);
  const stats = new Map();
  const unmatched = new Map();
  let credentialCount = 0;
  for (const g of groups) {
    const credited = new Map(); // id -> Set(ladders)
    for (const x of g) {
      const ids = match(x.issuer);
      if (!ids.length) { const k = String(x.issuer ?? '(no issuer)'); unmatched.set(k, (unmatched.get(k) || 0) + 1); }
      for (const id of ids) { if (!credited.has(id)) credited.set(id, new Set()); credited.get(id).add(x.ladder); }
    }
    if (credited.size) credentialCount += 1;
    for (const [id, lads] of credited) {
      if (!stats.has(id)) stats.set(id, { credentials: 0, ladders: new Set(), names: [] });
      const s = stats.get(id);
      s.credentials += 1;
      lads.forEach((l) => s.ladders.add(l));
      s.names.push(g.find((x) => x.source === 'crosswalk')?.credential || g[0].credential);
    }
  }
  const rows = [...stats].map(([id, s]) => ({
    ...byId.get(id), credentials: s.credentials, ladders: [...s.ladders].sort(), credentialNames: s.names.sort(),
  })).sort((a, b) => b.credentials - a.credentials || b.ladders.length - a.ladders.length || a.name.localeCompare(b.name));
  return { rows, credentialCount, unmatched: [...unmatched].sort((a, b) => b[1] - a[1]), all: insts };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const t = institutionTable();
  if (process.argv.includes('--json')) console.log(JSON.stringify(t, null, 2));
  else {
    t.rows.forEach((r, i) => console.log(`${String(i + 1).padStart(3)}  ${String(r.credentials).padStart(3)}  ${String(r.ladders.length).padStart(3)}  ${r.name}`));
    console.log(`\n${t.rows.length} institutions. Unmatched issuers (${t.unmatched.length}), naming no single institution or missing from catalog/institutions.csv:`);
    t.unmatched.forEach(([k, n]) => console.log(`  ${n}  ${k}`));
  }
}
