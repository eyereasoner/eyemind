// EARL assertions describe individual manifest cases, including negative
// syntax cases whose expected rejection is a passing test. Each report
// states what was tested, at which release and against which revision of
// its suite, in the form W3C implementation report pages read, so that it
// can be submitted as it is.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Struct } from '../src/terms.js';
import { DEFAULT_GRAPH, parseRdf, writeRdf } from '../src/rdf.js';
import { write } from '../src/writer.js';
import { VERSION } from '../src/version.js';

const EARL = 'http://www.w3.org/ns/earl#';
const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
const XSD = 'http://www.w3.org/2001/XMLSchema#';
const DCT = 'http://purl.org/dc/terms/';
const DOAP = 'http://usefulinc.com/ns/doap#';
const FOAF = 'http://xmlns.com/foaf/0.1/';
const SUBJECT = 'https://github.com/eyereasoner/eyemind';
const ASSERTOR = { iri: 'https://github.com/josd', name: 'Jos De Roo' };
const iri = (value) => new Struct('iri', [value]);
const literal = (value, datatype = `${XSD}string`) => new Struct('literal', [value, new Struct('datatype', [datatype])]);

// The suites of the reports, by their key in test/upstream.json.
const SUITES = {
  rdf: 'the W3C RDF 1.1 and 1.2 test suites',
  srl: 'the W3C SPARQL 1.2 RL test suite',
  shacl: 'the W3C SHACL 1.2 test suite',
  sparql: 'the W3C SPARQL 1.0, 1.1 and 1.2 query and update test suites',
};
const upstream = () => JSON.parse(readFileSync(new URL('../test/upstream.json', import.meta.url), 'utf8'));

// suite: { name, source, revision } of the cases, which the description names.
export function earlReport(results, { title = 'eyemind EARL report', date = new Date().toISOString(), version = VERSION, suite = null } = {}) {
  const quads = [];
  const add = (s, p, o) => quads.push([s, iri(p), o, DEFAULT_GRAPH]);
  const subject = iri(SUBJECT), assertor = iri(ASSERTOR.iri), document = iri('');
  const release = new Struct('bnode', ['earl', 'release']);
  add(document, `${FOAF}primaryTopic`, subject);
  add(document, `${FOAF}maker`, assertor);
  add(document, `${DCT}title`, literal(title));
  add(document, `${DCT}issued`, literal(date, `${XSD}dateTime`));
  for (const type of [`${DOAP}Project`, `${EARL}TestSubject`, `${EARL}Software`]) add(subject, `${RDF}type`, iri(type));
  add(subject, `${DOAP}name`, literal(`eyemind ${version}`));
  const tested = suite ? ` Run against ${suite.name} at ${suite.source} commit ${suite.revision} with npm test.` : '';
  add(subject, `${DOAP}description`, literal('eyemind, a dependency-free Logic Script (LS) reasoner in JavaScript with checkable proofs. It reads LS, ' +
    'Logical English (LE), Prolog, Datalog, Logic Markdown, Notation3 (N3), SPARQL RL (SRL), Logic Script in JSON-LD, SPARQL and SHACL, and reads and writes RDF ' +
    `as Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD, YAML-LD, CBOR-LD and Jelly.${tested} ` +
    'An untested case uses what eyemind does not implement.'));
  add(subject, `${DOAP}release`, release);
  add(release, `${DOAP}name`, literal(`eyemind ${version}`));
  add(release, `${DOAP}revision`, literal(version));
  add(release, `${DOAP}created`, literal(date.slice(0, 10), `${XSD}date`));
  add(subject, `${DOAP}homepage`, iri('https://eyereasoner.github.io/eyemind/'));
  add(subject, `${DOAP}repository`, iri(SUBJECT));
  add(subject, `${DOAP}bug-database`, iri(`${SUBJECT}/issues`));
  add(subject, `${DOAP}license`, iri('https://spdx.org/licenses/MIT'));
  add(subject, `${DOAP}programming-language`, literal('JavaScript'));
  add(subject, `${DOAP}developer`, assertor);
  for (const type of [`${EARL}Assertor`, `${FOAF}Person`]) add(assertor, `${RDF}type`, iri(type));
  add(assertor, `${FOAF}name`, literal(ASSERTOR.name));
  add(assertor, `${FOAF}homepage`, assertor);
  for (const [i, result] of results.entries()) {
    const assertion = new Struct('bnode', ['earl', `assertion${i}`]);
    const outcome = new Struct('bnode', ['earl', `result${i}`]);
    const test = iri(result.case.id);
    add(test, `${RDF}type`, iri(`${EARL}TestCase`));
    add(test, `${DCT}title`, literal(result.case.name));
    if (result.case.manifest) add(test, `${DCT}isPartOf`, iri(result.case.manifest));
    add(assertion, `${RDF}type`, iri(`${EARL}Assertion`));
    add(assertion, `${EARL}assertedBy`, assertor);
    add(assertion, `${EARL}subject`, subject);
    add(assertion, `${EARL}test`, test);
    add(assertion, `${EARL}mode`, iri(`${EARL}automatic`));
    add(assertion, `${EARL}result`, outcome);
    add(outcome, `${RDF}type`, iri(`${EARL}TestResult`));
    add(outcome, `${EARL}outcome`, iri(`${EARL}${result.ok === true ? 'passed' : result.ok === false ? 'failed' : 'untested'}`));
    add(outcome, `${EARL}info`, literal(result.message ?? (result.ok === true ? 'passed' : result.ok === false ? 'failed' : 'not run')));
    add(outcome, `${DCT}date`, literal(date, `${XSD}dateTime`));
  }
  return writeRdf(quads, { prefixes: { earl: EARL, doap: DOAP, dct: DCT, foaf: FOAF, xsd: XSD } });
}

