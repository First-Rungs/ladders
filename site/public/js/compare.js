// /compare/: draws the side-by-side table from /compare/data.json (written by site/compare.mjs at build time).
// The choice lives in the URL (?l=<ladder ids>&c=<career slugs>) so a comparison can be shared. No requests
// beyond this site. Apache-2.0.
(function () {
  var MAX = 4;
  var form = document.querySelector('[data-compare-form]');
  if (!form) return;
  var input = form.querySelector('input'), addBtn = form.querySelector('button'), list = document.getElementById('cmp-options'), status = document.getElementById('cmp-status');
  var wrap = document.querySelector('[data-compare-table]'), empty = document.querySelector('[data-compare-empty]'), actions = document.querySelector('[data-compare-actions]');
  var D = null, items = [], byLabel = {};

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function n(x) { return Number(x).toLocaleString('en-US'); }
  function np(why) { return '<span class="cmp-np">Not published.</span> ' + esc(why); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  var BAND = { higher: 'Higher automation risk', some: 'Some automation risk', lower: 'Lower automation risk' };

  function readUrl() {
    var p = new URLSearchParams(location.search), out = [];
    ['l', 'c'].forEach(function (k) {
      (p.get(k) || '').split(',').forEach(function (id) {
        id = id.trim();
        var ok = k === 'l' ? D.l[id] : D.c[id];
        if (id && ok && out.length < MAX && !out.some(function (x) { return x.k === k && x.id === id; })) out.push({ k: k, id: id });
      });
    });
    return out;
  }
  function writeUrl() {
    try {
      var u = new URL(location.href);
      ['l', 'c'].forEach(function (k) {
        var ids = items.filter(function (x) { return x.k === k; }).map(function (x) { return x.id; });
        if (ids.length) u.searchParams.set(k, ids.join(',')); else u.searchParams.delete(k);
      });
      history.replaceState(null, '', u.pathname + u.search.replace(/%2C/g, ',') + u.hash);
    } catch (e) {}
  }

  // One column: the field ladder, the career whose figures it shows, and its jobs.
  function column(it) {
    if (it.k === 'l') {
      var L = D.l[it.id];
      return { name: L.n, kind: 'Field ladder', href: '/ladders/' + it.id + '/', sub: L.art ? { href: '/ladders/' + it.id + '/opportunities/', text: 'What reaching 100 opens up' } : null, fid: it.id, F: L, soc: L.s, jobs: L.j || [] };
    }
    var C = D.c[it.id];
    return { name: C.n, kind: 'Career', href: '/careers/' + it.id + '/', sub: null, fid: C.l, F: D.l[C.l], soc: C.s, jobs: [C.s] };
  }
  function occ(col) { return col.soc ? D.o[col.soc] : null; }
  var NO_CAREER = 'No O*NET career is mapped to this ladder in the catalog yet.';
  function credRow(r) {
    return { label: 'Credential at rung ' + r, cell: function (c) { var x = c.F['c' + r]; return x ? '<ul class="cmp-list">' + x.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : np('The ladder maps no credential to rung ' + r + '.'); } };
  }
  function jobLink(soc) { var o = D.o[soc]; if (!o) return ''; return o.p ? '<a href="/careers/' + esc(o.p) + '/">' + esc(o.t) + '</a>' : esc(o.t); }

  var GROUPS = [
    ['Field', [
      { label: 'Field ladder', cell: function (c) { return '<a href="/ladders/' + esc(c.fid) + '/">' + esc(c.F.n) + '</a>' + (c.F.st === 'draft' ? ' <span class="cmp-sub">Draft</span>' : ''); } },
      { label: 'Category', cell: function (c) { return c.F.f ? esc(c.F.f) : np('No category in the catalog.'); } },
      { label: 'Rungs', cell: function (c) { return esc(c.F.r) + ' rungs, 0 to 100'; } },
      { label: 'First job', cell: function (c) { var f = c.F.fj; return f ? '<a href="/ladders/' + esc(c.fid) + '/' + esc(f[0]) + '/">Rung ' + esc(f[0]) + '</a>' + (f[1].length ? ', as ' + esc(f[1].join(' or ')) : '') : np('The ladder does not mark a first job rung yet.'); } },
      { label: 'License', cell: function (c) { var x = c.F.lic; return x ? 'Yes: ' + esc(x[0]) + ' <span class="cmp-sub">rung ' + esc(x[1]) + '</span>' : 'None named in the ladder’s credentials'; } },
      credRow(70), credRow(80), credRow(100)
    ]],
    ['Jobs it opens', [
      { label: 'Top careers', cell: function (c) { return c.jobs.length ? '<ul class="cmp-list">' + c.jobs.map(function (s) { return '<li>' + jobLink(s) + '</li>'; }).join('') + '</ul>' : np(NO_CAREER); } },
      { label: 'Figures below are for', cell: function (c) { return c.soc ? jobLink(c.soc) : np(NO_CAREER); } }
    ]],
    ['Pay', [
      { label: 'Median pay', best: function (c) { var o = occ(c); return o && o.w != null && !o.wh ? o.w : null; }, cell: function (c) { var o = occ(c); if (!o) return np(NO_CAREER); if (o.w == null) return np(o.wn ? 'BLS publishes no yearly median for this job.' : 'BLS pay for this job is not in First Rungs’ data yet.'); return '$' + n(o.w) + (o.wh ? ' an hour' : ' a year') + (o.wy ? ' <span class="cmp-sub">May ' + esc(o.wy) + '</span>' : ''); } }
    ]],
    ['Outlook', [
      { label: 'Job growth', cell: function (c) { var o = occ(c); if (!o) return np(NO_CAREER); if (o.g == null) return np('The BLS outlook for this job is not in First Rungs’ data yet.'); return (o.g > 0 ? '+' : '') + esc(o.g) + '%' + (o.gp ? ' <span class="cmp-sub">' + esc(o.gp.replace('-', '–')) + '</span>' : ''); } },
      { label: 'Openings a year', best: function (c) { var o = occ(c); return o && o.op != null ? o.op : null; }, cell: function (c) { var o = occ(c); if (!o) return np(NO_CAREER); if (o.op == null) return np('BLS openings for this job are not in First Rungs’ data yet.'); return 'About ' + n(o.op) + (o.gp ? ' <span class="cmp-sub">' + esc(o.gp.replace('-', '–')) + '</span>' : ''); } }
    ]],
    ['Education and training', [
      { label: 'Typical entry education', cell: function (c) { var o = occ(c); if (!o) return np(NO_CAREER); if (o.z == null) return np('O*NET has not set a job zone for this job.'); return esc((D.zn && D.zn[o.z]) || '') + ' <span class="cmp-sub">O*NET job zone ' + esc(o.z) + ' of 5</span>'; } },
      { label: 'On-the-job training', cell: function () { return np('O*NET training figures are not in First Rungs’ data yet.'); } }
    ]],
    ['AI and automation', [
      { label: 'Automation band', cell: function (c) { var o = occ(c); if (!o) return np(NO_CAREER); if (!o.a) return np('This job has no automation band yet.'); var parts = []; if (o.ai) parts.push('AI: ' + o.ai); if (o.rb) parts.push('robots: ' + o.rb); return esc(BAND[o.a] || cap(o.a)) + (parts.length ? ' <span class="cmp-sub">' + esc(cap(parts.join(' · '))) + '</span>' : ''); } }
    ]],
    ['Mastery path', [
      { label: 'Rung 100', cell: function (c) { return c.F.m ? '<a href="/ladders/' + esc(c.fid) + '/100/">' + esc(c.F.m) + '</a>' : np('The ladder has no rung 100 page yet.'); } },
      { label: 'Time to 100', cell: function () { return np('The ladder does not state a time to reach 100 as one figure.'); } }
    ]]
  ];

  function render() {
    var cols = items.map(column);
    empty.hidden = cols.length > 0;
    wrap.hidden = actions.hidden = cols.length === 0;
    var full = items.length >= MAX;
    input.disabled = addBtn.disabled = full;
    if (full) status.textContent = 'Four is the most this table compares. Remove one to add another.';
    if (!cols.length) { wrap.innerHTML = ''; return; }
    var h = '<table class="cmp"><caption class="vh">' + esc(cols.map(function (c) { return c.name; }).join(', ')) + ', side by side</caption><thead><tr><td class="cmp-corner"></td>';
    cols.forEach(function (c, i) {
      h += '<th scope="col"><span class="cmp-kind">' + esc(c.kind) + '</span><a class="cmp-name" href="' + esc(c.href) + '">' + esc(c.name) + '</a>' + (c.sub ? '<a class="cmp-sub" href="' + esc(c.sub.href) + '">' + esc(c.sub.text) + '</a>' : '') + '<button type="button" class="cmp-remove" data-i="' + i + '" aria-label="Remove ' + esc(c.name) + '">Remove</button></th>';
    });
    h += '</tr></thead>';
    GROUPS.forEach(function (g) {
      h += '<tbody><tr class="cmp-group"><th scope="rowgroup" colspan="' + (cols.length + 1) + '"><span>' + esc(g[0]) + '</span></th></tr>';
      g[1].forEach(function (row) {
        var vals = row.best ? cols.map(row.best) : [], have = vals.filter(function (v) { return v != null; }), top = have.length > 1 ? Math.max.apply(null, have) : null;
        h += '<tr><th scope="row">' + esc(row.label) + '</th>';
        cols.forEach(function (c, i) {
          var best = top != null && vals[i] === top;
          h += '<td' + (best ? ' class="best"' : '') + '>' + row.cell(c) + (best ? ' <span class="cmp-best">Highest</span>' : '') + '</td>';
        });
        h += '</tr>';
      });
      h += '</tbody>';
    });
    wrap.innerHTML = h + '</table>';
    if (cols.length === 1) status.textContent = 'Add one to three more to compare.';
    else if (!full) status.textContent = '';
  }

  function find(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    if (byLabel[q]) return [byLabel[q]];
    var all = Object.keys(byLabel).map(function (k) { return byLabel[k]; });
    var exact = all.filter(function (x) { return x.name.toLowerCase() === q; });
    if (exact.length) return exact;
    return all.filter(function (x) { return x.name.toLowerCase().indexOf(q) > -1; });
  }
  function add(it) {
    if (items.some(function (x) { return x.k === it.k && x.id === it.id; })) { status.textContent = it.name + ' is already in the table.'; return; }
    if (items.length >= MAX) return;
    items.push({ k: it.k, id: it.id });
    writeUrl(); render();
    input.value = '';
    status.textContent = it.name + ' added. ' + (items.length < 2 ? 'Add one to three more to compare.' : items.length + ' in the table.');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var m = find(input.value);
    if (m.length === 1) add(m[0]);
    else if (!m.length) status.textContent = 'Nothing matches that. Try a field such as nursing or a career such as electrician.';
    else status.textContent = m.length + ' match that. Choose one from the list.';
  });
  input.addEventListener('change', function () { var m = byLabel[input.value.trim().toLowerCase()]; if (m) add(m); });
  wrap.addEventListener('click', function (e) {
    var b = e.target.closest('.cmp-remove');
    if (!b) return;
    var gone = column(items[Number(b.getAttribute('data-i'))]);
    items.splice(Number(b.getAttribute('data-i')), 1);
    writeUrl(); render();
    status.textContent = gone.name + ' removed.';
    input.focus();
  });
  var copy = document.querySelector('[data-compare-copy]');
  if (copy) copy.addEventListener('click', function () {
    var done = function () { status.textContent = 'Link copied.'; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(done, function () { status.textContent = 'Copy the link from the address bar.'; });
    else status.textContent = 'Copy the link from the address bar.';
  });

  fetch('/compare/data.json').then(function (r) { return r.json(); }).then(function (d) {
    D = d;
    var opts = [];
    Object.keys(D.l).forEach(function (id) { opts.push({ k: 'l', id: id, name: D.l[id].n, label: D.l[id].n + ' (field ladder)' }); });
    Object.keys(D.c).forEach(function (id) { opts.push({ k: 'c', id: id, name: D.c[id].n, label: D.c[id].n + ' (career)' }); });
    opts.sort(function (a, b) { return a.label.localeCompare(b.label); });
    list.innerHTML = opts.map(function (o) { byLabel[o.label.toLowerCase()] = o; return '<option value="' + esc(o.label) + '"></option>'; }).join('');
    items = readUrl();
    input.disabled = addBtn.disabled = false;
    render();
  }).catch(function () { status.textContent = 'The comparison data did not load. Reload the page to try again.'; });
})();
