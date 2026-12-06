// Who masters each field: the O*NET aggregation and check 10 (habits that grow, never fixed gifts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { careerTraits, fieldTraits, rankStyles, run, parseCsv, newestRelease, onetFiles, styleBaseline, distinctiveStyles } from '../tools/who-masters.mjs';
import { runChecks, fixedTraitProblems, missingWhoMastersMessage } from '../tools/check.mjs';
import { mkTmp } from './tmpdir.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ONET = path.join(HERE, 'fixtures', 'onet', '30.3');
const root = path.resolve(HERE, '..');

test('career traits: styles ranked by impact, distinctiveness breaks ties', () => {
  const c = careerTraits(ONET);
  assert.equal(c.get('11-1111.00').title, 'Alpha Workers');
  assert.deepEqual(rankStyles(c.get('11-1111.00').styles, c.get('11-1111.00').distinct).map(([n]) => n), ['Attention to Detail', 'Perseverance', 'Innovation']);
  // Beta: Perseverance and Innovation tie at 2.0; Innovation is ranked more distinctive (1 vs 2).
  assert.deepEqual(rankStyles(c.get('22-2222.00').styles, c.get('22-2222.00').distinct).map(([n]) => n), ['Innovation', 'Perseverance', 'Attention to Detail']);
  assert.equal(c.get('11-1111.00').interests.R, 7);
  assert.equal(c.get('22-2222.00').values.Independence, 6);
});

test('field traits: averaged over careers with data, careers without data left out', () => {
  const t = fieldTraits(['11-1111.00', '22-2222.00', '33-3333.00'], careerTraits(ONET));
  assert.deepEqual(t.used, ['11-1111.00', '22-2222.00']);
  // Perseverance and Attention to Detail both average 2.0; Perseverance is distinctive in one career, Attention in one: name order.
  assert.deepEqual(t.styles.map((s) => [s.name, s.v]), [['Attention to Detail', 2], ['Perseverance', 2], ['Innovation', 1.5]]);
  assert.equal(t.styles[0].id, '1.D.3.b');
  assert.equal(t.interests.R, 6);
  assert.deepEqual(t.values.slice(0, 2).map((v) => v.name), ['Independence', 'Achievement']);
  assert.equal(fieldTraits(['33-3333.00'], careerTraits(ONET)), null);
});

test('run() writes field-traits.csv and career-traits.csv with a release column', () => {
  const dir = mkTmp('firstrungs-wm-');
  fs.mkdirSync(path.join(dir, 'catalog'));
  fs.writeFileSync(path.join(dir, 'catalog', 'catalog.csv'), 'id,name,size,onet_codes\nalpha,Alpha,field,11-1111.00;22-2222.00\nlonely,Lonely,field,\nbit,Bit,skill,11-1111.00\n');
  run({ onetDir: ONET, root_: dir });
  const fields = parseCsv(fs.readFileSync(path.join(dir, 'catalog', 'field-traits.csv'), 'utf8'));
  assert.deepEqual(fields.map((r) => r.id), ['alpha', 'lonely']);
  assert.equal(fields[0].onet_release, '30.3');
  assert.equal(fields[0].values_release, '30.2');
  assert.match(fields[0].values, /^Independence:/);
  assert.match(fields[0].styles, /^1\.D\.3\.b Attention to Detail:2;/);
  assert.match(fields[1].note, /authored/);
  const careers = parseCsv(fs.readFileSync(path.join(dir, 'catalog', 'career-traits.csv'), 'utf8'));
  assert.equal(careers.find((r) => r.onet_soc === '22-2222.00').styles.split(';')[0], 'Innovation');
});

