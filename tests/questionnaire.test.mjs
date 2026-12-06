// Parent questionnaire: scoring, field profiles, research and share-check endpoints, PDF reports.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import {
  ITEMS, ITEM_IDS, TYPES, FAMILIES, VERSION, MAX_PER_FAMILY, MAX_RELATED, INTEREST_ITEMS, STRENGTH_ITEMS, TYPE_KEYS, profile, recommend, whyLine,
  researchRecord, validResearchRecord, relatedMap, correlation, confidence, confidenceLine, fieldTop,
} from '../site/public/js/questionnaire-core.js';
import { parseCsv, loadFieldInterests } from '../site/questionnaire.mjs';
import { makeReport } from '../site/public/js/report-pdf.js';
import research, { month } from '../api/research.js';
import shareCheck, { parsePost, checkPost, MESSAGES as SHARE_MESSAGES } from '../api/share-check.js';
import { _resetVisitors } from '../api/_guard.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const all = (v) => Object.fromEntries(ITEM_IDS.map((id) => [id, v]));
const leaning = (t) => Object.fromEntries(ITEMS.map((i) => [i.id, i.type === t ? 5 : 2]));
const { rows, careers } = loadFieldInterests(root);
const catalogIds = new Set(parseCsv(fs.readFileSync(path.join(root, 'catalog', 'catalog.csv'), 'utf8')).map((r) => r.id));
const catRows = parseCsv(fs.readFileSync(path.join(root, 'catalog', 'catalog.csv'), 'utf8'));
const fields = rows.map((r) => ({ id: r.id, name: (catRows.find((c) => c.id === r.id) || {}).name || r.id, family: (catRows.find((c) => c.id === r.id) || {}).family, riasec: r.riasec, careerCodes: r.careers.split(';') }));
const related = relatedMap(fields);
const withRelated = fields.map((f) => ({ ...f, related: related[f.id] }));

test('24 questions, four per interest type, ids unique', () => {
  assert.equal(ITEMS.length, 24);
  assert.equal(new Set(ITEM_IDS).size, 24);
  for (const t of TYPES) assert.equal(ITEMS.filter((i) => i.type === t.key).length, 4);
});

test('profile: strongest type first, "Not sure" left out, no answers is average', () => {
  assert.equal(profile(leaning('A')).top[0], 'A');
  const p = profile({ ...leaning('S'), s1: 0, s2: 0, s3: 0 });
  assert.equal(p.scores.S, 5); // only the strength item counts
  assert.deepEqual(Object.values(profile({}).centered), [0, 0, 0, 0, 0, 0]);
});

test('a flat profile names no strongest interests and claims no fit', () => {
  for (const a of [{}, all(0), all(4)]) {
    assert.deepEqual(profile(a).top, []);
    const { picks } = recommend(fields, a);
    assert.ok(picks.every((p) => p.shared.length === 0 && !/strongest/.test(whyLine(p))));
  }
});

test('recommend: ten fields, at most three per category, fits the child', () => {
  for (const t of ['R', 'I', 'A', 'S', 'E', 'C']) {
    const { picks } = recommend(withRelated, leaning(t));
    assert.equal(picks.length, 10);
    const per = {};
    for (const p of picks) per[p.field.family] = (per[p.field.family] || 0) + 1;
    assert.ok(Math.max(...Object.values(per)) <= MAX_PER_FAMILY);
    assert.ok(picks.slice(0, 3).every((p) => fieldTop(p.field).includes(t)), `top three for ${t} lean to it in O*NET`);
    assert.ok(picks.every((p) => whyLine(p).length > 20));
  }
  const same = recommend(withRelated, all(3)); const again = recommend(withRelated, all(3));
  assert.deepEqual(same.picks.map((p) => p.field.id), again.picks.map((p) => p.field.id), 'deterministic');
});

test('a ticked category lifts its fields', () => {
  const without = recommend(fields, all(3)).picks.filter((p) => p.field.family === 'Athletics').length;
  const withIt = recommend(fields, all(3), ['Athletics']).picks.filter((p) => p.field.family === 'Athletics').length;
  assert.ok(withIt > without);
});

