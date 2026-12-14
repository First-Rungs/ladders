// tools/outbound.mjs: no tracking and no third-party requests on the built site (Apache-2.0).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { mkTmp } from './tmpdir.mjs';
import { checkOutbound, htmlLoads, jsLoads, cssLoads, outsideHost, isPrivate } from '../tools/outbound.mjs';

const put = (dir, rel, text) => { const f = path.join(dir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); };
const PLAUSIBLE = '<script async src="https://plausible.io/js/pa-abc_123.js"></script>';

test('outsideHost ignores relative, same-site, data: and template URLs', () => {
  for (const u of ['/fonts/a.woff2', 'img/a.png', 'https://firstrungs.org/x', '//www.firstrungs.org/x', 'data:image/svg+xml,x', '#top', 'https://${host}/x', 'mailto:a@b.c']) assert.equal(outsideHost(u), null, u);
  assert.equal(outsideHost('https://fonts.googleapis.com/css2'), 'fonts.googleapis.com');
  assert.equal(outsideHost('//cdn.example.org/a.js'), 'cdn.example.org');
});

test('htmlLoads reads loading tags but not plain links or canonical', () => {
  const html = `<a href="https://example.org/">link</a><link rel="canonical" href="https://firstrungs.org/">
<link rel="stylesheet" href="https://fonts.googleapis.com/css"><link rel="preconnect" href="https://cdn.example.org">
<img src="/a.png" srcset="https://img.example.org/a.png 2x"><iframe src="https://www.youtube.com/embed/x"></iframe>
<form action="https://forms.example.org/post"></form><video poster="https://v.example.org/p.jpg"></video>
<!-- <script src="https://commented.example.org/x.js"></script> -->`;
  const hosts = htmlLoads(html).map((l) => outsideHost(l.url)).filter(Boolean).sort();
  assert.deepEqual(hosts, ['cdn.example.org', 'fonts.googleapis.com', 'forms.example.org', 'img.example.org', 'v.example.org', 'www.youtube.com']);
});

test('inline styles and scripts are read; JSON-LD is not', () => {
  const html = `<style>@import "https://a.example.org/x.css"; .x{background:url(https://b.example.org/b.png)}</style>
<p style="background:url('https://c.example.org/c.png')"></p><script>fetch("https://d.example.org/api")</script>
<script type="application/ld+json">{"url":"https://e.example.org/"}</script>`;
  assert.deepEqual(htmlLoads(html).map((l) => outsideHost(l.url)).filter(Boolean).sort(), ['a.example.org', 'b.example.org', 'c.example.org', 'd.example.org']);
});

test('jsLoads finds fixed outside requests, not share links or navigations', () => {
  const code = `fetch('https://a.example.org/x'); navigator.sendBeacon("https://b.example.org/e", d);
import x from 'https://c.example.org/m.js'; const w = new Worker(\`//d.example.org/w.js\`); img.src = 'https://e.example.org/p.gif';
xhr.open('POST', 'https://f.example.org/'); location.href = 'https://g.example.org/'; ['X', \`https://x.com/intent/tweet?text=\${t}\`];
fetch('/api/request'); fetch(\`\${base}/feed/v1/index.json\`);`;
  assert.deepEqual(jsLoads(code).map((l) => outsideHost(l.url)).filter(Boolean).sort(), ['a.example.org', 'b.example.org', 'c.example.org', 'd.example.org', 'e.example.org', 'f.example.org']);
});

test('review catches: fixed host with templated path, setAttribute, formaction, entity-quoted inline style', () => {
  assert.equal(outsideHost('https://api.example.org/${id}'), 'api.example.org');
  assert.equal(outsideHost('https://${host}/x'), null);
  assert.equal(outsideHost('https://firstrungs.org/${p}'), null);
  const js = 'fetch(`https://a.example.org/v1/${id}`); el.setAttribute("src", "https://b.example.org/p.gif");';
  assert.deepEqual(jsLoads(js).map((l) => outsideHost(l.url)).filter(Boolean).sort(), ['a.example.org', 'b.example.org']);
  const html = '<button formaction="https://c.example.org/post">Go</button><div style="background:url(&quot;https://d.example.org/a.png&quot;)"></div>';
  assert.deepEqual(htmlLoads(html).map((l) => outsideHost(l.url)).filter(Boolean).sort(), ['c.example.org', 'd.example.org']);
});

test('cssLoads reads url() in every quoting style', () => {
  assert.deepEqual(cssLoads(`a{src:url(/f.woff2)} b{x:url("https://h.example.org/1")} c{x:url( 'https://h.example.org/2' )}`).map((l) => l.url),
    ['/f.woff2', 'https://h.example.org/1', 'https://h.example.org/2']);
});

test('private pages are the Climb Card, web app, design system and video sign-up', () => {
  for (const p of ['/card/', '/card/x', '/app/', '/app', '/design-system/', '/videos/join/']) assert.ok(isPrivate(p), p);
  for (const p of ['/', '/cards/', '/apps/', '/videos/', '/ladders/app/']) assert.ok(!isPrivate(p), p);
});

test('checkOutbound allows only the Plausible script, only on public pages', () => {
  const dist = mkTmp('fr-outbound-');
  put(dist, 'index.html', `${PLAUSIBLE}<link rel="preload" href="/fonts/a.woff2" as="font">`);
  put(dist, 'ladders/a/index.html', `${PLAUSIBLE}<a href="https://www.osha.gov/">OSHA</a>`);
  let r = checkOutbound(dist);
  assert.deepEqual(r.findings, []);
  assert.equal(r.analyticsPages, 2);

  put(dist, 'card/index.html', PLAUSIBLE);
  put(dist, 'app/index.html', '<script src="/app/app.js"></script>');
  put(dist, 'app/app.js', 'fetch("https://sync.example.org/records", { method: "POST" })');
  put(dist, 'about/index.html', `${PLAUSIBLE}<script src="https://plausible.io/js/script.tagged-events.js"></script><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=X">`);
  put(dist, 'style.css', '@font-face{src:url(https://fonts.gstatic.com/x.woff2)}');
  r = checkOutbound(dist);
  const whys = r.findings.map((f) => `${f.from} ${f.why}`).sort();
  assert.deepEqual(whys, [
    '/about/ link rel=stylesheet from fonts.googleapis.com',
    '/about/ script from plausible.io',
    '/app/app.js js fetch() from sync.example.org',
    '/card/ analytics on a private page',
    '/style.css css url() from fonts.gstatic.com',
  ]);
});
