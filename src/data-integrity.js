// Checked RDF Messages: W3C Data Integrity proofs of the cryptosuite
// eddsa-rdfc-2022 (https://www.w3.org/TR/vc-di-eddsa/), as MD-SPEC Section 3.4
// uses them. A signature covers every statement of a message but its proofs,
// and a proof that says anything this module does not check is no proof.
import { sign, verify } from './credential-crypto.js';
import { DIGESTS, utf8 } from './digest.js';
import { CHECKS } from './messages.js';
import { DEFAULT_GRAPH } from './rdf.js';
import { canonicalize } from './rdfc.js';
import { RDF, XSD } from './namespaces.js';
import { EyemindError, Struct } from './terms.js';
import { write } from './writer.js';

const SEC = 'https://w3id.org/security#';
const CREATED = 'http://purl.org/dc/terms/created';
const SUITE = 'eddsa-rdfc-2022';
const iri = (value) => new Struct('iri', [value]);
const isIri = (term, value) => term instanceof Struct && term.name === 'iri' && (value === undefined || term.args[0] === value);
const lexical = (term) => (term instanceof Struct && term.name === 'literal' ? term.args[0] : null);
const same = (a, b) => write(a) === write(b);

// ------------------------------------------------------------ Encodings

const BASE58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

// The bytes, as hex, of a base58-btc multibase text of that length, or null.
export function fromMultibase(text, length) {
  if (typeof text !== 'string' || text.length > 2 * length + 1 || !/^z[1-9A-HJ-NP-Za-km-z]+$/.test(text)) return null;
  let n = 0n;
  for (const c of text.slice(1)) n = n * 58n + BigInt(BASE58.indexOf(c));
  const hex = n.toString(16).padStart(2 * length, '0');
  // Leading zero bytes are written as 1s, so one value has one text.
  return hex.length === 2 * length && toMultibase(hex) === text ? hex : null;
}

export function toMultibase(hex) {
  let n = BigInt(`0x${hex}`), text = '';
  for (; n > 0n; n /= 58n) text = BASE58[Number(n % 58n)] + text;
  return 'z' + '1'.repeat(/^(?:00)*/.exec(hex)[0].length / 2) + text;
}

// An Ed25519 public key carries the multicodec prefix ed01.
export const encodeKey = (hex) => toMultibase('ed01' + hex);
function decodeKey(text) {
  const hex = fromMultibase(text, 34);
  return hex?.startsWith('ed01') ? hex.slice(4) : null;
}

// ------------------------------------------------------------ Proofs

const sha256 = DIGESTS.get('sha256');
const bytes = (hex) => Uint8Array.from(hex.match(/../g), (pair) => parseInt(pair, 16));

// The SHA-256 digest of the canonical form of statements, as hex.
const digestOf = (quads) => sha256(utf8(canonicalize(quads.map(([s, p, o, g]) => [s, p, o, g])).nquads));

// What a signature signs: the hash of the proof without its value, then that
// of the message without its proofs.
export function signedBytes(options, document) {
  return bytes(digestOf(options.map(([s, p, o]) => [s, p, o, DEFAULT_GRAPH])) + digestOf(document));
}

// The digest that names a message in what others say about it: that of its
// statements without its proofs, so signing it again does not change it.
// A message without other statements has none.
export function messageDigest(quads) {
  const { document } = split(quads);
  return document.length ? digestOf(document) : null;
}

// The statements a proof must make, each once, with a test of its object.
const TERMS = new Map([
  [`${RDF}type`, (o) => isIri(o, `${SEC}DataIntegrityProof`)],
  [`${SEC}cryptosuite`, (o) => lexical(o) === SUITE],
  [`${SEC}proofPurpose`, (o) => isIri(o, `${SEC}assertionMethod`)],
  [`${SEC}verificationMethod`, (o) => isIri(o)],
  [`${SEC}proofValue`, (o) => lexical(o) !== null],
]);

// The proof graphs of a message, and its other statements. A graph is one
// when exactly one statement links to it with sec:proof and it describes one
// DataIntegrityProof; anything else is part of what is signed.
function split(quads) {
  const graphs = new Map();
  for (const quad of quads) {
    const key = write(quad[3]);
    if (!graphs.has(key)) graphs.set(key, []);
    graphs.get(key).push(quad);
  }
  const links = new Map();
  for (const [, p, o, g] of quads) {
    if (isIri(p, `${SEC}proof`) && g === DEFAULT_GRAPH) links.set(write(o), (links.get(write(o)) ?? 0) + 1);
  }
  const proofs = new Map([...graphs].filter(([key, members]) => key !== write(DEFAULT_GRAPH) && links.get(key) === 1 &&
    members.every(([s]) => same(s, members[0][0])) &&
    members.some(([, p, o]) => isIri(p, `${RDF}type`) && isIri(o, `${SEC}DataIntegrityProof`))));
  const document = quads.filter(([, p, o, g]) => !proofs.has(write(g)) &&
    !(isIri(p, `${SEC}proof`) && g === DEFAULT_GRAPH && proofs.has(write(o))));
  return { proofs: [...proofs.values()], document };
}

// The public keys that trusted data gives each verification method. One with
// an end date or a revocation is left out, as a run has no clock to decide by.
export function trustedKeys(quads) {
  const keys = new Map(), ended = new Set();
  for (const [s, p, o] of quads) {
    if (isIri(p, `${SEC}revoked`) || isIri(p, `${SEC}expires`) || isIri(p, `${SEC}expiration`)) ended.add(write(s));
    if (!isIri(p, `${SEC}publicKeyMultibase`) || !isIri(s)) continue;
    const key = decodeKey(lexical(o));
    if (key !== null) keys.set(write(s), [...keys.get(write(s)) ?? [], key]);
  }
  for (const key of ended) keys.delete(key);
  return keys;
}

