/*! First Rungs Climb Card viewer and widget (Draft v0.1). Apache-2.0. https://github.com/First-Rungs/ladders
 * Spec: docs/MENTOR-CHECKS.md section 12. Schema: schema/climb-card.schema.json.
 *
 *   <script src="https://firstrungs.org/js/climb-card.js"></script>
 *   <div id="climb"></div>
 *   <script>FirstRungs.renderClimbCard(document.getElementById('climb'), cardJson)</script>
 *
 * Everything happens in the browser. The card is never sent anywhere: the only network requests are
 * GETs to the public ladder feed (index.json, ladders/<id>.json) and the ladder icons it names, on the
 * feed's own origin, without cookies or referrer. No tracking, no storage, no third-party code.
 */
(function (root) {
  'use strict';
  // Filled in by site/build.mjs from site/climb-card.css, brand/tokens.json and icons/ui/.
  var CARD_CSS = /*@CARD_CSS*/'';
  var HOST_TOKENS_CSS = /*@HOST_TOKENS_CSS*/'';
  var UI_ICONS = /*@UI_ICONS*/{};
  var BADGE_COLORS = /*@BADGE_COLORS*/{ bg: 'white', text: 'black', muted: 'gray', accent: 'green', border: 'silver', rail: 'gainsboro' };

  var PROTOCOL = 'first-rungs-climb-card/0.1';
  var RECORD_PROTOCOL = 'first-rungs-mentor-check/0.1';
  var MAX_FRAGMENT = 65536; // characters of base64url
  var MAX_JSON = 262144; // bytes once decompressed
  var script = root.document && root.document.currentScript;
  var ORIGIN = script && script.src ? new URL(script.src).origin : 'https://firstrungs.org';

  // ---------- the only network access: GET from the public feed's origin ----------
  function feedUrl(feedBase, rel) {
    var base = new URL(feedBase);
    var u = new URL(rel, base);
    var inFeed = u.pathname.indexOf(base.pathname) === 0 && /\.json$/.test(u.pathname);
    var isIcon = /^\/icons\/[a-z0-9-]+(\/[a-z0-9-]+)?\.svg$/.test(u.pathname);
    if (u.origin !== base.origin || u.search || u.hash || !(inFeed || isIcon)) throw new Error('Not a feed URL: ' + u.href);
    return u.href;
  }
  function feedGet(feedBase, rel, asText) {
    return fetch(feedUrl(feedBase, rel), { method: 'GET', credentials: 'omit', referrerPolicy: 'no-referrer', mode: 'cors' })
      .then(function (r) { if (!r.ok) throw new Error('Feed returned ' + r.status); return asText ? r.text() : r.json(); });
  }

  // ---------- encoding: #c=<base64url(deflate-raw(UTF-8 JSON))> ----------
  function b64urlToBytes(s) {
    var bin = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function bytesToB64url(bytes) {
    var bin = '';
    for (var i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function pump(stream, limit) {
    var reader = stream.getReader(), chunks = [], size = 0;
    function next() {
      return reader.read().then(function (r) {
        if (r.done) { var out = new Uint8Array(size), at = 0; chunks.forEach(function (c) { out.set(c, at); at += c.length; }); return out; }
        size += r.value.length;
        if (limit && size > limit) { reader.cancel(); throw new Error('This card is too large to open.'); }
        chunks.push(r.value); return next();
      });
    }
    return next();
  }
  function inflate(bytes) {
    if (typeof DecompressionStream === 'undefined') return Promise.reject(new Error('This browser cannot open compressed cards.'));
    return pump(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')), MAX_JSON);
  }
  function deflate(text) {
    return pump(new Blob([new TextEncoder().encode(text)]).stream().pipeThrough(new CompressionStream('deflate-raw')));
  }
  // Accepts a card object, its JSON text, a whole link, "#c=…", "c=…" or the bare base64url payload.
  function decodeClimbCard(input) {
    if (input && typeof input === 'object') return Promise.resolve(input);
    var s = String(input || '').trim();
    if (s.charAt(0) === '{') { if (s.length > MAX_JSON) return Promise.reject(new Error('This card is too large to open.')); return Promise.resolve(JSON.parse(s)); }
    var m = s.match(/(?:^|[#&])c=([A-Za-z0-9_-]+)/) || s.match(/^([A-Za-z0-9_-]+)$/);
    if (!m) return Promise.reject(new Error('No climb card found in this link.'));
    if (m[1].length > MAX_FRAGMENT) return Promise.reject(new Error('This card is too large to open.'));
    return inflate(b64urlToBytes(m[1])).then(function (b) { return JSON.parse(new TextDecoder().decode(b)); });
  }
  function encodeClimbCard(card) {
    return deflate(JSON.stringify(card)).then(function (b) { return 'c=' + bytesToB64url(b); });
  }

  // ---------- signatures (docs/MENTOR-CHECKS.md section 6) ----------
  function canon(v) {
    if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
    if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ':' + canon(v[k]); }).join(',') + '}';
    return JSON.stringify(v);
  }
  // true, false, or null when this browser cannot check Ed25519 signatures.
  function verifyDoc(doc, jwk) {
    var subtle = root.crypto && root.crypto.subtle;
    if (!subtle || !doc || !doc.proof || !jwk) return Promise.resolve(subtle ? false : null);
    var body = {}; Object.keys(doc).forEach(function (k) { if (k !== 'proof') body[k] = doc[k]; });
    var sig;
    try { sig = b64urlToBytes(String(doc.proof.signature)); } catch (e) { return Promise.resolve(false); }
    return subtle.importKey('jwk', { kty: 'OKP', crv: 'Ed25519', x: jwk.x }, { name: 'Ed25519' }, false, ['verify'])
      .then(function (key) { return subtle.verify({ name: 'Ed25519' }, key, sig, new TextEncoder().encode(canon(body))); })
      .catch(function (e) { return e && (e.name === 'NotSupportedError' || /not supported|unrecognized/i.test(e.message)) ? null : false; });
  }

  // ---------- shape check (a browser-sized subset of schema/climb-card.schema.json) ----------
  var DT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;
  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var LID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  var VER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
  var HASH = /^sha256:[0-9a-f]{64}$/;
  function shapeProblems(c) {
    var p = [];
    function need(ok, what) { if (!ok) p.push(what); }
    var str = function (v, min, max) { return typeof v === 'string' && v.length >= min && v.length <= max; };
    var key = function (k) { return k && k.kty === 'OKP' && k.crv === 'Ed25519' && /^[A-Za-z0-9_-]{43}$/.test(k.x); };
    var ladderRef = function (l) { return l && LID.test(l.id) && VER.test(l.version) && HASH.test(l.content_hash); };
    var proof = function (x) { return x && x.alg === 'Ed25519' && DT.test(x.created) && /^[A-Za-z0-9_-]{86}$/.test(x.signature); };
    if (!c || typeof c !== 'object') return ['not a JSON object'];
    var allowed = ['protocol', 'type', 'card_id', 'kid_nickname', 'issuer', 'created_at', 'expires_at', 'ladders', 'records', 'proof'];
    Object.keys(c).forEach(function (k) { if (allowed.indexOf(k) < 0) p.push('unexpected field "' + k + '"'); });
    need(c.protocol === PROTOCOL, 'protocol must be ' + PROTOCOL);
    need(c.type === 'climb-card', 'type must be climb-card');
    need(UUID.test(c.card_id), 'card_id');
    need(str(c.kid_nickname, 1, 24), 'kid_nickname (1 to 24 characters)');
    need(c.issuer && (c.issuer.kind === 'parent-app' || c.issuer.kind === 'parent') && str(c.issuer.name, 1, 60) && key(c.issuer.public_key), 'issuer');
    need(DT.test(c.created_at), 'created_at');
    need(DT.test(c.expires_at), 'expires_at');
    need(Array.isArray(c.ladders) && c.ladders.length >= 1 && c.ladders.length <= 50 && c.ladders.every(function (s) {
      return s && ladderRef(s.ladder) && (s.rung_reached === null || (typeof s.rung_reached === 'string' && LID.test(s.rung_reached))) &&
        Number.isInteger(s.can_dos_checked) && Number.isInteger(s.can_dos_total) && Array.isArray(s.record_ids) && s.record_ids.length > 0;
    }), 'ladders');
    need(Array.isArray(c.records) && c.records.length >= 1 && c.records.length <= 100 && c.records.every(function (r) {
      return r && r.protocol === RECORD_PROTOCOL && r.type === 'mentor-check-record' && UUID.test(r.record_id) && ladderRef(r.ladder) &&
        str(r.kid_nickname, 1, 24) && r.mentor && key(r.mentor.public_key) && Array.isArray(r.results) && r.results.length >= 1 && r.results.length <= 30 &&
        r.results.every(function (x) { return x && typeof x.can_do_id === 'string' && (x.result === 'yes' || x.result === 'not-yet') && DT.test(x.checked_at); }) &&
        r.evidence_level === 'mentor-attested' && proof(r.proof);
    }), 'records');
    // Records travel in their card form: notes never go on a card (section 12).
    need(!Array.isArray(c.records) || c.records.every(function (r) { return !r || (!('card_proof' in r) && !(Array.isArray(r.results) && r.results.some(function (x) { return x && 'note' in x; }))); }), 'records must not carry notes');
    need(proof(c.proof), 'proof');
    return p;
  }

  // ---------- what the checks support (section 12: rung reached) ----------
  var major = function (v) { return String(v).split('.')[0]; };
  // A check counts on a card only when the nickname in its signed record is the card's own (section 12, ruled 4 Dec 2026).
  var NOT_MINE = 'Not this card\'s: made for a different nickname';
  var isMine = function (card, rec) { return rec.kid_nickname === card.kid_nickname; };
  function rungsOf(feedLadder) {
    var rungs = (feedLadder && feedLadder.rungs) || [];
    var field = feedLadder && feedLadder.ladder && feedLadder.ladder.size === 'field';
    return rungs.map(function (r, i) {
      return { key: String(r.key), title: r.title, number: field ? r.rung : i + 1, ids: (r.can_dos || []).map(function (c) { return c.id; }), gated: (r.safety || []).filter(function (s) { return (s.tier || 'gate') === 'gate'; }).map(function (s) { return s.can_do; }) };
    });
  }
  // summary: one card.ladders entry; records: [{ record, sig }]; feedLadder: ladders/<id>.json or null.
  function computeLadder(summary, records, feedLadder) {
    var rungs = rungsOf(feedLadder);
    var known = {}, gated = {};
    rungs.forEach(function (r) { r.ids.forEach(function (id) { known[id] = r.key; }); r.gated.forEach(function (id) { gated[id] = true; }); });
    var feedVersion = feedLadder && feedLadder.ladder && feedLadder.ladder.version;
    var yes = {}, notCounted = [];
    records.forEach(function (x) {
      var rec = x.record;
      rec.results.forEach(function (res) {
        if (res.result !== 'yes') return;
        var why = null;
        if (x.sig === false) why = 'signature does not check';
        else if (x.sig === null) why = 'signature could not be checked in this browser';
        else if (x.mine === false) why = NOT_MINE;
        else if (!feedLadder) why = 'ladder not in the feed';
        else if (major(rec.ladder.version) !== major(feedVersion)) why = 'checked on version ' + rec.ladder.version + ', before a re-scale';
        else if (!known[res.can_do_id]) why = 'no longer on the ladder (retired)';
        else if (gated[res.can_do_id] && !(res.safety_gate && res.safety_gate.affirmed === true)) why = 'Safety Gate not affirmed';
        if (why) { notCounted.push({ id: res.can_do_id, why: why }); return; }
        if (!yes[res.can_do_id] || res.checked_at > yes[res.can_do_id]) yes[res.can_do_id] = res.checked_at;
      });
    });
    var reached = null, total = 0, checked = 0, last = '';
    var states = rungs.map(function (r) {
      var n = r.ids.filter(function (id) { return yes[id]; }).length;
      total += r.ids.length; checked += n;
      var state = r.ids.length && n === r.ids.length ? 'on' : (n ? 'part' : '');
      if (state === 'on') reached = r;
      return state;
    });
    Object.keys(yes).forEach(function (id) { if (yes[id] > last) last = yes[id]; });
    return { rungs: rungs, states: states, reached: reached, checked: checked, total: total, lastChecked: last || null, notCounted: notCounted, feedVersion: feedVersion };
  }

  // Verify a decoded card. Returns { card, problems, cardSig, expired, ladders: [{ summary, records, … }] }.
  function verifyClimbCard(card, now) {
    var problems = shapeProblems(card);
    if (problems.length) return Promise.resolve({ card: card, problems: problems, ladders: [] });
    var at = now ? new Date(now) : new Date();
    return Promise.all([verifyDoc(card, card.issuer.public_key)].concat(card.records.map(function (r) { return verifyDoc(r, r.mentor.public_key); })))
      .then(function (sigs) {
        var recs = card.records.map(function (r, i) { return { record: r, sig: sigs[i + 1], mine: isMine(card, r) }; });
        // Records no ladder summary lists (or listed under another ladder) are never counted; say so.
        var unlisted = recs.filter(function (x) { return !card.ladders.some(function (s) { return x.record.ladder.id === s.ladder.id && s.record_ids.indexOf(x.record.record_id) > -1; }); }).length;
        return {
          card: card, problems: [], cardSig: sigs[0], unlisted: unlisted, notMine: recs.filter(function (x) { return !x.mine; }).length,
          expired: !!(card.expires_at && Date.parse(card.expires_at) < at.getTime()),
          ladders: card.ladders.map(function (s) {
            return { summary: s, records: recs.filter(function (x) { return x.record.ladder.id === s.ladder.id && s.record_ids.indexOf(x.record.record_id) > -1; }) };
          }),
        };
      });
  }

  // ---------- rendering ----------
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var fmtDate = function (s) { try { return new Date(s).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }); } catch (e) { return String(s).slice(0, 10); } };
  var icon = function (name, label) { return (UI_ICONS[name] || '').replace('<svg', '<svg aria-hidden="true" focusable="false"') + (label ? '<span>' + esc(label) + '</span>' : ''); };
  // Ladder icons from the feed: ink → currentColor, Rung Green → the accent token (as tools/tokens.mjs themeSvg).
  function themeIcon(svg) {
    return String(svg).replace(/<\?xml[^>]*>\s*/, '').replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son[a-z]+="[^"]*"/gi, '').replace(/<title>[\s\S]*?<\/title>/, '')
      .replace(/(fill|stroke)="#14181f"/gi, '$1="currentColor"').replace(/(fill|stroke)="#0b7a53"/gi, 'style="$1:var(--accent-icon)"')
      .replace('<svg', '<svg aria-hidden="true" focusable="false"');
  }
  // Zones on every 0 to 100 field track, as on the site: explore 0 to 50, commit 50 to 80, master 90 to 100.
  var zoneOf = function (n) { n = Number(n); return n >= 90 ? 'Master' : n >= 50 ? 'Commit' : 'Foundations'; };
  function rungLine(view) {
    var r = view.calc.reached, field = view.size === 'field';
    if (!view.feed) return view.summary.rung_reached ? 'Rung ' + esc(view.summary.rung_reached) : 'No rung fully checked yet';
    if (!r) return 'No rung fully checked yet';
    return (field ? 'Rung ' + esc(r.number) + ' · ' + zoneOf(r.number) : 'Rung ' + r.number + ' of ' + view.calc.rungs.length) + ' <span>· ' + esc(r.title) + '</span>';
  }
  // Where each dot sits on the track, 0 to 100. A field ladder places rungs by their number, so uneven
  // rungs (50, 55) keep their real spacing. Runs of dots closer than `gap` are spread out around their
  // centre with exactly `gap` between them (and kept inside 0 to 100), so dots never overlap and rungs
  // away from the crowd stay put. A skill ladder spaces its rungs evenly.
  function trackPositions(rs, field, gap) {
    if (!field) return rs.map(function (r, i) { return rs.length > 1 ? (i / (rs.length - 1)) * 100 : 0; });
    var g = Math.min(gap, rs.length > 1 ? 100 / (rs.length - 1) : gap);
    var groups = [];
    rs.forEach(function (r) {
      var x = Math.max(0, Math.min(100, Number(r.number) || 0));
      groups.push({ sum: x, n: 1, start: x });
      // Merge with the group before while they would overlap, re-centring the merged run.
      while (groups.length > 1) {
        var b = groups[groups.length - 1], a = groups[groups.length - 2];
        if (b.start - (a.start + (a.n - 1) * g) >= g) break;
        a.sum += b.sum; a.n += b.n; groups.pop();
        a.start = Math.max(0, Math.min(100 - (a.n - 1) * g, a.sum / a.n - (a.n - 1) * g / 2));
      }
    });
    var out = [];
    groups.forEach(function (gr) { for (var i = 0; i < gr.n; i++) out.push(Math.round((gr.start + i * g) * 10) / 10); });
    return out;
  }
  var TRACK_GAP = 6; // per cent of the track: about two dot widths on a phone
  function trackHtml(view) {
    var rs = view.calc.rungs, field = view.size === 'field';
    if (!rs.length) return '';
    var at = trackPositions(rs, field, TRACK_GAP);
    var top = view.calc.reached ? rs.indexOf(view.calc.reached) : -1;
    // Field tracks take the site's Explore / Commit / Master zone bands (site/climb-card.css), named in words in the rung line.
    var ends = field ? ['0', '100'] : ['Rung 1', 'Rung ' + rs.length];
    var topLabel = top > -1 && field ? '<span class="rt-at" style="--at:' + at[top] + '%">' + esc(rs[top].number) + '</span>' : '';
    var hideStart = topLabel && at[top] < 12, hideEnd = topLabel && at[top] > 88;
    return '<ol class="rt" data-size="' + (field ? 'field' : 'skill') + '" aria-hidden="true" style="--fill:' + (top > -1 ? at[top] : 0) + '%">' + rs.map(function (r, i) {
      var cls = [view.calc.states[i], i === top ? 'top' : ''].filter(Boolean).join(' ');
      return '<li' + (cls ? ' class="' + cls + '"' : '') + ' data-rung="' + esc(field ? r.number : r.key) + '" style="--at:' + at[i] + '%"></li>';
    }).join('') + '</ol><p class="rt-ends" aria-hidden="true"><span' + (hideStart ? ' class="rt-hide"' : '') + '>' + ends[0] + '</span>' + topLabel + '<span' + (hideEnd ? ' class="rt-hide"' : '') + '>' + ends[1] + '</span></p>';
  }
  function statusOf(result, view) {
    if (result.cardSig === false) return ['err', 'Not verified'];
    if (result.cardSig === null) return ['warn', 'Not checked in this browser'];
    if (result.expired) return ['warn', 'Expired'];
    if (view.records.some(function (x) { return x.sig !== true || x.mine === false; })) return ['warn', 'Partly verified'];
    if (!view.records.length) return ['warn', 'No checks included'];
    return ['ok', 'Verified'];
  }
  function tileHtml(result, view, i) {
    var st = statusOf(result, view), s = view.summary, c = view.calc;
    var notes = c.notCounted.map(function (n) { return '<li><code>' + esc(n.id) + '</code>: ' + esc(n.why) + '</li>'; });
    if (view.feed && view.feed.content_hash !== s.ladder.content_hash) notes.push('<li>The ladder has changed since this card was made (v' + esc(s.ladder.version) + ', now v' + esc(c.feedVersion) + '). Progress is shown against the current version.</li>');
    else if (view.feed && (String(s.rung_reached) !== String(c.reached ? c.reached.key : null) || s.can_dos_checked !== c.checked)) notes.push('<li>The card\'s own summary does not match its checks. This shows what the checks support.</li>');
    if (!view.feed) notes.push('<li>The ladder feed could not be reached, so these numbers come from the card and were not checked against the ladder.</li>');
    var kind = view.size === 'field' ? '<span class="kchip field">' + icon('ladder-field', 'Field ladder') + '</span>' : (view.size === 'skill' ? '<span class="kchip skill">' + icon('ladder-skill', 'Skill ladder') + '</span>' : '');
    var checked = view.feed ? c.checked : s.can_dos_checked, total = view.feed ? c.total : s.can_dos_total;
    var last = view.feed ? c.lastChecked : s.last_checked_at;
    var name = view.name;
    return '<li class="lt" aria-labelledby="lt-' + i + '"><div class="lt-top"><span class="lt-tile">' + (view.iconSvg || icon('ladder-' + (view.size || 'skill'))) + '</span>' +
      '<div class="lt-id"><h3 class="lt-name" id="lt-' + i + '">' + (view.pageUrl ? '<a href="' + esc(view.pageUrl) + '">' + esc(name) + '</a>' : esc(name)) + '</h3>' +
      '<div class="chips">' + kind + '<span class="kchip ' + st[0] + '">' + icon(st[0] === 'ok' ? 'status-expert-reviewed' : (st[0] === 'err' ? 'not-yet' : 'status-under-review'), st[1]) + '</span></div></div></div>' +
      trackHtml(view) +
      '<p class="lt-rung">' + rungLine(view) + '</p>' +
      '<p class="lt-count"><b>' + checked + '</b> of ' + total + ' can-dos mentor-checked</p>' +
      (last ? '<p class="lt-date">Last checked ' + esc(fmtDate(last)) + '</p>' : '') +
      '<div class="lt-foot">' + (notes.length ? '<details class="nc"><summary>' + (c.notCounted.length ? 'Not counted (' + c.notCounted.length + ')' : 'Notes') + '</summary><ul>' + notes.join('') + '</ul></details>' : '<span></span>') +
      (view.feed && result.cardSig === true && !result.expired ? '<button type="button" class="bd" data-badge="' + i + '" aria-label="Download ' + esc(name) + ' badge (SVG)">' + icon('evidence') + 'Download badge</button>' : '') + '</div></li>';
  }
  function cardHtml(result, views) {
    var c = result.card, banners = [];
    if (result.cardSig === false) banners.push('<div class="cc-banner err" role="alert"><p><strong>Not verified.</strong> This card was changed after it was signed, or the signature is wrong. Don\'t rely on it.</p></div>');
    if (result.cardSig === null) banners.push('<div class="cc-banner warn"><p><strong>Not checked.</strong> This browser can\'t check the signatures (Ed25519). Try an up-to-date browser.</p></div>');
    if (result.notMine) banners.push('<div class="cc-banner warn"><p><strong>' + result.notMine + (result.notMine === 1 ? ' check isn\'t' : ' checks aren\'t') + ' this card\'s.</strong> ' + (result.notMine === 1 ? 'It was' : 'They were') + ' made for a different nickname, so ' + (result.notMine === 1 ? 'it doesn\'t' : 'they don\'t') + ' count here.</p></div>');
    if (result.unlisted) banners.push('<div class="cc-banner warn"><p><strong>' + result.unlisted + (result.unlisted === 1 ? ' check isn\'t' : ' checks aren\'t') + ' listed</strong> under its ladder on this card, so ' + (result.unlisted === 1 ? 'it was' : 'they were') + ' not counted.</p></div>');
    if (result.expired) banners.push('<div class="cc-banner warn"><p><strong>Expired</strong> on ' + esc(fmtDate(c.expires_at)) + '. Ask the family for a fresh card.</p></div>');
    var ok = result.cardSig === true && !result.expired;
    return '<article class="cc" aria-labelledby="cc-name"><header class="cc-head"><div><p class="cc-eyebrow">Climb card</p><h2 class="cc-name" id="cc-name">' + esc(c.kid_nickname) + '</h2>' +
      '<p class="cc-meta">Made ' + esc(fmtDate(c.created_at)) + ' with ' + esc(c.issuer.name) + (c.expires_at ? ' · ' + (result.expired ? 'expired ' : 'expires ') + esc(fmtDate(c.expires_at)) : '') + '</p></div></header>' +
      banners.join('') + '<ul class="cc-list">' + views.map(function (v, i) { return tileHtml(result, v, i); }).join('') + '</ul>' +
      '<p class="cc-foot">' + icon('mentor-check') + '<span>' + (ok ? 'Verified in your browser.' : 'Checked in your browser.') + ' First Rungs never stores this card. <a href="' + esc(ORIGIN) + '/mentor-checks/#climb-card">About climb cards</a></span></p></article>';
  }

  // ---------- badge: one ladder's summary as a standalone SVG, linking to the viewer ----------
  function climbCardBadge(view, link) {
    var C = BADGE_COLORS, W = 360, H = 96, c = view.calc, r = c.reached, field = view.size === 'field';
    var cut = function (s, n) { s = String(s); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
    var line2 = r ? (field ? 'Rung ' + r.number + ' · ' + zoneOf(r.number) : 'Rung ' + r.number + ' of ' + c.rungs.length) + ' · ' + r.title : 'No rung fully checked yet';
    var line3 = c.checked + ' of ' + c.total + ' can-dos mentor-checked';
    var alt = view.name + ': ' + line2 + '. ' + line3 + '. First Rungs climb card.';
    var x0 = 92, x1 = W - 20, rs = c.rungs, at = trackPositions(rs, field, 5);
    var dots = rs.map(function (rg, i) {
      var p = at[i] / 100, st = c.states[i];
      return '<circle cx="' + (x0 + p * (x1 - x0)).toFixed(1) + '" cy="80" r="' + (rg === r ? 5 : 3.5) + '" fill="' + (st === 'on' ? C.accent : C.bg) + '" stroke="' + (st ? C.accent : C.rail) + '" stroke-width="2"/>';
    }).join('');
    var top = r ? rs.indexOf(r) : -1, fillTo = top > -1 ? at[top] / 100 : 0;
    var ic = view.iconRaw ? String(view.iconRaw).replace(/<\?xml[^>]*>\s*/, '').replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son[a-z]+="[^"]*"/gi, '').replace(/<svg\b([^>]*)>/, function (m, a) { return '<svg' + a.replace(/\s(width|height|x|y)="[^"]*"/g, '') + ' x="22" y="18" width="48" height="48">'; }) : '';
    return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(alt) + '">' +
      '<title>' + esc(alt) + '</title><a href="' + esc(link) + '" xlink:href="' + esc(link) + '" target="_blank">' +
      '<rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="14" fill="' + C.bg + '" stroke="' + C.border + '" stroke-width="2"/>' + ic +
      '<g font-family="Atkinson Hyperlegible Next, Atkinson Hyperlegible, system-ui, sans-serif">' +
      '<text x="' + x0 + '" y="30" font-size="17" font-weight="700" fill="' + C.text + '">' + esc(cut(view.name, 26)) + '</text>' +
      '<text x="' + x0 + '" y="50" font-size="13" fill="' + C.text + '">' + esc(cut(line2, 38)) + '</text>' +
      '<text x="' + x0 + '" y="67" font-size="12" fill="' + C.muted + '">' + esc(line3) + '</text>' +
      '<text x="' + (W - 16) + '" y="15" font-size="10" font-weight="700" text-anchor="end" fill="' + C.muted + '">FIRST RUNGS</text></g>' +
      '<rect x="' + x0 + '" y="78" width="' + (x1 - x0) + '" height="4" rx="2" fill="' + C.rail + '"/>' +
      (fillTo ? '<rect x="' + x0 + '" y="78" width="' + (fillTo * (x1 - x0)).toFixed(1) + '" height="4" rx="2" fill="' + C.accent + '"/>' : '') + dots + '</a></svg>';
  }

  // ---------- the widget ----------
  // renderClimbCard(element, card, { feed, viewer, theme: 'auto' | 'light' | 'dark' | 'inherit', fragment, now })
  // card: object, JSON text, a link or its "#c=…" fragment. Resolves to the verification result.
  function renderClimbCard(element, input, options) {
    var o = options || {};
    var feed = o.feed || ORIGIN + '/feed/v1/';
    var viewer = o.viewer || ORIGIN + '/card/';
    var shadow = element.shadowRoot || element.attachShadow({ mode: 'open' });
    if (o.theme === 'light' || o.theme === 'dark') element.setAttribute('data-theme', o.theme);
    var css = (o.theme === 'inherit' ? '' : HOST_TOKENS_CSS) + CARD_CSS;
    var set = function (html) { shadow.innerHTML = '<style>' + css + '</style>' + html; };
    set('<p class="cc-loading" role="status">Checking this climb card…</p>');
    var fragment = o.fragment || (typeof input === 'string' && /(?:^|[#&])c=[A-Za-z0-9_-]+/.test(input) ? input.match(/c=[A-Za-z0-9_-]+/)[0] : null);
    var card;
    return decodeClimbCard(input).then(function (c) { card = c; return verifyClimbCard(card, o.now); }).then(function (result) {
      if (result.problems.length) {
        set('<div class="cc-banner err" role="alert"><p><strong>This isn\'t a climb card we can read.</strong> ' + esc(result.problems.slice(0, 3).join('; ')) + '.</p></div>');
        return result;
      }
      var ids = result.ladders.map(function (l) { return l.summary.ladder.id; });
      return feedGet(feed, 'index.json').catch(function () { return null; }).then(function (index) {
        var entry = function (id) { return index && (index.ladders || []).filter(function (l) { return l.id === id; })[0]; };
        return Promise.all(ids.map(function (id) {
          var e = entry(id);
          if (!e) return Promise.resolve([null, null]);
          var iconPath = e.icon_url ? new URL(e.icon_url).pathname : null;
          return Promise.all([
            feedGet(feed, 'ladders/' + id + '.json').catch(function () { return null; }),
            iconPath ? feedGet(feed, iconPath, true).catch(function () { return null; }) : null,
          ]);
        })).then(function (got) {
          var views = result.ladders.map(function (l, i) {
            var e = entry(l.summary.ladder.id), lj = got[i][0];
            var v = { summary: l.summary, records: l.records, feed: lj ? e : null, name: e ? e.name : l.summary.ladder.id, size: e ? e.size : null, pageUrl: e ? e.page_url : null, iconRaw: got[i][1], iconSvg: got[i][1] ? themeIcon(got[i][1]) : null };
            v.calc = computeLadder(l.summary, l.records, lj);
            return v;
          });
          result.views = views;
          set(cardHtml(result, views));
          [].forEach.call(shadow.querySelectorAll('[data-badge]'), function (btn) {
            btn.addEventListener('click', function () {
              var v = views[+btn.getAttribute('data-badge')];
              (fragment ? Promise.resolve(fragment) : encodeClimbCard(card)).then(function (frag) {
                var blob = new Blob([climbCardBadge(v, viewer + '#' + frag)], { type: 'image/svg+xml' });
                var a = document.createElement('a');
                a.href = URL.createObjectURL(blob); a.download = v.summary.ladder.id + '-climb-badge.svg';
                document.body.appendChild(a); a.click(); a.remove();
                setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
              });
            });
          });
          return result;
        });
      });
    }).catch(function (e) {
      set('<div class="cc-banner err" role="alert"><p><strong>This climb card can\'t be opened.</strong> ' + esc(e && e.message) + '</p></div>');
      return { error: String(e && e.message) };
    });
  }

  root.FirstRungs = root.FirstRungs || {};
  root.FirstRungs.renderClimbCard = renderClimbCard;
  root.FirstRungs.decodeClimbCard = decodeClimbCard;
  root.FirstRungs.encodeClimbCard = encodeClimbCard;
  root.FirstRungs.verifyClimbCard = verifyClimbCard;
  root.FirstRungs.climbCardBadge = climbCardBadge;
  root.FirstRungs._climbCard = { canon: canon, shapeProblems: shapeProblems, computeLadder: computeLadder, isMine: isMine, zoneOf: zoneOf, feedUrl: feedUrl, trackPositions: trackPositions };
})(typeof window !== 'undefined' ? window : globalThis);
