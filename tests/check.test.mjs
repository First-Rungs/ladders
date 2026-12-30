// npm test: proves each automatic check passes good ladders and fires on bad ones.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { runChecks, voiceProblems, checkVoiceFiles, cutOffValues, checkCommunityYaml } from '../tools/check.mjs';
import { mkTmp } from './tmpdir.mjs';

const FIX = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures');
const checksFired = (errors) => new Set(errors.map((e) => e.check));
const tmpCopy = (src) => {
  const dir = mkTmp('firstrungs-');
  fs.cpSync(src, path.join(dir, 'ladders'), { recursive: true });
  return dir;
};

test('valid fixtures (field, skill, reference) pass every check', () => {
  const { ladders, errors } = runChecks(path.join(FIX, 'valid'));
  assert.deepEqual(ladders, ['example-field', 'example-reference', 'example-skill']);
  assert.deepEqual(errors, []);
});

const cases = [
  ['schema-missing-version', 1, /required property 'version'/],
  ['skill-too-many-rungs', 2, /3-5 rungs, found 6/],
  ['missing-heart', 3, /no "heart" can-do/],
  ['bad-id', 4, /duplicate can-do ID/],
  ['bad-id', 4, /wrong-ladder-1-heart-1: ID must be "example-skill-1-heart-<n>"/],
  ['banned-wording', 5, /must start with "Can "/],
  ['banned-wording', 5, /percentage/],
  ['banned-wording', 5, /an age/],
  ['banned-wording', 9, /"kid"\/"kids"/],
  ['too-few-kinds', 6, /1 distinct kind/],
  ['too-few-kinds', 6, /not https/],
  ['missing-heading', 7, /missing heading "## What it looks like"/],
  ['reference-with-can-dos', 8, /carry no authored can-dos/],
];
for (const [name, check, re] of cases) {
  test(`check ${check} fires: ${name} ${re}`, () => {
    const { errors } = runChecks(path.join(FIX, 'invalid', name));
    assert.ok(errors.some((e) => e.check === check && re.test(e.msg)),
      `expected check ${check} matching ${re}; got:\n${errors.map((e) => `[${e.check}] ${e.msg}`).join('\n')}`);
  });
}

test('check 2 fires: field ladder missing rung 50 (list and file)', () => {
  const dir = tmpCopy(path.join(FIX, 'valid'));
  const lp = path.join(dir, 'ladders/example-field/ladder.yaml');
  fs.writeFileSync(lp, fs.readFileSync(lp, 'utf8').replace('  - 50\n', ''));
  fs.rmSync(path.join(dir, 'ladders/example-field/rungs/050.md'));
  const { errors } = runChecks(path.join(dir, 'ladders'));
  assert.ok(errors.some((e) => e.check === 2 && /must include 50/.test(e.msg)));
});

test('check 2 fires: rung listed but its file is missing', () => {
  const dir = tmpCopy(path.join(FIX, 'valid'));
  fs.rmSync(path.join(dir, 'ladders/example-field/rungs/070.md'));
  const { errors } = runChecks(path.join(dir, 'ladders'));
  assert.ok(errors.some((e) => e.check === 2 && /no file rungs\/070\.md/.test(e.msg)));
});

test('check 8 fires: reference ladder without external_standard', () => {
  const dir = tmpCopy(path.join(FIX, 'valid'));
  const lp = path.join(dir, 'ladders/example-reference/ladder.yaml');
  fs.writeFileSync(lp, fs.readFileSync(lp, 'utf8').replace(/external_standard:[\s\S]*?(?=credential_crosswalk)/, 'external_standard: null\n'));
  const { errors } = runChecks(path.join(dir, 'ladders'));
  assert.ok(errors.some((e) => e.check === 8 && /must have external_standard/.test(e.msg)));
});