// What the signatures of a message are worth, as [outcome, method] with the
// names of CHECKS: verifiedKey for one that a trusted key verifies, failedKey
// for one that does not fit, unknownKey for one without a usable key.
// refused(reason, outcome) is told of every proof that is not verified, with
// no outcome when it was not checked at all.
export function checkedKeys(quads, keys, refused = () => {}) {
  const { proofs, document } = split(quads), checks = new Map();
  const found = (outcome, method, reason) => {
    checks.set(outcome + write(method), [outcome, method]);
    if (reason) refused(reason, outcome);
  };
  for (const proof of proofs) {
    const values = new Map(proof.map(([, p, o]) => [p.args[0], o])), method = values.get(`${SEC}verificationMethod`);
    const other = proof.find(([, p]) => !TERMS.has(p.args[0]) && p.args[0] !== CREATED);
    if (other) refused(`a proof with ${other[1].args[0]} is not supported`);
    else if (values.size !== proof.length || [...TERMS].some(([name, test]) => !values.has(name) || !test(values.get(name)))) refused(`a proof is not a complete ${SUITE} assertion`);
    else if (!document.length) refused('a proof signs no statement');
    else if (!keys.has(write(method))) found('unknownKey', method, `no usable key is given for ${method.args[0]}`);
    else {
      let valid = false;
      try {
        const signature = fromMultibase(lexical(values.get(`${SEC}proofValue`)), 64);
        const text = signature && signedBytes(proof.filter(([, p]) => !isIri(p, `${SEC}proofValue`)), document);
        valid = Boolean(signature) && keys.get(write(method)).some((key) => verify(key, text, signature));
      } catch (error) {
        refused(`the statements cannot be canonicalized: ${error.message}`);
        continue;
      }
      if (valid) found('verifiedKey', method);
      else found('failedKey', method, `not counted as signed with ${method.args[0]}, because the signature does not fit its statements`);
    }
  }
  return [...checks.values()];
}

// What the checks of the messages of inputs { name, quads, messages } add to
// them, for a page that selects these IRIs: inputs with statements about the
// payloads. Only this function states them, so an input that is no message
// may not name them; a message that does is quoted like any other.
export function checkMessages(inputs, selected, payloadOf, warn) {
  const reserved = new Set(Object.values(CHECKS)), background = inputs.filter(({ messages }) => !messages);
  const named = (terms) => {
    for (const term of terms) {
      const found = !(term instanceof Struct) ? null : isIri(term) ? reserved.has(term.args[0]) && term.args[0] : named(term.args);
      if (found) return found;
    }
    return null;
  };
  for (const { name, quads } of background) {
    const found = named(quads.flat());
    if (found) throw new EyemindError(`${name}: only eyemind states ${found}, after checking a message; put what somebody else says about a message in a message of its own`);
  }
  const keys = trustedKeys(background.flatMap(({ quads }) => quads));
  return inputs.flatMap((input) => {
    const { name, messages = [] } = input, file = name.replace(/^.*[\\/]/, ''), verified = [], other = [];
    for (const message of messages) {
      const payload = payloadOf(input, message.index), state = (to, check, value) => to.push([payload, iri(CHECKS[check]), value, DEFAULT_GRAPH]);
      if ([CHECKS.verifiedKey, CHECKS.failedKey, CHECKS.unknownKey].some((check) => selected.has(check))) {
        // A page that reads an outcome needs no warning of it.
        const refused = (reason, outcome) => { if (!outcome || !selected.has(CHECKS[outcome])) warn(`${name}: message ${message.index}: ${reason}`); };
        for (const [outcome, method] of checkedKeys(message.quads, keys, refused)) {
          if (selected.has(CHECKS[outcome])) state(outcome === 'verifiedKey' ? verified : other, outcome, method);
        }
      }
      if (selected.has(CHECKS.digest)) {
        try {
          const digest = messageDigest(message.quads);
          if (digest) state(other, 'digest', new Struct('literal', [digest, new Struct('datatype', [`${XSD}string`])]));
        } catch (error) {
          warn(`${name}: message ${message.index}: no digest, because the statements cannot be canonicalized: ${error.message}`);
        }
      }
    }
    return [[`a verified signature in ${file}`, verified], [`the check of ${file}`, other]].filter(([, facts]) => facts.length)
      .map(([source, facts]) => ({ name: source, quads: facts }));
  });
}

// The options and the value of a proof of these statements, made with a
// secret key of 32 bytes as hex.
export function signStatements(document, { secret, method, created, node }) {
  const options = [
    [node, iri(`${RDF}type`), iri(`${SEC}DataIntegrityProof`)],
    [node, iri(`${SEC}cryptosuite`), new Struct('literal', [SUITE, new Struct('datatype', [`${SEC}cryptosuiteString`])])],
    [node, iri(CREATED), new Struct('literal', [created, new Struct('datatype', [`${XSD}dateTime`])])],
    [node, iri(`${SEC}proofPurpose`), iri(`${SEC}assertionMethod`)],
    [node, iri(`${SEC}verificationMethod`), iri(method)],
  ];
  return { options, value: toMultibase(sign(secret, signedBytes(options, document))) };
}
