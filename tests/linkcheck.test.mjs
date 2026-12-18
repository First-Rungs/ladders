// The nightly link check: what counts as dead, and the one issue it keeps. No network.
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkLinks, classify } from '../tools/linkcheck.mjs';
import { fileIssue, issueBody, MAX_BODY, TITLE } from '../tools/linkcheck-issue.mjs';

// A pretend web: url -> status, or a list of statuses for successive GETs.
const web = (pages) => {
  const gets = {};
  return async (url, method) => {
    let s = pages[url] ?? 404;
    if (Array.isArray(s)) { const n = gets[url] || 0; if (method === 'GET') gets[url] = n + 1; s = s[Math.min(n, s.length - 1)]; }
    return { ok: typeof s === 'number' && s < 400, status: s };
  };
};
const run = async (pages, urls) => Object.fromEntries((await checkLinks(new Map(urls.map((u) => [u, ['a.md', 'a.md']])), web(pages))).map((f) => [f.url, f.kind]));

test('failures sort into dead, not secure and unsure', async () => {
  assert.equal(classify(410), 'dead');
  assert.equal(classify(500), 'unsure');
  assert.equal(classify('UNABLE_TO_VERIFY_LEAF_SIGNATURE'), 'unsure');
  assert.equal(classify('ERR_INVALID_URL'), 'dead'); // so nothing unsure has an address new URL() would refuse
  assert.deepEqual(await run({
    'https://ok.org/': 200, 'https://ok.org/here': 200, 'https://ok.org/shy': 403, 'https://ok.org/slow': 'timeout',
    'https://none.example/x': 'ENOTFOUND', 'https://old.org/x': 'CERT_HAS_EXPIRED',
  }, ['https://ok.org/here', 'https://ok.org/gone', 'https://ok.org/shy', 'https://ok.org/slow', 'https://none.example/x', 'https://old.org/x', 'http://ok.org/here']), {
    'https://ok.org/gone': 'dead', 'https://none.example/x': 'dead',
    'https://ok.org/shy': 'unsure', 'https://ok.org/slow': 'unsure',
    'https://old.org/x': 'secure', 'http://ok.org/here': 'secure',
  });
});

test('a site that answers 404 to every robot is unsure, and a 404 that clears on the second look passes', async () => {
  assert.deepEqual(await run({ 'https://wall.gov/': 404, 'https://wall.gov/page': 404, 'https://ok.org/': 200, 'https://ok.org/blip': [404, 200] },
    ['https://wall.gov/', 'https://wall.gov/page', 'https://ok.org/blip']), { 'https://wall.gov/': 'unsure', 'https://wall.gov/page': 'unsure' });
});

const fail = (n, kind = 'dead') => ({ url: `https://example.org/${kind}/${n}`, status: 404, kind, where: Array.from({ length: 57 }, (_, i) => `ladders/some-ladder/rungs/${i}.md`) });

test('the issue text always fits GitHub\'s limit and says what was left out', () => {
  const body = issueBody({ checked: 9000, failures: [...Array.from({ length: 2000 }, (_, n) => fail(n)), fail(1, 'secure'), fail(1, 'unsure')] });
  assert.ok(body.length <= MAX_BODY, `${body.length} characters`);
  assert.match(body, /2000 dead, 1 not secure, 1 unsure/);
  const shown = (body.match(/\/dead\//g) || []).length;
  assert.ok(body.includes(`and ${2000 - shown} more, left out to fit`));
  assert.match(body, /and 7 more/);
  assert.match(body, /example\.org \(1\)/);
});

const github = (issues) => {
  const calls = [];
  const f = async (url, { method, body }) => {
    calls.push([method, url.replace('https://api.github.com/repos/o/r', ''), body && JSON.parse(body)]);
    return { ok: true, status: 200, json: async () => (method === 'GET' ? issues : { number: method === 'POST' ? 300 : Number(url.split('/').pop()) }) };
  };
  return { f, writes: () => calls.filter(([m]) => m !== 'GET') };
};
const bot = { login: 'github-actions[bot]' };
const opts = (f) => ({ repo: 'o/r', token: 't', fetch: f });

test('the newest issue is rewritten, its older copies closed, and nobody else\'s issue touched', async () => {
  const g = github([{ number: 88, title: TITLE, user: bot }, { number: 116, title: TITLE, user: bot }, { number: 200, title: TITLE, user: { login: 'someone' } }, { number: 201, title: 'Other', user: bot }]);
  const r = await fileIssue({ checked: 1, failures: [fail(1)] }, opts(g.f));
  assert.deepEqual(r, { action: 'updated', number: 116, closed: [88] });
  assert.deepEqual(g.writes().map(([m, p, b]) => [m, p, b.state]), [['PATCH', '/issues/116', undefined], ['PATCH', '/issues/88', 'closed']]);
});

test('with no issue one is opened; with nothing broken the issue is closed', async () => {
  let g = github([]);
  assert.deepEqual(await fileIssue({ checked: 1, failures: [fail(1)] }, opts(g.f)), { action: 'opened', number: 300, closed: [] });
  assert.deepEqual(g.writes().map(([m, p]) => [m, p]), [['POST', '/issues']]);
  g = github([{ number: 116, title: TITLE, user: bot }]);
  assert.deepEqual(await fileIssue({ checked: 1, failures: [fail(1, 'unsure')] }, opts(g.f)), { action: 'none broken', closed: [116] });
});

test('a check that looked at no links fails the run and leaves the issue open', async () => {
  const g = github([{ number: 116, title: TITLE, user: bot }]);
  await assert.rejects(fileIssue({ checked: 0, failures: [] }, opts(g.f)), /no checked links/);
  assert.deepEqual(g.writes(), []);
});

test('a refusal from GitHub fails the run instead of passing silently', async () => {
  await assert.rejects(fileIssue({ checked: 1, failures: [fail(1)] }, opts(async () => ({ ok: false, status: 422 }))), /422/);
});
