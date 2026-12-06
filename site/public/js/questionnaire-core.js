// First Rungs parent questionnaire: questions and scoring, shared by the page
// (site/public/js/questionnaire.js), the research endpoint (api/research.js) and the
// tests. Method and sources: docs/QUESTIONNAIRE.md. Apache-2.0.
//
// The questions are First Rungs' own wording. They follow Holland's six interest
// types (RIASEC), which O*NET also uses to describe occupations, so a child's answers
// and a field's careers can be compared on the same six dimensions.

export const VERSION = 'q1';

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

// What the child chooses to do. Three observable behaviors per type, in First Rungs' own words.
export const INTEREST_ITEMS = [
  { id: 'r1', type: 'R', text: 'Takes things apart to see how they work, or builds with tools, blocks or kits.' },
  { id: 'r2', type: 'R', text: 'Would rather be outdoors, moving, growing things or looking after animals than sitting still.' },
  { id: 'r3', type: 'R', text: 'Likes making real, physical things with their hands.' },
  { id: 'i1', type: 'I', text: 'Asks why and how, and keeps digging until the answer makes sense.' },
  { id: 'i2', type: 'I', text: 'Enjoys puzzles, experiments, or finding the pattern in something.' },
  { id: 'i3', type: 'I', text: 'Reads or watches to learn how nature, space, the body or machines work.' },
  { id: 'a1', type: 'A', text: 'Draws, writes stories, makes music, dances or acts without being asked.' },
  { id: 'a2', type: 'A', text: 'Likes to do things their own way and comes up with original ideas.' },
  { id: 'a3', type: 'A', text: 'Notices color, sound, shape or words, and has strong opinions about them.' },
  { id: 's1', type: 'S', text: 'Helps, teaches or looks after others, including younger children.' },
  { id: 's2', type: 'S', text: 'Notices how other people feel and wants to make things better.' },
  { id: 's3', type: 'S', text: 'Prefers doing things with others to doing them alone.' },
  { id: 'e1', type: 'E', text: 'Takes charge of a group, organizes a game, or talks others into trying an idea.' },
  { id: 'e2', type: 'E', text: 'Likes selling, trading, competing or starting projects.' },
  { id: 'e3', type: 'E', text: 'Speaks up with confidence and enjoys being in front of others.' },
  { id: 'c1', type: 'C', text: 'Likes lists, collections, schedules and keeping things in order.' },
  { id: 'c2', type: 'C', text: 'Follows steps carefully and likes to get every detail right.' },
  { id: 'c3', type: 'C', text: 'Enjoys counting, sorting, or keeping track of money, scores or records.' },
];

