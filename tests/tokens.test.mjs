// npm test: design tokens are complete, the site CSS uses only tokens, and every
// semantic color pair meets WCAG AA in both themes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTokens, semantic, tokensCss, contrast, luminance as lum, CONTRAST_PAIRS } from '../tools/tokens.mjs';
import { checkTokens } from '../tools/check-tokens.mjs';

const tokens = loadTokens();

// The contrast pairs and the WCAG formula live in tools/tokens.mjs, so /design-system/ shows the same list.
const TEXT = 4.5, UI = 3;
const PAIRS = CONTRAST_PAIRS;
export { contrast };

for (const theme of ['light', 'dark']) {
  test(`contrast: semantic pairs meet WCAG AA in the ${theme} theme`, () => {
    const fails = PAIRS.map(([fg, bg, min]) => {
      const r = contrast(semantic(fg, theme, tokens), semantic(bg, theme, tokens));
      return r + 1e-9 < min ? `${fg} on ${bg}: ${r.toFixed(2)} < ${min}` : null;
    }).filter(Boolean);
    assert.deepEqual(fails, []);
  });
}

// Rung tracks (field ladder pages, the homepage See-a-rung track, climb cards): every dot state sits on
// every zone band. Empty rungs are a track-tick ring, feed rungs a track-fill ring, the current rung a
// solid track-fill dot; the zone-diagram climb line is track-fill and its field lines text-muted.
// WCAG 1.4.11 needs 3:1 for each against its band. Zone labels sit on the card above the bands: 4.5:1.
const ZONES = ['zone-explore', 'zone-commit', 'zone-master'];
const DOTS = { empty: 'track-tick', feed: 'track-fill', current: 'track-fill', 'diagram field line': 'text-muted' };
for (const theme of ['light', 'dark']) {
  test(`contrast: rung dots meet 3:1 on every zone band in the ${theme} theme`, () => {
    const fails = [];
    for (const zone of ZONES) for (const [state, fg] of Object.entries(DOTS)) {
      const r = contrast(semantic(fg, theme, tokens), semantic(zone, theme, tokens));
      if (r + 1e-9 < UI) fails.push(`${state} dot (${fg}) on ${zone}: ${r.toFixed(2)} < ${UI}`);
    }
    for (const label of ['zone-label', 'zone-label-master']) for (const bg of ['field-ladder-bg', 'surface', 'bg', 'bg-wash']) {
      const r = contrast(semantic(label, theme, tokens), semantic(bg, theme, tokens));
      if (r + 1e-9 < TEXT) fails.push(`${label} on ${bg}: ${r.toFixed(2)} < ${TEXT}`);
    }
    assert.deepEqual(fails, []);
  });

  test(`zone bands step in lightness, not hue alone, in the ${theme} theme`, () => {
    // Explore, commit and master must each differ from the next by at least 1.15:1 in luminance,
    // moving away from the dots (darker in light, lighter in dark), so zones read without color vision.
    const L = ZONES.map((z) => semantic(z, theme, tokens));
    for (let i = 1; i < L.length; i++) {
      const r = contrast(L[i - 1], L[i]);
      assert.ok(r >= 1.15, `${ZONES[i - 1]} vs ${ZONES[i]}: ${r.toFixed(2)} < 1.15`);
      const deeper = theme === 'light' ? lum(L[i]) < lum(L[i - 1]) : lum(L[i]) > lum(L[i - 1]);
      assert.ok(deeper, `${ZONES[i]} should be ${theme === 'light' ? 'darker' : 'lighter'} than ${ZONES[i - 1]}`);
    }
  });
}

test('dark theme background is deep ink, not pure black', () => {
  const bg = semantic('bg', 'dark', tokens);
  assert.notEqual(bg.toUpperCase(), '#000000');
  assert.ok(lum(bg) > 0 && lum(bg) < 0.02, `dark bg ${bg} should be a deep ink`);
});

test('every semantic token has a light and a dark value, and the CSS generates', () => {
  assert.deepEqual([...tokens.themes.light.keys()].sort(), [...tokens.themes.dark.keys()].sort());
  const css = tokensCss(tokens);
  assert.match(css, /\[data-theme="dark"\]\{/);
  assert.match(css, /prefers-color-scheme: dark/);
});

test('site CSS uses tokens only (no raw hex colors or px values)', () => {
  assert.deepEqual(checkTokens(), []);
});
