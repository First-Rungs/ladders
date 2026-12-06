#!/usr/bin/env node
// Builds catalog/automation-exposure.csv: an automation exposure band for every
// O*NET-SOC occupation (catalog/onet-occupations.csv) and every career First
// Rungs lists (catalog/careers.csv), keyed by O*NET-SOC code.
//
// Method: docs/AUTOMATION-EXPOSURE.md. Sources are downloaded from their
// publishers each run and are not stored in this repository; only the derived
// bands are.
//
//   node tools/automation-exposure.mjs              download sources, write CSV
//   node tools/automation-exposure.mjs --from DIR   read sources already in DIR
//   node tools/automation-exposure.mjs --check      fail if the CSV is out of date
//
// DIR holds occ_level.csv, ai_applicability_scores.csv and
// robot_exposure_occupations.csv.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CAREERS = join(ROOT, 'catalog/careers.csv');
const OCCUPATIONS = join(ROOT, 'catalog/onet-occupations.csv');
const OUT = join(ROOT, 'catalog/automation-exposure.csv');

export const METHOD_VERSION = 'ae1';

export const SOURCES = {
  eloundou: {
    file: 'occ_level.csv',
    url: 'https://raw.githubusercontent.com/openai/GPTs-are-GPTs/main/data/occ_level.csv',
  },
  microsoft: {
    file: 'ai_applicability_scores.csv',
    url: 'https://raw.githubusercontent.com/microsoft/working-with-ai/main/ai_applicability_scores.csv',
  },
  robots: {
    file: 'robot_exposure_occupations.csv',
    url: 'https://huggingface.co/datasets/Anthropic/EconomicIndex/resolve/main/robot_exposure/robot_exposure_occupations.csv',
  },
};

// Band cut points. AI: share of other occupations scored lower (percentile, 0-100),
// averaged over the two AI sources. Robots: the 0-3 robot exposure index, where
// 1 means robots can do the work in purpose-built settings and 2 in ordinary
// structured workplaces.
export const CUTS = {
  ai: { higher: 67, some: 33 },
  robots: { higher: 1.0, some: 0.4 },
};

export const BANDS = ['lower', 'some', 'higher'];

export function parseCsv(text) {
  text = text.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), r[i]])));
}

const six = (code) => code.slice(0, 7);

// Microsoft rates some occupations under a broader SOC 2018 code. Codes ending
// in 0 cover several detailed occupations; two O*NET codes moved in SOC 2018.
export const BROAD = { '21-1014': '21-1018', '25-9042': '25-9045' };

// Percentile rank (0-100) of each value among all values: the share scored lower,
// with ties counted half.
export function percentiles(map) {
  const vals = [...map.values()].sort((a, b) => a - b);
  const n = vals.length;
  const out = new Map();
  for (const [k, v] of map) {
    let lo = 0, hi = n;
    while (lo < hi) { const m = (lo + hi) >> 1; if (vals[m] < v) lo = m + 1; else hi = m; }
    let eq = lo; while (eq < n && vals[eq] === v) eq++;
    out.set(k, (100 * (lo + (eq - lo) / 2)) / n);
  }
  return out;
}

// Look up an 8-digit O*NET-SOC code: exact, then the .00 parent, then the mean
// of the 6-digit SOC group, then a broader SOC code. Returns [value, how].
export function lookup(byCode, code) {
  if (byCode.has(code)) return [byCode.get(code), 'exact'];
  const parent = `${six(code)}.00`;
  if (byCode.has(parent)) return [byCode.get(parent), 'parent'];
  const sib = [...byCode].filter(([k]) => six(k) === six(code)).map(([, v]) => v);
  if (sib.length) return [sib.reduce((a, b) => a + b, 0) / sib.length, 'soc-group'];
  const broad = BROAD[six(code)] ?? `${code.slice(0, 6)}0`;
  if (byCode.has(`${broad}.00`)) return [byCode.get(`${broad}.00`), 'broad'];
  return [null, 'missing'];
}

export function band(value, cuts) {
  if (value == null) return '';
  if (value >= cuts.higher) return 'higher';
  if (value >= cuts.some) return 'some';
  return 'lower';
}

export function overall(ai, robots) {
  const r = (b) => BANDS.indexOf(b);
  if (!ai && !robots) return '';
  if (!ai) return robots;
  if (!robots) return ai;
  return BANDS[Math.max(r(ai), r(robots))];
}

// Which kind of automation drives the overall band: ai, robots, both or neither.
export function driver(ai, robots, all) {
  if (all === 'lower') return 'neither';
  const a = ai === all, r = robots === all;
  return a && r ? 'both' : a ? 'ai' : 'robots';
}

