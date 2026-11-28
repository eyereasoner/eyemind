// SPARQL 1.2 queries compiled to Logic Script: the query parser, the
// algebra of group graph patterns with SPARQL's duplicates and unbound
// variables, the query forms and their result formats, proofs, and the
// command line. The W3C query tests are scored at the end of npm test.
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkProof, run } from '../src/index.js';
import { parseRdf } from '../src/rdf.js';
import { write } from '../src/writer.js';
import { loadSparql, sparqlResult, SparqlUnsupported, writeSparql } from '../src/sparql.js';
import { parseQuery } from '../src/sparql-parser.js';
import { assert, cli } from './helpers.js';

export const section = 'unit';

const DATA = `@prefix : <http://example/> .
:a :p 1 ; :q "x" .
:b :p 2 .
:c :p 2 ; :q "y"@en .
`;
const P = 'PREFIX : <http://example/>\n';
// A query's answer over DATA: TSV rows without the header, or its boolean.
const answer = (query, { data = DATA, format = 'tsv' } = {}) => {
  const compiled = loadSparql(P + query, { data: parseRdf(data, { format: 'turtle', scope: 'data' }).quads });
  const text = writeSparql(compiled.query, run(compiled.nativeProgram), { format });
  return format === 'tsv' ? text.split('\n').slice(1).filter(Boolean).sort() : text;
};

