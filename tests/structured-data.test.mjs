// schema.org JSON-LD (site/structured-data.mjs) and its check (tools/structured-data.mjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isoDate, ldScript, ldBlocks, breadcrumbs, ladderLd, rungLd, siteLd, CONTENT_LICENSE } from '../site/structured-data.mjs';
import { addresses, fileFor, offSiteSlip, pageProblems, statuses } from '../tools/structured-data.mjs';

const L = { id: 'skiing', name: 'Skiing', size: 'skill', kind: 'authored', status: 'draft', version: '0.1.1', summary: 'Skiing resort terrain.\n' };

test('isoDate reads the changelog date forms and rejects others', () => {
  assert.equal(isoDate('7 Dec 2026'), '2026-12-07');
  assert.equal(isoDate('23 December 2026'), '2026-12-23');
  assert.equal(isoDate('Dec 7 2026'), '');
  assert.equal(isoDate('40 Dec 2026'), '');
  assert.equal(isoDate(''), '');
});

test('ldScript cannot be closed by ladder text and parses back to the same strings', () => {
  const s = ldScript({ name: '</script><script>alert(1)</script>' });
  assert.ok(!s.slice(0, -'</script>'.length).includes('</script>'));
  assert.equal(ldBlocks(s)[0].name, '</script><script>alert(1)</script>');
  assert.equal(ldBlocks(s)[0]['@context'], 'https://schema.org');
});

test('a draft ladder says Draft, is free, CC BY 4.0, and lists its rungs and JSON file', () => {
  const d = ladderLd(L, { rungs: [{ key: 'first-day', title: 'First Day' }], updated: '5 Dec 2026' });
  assert.ok(!('about' in d)); // the family is not shown on the ladder page
  assert.equal(d.creativeWorkStatus, 'Draft');
  assert.equal(d.isAccessibleForFree, true);
  assert.equal(d.license, CONTENT_LICENSE);
  assert.equal(d.description, 'Skiing resort terrain.');
  assert.equal(d.learningResourceType, 'Skill ladder');
  assert.equal(d.dateModified, '2026-12-05');
  assert.equal(d.hasPart[0].url, 'https://firstrungs.org/ladders/skiing/first-day/');
  assert.equal(d.encoding.contentUrl, 'https://firstrungs.org/feed/v1/ladders/skiing.json');
  assert.equal(ladderLd({ ...L, status: 'expert-reviewed' }).creativeWorkStatus, 'Expert reviewed');
  assert.equal(ladderLd({ ...L, status: 'anything-else' }).creativeWorkStatus, 'Draft');
  assert.ok(!('dateModified' in ladderLd(L)));
});

test('a rung teaches its can-dos and is part of its ladder; no can-dos, no teaches', () => {
  const r = rungLd(L, { key: 'first-day', title: 'First Day' }, { summary: 'S', canDos: ['Can stop.'] });
  assert.deepEqual(r.teaches, ['Can stop.']);
  assert.equal(r.isPartOf['@id'], 'https://firstrungs.org/ladders/skiing/');
  assert.ok(!('teaches' in rungLd(L, { key: 'x', title: 'X' })));
});

test('breadcrumbs number from 1 and leave the current page without an address', () => {
  const b = breadcrumbs([['Ladders', '/ladders/'], ['Skiing', '']]);
  assert.deepEqual(b.itemListElement.map((x) => x.position), [1, 2]);
  assert.equal(b.itemListElement[0].item, 'https://firstrungs.org/ladders/');
  assert.ok(!('item' in b.itemListElement[1]));
});

test('the check finds addresses, maps them to built files and flags missing or wrong data', () => {
  const d = ladderLd(L, { rungs: [{ key: 'first-day', title: 'First Day' }] });
  assert.ok(addresses(d).includes('https://firstrungs.org/ladders/skiing/first-day/'));
  assert.equal(fileFor('/d', 'https://firstrungs.org/ladders/skiing/'), '/d/ladders/skiing/index.html');
  assert.equal(fileFor('/d', 'https://example.org/'), null);
  const page = ldScript(d) + ldScript(breadcrumbs([['Ladders', '/ladders/'], ['Skiing', '']]));
  assert.deepEqual(pageProblems('ladders/skiing', page, { status: 'draft' }), []);
  assert.match(pageProblems('ladders/skiing', page, { status: 'expert-reviewed' }).join(), /status/);
  assert.match(pageProblems('ladders/skiing', ldScript(d), {}).join(), /BreadcrumbList/);
  assert.match(pageProblems('ladders/skiing/mentor-guide', '', {}).join(), /BreadcrumbList/);
  assert.match(pageProblems('', '', {}).join(), /WebSite/);
  assert.deepEqual(pageProblems('', ldScript(siteLd({ description: 'x' })), {}), []);
  assert.match(pageProblems('', '<script type="application/ld+json">{bad</script>', {}).join(), /does not parse/);
});

test('review follow-ups: status anywhere in the data, and firstrungs.org slips off SITE_URL', () => {
  const nested = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [], hasPart: [{ '@type': 'LearningResource', creativeWorkStatus: 'Expert reviewed' }] };
  assert.deepEqual(statuses(nested), ['Expert reviewed']);
  assert.match(pageProblems('ladders/skiing/mentor-guide', ldScript(nested), { status: 'draft' }).join(), /status "Expert reviewed"/, 'sub-page and hasPart are read');
  assert.deepEqual(pageProblems('ladders/skiing/mentor-guide', ldScript({ ...nested, hasPart: [] }), { status: 'draft' }), []);
  assert.equal(offSiteSlip('http://firstrungs.org/ladders/'), true);
  assert.equal(offSiteSlip('https://www.firstrungs.org/'), true);
  assert.equal(offSiteSlip('https://firstrungs.org/ladders/'), false);
  assert.equal(offSiteSlip('https://example.org/'), false);
  assert.equal(offSiteSlip('not a url %%'), false);
  const slip = { '@context': 'https://schema.org', '@type': 'WebSite', url: 'http://firstrungs.org/' };
  assert.match(pageProblems('', ldScript(slip), {}).join(), /not on https:\/\/firstrungs\.org/);
});
