import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/submit.js';
import { _resetVisitors } from '../api/_guard.js';

const FEEDS = {
  leadership: { rungs: [{ key: 40, rung: 40, title: 'Leads a <b>team</b>' }, { key: 50, rung: 50, title: 'Leads leaders' }] },
  'knife-skills': { rungs: [{ key: 'first-cuts', slug: 'first-cuts', order: 1, title: 'First Cuts' }] },
};
function call(body, { failIntake = false, feedDown = false } = {}) {
  process.env.GITHUB_TOKEN = 'x';
  const calls = [];
  _resetVisitors();
  globalThis.fetch = async (url, opts) => {
    if (url.startsWith('https://firstrungs.org/feed/v1/ladders/')) {
      if (feedDown) throw new Error('down');
      const feed = FEEDS[url.split('/').pop().replace('.json', '')];
      return feed ? { ok: true, status: 200, json: async () => feed } : { ok: false, status: 404 };
    }
    if (opts.method === 'GET') return { ok: true, json: async () => [] }; // site-wide count (tests/api-guard.test.mjs)
    calls.push({ url, method: opts.method, body: JSON.parse(opts.body) });
    if (failIntake && url.includes('/intake/')) return { ok: false, status: 500, text: async () => 'boom' };
    return { ok: true, json: async () => ({ number: 9, html_url: 'https://github.com/First-Rungs/ladders/issues/9' }) };
  };
  return new Promise((resolve) => {
    const res = { code: 200, status(c) { this.code = c; return this; }, json(j) { resolve({ code: this.code, j, calls }); } };
    handler({ method: 'POST', body }, res);
  });
}
const nom = { kind: 'nominate', elapsedSeconds: 30, ladder: 'skiing', ladderName: 'Skiing', expert_name: 'Alex Expert', why: 'PSIA Level 3, ski school director', how_to_reach: 'alex@example.org', name: 'Jordan', email: 'j@example.org', credit: true };