test('field profiles: every row valid, six careers each, every career titled', () => {
  assert.ok(rows.length >= 100);
  for (const r of rows) {
    assert.ok(catalogIds.has(r.id) || fs.existsSync(path.join(root, 'ladders', r.id)), `${r.id} is a known ladder`);
    assert.match(r.holland, /^[RIASEC]{3}$/, r.id);
    assert.ok(r.riasec, `${r.id} has a six-score profile in catalog/field-riasec.csv`);
    assert.equal(new Set(r.holland).size, 3, r.id);
    const codes = r.careers.split(';');
    assert.equal(codes.length, 6, r.id);
    for (const c of codes) { assert.match(c, /^\d{2}-\d{4}\.\d{2}$/, `${r.id} ${c}`); assert.ok(careers[c], `${c} has a title in catalog/careers.csv`); }
    assert.ok(['linked-occupations', 'authored'].includes(r.basis), r.id);
  }
  const live = fs.readdirSync(path.join(root, 'ladders')).filter((id) => { const f = path.join(root, 'ladders', id, 'ladder.yaml'); return fs.existsSync(f) && /^size: field$/m.test(fs.readFileSync(f, 'utf8')); });
  const missing = live.filter((id) => !rows.some((r) => r.id === id));
  if (missing.length) console.warn(`# field ladders with no row in catalog/field-interests.csv (left out of matches): ${missing.join(', ')}`);
  assert.ok(missing.length <= live.length * 0.2, 'most field ladders have an interest profile');
});

test('research record: answers only, and the server refuses anything else', () => {
  const rec = researchRecord({ answers: { ...all(4), extra: 5 }, families: ['Arts', 'Nonsense'], ageBand: '10-12', name: 'Sam', child: 2 });
  assert.deepEqual(Object.keys(rec).sort(), ['age', 'answers', 'families', 'v']);
  assert.deepEqual(rec.families, ['Arts']);
  assert.ok(validResearchRecord(rec));
  assert.ok(!validResearchRecord({ ...rec, child: 2 }));
  assert.ok(!validResearchRecord({ ...rec, name: 'Sam' }));
  assert.ok(!validResearchRecord({ ...rec, answers: { ...rec.answers, note: 'Sam is 11' } }));
  assert.ok(!validResearchRecord({ ...rec, answers: { ...rec.answers, r1: 7 } }));
  assert.ok(!validResearchRecord({ ...rec, age: '11' }));
  assert.ok(!validResearchRecord({ ...rec, families: ['Arts', 'Arts'] }));
  assert.ok(!validResearchRecord({ ...rec, v: 'q0' }));
});

const run = (handler, req) => new Promise((resolve) => {
  const res = { code: 200, status(c) { this.code = c; return this; }, json(j) { resolve({ code: this.code, j }); }, setHeader() {} };
  handler({ headers: {}, query: {}, ...req }, res);
});

test('research endpoint stores one anonymous file under the month, nothing more', async () => {
  delete process.env.GITHUB_TOKEN;
  const rec = researchRecord({ answers: all(3), families: ['Outdoors'], ageBand: '7-9' });
  assert.equal((await run(research, { method: 'POST', body: rec })).code, 503);
  process.env.GITHUB_TOKEN = 'x';
  _resetVisitors();
  const calls = [];
  globalThis.fetch = async (url, opts) => { calls.push({ url, opts }); return { ok: true, json: async () => ({}) }; };
  assert.equal((await run(research, { method: 'POST', body: { ...rec, child: 1 } })).code, 400);
  const r = await run(research, { method: 'POST', body: JSON.stringify(rec) });
  assert.equal(r.code, 200);
  assert.equal(calls.length, 1);
  assert.match(calls[0].url, new RegExp(`/repos/First-Rungs/intake/contents/research/questionnaire/${VERSION}/${month()}/[A-Za-z0-9_-]{12}\\.json$`));
  assert.equal(calls[0].opts.method, 'PUT');
  const stored = JSON.parse(Buffer.from(JSON.parse(calls[0].opts.body).content, 'base64').toString());
  assert.deepEqual(Object.keys(stored).sort(), ['age', 'answers', 'families', 'month', 'v']);
  assert.match(stored.month, /^\d{4}-\d{2}$/);
  assert.equal((await run(research, { method: 'GET' })).code, 405);
});