const LIST_FORM = `external_standard:
  - name: Standard One
    publisher: Institution One
    url: https://example.org/one
    level_mapping:
      - external_level: One-A
        rung: 20
        url: https://example.org/one/a
      - external_level: One-B
        rung: 100
  - name: Standard Two
    publisher: Institution Two
    url: https://example.org/two
    note: Placed by First Rungs; the publisher has not linked it to Standard One.
    level_mapping:
      - external_level: Two-A
        rung: 30
        note: Our placement.
`;
const withRefStandard = (yaml) => {
  const dir = tmpCopy(path.join(FIX, 'valid'));
  const lp = path.join(dir, 'ladders/example-reference/ladder.yaml');
  fs.writeFileSync(lp, fs.readFileSync(lp, 'utf8').replace(/external_standard:[\s\S]*?(?=credential_crosswalk)/, yaml));
  return dir;
};

test('reference ladder may list several standards side by side', () => {
  const { errors } = runChecks(path.join(withRefStandard(LIST_FORM), 'ladders'));
  assert.deepEqual(errors, []);
});

test('check 8 fires: empty list of standards', () => {
  const { errors } = runChecks(path.join(withRefStandard('external_standard: []\n'), 'ladders'));
  assert.ok(errors.some((e) => e.check === 8 && /must have external_standard/.test(e.msg)));
});

test('check 8 fires: a level mapped to a rung the ladder does not list', () => {
  const { errors } = runChecks(path.join(withRefStandard(LIST_FORM.replace('rung: 30', 'rung: 35')), 'ladders'));
  assert.ok(errors.some((e) => e.check === 8 && /rung 35, which is not in ladder.yaml rungs/.test(e.msg)));
});

test('check 7 fires: reference rung page without a Summary', () => {
  const dir = tmpCopy(path.join(FIX, 'valid'));
  const rd = path.join(dir, 'ladders/example-reference/rungs');
  fs.mkdirSync(rd, { recursive: true });
  fs.writeFileSync(path.join(rd, '050.md'), '---\nladder: example-reference\nrung: 50\ntitle: Middle\n---\n\nNo heading here.\n');
  const { errors } = runChecks(path.join(dir, 'ladders'));
  assert.ok(errors.some((e) => e.check === 7 && /Summary/.test(e.msg)));
});

function gitRepoWithValid() {
  const dir = tmpCopy(path.join(FIX, 'valid'));
  const g = (...a) => execFileSync('git', a, { cwd: dir, stdio: 'pipe' });
  g('init', '-q', '-b', 'main');
  g('-c', 'user.name=t', '-c', 'user.email=t@example.org', 'add', '.');
  g('-c', 'user.name=t', '-c', 'user.email=t@example.org', 'commit', '-q', '-m', 'base');
  return dir;
}
const renameId = (dir) => {
  const rp = path.join(dir, 'ladders/example-field/rungs/050.md');
  fs.writeFileSync(rp, fs.readFileSync(rp, 'utf8').replace('example-field-50-head-1', 'example-field-50-head-2'));
};

test('check 4 fires: can-do ID changed against BASE_REF without a major bump', () => {
  const dir = gitRepoWithValid();
  renameId(dir);
  const { errors } = runChecks('ladders', { baseRef: 'HEAD', cwd: dir });
  assert.ok(errors.some((e) => e.check === 4 && /example-field-50-head-1: can-do ID exists on HEAD/.test(e.msg)),
    errors.map((e) => e.msg).join('\n'));
});

test('check 4 allows changed IDs when the major version goes up', () => {
  const dir = gitRepoWithValid();
  renameId(dir);
  const lp = path.join(dir, 'ladders/example-field/ladder.yaml');
  fs.writeFileSync(lp, fs.readFileSync(lp, 'utf8').replace('version: 1.0.0', 'version: 2.0.0'));
  const { errors } = runChecks('ladders', { baseRef: 'HEAD', cwd: dir });
  assert.deepEqual(errors, []);
});

