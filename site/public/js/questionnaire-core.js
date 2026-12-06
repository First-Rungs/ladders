// First Rungs parent questionnaire: questions and scoring, shared by the page
// (site/public/js/questionnaire.js), the research endpoint (api/research.js) and the
// tests. Method and sources: docs/QUESTIONNAIRE.md. Apache-2.0.
//
// The questions are First Rungs' own wording. They follow Holland's six interest
// types (RIASEC), which O*NET also uses to describe occupations, so a child's answers
// and a field's careers can be compared on the same six dimensions.

// q2 (Dec 2026): six-score O*NET field profiles, confidence, parent adjustments, teen wording, related-field cap.
export const VERSION = 'q2';

// Holland's six types, in RIASEC order, with plain names for parents.
export const TYPES = [
  { key: 'R', name: 'Building and doing', holland: 'Realistic' },
  { key: 'I', name: 'Figuring things out', holland: 'Investigative' },
  { key: 'A', name: 'Creating', holland: 'Artistic' },
  { key: 'S', name: 'Helping and teaching', holland: 'Social' },
  { key: 'E', name: 'Leading and persuading', holland: 'Enterprising' },
  { key: 'C', name: 'Organizing', holland: 'Conventional' },
];
export const TYPE_KEYS = TYPES.map((t) => t.key);

export const AGE_BANDS = [
  { key: '4-6', label: '4 to 6' },
  { key: '7-9', label: '7 to 9' },
  { key: '10-12', label: '10 to 12' },
  { key: '13-15', label: '13 to 15' },
  { key: '16-18', label: '16 to 18' },
];

// Five-point scale. 0 means "Not sure" and is left out of the scoring.
export const SCALE = [
  { value: 1, label: 'Not like my child' },
  { value: 2, label: 'A little' },
  { value: 3, label: 'Somewhat' },
  { value: 4, label: 'Quite a lot' },
  { value: 5, label: 'Very much like my child' },
];
export const NOT_SURE = 0;
// The same scale for the optional teen version, where the teen answers about themself.
export const TEEN_SCALE = [
  { value: 1, label: 'Not like me' },
  { value: 2, label: 'A little' },
  { value: 3, label: 'Somewhat' },
  { value: 4, label: 'Quite a lot' },
  { value: 5, label: 'Very much like me' },
];
// Who answers. The teen version words the same questions in the first person and scores them the same way.
export const FORMS = ['parent', 'teen'];
export const TEEN_AGE_BANDS = ['13-15', '16-18'];

// What the child chooses to do. Three observable behaviors per type, in First Rungs' own words.
export const INTEREST_ITEMS = [
  { id: 'r1', type: 'R', text: 'Takes things apart to see how they work, or builds with tools, blocks or kits.', short: 'takes things apart or builds', teen: 'I take things apart to see how they work, or build with tools or kits.' },
  { id: 'r2', type: 'R', text: 'Would rather be outdoors, moving, growing things or looking after animals than sitting still.', short: 'outdoors, growing things or animals', teen: 'I would rather be outdoors, moving, growing things or looking after animals than sitting still.' },
  { id: 'r3', type: 'R', text: 'Likes making real, physical things with their hands.', short: 'makes real things by hand', teen: 'I like making real, physical things with my hands.' },
  { id: 'i1', type: 'I', text: 'Asks why and how, and keeps digging until the answer makes sense.', short: 'asks why and how', teen: 'I ask why and how, and keep digging until the answer makes sense.' },
  { id: 'i2', type: 'I', text: 'Enjoys puzzles, experiments, or finding the pattern in something.', short: 'puzzles and experiments', teen: 'I enjoy puzzles, experiments, or finding the pattern in something.' },
  { id: 'i3', type: 'I', text: 'Reads or watches to learn how nature, space, the body or machines work.', short: 'learns how nature and machines work', teen: 'I read or watch to learn how nature, space, the body or machines work.' },
  { id: 'a1', type: 'A', text: 'Draws, writes stories, makes music, dances or acts without being asked.', short: 'draws, writes, makes music or acts', teen: 'I draw, write stories, make music, dance or act without being asked.' },
  { id: 'a2', type: 'A', text: 'Likes to do things their own way and comes up with original ideas.', short: 'original ideas', teen: 'I like to do things my own way and come up with original ideas.' },
  { id: 'a3', type: 'A', text: 'Notices color, sound, shape or words, and has strong opinions about them.', short: 'notices color, sound and words', teen: 'I notice color, sound, shape or words, and have strong opinions about them.' },
  { id: 's1', type: 'S', text: 'Helps, teaches or looks after others, including younger children.', short: 'helps and teaches others', teen: 'I help, teach or look after others, including younger children.' },
  { id: 's2', type: 'S', text: 'Notices how other people feel and wants to make things better.', short: 'notices how others feel', teen: 'I notice how other people feel and want to make things better.' },
  { id: 's3', type: 'S', text: 'Prefers doing things with others to doing them alone.', short: 'does things with others', teen: 'I prefer doing things with others to doing them alone.' },
  { id: 'e1', type: 'E', text: 'Takes charge of a group, organizes a game, or talks others into trying an idea.', short: 'takes charge of a group', teen: 'I take charge of a group, organize a game, or talk others into trying an idea.' },
  { id: 'e2', type: 'E', text: 'Likes selling, trading, competing or starting projects.', short: 'selling, trading or competing', teen: 'I like selling, trading, competing or starting projects.' },
  { id: 'e3', type: 'E', text: 'Speaks up with confidence and enjoys being in front of others.', short: 'speaks up with confidence', teen: 'I speak up with confidence and enjoy being in front of others.' },
  { id: 'c1', type: 'C', text: 'Likes lists, collections, schedules and keeping things in order.', short: 'lists, collections and order', teen: 'I like lists, collections, schedules and keeping things in order.' },
  { id: 'c2', type: 'C', text: 'Follows steps carefully and likes to get every detail right.', short: 'follows steps carefully', teen: 'I follow steps carefully and like to get every detail right.' },
  { id: 'c3', type: 'C', text: 'Enjoys counting, sorting, or keeping track of money, scores or records.', short: 'counting, sorting and records', teen: 'I enjoy counting, sorting, or keeping track of money, scores or records.' },
];

