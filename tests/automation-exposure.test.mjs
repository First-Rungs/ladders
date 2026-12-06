import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseCsv, band, overall, driver, percentiles, CUTS, BANDS } from '../tools/automation-exposure.mjs';

const careers = parseCsv(readFileSync('catalog/careers.csv', 'utf8'));
const rows = parseCsv(readFileSync('catalog/automation-exposure.csv', 'utf8'));

test('every listed career has an automation exposure row, in the same order', () => {
  assert.deepEqual(rows.map((r) => r.onet_soc), careers.map((c) => c.onet_soc));
});

test('bands are valid and overall is the higher part', () => {
  const ok = new Set(['', ...BANDS]);
  for (const r of rows) {
    for (const k of ['ai_band', 'robot_band', 'overall_band']) assert.ok(ok.has(r[k]), `${r.onet_soc} ${k}`);
    assert.equal(r.overall_band, overall(r.ai_band, r.robot_band), r.onet_soc);
    if (r.ai_percentile) assert.equal(r.ai_band, band(Number(r.ai_percentile), CUTS.ai), r.onet_soc);
    if (r.robot_index) assert.equal(r.robot_band, band(Number(r.robot_index), CUTS.robots), r.onet_soc);
  }
  assert.ok(rows.filter((r) => r.overall_band).length / rows.length > 0.95, 'nearly every career is rated');
});

test('helpers', () => {
  assert.equal(band(67, CUTS.ai), 'higher');
  assert.equal(band(32.9, CUTS.ai), 'lower');
  assert.equal(band(0.4, CUTS.robots), 'some');
  assert.equal(overall('lower', 'higher'), 'higher');
  assert.equal(driver('higher', 'higher', 'higher'), 'both');
  assert.equal(driver('lower', 'lower', 'lower'), 'neither');
  const p = percentiles(new Map([['a', 1], ['b', 2], ['c', 2], ['d', 3]]));
  assert.equal(p.get('a'), 12.5);
  assert.equal(p.get('b'), 50);
});

test('parsing and code fallbacks', async () => {
  const { lookup } = await import('../tools/automation-exposure.mjs');
  const rows = parseCsv('﻿a,b\n"x, y",1\r\nz,"q ""r"""\n');
  assert.deepEqual(rows, [{ a: 'x, y', b: '1' }, { a: 'z', b: 'q "r"' }]);
  const m = new Map([['11-1011.00', 1], ['13-1020.00', 2], ['21-1018.00', 3], ['15-1255.00', 4], ['15-1255.01', 6]]);
  assert.deepEqual(lookup(m, '11-1011.03'), [1, 'parent']);
  assert.deepEqual(lookup(m, '13-1021.00'), [2, 'broad']);
  assert.deepEqual(lookup(m, '21-1014.00'), [3, 'broad']);
  assert.deepEqual(lookup(m, '15-1255.05'), [4, 'parent']);
  assert.deepEqual(lookup(new Map([['15-1255.01', 6]]), '15-1255.05'), [6, 'soc-group']);
  assert.deepEqual(lookup(m, '99-9999.00'), [null, 'missing']);
});