// A renamed ladder (folder and IDs move together) passes check 4 with a rescale map, a major bump and a redirect.
function renameLadder(dir, { map = true, bump = true, redirect = true, drop = null } = {}) {
  const lad = path.join(dir, 'ladders');
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replaceAll('example-field', 'example-renamed')); } };
  walk(lad);
  fs.renameSync(path.join(lad, 'example-field'), path.join(lad, 'example-renamed'));
  const lp = path.join(lad, 'example-renamed/ladder.yaml');
  if (bump) fs.writeFileSync(lp, fs.readFileSync(lp, 'utf8').replace('version: 1.0.0', 'version: 2.0.0'));
  const ids = [];
  for (const f of fs.readdirSync(path.join(lad, 'example-renamed/rungs'))) for (const m of fs.readFileSync(path.join(lad, 'example-renamed/rungs', f), 'utf8').matchAll(/example-renamed-[\w-]+/g)) ids.push(m[0]);
  if (map) fs.writeFileSync(path.join(lad, 'example-renamed/rescale-map.csv'), ['old_id,new_id,wording', ...[...new Set(ids)].filter((x) => x !== drop).map((x) => `${x.replace('example-renamed', 'example-field')},${x},unchanged (ladder id renamed)`)].join('\n') + '\n');
  if (redirect) fs.writeFileSync(path.join(dir, 'vercel.json'), JSON.stringify({ redirects: [{ source: '/ladders/example-field/:path*', destination: '/ladders/example-renamed/:path*', permanent: true }] }));
}

test('check 4 allows a renamed ladder with a full rescale map, a major bump and a redirect', () => {
  const dir = gitRepoWithValid();
  renameLadder(dir);
  const { errors } = runChecks('ladders', { baseRef: 'HEAD', cwd: dir });
  assert.deepEqual(errors.filter((e) => e.check === 4), [], errors.map((e) => e.msg).join('\n'));
});

test('check 4 fires on a renamed ladder without its redirect, its major bump or a full map', () => {
  for (const [opts, re] of [[{ redirect: false }, /needs a permanent redirect/], [{ bump: false }, /major version must go up/], [{ drop: 'example-renamed-50-head-1' }, /does not map example-field-50-head-1/]]) {
    const dir = gitRepoWithValid();
    renameLadder(dir, opts);
    const { errors } = runChecks('ladders', { baseRef: 'HEAD', cwd: dir });
    assert.ok(errors.some((e) => e.check === 4 && re.test(e.msg)), `${JSON.stringify(opts)}: ${errors.map((e) => e.msg).join('\n')}`);
  }
});

test('check 4: a rescale map in a ladder whose id starts with the deleted id does not count as a rename', () => {
  const dir = gitRepoWithValid();
  fs.writeFileSync(path.join(dir, 'ladders/example-skill/rescale-map.csv'), 'old_id,new_id,wording\nexample-skill-old-1,example-skill-1,"moved, then renamed"\n');
  fs.rmSync(path.join(dir, 'ladders/example-field'), { recursive: true });
  const { errors } = runChecks('ladders', { baseRef: 'HEAD', cwd: dir });
  assert.ok(errors.some((e) => e.check === 4 && /ladder removed/.test(e.msg)), errors.map((e) => e.msg).join('\n'));
});

test('check 4 still fires when a ladder is deleted with no rename', () => {
  const dir = gitRepoWithValid();
  fs.rmSync(path.join(dir, 'ladders/example-skill'), { recursive: true });
  const { errors } = runChecks('ladders', { baseRef: 'HEAD', cwd: dir });
  assert.ok(errors.some((e) => e.check === 4 && /ladder removed/.test(e.msg)), errors.map((e) => e.msg).join('\n'));
});

// ---------- check 9: the formal First Rungs voice (brand/VOICE.md, ruled 4 Dec 2026) ----------
test('check 5 no longer bans "child"/"children" (the valid fixture uses "children")', () => {
  const { errors } = runChecks(path.join(FIX, 'valid'));
  assert.deepEqual(errors, []);
  assert.deepEqual(voiceProblems('Can help younger children at the child\'s own pace.'), []);
});

