// Deterministic timeline for the orientation videos. tools/video/render.py sets window.TIMING
// ({ scenes: [{ id, start, end }] }) and calls render(t) for every frame, so no CSS animation runs on its own.
(function () {
  var ease = function (x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); };
  var FADE = 0.45;
  // data-in / data-grow take seconds into the scene, or "@n" for the start of the scene's nth narration line
  // (from 0); each "+" after it adds 0.35 seconds, to stagger items within a line.
  var at = function (s, v) {
    v = String(v);
    if (v.charAt(0) !== '@') return parseFloat(v);
    var m = v.match(/^@(\d+)(\+*)$/);
    return ((s.marks || [])[parseInt(m[1], 10)] || 0) + m[2].length * 0.35;
  };
  window.render = function (t) {
    var scenes = (window.TIMING || { scenes: [] }).scenes;
    scenes.forEach(function (s, i) {
      var el = document.querySelector('[data-scene="' + s.id + '"]');
      if (!el) return;
      var local = t - s.start;
      var last = i === scenes.length - 1;
      var o = Math.min(ease(local / FADE), last ? 1 : ease((s.end - t) / FADE));
      if (t < s.start || (!last && t > s.end)) o = 0;
      el.style.opacity = o;
      el.querySelectorAll('[data-in]').forEach(function (n) {
        var p = ease((local - at(s, n.dataset.in)) / 0.6);
        n.style.opacity = p;
        n.style.transform = 'translateY(' + ((1 - p) * 28) + 'px)';
      });
      el.querySelectorAll('[data-grow]').forEach(function (n) {
        var d = parseFloat(n.dataset.dur || '2');
        var p = ease((local - at(s, n.dataset.grow)) / d);
        n.style.setProperty('--p', p);
        // Marks along a growing bar (data-at, 0 to 100) light up once the bar passes them.
        n.querySelectorAll('[data-at]').forEach(function (m) { m.classList.toggle('on', p * 100 >= parseFloat(m.dataset.at) - 0.5); });
      });
    });
  };
})();
