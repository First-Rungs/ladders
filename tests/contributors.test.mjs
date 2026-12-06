// npm test: the homepage contributor stat counts each person credited by name once,
// skips the organization's own credit, and matches the ladder files on the built page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { contributorNames, expertReviewerNames, maintainerNames, loadPeople, peopleProblems, domainMaintainers, reviewsFor } from '../tools/contributors.mjs';
import { mkTmp } from './tmpdir.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

test('counts the founder and each credited person once, not the organization', () => {
  const ladders = [
    { contributors_and_reviewers: [{ name: 'First Rungs', role: 'founding maintainer (drafted with AI)' }, { name: 'Ada Example', role: 'reviewer' }], maintainers: [] },
    { contributors_and_reviewers: [{ name: '  ada  example ', role: 'expert reviewer' }, { name: 'Ben Sample', role: 'author' }], maintainers: ['Cy Person'] },
    { contributors_and_reviewers: [{ name: 'Anonymous', role: 'suggested a change' }] },
    {},
  ];
  assert.deepEqual(contributorNames(ladders, { founders: ['Jordan Clive'] }), ['Jordan Clive', 'Ada Example', 'Ben Sample', 'Cy Person']);
  assert.deepEqual(contributorNames([{ maintainers: ['jordan clive'] }], { founders: ['Jordan Clive'] }), ['Jordan Clive']);
});

test('expert reviewers are people credited with an expert or review role, maintainers and founders included', () => {
  const l = {
    maintainers: [{ name: 'Cy Person', github: 'cy' }, 'Dee Name'],
    contributors_and_reviewers: [
      { name: 'First Rungs', role: 'founding maintainer (drafted with AI)' },
      { name: 'Ada Example', role: 'expert reviewer' },
      { name: 'Ben Sample', role: 'suggested a wording fix' },
      { name: 'cy person', role: 'reviewer' },
    ],
  };
  assert.deepEqual(expertReviewerNames([l]), ['Ada Example', 'cy person']);
  assert.deepEqual(maintainerNames([l]), ['Jordan Clive', 'Cy Person', 'Dee Name']);
  assert.deepEqual(expertReviewerNames([{ contributors_and_reviewers: [{ name: 'Jordan Clive', role: 'expert reviewer' }, { name: 'Eve', role: 'maintainer' }] }]), ['Jordan Clive'], 'a maintainer or founder who reviews counts; a maintainer credit does not');
  assert.deepEqual(expertReviewerNames([{}]), []);
});

test('the homepage counts expert reviewers from the ladder files', () => {
  const ldir = path.join(ROOT, 'ladders');
  const ladders = fs.readdirSync(ldir).filter((id) => fs.existsSync(path.join(ldir, id, 'ladder.yaml')))
    .map((id) => YAML.parse(fs.readFileSync(path.join(ldir, id, 'ladder.yaml'), 'utf8')));
  const count = expertReviewerNames(ladders).length;
  assert.ok(count >= 1);
  const dir = mkTmp('fr-contrib-');
  execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, FR_SITE_OUT: dir }, stdio: 'pipe' });
  const home = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const word = count === 1 ? 'expert reviewer' : 'expert reviewers';
  assert.match(home, new RegExp(`<span><b>${count.toLocaleString('en-US')}</b> ${word}</span>`));
  assert.match(home, /<section class="hsec made-sec" aria-labelledby="made-h"><h2 id="made-h">How every ladder is made<\/h2>/);
  assert.match(home, /Expert maintained/);
  // The review form asks who referred the reviewer (optional) and sends it.
  const form = fs.readFileSync(path.join(dir, 'ladders', 'hiking', 'review', 'index.html'), 'utf8');
  assert.match(form, /<label class="f" for="rv-ref">Who referred you\? <span class="hint opt">\(optional\)<\/span><\/label>/);
  assert.match(form, /<input id="rv-ref" type="text" name="referredBy" maxlength="120"/);
  assert.ok(!/id="rv-ref"[^>]*required/.test(form), 'optional');
  assert.match(form, /referredBy:fd\.get\('referredBy'\)/);
  // "Referred by" shows on the public credit where both people consented (community/contributors.yaml).
  const revs = fs.readFileSync(path.join(dir, 'reviewers', 'index.html'), 'utf8');
  assert.match(revs, /<b>Samantha Clive<\/b>.*?Referred by Jordan Clive/s);
  for (const id of fs.readdirSync(ldir).filter((x) => fs.existsSync(path.join(ldir, x, 'ladder.yaml')))) {
    const l = YAML.parse(fs.readFileSync(path.join(ldir, id, 'ladder.yaml'), 'utf8'));
    const k = expertReviewerNames([l]).length;
    const page = fs.readFileSync(path.join(dir, 'ladders', id, 'index.html'), 'utf8');
    assert.match(page, new RegExp(`<p class="xcount">.*<b>${k}</b> expert reviewers?`), id);
  }
  fs.rmSync(dir, { recursive: true, force: true });
});

