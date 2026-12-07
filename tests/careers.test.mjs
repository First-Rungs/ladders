import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseCsv } from '../site/questionnaire.mjs';
import { outlookTile, experienceSection, noBlsOutlook, EP_AGGREGATE, prepTiles } from '../site/careers.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const expItem = (x) => `<li>${esc(x.title)}</li>`;
const l = { id: 'teaching', name: 'Teaching' };

test('the experience section is hidden when a career has no experience items', () => {
  assert.equal(experienceSection({ experience: [] }, l, { esc, expItem }), '');
  assert.equal(experienceSection({}, l, { esc, expItem }), '');
});

test('the experience section renders when a career has experience items, with no placeholder', () => {
  const html = experienceSection({ experience: [{ title: 'Tutor a younger learner' }] }, l, { esc, expItem });
  assert.match(html, /<h2 id="experience">/);
  assert.match(html, /Tutor a younger learner/);
  assert.doesNotMatch(html, /Coming/);
});

test('outlook tile: figures, no BLS projection, and Coming for a join gap', () => {
  assert.match(outlookTile({ outlook_pct: '18.4', outlook_period: '2025-35', openings: '50500' }, '21-1011.00'), /\+18.4% change; about 50,500 openings a year/);
  for (const soc of ['11-1031.00', '55-1011.00']) {
    const t = outlookTile({}, soc);
    assert.match(t, /BLS does not publish a job outlook for this job\./);
    assert.doesNotMatch(t, /Coming|cp-coming/);
  }
  assert.match(outlookTile({}, '45-1011.00'), /cp-coming.*Coming/);
});

test('every aggregate in EP_AGGREGATE exists in the BLS projections file, and the careers it covers have none of their own', () => {
  const ep = Object.fromEntries(parseCsv(readFileSync('data/bls/ep-occupational-projections-2025-35.csv', 'utf8').replace(/\r/g, '')).map((r) => [r.soc_code, r]));
  for (const [soc, [agg, name]] of Object.entries(EP_AGGREGATE)) {
    assert.ok(ep[agg], `${agg} in the BLS file`);
    assert.ok(!ep[soc], `${soc} has no row of its own`);
    assert.ok(name.length > 10, `${agg} has a BLS title`);
  }
});

test('career-data.csv carries the aggregate outlook for every career it covers, and none for careers BLS does not project', () => {
  const ep = Object.fromEntries(parseCsv(readFileSync('data/bls/ep-occupational-projections-2025-35.csv', 'utf8').replace(/\r/g, '')).map((r) => [r.soc_code, r]));
  const rows = parseCsv(readFileSync('catalog/career-data.csv', 'utf8'));
  let joined = 0;
  for (const r of rows) {
    const a = EP_AGGREGATE[r.onet_soc.slice(0, 7)];
    if (a) { assert.equal(Number(r.outlook_pct), Number(ep[a[0]].employment_change_pct_2025_35), r.onet_soc); joined++; }
    if (noBlsOutlook(r.onet_soc)) assert.equal(r.outlook_pct, '', r.onet_soc);
  }
  assert.ok(joined >= 13);
});

test('BLS entry tiles: education always shows; experience and training hide when "None"; blanks show nothing', () => {
  const all = prepTiles({ education: "Bachelor's degree", experience: '5 years or more', training: 'Moderate-term on-the-job training' });
  assert.match(all, /<b>Typical education to enter \(BLS Employment Projections\)<\/b>Bachelor's degree/);
  assert.match(all, /<b>Work experience needed \(BLS Employment Projections\)<\/b>5 years or more/);
  assert.match(all, /<b>On-the-job training \(BLS Employment Projections\)<\/b>Moderate-term on-the-job training/);
  const none = prepTiles({ education: 'None', experience: 'None', training: 'None' });
  assert.match(none, /Typical education to enter/);
  assert.doesNotMatch(none, /Work experience needed|On-the-job training/);
  assert.equal(prepTiles({ education: '', experience: '', training: '' }), '');
  assert.equal(prepTiles({}), '');
  assert.match(prepTiles({ education: "Master's degree", outlook_period: '2025-35' }), /\(BLS Employment Projections, 2025–35\)<\/b>/);
});

test('every career-data.csv row with BLS entry columns yields an education tile', () => {
  const rows = parseCsv(readFileSync('catalog/career-data.csv', 'utf8'));
  const withEd = rows.filter((r) => r.education);
  assert.ok(withEd.length > 500);
  for (const r of withEd) assert.match(prepTiles(r), /Typical education to enter/, r.onet_soc);
});
