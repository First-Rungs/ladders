// Ladder search on the home page: the search box under "Browse by category" lists matching ladders as
// someone types. The page used to carry a hidden result row for every ladder (about 600 KB of HTML, 110 KB
// of the home page's 123 KB gzipped) that nobody sees until they type. The build now writes the same rows as
// a small index, /search/ladders.json, which the page fetches from its own site only when someone focuses or
// types in the box, so a visit that never searches downloads nothing extra. Matching stays in the browser
// (SEARCH_JS in site/build.mjs), and the words typed are never stored, sent or counted. Without JavaScript
// the form still submits to /ladders/?q=, which searches there.
// /ladders/ uses the same index for its own rows, which carry only their ladder id (data-l): about 130 KB of
// its 200 KB gzipped was the search words repeated in every row.

// The search matches when every typed word starts a word of the text, so word order and repeats do not
// matter: each word is kept once, as the browser normalises it (letters and digits only).
export const uniqueWords = (s) => [...new Set(String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean))].join(' ');

// Index format (version 1): { v: 1, ladders: [[id, name, text, icon, size], ...] } sorted by name.
// text is the words the search matches (name, line, summary, category, as on /ladders/), each once;
// icon is the ladder's id in /icons/sprite.svg; size is 'field' or 'skill'.
export function buildLadderIndex(ladders, { text, icon }) {
  return {
    v: 1,
    ladders: ladders
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((l) => [l.id, l.name, text(l), icon(l), l.size === 'skill' ? 'skill' : 'field']),
  };
}

// Builds the hidden result rows from the index inside the results list, in the same markup the build used
// to write: <li hidden data-item><a href data-text><svg icon/><span><b>name</b></span>kind chip</a></li>.
// Names go in as text, never as HTML; the kind chips are cloned from <template> elements in the page.
// Shared by the browser script (embedded with toString) and the tests.
export function fillResults(doc, list, index, sprite) {
  var NS = 'http://www.w3.org/2000/svg';
  var chips = { field: doc.getElementById(list.id + '-field'), skill: doc.getElementById(list.id + '-skill') };
  var rows = index && index.ladders ? index.ladders : [];
  for (var i = 0; i < rows.length; i++) {
    var L = rows[i];
    if (!/^[a-z0-9-]+$/.test(String(L[0]))) continue;
    var li = doc.createElement('li'), a = doc.createElement('a'), s = doc.createElement('span'), b = doc.createElement('b');
    li.hidden = true; li.setAttribute('data-item', '');
    a.href = '/ladders/' + L[0] + '/'; a.setAttribute('data-text', String(L[2]));
    var svg = doc.createElementNS(NS, 'svg'), use = doc.createElementNS(NS, 'use');
    svg.setAttribute('class', 'ico'); svg.setAttribute('width', '28'); svg.setAttribute('height', '28');
    svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    if (L[3]) { use.setAttribute('href', sprite + '#' + L[3]); svg.appendChild(use); }
    a.appendChild(svg);
    b.textContent = String(L[1]); s.appendChild(b); a.appendChild(s);
    var chip = chips[L[4] === 'skill' ? 'skill' : 'field'];
    if (chip && chip.content && chip.content.firstElementChild) a.appendChild(chip.content.firstElementChild.cloneNode(true));
    li.appendChild(a); list.appendChild(li);
  }
  return list.querySelectorAll('[data-text]').length;
}