test('distinctive: field mean minus the all-occupation mean, positive lifts only, each occupation counted once', () => {
  const careers = careerTraits(ONET);
  // Gamma (33-3333.00) has no Work Styles data and is not part of the baseline; Alpha and Beta count once each.
  assert.deepEqual(styleBaseline(careers), { 'Attention to Detail': 2, Perseverance: 2, Innovation: 1.5 });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'firstrungs-wm-'));
  fs.mkdirSync(path.join(dir, 'catalog'));
  fs.writeFileSync(path.join(dir, 'catalog', 'catalog.csv'), 'id,name,size,onet_codes\n'
    + 'alpha,Alpha,field,11-1111.00;33-3333.00\nbeta,Beta,field,22-2222.00\nboth,Both,field,11-1111.00;22-2222.00\nlonely,Lonely,field,\n');
  const { fieldRows } = run({ onetDir: ONET, root_: dir });
  const csv = parseCsv(fs.readFileSync(path.join(dir, 'catalog', 'field-traits.csv'), 'utf8'));
  const by = Object.fromEntries(csv.map((r) => [r.id, r]));
  assert.deepEqual(Object.keys(csv[0]), ['id', 'onet_release', 'values_release', 'careers', 'styles', 'distinctive', 'interests', 'values', 'note']);
  // Alpha: Attention 2.5 - 2.0 = +0.5; Perseverance 2.0 - 2.0 = 0 and Innovation 1.0 - 1.5 = -0.5 are left out. Gamma adds nothing.
  assert.equal(by.alpha.distinctive, '1.D.3.b Attention to Detail:+0.5');
  assert.equal(by.beta.distinctive, '1.D.1.a Innovation:+0.5');
  // A field made of every occupation sits exactly on the baseline: no style stands out.
  assert.equal(by.both.distinctive, '');
  assert.equal(by.lonely.distinctive, '');
  assert.equal(fieldRows.length, 4);
});

test('distinctive: lift from the unrounded mean, rounded once; at most five, largest first, then by name', () => {
  const s = (name, mean) => ({ name, id: name.toLowerCase(), v: Math.round(mean * 100) / 100, mean });
  // 1.6667 - 0.8338 = 0.8329 -> +0.83 (the rounded mean, 1.67, would give 0.84). 0.004 rounds to 0 and is left out.
  assert.deepEqual(distinctiveStyles([s('A', 1.6667), s('B', 1.004)], { A: 0.8338, B: 1 }).map((x) => [x.name, x.lift]), [['A', 0.83]]);
  const many = ['G', 'F', 'E', 'D', 'C', 'B', 'A'].map((n) => s(n, 2));
  const base = { A: 1, B: 1, C: 1.5, D: 1.5, E: 1.8, F: 1.9, G: 3 };
  assert.deepEqual(distinctiveStyles(many, base).map((x) => `${x.name}:+${x.lift}`), ['A:+1', 'B:+1', 'C:+0.5', 'D:+0.5', 'E:+0.2']);
});

test('O*NET releases: numeric order, 30.3 file names, Work Values read from the older release', () => {
  const dir = mkTmp('firstrungs-onet-');
  for (const r of ['30.2', '30.3', '30.10', 'notes']) fs.mkdirSync(path.join(dir, r));
  assert.equal(path.basename(newestRelease(dir)), '30.10');
  assert.equal(newestRelease(path.join(dir, 'missing')), null);
  const f = onetFiles(ONET);
  assert.equal(path.basename(f.interests), 'Career Interest Types.txt');
  assert.equal(f.valuesRelease, '30.2');
  // An older release keeps the old file names and its own Work Values.
  const old = path.join(dir, '30.2');
  fs.copyFileSync(path.join(ONET, 'Career Interest Types.txt'), path.join(old, 'Interests.txt'));
  fs.copyFileSync(path.join(ONET, '..', '30.2', 'Work Values.txt'), path.join(old, 'Work Values.txt'));
  assert.equal(path.basename(onetFiles(old).interests), 'Interests.txt');
  assert.equal(onetFiles(old).valuesRelease, '30.2');
  assert.equal(onetFiles(path.join(dir, '30.3')).values, path.join(old, 'Work Values.txt'));
});