export const tests = {
  'SELECT keeps the duplicate solutions of SPARQL and DISTINCT removes them'() {
    assert.deepEqual(answer('SELECT ?v { ?s :p ?v }'), ['1', '2', '2']);
    assert.deepEqual(answer('SELECT DISTINCT ?v { ?s :p ?v }'), ['1', '2']);
    // REDUCED may keep any number of the duplicates; eyemind keeps them all.
    assert.deepEqual(answer('SELECT REDUCED ?v { ?s :p ?v }'), ['1', '2', '2']);
  },

  'OPTIONAL leaves a variable unbound and its FILTER sees the solution it extends'() {
    assert.deepEqual(answer('SELECT ?s ?w { ?s :p ?v OPTIONAL { ?s :q ?w } }'),
      ['<http://example/a>\t"x"', '<http://example/b>\t', '<http://example/c>\t"y"@en']);
    assert.deepEqual(answer('SELECT ?s ?w { ?s :p ?v OPTIONAL { ?s :q ?w FILTER(?v = 1) } }'),
      ['<http://example/a>\t"x"', '<http://example/b>\t', '<http://example/c>\t']);
    assert.deepEqual(answer('SELECT ?s { ?s :p ?v OPTIONAL { ?s :q ?w } FILTER(!BOUND(?w)) }'), ['<http://example/b>']);
  },

  'UNION, MINUS, EXISTS, VALUES and BIND follow the SPARQL algebra'() {
    assert.deepEqual(answer('SELECT ?s ?x { { ?s :p 1 } UNION { ?s :q ?x } }'),
      ['<http://example/a>\t', '<http://example/a>\t"x"', '<http://example/c>\t"y"@en']);
    assert.deepEqual(answer('SELECT ?s { ?s :p ?v MINUS { ?s :q ?w } }'), ['<http://example/b>']);
    // MINUS without a shared variable removes nothing.
    assert.deepEqual(answer('SELECT ?s { ?s :p 1 MINUS { ?x :q ?w } }'), ['<http://example/a>']);
    assert.deepEqual(answer('SELECT ?s { ?s :p ?v FILTER NOT EXISTS { ?s :q ?w } }'), ['<http://example/b>']);
    assert.deepEqual(answer('SELECT ?s ?k { ?s :p ?v VALUES (?v ?k) { (2 "two") (UNDEF "any") } }'), ['<http://example/a>\t"any"',
      '<http://example/b>\t"any"', '<http://example/b>\t"two"', '<http://example/c>\t"any"', '<http://example/c>\t"two"']);
    assert.deepEqual(answer('SELECT ?s ?d { ?s :p ?v BIND(?v * 2 AS ?d) FILTER(?d > 2) }'), ['<http://example/b>\t4', '<http://example/c>\t4']);
    // An expression error leaves BIND's variable unbound.
    assert.deepEqual(answer('SELECT ?s ?d { ?s :q ?w BIND(?w + 1 AS ?d) }'), ['<http://example/a>\t', '<http://example/c>\t']);
  },

  'a FILTER applies to its whole group, which sees only what the group binds'() {
    assert.deepEqual(answer('SELECT ?s { FILTER(?v > 1) ?s :p ?v }'), ['<http://example/b>', '<http://example/c>']);
    // The nested group is evaluated on its own: ?v is unbound in it.
    assert.deepEqual(answer('SELECT ?s { ?s :p ?v { FILTER(BOUND(?v)) } }'), []);
  },

  'GRAPH matches the named graphs of the dataset'() {
    const data = '@prefix : <http://example/> . :s :p 0 . GRAPH :g1 { :s :p 1 } GRAPH :g2 { :s :p 2 }';
    const trig = loadSparql(`${P}SELECT ?g ?v { GRAPH ?g { :s :p ?v } }`, { data: parseRdf(data, { format: 'trig', scope: 'data' }).quads });
    const text = writeSparql(trig.query, run(trig.nativeProgram), { format: 'tsv' });
    assert.deepEqual(text.split('\n').slice(1).filter(Boolean).sort(), ['<http://example/g1>\t1', '<http://example/g2>\t2']);
    // The default graph is not a named graph.
    const named = loadSparql(`${P}SELECT ?g { GRAPH ?g { } }`, { data: parseRdf(data, { format: 'trig', scope: 'data' }).quads });
    assert.equal(sparqlResult(named.query, run(named.nativeProgram)).rows.length, 2);
  },

  'ASK and CONSTRUCT give a boolean and a graph with fresh blank nodes'() {
    assert.match(answer('ASK { :a :p 1 }', { format: 'sparql-json' }), /"boolean": true/);
    assert.match(answer('ASK { :a :p 9 }', { format: 'sparql-xml' }), /<boolean>false<\/boolean>/);
    const compiled = loadSparql(`${P}CONSTRUCT { ?s :r [ :val ?v ] . ?s :w ?w } WHERE { ?s :p ?v OPTIONAL { ?s :q ?w } }`,
      { data: parseRdf(DATA, { format: 'turtle', scope: 'data' }).quads });
    const { quads } = sparqlResult(compiled.query, run(compiled.nativeProgram));
    // A triple with an unbound variable is left out.
    assert.equal(quads.filter(([, p]) => p.args[0] === 'http://example/w').length, 2);
    assert.equal(new Set(quads.filter(([, p]) => p.args[0] === 'http://example/r').map(([, , o]) => write(o))).size, 3);
  },

  'results are written as SPARQL JSON, XML, CSV and TSV'() {
    const query = 'SELECT ?s ?w { ?s :q ?w }';
    const json = JSON.parse(answer(query, { format: 'sparql-json' }));
    assert.deepEqual(json.head.vars, ['s', 'w']);
    assert.deepEqual(json.results.bindings.find((b) => b.s.value === 'http://example/c').w, { type: 'literal', value: 'y', 'xml:lang': 'en' });
    assert.match(answer(query, { format: 'sparql-xml' }), /<binding name="w"><literal xml:lang="en">y<\/literal><\/binding>/);
    assert.match(answer(query, { format: 'csv' }), /^s,w\r\nhttp:\/\/example\/a,x\r\n/);
    assert.throws(() => answer(query, { format: 'turtle' }), /a SELECT query writes sparql-json, sparql-xml, csv, tsv, not turtle/);
  },

  'the parser keeps blank node labels to one basic graph pattern and needs predicates'() {
    assert.throws(() => parseQuery('SELECT * { _:a ?p ?v . OPTIONAL { _:a ?q 1 } }'), /used in two basic graph patterns/);
    assert.throws(() => parseQuery('SELECT * WHERE { <a> }'), /needs a predicate and an object/);
    assert.throws(() => parseQuery('SELECT * WHERE { <a> <b> _:x FILTER(_:x) }'), /may not contain a blank node/);
    assert.throws(() => parseQuery('SELECT * { VALUES (?a ?a) { (1 1) } }'), /VALUES names \?a twice/);
    assert.doesNotThrow(() => parseQuery('PREFIX : <http://example/> SELECT * { :p :q :r ; OPTIONAL { :a :b :c } }'));
  },

  'what is not supported yet is refused by name'() {
    for (const [query, message] of [['SELECT ?s { ?s :p ?v } ORDER BY ?v', /ORDER BY is not supported yet/],
      ['SELECT (COUNT(*) AS ?n) { ?s :p ?v }', /aggregates are not supported yet/],
      ['SELECT * FROM <http://example/g> { ?s ?p ?o }', /FROM and FROM NAMED are not supported yet/]]) {
      assert.throws(() => loadSparql(P + query), (error) => error instanceof SparqlUnsupported && message.test(error.message));
    }
  },

  'a query run is proved and its proof checks, NOW and UUID included'() {
    const compiled = loadSparql(`${P}SELECT ?s (NOW() AS ?t) (STRUUID() AS ?u) { ?s :p 2 OPTIONAL { ?s :q ?w } }`,
      { data: parseRdf(DATA, { format: 'turtle', scope: 'data' }).quads });
    const result = run(compiled.nativeProgram, { proof: true });
    assert.equal(checkProof(compiled.nativeProgram, result.proof).valid, true);
    assert.equal(sparqlResult(compiled.query, result).rows.length, 2);
  },

  'the command line runs a .rq query over RDF data and checks its proof'() {
    const dir = mkdtempSync(join(tmpdir(), 'eyemind-sparql-'));
    writeFileSync(join(dir, 'data.ttl'), DATA);
    writeFileSync(join(dir, 'query.rq'), `${P}SELECT ?s ?w WHERE { ?s :p ?v OPTIONAL { ?s :q ?w } }\n`);
    const files = [join(dir, 'query.rq'), join(dir, 'data.ttl')];
    const json = cli(files);
    assert.equal(json.code, 0, json.stderr);
    assert.equal(JSON.parse(json.stdout).results.bindings.length, 3);
    assert.equal(cli(['--to', 'tsv', ...files]).stdout.split('\n')[0], '?s\t?w');
    assert.match(cli(['-c', ...files]).stdout, /verdict\('checked'\)/);
    assert.match(cli(['--to', 'turtle', ...files]).stderr, /a SELECT query writes sparql-json/);
    assert.match(cli(['--owl2rl', ...files]).stderr, /a SPARQL query runs over its RDF data; --owl2rl with a query is not supported yet/);
    assert.match(cli(['--to', 'tsv', join(dir, 'data.ttl')]).stderr, /--to tsv writes the answer of a SPARQL query/);
  },
};