// What the child picks up quickly (competence, which research treats apart from interest).
export const STRENGTH_ITEMS = [
  { id: 'rs', type: 'R', text: 'Using tools, building, or physical skills.', short: 'quick with tools and building' },
  { id: 'is', type: 'I', text: 'Math, science, or working out how things work.', short: 'quick with math and science' },
  { id: 'as', type: 'A', text: 'Art, music, writing, drama or dance.', short: 'quick with art, music or writing' },
  { id: 'ss', type: 'S', text: 'Getting along with, helping or teaching others.', short: 'quick at helping and teaching' },
  { id: 'es', type: 'E', text: 'Persuading, leading, or speaking to a group.', short: 'quick at leading and persuading' },
  { id: 'cs', type: 'C', text: 'Careful, accurate work with numbers, details or records.', short: 'quick at careful, accurate work' },
];

export const ITEMS = [...INTEREST_ITEMS, ...STRENGTH_ITEMS];
export const ITEM_IDS = ITEMS.map((i) => i.id);

// The field families a child may already return to on their own (the site's seventeen categories).
export const FAMILIES = [
  'Arts', 'Athletics', 'Business & money', 'Education', 'Family & home', 'Food & farming', 'Health & care', 'Heritage & history',
  'Hospitality & tourism', 'Language & communication', 'Leadership & service', 'Outdoors', 'Public safety & law',
  'Sciences & math', 'Technology', 'Trades & making', 'Transportation & logistics',
];

// Weights. Interest leads; picked-up-quickly adds to it (Tracey & Ward 1998 measured both).
export const WEIGHTS = { interest: 0.75, strength: 0.25 };
// Added to a field's fit (a correlation, -1 to 1) when the parent says the child already returns to
// the field's category on their own.
export const FAMILY_BONUS = 0.2;
// At most this many fields from one category in the top ten, so the list spans fields to compare.
export const MAX_PER_FAMILY = 3;
// Closely related fields: interest profiles that correlate at RELATED_R or more, or that share
// RELATED_CAREERS or more of their six listed careers. No field in the top ten has more than
// MAX_RELATED closely related fields beside it, so at most three closely related fields appear together.
export const RELATED_R = 0.97;
export const RELATED_CAREERS = 3;
export const MAX_RELATED = 2;
export const TOP_N = 10;
// A parent adjustment moves one type by this much on the 1 to 5 scale: "seen more" or "seen less".
export const ADJUST_STEP = 1;

const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
const validAnswer = (v) => Number.isInteger(v) && v >= 1 && v <= 5;
const r3 = (x) => Math.round(x * 1000) / 1000;
const clamp = (x) => Math.min(5, Math.max(1, x));
const ITEM_BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

