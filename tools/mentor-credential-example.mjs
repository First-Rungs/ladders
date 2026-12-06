// Makes docs/examples/mentor-credential-issuer.example.json and mentor-credential.example.json: a made-up
// organization's published issuer document and an "approved mentor" credential it signed (Mentor Checks
// DRAFT v0.2, docs/MENTOR-CHECKS.md section 18; not final). The credential is an Open Badges 3.0
// OpenBadgeCredential (W3C Verifiable Credentials 2.0), secured with a Data Integrity proof using the
// eddsa-jcs-2022 cryptosuite (W3C Data Integrity EdDSA Cryptosuites v1.0, section 3.3).
// Usage: node tools/mentor-credential-example.mjs
// Every key is a throwaway, made fresh on each run and discarded; no private key is written anywhere.
// Made-up data only, from one fixed clock (4 Dec 2026). Apache-2.0.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { jcs, didKeyFromJwk, multikeyFromJwk, signJcs2022 } from './mentor-credential-lib.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const EX = path.join(ROOT, 'docs', 'examples');
const keys = () => {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');
  const { kty, crv, x } = publicKey.export({ format: 'jwk' });
  return { jwk: { kty, crv, x }, privateKey };
};

const CLOCK = '2026-12-04T17:00:00Z';
const ISSUER = 'https://mentors.example.org/.well-known/first-rungs/mentor-issuer.json';
const org = keys();
const mentor = keys();
const keyId = `${ISSUER}#key-2026`;

const issuerDoc = {
  '@context': ['https://www.w3.org/ns/credentials/v2', 'https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json'],
  id: ISSUER,
  type: ['Profile'],
  name: 'Example Youth Mentoring Program',
  url: 'https://mentors.example.org/',
  description: 'A made-up organization, for the First Rungs example only.',
  verificationMethod: [{ id: keyId, type: 'Multikey', controller: ISSUER, publicKeyMultibase: multikeyFromJwk(org.jwk) }],
};

const unsigned = {
  '@context': ['https://www.w3.org/ns/credentials/v2', 'https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json', 'https://firstrungs.org/ns/mentor-credential/v0.2'],
  id: 'urn:uuid:7f3d2c1b-9a8e-4f6d-b5c4-a3b2c1d0e9f8',
  type: ['VerifiableCredential', 'OpenBadgeCredential', 'FirstRungsMentorCredential'],
  name: 'Approved mentor',
  issuer: { id: ISSUER, type: ['Profile'], name: issuerDoc.name, url: issuerDoc.url },
  validFrom: '2026-12-01T00:00:00Z',
  validUntil: '2027-12-01T00:00:00Z',
  credentialSubject: {
    id: didKeyFromJwk(mentor.jwk),
    type: ['AchievementSubject'],
    mentorDisplayName: 'Coach Dana',
    mentorScope: { ladders: ['skiing'], categories: ['outdoors'] },
    achievement: {
      id: 'https://mentors.example.org/first-rungs/approved-mentor',
      type: ['Achievement'],
      name: 'Approved mentor',
      description: 'An adult this organization has screened and approved to give First Rungs Mentor Checks within the scope named in this credential.',
      criteria: { narrative: 'Screened and trained under the organization\'s own policy for adults who work with young people.' },
    },
  },
  credentialStatus: {
    id: 'https://mentors.example.org/first-rungs/status/1#40213',
    type: 'BitstringStatusListEntry',
    statusPurpose: 'revocation',
    statusListIndex: '40213',
    statusListCredential: 'https://mentors.example.org/first-rungs/status/1',
  },
};

const credential = { ...unsigned, proof: signJcs2022(unsigned, { verificationMethod: keyId, created: CLOCK }, org.privateKey) };

fs.writeFileSync(path.join(EX, 'mentor-credential-issuer.example.json'), JSON.stringify(issuerDoc, null, 2) + '\n');
fs.writeFileSync(path.join(EX, 'mentor-credential.example.json'), JSON.stringify(credential, null, 2) + '\n');
console.log(`Wrote docs/examples/mentor-credential*.example.json (${jcs(credential).length} bytes of canonical JSON).`);