test('nomination keeps the nominee private', async () => {
  const r = await call(nom);
  assert.equal(r.j.ok, true);
  const pub = r.calls[0].body;
  assert.ok(!JSON.stringify(pub).includes('Alex Expert'));
  assert.ok(!JSON.stringify(pub).includes('alex@example.org'));
  assert.ok(!JSON.stringify(pub).includes('j@example.org'));
  assert.match(pub.body, /PSIA Level 3/);
  assert.deepEqual(pub.labels, ['nomination', 'from-website', 'ladder:skiing']);
  assert.match(r.calls[1].url, /First-Rungs\/intake/);
  assert.match(r.calls[1].body.body, /Alex Expert/);
});
test('a failed private save closes the public issue and reports an error', async () => {
  const r = await call(nom, { failIntake: true });
  assert.equal(r.code, 502);
  assert.equal(r.calls.at(-1).method, 'PATCH');
});
test('suggest a change: required fields, neutralised text, anonymous by choice', async () => {
  const base = { kind: 'change', elapsedSeconds: 30, ladder: 'leadership', ladderName: 'Leadership', rung: '50', whats_wrong: 'Ask @org <script>', expertise: 'Teacher', name: 'Sam', credit: false };
  const r = await call(base);
  assert.equal(r.j.ok, true);
  assert.ok(!r.calls[0].body.body.includes('Sam'));
  assert.ok(!r.calls[0].body.body.includes('<script>'));
  assert.ok(!r.calls[0].body.body.includes('@org'));
  assert.equal((await call({ ...base, whats_wrong: '' })).code, 400);
  assert.equal((await call({ ...base, ladder: '../x' })).code, 400);
});
test('new ladder needs no ladder id; select options are enforced', async () => {
  const b = { kind: 'new-ladder', elapsedSeconds: 30, field: 'Welding', size: 'Not sure', whats_missing: 'x', expertise: 'y' };
  assert.equal((await call(b)).j.ok, true);
  assert.equal((await call({ ...b, size: 'Huge' })).code, 400);
});
test('rejects unknown forms, bots and odd input', async () => {
  assert.equal((await call({ kind: 'hack', elapsedSeconds: 30 })).code, 400);
  assert.equal((await call({ ...nom, website: 'x' })).calls.length, 0);
  assert.equal((await call({ ...nom, elapsedSeconds: 1 })).code, 400);
  assert.equal((await call({ ...nom, why: { a: 1 } })).code, 400); // not text: treated as empty, no crash
  assert.equal((await call({ ...nom, why: JSON.parse('{"toString":1}') })).code, 400);
  assert.equal((await call({ ...nom, elapsedSeconds: JSON.parse('{"valueOf":1,"toString":1}') })).code, 400);
  assert.equal((await call({ ...nom, kind: JSON.parse('{"toString":1}') })).code, 400);
  assert.equal((await call({ kind: '__proto__', elapsedSeconds: 30 })).code, 400);
});
test('adopt form: files a public [Adopter] issue and checks its link and choices; no field shadows the form kind or the hidden field', async () => {
  const { FORMS } = await import('../api/_forms.js');
  for (const k of ['kind', 'website', 'name', 'email', 'credit', 'elapsedSeconds', 'ladderName']) assert.ok(!Object.hasOwn(FORMS.adopt.fields, k), `adopt form must not use the reserved field "${k}"`);
  const b = { kind: 'adopt', elapsedSeconds: 30, organization: 'Example Academy', org_type: 'School or college', org_url: 'https://example.org', role: 'Both', how: 'We use the Carpentry ladder.', listing: 'Not yet', name: 'Pat', email: 'p@example.org', credit: true };
  const r = await call(b);
  assert.equal(r.j.ok, true);
  const pub = r.calls[0].body;
  assert.equal(pub.title, '[Adopter] Example Academy');
  assert.deepEqual(pub.labels, ['adopter', 'from-website']);
  assert.ok(!JSON.stringify(pub).includes('p@example.org'));
  assert.equal((await call({ ...b, org_url: 'example.org' })).code, 400);
  assert.equal((await call({ ...b, listing: 'Maybe' })).code, 400);
  assert.equal((await call({ ...b, org_type: '' })).code, 400);
});
test('app form: files a public [App] issue for review and reserves no shared field', async () => {
  const { FORMS } = await import('../api/_forms.js');
  for (const k of ['kind', 'website', 'name', 'email', 'credit', 'elapsedSeconds', 'ladderName']) assert.ok(!Object.hasOwn(FORMS.app.fields, k), `app form must not use "${k}"`);
  const b = { kind: 'app', elapsedSeconds: 30, app_name: 'Example App', maker: 'Example Co', app_url: 'https://example.org', platforms: 'Web', uses: 'The feed', data: 'On the device', privacy_url: 'https://example.org/privacy', messaging: 'No', email: 'm@example.org' };
  const r = await call(b);
  assert.equal(r.j.ok, true);
  assert.equal(r.calls[0].body.title, '[App] Example App');
  assert.deepEqual(r.calls[0].body.labels, ['app-review', 'from-website']);
  assert.equal((await call({ ...b, messaging: 'Maybe' })).code, 400);
  assert.equal((await call({ ...b, privacy_url: 'no' })).code, 400);
});
test('interview video sign-up: closed until VIDEO_SIGNUP_OPEN=1, then private only, never public', async () => {
  const { FORMS } = await import('../api/_forms.js');
  const f = FORMS['video-join'];
  for (const k of ['kind', 'website', 'name', 'email', 'credit', 'elapsedSeconds', 'ladderName']) assert.ok(!Object.hasOwn(f.fields, k), `video sign-up must not use "${k}"`);
  for (const k of Object.keys(f.fields)) assert.ok(!/child_name|birth|photo|school|town|phone|address/.test(k), `no child details: ${k}`);
  assert.ok(Object.values(f.fields).every((x) => x.private), 'every field is private');
  const b = { kind: 'video-join', elapsedSeconds: 30, parent_name: 'Pat Parent', parent_email: 'pat@example.org', track: f.fields.track.options[0], age_band: '8 to 10', interests: 'Astronomy', availability: 'Saturday mornings', guardian: f.fields.guardian.options[0] };
  delete process.env.VIDEO_SIGNUP_OPEN;
  const closed = await call(b);
  assert.equal(closed.code, 503);
  assert.equal(closed.calls.length, 0);
  process.env.VIDEO_SIGNUP_OPEN = '1';
  try {
    const r = await call(b);
    assert.equal(r.j.ok, true);
    assert.equal(r.calls.length, 1, 'one issue only');
    assert.match(r.calls[0].url, /First-Rungs\/intake/);
    assert.ok(!r.calls.some((c) => c.url.includes('/ladders/')), 'nothing filed in the public repo');
    assert.match(r.calls[0].body.body, /Retention: delete this issue after the season/);
    assert.equal(r.j.url, undefined);
    assert.equal((await call({ ...b, age_band: '17 to 18' })).code, 400, 'age band must fit the track');
    assert.equal((await call({ ...b, parent_email: 'nope' })).code, 400);
    assert.equal((await call({ ...b, guardian: '' })).code, 400);
  } finally { delete process.env.VIDEO_SIGNUP_OPEN; }
});
test('per-page video sign-up: email and age band only, keyed by page, newsletter only if ticked and only with Kit set', async () => {
  const { FORMS } = await import('../api/_forms.js');
  const f = FORMS['video-page'];
  assert.deepEqual(Object.keys(f.fields).sort(), ['age_band', 'newsletter', 'page_id', 'parent_email']);
  const b = { kind: 'video-page', elapsedSeconds: 30, page_id: 'career:carpenters', parent_email: 'pat@example.org', age_band: '11 to 12' };
  delete process.env.VIDEO_SIGNUP_OPEN;
  assert.equal((await call(b)).code, 503, 'closed until VIDEO_SIGNUP_OPEN=1');
  process.env.VIDEO_SIGNUP_OPEN = '1';
  delete process.env.KIT_API_KEY; delete process.env.KIT_FORM_ID;
  try {
    const r = await call(b);
    assert.equal(r.j.ok, true);
    assert.equal(r.calls.length, 1);
    assert.match(r.calls[0].url, /First-Rungs\/intake/);
    assert.equal(r.calls[0].body.title, '[Video interest] career:carpenters · 11 to 12');
    assert.deepEqual(r.calls[0].body.labels, ['video-interest', 'page:career:carpenters', 'age:11-12']);
    assert.match(r.calls[0].body.body, /newsletter:\*\* no/);
    const t = await call({ ...b, newsletter: true });
    assert.match(t.calls[0].body.body, /newsletter:\*\* yes/);
    assert.equal(t.calls.length, 1, 'no Kit call while KIT_API_KEY and KIT_FORM_ID are absent');
    process.env.KIT_API_KEY = 'k'; process.env.KIT_FORM_ID = '1';
    const k = await call({ ...b, newsletter: true });
    assert.ok(k.calls.some((c) => c.url.startsWith('https://api.kit.com/')), 'the hook runs once Kit is configured');
    assert.ok(!(await call({ ...b, newsletter: 'yes' })).calls.some((c) => c.url.includes('kit.com')), 'only a real tick counts');
    assert.equal((await call({ ...b, page_id: 'ladder:not-a-ladder' })).code, 400);
    assert.equal((await call({ ...b, page_id: '../x' })).code, 400);
    assert.equal((await call({ ...b, age_band: '1990-01-01' })).code, 400);
  } finally { delete process.env.VIDEO_SIGNUP_OPEN; delete process.env.KIT_API_KEY; delete process.env.KIT_FORM_ID; }
});

