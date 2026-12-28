import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/review.js';
import { _resetVisitors } from '../api/_guard.js';

function call(body, env = { GITHUB_TOKEN: 'x' }) {
  Object.assign(process.env, env);
  const calls = [];
  _resetVisitors();
  globalThis.fetch = async (url, opts) => { if (opts.method === 'GET') return { ok: true, json: async () => [] }; calls.push({ url, body: JSON.parse(opts.body) }); return { ok: true, json: async () => ({ number: 7, html_url: 'https://github.com/First-Rungs/ladders/issues/7' }) }; };
  return new Promise((resolve) => {
    const res = { code: 200, status(c) { this.code = c; return this; }, json(j) { resolve({ code: this.code, j, calls }); } };
    handler({ method: 'POST', body }, res);
  });
}
const base = { ladder: 'skiing', ladderName: 'Skiing', name: 'Pat Instructor', expertise: 'PSIA Level 3, 20 years', email: 'pat@example.org', credit: true, elapsedSeconds: 300,
  rungs: [{ label: 'Rung 2', title: 'Green Runs', pitch: 'hard', missing: 'Traversing', canDos: [
    { id: 'skiing-2-hands-1', text: 'Can link wedge turns', verdict: 'change', note: 'Say @someone <b>parallel</b>' },
    { id: 'skiing-2-head-1', text: 'Can read trail signs', verdict: 'keep', note: '' }] }] };

test('creates a public issue and a private contact issue', async () => {
  const r = await call(base);
  assert.equal(r.code, 200); assert.equal(r.j.ok, true);
  assert.equal(r.calls.length, 2);
  assert.match(r.calls[0].url, /First-Rungs\/ladders\/issues$/);
  assert.match(r.calls[1].url, /First-Rungs\/intake\/issues$/);
  const pub = r.calls[0].body.body;
  assert.ok(!pub.includes('pat@example.org'), 'email must not be public');
  assert.ok(!pub.includes('@someone'), 'mentions neutralised');
  assert.ok(!pub.includes('<b>'), 'html neutralised');
  assert.match(pub, /1 kept, 1 to change, 0 to remove/);
  assert.match(pub, /pitched too high/);
  assert.deepEqual(r.calls[0].body.labels, ['review', 'from-website', 'ladder:skiing']);
});
test('honours "do not credit me"', async () => {
  const r = await call({ ...base, credit: false, email: '' });
  assert.ok(!r.calls[0].body.body.includes('Pat Instructor'));
  assert.ok(!r.calls[0].body.title.includes('Pat'));
  assert.equal(r.calls.length, 2, 'name kept privately');
});
test('rejects bots and incomplete reviews', async () => {
  assert.equal((await call({ ...base, website: 'spam' })).calls.length, 0);
  assert.equal((await call({ ...base, elapsedSeconds: 3 })).code, 400);
  assert.equal((await call({ ...base, name: '' })).code, 400);
  assert.equal((await call({ ...base, ladder: '../x' })).code, 400);
});
test('survives odd shapes and keeps labels and titles safe', async () => {
  assert.equal((await call({ ...base, rungs: [null, { canDos: [null, 5] }] })).code, 200);
  assert.equal((await call({ ...base, name: { toString: null } })).code, 400);
  assert.equal((await call({ ...base, ladder: 'a'.repeat(44) })).code, 400, 'label would pass GitHub 50-char limit');
  const t = (await call({ ...base, ladderName: '@octocat <img>' })).calls[0].body.title;
  assert.ok(!t.includes('@') && !t.includes('<'));
});
test('says when reviews are not switched on', async () => {
  delete process.env.GITHUB_TOKEN;
  const r = await call(base, {});
  assert.equal(r.code, 503);
});
test('blank can-dos are reported as not reviewed, never as kept', async () => {
  const r = await call({ ...base, rungs: [{ label: 'Rung 1', title: 'First', canDos: [
    { id: 'skiing-1-head-1', text: 'Can a', verdict: '', note: '' },
    { id: 'skiing-1-head-2', text: 'Can b', note: '' },
    { id: 'skiing-1-hands-1', text: 'Can c', verdict: '', note: 'Needs a pole plant' },
    { id: 'skiing-1-heart-1', text: 'Can d', verdict: 'keep', note: '' }] }] });
  assert.equal(r.code, 200);
  const pub = r.calls[0].body.body;
  assert.match(pub, /1 kept, 1 to change, 0 to remove, 2 not reviewed \(left blank\)/);
  assert.match(pub, /CHANGE\*\* `skiing-1-hands-1`/);
});
test('summary omits "not reviewed" when every can-do has an answer', async () => {
  const pub = (await call(base)).calls[0].body.body;
  assert.ok(!pub.includes('not reviewed'));
});

test('"Who referred you?" is kept private with the contact details, never in the public issue', async () => {
  const r = await call({ ...base, referredBy: '  Jordan   Clive ' });
  assert.equal(r.calls.length, 2);
  assert.ok(!r.calls[0].body.body.includes('Jordan'), 'referrer not in the public issue');
  assert.ok(!r.calls[0].body.title.includes('Jordan'));
  assert.match(r.calls[1].body.body, /Referred by: Jordan Clive/);
  const noEmail = await call({ ...base, email: '', referredBy: 'Jordan Clive' });
  assert.equal(noEmail.calls.length, 2, 'a referral alone still goes to the private intake');
  assert.match(noEmail.calls[1].body.body, /Referred by: Jordan Clive/);
  const none = await call({ ...base, referredBy: { x: 1 } });
  assert.match(none.calls[1].body.body, /Referred by: \(none given\)/, 'odd shapes are ignored');
  assert.equal((await call({ ...base, email: '' })).calls.length, 1, 'no email, credited, no referral: public issue only');
});

test('activities are reviewed on the same form: counted apart, each one named, and labelled for maintainers', async () => {
  const ways = [
    { id: 'fr-skiing-002-1', name: 'Draw the <b>trail map</b>', verdict: 'keep', note: '' },
    { id: 'fr-skiing-002-2', name: 'Teach a turn', verdict: 'remove', note: 'Unsafe @someone' },
    { id: 'fr-skiing-002-3', name: 'Note only', verdict: '', note: 'Needs a time' },
    { id: 'fr-skiing-002-4', name: 'Blank', verdict: '', note: '' },
    { id: '../x', name: 'Bad ID', verdict: 'keep' }, null];
  const r = await call({ ...base, rungs: [{ label: 'Rung 2', title: 'Green Runs', canDos: [], ways }] });
  assert.equal(r.code, 200);
  const pub = r.calls[0].body.body;
  assert.match(pub, /\*\*Summary:\*\* 0 kept, 0 to change, 0 to remove\./);
  assert.match(pub, /\*\*Ways to climb:\*\* 1 kept, 1 to change, 1 to remove\./);
  assert.match(pub, /KEEP\*\* `fr-skiing-002-1`/);
  assert.match(pub, /CHANGE\*\* `fr-skiing-002-3`/);
  assert.ok(!pub.includes('<b>') && !pub.includes('@someone') && !pub.includes('../x') && !pub.includes('fr-skiing-002-4'));
  assert.ok(r.calls[0].body.labels.includes('ways-to-climb'));
  const none = await call(base);
  assert.ok(!none.calls[0].body.labels.includes('ways-to-climb') && !none.calls[0].body.body.includes('Ways to climb'));
});
