// Parent questionnaire: scoring, field profiles, research and share-check endpoints, PDF reports.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import {
  ITEMS, ITEM_IDS, TYPES, FAMILIES, VERSION, MAX_PER_FAMILY, profile, recommend, whyLine, researchRecord, validResearchRecord,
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
const fields = rows.map((r) => ({ id: r.id, name: r.id, family: (parseCsv(fs.readFileSync(path.join(root, 'catalog', 'catalog.csv'), 'utf8')).find((c) => c.id === r.id) || {}).family, holland: r.holland }));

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
    const { picks } = recommend(fields, leaning(t));
    assert.equal(picks.length, 10);
    const per = {};
    for (const p of picks) per[p.field.family] = (per[p.field.family] || 0) + 1;
    assert.ok(Math.max(...Object.values(per)) <= MAX_PER_FAMILY);
    assert.ok(picks.slice(0, 3).every((p) => p.field.holland.includes(t)), `top three for ${t} share its letter`);
    assert.ok(picks.every((p) => whyLine(p).length > 20));
  }
  const same = recommend(fields, all(3)); const again = recommend(fields, all(3));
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
