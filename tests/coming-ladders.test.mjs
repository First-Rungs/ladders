// npm test: /ladders lists catalogued-but-not-yet-written ladders as "Coming" in their category, unlinked,
// each with a Request button whose ID the request function accepts, and a "Coming" filter.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mkTmp } from './tmpdir.mjs';
import { isKnown } from '../api/_requests.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

test('/ladders shows every catalog row without a ladder as Coming, with a Request button', () => {
  const live = new Set(fs.readdirSync(path.join(ROOT, 'ladders')).filter((d) => fs.existsSync(path.join(ROOT, 'ladders', d, 'ladder.yaml'))));
  const [, ...rows] = fs.readFileSync(path.join(ROOT, 'catalog', 'catalog.csv'), 'utf8').trim().split(/\r?\n/);
  const coming = [...new Set(rows.map((r) => r.split(',')[0]).filter((id) => id && !live.has(id)))];
  const dir = mkTmp('firstrungs-site-');
  execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, FR_SITE_OUT: dir }, stdio: 'pipe' });
  const html = fs.readFileSync(path.join(dir, 'ladders', 'index.html'), 'utf8');
  const shown = [...html.matchAll(/data-kind="coming">[\s\S]*?data-req-kind="ladder" data-req-id="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual([...shown].sort(), [...coming].sort(), 'every unwritten catalog row, once');
  for (const id of shown) {
    assert.ok(isKnown('ladder', id), `${id} is accepted by /api/request`);
    assert.ok(!html.includes(`href="/ladders/${id}/"`), `${id} has no page yet, so no link`);
  }
  if (coming.length) {
    assert.match(html, /<input type="radio" name="kind" value="coming">/);
    assert.match(html, new RegExp(`${coming.length} ladders in the <a [^>]*>catalog</a> are coming`));
    assert.match(html, /<details data-fgroup class="coming"><summary class="subhead"><svg[\s\S]*?<\/svg>Coming <span class="count">\d+<\/span><\/summary>/);
  }
});
