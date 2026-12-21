// tools/internal-links.mjs: every internal link on the built site resolves (Apache-2.0).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { mkTmp } from './tmpdir.mjs';
import { checkSite, linksIn, internalTarget, redirectMatchers, destinationOf, isState } from '../tools/internal-links.mjs';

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

test('destinationOf fills :path* and $1 from the source', () => {
  const [star, any, out] = redirectMatchers({ redirects: [
    { source: '/ladders/old/:path*', destination: '/ladders/new/:path*' },
    { source: '/v/(.*)', destination: '/videos/$1' },
    { source: '/gh', destination: 'https://github.com/First-Rungs' }] });
  assert.equal(destinationOf(star, '/ladders/old/rung-2'), '/ladders/new/rung-2');
  assert.equal(destinationOf(star, '/ladders/old'), '/ladders/new');
  assert.equal(destinationOf(any, '/v/a/b'), '/videos/a/b');
  assert.equal(destinationOf(out, '/gh'), null);
});

test('linksIn also reads form actions and video posters', () => {
  assert.deepEqual(linksIn('<form action="/careers/"></form><video poster="/video/a.jpg"></video>').sort(), ['/careers/', '/video/a.jpg']);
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
<a href="/old/">redirect, gone</a><a href="/moved/#who-masters">redirect, id</a><a href="/moved/#nope">redirect, no id</a>
<a href="/api/_forms">private fn</a><a href="/icons/b.svg">missing file</a><a href="https://example.org/nope">outside</a><h2 id="rungs-h"></h2>`);
  const { broken, brokenCount } = checkSite(dist, { vercel: { redirects: [{ source: '/nominate' }, { source: '/old', destination: '/gone/' }, { source: '/moved/:path*', destination: '/ladders/a/:path*' }] }, apiDir: api });
  const fromPage = broken.filter((b) => b.from === '/');
  assert.deepEqual(fromPage.map((b) => b.link).sort(), ['#gone', '/api/_forms', '/icons/b.svg', '/ladders/a/#nope', '/ladders/b/', '/old/', '/moved/#nope'].sort());
  // The /old redirect itself is also reported once, from vercel.json.
  assert.deepEqual(broken.filter((b) => b.from !== '/').map((b) => [b.from, b.link]), [['vercel.json', '/old']]);
  assert.equal(brokenCount, 8);
});

test('checkSite checks every vercel.json redirect and rewrite destination, with its #fragment, even when nothing links to it', () => {
  const dist = mkTmp('fr-redir-');
  put(dist, 'adopt/index.html', '<h2 id="back"></h2>');
  put(dist, 'feed/v1/index.json', '{}');
  put(dist, 'index.html', '<p>no links</p>');
  const { broken } = checkSite(dist, { vercel: { redirects: [
    { source: '/sponsors', destination: '/adopt/#back' },
    { source: '/old/:path*', destination: '/adopt/:path*' },
    { source: '/gh', destination: 'https://github.com/First-Rungs' },
    { source: '/bad-id', destination: '/adopt/#front' },
    { source: '/gone', destination: '/nowhere/' },
    { source: '/q', destination: '/adopt/?from=q#back' },
    { source: '/no-dest' }], rewrites: [
    { source: '/ladders.json', destination: '/feed/v1/index.json' },
    { source: '/lost.json', destination: '/feed/v2/index.json' }] } });
  assert.deepEqual(broken.map((b) => [b.from, b.link]).sort(), [['vercel.json', '/bad-id'], ['vercel.json', '/gone'], ['vercel.json', '/lost.json']]);
  assert.match(broken.find((b) => b.link === '/lost.json').why, /^rewrites to/);
});

test('a link to a redirect whose destination has a #fragment resolves to that page', () => {
  const dist = mkTmp('fr-redir-link-');
  put(dist, 'adopt/index.html', '<h2 id="back"></h2>');
  put(dist, 'index.html', '<a href="/sponsors/">sponsors</a>');
  const { broken } = checkSite(dist, { vercel: { redirects: [{ source: '/sponsors', destination: '/adopt/#back' }] } });
  assert.deepEqual(broken, []);
});

test('an icon in a shared SVG file must exist there', () => {
  const dist = mkTmp('fr-sprite-');
  fs.mkdirSync(path.join(dist, 'icons'));
  fs.writeFileSync(path.join(dist, 'icons', 'sprite.svg'), '<svg><symbol id="chess"/></svg>');
  fs.writeFileSync(path.join(dist, 'index.html'), '<svg><use href="/icons/sprite.svg?v=1#chess"/></svg><svg><use href="/icons/sprite.svg?v=1#gone"/></svg>');
  assert.deepEqual(checkSite(dist).broken.map((b) => b.link), ['/icons/sprite.svg?v=1#gone']);
});