// The part of an EARL report about the tests whose IRIs start with prefix,
// with its document, subject and assertor, as Turtle; and its counts.
export function splitEarlReport(text, prefix) {
  const quads = parseRdf(text, { format: 'turtle', base: 'urn:eyemind:report' }).quads;
  const value = (s, p) => quads.filter(([x, y]) => write(x) === write(s) && y.args[0] === p).map(([, , o]) => o);
  const assertions = quads.filter(([, p]) => p.args[0] === `${EARL}test`);
  const kept = assertions.filter(([, , t]) => t.args[0].startsWith(prefix));
  const dropped = new Set(assertions.filter((a) => !kept.includes(a)).flatMap(([s, , t]) => [write(s), write(t), ...value(s, `${EARL}result`).map((r) => write(r))]));
  const outcomes = kept.flatMap(([s]) => value(s, `${EARL}result`)).flatMap((r) => value(r, `${EARL}outcome`)).map((o) => o.args[0].slice(EARL.length));
  // The report document is the base IRI of the text, written again as <>.
  const document = (t) => (t instanceof Struct && t.name === 'iri' && t.args[0] === 'urn:eyemind:report' ? iri('') : t);
  const out = quads.filter(([s]) => !dropped.has(write(s))).map(([s, p, o, g]) => [document(s), p, document(o), g]);
  return { text: writeRdf(out, { prefixes: { earl: EARL, doap: DOAP, dct: DCT, foaf: FOAF, xsd: XSD } }), tests: kept.length,
    passed: outcomes.filter((o) => o === 'passed').length };
}

// The suite of a report, as test/upstream.json records its revision.
export function earlSuite(key) {
  const recorded = upstream()[key];
  return { name: SUITES[key], source: recorded.source, revision: recorded.revision };
}

export function writeEarlReports(directory, rdf, srl, shacl, sparql) {
  mkdirSync(directory, { recursive: true });
  const date = new Date().toISOString(), suite = earlSuite;
  writeFileSync(join(directory, 'w3c-rdf-earl.ttl'), earlReport(rdf, { title: 'eyemind W3C RDF EARL report', date, suite: suite('rdf') }));
  writeFileSync(join(directory, 'w3c-sparql-rl-earl.ttl'), earlReport(srl, { title: 'eyemind W3C SPARQL 1.2 RL EARL report', date, suite: suite('srl') }));
  writeFileSync(join(directory, 'w3c-shacl-earl.ttl'), earlReport(shacl, { title: 'eyemind W3C SHACL 1.2 EARL report', date, suite: suite('shacl') }));
  writeFileSync(join(directory, 'w3c-sparql-earl.ttl'), earlReport(sparql, { title: 'eyemind W3C SPARQL Query and Update EARL report', date, suite: suite('sparql') }));
}
