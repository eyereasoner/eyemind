// Write the signed messages of examples/signed-badges-md.md,
// examples/checked-badges-md.md and examples/packages-md.md, and the keys that check them. The secret keys are made from public texts, so the files come
// out the same each time and the keys protect nothing: use them for nothing else.
import { writeFileSync } from 'node:fs';
import { generateKey } from '../src/credential-crypto.js';
import { encodeKey, messageDigest, signStatements } from '../src/data-integrity.js';
import { DIGESTS, utf8 } from '../src/digest.js';
import { parseRdf } from '../src/rdf.js';
import { Struct } from '../src/terms.js';

const EX = 'https://example.org/badges#';
const PARTIES = { hrOffice: 'hrKey', readers: 'readerKey', security: 'securityKey', mallory: 'malloryKey' };
const secretOf = (key) => DIGESTS.get('sha256')(utf8(`eyemind demonstration key ${key}`));
const prefixesOf = (ns) => [`${ns} ex`, 'http://www.w3.org/2002/07/owl# owl', 'https://w3id.org/security# sec', 'http://purl.org/dc/terms/ dct', 'http://www.w3.org/2001/XMLSchema# xsd']
  .map((line) => line.split(' ')).map(([iri, name]) => `PREFIX ${name}: <${iri}>`).join('\n');
const PREFIXES = prefixesOf(EX);

// The second example has two more.
const MORE = 'PREFIX dpv: <https://w3id.org/dpv#>\nPREFIX eymsg: <https://eyereasoner.github.io/eyemind/vocab/message#>';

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
const parsed = (text, ns = EX) => parseRdf(`${prefixesOf(ns)}\n${MORE}\n${text}`, { format: 'trig', scope: 'message' }).quads;
const signed = (messages, ns = EX) => messages.map(([comment, key, text, changed = text], i) => {
  if (key === null) return `# ${comment}\n${text}`;
  const created = `2026-12-29T09:0${i}:00Z`;
  const { value } = signStatements(parsed(text, ns), { secret: secretOf(key), method: ns + key, created, node });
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
}).join('\nMESSAGE\n');

const keysOf = (parties) => Object.entries(parties).map(([party, key]) => `ex:${key} sec:controller ex:${party} ;\n    sec:publicKeyMultibase "${encodeKey(generateKey(secretOf(key)).public)}"^^sec:multibase .`).join('\n');
const file = (name, text) => writeFileSync(new URL(`../examples/data/${name}`, import.meta.url), text);
file('signed-badges-md.trig', `# Messages about clearances, requests and departments, most of them signed with
# the W3C cryptosuite eddsa-rdfc-2022. Written by tools/signed-badges.js.

VERSION "1.2-messages"
${PREFIXES}

${signed(MESSAGES)}
`);
file('signed-badges-md.ttl', `# What the owner of the doors knows without any message: what the departments
# require, and who holds which key. The keys are for this demonstration only.

@prefix ex: <${EX}> .
@prefix sec: <https://w3id.org/security#> .

ex:hr ex:requiredClearance 2 .
ex:finance ex:requiredClearance 3 .

${keysOf(PARTIES)}
`);

// ------------------------------------------------------------ checked-badges-md

