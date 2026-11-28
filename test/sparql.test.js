// SPARQL 1.2 queries compiled to Logic Script: the query parser, the
// algebra of group graph patterns with SPARQL's duplicates and unbound
// variables, the query forms and their result formats, proofs, and the
// command line. The W3C query tests are scored at the end of npm test.
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkProof, loadText, run } from '../src/index.js';
import { parseRdf } from '../src/rdf.js';
import { clauseDisplay } from '../src/proof.js';
import { write } from '../src/writer.js';
import { loadSparql, sparqlResult, SparqlUnsupported, writeSparql } from '../src/sparql.js';
import { parseQuery } from '../src/sparql-parser.js';
import { assert, cli } from './helpers.js';
import { scoreSparqlCase } from './sparql.js';

export const section = 'unit';

const DATA = `@prefix : <http://example/> .
:a :p 1 ; :q "x" .
:b :p 2 .
:c :p 2 ; :q "y"@en .
`;
const P = 'PREFIX : <http://example/>\n';
// A query's answer over DATA: TSV rows without the header, sorted unless
// ordered, or the text of another format.
const answer = (query, { data = DATA, format = 'tsv', ordered = false } = {}) => {
  const compiled = loadSparql(P + query, { data: parseRdf(data, { format: 'turtle', scope: 'data' }).quads });
  const text = writeSparql(compiled.query, run(compiled.nativeProgram), { format });
  if (format !== 'tsv') return text;
  const rows = text.split('\n').slice(1).filter(Boolean);
  return ordered ? rows : rows.sort();
};

