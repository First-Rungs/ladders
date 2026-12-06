// npm test: /ladders/<id>/mentor-guide/ lists every can-do of an authored ladder with its check, ID and gates,
// follows the parent ceiling (docs/LEARNER-RECORD.md section 3), and is linked from the ladder and rung pages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import YAML from 'yaml';
import matter from 'gray-matter';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dist = path.join(root, 'site', 'dist');
if (!fs.existsSync(path.join(dist, 'ladders', 'ux-design', 'mentor-guide', 'index.html'))) execFileSync('node', [path.join(root, 'site', 'build.mjs')], { stdio: 'ignore' });

const ladderDirs = fs.readdirSync(path.join(root, 'ladders')).filter((d) => fs.existsSync(path.join(root, 'ladders', d, 'ladder.yaml')));
const load = (id) => {
  const y = YAML.parse(fs.readFileSync(path.join(root, 'ladders', id, 'ladder.yaml'), 'utf8'));
  const dir = path.join(root, 'ladders', id, 'rungs');
  const rungs = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => matter(fs.readFileSync(path.join(dir, f), 'utf8')).data) : [];
  return { ...y, rungs };
};
const guide = (id) => path.join(dist, 'ladders', id, 'mentor-guide', 'index.html');

test('every authored ladder with can-dos has a guide holding each can-do ID and check; reference ladders have none', () => {
  let n = 0;
  for (const id of ladderDirs) {
    const l = load(id);
    const cds = l.rungs.flatMap((r) => r.can_dos || []);
    if (l.kind === 'reference' || !cds.length) { assert.ok(!fs.existsSync(guide(id)), `${id}: no guide expected`); continue; }
    const html = fs.readFileSync(guide(id), 'utf8');
    for (const c of cds) assert.ok(html.includes(`id="${c.id}"`), `${id}: ${c.id} listed`);
    assert.equal((html.match(/class="mg-item"/g) || []).length, cds.length, `${id}: one item per can-do`);
    n++;
  }
  assert.ok(n > 10, 'guides were built');
});

test('a field guide shows gates, the parent ceiling, a print button and collects nothing', () => {
  const html = fs.readFileSync(guide('ux-design'), 'utf8');
  assert.match(html, /<h1>User Experience Design<\/h1>/);
  assert.match(html, /class="eyebrow">Mentor guide/);
  assert.match(html, /Safety Gate/, 'gated can-do shows its gate');
  assert.match(html, /Rung 20:[\s\S]*?A parent can check this rung\./);
  assert.match(html, /Rung 40:[\s\S]*?A mentor the parent trusts checks this rung\./);
  assert.match(html, /data-print hidden/, 'print button appears only with JavaScript');
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  assert.ok(main.length > 1000 && !/<form|localStorage|fetch\(|<input/.test(main), 'the guide itself collects and stores nothing');
});

test('ladder and rung pages link to the guide', () => {
  assert.match(fs.readFileSync(path.join(dist, 'ladders', 'ux-design', 'index.html'), 'utf8'), /href="\/ladders\/ux-design\/mentor-guide\/"/);
  assert.match(fs.readFileSync(path.join(dist, 'ladders', 'ux-design', '20', 'index.html'), 'utf8'), /href="\/ladders\/ux-design\/mentor-guide\/#ux-design-20-head-1"/);
});