test('community/contributors.yaml is well formed, and only consented people load', () => {
  assert.deepEqual(peopleProblems(ROOT), []);
  const tmp = mkTmp('fr-people-');
  fs.mkdirSync(path.join(tmp, 'community'));
  fs.writeFileSync(path.join(tmp, 'community', 'contributors.yaml'), YAML.stringify({ contributors: [
    { name: 'Ada Example', headline: 'Chef', summary: 'Cooks.', linkedin: 'https://www.linkedin.com/in/ada-example/', consent: true },
    { name: 'Ben Sample', headline: 'Pilot', summary: 'Flies.', consent: false },
    { name: 'Cy Person', headline: 'x'.repeat(81), summary: 'Hi.', linkedin: 'https://example.com/cy', consent: 'yes' },
  ] }));
  assert.deepEqual(loadPeople(tmp).map((p) => p.name), ['Ada Example']);
  const problems = peopleProblems(tmp).join('\n');
  assert.match(problems, /Cy Person\): headline is over 80/);
  assert.match(problems, /Cy Person\): linkedin must be/);
  assert.match(problems, /Cy Person\): consent must be true or false/);
  fs.writeFileSync(path.join(tmp, 'community', 'contributors.yaml'), YAML.stringify({ contributors: [
    { name: 'Dee Name', headline: 'x', summary: 'y', linkedin: 'javascript:alert(1)', consent: true },
  ] }));
  assert.equal(loadPeople(tmp)[0].linkedin, undefined, 'a non-LinkedIn link is dropped');
  fs.writeFileSync(path.join(tmp, 'community', 'contributors.yaml'), YAML.stringify({ contributors: [
    { name: 'Eve Photo', headline: 'x', summary: 'y', photo: 'eve.webp', consent: true },
    { name: 'Fay Bad', headline: 'x', summary: 'y', photo: '../../etc/passwd', consent: true },
  ] }));
  assert.equal(loadPeople(tmp)[0].photo, undefined, 'a photo whose file is missing is dropped');
  fs.mkdirSync(path.join(tmp, 'site', 'public', 'people'), { recursive: true });
  fs.writeFileSync(path.join(tmp, 'site', 'public', 'people', 'eve.webp'), '');
  assert.equal(loadPeople(tmp)[0].photo, 'eve.webp');
  assert.equal(loadPeople(tmp)[1].photo, undefined, 'an unsafe photo name is dropped');
  assert.match(peopleProblems(tmp).join('\n'), /Fay Bad\): photo must be a file name/);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test('referred_by: optional, a name, and shown only when both people consented', () => {
  const live = YAML.parse(fs.readFileSync(path.join(ROOT, 'community', 'contributors.yaml'), 'utf8')).contributors;
  const by = Object.fromEntries(live.map((p) => [p.name, p.referred_by]));
  assert.equal(by['Jordan Clive'], 'Jordan Clive');
  assert.equal(by['Samantha Clive'], 'Jordan Clive');
  assert.equal(loadPeople(ROOT).find((p) => p.name === 'Samantha Clive').referred_by, 'Jordan Clive');
  const tmp = mkTmp('fr-ref-');
  fs.mkdirSync(path.join(tmp, 'community'));
  const put = (list) => fs.writeFileSync(path.join(tmp, 'community', 'contributors.yaml'), YAML.stringify({ contributors: list }));
  put([
    { name: 'Ada Example', headline: 'x', referred_by: 'ben  sample', consent: true },
    { name: 'Ben Sample', headline: 'x', referred_by: 'Ben Sample', consent: true },
    { name: 'Cy Person', headline: 'x', consent: true },
  ]);
  assert.deepEqual(peopleProblems(tmp), []);
  const ok = Object.fromEntries(loadPeople(tmp).map((p) => [p.name, p.referred_by]));
  assert.deepEqual(ok, { 'Ada Example': 'Ben Sample', 'Ben Sample': 'Ben Sample', 'Cy Person': undefined }, 'shown as the referrer\'s listed name; self-referral allowed; optional');
  put([
    { name: 'Ada Example', headline: 'x', referred_by: 'Dee Private', consent: true },
    { name: 'Ben Sample', headline: 'x', referred_by: 'Eve Unsure', consent: true },
    { name: 'Eve Unsure', headline: 'x', consent: false },
    { name: 'Fay Odd', headline: 'x', referred_by: '', consent: true },
    { name: 'Gus Long', headline: 'x', referred_by: 'y'.repeat(121), consent: true },
  ]);
  const problems = peopleProblems(tmp).join('\n');
  assert.match(problems, /Ada Example\): referred_by must name a person listed here with consent: true/);
  assert.match(problems, /Ben Sample\): referred_by must name a person listed here with consent: true/);
  assert.match(problems, /Fay Odd\): referred_by, when given, must be a name/);
  assert.match(problems, /Gus Long\): referred_by is over 120 characters/);
  assert.ok(loadPeople(tmp).every((p) => p.referred_by === undefined), 'never shown unless the referrer consented');
  fs.rmSync(tmp, { recursive: true, force: true });
});