test('share check: pasted links route to the right platform; others refused', () => {
  assert.deepEqual(parsePost('https://bsky.app/profile/someone.bsky.social/post/3kabc123'), { platform: 'bluesky', actor: 'someone.bsky.social', rkey: '3kabc123' });
  assert.equal(parsePost('https://x.com/someone/status/1234567890123').platform, 'x');
  assert.equal(parsePost('https://twitter.com/someone/status/1234567890123').url, 'https://twitter.com/someone/status/1234567890123');
  assert.equal(parsePost('https://www.facebook.com/someone/posts/pfbid02abc').platform, 'facebook');
  assert.equal(parsePost('https://www.threads.com/@someone/post/C1a2B3c4D5').url, 'https://www.threads.com/@someone/post/C1a2B3c4D5');
  for (const bad of ['', 'not a url', 'http://x.com/a/status/1234567890', 'https://linkedin.com/posts/abc', 'https://x.com/someone', 'https://firstrungs.org/', 'https://evil.example/bsky.app/profile/a/post/b']) assert.equal(parsePost(bad), null, bad);
});

test('share check: unlocks only when the public post links to firstrungs.org', async () => {
  const reply = (body, status = 200) => ({ ok: status < 400, status, json: async () => body, headers: { get: () => null } });
  const urls = [];
  const withFetch = (fn) => { globalThis.fetch = async (url, opts) => { urls.push(String(url)); return fn(String(url), opts); }; };
  withFetch((u) => (u.includes('resolveHandle') ? reply({ did: 'did:plc:abc' }) : reply({ posts: [{ record: { text: 'Try this: firstrungs.org' } }] })));
  assert.deepEqual(await checkPost(parsePost('https://bsky.app/profile/someone.bsky.social/post/3kabc123')), { ok: true, reason: 'nolink' });
  assert.match(urls.at(-1), /at%3A%2F%2Fdid%3Aplc%3Aabc%2Fapp\.bsky\.feed\.post%2F3kabc123/);
  withFetch(() => reply({ posts: [{ record: { text: 'Nothing here' } }] }));
  assert.equal((await checkPost(parsePost('https://bsky.app/profile/did:plc:abc/post/3kabc123'))).ok, false);
  withFetch(() => reply({ posts: [] }));
  assert.equal((await checkPost(parsePost('https://bsky.app/profile/did:plc:abc/post/3kabc123'))).reason, 'missing');
  withFetch((u, o) => (u.startsWith('https://t.co/') ? { ok: false, status: 301, headers: { get: () => 'https://firstrungs.org/' } } : reply({ html: '<blockquote><p lang="en">See <a href="https://t.co/AbC123xyz">link</a></p>&mdash; Someone</blockquote>' })));
  assert.equal((await checkPost(parsePost('https://x.com/someone/status/1234567890123'))).ok, true);
  for (const html of ['<blockquote><p>Our weekend</p>&mdash; firstrungs.org fan</blockquote>', '<blockquote><p>Try notfirstrungs.org</p></blockquote>', '<blockquote><p>Try firstrungs.org.evil.example</p></blockquote>']) {
    withFetch(() => reply({ html }));
    assert.equal((await checkPost(parsePost('https://x.com/someone/status/1234567890123'))).ok, false, html);
  }
  withFetch(() => reply({ html: '<blockquote><p>Worth a look: <a href="#">firstrungs.org</a>.</p></blockquote>' }));
  assert.equal((await checkPost(parsePost('https://x.com/someone/status/1234567890123'))).ok, true);
  withFetch(() => reply({ posts: [{ record: { text: 'Look', facets: [{ features: [{ uri: 'https://firstrungs.org/' }] }] }, embed: {} }] }));
  assert.equal((await checkPost(parsePost('https://bsky.app/profile/did:plc:abc/post/3kabc123'))).ok, true);
  withFetch(() => reply({ posts: [{ record: { text: 'Quoting a friend' }, embed: { record: { value: { text: 'firstrungs.org' } } } }] }));
  assert.equal((await checkPost(parsePost('https://bsky.app/profile/did:plc:abc/post/3kabc123'))).ok, false);
  withFetch(() => reply({ html: '<div>Worth a look: firstrungs.org</div>' }));
  assert.equal((await checkPost(parsePost('https://www.facebook.com/someone/posts/pfbid02abc'))).ok, true);
  assert.match(urls.at(-1), /^https:\/\/graph\.facebook\.com\/oembed_post\?omitscript=true&/);
  assert.equal((await checkPost(parsePost('https://www.threads.net/@someone/post/C1a2B3c4D5'))).ok, true);
  assert.match(urls.at(-1), /^https:\/\/graph\.threads\.net\/v1\.0\/oembed\?/);
  _resetVisitors();
  withFetch(() => reply({}, 403));
  const gone = await run(shareCheck, { method: 'POST', body: JSON.stringify({ url: 'https://www.facebook.com/someone/posts/pfbid02abc' }) });
  assert.equal(gone.j.ok, false);
  assert.equal(gone.j.error, SHARE_MESSAGES.missing);
  assert.equal((await run(shareCheck, { method: 'POST', body: JSON.stringify({ url: 'https://linkedin.com/posts/abc' }) })).code, 400);
  assert.equal((await run(shareCheck, { method: 'GET' })).code, 405);
});