test('check 9 flags "kid"/"kids" in every form', () => {
  for (const t of ['a kid', 'Kids always', "the kid's turn", "the kids' room", 'a kiddo']) {
    assert.ok(voiceProblems(t).some((w) => /"kid"/.test(w)), t);
  }
});

test('check 9 flags borrowed idiom and hype words', () => {
  for (const [t, re] of [['our next mission', /mission/], ['a patrol of four', /patrol/], ['a troop meeting', /troop/], ['lead expeditions', /expedition/],
    ['an adventure', /adventure/], ['a quest', /quest/], ['bold agency', /bold agency/], ['a powerful tool', /hype/], ['an awesome result', /hype/], ['super easy', /hype/]]) {
    assert.ok(voiceProblems(t).some((w) => re.test(w)), `${t} -> ${voiceProblems(t)}`);
  }
});

test('check 9 allows quotations, code, URLs and proper names', () => {
  for (const t of [
    'Never "kid" or "kids" in rung text.',
    'The field `kid_nickname` keeps its name.',
    'See https://www.redcross.org/take-a-class/swimming/swim-lessons/kids-swim-lessons for details.',
    "PSIA-AASI Children's Specialist 2 (CS2).",
    'Outdoor Emergency Care (OEC), National Ski Patrol, for the ski patrol path; talk with the patrol director.',
    'Patrol leader, Scouts BSA (Scouting America), about this rung.',
    'Adventure Cycling Association, Bike Touring 101.',
    "America's Test Kitchen Kids and Crash Course Kids.",
  ]) assert.deepEqual(voiceProblems(t), [], t);
  // JS and JSON are copy: their string literals are not exempt.
  assert.ok(voiceProblems("const x = 'Help your kid';", { kind: 'code' }).length > 0);
});

test('check 9 runs over site copy, docs and templates, and the repository passes', () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  assert.deepEqual(checkVoiceFiles(root), []);
  const dir = mkTmp('firstrungs-voice-');
  fs.mkdirSync(path.join(dir, 'docs'));
  fs.writeFileSync(path.join(dir, 'docs', 'X.md'), 'Fine line.\nOur kids love this expedition.\n');
  fs.writeFileSync(path.join(dir, 'README.md'), 'Founded and maintained by Jordan Clive. Founding supporter: Example Patrol Co (credit only).\nExample Patrol Co again.\n');
  const errs = checkVoiceFiles(dir);
  assert.deepEqual(errs.map((e) => e.file).sort(), ['README.md:2', 'docs/X.md:2', 'docs/X.md:2'].sort());
});