export const tests = {
  'the native SPARQL program preserves printed clauses, lines and proofs'() {
    const graph = `${P}:g { _:review :about <<( :station :temperature 9007199254740993 )>> . }`;
    const quads = () => parseRdf(graph, { format: 'trig', scope: 'data' }).quads;
    const loaded = loadSparql(`${P}SELECT ?review ?reading FROM NAMED :g WHERE {
      GRAPH :g { ?review :about <<( :station :temperature ?reading )>> }
    }`, { data: [...quads(), ...quads()], filename: 'query.rq' });
    const printed = loadText(loaded.program, 'compiled.js');
    const show = (p) => p.clauses.map((c) => [c.id, c.line, write(clauseDisplay(c))]);
    assert.deepEqual(show(loaded.nativeProgram), show(printed));
    assert.equal(loaded.nativeProgram.groups.get('rdf/4').length, 1);
    const native = run(loaded.nativeProgram, { proof: true });
    assert.equal(sparqlResult(loaded.query, native).rows[0][1], 9007199254740993n);
    assert.equal(native.proof, run(printed, { proof: true }).proof);
    assert.equal(checkProof(printed, native.proof).valid, true);
  },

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
    for (const format of ['csv', 'tsv', 'turtle']) {
      assert.throws(() => answer('ASK { :a :p 1 }', { format }), /an ASK query writes sparql-json or sparql-xml/);
    }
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

  'SPARQL regex flags work in matching and replacement with a checked proof'() {
    const loaded = loadSparql(String.raw`SELECT ?result WHERE {
      BIND(REPLACE("AbA", "(a)", "<$1>", "i") AS ?result)
      FILTER(REGEX("skip\nA\nB\nend", "^a.b$", "ims"))
    }`);
    const result = run(loaded.nativeProgram, { proof: true });
    assert.equal(writeSparql(loaded.query, result, { format: 'tsv' }), '?result\n"<A>b<A>"\n');
    assert.equal(checkProof(loaded.nativeProgram, result.proof).valid, true);
  },

  'the parser keeps blank node labels to one basic graph pattern and needs predicates'() {
    assert.throws(() => parseQuery('SELECT * { _:a ?p ?v . OPTIONAL { _:a ?q 1 } }'), /used in two basic graph patterns/);
    assert.throws(() => parseQuery('SELECT * WHERE { <a> }'), /needs a predicate and an object/);
    assert.throws(() => parseQuery('SELECT * WHERE { <a> <b> _:x FILTER(_:x) }'), /may not contain a blank node/);
    assert.throws(() => parseQuery('SELECT * { VALUES (?a ?a) { (1 1) } }'), /VALUES names \?a twice/);
    assert.doesNotThrow(() => parseQuery('PREFIX : <http://example/> SELECT * { :p :q :r ; OPTIONAL { :a :b :c } }'));
  },

  'a negative SPARQL syntax case needs an actual query rejection'() {
    const dir = mkdtempSync(join(tmpdir(), 'eyemind-sparql-'));
    const c = { type: 'NegativeSyntaxTest', query: 'query.rq', local: (name) => join(dir, name) };
    assert.equal(scoreSparqlCase(c).status, 'failed');
    writeFileSync(c.local(c.query), 'SELECT * FROM <urn:missing> { ?s ?p ?o }');
    assert.equal(scoreSparqlCase(c).status, 'failed');
    writeFileSync(c.local(c.query), 'SELECT * { SERVICE <urn:endpoint> { ?s ?p ?o } }');
    assert.equal(scoreSparqlCase(c).status, 'unsupported');
    writeFileSync(c.local(c.query), 'SELECT * { ?s ?p }');
    assert.equal(scoreSparqlCase(c).status, 'passed');
  },

  'ORDER BY sorts in SPARQL order, and OFFSET and LIMIT slice the rows'() {
    const rows = (query) => answer(query, { ordered: true });
    assert.deepEqual(rows('SELECT ?s ?v { ?s :p ?v } ORDER BY DESC(?v) ?s'), ['<http://example/b>\t2', '<http://example/c>\t2', '<http://example/a>\t1']);
    assert.deepEqual(rows('SELECT ?s { ?s :p ?v } ORDER BY ?s LIMIT 2 OFFSET 1'), ['<http://example/b>', '<http://example/c>']);
    // Unbound values come first; ORDER BY may use a SELECT expression.
    assert.deepEqual(rows('SELECT ?s ?w { ?s :p ?v OPTIONAL { ?s :q ?w } } ORDER BY ?w ?s'),
      ['<http://example/b>\t', '<http://example/a>\t"x"', '<http://example/c>\t"y"@en']);
    assert.deepEqual(rows('SELECT ?s (-?v AS ?n) { ?s :p ?v } ORDER BY ?n ?s LIMIT 1'), ['<http://example/b>\t-2']);
  },

  'GROUP BY, HAVING and the aggregates summarize groups'() {
    assert.deepEqual(answer('SELECT ?v (COUNT(?s) AS ?n) (GROUP_CONCAT(STR(?s); SEPARATOR=",") AS ?all) { ?s :p ?v } GROUP BY ?v'),
      ['1\t1\t"http://example/a"', '2\t2\t"http://example/b,http://example/c"']);
    assert.deepEqual(answer('SELECT (SUM(?v) AS ?t) (MIN(?v) AS ?min) (MAX(?v) AS ?max) (COUNT(DISTINCT ?v) AS ?d) (SAMPLE(?v) AS ?x) { ?s :p ?v FILTER(?v = 2) }'),
      ['4\t2\t2\t1\t2']);
    assert.deepEqual(answer('SELECT ?v { ?s :p ?v } GROUP BY ?v HAVING (COUNT(*) > 1)'), ['2']);
    // Without GROUP BY there is one group, even without solutions.
    assert.deepEqual(answer('SELECT (COUNT(*) AS ?c) (SUM(?v) AS ?t) { ?s :none ?v }'), ['0\t0']);
    // COUNT counts the bound values; SUM over an unbound one is an error.
    assert.deepEqual(answer('SELECT (COUNT(?w) AS ?n) (SUM(?w) AS ?t) { ?s :p ?v OPTIONAL { ?s :q ?w } }'), ['2\t']);
    assert.throws(() => loadSparql(`${P}SELECT ?s (COUNT(*) AS ?n) { ?s :p ?v } GROUP BY ?v`), /\?s is neither grouped nor aggregated/);
    assert.throws(() => loadSparql(`${P}SELECT ?s { ?s :p ?v FILTER(COUNT(?v) > 1) }`), /an aggregate is allowed only in SELECT, HAVING and ORDER BY/);
  },

  'a subquery is evaluated on its own and joined by its projected variables'() {
    assert.deepEqual(answer('SELECT ?s ?m { ?s :p ?v { SELECT (MAX(?x) AS ?m) { ?y :p ?x } } FILTER(?v = ?m) }'),
      ['<http://example/b>\t2', '<http://example/c>\t2']);
    assert.deepEqual(answer('SELECT ?s { { SELECT ?s { ?s :p ?v } ORDER BY ?s LIMIT 1 } }'), ['<http://example/a>']);
  },

  'property paths: alternatives, repetition with cycles, and negated property sets'() {
    const data = '@prefix : <http://example/> . :a :next :b . :b :next :c . :c :next :a . :d :other :a .';
    assert.deepEqual(answer('SELECT ?x { :a :next+ ?x }', { data }), ['<http://example/a>', '<http://example/b>', '<http://example/c>']);
    assert.deepEqual(answer('SELECT ?x { :d :next* ?x }', { data }), ['<http://example/d>']);
    assert.deepEqual(answer('SELECT ?x { :a :next? ?x }', { data }), ['<http://example/a>', '<http://example/b>']);
    assert.deepEqual(answer('SELECT ?x { ?x :next|:other :a }', { data }), ['<http://example/c>', '<http://example/d>']);
    assert.deepEqual(answer('SELECT ?x { ?x !:next :a }', { data }), ['<http://example/d>']);
    assert.deepEqual(answer('SELECT ?x { :a ^:next/^:next ?x }', { data }), ['<http://example/b>']);
  },

  'hash functions and RAND give SPARQL values'() {
    assert.deepEqual(answer('SELECT (MD5("abc") AS ?h) {}'), ['"900150983cd24fb0d6963f7d28e17f72"']);
    assert.deepEqual(answer('SELECT (SHA1("abc") AS ?h) {}'), ['"a9993e364706816aba3e25717850c26c9cd0d89d"']);
    const [r] = answer('SELECT (RAND() AS ?r) {}');
    assert.match(r, /^"0\.\d*"\^\^<http:\/\/www\.w3\.org\/2001\/XMLSchema#double>$/);
  },

  'FROM and FROM NAMED name the dataset, from the input or from documents'() {
    const documents = { 'http://example/g1': '@prefix : <http://example/> . :s :p 1 .', 'http://example/g2': '@prefix : <http://example/> . :s :p 2 .' };
    const load = (iri) => parseRdf(documents[iri], { format: 'turtle', scope: iri }).quads;
    const rows = (query) => {
      const compiled = loadSparql(P + query, { data: parseRdf(DATA, { format: 'turtle', scope: 'data' }).quads, load });
      return sparqlResult(compiled.query, run(compiled.nativeProgram)).rows.map((row) => row.map((t) => write(t)).join(' ')).sort();
    };
    // FROM replaces the input's default graph with the merge of its graphs.
    assert.deepEqual(rows('SELECT ?v FROM <http://example/g1> FROM <http://example/g2> { ?s :p ?v }'), ['1', '2']);
    assert.deepEqual(rows("SELECT ?g ?v FROM NAMED <http://example/g2> { GRAPH ?g { ?s :p ?v } }"), ["iri('http://example/g2') 2"]);
    assert.throws(() => loadSparql(`${P}SELECT * FROM <http://example/none> { ?s ?p ?o }`), /FROM <http:\/\/example\/none>: no input is a graph of that name/);
  },

  'DESCRIBE writes the triples about each resource and the blank nodes they reach'() {
    const data = '@prefix : <http://example/> . :a :p 1 ; :knows [ :name "B" ] . :c :p 2 .';
    const compiled = loadSparql(`${P}DESCRIBE ?x { ?x :p 1 }`, { data: parseRdf(data, { format: 'turtle', scope: 'data' }).quads });
    const { quads } = sparqlResult(compiled.query, run(compiled.nativeProgram));
    assert.deepEqual(quads.map(([, p]) => p.args[0]).sort(), ['http://example/knows', 'http://example/name', 'http://example/p']);
    assert.throws(() => answer('DESCRIBE :a', { data, format: 'sparql-json' }), /a DESCRIBE query writes RDF/);
  },

  'a query with an RDF logic profile runs on its entailments, its library stated once'() {
    const dir = mkdtempSync(join(tmpdir(), 'eyemind-sparql-'));
    writeFileSync(join(dir, 'data.ttl'), `${DATA}:Dog <http://www.w3.org/2000/01/rdf-schema#subClassOf> :Animal . :a a :Dog .\n`);
    writeFileSync(join(dir, 'query.rq'), `${P}SELECT ?x { ?x a :Animal ; :p ?v FILTER(?v + 1 > 0) }\n`);
    const files = [join(dir, 'query.rq'), join(dir, 'data.ttl')];
    assert.equal(cli(['--to', 'tsv', ...files]).stdout, '?x\n');
    assert.equal(cli(['--owl2rl', '--to', 'tsv', ...files]).stdout, '?x\n<http://example/a>\n');
    assert.match(cli(['--owl2rl', '-c', ...files]).stdout, /verdict\('checked'\)/);
    writeFileSync(join(dir, 'from.rq'), `${P}SELECT * FROM <http://example/g> { ?s ?p ?o }\n`);
    assert.match(cli(['--owl2rl', join(dir, 'from.rq'), join(dir, 'data.ttl')]).stderr, /FROM and FROM NAMED name the dataset of a query; --owl2rl reason over the RDF inputs/);
  },

  'SERVICE is refused by name'() {
    assert.throws(() => loadSparql(`${P}SELECT * { SERVICE <http://example/sparql> { ?s ?p ?o } }`),
      (error) => error instanceof SparqlUnsupported && /SERVICE is not supported/.test(error.message));
  },

  'a query run is proved and its proof checks, NOW and UUID included'() {
    const compiled = loadSparql(`${P}SELECT ?s (NOW() AS ?t) (STRUUID() AS ?u) { ?s :p 2 OPTIONAL { ?s :q ?w } }`,
      { data: parseRdf(DATA, { format: 'turtle', scope: 'data' }).quads });
    const result = run(compiled.nativeProgram, { proof: true });
    assert.equal(checkProof(compiled.nativeProgram, result.proof).valid, true);
    assert.equal(sparqlResult(compiled.query, result).rows.length, 2);
  },

  async 'the eyemind/sparql entry point compiles, runs and writes a query'() {
    const sparql = await import('eyemind/sparql');
    const loaded = sparql.loadSparql(`${P}ASK { :a :p 1 }`, { data: parseRdf(DATA, { format: 'turtle', scope: 'data' }).quads });
    assert.equal(sparql.sparqlResult(loaded.query, run(loaded.nativeProgram)).boolean, true);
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
    assert.match(cli(['--to', 'tsv', join(dir, 'data.ttl')]).stderr, /--to tsv writes the answer of a SPARQL query/);
  },
};