test('map a credential: the issuer page is required and the rung must be on the ladder', async () => {
  const base = { kind: 'credential', elapsedSeconds: 30, ladder: 'leadership', ladderName: 'Leadership', rung: '40', credential: 'Team Leader Certificate, Example Institute', credential_url: 'https://example.org/team-leader', why: 'It asks for a term leading a team.', expertise: 'I teach it.' };
  const ok = await call(base);
  assert.equal(ok.j.ok, true);
  const pub = ok.calls[0].body;
  assert.match(pub.body, /https:\/\/firstrungs\.org\/ladders\/leadership\/40\//);
  assert.match(pub.body, /40: Leads a &lt;b>team/, 'the title comes from the feed, made safe');
  assert.match(pub.body, /https:\/\/example\.org\/team-leader/);
  assert.match(pub.title, /rung 40$/);
  const noUrl = await call({ ...base, credential_url: '' });
  assert.equal(noUrl.code, 400);
  assert.match(noUrl.j.error, /issuer's page/);
  assert.equal((await call({ ...base, credential_url: 'example.org' })).code, 400);
  for (const rung of ['45', 'first-cuts', '40x', 'toString']) {
    const r = await call({ ...base, rung });
    assert.equal(r.code, 400, rung);
    assert.equal(r.calls.length, 0, 'nothing is sent');
  }
  assert.equal((await call({ ...base, rung: 'Rung 50' })).j.ok, true);
  const skill = await call({ ...base, ladder: 'knife-skills', rung: '1' });
  assert.match(skill.calls[0].body.title, /rung first-cuts$/, 'a skill rung is recorded by its slug');
  assert.equal((await call({ ...base, ladder: 'skiing' })).code, 400, 'a ladder with no published rungs');
  const down = await call(base, { feedDown: true });
  assert.equal(down.code, 503);
  assert.equal(down.calls.length, 0);
});
