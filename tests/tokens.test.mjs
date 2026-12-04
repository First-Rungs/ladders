// npm test: design tokens are complete, the site CSS uses only tokens, and every
// semantic color pair meets WCAG AA in both themes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTokens, semantic, tokensCss } from '../tools/tokens.mjs';
import { checkTokens } from '../tools/check-tokens.mjs';

const tokens = loadTokens();

// WCAG 2.x relative luminance and contrast ratio.
const lum = (hex) => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h.slice(0, 6);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

// [foreground, background, minimum ratio]. 4.5 = AA body text; 3 = AA large text and UI parts.
const TEXT = 4.5, UI = 3;
const PAIRS = [
  ['text', 'bg', TEXT], ['text', 'surface', TEXT], ['text', 'surface-raised', TEXT], ['text', 'bg-wash', TEXT], ['text', 'surface-sunken', TEXT],
  ['text-muted', 'bg', TEXT], ['text-muted', 'surface', TEXT], ['text-muted', 'surface-raised', TEXT], ['text-muted', 'bg-wash', TEXT],
  ['link', 'bg', TEXT], ['link', 'surface', TEXT], ['link', 'surface-raised', TEXT], ['link', 'bg-wash', TEXT], ['link-hover', 'bg', TEXT],
  ['eyebrow', 'bg', TEXT], ['eyebrow', 'bg-wash', TEXT], ['eyebrow', 'surface', TEXT],
  ['facet-head', 'surface', TEXT], ['facet-hands', 'surface', TEXT], ['facet-heart', 'surface', TEXT], ['facet-head', 'bg-wash', TEXT],
  ['accent-text', 'accent', TEXT], ['accent-text', 'accent-hover', TEXT], ['text-inverse', 'text', TEXT],
  ['safety-text', 'safety-bg', TEXT], ['gate-text', 'gate-bg', TEXT], ['link', 'gate-bg', TEXT],
  ['draft-text', 'draft-bg', TEXT], ['banner-text', 'banner-bg', TEXT], ['link', 'banner-bg', TEXT],
  ['review-text', 'review-bg', TEXT], ['expert-text', 'expert-bg', TEXT],
  ['error-text', 'error-bg', TEXT], ['success-text', 'success-bg', TEXT], ['text', 'success-bg', TEXT], ['text', 'error-bg', TEXT],
  ['text', 'field-ladder-bg', TEXT], ['text-muted', 'field-ladder-bg', TEXT], ['link', 'field-ladder-bg', TEXT],
  ['skill-ladder-text', 'skill-ladder-bg', TEXT], ['text', 'skill-ladder-bg', TEXT], ['text', 'accent-soft', TEXT],
  ['border-strong', 'bg', UI], ['border-strong', 'surface', UI],
  ['focus-ring', 'bg', UI], ['focus-ring', 'surface', UI], ['focus-ring', 'bg-wash', UI],
  ['accent', 'bg', UI], ['accent', 'surface', UI],
  ['accent-icon', 'bg', UI], ['accent-icon', 'surface', UI], ['accent-icon', 'bg-wash', UI], ['accent-icon', 'field-ladder-bg', UI],
  ['ink-icon', 'bg', UI], ['ink-icon', 'bg-wash', UI],
  ['track-fill', 'bg', UI], ['track-fill', 'field-ladder-bg', UI], ['track-tick', 'field-ladder-bg', UI], ['track-tick', 'bg', UI],
  ['field-ladder-accent', 'field-ladder-bg', UI], ['chart-axis', 'surface', UI],
  ['zone-label', 'field-ladder-bg', TEXT], ['zone-label-master', 'field-ladder-bg', TEXT], ['zone-label', 'surface', TEXT], ['zone-label-master', 'surface', TEXT],
  ['track-fill', 'zone-explore', UI], ['track-tick', 'zone-explore', UI], ['track-fill', 'zone-commit', UI],
];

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
