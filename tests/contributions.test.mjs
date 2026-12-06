// npm test: contributions are measured from git history (lines changed per person,
// bots and AI-drafted commits skipped, co-authors credited), ranked, and shown on /reviewers/ and ladder pages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { historyContributions, loadContributions, contributionsFor, topTenPercent, isBot, loginFromEmail } from '../tools/contributions.mjs';
import { loadPeople } from '../tools/contributors.mjs';
import { mkTmp } from './tmpdir.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

function fixtureRepo() {
  const dir = mkTmp('fr-git-');
  const g = (...a) => execFileSync('git', ['-C', dir, ...a], { stdio: 'pipe', env: { ...process.env, GIT_CONFIG_GLOBAL: '/dev/null' } });
  g('init', '-q');
  const commit = (name, email, file, lines, msg) => {
    fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    fs.appendFileSync(path.join(dir, file), 'x\n'.repeat(lines));
    g('add', '-A');
    g('-c', `user.name=${name}`, '-c', `user.email=${email}`, 'commit', '-q', '-m', msg);
  };
  commit('Ada Example', 'ada@example.com', 'ladders/chess/ladder.yaml', 5, 'Ada adds');
  commit('Ben Sample', '42+bensample@users.noreply.github.com', 'ladders/chess/rungs/10.md', 3, 'Ben adds\n\nCo-authored-by: Ada Example <ada@example.com>');
  commit('Jordan Merger', 'jm@example.com', 'ladders/hiking/ladder.yaml', 40, 'AI draft merged by a person\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>');
  commit('First Rungs Coordinator', 'noreply@firstrungs.org', 'ops/LOG.md', 100, 'bot work');
  commit('dependabot[bot]', '49699333+dependabot[bot]@users.noreply.github.com', 'package.json', 50, 'bump');
  commit('Ben Sample', 'ben@example.com', 'package-lock.json', 1000, 'lockfile only');
  commit('Ada Example', 'ada@example.com', 'articles/chess.md', 2, 'article');
  return dir;
}

test('lines changed per person, bots and AI-drafted commits skipped, co-authors credited, ladders tallied', () => {
  const dir = fixtureRepo();
  const people = historyContributions(dir);
  assert.deepEqual(people.map((p) => [p.name, p.lines, p.ladders]), [
    ['Ada Example', 10, { chess: 10 }],
    ['Ben Sample', 3, { chess: 3 }],
  ]);
  assert.equal(people.find((p) => p.name === 'Ben Sample').login, 'bensample');
  assert.equal(loadContributions(dir, { fetchHistory: false }).source, 'history');
  fs.rmSync(dir, { recursive: true, force: true });
});

test('bot and login helpers', () => {
  assert.ok(isBot('Claude', 'noreply@anthropic.com'));
  assert.ok(!isBot('Claude Monet', 'claude@example.com'), 'a person named Claude is a person');
  assert.ok(isBot('First Rungs Coordinator', 'noreply@firstrungs.org'));
  assert.ok(isBot('vercel[bot]', 'x@y'));
  assert.ok(isBot('Copilot', '198982749+Copilot@users.noreply.github.com'));
  assert.ok(!isBot('Jordan Clive', 'jordan@example.com'));
  assert.equal(loginFromEmail('5431582+JordanCClive@users.noreply.github.com'), 'jordancclive');
  assert.equal(loginFromEmail('a@b.com'), null);
});

test('matching by GitHub login or name, and the top 10% rule', () => {
  const hist = [{ name: 'Ben S.', login: 'bensample', lines: 7, ladders: { a: 7 } }, { name: 'Ada Example', login: null, lines: 4, ladders: { a: 1, b: 3 } }];
  assert.deepEqual(contributionsFor({ name: 'Ben Sample', github: 'BenSample' }, hist), { lines: 7, ladders: { a: 7 } });
  assert.deepEqual(contributionsFor({ name: 'ada example' }, hist), { lines: 4, ladders: { a: 1, b: 3 } });
  assert.deepEqual(contributionsFor({ name: 'Nobody' }, hist), { lines: 0, ladders: {} });
  const ranked = Array.from({ length: 25 }, (_, i) => ({ name: `P${i}`, lines: 100 - i }));
  assert.deepEqual([...topTenPercent(ranked)], ['p0', 'p1', 'p2']);
  assert.deepEqual([...topTenPercent([{ name: 'Solo', lines: 1 }])], ['solo']);
  assert.deepEqual([...topTenPercent([{ name: 'Zero', lines: 0 }])], []);
  assert.deepEqual([...topTenPercent([{ name: 'Reviewer', lines: 0, reviewed: 23 }, { name: 'Founder', lines: 0, reviewed: 0 }])], ['reviewer']);
});

test('/reviewers/ lists consented maintainers and reviewers by activity, is linked from the footer, and /contributors/ redirects there', () => {
  const dir = mkTmp('fr-contrib-page-');
  execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, FR_SITE_OUT: dir }, stdio: 'pipe' });
  const page = fs.readFileSync(path.join(dir, 'reviewers', 'index.html'), 'utf8');
  const listed = [...page.matchAll(/<li class="(?:pcard|rv)" data-item[^>]*>[\s\S]*?<b(?: class="pname")?>([^<]+)<\/b>/g)].map((m) => m[1]);
  assert.deepEqual(listed.sort(), loadPeople(ROOT).map((p) => p.name).sort());
  assert.match(page, /data-scope="people-list"/);
  assert.match(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), /<a href="\/reviewers\/">Reviewers<\/a>/);
  const redirects = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8')).redirects;
  for (const src of ['/contributors', '/contributors/']) assert.ok(redirects.some((r) => r.source === src && r.destination === '/reviewers/'), src);
  fs.rmSync(dir, { recursive: true, force: true });
});
