// The questions of a Logic Markdown page with their answers, explanations and
// proof in one document (MD-SPEC Section 7.1), for --qa: Logic Markdown, or
// with --to json-ld the same content as Schema.org data.
//
// The document holds all a reader needs beside the page: each answer has its
// explanation, and the explanations rest on the proof, which stands in it too. Reading it back gives that proof. Once the proof is checked,
// the document is written again from it and has to come out the same, so no
// answer or explanation can say anything other than what the checker checked.
import { DIGESTS, utf8 } from './digest.js';
import { canonicalJson } from './jsonld.js';
import { answerText, checkClaim, compareAnswers, escape, evidenceOf, presenter, question, reasonText } from './md.js';
import { fullLinks, shortLinks } from './md-lines.js';
import { HEADING, excerpt, mdToProof, proofToMd } from './md-proofs.js';
import { reasonsAgainst } from './md-why-not.js';
import { readProof } from './proof.js';
import { rdfFormat } from './rdf.js';
import { EyemindError } from './terms.js';

const MARKDOWN = 'text/markdown', PROOF = '#proof';
// Each explanation is under a link to the property it is the value of.
const EXPLANATION = '[answerExplanation](https://schema.org/answerExplanation)';
const ANSWERS = '## Questions and answers', INPUTS = '## Based on';
const MEDIA_TYPES = { turtle: 'text/turtle', trig: 'application/trig', 'n-triples': 'application/n-triples', 'n-quads': 'application/n-quads', 'rdf-xml': 'application/rdf+xml',
  'json-ld': 'application/ld+json', 'yaml-ld': 'application/ld+yaml', 'cbor-ld': 'application/cbor', jelly: 'application/x-jelly-rdf' };
const BINARY = ['cbor-ld', 'jelly']; // read as one character per byte

