import { assert, proven } from './helpers.js';
import { checkProof, loadText, run } from '../src/index.js';
import { defaultFormat, loadInputs, writeConclusions } from '../src/formats.js';
import { parseRdf, rdfDocument, writeRdf } from '../src/rdf.js';

const JRL = 'https://eyereasoner.github.io/eyemind/jsonld-rules#';
const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
const EX = 'https://example.org/';
const context = {
  jrl: JRL, v: `${JRL}var/`, ex: EX, rdf: RDF,
  ...Object.fromEntries(['statements', 'where', 'then'].map((name) => [name, { '@id': `jrl:${name}`, '@container': '@list' }])),
  ...Object.fromEntries(['subject', 'predicate', 'graph'].map((name) => [name, { '@id': `jrl:${name}`, '@type': '@id' }])),
  object: 'jrl:object',
};
const program = (...statements) => JSON.stringify({ '@context': context, '@type': 'jrl:Program', statements });
const ref = (id) => ({ '@id': id });
const q = (subject, predicate, object, graph) => ({ subject, predicate, object, graph });
const rule = (where, then) => ({ '@type': 'jrl:Rule', where, then });
const ask = (where, then) => ({ '@type': 'jrl:Query', where, then });
const dataset = (text, format = 'json-ld') => rdfDocument(parseRdf(text, { format }).quads).split('\n').sort();

export const tests = {
  'JSON-LD Rules join graphs and project RDF terms without asserting query results'() {
    const data = `PREFIX ex: <${EX}>
      ex:a ex:link ex:b, "chat"@fr, [ ex:name "C" ] .
      ex:input { ex:b ex:name "B" . }
    `;
    const rules = program(rule([q('v:s', 'ex:link', ref('v:o'))], [
      q('v:o', 'ex:reverse', ref('v:s')),
      q('v:s', 'ex:value', ref('v:o')),
    ]));
    const queries = program(
      ask([q('v:o', 'ex:reverse', ref('v:s')), q('v:o', 'v:p', ref('v:name'), 'v:g'), q('v:o', 'ex:name', ref('v:name'), 'v:g')],
        [q('v:s', 'v:p', ref('v:name'), 'v:g')]),
      ask([q('v:s', 'ex:value', { '@value': 'chat', '@language': 'fr' })], [q('v:s', 'ex:translated', true)]),
      ask([q('v:s', 'ex:translated', true)], [q('v:s', 'ex:leaked', true)]),
    );
    const loaded = loadInputs([[rules, 'rules.jrl'], [data, 'data.trig'], [queries, 'query.jrl']]);
    const result = proven(loaded.program);
    const format = defaultFormat(loaded.kind);
    assert.equal(format, 'json-ld');
    const expected = `PREFIX ex: <${EX}>
      ex:a ex:name "C" ; ex:translated true .
      ex:input { ex:a ex:name "B" . }
    `;
    assert.deepEqual(dataset(writeConclusions(loaded, result, { format })), dataset(expected, 'trig'));
    assert.ok(checkProof(loadText(loaded.text), result.proof).valid);
    const inferred = loadInputs([[rules, 'rules.jrl'], [data, 'data.trig']]);
    const closure = run(inferred.program);
    const all = writeConclusions(inferred, closure, { format: 'n-quads', all: true });
    assert.match(all, /^_:\S+ <https:\/\/example.org\/reverse> <https:\/\/example.org\/a> \./m);
    assert.match(all, /^<https:\/\/example.org\/a> <https:\/\/example.org\/value> "chat"@fr \./m);
    assert.match(all, /^<https:\/\/example.org\/a> <https:\/\/example.org\/link> <https:\/\/example.org\/b> \./m);
  },

  'JSON-LD Rules use the expanded RDF vocabulary and activate only for .jrl'() {
    const pattern = q('v:s', 'ex:p', 42);
    const text = program(rule([pattern], [q('v:s', 'ex:q', 42)]));
    const expanded = writeRdf(parseRdf(text, { format: 'json-ld' }).quads, { format: 'json-ld' });
    const data = [`<${EX}x> <${EX}p> 42 .`, 'data.ttl'];
    const compact = loadInputs([[text, 'rules.jrl'], data]);
    const equivalent = loadInputs([[expanded, 'rules.jrl'], data]);
    const result = proven(compact.program);
    assert.deepEqual(result.answers, [`rdf(iri('${EX}x'), iri('${EX}q'), 42, 'default_graph')`]);
    assert.ok(checkProof(equivalent.program, result.proof).valid);
    assert.deepEqual(run(loadInputs([[text, 'data.jsonld'], data]).program).answers, []);
  },

  'JSON-LD Rules reject unsafe heads, malformed patterns and mixed rule formats'() {
    const triple = q('v:s', 'ex:p', ref('v:o'));
    const load = (text) => loadInputs([[text, 'rules.jrl']]);
    assert.throws(() => load(program(rule([triple], [q('v:unbound', 'ex:p', 1)]))), /rules\.jrl: statement 1 then uses unbound variable unbound/);
    assert.throws(() => load(program(rule([triple], [{ ...triple, predicate: ['ex:p', 'ex:q'] }]))), /then pattern 1 needs exactly one predicate/);
    assert.throws(() => load(program(rule([], [triple]))), /where must be a nonempty RDF list/);
    const cyclic = { ...rule([triple], [triple]), where: undefined,
      'jrl:where': ref('_:cell') };
    const text = JSON.stringify({ '@context': context, '@graph': [
      { '@type': 'jrl:Program', statements: [cyclic] },
      { '@id': '_:cell', 'rdf:first': triple, 'rdf:rest': ref('_:cell') },
    ] });
    assert.throws(() => load(text), /where has a cyclic RDF list/);
    assert.throws(() => load('{'), /rules\.jrl:/);
    assert.throws(() => loadInputs([[program(rule([triple], [triple])), 'rules.jrl'], ['', 'rules.n3']]), /takes \.jrl files and RDF data/);
  },
};
