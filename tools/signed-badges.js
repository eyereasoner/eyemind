// Write the signed messages of examples/signed-badges-md.md and the keys that
// check them. The secret keys are made from public texts, so the files come
// out the same each time and the keys protect nothing: use them for nothing else.
import { writeFileSync } from 'node:fs';
import { generateKey } from '../src/credential-crypto.js';
import { encodeKey, signStatements } from '../src/data-integrity.js';
import { DIGESTS, utf8 } from '../src/digest.js';
import { parseRdf } from '../src/rdf.js';
import { Struct } from '../src/terms.js';

const EX = 'https://example.org/badges#';
const PARTIES = { hrOffice: 'hrKey', readers: 'readerKey', security: 'securityKey', mallory: 'malloryKey' };
const secretOf = (key) => DIGESTS.get('sha256')(utf8(`eyemind demonstration key ${key}`));
const PREFIXES = ['badges# ex', 'http://www.w3.org/2002/07/owl# owl', 'https://w3id.org/security# sec', 'http://purl.org/dc/terms/ dct', 'http://www.w3.org/2001/XMLSchema# xsd']
  .map((line) => line.replace('badges#', EX).split(' ')).map(([iri, name]) => `PREFIX ${name}: <${iri}>`).join('\n');

// Each message with its signer, and what somebody makes of it later.
const MESSAGES = [
  ['HR states two clearances.', 'hrKey', 'ex:alice ex:clearance 3 .\nex:mallory ex:clearance 2 .'],
  ['A badge reader reports three requests to enter finance.', 'readerKey', 'ex:request1 ex:requester ex:alice ; ex:department ex:finance .\nex:request2 ex:requester ex:mallory ; ex:department ex:finance .\nex:request3 ex:requester ex:bob ; ex:department ex:finance .'],
  ['HR signs that finance is the same as HR, which is not for HR to say.', 'hrKey', 'ex:finance owl:sameAs ex:hr .'],
  ['Mallory signs a better clearance, with a key that is known to be Mallory\'s.', 'malloryKey', 'ex:mallory ex:clearance 3 .'],
  ['HR signed clearance 1 for Bob, and somebody made it a 3.', 'hrKey', 'ex:bob ex:clearance 1 .', 'ex:bob ex:clearance 3 .'],
  ['Nobody signed this one.', null, 'ex:finance ex:requiredClearance 1 .'],
  ['The security office may equate departments: payroll follows finance.', 'securityKey', 'ex:payroll owl:sameAs ex:finance .'],
  ['Two requests to enter payroll.', 'readerKey', 'ex:request4 ex:requester ex:alice ; ex:department ex:payroll .\nex:request5 ex:requester ex:mallory ; ex:department ex:payroll .'],
];

const node = new Struct('bnode', ['proof', 'p']);
const signed = MESSAGES.map(([comment, key, text, changed = text], i) => {
  if (key === null) return `# ${comment}\n${text}`;
  const created = `2026-12-29T09:0${i}:00Z`;
  const { value } = signStatements(parseRdf(`${PREFIXES}\n${text}`, { format: 'trig', scope: 'message' }).quads, { secret: secretOf(key), method: EX + key, created, node });
  return `# ${comment}\n${changed}
_:message sec:proof _:proof .
_:proof {
  [] a sec:DataIntegrityProof ;
    sec:cryptosuite "eddsa-rdfc-2022"^^sec:cryptosuiteString ;
    dct:created "${created}"^^xsd:dateTime ;
    sec:proofPurpose sec:assertionMethod ;
    sec:verificationMethod ex:${key} ;
    sec:proofValue "${value}"^^sec:multibase .
}`;
});

const file = (name, text) => writeFileSync(new URL(`../examples/data/${name}`, import.meta.url), text);
file('signed-badges-md.trig', `# Messages about clearances, requests and departments, most of them signed with
# the W3C cryptosuite eddsa-rdfc-2022. Written by tools/signed-badges.js.

VERSION "1.2-messages"
${PREFIXES}

${signed.join('\nMESSAGE\n')}
`);
file('signed-badges-md.ttl', `# What the owner of the doors knows without any message: what the departments
# require, and who holds which key. The keys are for this demonstration only.

@prefix ex: <${EX}> .
@prefix sec: <https://w3id.org/security#> .

ex:hr ex:requiredClearance 2 .
ex:finance ex:requiredClearance 3 .

${Object.entries(PARTIES).map(([party, key]) => `ex:${key} sec:controller ex:${party} ;\n    sec:publicKeyMultibase "${encodeKey(generateKey(secretOf(key)).public)}"^^sec:multibase .`).join('\n')}
`);
