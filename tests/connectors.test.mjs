// Connectors ranking (tools/connectors.mjs): experts referred whose reviews were accepted,
// consented names only. Apache-2.0.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { rankConnectors, reviewerRecords, acceptedReferrals } from '../tools/connectors.mjs';
import { loadPeople } from '../tools/contributors.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

test('counts only accepted reviews that name a referrer', () => {
  const r = acceptedReferrals([
    { name: 'Ada', referred_by: 'Lee', accepted: true },
    { name: 'Bo', referred_by: 'Lee', accepted: false },
    { name: 'Cy', accepted: true },
    { name: 'Di', referred_by: '  ', accepted: true },
  ]);
  assert.deepEqual(r, [{ connector: 'Lee', expert: 'Ada' }]);
});

test('ranks by experts referred, then by name; one expert counts once', () => {
  const records = [
    { name: 'Ada', referred_by: 'Lee', accepted: true },
    { name: 'ada ', referred_by: 'lee', accepted: true },
    { name: 'Bo', referred_by: 'Kim', accepted: true },
    { name: 'Cy', referred_by: 'Kim', accepted: true },
    { name: 'Di', referred_by: 'Ann', accepted: true },
  ];
  const ranked = rankConnectors(records, { consented: ['Lee', 'Kim', 'Ann'] });
  assert.deepEqual(ranked.map((c) => [c.name, c.count]), [['Kim', 2], ['Ann', 1], ['Lee', 1]]);
});

test('leaves out connectors who have not consented to be listed', () => {
  const ranked = rankConnectors([{ name: 'Ada', referred_by: 'Secret Person', accepted: true }], { consented: ['Ada'] });
  assert.deepEqual(ranked, []);
});

test('a person may refer themselves', () => {
  const ranked = rankConnectors([{ name: 'Lee', referred_by: 'Lee', accepted: true }], { consented: ['Lee'] });
  assert.deepEqual(ranked.map((c) => [c.name, c.count, c.experts]), [['Lee', 1, ['Lee']]]);
});

test('reviewerRecords: accepted means credited with can-dos reviewed on a ladder', () => {
  const ladders = [{ id: 'x', contributors_and_reviewers: [{ name: 'Ada', role: 'expert reviewer', can_dos_reviewed: 12 }] }];
  const recs = reviewerRecords([{ name: 'Ada', referred_by: 'Lee' }, { name: 'Bo', referred_by: 'Lee' }], ladders);
  assert.deepEqual(recs.map((r) => [r.name, r.accepted]), [['Ada', true], ['Bo', false]]);
});

test('the live records: Jordan Clive referred himself and Samantha Clive, both accepted', () => {
  const people = loadPeople(root);
  const ladders = fs.readdirSync(path.join(root, 'ladders'), { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(root, 'ladders', d.name, 'ladder.yaml')))
    .map((d) => YAML.parse(fs.readFileSync(path.join(root, 'ladders', d.name, 'ladder.yaml'), 'utf8')));
  const ranked = rankConnectors(reviewerRecords(people, ladders), { consented: people.map((p) => p.name) });
  const jordan = ranked.find((c) => c.name === 'Jordan Clive');
  assert.ok(jordan, 'Jordan Clive is listed as a connector');
  assert.equal(jordan.count, 2);
  assert.deepEqual(jordan.experts.slice().sort(), ['Jordan Clive', 'Samantha Clive']);
});
