import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkProof, loadText, run } from '../src/index.js';
import { loadInputs, writeConclusions } from '../src/formats.js';
import { owl2rlRules, owl2rlWarnings } from '../src/owl2rl.js';
import { parseRdf } from '../src/rdf.js';
import { write } from '../src/writer.js';
import { assert, cli } from './helpers.js';

const PREFIX = `@prefix : <https://example.org/>.
@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>.
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#>.
@prefix owl: <http://www.w3.org/2002/07/owl#>.
@prefix xsd: <http://www.w3.org/2001/XMLSchema#>.
@prefix ent: <https://eyereasoner.github.io/eyemind/entailment#>.
`;
const key = (q) => q.map((term) => write(term)).join(' ');
function conclusions(data) {
  const loaded = loadInputs([[PREFIX + data, 'input.ttl']], null, { owl2rl: true });
  const result = run(loaded.program);
  assert.equal(result.haltCode, null, data);
  return parseRdf(writeConclusions(loaded, result, { format: 'turtle' })).quads;
}
function includes(actual, expected) {
  const keys = new Set(actual.map(key));
  for (const q of parseRdf(PREFIX + expected).quads) assert.ok(keys.has(key(q)), key(q));
}
function contradiction(data) {
  const { program } = loadInputs([[PREFIX + data, 'input.ttl']], null, { owl2rl: true });
  const result = run(program);
  assert.equal(result.haltCode, 65, data);
  assert.equal(result.conclusions.at(-1), 'false', data);
}