// Parent adjustments: { R: -1 | 0 | 1, ... }. Anything else counts as 0.
export function cleanAdjust(adjust = {}) {
  return Object.fromEntries(TYPE_KEYS.map((t) => [t, [-1, 0, 1].includes(adjust && adjust[t]) ? adjust[t] : 0]));
}

// answers: { itemId: 0..5 }; adjust: parent adjustments. Returns { scores, answerScores, centered,
// answered, top, adjust }. scores include the adjustments; answerScores are the answers alone.
// top: up to three types above the child's own average, strongest first.
export function profile(answers = {}, adjust = {}) {
  const adj = cleanAdjust(adjust);
  const answerScores = {}; const scores = {};
  let answered = 0;
  for (const t of TYPE_KEYS) {
    const interest = INTEREST_ITEMS.filter((i) => i.type === t).map((i) => answers[i.id]).filter(validAnswer);
    const strength = STRENGTH_ITEMS.filter((i) => i.type === t).map((i) => answers[i.id]).filter(validAnswer);
    answered += interest.length + strength.length;
    const mi = mean(interest); const ms = mean(strength);
    const s = mi === null && ms === null ? 3 : mi === null ? ms : ms === null ? mi : WEIGHTS.interest * mi + WEIGHTS.strength * ms;
    answerScores[t] = r3(s);
    scores[t] = r3(clamp(s + adj[t] * ADJUST_STEP));
  }
  const avg = mean(TYPE_KEYS.map((t) => scores[t]));
  const centered = Object.fromEntries(TYPE_KEYS.map((t) => [t, r3(scores[t] - avg)]));
  // Only types above the child's own average count as strongest, so a flat profile names none.
  const top = [...TYPE_KEYS].filter((t) => centered[t] > 0)
    .sort((a, b) => scores[b] - scores[a] || TYPE_KEYS.indexOf(a) - TYPE_KEYS.indexOf(b)).slice(0, 3);
  return { scores, answerScores, centered, answered, top, adjust: adj };
}

// Pearson correlation of two six-score profiles; 0 when either is flat.
export function correlation(a, b) {
  const x = TYPE_KEYS.map((t) => Number(a[t])); const y = TYPE_KEYS.map((t) => Number(b[t]));
  const mx = mean(x); const my = mean(y);
  let n = 0; let dx = 0; let dy = 0;
  for (let i = 0; i < 6; i++) { n += (x[i] - mx) * (y[i] - my); dx += (x[i] - mx) ** 2; dy += (y[i] - my) ** 2; }
  return dx < 1e-9 || dy < 1e-9 ? 0 : n / Math.sqrt(dx * dy);
}

// A field's three strongest types from its O*NET profile, strongest first.
export const fieldTop = (field) => [...TYPE_KEYS].sort((a, b) => field.riasec[b] - field.riasec[a] || TYPE_KEYS.indexOf(a) - TYPE_KEYS.indexOf(b)).slice(0, 3);

// fields: [{ id, name, family, riasec: {R..C} (O*NET Occupational Interest, 1 to 7) }].
// The fit is the correlation between the child's six scores and the field's six, so the shape of the
// two profiles is compared, not single letters; plus FAMILY_BONUS for a ticked category.
export function scoreField(field, prof, families = []) {
  let s = correlation(prof.scores, field.riasec);
  if (families.includes(field.family)) s += FAMILY_BONUS;
  return s;
}

// The child's strongest types this field also leans to, strongest first.
export function sharedTypes(field, prof) {
  const ft = fieldTop(field);
  return prof.top.filter((t) => ft.includes(t)).slice(0, 2);
}

// Closely related pairs: { id: [ids] }. Fields carry `careers` as O*NET-SOC codes (careerCodes) or titles.
export function relatedMap(fields) {
  const map = Object.fromEntries(fields.map((f) => [f.id, []]));
  const careerSet = (f) => new Set((f.careerCodes || (f.careers || []).map((c) => (typeof c === 'string' ? c : c.title))).filter(Boolean));
  const sets = fields.map(careerSet);
  for (let i = 0; i < fields.length; i++) {
    for (let j = i + 1; j < fields.length; j++) {
      let shared = 0; for (const c of sets[j]) if (sets[i].has(c)) shared++;
      if (shared >= RELATED_CAREERS || correlation(fields[i].riasec, fields[j].riasec) >= RELATED_R) {
        map[fields[i].id].push(fields[j].id); map[fields[j].id].push(fields[i].id);
      }
    }
  }
  return map;
}