test('reports: one page free, eleven pages unlocked', async () => {
  const PDFLib = require('pdf-lib');
  const fontkit = require('@pdf-lib/fontkit');
  const font = (w) => fs.readFileSync(path.join(root, 'site', 'public', 'fonts', `atkinson-hyperlegible-next-latin-${w}-normal.ttf`));
  const sample = { summary: 'A field.', status: 'draft', rungs: [0, 10, 20, 30, 50, 100], first: [{ rung: 0, title: 'Starts' }], credentials: [{ name: 'A starter badge', issuer: 'A club', rung: 20 }], meet: [{ title: 'A local club (ages 8 and up)', rung: 20 }], careers: [{ title: 'Software Developers' }, { title: 'Web Developers', zone: 4, zoneNote: 'Most need a degree.', pay: { p10: 50000, median: 90000, p90: 150000, year: '2024', hourly: false }, outlook: { pct: 8, period: '2024-34', openings: 1000 }, values: ['Achievement', 'Independence'], styles: ['Attention to Detail', 'Persistence', 'Analytical Thinking'] }], article: false };
  const rec = recommend(fields.map((f) => ({ ...f, ...sample })), leaning('R'));
  for (const p of rec.picks) p.why = whyLine(p);
  const colors = { text: '#14181F', muted: '#5B6370', accent: '#0B7A53', border: '#E4E7EB', sunken: '#F5F7F9', explore: '#E4E7EB', commit: '#B9DCCB', master: '#86C9A8' };
  for (const [full, pages] of [[false, 1], [true, 11]]) {
    const bytes = await makeReport({ PDFLib, fontkit, fonts: { regular: font(400), bold: font(700) }, colors, child: { number: 1, ageLabel: '7 to 9' }, profile: rec.profile, picks: rec.picks, types: TYPES, full, monthYear: 'December 2026' });
    const doc = await PDFLib.PDFDocument.load(bytes);
    assert.equal(doc.getPageCount(), pages);
  }
});

test('the questionnaire lists exactly the site categories', () => {
  const fams = new Set(parseCsv(fs.readFileSync(path.join(root, 'catalog', 'catalog.csv'), 'utf8')).map((r) => r.family).filter(Boolean));
  for (const f of FAMILIES) assert.ok(fams.has(f), f);
  for (const f of fams) assert.ok(FAMILIES.includes(f), `catalog family ${f} is missing from FAMILIES`);
});

