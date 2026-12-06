// Helpers for organization-issued mentor credentials (Mentor Checks DRAFT v0.2, docs/MENTOR-CHECKS.md
// section 18; not final): RFC 8785 canonical JSON for the documents these credentials hold, base58btc,
// did:key and Multikey for Ed25519, and the eddsa-jcs-2022 Data Integrity proof (W3C Data Integrity
// EdDSA Cryptosuites v1.0, section 3.3). Node only, no dependencies. Apache-2.0.
import crypto from 'node:crypto';

// RFC 8785 for documents without numbers: keys sorted by UTF-16 code units, no whitespace,
// strings escaped as JSON.stringify does. Numbers are refused rather than risk a mismatch.
export const jcs = (v) => {
  if (Array.isArray(v)) return '[' + v.map(jcs).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + jcs(v[k])).join(',') + '}';
  if (typeof v === 'number') throw new Error('mentor credentials carry no numbers; write counts and indexes as strings');
  return JSON.stringify(v);
};

const ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
export const base58btc = (bytes) => {
  let n = BigInt('0x' + (Buffer.from(bytes).toString('hex') || '0'));
  let out = '';
  while (n > 0n) { out = ALPHABET[Number(n % 58n)] + out; n /= 58n; }
  for (const b of bytes) { if (b === 0) out = '1' + out; else break; }
  return out;
};
export const unbase58btc = (s) => {
  let n = 0n;
  for (const c of s) { const i = ALPHABET.indexOf(c); if (i < 0) throw new Error('not base58btc'); n = n * 58n + BigInt(i); }
  let hex = n === 0n ? '' : n.toString(16);
  if (hex.length % 2) hex = '0' + hex;
  const lead = s.match(/^1*/)[0].length;
  return Buffer.concat([Buffer.alloc(lead), Buffer.from(hex, 'hex')]);
};

// Ed25519 public key (JWK) <-> Multikey (z + base58btc of 0xed01 + 32 bytes) and did:key.
const ED_HEADER = Buffer.from([0xed, 0x01]);
export const multikeyFromJwk = (jwk) => 'z' + base58btc(Buffer.concat([ED_HEADER, Buffer.from(jwk.x, 'base64url')]));
export const jwkFromMultikey = (mb) => {
  if (!mb.startsWith('z')) throw new Error('Multikey must be base58btc (z)');
  const raw = unbase58btc(mb.slice(1));
  if (raw.length !== 34 || raw[0] !== 0xed || raw[1] !== 0x01) throw new Error('not an Ed25519 Multikey');
  return { kty: 'OKP', crv: 'Ed25519', x: raw.subarray(2).toString('base64url') };
};
export const didKeyFromJwk = (jwk) => `did:key:${multikeyFromJwk(jwk)}`;
export const jwkFromDidKey = (did) => {
  const m = /^did:key:(z[1-9A-HJ-NP-Za-km-z]+)$/.exec(did);
  if (!m) throw new Error('not a did:key');
  return jwkFromMultikey(m[1]);
};

const sha256 = (s) => crypto.createHash('sha256').update(Buffer.from(s, 'utf8')).digest();
const hashData = (doc, proofConfig) => Buffer.concat([sha256(jcs(proofConfig)), sha256(jcs(doc))]);

// eddsa-jcs-2022: proofConfig is the proof options with the document's @context; the signature covers
// SHA-256(JCS(proofConfig)) followed by SHA-256(JCS(document without proof)).
export const signJcs2022 = (doc, { verificationMethod, created }, privateKey) => {
  const proof = { type: 'DataIntegrityProof', cryptosuite: 'eddsa-jcs-2022', created, verificationMethod, proofPurpose: 'assertionMethod' };
  if (doc['@context']) proof['@context'] = doc['@context'];
  const sig = crypto.sign(null, hashData(doc, proof), privateKey);
  return { ...proof, proofValue: 'z' + base58btc(sig) };
};

export const verifyJcs2022 = (secured, publicJwk) => {
  const { proof, ...doc } = secured;
  if (!proof || proof.type !== 'DataIntegrityProof' || proof.cryptosuite !== 'eddsa-jcs-2022' || proof.proofPurpose !== 'assertionMethod') return false;
  const { proofValue, ...config } = proof;
  if (config['@context'] !== undefined && jcs(config['@context']) !== jcs(doc['@context'])) return false;
  if (typeof proofValue !== 'string' || !proofValue.startsWith('z')) return false;
  const key = crypto.createPublicKey({ key: publicJwk, format: 'jwk' });
  return crypto.verify(null, hashData(doc, config), key, unbase58btc(proofValue.slice(1)));
};

// Category slug, as the site and the feed's `family` name give it: "Trades & making" -> "trades-and-making".
export const categorySlug = (name) => String(name).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