test('check 10 flags fixed-gift wording and passes habit wording', () => {
  for (const s of ['Gifted learners do well.', 'It takes natural talent.', 'They are born leaders.', 'Innate patience helps.', 'A talent for numbers.',
    'Some are a natural at it.', 'Find what you were born to do.', 'They have a gift for numbers.', 'A child prodigy.']) {
    assert.ok(fixedTraitProblems(s).length, s);
  }
  for (const s of ['People who master it tend to check their work closely.', 'Patience grows with practice from rung 20.',
    'They read natural history and mix natural earth pigments.', 'Work in natural light.', 'Field notes on Natural Resources.']) {
    assert.deepEqual(fixedTraitProblems(s), [], s);
  }
});

test('check 10 fires on a who_masters block with fixed-gift wording, and on a skill ladder', () => {
  const dir = mkTmp('firstrungs-');
  fs.cpSync(path.join(HERE, 'fixtures', 'valid'), path.join(dir, 'ladders'), { recursive: true });
  const f = path.join(dir, 'ladders', 'example-field', 'ladder.yaml');
  const h = YAML.parse(fs.readFileSync(f, 'utf8'));
  h.who_masters.summary = 'Only gifted learners reach the top.';
  fs.writeFileSync(f, YAML.stringify(h));
  const s = path.join(dir, 'ladders', 'example-skill', 'ladder.yaml');
  const hs = YAML.parse(fs.readFileSync(s, 'utf8'));
  hs.who_masters = h.who_masters;
  fs.writeFileSync(s, YAML.stringify(hs));
  const { errors } = runChecks(path.join(dir, 'ladders'));
  assert.ok(errors.some((e) => e.check === 10 && /fixed-gift/.test(e.msg)));
  assert.ok(errors.some((e) => e.check === 10 && /field ladders only/.test(e.msg)));
});

test('schema rejects a who_masters block with too few habits', () => {
  const dir = mkTmp('firstrungs-');
  fs.cpSync(path.join(HERE, 'fixtures', 'valid'), path.join(dir, 'ladders'), { recursive: true });
  const f = path.join(dir, 'ladders', 'example-field', 'ladder.yaml');
  const h = YAML.parse(fs.readFileSync(f, 'utf8'));
  h.who_masters.habits = h.who_masters.habits.slice(0, 2);
  fs.writeFileSync(f, YAML.stringify(h));
  const { errors } = runChecks(path.join(dir, 'ladders'));
  assert.ok(errors.some((e) => e.check === 1 && /habits/.test(e.msg)));
});

test('catalog/work-styles.csv names all 21 O*NET work styles once', () => {
  const rows = parseCsv(fs.readFileSync(path.join(root, 'catalog', 'work-styles.csv'), 'utf8'));
  assert.equal(rows.length, 21);
  assert.equal(new Set(rows.map((r) => r.element_id)).size, 21);
  for (const r of rows) assert.ok(r.habit && r.grows_by && /^1\.D\.\d\.[a-z]$/.test(r.element_id), r.element_id);
});

test('check 10 fires when a field ladder has no who_masters block', () => {
  const dir = mkTmp('firstrungs-');
  fs.cpSync(path.join(HERE, 'fixtures', 'valid'), path.join(dir, 'ladders'), { recursive: true });
  const f = path.join(dir, 'ladders', 'example-field', 'ladder.yaml');
  const h = YAML.parse(fs.readFileSync(f, 'utf8'));
  delete h.who_masters;
  fs.writeFileSync(f, YAML.stringify(h));
  const { errors } = runChecks(path.join(dir, 'ladders'));
  const e = errors.find((x) => x.check === 10 && /needs who_masters/.test(x.msg));
  assert.ok(e, 'check 10 error for the missing block');
  assert.match(e.msg, /catalog\/field-traits\.csv/);
  assert.match(e.msg, /templates\/field-ladder\/ladder\.yaml/);
  assert.match(e.msg, /method: authored/, 'example-field has no careers row, so the message points to authored');
});

test('check 10 message for a missing block names the field\'s careers when the catalog has them', () => {
  const msg = missingWhoMastersMessage('wind-and-brass', true);
  assert.match(msg, /templates\/reference-ladder\/ladder\.yaml/);
  assert.match(msg, /onet_release: "31\.0", careers: \[27-2042\.00\]/);
});