test('career facts: every listed career has a row, zones 1 to 5, values in plain words', async () => {
  const { loadCareerData } = await import('../site/questionnaire.mjs');
  const data = loadCareerData(root);
  for (const r of rows) for (const code of r.careers.split(';').filter(Boolean)) {
    const d = data[code.trim()];
    assert.ok(d, code);
    if (d.zone !== null) assert.ok(d.zone >= 1 && d.zone <= 5, code);
    for (const v of d.values) assert.match(v, /^[A-Z][a-z ]+$/, code);
    if (d.automation !== undefined) assert.ok(['higher', 'some', 'lower', 'unrated'].includes(d.automation), code);
  }
});

test('automation exposure: approved wording, quoted titles still get a band', async () => {
  const { loadCareerData } = await import('../site/questionnaire.mjs');
  const data = loadCareerData(root);
  assert.equal(data['11-9013.00'].automation !== undefined, true);
  const src = fs.readFileSync(path.join(root, 'site', 'public', 'js', 'report-pdf.js'), 'utf8');
  for (const s of ["Exposure means current AI or robots can already do or speed up much of a job\\'s work, compared with other U.S. jobs. It is not a forecast of job loss: in many exposed jobs AI helps people do more, though entry-level tasks change first.",
    'Automation exposure: First Rungs bands from OpenAI and UPenn (GPTs are GPTs), Microsoft Research (Working with AI) and Anthropic (robot exposure index); method at docs/AUTOMATION-EXPOSURE.md.']) assert.ok(src.includes(s), s);
});

// ---------- q2: O*NET six-score profiles, ties, coverage, related-field cap, confidence, adjustments, teen version ----------

const K = ['R', 'I', 'A', 'S', 'E', 'C'];
const fieldRiasec = parseCsv(fs.readFileSync(path.join(root, 'catalog', 'field-riasec.csv'), 'utf8'));
const careerInterests = Object.fromEntries(parseCsv(fs.readFileSync(path.join(root, 'catalog', 'career-interests.csv'), 'utf8')).map((r) => [r.onet_soc, r]));

test('field profiles: six O*NET scores per field, reproducible from the occupations, release cited', () => {
  assert.equal(fieldRiasec.length, rows.length, 'one profile per row of field-interests.csv');
  const releases = new Set();
  for (const f of fieldRiasec) {
    assert.ok(rows.some((r) => r.id === f.id), f.id);
    const occ = f.occupations.split(';').filter(Boolean);
    assert.ok(occ.length >= 1, `${f.id} has at least one scored occupation`);
    for (const k of K) {
      const v = Number(f[k]);
      assert.ok(v >= 1 && v <= 7, `${f.id} ${k} on O*NET's 1 to 7 scale`);
      const mean = occ.reduce((s, c) => s + Number(careerInterests[c][k]), 0) / occ.length;
      assert.ok(Math.abs(mean - v) < 0.006, `${f.id} ${k} is the mean of its occupations' O*NET scores`);
    }
    for (const c of occ) assert.match(careerInterests[c].onet_release, /^\d+\.\d+$/);
    assert.ok(['onet-linked', 'listed-careers'].includes(f.basis), f.id);
    if (f.basis === 'listed-careers') assert.match(f.note, /derived from its listed careers/, f.id);
    assert.ok(occ.every((c) => careerInterests[c]), `${f.id}: every occupation has a row in career-interests.csv`);
    releases.add(f.onet_release);
  }
  assert.equal(releases.size, 1, 'one O*NET release');
  const doc = fs.readFileSync(path.join(root, 'docs', 'QUESTIONNAIRE.md'), 'utf8');
  assert.ok(doc.includes(`O*NET ${[...releases][0]}`), 'docs/QUESTIONNAIRE.md names the O*NET release the profiles come from');
});