// What the child picks up quickly (competence, which research treats apart from interest).
export const STRENGTH_ITEMS = [
  { id: 'rs', type: 'R', text: 'Using tools, building, or physical skills.' },
  { id: 'is', type: 'I', text: 'Math, science, or working out how things work.' },
  { id: 'as', type: 'A', text: 'Art, music, writing, drama or dance.' },
  { id: 'ss', type: 'S', text: 'Getting along with, helping or teaching others.' },
  { id: 'es', type: 'E', text: 'Persuading, leading, or speaking to a group.' },
  { id: 'cs', type: 'C', text: 'Careful, accurate work with numbers, details or records.' },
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
// Position weights for a field's three-letter code: first letter counts most (after Iachan 1984).
export const LETTER_WEIGHTS = [3 / 6, 2 / 6, 1 / 6];
// Added when the parent says the child already returns to the field's family on their own.
export const FAMILY_BONUS = 0.4;
// At most this many fields from one family in the top ten, so the list spans fields to compare.
export const MAX_PER_FAMILY = 3;
export const TOP_N = 10;

const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
const validAnswer = (v) => Number.isInteger(v) && v >= 1 && v <= 5;

// answers: { itemId: 0..5 }. Returns { scores: {R..C}, centered: {R..C}, answered, top: up to three types above the child's average, strongest first }.
export function profile(answers = {}) {
  const scores = {};
  let answered = 0;
  for (const t of TYPE_KEYS) {
    const interest = INTEREST_ITEMS.filter((i) => i.type === t).map((i) => answers[i.id]).filter(validAnswer);
    const strength = STRENGTH_ITEMS.filter((i) => i.type === t).map((i) => answers[i.id]).filter(validAnswer);
    answered += interest.length + strength.length;
    const mi = mean(interest); const ms = mean(strength);
    const s = mi === null && ms === null ? 3 : mi === null ? ms : ms === null ? mi : WEIGHTS.interest * mi + WEIGHTS.strength * ms;
    scores[t] = Math.round(s * 1000) / 1000;
  }
  const avg = mean(TYPE_KEYS.map((t) => scores[t]));
  const centered = Object.fromEntries(TYPE_KEYS.map((t) => [t, Math.round((scores[t] - avg) * 1000) / 1000]));
  // Only types above the child's own average count as strongest, so a flat profile (every answer
  // the same, or all "Not sure") names no strongest interests instead of R, I and A by default.
  const top = [...TYPE_KEYS].filter((t) => centered[t] > 0)
    .sort((a, b) => scores[b] - scores[a] || TYPE_KEYS.indexOf(a) - TYPE_KEYS.indexOf(b)).slice(0, 3);
  return { scores, centered, answered, top };
}

// fields: [{ id, name, family, holland: 'IRC' }]. families: names the parent ticked.
export function scoreField(field, prof, families = []) {
  const letters = String(field.holland || '').toUpperCase().split('').slice(0, 3);
  let s = 0;
  letters.forEach((l, i) => { if (Object.hasOwn(prof.centered, l)) s += LETTER_WEIGHTS[i] * prof.centered[l]; });
  if (families.includes(field.family)) s += FAMILY_BONUS;
  return Math.round(s * 1000) / 1000;
}

// The two of the child's strongest types this field shares, strongest first, for the "why it fits" line.
export function sharedTypes(field, prof) {
  const letters = String(field.holland || '').toUpperCase().split('').slice(0, 3);
  return prof.top.filter((t) => letters.includes(t)).slice(0, 2);
}

export function recommend(fields, answers, families = [], { n = TOP_N, maxPerFamily = MAX_PER_FAMILY } = {}) {
  const prof = profile(answers);
  const ranked = fields
    .map((f) => ({ field: f, score: scoreField(f, prof, families) }))
    .sort((a, b) => b.score - a.score || a.field.name.localeCompare(b.field.name));
  const picks = []; const perFamily = {};
  for (const r of ranked) {
    if (picks.length >= n) break;
    if ((perFamily[r.field.family] || 0) >= maxPerFamily) continue;
    perFamily[r.field.family] = (perFamily[r.field.family] || 0) + 1;
    picks.push({ ...r, shared: sharedTypes(r.field, prof), familyPicked: families.includes(r.field.family), flat: prof.top.length === 0 });
  }
  return { profile: prof, picks };
}

export const typeName = (k) => (TYPES.find((t) => t.key === k) || {}).name || k;

// One plain sentence on why a field is on the list.
export function whyLine(pick) {
  const parts = [];
  if (pick.shared.length === 2) parts.push(`Fits your child's two strongest interests: ${typeName(pick.shared[0]).toLowerCase()} and ${typeName(pick.shared[1]).toLowerCase()}.`);
  else if (pick.shared.length === 1) parts.push(`Fits one of your child's strongest interests: ${typeName(pick.shared[0]).toLowerCase()}.`);
  else if (pick.flat) parts.push('The answers show no clear leaning yet. Read the higher rungs together to see which field draws your child.');
  else parts.push('A close fit outside your child\'s strongest interests, worth comparing.');
  if (pick.familyPicked) parts.push(`Your child already returns to ${pick.field.family.toLowerCase()} on their own.`);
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