// The name of an input without its folder, which differs between computers.
const fileName = (file) => String(file).replace(/[?#].*$/, '').replace(/^.*[\\/](?=.)/, '');

// An input, by the digest of its content.
function source([text, file]) {
  const format = rdfFormat(file), type = /\.md$/i.test(fileName(file)) ? MARKDOWN : MEDIA_TYPES[format];
  const bytes = BINARY.includes(format) ? Uint8Array.from(text, (character) => character.charCodeAt(0)) : utf8(text);
  return { '@type': 'MediaObject', name: fileName(file), ...(type && { encodingFormat: type }), sha256: DIGESTS.get('sha256')(bytes) };
}

// The document of a checked LS proof, for the inputs that gave the program.
export function writeQa(loaded, proof, inputs, { format = 'md', ...options } = {}) {
  const value = schemaOrg(loaded, proof, inputs, options);
  return format === 'json-ld' ? JSON.stringify(value, null, 2) + '\n' : markdown(loaded, value);
}

// The same content as Logic Markdown, which ends with the proof document.
function markdown({ compiled: { labels } }, { name, isBasedOn, mainEntity, hasPart }) {
  const lines = name ? ['# ' + name, '', ANSWERS] : [ANSWERS];
  for (const { name, text, acceptedAnswer } of mainEntity) {
    lines.push('', '### ' + (name ?? text));
    if (name) lines.push('', 'Question: ' + text);
    for (const { text, answerExplanation } of acceptedAnswer) lines.push('', '#### ' + text, '', EXPLANATION, '', answerExplanation.text);
  }
  lines.push('', INPUTS, '', ...isBasedOn.map(({ name, sha256 }) => '- ' + escape(name) + ', sha256 ' + sha256));
  return shortLinks(lines.join('\n') + '\n\n' + fullLinks(hasPart.text), labels);
}

// The Schema.org description, from which both forms are written.
function schemaOrg(loaded, proof, inputs, options) {
  const page = { ...loaded, compiled: { ...loaded.compiled, fileName } }, show = presenter(page);
  const statements = readProof(proof), claims = statements.claims.filter((claim) => !checkClaim(claim));
  if (claims.includes('false')) throw new EyemindError('the facts and rules contradict each other, so no question has an answer');
  const evidence = evidenceOf(page, statements, show);
  const answer = (text, lines) => ({
    '@type': 'Answer', text, encodingFormat: MARKDOWN,
    answerExplanation: { '@type': 'WebContent', text: lines.join('\n'), encodingFormat: MARKDOWN, isBasedOn: { '@id': PROOF } },
  });
  const questions = [...loaded.compiled.outputs].map(([key, output]) => {
    const found = claims.filter((claim) => (claim.name ?? claim) === key).sort(compareAnswers), { shown, name, text } = output;
    return {
      '@type': 'Question', ...(name && { name }), text: question(text), encodingFormat: MARKDOWN,
      acceptedAnswer: found.length ? found.map((claim) => answer(shown.length ? answerText(output, claim, show) : 'Yes.', evidence([claim])))
        : [answer(shown.length ? 'No answers.' : 'No.', reasonsAgainst(page, [output], options, show))],
    };
  });
  return {
    '@context': { '@vocab': 'https://schema.org/' },
    '@type': 'WebPage',
    ...(loaded.compiled.title && { name: loaded.compiled.title }),
    isBasedOn: inputs.map(source),
    mainEntity: questions,
    hasPart: { '@id': PROOF, '@type': 'MediaObject', name: 'Proof', encodingFormat: MARKDOWN, text: proofToMd(loaded, proof) },
  };
}

// Why a run whose facts and rules contradict each other has no document.
export const contradictionOf = (loaded, halt) => 'the facts and rules contradict each other, so no question has an answer' + (halt ? ': ' + (reasonText(loaded, halt) ?? '') : '').replace(/: $/, '');

// Such a document in either form, as { value } or { text }, or null for any other text.
export function readQa(source) {
  const text = source.replace(/^\uFEFF/, '');
  if (/^\s*\{/.test(text)) {
    try {
      const value = JSON.parse(text);
      return value['@type'] === 'WebPage' && value.hasPart?.['@id'] === PROOF ? { value } : null;
    } catch {
      return null;
    }
  }
  const lines = text.replace(/\r\n?/g, '\n');
  return lines.split('\n').includes(ANSWERS) ? { text: lines } : null;
}

// The LS proof document that it holds.
export function qaToProof(loaded, { value, text }) {
  if (value) {
    if (typeof value.hasPart.text !== 'string') throw new EyemindError('the questions and answers hold no text of a proof');
    return mdToProof(loaded, value.hasPart.text);
  }
  // The addresses of the links stand at the end, for both parts.
  const whole = fullLinks(text), start = whole.lastIndexOf('\n' + HEADING + '\n');
  if (start < 0) throw new EyemindError('the questions and answers hold no proof, which starts with ' + HEADING);
  return mdToProof(loaded, whole.slice(start + 1));
}

// What a document says that its page and its checked proof do not give, or null.
export function qaMistake(loaded, { value, text }, proof, inputs, options) {
  let expected;
  try {
    expected = writeQa(loaded, proof, inputs, { ...options, format: value ? 'json-ld' : 'md' });
  } catch (error) {
    if (!(error instanceof EyemindError)) throw error;
    return 'the questions and answers cannot be compared with the page: ' + error.message;
  }
  const other = 'the questions and answers are about other inputs than these: ', wrong = 'the questions and answers are not what the page and the proof give: ';
  if (value) {
    const path = difference(JSON.parse(expected), value, '');
    return path === null ? null : (path.startsWith('isBasedOn') ? other : wrong) + (path || 'the document') + ' differs';
  }
  const given = text.split('\n'), lines = expected.split('\n');
  const at = lines.findIndex((line, i) => line !== given[i]), line = at < 0 && given.length > lines.length ? lines.length : at;
  if (line < 0) return null;
  const from = lines.lastIndexOf(INPUTS);
  return (line > from && line < lines.lastIndexOf(HEADING) ? other : wrong) + 'line ' + (line + 1) + ' should be ' + excerpt(lines[line]) + ' and is ' + excerpt(given[line]);
}

// The path of the first value that differs, or null.
function difference(expected, found, path) {
  if (canonicalJson(expected) === canonicalJson(found)) return null;
  const inside = (value) => value !== null && typeof value === 'object';
  if (!inside(expected) || !inside(found) || Array.isArray(expected) !== Array.isArray(found)) return path;
  for (const key of new Set([...Object.keys(expected), ...Object.keys(found)])) {
    const at = Array.isArray(expected) ? path + '[' + key + ']' : path ? path + '.' + key : key;
    if (!Object.hasOwn(expected, key) || !Object.hasOwn(found, key)) return at;
    const inner = difference(expected[key], found[key], at);
    if (inner !== null) return inner;
  }
  return path;
}