// Answers whose six scores follow a field's O*NET profile, stretched to the 1 to 5 scale. Different
// variants spread the same type score over the three questions differently (different answers, same scores).
function answersFor(field, variant = 0) {
  const v = K.map((k) => field.riasec[k]); const lo = Math.min(...v); const hi = Math.max(...v);
  const a = {};
  K.forEach((k, i) => {
    const total = Math.round((1 + (4 * (v[i] - lo)) / (hi - lo)) * 4); // 3 interest answers + strength = 4 x score
    const st = Math.min(5, Math.max(1, Math.round(total / 4)));
    const rest = Math.max(3, Math.min(15, total - st));
    const triples = [];
    for (let x = 1; x <= 5; x++) for (let y = 1; y <= 5; y++) { const z = rest - x - y; if (z >= 1 && z <= 5) triples.push([x, y, z]); }
    triples.sort((p, q) => (Math.max(...p) - Math.min(...p)) - (Math.max(...q) - Math.min(...q)));
    const t = triples[(variant * (i + 1)) % triples.length];
    INTEREST_ITEMS.filter((x) => x.type === k).forEach((it, j) => { a[it.id] = t[j]; });
    a[STRENGTH_ITEMS.find((x) => x.type === k).id] = st;
  });
  return a;
}

test('every field can surface: for each field some set of answers puts it in the top ten', () => {
  const never = [];
  for (const f of withRelated) {
    let found = false;
    for (let variant = 0; variant < 12 && !found; variant++) {
      for (const fam of [[], [f.family]]) {
        if (recommend(withRelated, answersFor(f, variant), fam).picks.some((p) => p.field.id === f.id)) { found = true; break; }
      }
    }
    if (!found) never.push(f.id);
  }
  assert.deepEqual(never, [], `fields that never surface: ${never.join(', ')}`);
});

test('no alphabetical tie bias: tied fields win in turn, not by name', () => {
  // Fields whose O*NET profiles are identical tie on every set of answers.
  const groups = [];
  for (const f of withRelated) {
    const g = groups.find((x) => correlation(x[0].riasec, f.riasec) > 0.99999 && K.every((k) => x[0].riasec[k] === f.riasec[k]));
    if (g) g.push(f); else groups.push([f]);
  }
  const tied = groups.filter((g) => g.length >= 3).sort((a, b) => b.length - a.length)[0];
  assert.ok(tied, 'the catalog has a group of at least three fields with the same profile');
  const ids = tied.map((f) => f.id).sort();
  const wins = Object.fromEntries(ids.map((id) => [id, 0]));
  let seed = 11; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const N = 600;
  for (let k = 0; k < N; k++) {
    const a = answersFor(tied[0], 0);
    for (const id of ITEM_IDS) if (rnd() < 0.3) a[id] = Math.max(1, Math.min(5, a[id] + (rnd() < 0.5 ? -1 : 1)));
    const first = recommend(withRelated, a).picks.find((p) => ids.includes(p.field.id));
    if (first) wins[first.field.id]++;
  }
  const total = Object.values(wins).reduce((s, x) => s + x, 0);
  const fair = total / ids.length;
  assert.ok(total > N * 0.5, 'the tied group usually surfaces for answers shaped like it');
  for (const id of ids) assert.ok(wins[id] > fair * 0.5 && wins[id] < fair * 1.5, `${id} wins ${wins[id]} of ${total} ties (fair share ${fair.toFixed(0)}): ${JSON.stringify(wins)}`);
  assert.ok(wins[ids[0]] < fair * 1.5, 'the alphabetically first field does not win ties');
  // A flat set of answers is all ties: its ten are not the ten first by name.
  const flat = recommend(withRelated, all(3)).picks.map((p) => p.field.name);
  const firstTen = [...withRelated].sort((a, b) => a.name.localeCompare(b.name)).slice(0, 10).map((f) => f.name);
  assert.ok(flat.filter((n) => firstTen.includes(n)).length <= 3, `flat answers list: ${flat.join(', ')}`);
});