// Ties (fields with the same profile, or a flat set of answers) are broken by a hash of the answers
// and the field id: the same answers always give the same list, but no field wins ties by its name.
export const answerSignature = (answers, families, adjust) => `${ITEM_IDS.map((k) => (answers && Number.isInteger(answers[k]) ? answers[k] : 0)).join('')}|${[...(families || [])].sort().join(';')}|${TYPE_KEYS.map((t) => cleanAdjust(adjust)[t]).join(',')}`;
export function tieKey(answers, families, adjust, id, sig = answerSignature(answers, families, adjust)) {
  const str = `${sig}|${id}`;
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h;
}

export function recommend(fields, answers, families = [], { n = TOP_N, maxPerFamily = MAX_PER_FAMILY, maxRelated = MAX_RELATED, adjust = {}, related = null, ageBand = null } = {}) {
  const prof = profile(answers, adjust);
  const rel = related || (fields.every((f) => Array.isArray(f.related)) ? Object.fromEntries(fields.map((f) => [f.id, f.related])) : relatedMap(fields));
  const sig = answerSignature(answers, families, adjust);
  const ranked = fields
    .map((f) => ({ field: f, score: scoreField(f, prof, families), tie: tieKey(answers, families, adjust, f.id, sig) }))
    .sort((a, b) => (Math.abs(b.score - a.score) > 1e-9 ? b.score - a.score : a.tie - b.tie));
  const picks = []; const perFamily = {}; const relCount = {};
  for (const r of ranked) {
    if (picks.length >= n) break;
    if ((perFamily[r.field.family] || 0) >= maxPerFamily) continue;
    const near = picks.filter((p) => (rel[r.field.id] || []).includes(p.field.id));
    if (near.length >= maxRelated || near.some((p) => (relCount[p.field.id] || 0) >= maxRelated)) continue;
    perFamily[r.field.family] = (perFamily[r.field.family] || 0) + 1;
    relCount[r.field.id] = near.length;
    for (const p of near) relCount[p.field.id] = (relCount[p.field.id] || 0) + 1;
    picks.push({ ...r, score: r3(r.score), shared: sharedTypes(r.field, prof), led: ledBy(r.field, answers, prof), familyPicked: families.includes(r.field.family), flat: prof.top.length === 0 });
  }
  return { profile: prof, picks, confidence: confidence(answers, ageBand) };
}

// The answers that led to a field: among the types the child is above their own average on and the
// field's careers also lean to (the field's strongest first), the answers rated highest (3 or more), at most two.
export function ledBy(field, answers, prof) {
  const fr = field.riasec; const fm = mean(TYPE_KEYS.map((t) => fr[t]));
  const types = TYPE_KEYS.filter((t) => prof.centered[t] > 0 && fr[t] > fm)
    .sort((a, b) => fr[b] - fr[a] || TYPE_KEYS.indexOf(a) - TYPE_KEYS.indexOf(b)); // what the field leans to most comes first
  const items = [];
  for (const t of types) {
    const best = ITEMS.filter((i) => i.type === t && validAnswer(answers[i.id]) && answers[i.id] >= 3)
      .sort((a, b) => answers[b.id] - answers[a.id] || ITEM_IDS.indexOf(a.id) - ITEM_IDS.indexOf(b.id));
    if (best[0]) items.push({ id: best[0].id, type: t, value: answers[best[0].id] });
  }
  // One answer per type first, then a second answer from the strongest type if only one type led.
  if (items.length === 1) {
    const t = items[0].type;
    const second = ITEMS.filter((i) => i.type === t && i.id !== items[0].id && validAnswer(answers[i.id]) && answers[i.id] >= 3)
      .sort((a, b) => answers[b.id] - answers[a.id] || ITEM_IDS.indexOf(a.id) - ITEM_IDS.indexOf(b.id))[0];
    if (second) items.push({ id: second.id, type: t, value: answers[second.id] });
  }
  return { items: items.slice(0, 2), adjusted: types.filter((t) => prof.adjust[t] === 1).slice(0, 1) };
}