const forDoors = '_:message dpv:hasPurpose dpv:EnforceAccessControl .';
const partner = `ex:carol ex:clearance 3 .\n${forDoors}`, changed = `ex:mallory ex:clearance 3 .\n${forDoors}`;
const digest = (text) => messageDigest(parsed(text));
const report = (text, key) => `_:checked eymsg:digest "${digest(text)}" ;\n  eymsg:verifiedKey ex:${key} .`;
const CHECKED = [
  ['HR states the clearance of Alice, to be used for doors.', 'hrKey', `ex:alice ex:clearance 3 .\n${forDoors}`],
  ['A partner firm states the clearance of Carol. The branch has no key for it.', 'partnerKey', partner],
  ['Head office has checked the message with this digest, and says with which key.', 'headOfficeKey', report(partner, 'partnerKey')],
  ['HR states a clearance of Bob, for personnel matters only.', 'hrKey', 'ex:bob ex:clearance 3 .\n_:message dpv:hasPurpose dpv:HumanResourceManagement .'],
  ['HR signed clearance 1 for Mallory, and somebody made it a 3.', 'hrKey', `ex:mallory ex:clearance 1 .\n${forDoors}`, changed],
  ['Mallory signs a report that the changed message is fine.', 'malloryKey', report(changed, 'hrKey')],
  ['This message says about itself that it was checked.', null, `ex:mallory ex:clearance 3 .\n${forDoors}\n_:message eymsg:verifiedKey ex:hrKey .`],
  ['A badge reader reports who asks to come in.', 'readerKey', 'ex:request1 ex:requester ex:alice .\nex:request2 ex:requester ex:bob .\nex:request3 ex:requester ex:carol .\nex:request4 ex:requester ex:mallory .'],
];
file('checked-badges-md.trig', `# Messages for the door of a branch office, most of them signed with the W3C
# cryptosuite eddsa-rdfc-2022. Written by tools/signed-badges.js.

VERSION "1.2-messages"
${PREFIXES}
${MORE}

${signed(CHECKED)}
`);
file('checked-badges-md.ttl', `# What the branch office knows without any message: who holds which key. It
# knows the name of the partner's key, but not the key itself. The keys are for
# this demonstration only.

@prefix ex: <${EX}> .
@prefix sec: <https://w3id.org/security#> .

${keysOf({ hrOffice: 'hrKey', headOffice: 'headOfficeKey', readers: 'readerKey', mallory: 'malloryKey' })}
ex:partnerKey sec:controller ex:partnerFirm .
`);

// ------------------------------------------------------------ packages-md

const WORKSHOP = 'https://example.org/workshop#';
const EYMSG = MORE.split('\n')[1];
const forAccess = '_:message a ex:ThisMessage ; ex:purpose ex:machineAccess .';
const course = `ex:carol ex:trainedOn ex:laserCutter .\n${forAccess}`;
const WORKSHOP_MESSAGES = [
  ['The training office states that Alice took the course, and what this message is for.', 'trainingKey', `ex:alice ex:trainedOn ex:laserCutter .\n${forAccess}`],
  ['A partner school states the same about Carol. The workshop has no key for it.', 'schoolKey', course],
  ['The manager has checked the message with this content, and says with which key.', 'managerKey', `_:checked eymsg:digest "${messageDigest(parsed(course, WORKSHOP))}" ;\n  eymsg:verifiedKey ex:schoolKey .`],
  ['Bob took the course, but this message is for statistics. Only the poster is about access.', 'trainingKey', 'ex:bob ex:trainedOn ex:laserCutter .\nex:poster ex:purpose ex:machineAccess .\n_:message a ex:ThisMessage ; ex:purpose ex:statistics .'],
  ['Dave took the course on the sewing machine, and somebody changed that.', 'trainingKey', `ex:dave ex:trainedOn ex:sewingMachine .\n${forAccess}`, `ex:dave ex:trainedOn ex:laserCutter .\n${forAccess}`],
  ['This message names an old key of the manager, and says about itself that it was checked with that key.', 'oldManagerKey', `ex:erin ex:trainedOn ex:laserCutter .\n${forAccess}\n_:message eymsg:verifiedKey ex:oldManagerKey .`],
  ['The booking desk states who booked the laser cutter.', 'deskKey', ['alice', 'bob', 'carol', 'dave', 'erin'].map((name) => `ex:${name} ex:booked ex:laserCutter .`).join('\n')],
];
file('packages-md.trig', `# Messages for an open workshop, signed with the W3C cryptosuite
# eddsa-rdfc-2022. Written by tools/signed-badges.js.

VERSION "1.2-messages"
${prefixesOf(WORKSHOP)}
${EYMSG}

${signed(WORKSHOP_MESSAGES, WORKSHOP)}
`);
file('packages-md.ttl', `# What the workshop knows without any message: who holds which key. It has no
# key of the partner school, and it threw away an old key of the manager. The
# keys are for this demonstration only.

@prefix ex: <${WORKSHOP}> .
@prefix sec: <https://w3id.org/security#> .

${keysOf({ trainingOffice: 'trainingKey', manager: 'managerKey', desk: 'deskKey' })}
ex:schoolKey sec:controller ex:partnerSchool .
ex:oldManagerKey sec:controller ex:manager .
`);