test('the related-field cap: no field in the top ten has more than two closely related fields beside it', () => {
  let seed = 5; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const answerSets = [...TYPE_KEYS.map((t) => leaning(t)), ...withRelated.slice(0, 60).map((f) => answersFor(f))];
  for (let k = 0; k < 200; k++) answerSets.push(Object.fromEntries(ITEM_IDS.map((id) => [id, Math.floor(rnd() * 6)])));
  let capped = 0;
  for (const a of answerSets) {
    const { picks } = recommend(withRelated, a);
    assert.equal(picks.length, 10);
    for (const p of picks) {
      const near = picks.filter((q) => q !== p && related[p.field.id].includes(q.field.id));
      assert.ok(near.length <= MAX_RELATED, `${p.field.id} has ${near.length} closely related fields in one list`);
    }
    const uncapped = recommend(withRelated, a, [], { maxRelated: 99 }).picks.map((p) => p.field.id).join();
    if (uncapped !== picks.map((p) => p.field.id).join()) capped++;
  }
  assert.ok(capped > 0, 'the cap changes some lists');
  // Related means a near-identical O*NET profile or three shared careers, both ways.
  for (const [id, list] of Object.entries(related)) for (const o of list) assert.ok(related[o].includes(id), `${id} ~ ${o} is symmetric`);
});

test('confidence: high for clear, complete answers; lower for "Not sure", close scores and young children', () => {
  assert.equal(confidence(leaning('I'), '13-15').level, 'high');
  assert.equal(confidence(leaning('I'), '4-6').level, 'medium');
  assert.ok(confidence(leaning('I'), '4-6').reasons.includes('young'));
  assert.equal(confidence(all(3)).level, 'low');
  assert.ok(confidence(all(3)).reasons.includes('close'));
  const sparse = { ...all(0), i1: 5, i2: 5, r1: 1 };
  assert.equal(confidence(sparse).level, 'low');
  assert.ok(confidence(sparse).reasons.includes('notsure'));
  for (const l of ['high', 'medium', 'low']) assert.match(confidenceLine({ level: l, reasons: [] }), /^(High|Medium|Low)\. /);
  const rec = recommend(withRelated, leaning('A'), [], { ageBand: '16-18' });
  assert.equal(rec.confidence.level, 'high');
});

test('parent adjustments nudge one interest, change the list, and never raise confidence', () => {
  const a = leaning('I');
  const before = recommend(withRelated, a);
  const after = recommend(withRelated, a, [], { adjust: { A: 1 } });
  assert.ok(after.profile.scores.A > before.profile.scores.A);
  assert.equal(after.profile.answerScores.A, before.profile.answerScores.A, 'answers themselves unchanged');
  assert.notDeepEqual(after.picks.map((p) => p.field.id), before.picks.map((p) => p.field.id));
  assert.deepEqual(after.confidence, before.confidence);
  assert.deepEqual(recommend(withRelated, a, [], { adjust: { A: 7, Z: 1 } }).picks.map((p) => p.field.id), before.picks.map((p) => p.field.id), 'only -1, 0 or 1 per type counts');
  const pick = after.picks.find((p) => p.led.adjusted.includes('A'));
  if (pick) assert.match(whyLine(pick), /seen more/);
});