test('domain maintainers are grouped by person with the ladders they maintain', () => {
  const ms = domainMaintainers([
    { id: 'a', name: 'A', maintainers: [{ name: 'Ada Example', github: 'ada' }, 'First Rungs'] },
    { id: 'b', name: 'B', maintainers: ['ada example', 'Ben Sample'] },
  ]);
  assert.deepEqual(ms.map((m) => [m.name, m.ladders.map((l) => l.id)]), [['Ada Example', ['a', 'b']], ['Ben Sample', ['b']]]);
});

test('homepage shows maintainers in the card strip and expert reviewers in lighter rows; /about puts Who we are above the founder note', () => {
  const dir = mkTmp('fr-people-site-');
  execFileSync(process.execPath, [path.join(ROOT, 'site', 'build.mjs')], { env: { ...process.env, FR_SITE_OUT: dir }, stdio: 'pipe' });
  const home = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const strip = home.match(/<div class="pstrip"[\s\S]*?<\/div>/)[0];
  for (const p of loadPeople(ROOT)) {
    if (p.photo) {
      assert.ok(home.includes(`src="/people/${p.photo}"`), `${p.name} photo`);
      assert.ok(fs.existsSync(path.join(dir, 'people', p.photo)), `${p.photo} is copied to the site`);
    }
  }
  const rows = home.match(/<ul class="rvlist">[\s\S]*?<\/ul>/)[0];
  const all = fs.readdirSync(path.join(ROOT, 'ladders')).filter((id) => fs.existsSync(path.join(ROOT, 'ladders', id, 'ladder.yaml'))).map((id) => YAML.parse(fs.readFileSync(path.join(ROOT, 'ladders', id, 'ladder.yaml'), 'utf8')));
  const revs = new Set(expertReviewerNames(all).map((x) => x.toLowerCase()));
  const maint = new Set(maintainerNames(fs.readdirSync(path.join(ROOT, 'ladders')).filter((id) => fs.existsSync(path.join(ROOT, 'ladders', id, 'ladder.yaml'))).map((id) => YAML.parse(fs.readFileSync(path.join(ROOT, 'ladders', id, 'ladder.yaml'), 'utf8')))).map((x) => x.toLowerCase()));
  for (const p of loadPeople(ROOT)) {
    const nm = p.name.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    if (maint.has(p.name.toLowerCase())) assert.ok(strip.includes(`<b class="pname">${nm}</b>`), `${p.name} in the maintainers strip`);
    else if (revs.has(p.name.toLowerCase())) assert.ok(rows.includes(`<b>${nm}</b>`) && !strip.includes(nm), `${p.name} in the reviewer rows`);
  }
  assert.ok(home.indexOf('class="statline"') < home.indexOf('class="pstrip"'), 'stat sits above the strip');
  const about = fs.readFileSync(path.join(dir, 'about', 'index.html'), 'utf8');
  assert.ok(about.indexOf('id="who"') > -1 && about.indexOf('id="who"') < about.indexOf('id="founder"'));
  fs.rmSync(dir, { recursive: true, force: true });
});

test('reviewsFor sums can-dos reviewed per ladder, matching names loosely', () => {
  const ladders = [
    { id: 'hiking', contributors_and_reviewers: [{ name: 'Sam Example', role: 'expert reviewer', can_dos_reviewed: 23 }] },
    { id: 'camping', contributors_and_reviewers: [{ name: ' sam  example', role: 'reviewer', can_dos_reviewed: 4 }, { name: 'Other', can_dos_reviewed: 9 }] },
    { id: 'knots', contributors_and_reviewers: [{ name: 'Sam Example', role: 'author' }] },
  ];
  assert.deepEqual(reviewsFor({ name: 'Sam Example' }, ladders), { reviewed: 27, reviewedOn: { hiking: 23, camping: 4 } });
  assert.deepEqual(reviewsFor({ name: 'Nobody' }, ladders), { reviewed: 0, reviewedOn: {} });
});

test('a consented person with no summary is valid', () => {
  const dir = mkTmp('fr-people-');
  fs.mkdirSync(path.join(dir, 'community'));
  fs.writeFileSync(path.join(dir, 'community/contributors.yaml'), 'contributors:\n  - name: Sam Example\n    headline: Expert reviewer, Hiking\n    consent: true\n');
  assert.deepEqual(peopleProblems(dir), []);
  assert.equal(loadPeople(dir)[0].name, 'Sam Example');
});
