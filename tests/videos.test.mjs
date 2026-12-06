// npm test: the orientation videos (video/*.json → site/public/video/) are complete, match their scripts,
// download nothing until played, and are placed where visitors and reviewers will see them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dist = path.join(root, 'site', 'dist');
const NAMES = ['visitor', 'reviewer', 'maintainer'];
if (!fs.existsSync(path.join(dist, 'index.html'))) execFileSync('node', [path.join(root, 'site', 'build.mjs')], { stdio: 'ignore' });
const read = (rel) => fs.readFileSync(path.join(dist, rel), 'utf8');
const lineText = (l) => (typeof l === 'string' ? l : l.text);

for (const name of NAMES) {
  test(`${name} video: files, captions and transcript match the script`, () => {
    const spec = JSON.parse(fs.readFileSync(path.join(root, 'video', `${name}.json`), 'utf8'));
    const timing = JSON.parse(fs.readFileSync(path.join(root, 'video', `${name}.timing.json`), 'utf8'));
    for (const ext of ['mp4', 'vtt', 'jpg']) assert.ok(fs.existsSync(path.join(root, 'site', 'public', 'video', `${name}.${ext}`)), `${name}.${ext} is rendered`);
    const mb = fs.statSync(path.join(root, 'site', 'public', 'video', `${name}.mp4`)).size / 1e6;
    assert.ok(mb < 6, `${name}.mp4 stays small (${mb.toFixed(1)} MB)`);
    const lines = spec.scenes.flatMap((s) => s.lines.map(lineText));
    assert.deepEqual(timing.cues.map((c) => c.text), lines, 'timing.json was rendered from the current script (re-run tools/video/render.py)');
    const vtt = fs.readFileSync(path.join(root, 'site', 'public', 'video', `${name}.vtt`), 'utf8');
    assert.ok(vtt.startsWith('WEBVTT'));
    for (const l of lines) assert.ok(vtt.includes(l), `captions include: ${l}`);
    assert.ok(timing.duration < 150, 'stays short');
  });
}

test('videos are placed on the homepage, Contribute and Become a maintainer, and load nothing until played', () => {
  const home = read('index.html'), contribute = read('contribute/index.html'), maintain = read('contribute/maintain/index.html');
  assert.match(home, /src="\/video\/reviewer\.mp4"/);
  assert.match(home, /src="\/video\/visitor\.mp4"/, 'the visitor orientation is on the homepage');
  assert.ok(home.indexOf('/video/visitor.mp4') < home.indexOf('/video/reviewer.mp4'), 'the visitor video comes first');
  assert.ok(home.indexOf('id="why-h"') < home.indexOf('/video/visitor.mp4'), 'the visitor video sits below Why mastery, why now');
  assert.match(home, /<figure class="vid full"><video[^>]*poster="\/video\/visitor\.jpg"/, 'the visitor video spans the full body width');
  assert.ok(!home.includes('id="see-rung"'), 'the See a rung section is gone (Jordan, 6 Dec)');
  const visitor = JSON.parse(fs.readFileSync(path.join(root, 'video', 'visitor.json'), 'utf8'));
  assert.equal(visitor.poster, 'ladders', 'the visitor video rests on the 0 to 100 field ladder');
  assert.ok(visitor.poster_at > 0, 'the poster is taken partway into the ladders scene, before the skill ladders appear');
  assert.match(contribute, /src="\/video\/reviewer\.mp4"/);
  assert.match(contribute, /href="\/contribute\/maintain\/"/);
  assert.match(maintain, /src="\/video\/maintainer\.mp4"/);
  assert.match(maintain, /href="\/contribute\/nominate\/"/);
  const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  for (const src of ['/nominate', '/nominate/']) assert.ok((vercel.redirects || []).some((r) => r.source === src && r.destination === '/contribute/nominate/'), `firstrungs.org${src} goes to the nominate form`);
  assert.match(read('maintainers/index.html'), /href="\/contribute\/maintain\/"/);
  assert.match(read('ladders/culinary-arts/review/index.html'), /\/contribute\/maintain\//, 'the message after a review links to the maintainer video');
  for (const html of [home, contribute, maintain]) {
    for (const v of html.match(/<video[^>]*>/g) || []) assert.match(v, /preload="none"/);
    assert.match(html, /<track kind="captions"/);
    assert.match(html, /Read the transcript/);
    assert.ok(!/<(iframe|script)[^>]*src="[^"]*(youtube|vimeo|wistia)/i.test(html), 'no third-party player');
  }
});

test('the review page scripts still parse after the maintainer link in the thank-you message', () => {
  const html = read('ladders/culinary-arts/review/index.html');
  for (const [, js] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) assert.doesNotThrow(() => new Function(js));
});
