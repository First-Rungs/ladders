// npm test: tools/page-weight.mjs catches a missing or stale stylesheet link, CSS pasted into pages and oversized pages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkTmp } from './tmpdir.mjs';
import { checkWeight, pageProblems, MAX_INLINE_KB, MAX_CSS_KB } from '../tools/page-weight.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const V = 'abc1234567';
const LINK = `<link rel="stylesheet" href="/css/site.css?v=${V}">`;
const problems = (rel, html) => pageProblems(rel, html, V).problems;

test('a page links the current shared stylesheet once', () => {
  assert.deepEqual(problems('about/index.html', LINK), []);
  assert.match(problems('about/index.html', '<p>x</p>')[0], /no shared stylesheet/);
  assert.match(problems('about/index.html', LINK.replace(V, 'old'))[0], /v=old/);
  assert.equal(problems('about/index.html', LINK + LINK).length, 1);
  assert.match(problems('about/index.html', LINK.replace('stylesheet', 'prefetch'))[0], /no shared stylesheet/, 'a prefetch does not style the page');
  assert.match(problems('about/index.html', `<!-- ${LINK} -->`)[0], /no shared stylesheet/, 'a commented-out link does not load');
  assert.match(problems('about/index.html', `${LINK}<link href='/css/extra.css' rel='stylesheet'>`)[0], /extra\.css/, 'a second stylesheet');
  assert.deepEqual(problems('app/index.html', '<style>a{}</style>'), [], 'the app carries its own CSS');
});

test('shared CSS pasted into a page and oversized pages fail', () => {
  assert.match(problems('about/index.html', `${LINK}<style>${'a'.repeat((MAX_INLINE_KB + 1) * 1024)}</style>`)[0], /CSS inside the page/);
  const noise = crypto.randomBytes(60 * 1024).toString('base64');
  assert.match(problems('about/index.html', LINK + noise)[0], /KB gzipped \(limit 40 KB\)/);
  assert.deepEqual(problems('careers/index.html', LINK + noise), [], 'long index pages have their own limit');
});

test('checkWeight reads a built folder and fails on an empty one', () => {
  const dir = mkTmp('firstrungs-weight-');
  assert.equal(checkWeight(dir).problems.length, 1, 'no stylesheet');
  fs.mkdirSync(path.join(dir, 'css'));
  fs.writeFileSync(path.join(dir, 'css', 'site.css'), 'a{}');
  assert.match(checkWeight(dir).problems[0][1], /no pages/);
  const v = crypto.createHash('sha256').update('a{}').digest('hex').slice(0, 10);
  fs.writeFileSync(path.join(dir, 'index.html'), LINK.replace(V, v));
  assert.deepEqual(checkWeight(dir).problems, []);
});

test('the shared stylesheet has a size limit of its own', () => {
  const dir = mkTmp('firstrungs-weight-css-');
  fs.mkdirSync(path.join(dir, 'css'));
  // Random bytes do not compress, so this is well over the limit once gzipped.
  const big = `/*${crypto.randomBytes((MAX_CSS_KB + 5) * 1024).toString('base64')}*/`;
  fs.writeFileSync(path.join(dir, 'css', 'site.css'), big);
  const v = crypto.createHash('sha256').update(big).digest('hex').slice(0, 10);
  fs.writeFileSync(path.join(dir, 'index.html'), LINK.replace(V, v));
  const { problems } = checkWeight(dir);
  assert.equal(problems.length, 1);
  assert.equal(problems[0][0], 'css/site.css');
  assert.match(problems[0][1], new RegExp(`limit ${MAX_CSS_KB} KB`));
});

test('the versioned stylesheet is cached, and only with its version', () => {
  const { headers } = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  const css = headers.find((h) => h.source === '/css/(.*)');
  assert.deepEqual(css.has, [{ type: 'query', key: 'v' }]);
  assert.match(css.headers.find((h) => h.key === 'Cache-Control').value, /max-age=[1-9]/);
});