export const tests = {
  'RDFS: class and property hierarchies, domain, range and container membership'() {
    const out = conclusions(`:A rdfs:subClassOf :B. :B rdfs:subClassOf :C.
      :p rdfs:subPropertyOf :q. :q rdfs:subPropertyOf :r; rdfs:domain :A; rdfs:range :B.
      :x :p :y. :member a rdfs:ContainerMembershipProperty. :x :member :z.`);
    includes(out, `:x a :A, :B, :C. :y a :B, :C. :x :r :y; rdfs:member :z.
      :A rdfs:subClassOf :C. :p rdfs:domain :C; rdfs:range :C.`);
  },

  'OWL 2 RL: equality substitution, equivalent and inverse properties, symmetric and transitive properties'() {
    const out = conclusions(`:p a owl:TransitiveProperty, owl:SymmetricProperty; owl:equivalentProperty :q; owl:inverseOf :inverse.
      :x :p :y. :y :p :z. :x owl:sameAs :alias.
      :A owl:equivalentClass :B. :x a :A.`);
    includes(out, `:alias :p :z; :q :z; a :B. :z :inverse :alias. :z :p :x.`);
  },

  'OWL 2 RL: arbitrary property chains, intersections, unions, enumerations and value restrictions'() {
    const out = conclusions(`:ancestor owl:propertyChainAxiom (:parent :parent :parent).
      :a :parent :b. :b :parent :c. :c :parent :d.
      :AB owl:intersectionOf (:A :B). :Either owl:unionOf (:A :B). :Chosen owl:oneOf (:a :b).
      :a a :A, :B. :c a :AB.
      :HasParent owl:onProperty :parent; owl:someValuesFrom owl:Thing.
      :AllB owl:onProperty :parent; owl:allValuesFrom :B. :a a :AllB.
      :Fixed owl:onProperty :badge; owl:hasValue :gold. :a a :Fixed. :b :badge :gold.`);
    includes(out, `:a :ancestor :d; a :AB, :Either, :Chosen, :HasParent; :badge :gold.
      :b a :B, :Fixed. :c a :A, :B.`);
  },

  'OWL 2 RL: functional properties, keys and maximum cardinalities infer equality'() {
    const out = conclusions(`:id a owl:InverseFunctionalProperty. :x :id :same. :y :id :same.
      :p a owl:FunctionalProperty. :s :p :u, :v.
      :Person owl:hasKey (:code :country). :alice a :Person; :code "1"; :country :be.
      :alias a :Person; :code "1"; :country :be. :other a :Person; :code "1"; :country :nl.
      :Max owl:onProperty :q; owl:maxCardinality " +01 "^^xsd:nonNegativeInteger. :s a :Max; :q :m, :n.
      :Qualified owl:onProperty :q; owl:onClass :A; owl:maxQualifiedCardinality 1.
      :t a :Qualified; :q :i, :j, :k. :i a :A. :j a :A.`);
    includes(out, `:x owl:sameAs :y. :u owl:sameAs :v. :alice owl:sameAs :alias.
      :m owl:sameAs :n. :i owl:sameAs :j.`);
    const keys = new Set(out.map(key));
    for (const q of parseRdf(PREFIX + ':alice owl:sameAs :other. :i owl:sameAs :k.').quads) assert.ok(!keys.has(key(q)));
    // A tail shared with another key cannot bypass the declared key's class.
    const tail = conclusions(`:C owl:hasKey :head. :D owl:hasKey :tail.
      :head rdf:first :p; rdf:rest :tail. :tail rdf:first :q; rdf:rest rdf:nil.
      :x a :C; :p :shared; :q :same. :y a :C; :p :different; :q :same.`);
    assert.ok(!new Set(tail.map(key)).has(key(parseRdf(PREFIX + ':x owl:sameAs :y.').quads[0])));
  },

  'OWL 2 RL datatypes: the datatype map, value equality and difference, and membership across lexical forms'() {
    const out = conclusions(`:a owl:sameAs "2009-04-21T12:30:15"^^xsd:dateTime. :b owl:sameAs "2009-04-21T12:30:15.00"^^xsd:dateTime.
      :c owl:sameAs "3.141"^^xsd:double. :d owl:sameAs "+0.31410E+01"^^xsd:double. :e owl:sameAs "1.5"^^xsd:double.
      :f owl:sameAs "01"^^xsd:hexBinary. :g owl:sameAs "AF"^^xsd:hexBinary. :h owl:sameAs "abc@de"^^rdf:PlainLiteral.
      :i owl:sameAs "abc"@DE. :j owl:sameAs 42. :k owl:sameAs "tag"^^xsd:NCName. :l owl:sameAs "<ex>a</ex>"^^rdf:XMLLiteral.`);
    includes(out, `xsd:integer a rdfs:Datatype. xsd:NMTOKEN a rdfs:Datatype. rdf:PlainLiteral a rdfs:Datatype. rdfs:Literal a rdfs:Datatype.
      :a owl:sameAs :b. :c owl:sameAs :d. :c owl:differentFrom :e. :f owl:differentFrom :g. :h owl:sameAs :i.
      :j a xsd:decimal, xsd:byte. :k a xsd:NCName, xsd:Name, xsd:string. :l a rdf:XMLLiteral.`);
  },

  'OWL 2 RL datatypes: one moment as dateTime and dateTimeStamp is no contradiction'() {
    const out = conclusions(`:x owl:sameAs "2020-01-01T10:00:00Z"^^xsd:dateTime. :y owl:sameAs "2020-01-01T11:00:00.0+01:00"^^xsd:dateTimeStamp.`);
    includes(out, ':x owl:sameAs :y; a xsd:dateTime, xsd:dateTimeStamp.');
    // Without a timezone it is no dateTimeStamp.
    contradiction(':x a xsd:dateTimeStamp; owl:sameAs "2020-01-01T10:00:00"^^xsd:dateTime.');
  },

  'OWL 2 RL datatypes: the work grows with the literals, not with their pairs'() {
    const inferences = (n) => run(loadInputs([[PREFIX + Array.from({ length: n }, (_, i) => `:s${i} :age ${i}; :name "name ${i}".`).join('\n'), 'input.ttl']], null, { owl2rl: true }).program).stats.inferences;
    const [small, large] = [inferences(15), inferences(60)];
    assert.ok(large < 6 * small, `${small} inferences for 15 subjects, ${large} for 60`);
    // Different literals still conclude what they did: a functional value, and owl:differentFrom as a property.
    const out = conclusions(':age a owl:FunctionalProperty. :x :age 1. :y :age 2. :z :age 1.0.');
    includes(out, ':x owl:differentFrom :y. :y owl:differentFrom :z. owl:differentFrom a rdf:Property.');
    assert.ok(!new Set(out.map(key)).has(key(parseRdf(PREFIX + ':x owl:differentFrom :z.').quads[0])));
  },

  'OWL 2 RL datatypes: ill-typed values are contradictions, including 64-bit bounds and float ranges'() {
    for (const [type, lexical] of [['long', '9223372036854775808'], ['unsignedLong', '18446744073709551616'], ['float', '1.0E+40'],
      ['float', '1.0E-50'], ['double', '1.0E+310'], ['double', '1.0E-330'], ['token', ' abc 123 '], ['NCName', 'ex:tag'],
      ['NMTOKEN', ' a b '], ['anyURI', ':abc']]) {
      contradiction(`:x a xsd:${type}; owl:sameAs "${lexical}"^^xsd:${type}.`);
    }
    for (const [type, lexical] of [['long', '9223372036854775807'], ['float', '1.0E+38'], ['double', '0.0E-400'], ['anyURI', 'rel/a:b']]) {
      conclusions(`:x a xsd:${type}; owl:sameAs "${lexical}"^^xsd:${type}.`);
    }
    for (const lexical of ['abc', 'abc@12']) {
      contradiction(`:x a rdf:PlainLiteral; owl:sameAs "${lexical}"^^rdf:PlainLiteral.`);
    }
    contradiction(':x a rdf:XMLLiteral; owl:sameAs "<a><b></a></b>"^^rdf:XMLLiteral.');
    contradiction(':v a xsd:integer; owl:sameAs "false"^^xsd:boolean.');
  },

  'OWL 2 RL: each inconsistency rule concludes false and halts reasoning'() {
    for (const data of [
      ':A owl:disjointWith :B. :x a :A, :B.',
      ':A owl:complementOf :B. :x a :A, :B.',
      ':x a owl:Nothing.',
      ':p a owl:IrreflexiveProperty. :x :p :x.',
      ':p a owl:AsymmetricProperty. :x :p :y. :y :p :x.',
      ':x owl:sameAs :y; owl:differentFrom :y.',
      ':p owl:propertyDisjointWith :q. :x :p :y; :q :y.',
      ':negative owl:sourceIndividual :x; owl:assertionProperty :q; owl:targetIndividual :y. :x :q :y.',
      ':negative owl:sourceIndividual :x; owl:assertionProperty :q; owl:targetValue 1. :x :q 1.',
      ':Zero owl:maxCardinality " -0 "^^xsd:nonNegativeInteger; owl:onProperty :q. :x a :Zero; :q :y.',
      ':Zero owl:maxQualifiedCardinality 0; owl:onClass :B; owl:onProperty :q. :x a :Zero; :q :y. :y a :B.',
      ':Zero owl:maxQualifiedCardinality 0; owl:onClass owl:Thing; owl:onProperty :q. :x a :Zero; :q :y.',
      ':classes a owl:AllDisjointClasses; owl:members (:A :B). :x a :A, :B.',
      ':properties a owl:AllDisjointProperties; owl:members (:p :q). :x :p :y; :q :y.',
      ':different a owl:AllDifferent; owl:distinctMembers (:x :y). :x owl:sameAs :y.',
      ':different a owl:AllDifferent; owl:members (:x :y). :x owl:sameAs :y.',
    ]) contradiction(data);
  },

  'OWL 2 RL: cyclic lists terminate, incomplete chains do not fire and missing facts do not create conflicts'() {
    const out = conclusions(`:p owl:propertyChainAxiom :cycle. :cycle rdf:first :q; rdf:rest :cycle.
      :A owl:intersectionOf :cycle. :x :q :y. :C owl:disjointWith :D. :x a :C.`);
    assert.ok(!out.some(([, p]) => p.args?.[0] === 'https://example.org/p'));
    assert.ok(!out.some(([s, p, o]) => s.args?.[0] === 'https://example.org/x' && p.args?.[0].endsWith('#type') && o.args?.[0] === 'https://example.org/A'));
  },

  'OWL 2 RL: the switch is explicit, input files merge and named graphs stay separate'() {
    const data = PREFIX + ':A rdfs:subClassOf :B. :x a :A.';
    assert.equal(loadInputs([[data, 'input.ttl']]).kind, 'rdf');
    const result = cli(['--owl2rl'], data);
    assert.equal(result.code, 0, result.stderr);
    assert.match(result.stdout, /:x a :B/);
    assert.match(cli(['--rdfs'], data).stderr, /unknown option.*--rdfs/);
    assert.match(cli(['--owl-rl'], data).stderr, /unknown option.*--owl-rl/);
    const merged = loadInputs([[PREFIX + ':A rdfs:subClassOf :B.', 'schema.ttl'], [PREFIX + ':x a :A.', 'data.ttl']], null, { owl2rl: true });
    assert.match(writeConclusions(merged, run(merged.program), { format: 'turtle' }), /:x a :B/);
    const named = loadInputs([[PREFIX + ':g1 { :A rdfs:subClassOf :B. } :g2 { :x a :A. } :g3 { :A rdfs:subClassOf :B. :x a :A. }', 'named.trig']], null, { owl2rl: true });
    const namedQuads = parseRdf(writeConclusions(named, run(named.program), { format: 'trig' }), { format: 'trig' }).quads;
    const inferredTypes = namedQuads.filter(([s, p, o]) => s.args?.[0] === 'https://example.org/x' && p.args?.[0].endsWith('#type') && o.args?.[0] === 'https://example.org/B');
    assert.deepEqual(inferredTypes.map((q) => q[3].args[0]), ['https://example.org/g3']);
    assert.match(cli(['--owl2rl', '--odrl'], data).stderr, /an ODRL snapshot needs an eval:Evaluation/);
    assert.match(cli(['--owl2rl', 'test/programs/socrates.jsonld']).stderr, /an output contract states only queries/);
    assert.match(cli(['--owl2rl', 'examples/socrates-n3.n3']).stderr, /takes RDF inputs/);
    assert.match(cli(['--owl2rl', '--stream-messages'], data).stderr, /needs an RDF Message Log/);
  },

  'OWL 2 RL: a term without a rule is named in a warning, and changes no result'() {
    const n = (value) => `"${value}"^^xsd:nonNegativeInteger`;
    const about = (data) => cli(['--owl2rl'], `${PREFIX}${data}`);
    const warning = (term) => `eyemind: warning: --owl2rl has no rule for ${term}, so its meaning is not applied\n`;
    // Issue 7: the exact cardinality is not applied, the maximum is.
    const exact = about(`:C owl:onProperty :p; owl:cardinality ${n(0)}. :x a :C; :p :y.`);
    assert.equal(exact.code, 0);
    assert.equal(exact.stderr, warning('owl:cardinality'));
    const max = about(`:C owl:onProperty :p; owl:maxCardinality ${n(0)}. :x a :C; :p :y.`);
    assert.equal(max.code, 65);
    assert.doesNotMatch(max.stderr, /warning/);
    for (const name of ['minCardinality', 'qualifiedCardinality', 'minQualifiedCardinality', 'hasSelf', 'disjointUnionOf',
      'onProperties', 'onDatatype', 'withRestrictions', 'datatypeComplementOf']) assert.equal(about(`:C owl:${name} :D. :E owl:${name} :D.`).stderr, warning(`owl:${name}`));
    assert.equal(about(':p rdfs:subPropertyOf owl:bottomObjectProperty.').stderr, warning('owl:bottomObjectProperty'));
    for (const name of ['maxCardinality', 'maxQualifiedCardinality']) {
      assert.equal(about(`:C owl:${name} ${n(2)}. :D owl:${name} ${n(2)}.`).stderr, warning(`owl:${name} with the value "2"^^xsd:nonNegativeInteger`));
      // The values the rules read as 0 and 1, and one they do not.
      for (const value of [n(0), n(1), n('+01'), n('-0'), '0', '1']) {
        assert.equal(about(`:C owl:${name} ${value}.`).stderr, '', value);
        const read = conclusions(`:C owl:maxCardinality ${value}; owl:onProperty :p. :x a :C.${/1/.test(value) ? ' :x :p :y, :z.' : ''}`);
        if (/1/.test(value)) assert.ok(read.some(([s, p, o]) => s.args?.[0]?.endsWith('/y') && p.args[0].endsWith('#sameAs') && o.args?.[0]?.endsWith('/z')), value);
        else contradiction(`:C owl:maxCardinality ${value}; owl:onProperty :p. :x a :C; :p :y.`);
      }
      assert.match(about(`:C owl:${name} "1"^^xsd:int.`).stderr, /with the value "1"\^\^xsd:int/);
    }
    // Describing a term is not using it, and the switch decides.
    assert.equal(about('owl:cardinality rdfs:label "cardinality".').stderr, '');
    assert.equal(cli(['--skos'], `${PREFIX}:C owl:cardinality ${n(0)}.`).stderr, '');
  },

  'OWL 2 RL: every OWL property that states something has a rule or a warning'() {
    // The properties of the OWL 2 RDF-Based Semantics, Tables 3.3 and 3.4.
    const properties = `allValuesFrom annotatedProperty annotatedSource annotatedTarget assertionProperty backwardCompatibleWith bottomDataProperty
      bottomObjectProperty cardinality complementOf datatypeComplementOf deprecated differentFrom disjointUnionOf disjointWith distinctMembers
      equivalentClass equivalentProperty hasKey hasSelf hasValue imports incompatibleWith intersectionOf inverseOf maxCardinality
      maxQualifiedCardinality members minCardinality minQualifiedCardinality onClass onDataRange onDatatype oneOf onProperties onProperty
      priorVersion propertyChainAxiom propertyDisjointWith qualifiedCardinality sameAs someValuesFrom sourceIndividual targetIndividual
      targetValue topDataProperty topObjectProperty unionOf versionInfo versionIRI withRestrictions`.split(/\s+/);
    // Annotations, headers and the properties that relate everything constrain nothing.
    const silent = ['annotatedProperty', 'annotatedSource', 'annotatedTarget', 'imports', 'versionIRI', 'topDataProperty', 'topObjectProperty'];
    const [x] = parseRdf(`${PREFIX}:x :y :z.`).quads[0];
    for (const name of properties) {
      const [[, predicate]] = parseRdf(`${PREFIX}:x owl:${name} :z.`).quads;
      const warned = !/^max/.test(name) && owl2rlWarnings([[x, predicate, x]]).length === 1;
      assert.equal(owl2rlRules.includes(`'${name}'`), !warned && !silent.includes(name), name);
    }
  },

  'OWL 2 RL: a query and a message stream warn too, a stream once for each term'() {
    const directory = mkdtempSync(join(tmpdir(), 'eyemind-owl-'));
    const write = (name, text) => { writeFileSync(join(directory, name), text); return join(directory, name); };
    try {
      const schema = write('schema.ttl', `${PREFIX}:C owl:hasSelf true.`), query = write('query.rq', 'ASK { ?s ?p ?o }');
      assert.match(cli(['--owl2rl', query, schema]).stderr, /^eyemind: warning: --owl2rl has no rule for owl:hasSelf,[^\n]*\n$/);
      const log = write('log.ttl', `${PREFIX}VERSION "1.2-messages"\n:a owl:cardinality 1; owl:hasSelf true.\nMESSAGE\n:b owl:cardinality 1.\n`);
      const streamed = cli(['--owl2rl', '--stream-messages', schema, log]);
      assert.equal(streamed.code, 0, streamed.stderr);
      assert.deepEqual(streamed.stderr.match(/owl:\w+/g), ['owl:hasSelf', 'owl:cardinality']);
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  },

  'OWL 2 RL: compiled JavaScript is standalone, --all includes input and proofs reject missing claims'() {
    const flag = '--owl2rl';
    const input = PREFIX + ':A rdfs:subClassOf :B. :x a :A. :B owl:disjointWith :C. :x a :C.';
    const compiled = cli([flag, '--program'], input);
    assert.equal(compiled.code, 0, compiled.stderr);
    const program = loadText(compiled.stdout);
    const result = run(program, { proof: true });
    assert.equal(checkProof(program, result.proof).valid, true);
    assert.equal(result.haltCode, 65);
    assert.equal(result.conclusions.at(-1), 'false');
    const forged = result.proof.replace(/step\('false', clause\(\d+\)/, "step('false', clause(1)");
    assert.notEqual(forged, result.proof);
    assert.equal(checkProof(program, forged).valid, false);
    const all = cli([flag, '--all'], input);
    assert.equal(all.code, 65, all.stderr);
    assert.equal(all.stdout, '');
    assert.equal(cli([flag, '--prove-and-check'], input).code, 65);
    const exported = cli([flag, '--program', '--to', 'ls-jsonld'], input);
    assert.equal(exported.code, 0, exported.stderr);
    const reloaded = cli(['--to', 'eyemind'], exported.stdout);
    assert.equal(reloaded.code, 65, reloaded.stderr);
    assert.match(reloaded.stdout, /\n'false'\n$/);
    const consistent = cli([flag, '--all'], PREFIX + ':A rdfs:subClassOf :B. :x a :A.');
    assert.equal(consistent.code, 0, consistent.stderr);
    includes(parseRdf(consistent.stdout).quads, ':x a :A, :B.');
  },
};