// How much weight the list can bear, from the answers alone (adjustments do not raise it):
// how many questions were answered, how far apart the six scores are, and the age band.
export function confidence(answers = {}, ageBand = null) {
  const p = profile(answers);
  const vals = TYPE_KEYS.map((t) => p.answerScores[t]);
  const spread = r3(Math.max(...vals) - Math.min(...vals));
  const notSure = ITEM_IDS.length - p.answered;
  const young = ageBand === '4-6' || ageBand === '7-9';
  const reasons = [];
  if (notSure > 6) reasons.push('notsure');
  if (spread < 0.75) reasons.push('close');
  let level = reasons.length ? 'low' : spread >= 1.5 && notSure <= 2 ? 'high' : 'medium';
  if (young && level === 'high') { level = 'medium'; reasons.push('young'); }
  return { level, spread, notSure, reasons };
}

export const CONFIDENCE_TEXT = {
  high: 'High. Most questions were answered and a few interests stand well above the rest.',
  medium: 'Medium. The answers lean one way, but not strongly. Compare several fields before choosing.',
  low: 'Low. Treat the list as a first set of fields to read, not a fit.',
};
export const REASON_TEXT = {
  notsure: 'More than six answers were "Not sure".',
  close: 'The six interest scores are close together.',
  young: 'Interests at this age are still taking shape.',
};
export function confidenceLine(c) {
  return [CONFIDENCE_TEXT[c.level], ...c.reasons.map((r) => REASON_TEXT[r])].join(' ');
}

export const typeName = (k) => (TYPES.find((t) => t.key === k) || {}).name || k;
const LEVEL_WORD = { 5: 'very much', 4: 'quite a lot', 3: 'somewhat' };

// One plain line on why a field is on the list, naming the answers that led to it.
// form 'teen': the teen answered about themself, so the line speaks to them.
export function whyLine(pick, form = 'parent') {
  const teen = form === 'teen';
  const parts = [];
  const led = pick.led || { items: [], adjusted: [] };
  if (pick.flat) parts.push(teen ? 'The answers show no clear leaning yet. Read the higher rungs to see which field draws you.' : 'The answers show no clear leaning yet. Read the higher rungs together to see which field draws your child.');
  else if (led.items.length) {
    const named = led.items.map((it) => `"${ITEM_BY_ID[it.id].short}" (${LEVEL_WORD[it.value]})`);
    parts.push(`From the answers ${named.join(' and ')}. Its careers lean most to ${typeName(fieldTop(pick.field)[0]).toLowerCase()}.`);
  } else parts.push('A close fit by the overall shape of the answers, worth comparing.');
  if (!pick.flat && led.adjusted.length) parts.push(`A parent marked ${typeName(led.adjusted[0]).toLowerCase()} as seen more.`);
  if (pick.familyPicked) parts.push(teen ? `You already return to ${pick.field.family.toLowerCase()}.` : `Your child already returns to ${pick.field.family.toLowerCase()}.`);
  return parts.join(' ');
}

// The research record: answers only. No names, no child number, no free text, no dates finer than a month.
export function researchRecord({ answers, families, ageBand }) {
  const rec = { v: VERSION, age: null, answers: {}, families: [] };
  if (AGE_BANDS.some((a) => a.key === ageBand)) rec.age = ageBand;
  for (const id of ITEM_IDS) { const v = answers && answers[id]; rec.answers[id] = Number.isInteger(v) && v >= 0 && v <= 5 ? v : NOT_SURE; }
  rec.families = FAMILIES.filter((f) => Array.isArray(families) && families.includes(f));
  return rec;
}

// Server-side check of a research record: exactly these keys and values, nothing else.
export function validResearchRecord(d) {
  if (!d || typeof d !== 'object' || Array.isArray(d)) return false;
  const keys = Object.keys(d).sort().join(',');
  if (keys !== 'age,answers,families,v') return false;
  if (d.v !== VERSION) return false;
  if (!(d.age === null || AGE_BANDS.some((a) => a.key === d.age))) return false;
  if (!d.answers || typeof d.answers !== 'object' || Array.isArray(d.answers)) return false;
  if (Object.keys(d.answers).sort().join(',') !== [...ITEM_IDS].sort().join(',')) return false;
  if (!ITEM_IDS.every((id) => Number.isInteger(d.answers[id]) && d.answers[id] >= 0 && d.answers[id] <= 5)) return false;
  if (!Array.isArray(d.families) || d.families.length > FAMILIES.length) return false;
  if (!d.families.every((f) => FAMILIES.includes(f)) || new Set(d.families).size !== d.families.length) return false;
  return true;
}
