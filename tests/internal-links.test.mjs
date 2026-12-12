// tools/internal-links.mjs: every internal link on the built site resolves (Apache-2.0).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { mkTmp } from './tmpdir.mjs';
import { checkSite, linksIn, internalTarget, redirectMatchers, isState } from '../tools/internal-links.mjs';

const put = (dir, rel, html) => { const f = path.join(dir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };

test('linksIn reads href, src and firstrungs.org meta images, not inline script text', () => {
  const html = `<!-- <a href="/commented/"> --><meta property="og:image" content="https://firstrungs.org/og/a.png">
<a href="/a/?x=1&amp;y=2">a</a><img src='/i.svg'><script>const s = '<a href="/in-script/">';</script><script src="/js/x.js"></script>`;
  assert.deepEqual(linksIn(html).sort(), ['/a/?x=1&y=2', '/i.svg', '/js/x.js', 'https://firstrungs.org/og/a.png'].sort());
});

test('internalTarget keeps only firstrungs.org links', () => {
  assert.equal(internalTarget('https://example.org/x', '/'), null);
  assert.equal(internalTarget('mailto:a@b.c', '/'), null);
  assert.deepEqual(internalTarget('../b/#h', '/ladders/a/'), { path: '/ladders/b/', hash: 'h' });
  assert.deepEqual(internalTarget('https://www.firstrungs.org/x', '/'), { path: '/x', hash: '' });
});

test('redirect sources match plain, :path* and (.*) forms', () => {
  const [plain, star, any] = redirectMatchers({ redirects: [{ source: '/nominate' }, { source: '/ladders/old/:path*' }, { source: '/videos/join/(.*)' }] });
  assert.ok(plain.test('/nominate') && plain.test('/nominate/') && !plain.test('/nominated'));
  assert.ok(star.test('/ladders/old/10') && star.test('/ladders/old'));
  assert.ok(any.test('/videos/join/x'));
});

test('app-state fragments are not element ids', () => {
  assert.ok(isState('/') && isState('c=abc'));
  assert.ok(!isState('who-masters'));
});

test('checkSite finds missing pages, files, functions and ids, and accepts what resolves', () => {
  const dist = mkTmp('fr-links-');
  const api = mkTmp('fr-api-');
  fs.writeFileSync(path.join(api, 'review.js'), '');
  fs.writeFileSync(path.join(api, '_forms.js'), '');
  put(dist, 'ladders/a/index.html', '<section id="who-masters"></section><h2 id="rungs-h"></h2>');
  put(dist, 'icons/a.svg', '<svg/>');
  put(dist, '404.html', '');
  put(dist, 'app/index.html', '');
  put(dist, 'index.html', `<a href="/ladders/a/">ok</a><a href="/ladders/a">no slash</a><a href="/ladders/a/#who-masters">id</a>
<a href="/icons/a.svg">file</a><a href="/404">clean url</a><a href="/nominate/">redirect</a><a href="#rungs-h">local</a><a href="/app/#/">state</a>
<form action="/api/review"></form><a href="/api/review">fn</a>
<a href="/ladders/b/">missing page</a><a href="/ladders/a/#nope">missing id</a><a href="#gone">missing local</a>
<a href="/api/_forms">private fn</a><a href="/icons/b.svg">missing file</a><a href="https://example.org/nope">outside</a><h2 id="rungs-h"></h2>`);
  const { broken, brokenCount } = checkSite(dist, { vercel: { redirects: [{ source: '/nominate' }] }, apiDir: api });
  assert.deepEqual(broken.map((b) => b.link).sort(), ['#gone', '/api/_forms', '/icons/b.svg', '/ladders/a/#nope', '/ladders/b/'].sort());
  assert.equal(brokenCount, 5);
  assert.ok(broken.every((b) => b.from === '/'));
});
