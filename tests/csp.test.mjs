// site/csp.mjs: the Content Security Policy every built page carries.
import test from 'node:test';
import assert from 'node:assert/strict';
import { addCsp, cspFor, cspProblems, hashOf, inlineScripts } from '../site/csp.mjs';

const page = (head, body = '') => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>t</title>${head}</head><body>${body}</body></html>`;

test('inline scripts are found; external and JSON data scripts are not', () => {
  const h = page('<script>a()</script><script src="/x.js"></script><script type="application/ld+json">{}</script>', '<script type="application/json" id="d">{"a":1}</script><script>\nb()\n</script>');
  assert.deepEqual(inlineScripts(h), ['a()', '\nb()\n']);
  // data-* attributes that end in type or src do not make a running script look like data or an external file.
  assert.deepEqual(inlineScripts(page('<script data-type="application/json">c()</script><script data-src="/x.js">d()</script>')), ['c()', 'd()']);
});

test('the policy allows each inline script by hash and nothing from another site', () => {
  const h = page('<script>a()</script>', '<script>a()</script><script>b()</script>');
  const c = cspFor(h);
  assert.match(c, /^default-src 'self'; /);
  assert.ok(c.includes(hashOf('a()')) && c.includes(hashOf('b()')));
  assert.equal(c.split(hashOf('a()')).length, 2, 'each hash once');
  assert.ok(!/script-src[^;]*unsafe-inline/.test(c), 'no unsafe-inline for scripts');
  assert.ok(!c.includes('plausible'), 'no Plausible origin on a page without it');
  for (const d of ["object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-src 'none'"]) assert.ok(c.includes(d), d);
});

test('Plausible is allowed only on pages that load it', () => {
  const h = page('<script async src="https://plausible.io/js/pa-abc_D-1.js"></script><script>plausible.init()</script>');
  const c = cspFor(h);
  assert.match(c, /script-src 'self' https:\/\/plausible\.io /);
  assert.match(c, /connect-src 'self' https:\/\/plausible\.io/);
});

test('addCsp puts the policy right after <meta charset>, before any script, and keeps an existing policy', () => {
  const h = addCsp(page('<script>a()</script>'));
  assert.ok(h.indexOf('http-equiv="Content-Security-Policy"') < h.indexOf('<script>'));
  assert.ok(h.startsWith('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy"'));
  assert.deepEqual(cspProblems(h), []);
  assert.equal(addCsp(h), h);
  const own = page('<meta http-equiv="Content-Security-Policy" content="default-src \'self\'">');
  assert.equal(addCsp(own), own);
  assert.throws(() => addCsp('<html><head></head></html>'));
});

test('cspProblems reports what a browser would block', () => {
  assert.deepEqual(cspProblems(page('')), ['no Content-Security-Policy']);
  const ok = addCsp(page('<script>a()</script>'));
  assert.match(cspProblems(ok.replace('</body>', '<script>evil()</script></body>')).join(), /not allowed/);
  assert.match(cspProblems(ok.replace('</body>', '<form onsubmit="return false"></form></body>')).join(), /event handler/);
  assert.match(cspProblems(ok.replace('</body>', '<a href="javascript:void 0">x</a></body>')).join(), /javascript: URL/);
  assert.match(cspProblems(ok.replace('</body>', '<script async src="https://plausible.io/js/pa-x.js"></script></body>')).join(), /Plausible/);
  // Words in text and attribute values that only look like handlers are fine.
  assert.deepEqual(cspProblems(addCsp(page('', '<p>Click on="this" or read about javascript: in a guide.</p><a href="/x" data-online="1">x</a>'))), []);
});