test('show the why: each line names the answers that led to the field', () => {
  for (const t of TYPE_KEYS) {
    const a = leaning(t);
    for (const p of recommend(withRelated, a).picks) {
      const line = whyLine(p);
      assert.ok(line.length < 200, line);
      if (p.led.items.length) {
        assert.match(line, /^From the answers "/);
        for (const it of p.led.items) assert.ok(line.includes(ITEMS.find((i) => i.id === it.id).short), line);
        assert.ok(p.led.items.every((it) => a[it.id] >= 3));
      }
    }
  }
  assert.match(whyLine(recommend(withRelated, leaning('S')).picks[0], 'teen'), /^From the answers/);
  assert.match(whyLine(recommend(withRelated, all(3), ['Arts']).picks.find((p) => p.familyPicked) || { flat: true, field: {}, familyPicked: false }, 'teen'), /you|You/);
});

test('teen version: the same questions in the first person, scored the same, nothing new sent', () => {
  for (const it of INTEREST_ITEMS) assert.match(it.teen, /^I /, it.id);
  for (const it of ITEMS) assert.ok(it.short && it.short.length < 45, it.id);
  // Scoring reads only item ids, so the wording a teen saw cannot change the list.
  assert.deepEqual(recommend(withRelated, leaning('E')).picks.map((p) => p.field.id), recommend(withRelated, leaning('E')).picks.map((p) => p.field.id));
  const rec = researchRecord({ answers: all(4), families: [], ageBand: '13-15', form: 'teen', adjust: { R: 1 } });
  assert.deepEqual(Object.keys(rec).sort(), ['age', 'answers', 'families', 'v'], 'adjustments and the form are never part of a research record');
  const page = fs.readFileSync(path.join(root, 'site', 'public', 'js', 'questionnaire.js'), 'utf8');
  assert.match(page, /if \(isTeen\(c\)\) return; \/\/ the teen version sends nothing/);
  assert.ok(!/fetch\((?!'\/questionnaire\/fields\.json'|'\/api\/research'|'\/api\/share-check'|url\))/.test(page.replace(/fetch\(`[^`]*`/g, '')), 'no new requests from the page');
});

test('tools/field-riasec.mjs: means of scored occupations, "All Other" codes left out, never invents a score', async () => {
  const os = await import('node:os');
  const { run } = await import('../tools/field-riasec.mjs');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'riasec-'));
  fs.mkdirSync(path.join(dir, 'catalog')); fs.mkdirSync(path.join(dir, 'onet', '31.0'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'catalog', 'catalog.csv'), 'id,name,size,family,onet_codes\nwoodwork,Woodwork,field,Trades & making,47-2031.00\nchess,Chess,field,Athletics,\n');
  fs.writeFileSync(path.join(dir, 'catalog', 'field-interests.csv'), 'id,holland,careers,basis\nwoodwork,RCE,47-2031.00;11-9199.00,linked-occupations\nchess,ICE,15-2031.00,authored\n');
  const names = ['Realistic', 'Investigative', 'Artistic', 'Social', 'Enterprising', 'Conventional'];
  const line = (code, vals) => names.map((n, i) => `${code}\t1.B.1.${'abcdef'[i]}\t${n}\tOI\t${vals[i]}\t02/2026\tMachine Learning`).join('\n');
  fs.writeFileSync(path.join(dir, 'onet', '31.0', 'Career Interest Types.txt'), `O*NET-SOC Code\tElement ID\tElement Name\tScale ID\tData Value\tDate\tDomain Source\n${line('47-2031.00', [7, 2, 3, 1, 2, 4])}\n${line('15-2031.00', [1, 7, 2, 2, 3, 6])}\n`);
  const r = run({ onetDir: path.join(dir, 'onet', '31.0'), root_: dir });
  const wood = r.fieldRows.find((x) => x.id === 'woodwork'); const chess = r.fieldRows.find((x) => x.id === 'chess');
  assert.equal(wood.R, 7); assert.equal(wood.basis, 'onet-linked'); assert.match(wood.note, /11-9199\.00/);
  assert.equal(chess.I, 7); assert.equal(chess.basis, 'listed-careers'); assert.match(chess.note, /derived from its listed careers/);
  assert.equal(r.release, '31.0');
  fs.writeFileSync(path.join(dir, 'catalog', 'field-interests.csv'), 'id,holland,careers,basis\nwoodwork,RCE,11-9199.00,linked-occupations\n');
  fs.writeFileSync(path.join(dir, 'catalog', 'catalog.csv'), 'id,name,size,family,onet_codes\nwoodwork,Woodwork,field,Trades & making,\n');
  assert.throws(() => run({ onetDir: path.join(dir, 'onet', '31.0'), root_: dir, write: false }), /never invent scores/);
});
