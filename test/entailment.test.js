// RDF 1.2 entailment and RDF Dataset Canonicalization. The test runner scores
// the W3C entailment and canonicalization suites separately.
import { rdfEntails } from '../src/entailment.js';
import { parseRdf } from '../src/rdf.js';
import { canonicalize } from '../src/rdfc.js';
import { assert } from './helpers.js';

const XSD = 'http://www.w3.org/2001/XMLSchema#';
const graph = (text, scope = 'g') => parseRdf(`PREFIX : <http://e/>\nPREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>\nPREFIX xsd: <${XSD}>\n${text}`, { scope }).quads;

export const tests = {
  'simple entailment maps the blank nodes of the conclusion, also inside triple terms'() {
    const premise = graph(':a :p <<( :s :q "42"^^xsd:integer )>> .');
    assert.ok(rdfEntails(premise, graph(':a :p <<( _:x :q "42"^^xsd:integer )>> .', 'h')).entailed);
    assert.ok(!rdfEntails(premise, graph(':a :p <<( :s :q _:x )>> . _:x :r :t .', 'h')).entailed);
    // Without recognized datatypes, literals are compared as written.
    assert.ok(!rdfEntails(premise, graph(':a :p <<( :s :q "042"^^xsd:integer )>> .', 'h')).entailed);
    assert.ok(rdfEntails(premise, graph(':a :p <<( :s :q "042"^^xsd:integer )>> .', 'h'), { datatypes: [`${XSD}integer`] }).entailed);
  },

  'RDF entailment reads recognized literals strictly and by value'() {
    const options = { regime: 'RDF', datatypes: [`${XSD}integer`, `${XSD}decimal`, `${XSD}double`] };
    assert.ok(rdfEntails(graph(':a :p 10 .'), graph(':a :p 10.0 .', 'h'), options).entailed);
    assert.ok(rdfEntails(graph(':a :p 10 .'), graph(':p a <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> .', 'h'), options).entailed);
    assert.ok(!rdfEntails(graph(':a :p "0.0"^^xsd:double .'), graph(':a :p "-0.0"^^xsd:double .', 'h'), options).entailed);
    assert.ok(rdfEntails(graph(':a :p " 1"^^xsd:integer .'), [], options).inconsistent);
    assert.ok(!rdfEntails(graph(':a :p " 1"^^xsd:integer .'), [], { regime: 'RDF' }).inconsistent);
  },

  'RDFS entailment types, and a literal outside a range is inconsistent'() {
    const premise = graph(':p rdfs:domain :C ; rdfs:range :D . :C rdfs:subClassOf :E . :a :p :b .');
    assert.ok(rdfEntails(premise, graph(':a a :E . :b a :D . :E a rdfs:Class .', 'h'), { regime: 'RDFS' }).entailed);
    // RDFS is intensional: a range does not widen with a subclass.
    assert.ok(!rdfEntails(graph(':p rdfs:range :C . :C rdfs:subClassOf :E .'), graph(':p rdfs:range :E .', 'h'), { regime: 'RDFS' }).entailed);
    const clash = graph(':p rdfs:range xsd:integer . :a :p "x" .');
    assert.ok(rdfEntails(clash, [], { regime: 'RDFS', datatypes: [`${XSD}integer`] }).inconsistent);
    assert.ok(!rdfEntails(clash, [], { regime: 'RDFS' }).inconsistent);
    assert.throws(() => rdfEntails([], [], { regime: 'OWL' }), /unknown entailment regime OWL/);
    assert.throws(() => rdfEntails(graph(':a :p "2020-01-01"^^xsd:date .'), [], { regime: 'RDF', datatypes: [`${XSD}date`] }), /does not recognize the datatype/);
  },

  'RDFC-1.0 names blank nodes canonically and stops on a poison dataset'() {
    const a = canonicalize(graph('_:x :p _:y . _:y :p _:x . _:y :q "1" .'));
    const b = canonicalize(graph('_:m :q "1" . _:n :p _:m . _:m :p _:n .', 'other'));
    assert.equal(a.nquads, b.nquads);
    assert.match(a.nquads, /^_:c14n0 <http:\/\/e\/p> _:c14n1 \.\n/);
    assert.deepEqual([...a.issued.values()].sort(), ['c14n0', 'c14n1']);
    assert.notEqual(canonicalize(graph('_:x :p :o .'), { hash: 'sha384' }).nquads, '');
    assert.throws(() => canonicalize([], { hash: 'md5' }), /sha256 or sha384/);
    // A clique of blank nodes makes N-degree hashing exponential.
    const clique = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => (i === j ? '' : `_:n${i} :p _:n${j} .`)).join(' ')).join('\n');
    assert.throws(() => canonicalize(graph(clique)), /work limit/);
  },

  'RDFC-1.0 tries each distinct permutation once when a blank graph name relates every quad'() {
    // Each node relates the graph name once per quad, ten times; trying all
    // 10! orders of those identical names took more than a minute.
    const ring = (prefix) => parseRdf(`PREFIX : <http://e/>\n_:${prefix}g { ${Array.from({ length: 4 }, (_, i) =>
      `_:${prefix}${i} :next _:${prefix}${(i + 1) % 4} ; ${Array.from({ length: 8 }, (_, j) => `:v${j} "x"`).join(' ; ')} .`).join('\n')} }`,
    { format: 'trig', scope: prefix }).quads;
    const started = performance.now();
    const a = canonicalize(ring('a'));
    assert.ok(performance.now() - started < 5000, 'canonicalizing the ring took more than five seconds');
    assert.equal(a.nquads, canonicalize(ring('b')).nquads);
    assert.deepEqual([...a.issued.values()].sort(), ['c14n0', 'c14n1', 'c14n2', 'c14n3', 'c14n4']);
  },
};
