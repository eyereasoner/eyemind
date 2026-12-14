// EARL reports describe the outcomes of actual manifest cases, never the
// acceptance of input alone (negative syntax tests must be rejected).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { earlReport, splitEarlReport } from '../tools/earl.js';
import { parseRdf } from '../src/rdf.js';
import { VERSION, write } from '../src/index.js';
import { manifestCases, RDF_MANIFESTS, sparqlRlCases } from './w3c.js';
import { scoredShaclCases } from './shacl.js';
import { sparqlCases } from './sparql.js';
import { sparqlUpdateCases } from './sparql-update.js';
import { assert } from './helpers.js';

const EARL = 'http://www.w3.org/ns/earl#';
const quads = (text) => parseRdf(text, { format: 'turtle' }).quads;
const values = (data, predicate) => data.filter((q) => q[1].args[0] === predicate).map((q) => q[2]);

// Check the reports this invocation wrote against the complete manifests.
// The runner calls this after the W3C sweep, also of a section run or w3c alone.
export function checkCompleteEarlReports(directory) {
  for (const [name, cases] of [
    ['w3c-rdf-earl.ttl', RDF_MANIFESTS.flatMap(manifestCases)],
    ['w3c-sparql-rl-earl.ttl', sparqlRlCases()],
    ['w3c-shacl-earl.ttl', scoredShaclCases()],
    ['w3c-sparql-earl.ttl', [...sparqlCases(), ...sparqlUpdateCases()]],
  ]) {
    const data = quads(readFileSync(join(directory, name), 'utf8'));
    assert.deepEqual(values(data, 'http://usefulinc.com/ns/doap#revision').map((t) => t.args[0]), [VERSION], name);
    assert.deepEqual(values(data, `${EARL}test`).map((t) => t.args[0]), cases.map((c) => c.id), name);
    assert.equal(values(data, `${EARL}outcome`).length, cases.length, name);
  }
}

export const tests = {
  'EARL distinguishes passed, failed and untested cases and preserves diagnostic text'() {
    const cases = [
      { case: { id: 'urn:case:pass', name: 'negative syntax accepted as a passing rejection', manifest: 'urn:manifest' }, ok: true },
      { case: { id: 'urn:case:fail', name: 'failure' }, ok: false, message: 'wrong "answer"\npath \\ broken' },
      { case: { id: 'urn:case:unrun', name: 'not run' } },
    ];
    const report = earlReport(cases, { title: 'A test report', version: '1.2.3', date: '2026-11-11T00:00:00.000Z' });
    const data = quads(report);
    assert.deepEqual(values(data, `${EARL}test`).map((t) => t.args[0]), cases.map((r) => r.case.id));
    assert.deepEqual(values(data, `${EARL}outcome`).map((t) => t.args[0]), ['passed', 'failed', 'untested'].map((s) => `${EARL}${s}`));
    assert.deepEqual(values(data, `${EARL}info`).map((t) => t.args[0]), ['passed', cases[1].message, 'not run']);
    assert.ok(values(data, `${EARL}mode`).every((t) => t.args[0] === `${EARL}automatic`));
    assert.deepEqual(values(data, 'http://usefulinc.com/ns/doap#revision').map((t) => t.args[0]), ['1.2.3']);
    const assertions = data.filter((q) => q[1].args[0].endsWith('#type') && q[2].args?.[0] === `${EARL}Assertion`);
    assert.equal(assertions.length, cases.length);
    assert.equal(new Set(assertions.map((q) => write(q[0]))).size, cases.length);
  },

  'an EARL report splits by test IRI prefix and keeps its document, subject and assertor'() {
    const cases = ['urn:suite:a/1', 'urn:suite:a/2', 'urn:suite:b/1'].map((id, i) => ({ case: { id, name: id }, ok: i !== 1 }));
    const part = splitEarlReport(earlReport(cases, { version: '1.2.3', date: '2026-11-11T00:00:00.000Z' }), 'urn:suite:a/');
    assert.equal(part.tests, 2);
    assert.equal(part.passed, 1);
    const data = quads(part.text);
    assert.deepEqual(values(data, `${EARL}test`).map((t) => t.args[0]), ['urn:suite:a/1', 'urn:suite:a/2']);
    assert.equal(values(data, `${EARL}outcome`).length, 2);
    assert.match(part.text, /^<> foaf:maker /m);
    assert.deepEqual(values(data, 'http://usefulinc.com/ns/doap#revision').map((t) => t.args[0]), ['1.2.3']);
  },

  'EARL reports carry the subject, release, assertor and suite revision that implementation report pages read'() {
    const suite = { name: 'a suite', source: 'https://example.org/tests', revision: '0123abc' };
    const data = quads(earlReport([{ case: { id: 'urn:case:pass', name: 'pass' }, ok: true }], { version: '1.2.3', date: '2026-11-11T00:00:00.000Z', suite }));
    const types = values(data, 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type').map((t) => t.args[0]);
    for (const type of [`${EARL}TestSubject`, `${EARL}Software`, `${EARL}Assertor`, 'http://usefulinc.com/ns/doap#Project']) assert.ok(types.includes(type), type);
    assert.deepEqual(values(data, 'http://usefulinc.com/ns/doap#name').map((t) => t.args[0]), ['eyemind 1.2.3', 'eyemind 1.2.3']);
    assert.match(values(data, 'http://usefulinc.com/ns/doap#description')[0].args[0], /https:\/\/example\.org\/tests commit 0123abc/);
    const maker = values(data, 'http://xmlns.com/foaf/0.1/maker');
    assert.equal(maker.length, 1);
    assert.deepEqual(values(data, `${EARL}assertedBy`).map((t) => write(t)), [write(maker[0])]);
    assert.deepEqual(values(data, 'http://purl.org/dc/terms/issued').map((t) => t.args[0]), ['2026-11-11T00:00:00.000Z']);
  },

};
