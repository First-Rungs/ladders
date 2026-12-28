// tools/track-labels.mjs: finding a page's track, grouping tracks by layout, and spotting crowded labels.
import test from 'node:test';
import assert from 'node:assert/strict';
import { trackOf, layoutKey, crowded, trackProblems, MIN_GAP } from '../tools/track-labels.mjs';

const ol = (href) => `<ol style="--fill:45%"><li class="on" style="--at:45%"><a href="${href}" aria-label="Rung 45"></a><span aria-hidden="true">45</span></li></ol>`;

test('finds the track on a ladder page and in a rung page navigator', () => {
  assert.deepEqual(trackOf(`<section class="track" aria-label="x"><p>0 to 100</p>${ol('/a/')}</section>`), { nav: false, ol: ol('/a/') });
  assert.deepEqual(trackOf(`<div class="track in-nav" role="group">${ol('/a/')}</div>`), { nav: true, ol: ol('/a/') });
  assert.equal(trackOf('<div class="steps-track"><ol><li>1</li></ol></div>'), null);
});

test('tracks that differ only in links share a layout; a different place or context does not', () => {
  const a = { nav: true, ol: ol('/ladders/a/45/') };
  assert.equal(layoutKey(a), layoutKey({ nav: true, ol: ol('/ladders/b/45/') }));
  assert.notEqual(layoutKey(a), layoutKey({ nav: false, ol: ol('/ladders/a/45/') }));
  assert.notEqual(layoutKey(a), layoutKey({ nav: true, ol: ol('/ladders/a/45/').replace('--at:45%', '--at:50%') }));
});

test('labels closer than the minimum gap, or off the screen, are reported', () => {
  const box = (text, left, right) => ({ text, left, right });
  assert.deepEqual(crowded([box('0', 10, 20), box('10', 30, 45), box('20', 60, 75)], 320), []);
  const near = crowded([box('45', 40, 55), box('40', 20, 41)], 320);
  assert.equal(near.length, 1);
  assert.match(near[0], /"40" and "45" -1\.0 px apart/);
  assert.equal(crowded([box('a', 0, 10), box('b', 10 + MIN_GAP - 0.1, 30)], 320).length, 1);
  assert.equal(crowded([box('a', 0, 10), box('b', 10 + MIN_GAP, 30)], 320).length, 0);
  assert.match(crowded([box('100', 310, 325)], 320)[0], /runs off the screen/);
  assert.match(crowded([box('First job', -3, 40)], 320)[0], /runs off the screen/);
});

test('a track with a current rung must show its number; too few numbers means a selector broke', () => {
  const box = (text, left, right) => ({ text, left, right });
  const nums = [box('0', 10, 20), box('45', 140, 155), box('100', 290, 310)];
  const ok = { numbers: nums, jobs: [], current: [box('45', 140, 155)] };
  assert.deepEqual(trackProblems(ok, 320, true), []);
  assert.match(trackProblems({ ...ok, current: [] }, 320, true)[0], /current rung's number is not visible/);
  assert.deepEqual(trackProblems({ ...ok, current: [] }, 320, false), []);
  assert.match(trackProblems({ numbers: [nums[0]], jobs: [], current: [] }, 320, false)[0], /only 1 rung numbers visible/);
  assert.equal(trackProblems({ ...ok, jobs: [box('First job', 300, 340)] }, 320, true).length, 1);
});