test('site/build.mjs names the founding supporter only inside the /about page', () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const src = fs.readFileSync(path.join(root, 'site', 'build.mjs'), 'utf8');
  const credit = fs.readFileSync(path.join(root, 'README.md'), 'utf8').match(/^Founded and maintained by Jordan Clive\. Founding supporter: ([^(.]+?) \(/m);
  assert.ok(credit, 'README credit line');
  const name = credit[1];
  const start = src.indexOf("write('about'");
  const end = src.indexOf('}));', start);
  assert.ok(start > 0 && end > start);
  const outside = src.slice(0, start) + src.slice(end);
  assert.equal(outside.includes(name), false);
  // Once under Supporters, twice in the founder's disclosure.
  assert.equal(src.split(name).length - 1, 3);
});

test('the founding supporter is named only in the ruled places', () => {
  // Ruled by Jordan 5, 6 and 22 Dec 2026: the README credit line, /about (Supporters, and the founder's disclosure),
  // the same disclosure in GOVERNANCE.md, the homepage adopters and
  // backers row (community/adopters.yaml, also on /adopt/) and /apps/ (community/apps.yaml). Nowhere else.
  // Internal records (ops/, docs/reviews/) and this test folder are not scanned.
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const credit = fs.readFileSync(path.join(root, 'README.md'), 'utf8').match(/^Founded and maintained by Jordan Clive\. Founding supporter: ([^(.]+?) \(/m);
  assert.ok(credit, 'README credit line');
  const name = credit[1];
  const host = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  // The name ends in "!" (Jordan, 30 Dec 2026); the scan also finds it written without the mark.
  const bare = name.replace(/!$/, '');
  const re = new RegExp(`${bare.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}|${host}\\.`, 'i');
  const skip = new Set(['.git', 'node_modules', 'ops', 'tests', 'dist']);
  const text = /\.(md|mjs|js|json|ya?ml|csv|html|css|svg|txt|xml)$/i;
  const found = {};
  const walk = (rel) => {
    for (const e of fs.readdirSync(path.join(root, rel), { withFileTypes: true })) {
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (e.isDirectory()) { if (!skip.has(e.name) && r !== 'docs/reviews') walk(r); continue; }
      if (!text.test(e.name)) continue;
      fs.readFileSync(path.join(root, r), 'utf8').split('\n').forEach((ln) => { if (re.test(ln)) (found[r] ||= []).push(ln.trim()); });
    }
  };
  walk('');
  // Its own logo file (supplied 7 Dec 2026, shown on its adopters-row and /apps/ cards) names it in its aria-label.
  // Only a file that an adopters.yaml or apps.yaml entry for it uses as its logo may do so.
  const own = new Set(['adopters', 'apps'].flatMap((k) => (YAML.parse(fs.readFileSync(path.join(root, 'community', `${k}.yaml`), 'utf8'))?.[k] || [])
    .filter((e) => e.name === name && e.logo).map((e) => `site/public/orgs/${e.logo}`)));
  for (const f of Object.keys(found).filter((f) => own.has(f))) delete found[f];
  const disclosure = `First Rungs' founder, Jordan Clive, also founded ${name}, a for-profit family app that uses First Rungs. ${name} uses the ladders on the same public terms as any other app and has no say in their content.`;
  // GOVERNANCE.md changes only after 14 days of public comment, so it may not carry the disclosure yet; nothing else there may name it.
  if (found['GOVERNANCE.md']) assert.deepEqual(found['GOVERNANCE.md'], [disclosure], 'GOVERNANCE.md: the disclosure only');
  delete found['GOVERNANCE.md'];
  assert.deepEqual(Object.keys(found).sort(), ['README.md', 'community/adopters.yaml', 'community/apps.yaml', 'site/build.mjs']);
  assert.equal(found['README.md'].length, 1, 'README: the credit line only');
  assert.deepEqual(found['site/build.mjs'], [`<p id="disclosure">${disclosure}</p>`, `<p>Founding supporter: ${name}</p>`], '/about: the disclosure and the Supporters line only');
  for (const f of ['community/adopters.yaml', 'community/apps.yaml']) {
    for (const ln of found[f]) assert.match(ln, /^-?\s*(name|maker|url|tagline|logo):/, `${f}: only in an entry's own name, maker, url, tagline or logo (${ln})`);
  }
});

test('adopters and backers: consented entries with their own name, tagline and link, and banners that exist', () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const { adopters = [] } = YAML.parse(fs.readFileSync(path.join(root, 'community', 'adopters.yaml'), 'utf8')) || {};
  for (const a of adopters) {
    assert.ok(a.name && /^https:\/\//.test(a.url), `${a.name}: name and an https url are required`);
    assert.ok(['adopter', 'backer', 'adopter and backer'].includes(a.role), `${a.name}: role`);
    assert.ok(!a.tagline || a.tagline.length <= 90, `${a.name}: tagline is at most 90 characters`);
    if (a.banner) assert.ok(fs.existsSync(path.join(root, 'site', 'public', 'orgs', a.banner)), `${a.name}: banner file exists`);
    if (a.logo) assert.ok(fs.existsSync(path.join(root, 'site', 'public', 'orgs', a.logo)), `${a.name}: logo file exists`);
  }
});

test('apps directory: consented entries with known protocol parts, a data line, and banners that exist', () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const { apps = [] } = YAML.parse(fs.readFileSync(path.join(root, 'community', 'apps.yaml'), 'utf8')) || {};
  for (const a of apps) {
    assert.ok(a.name && a.maker && a.url && a.data, `${a.name}: required fields`);
    assert.ok(['listed', 'under-review'].includes(a.status), `${a.name}: status`);
    for (const u of a.uses || []) assert.ok(['feed', 'learner-record', 'mentor-checks', 'climb-card'].includes(u), `${a.name}: uses ${u}`);
    assert.deepEqual(voiceProblems(a.data), [], `${a.name}: data line is in the First Rungs voice`);
    if (a.banner) assert.ok(fs.existsSync(path.join(root, 'site', 'public', 'orgs', a.banner)), `${a.name}: banner file exists`);
    if (a.logo) assert.ok(fs.existsSync(path.join(root, 'site', 'public', 'orgs', a.logo)), `${a.name}: logo file exists`);
  }
});

test('check 9 flags the retired lockup and sampling as the goal (ruled 6 Dec 2026)', () => {
  for (const bad of ['Climb the first rungs early.', 'Explore every field, master one.', 'Young people explore many fields early.', 'Help your child explore widely.', 'This is the top of the Explore zone.', 'A skill ladder is a short taste of a field.', 'Skill ladders are tasters.']) {
    assert.ok(voiceProblems(bad).length, `should flag: ${bad}`);
  }
  for (const ok of ['Automation is taking out the first career rungs.', 'Explore fields with your child and be their first career mentor before finding the right expert to assist them toward mastery.', 'Check every taster\'s allergies before sharing.', 'This is the top of the Foundations zone.']) {
    assert.deepEqual(voiceProblems(ok), [], `should pass: ${ok}`);
  }
});

test('check 12 fires on an unquoted value cut off at " #", in a header and in a rung', () => {
  const dir = tmpCopy(path.join(FIX, 'valid'));
  const edit = (f, re, to) => {
    const p = path.join(dir, 'ladders', f);
    const before = fs.readFileSync(p, 'utf8');
    const after = before.replace(re, to);
    assert.notEqual(after, before, `${f} edited`);
    fs.writeFileSync(p, after);
    return after.split('\n').findIndex((l) => l.includes('#58')) + 1;
  };
  const rung = fs.readdirSync(path.join(dir, 'ladders/example-skill/rungs')).sort()[0];
  const cut = () => runChecks(path.join(dir, 'ladders')).errors.filter((e) => e.check === 12);
  const hl = edit('example-field/ladder.yaml', /^name: .*$/m, 'name: Fact Sheet #58, baking');
  const rl = edit(`example-skill/rungs/${rung}`, /^title: .*$/m, 'title: Fact Sheet #58');
  const errs = cut();
  assert.equal(errs.length, 2);
  assert.ok(errs.some((e) => e.file.endsWith(`example-field/ladder.yaml:${hl}`) && /drops "#58, baking".*"Fact Sheet".*in quotes/.test(e.msg)), JSON.stringify(errs));
  assert.ok(errs.some((e) => e.file.endsWith(`${rung}:${rl}`) && /drops "#58".*in quotes/.test(e.msg)), JSON.stringify(errs));
  edit('example-field/ladder.yaml', /^name: .*$/m, 'name: "Fact Sheet #58, baking"');
  edit(`example-skill/rungs/${rung}`, /^title: .*$/m, "title: 'Fact Sheet #58'");
  // "#" in the page text under the front matter is not YAML.
  fs.appendFileSync(path.join(dir, 'ladders/example-skill/rungs', rung), '\n---\n\nNote: see Fact Sheet #58.\n');
  assert.deepEqual(cut(), []);
});

test('check 12 reads YAML exactly: what is cut off, and what is not', () => {
  const lines = (t) => cutOffValues(t).map((c) => c.line);
  for (const bad of ['a: Book #1', 'a: Book # 1', 'a: Book  #1', 'a: Book\t#1', '- Book #1', 'a: [Book #1\n  ]', 'a: Book #1\r\nb: x\r\n']) {
    assert.deepEqual(lines(bad), [1], `should flag: ${JSON.stringify(bad)}`);
  }
  assert.deepEqual(lines('a: one\r\n# note\r\nb: >\r\n  x #1\r\n  y\r\nc: two\r\n  lines #3\r\n'), [7]);
  for (const ok of ['a: "Book #1"', "a: 'Book #1'", 'a: "Book #1"   # note', 'a: >\n  Book #1\n  and #2\nb: x', 'a: |-\n  Book #1\n# note', '# Book #1\na: x', 'a: C#1 and https://example.org/p#x', 'a:   # note\n  b: x', 'a: x   # note', 'a: []  # note']) {
    assert.deepEqual(lines(ok), [], `should pass: ${JSON.stringify(ok)}`);
  }
});

test('check 12 flags a "#" line under an unquoted value, which YAML drops', () => {
  const lines = (t) => cutOffValues(t).map((c) => c.line);
  for (const [bad, at] of [
    ['a: x\n  # Book #1\nb: y', [2]],
    ['a: Book\n  two\n  #3 of 4\n', [3]],
    ['a: Book\r\n  #3\r\nb: x\r\n', [2]],
    ['a: Book\n\n  #3\n', [3]],
    ['a: Book\n  #3\n  #4\n', [2, 3]],
    ['a:\n  Book\n #3\n', [3]],
    ['a:\n  Book\n  #3\n', [3]],
    ['a:\n  - Book\n    #3\n', [3]],
    ['a:\n  - Book\n   #3\n', [3]],
    ['a:\n  - b: Book\n      #3\n', [3]],
    ['a:\r\n  -\r\n    Book\r\n   #3\r\n', [4]],
    ['a:\n  - \n    Book\n   #3\n', [4]],
    ['a:\n  - # note\n    Book\n   #3\n', [4]],
    ['a:\n  # note\n    Book\n #3\n', [4]],
  ]) {
    assert.deepEqual(lines(bad), at, `should flag: ${JSON.stringify(bad)}`);
  }
  assert.equal(cutOffValues('a: Book\n  #3 of 4\n', 10)[0].line, 11);
  for (const ok of [
    'a: x\n# note\nb: y', 'a:\n  b: x\n  # note\n  c: y', 'a:\n  b: x\n# note\nc: y',
    'a:\n  - x\n  # note\n  - y', 'a:\n  - b: x\n    # note\n    c: y', 'a:\n  - b: x\n  # note\n  - b: y',
    'a: "x\n  #3"\nb: y', 'a: "x"\n  # note\nb: y', 'a: >\n  x\n  #3\nb: y', 'a:\n  # note\n  b: x', 'a: [x, y]\n# note',
    'a:\n  - x\n  - "y"\n    # note', 'a: >\n# note\nb: y', 'a:\n  b: |\n  # note\n  c: y',
  ]) {
    assert.deepEqual(lines(ok), [], `should pass: ${JSON.stringify(ok)}`);
  }
});

test('check 12 covers community/*.yaml', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fr-community-'));
  assert.deepEqual(checkCommunityYaml(dir), []);
  fs.mkdirSync(path.join(dir, 'community'));
  fs.writeFileSync(path.join(dir, 'community/contributors.yaml'), 'contributors:\n  - name: A\n    note: from issue #955\n');
  fs.writeFileSync(path.join(dir, 'community/apps.yaml'), 'apps:\n  - name: "A #1"\n');
  const errs = checkCommunityYaml(dir);
  assert.equal(errs.length, 1);
  assert.equal(errs[0].file, path.join('community', 'contributors.yaml:3'));
  assert.equal(errs[0].check, 12);
  assert.deepEqual(checkCommunityYaml(), []);
});

test('check 12 passes the hints in templates/, so a copied template still works', () => {
  const dir = tmpCopy(path.join(FIX, '..', '..', 'templates'));
  const { ladders, errors } = runChecks(path.join(dir, 'ladders'));
  assert.ok(ladders.length >= 3);
  assert.deepEqual(errors.filter((e) => e.check === 12), []);
});