function scores(rows, codeCol, valCol, name, keyFn = (c) => c) {
  const out = new Map();
  for (const r of rows) {
    const code = (r[codeCol] ?? '').trim();
    const raw = (r[valCol] ?? '').trim();
    const v = Number(raw);
    if (!/^\d\d-\d{4}(\.\d\d)?$/.test(code) || raw === '' || !Number.isFinite(v)) {
      throw new Error(`${name}: bad row ${JSON.stringify(r)} (expected columns ${codeCol}, ${valCol})`);
    }
    out.set(keyFn(code), v);
  }
  if (!out.size) throw new Error(`${name}: no rows`);
  return out;
}

export function compute(sources, careers) {
  const elo = scores(sources.eloundou, 'O*NET-SOC Code', 'dv_rating_beta', 'GPTs are GPTs');
  // Microsoft scores are by 6-digit SOC 2018; key them as XX-XXXX.00.
  const ms = scores(sources.microsoft, 'SOC Code', 'ai_applicability_score', 'Working with AI', (c) => `${c}.00`);
  const rob = scores(sources.robots, 'onetsoc_code', 'robot_exposure_index', 'Robot exposure');
  const eloP = percentiles(elo), msP = percentiles(ms);

  return careers.map(({ onet_soc, title }) => {
    const [e, eHow] = lookup(eloP, onet_soc);
    const [m, mHow] = lookup(msP, onet_soc);
    const [rbRaw, rHow] = lookup(rob, onet_soc);
    const rb = rbRaw == null ? null : Math.round(rbRaw * 100) / 100;
    const aiVals = [e, m].filter((v) => v != null);
    // Round before banding so the published percentile always matches its band.
    const ai = aiVals.length ? Math.round(aiVals.reduce((a, b) => a + b, 0) / aiVals.length) : null;
    const aiBand = band(ai, CUTS.ai);
    const robotBand = band(rb, CUTS.robots);
    const all = overall(aiBand, robotBand) || 'unrated';
    // Flag when the two AI sources disagree by more than a third of the range.
    const split = e != null && m != null && Math.abs(e - m) > 33;
    const notes = [];
    if (split) notes.push('ai-sources-differ');
    const how = { eHow, mHow, rHow };
    for (const [k, v] of Object.entries(how)) if (v !== 'exact') notes.push(`${k.slice(0, 1)}:${v}`);
    return {
      onet_soc, title,
      ai_percentile: ai == null ? '' : String(ai),
      robot_index: rb == null ? '' : rb.toFixed(2),
      ai_band: aiBand, robot_band: robotBand, overall_band: all,
      driver: all === 'unrated' ? '' : driver(aiBand, robotBand, all),
      flags: notes.join(' '),
    };
  });
}

const COLS = ['onet_soc', 'title', 'ai_percentile', 'robot_index', 'ai_band', 'robot_band', 'overall_band', 'driver', 'flags'];
const q = (v) => (/[",\n]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : v);
export const toCsv = (rows) => [COLS.join(','), ...rows.map((r) => COLS.map((c) => q(r[c] ?? '')).join(','))].join('\n') + '\n';

async function load(from) {
  const out = {};
  for (const [k, s] of Object.entries(SOURCES)) {
    let text;
    if (from) text = readFileSync(join(from, s.file), 'utf8');
    else {
      const res = await fetch(s.url);
      if (!res.ok) throw new Error(`${s.url}: HTTP ${res.status}`);
      text = await res.text();
    }
    out[k] = parseCsv(text);
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const fromIdx = args.indexOf('--from');
  const from = fromIdx >= 0 ? args[fromIdx + 1] : null;
  // Every O*NET occupation, plus any listed career not in that list, sorted by code.
  const byCode = new Map();
  for (const f of [OCCUPATIONS, CAREERS]) {
    for (const r of parseCsv(readFileSync(f, 'utf8'))) if (!byCode.has(r.onet_soc)) byCode.set(r.onet_soc, r);
  }
  const careers = [...byCode.values()].sort((a, b) => a.onet_soc.localeCompare(b.onet_soc));
  const rows = compute(await load(from), careers);
  const csv = toCsv(rows);
  if (args.includes('--check')) {
    if (!existsSync(OUT) || readFileSync(OUT, 'utf8') !== csv) {
      console.error('catalog/automation-exposure.csv is out of date. Run node tools/automation-exposure.mjs');
      process.exit(1);
    }
    console.log('automation-exposure.csv is up to date');
  } else {
    writeFileSync(OUT, csv);
    const count = (k, v) => rows.filter((r) => r[k] === v).length;
    console.log(`${rows.length} occupations. overall: ${BANDS.map((b) => `${b} ${count('overall_band', b)}`).join(', ')}, unrated ${count('overall_band', 'unrated')}`);
    console.log(`ai: ${BANDS.map((b) => `${b} ${count('ai_band', b)}`).join(', ')}; robots: ${BANDS.map((b) => `${b} ${count('robot_band', b)}`).join(', ')}`);
  }
}
