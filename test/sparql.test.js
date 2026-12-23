// SPARQL 1.2 queries compiled to Logic Script: the query parser, the
// algebra of group graph patterns with SPARQL's duplicates and unbound
// variables, the query forms and their result formats, proofs, and the
// command line. The W3C query tests are scored at the end of npm test.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { checkProof, loadText, run } from '../src/index.js';
import { parseRdf } from '../src/rdf.js';
import { clauseDisplay } from '../src/proof.js';
import { write } from '../src/writer.js';
import { loadSparql, sparqlResult, SparqlUnsupported, writeSparql } from '../src/sparql.js';
import { parseQuery } from '../src/sparql-parser.js';
import { assert, cli, temporaryFolder } from './helpers.js';
import { scoreSparqlCase } from './sparql.js';
import { main } from '../src/cli.js';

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
  'double underscores name ordinary variables alongside blank nodes, paths and aggregates'() {
    const data = P + ':a :p :middle . :middle :q 7 .';
    const result = JSON.parse(answer('SELECT * { [] :p/:q ?__b1 VALUES ?__path1 { 42 } }', { data, format: 'sparql-json' }));
    assert.deepEqual(result.head.vars, ['__b1', '__path1']);
    assert.deepEqual(result.results.bindings.map((row) => [row.__b1.value, row.__path1.value]), [['7', '42']]);
    assert.deepEqual(answer('SELECT ?__agg1 (COUNT(*) AS ?n) { ?s :p ?__agg1 } GROUP BY ?__agg1',
      { data: P + ':a :p 9 . :b :p 9 .' }), ['9\t2']);
    assert.match(answer('CONSTRUCT WHERE { ?__b1 :p 1 }', { format: 'turtle' }), /<http:\/\/example\/a> /);
  },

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
    const dir = temporaryFolder('sparql');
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
    const dir = temporaryFolder('sparql');
    writeFileSync(join(dir, 'data.ttl'), `${DATA}:Dog <http://www.w3.org/2000/01/rdf-schema#subClassOf> :Animal . :a a :Dog .\n`);
    writeFileSync(join(dir, 'query.rq'), `${P}SELECT ?x { ?x a :Animal ; :p ?v FILTER(?v + 1 > 0) }\n`);
    const files = [join(dir, 'query.rq'), join(dir, 'data.ttl')];
    assert.equal(cli(['--to', 'tsv', ...files]).stdout, '?x\n');
    assert.equal(cli(['--owl2rl', '--to', 'tsv', ...files]).stdout, '?x\n<http://example/a>\n');
    assert.match(cli(['--owl2rl', '-c', ...files]).stdout, /verdict\('checked'\)/);
    writeFileSync(join(dir, 'from.rq'), `${P}SELECT * FROM <http://example/g> { ?s ?p ?o }\n`);
    assert.match(cli(['--owl2rl', join(dir, 'from.rq'), join(dir, 'data.ttl')]).stderr, /FROM and FROM NAMED name the dataset of a query; --owl2rl reason over the RDF inputs/);
  },

  'SERVICE joins the SPARQL JSON results its endpoint gives for the group, and SILENT drops a failure'() {
    const remote = '@prefix : <http://example/> . :a :age 30 . :b :age 41 . :z :age 9 .';
    const asked = [];
    // An endpoint answering with eyemind over the remote data.
    const service = (endpoint, query) => {
      asked.push([endpoint, query]);
      if (endpoint !== 'http://example/sparql') throw new Error('unreachable');
      const compiled = loadSparql(query, { data: parseRdf(remote, { format: 'turtle', scope: 'remote' }).quads });
      return writeSparql(compiled.query, run(compiled.nativeProgram), { format: 'sparql' });
    };
    const rows = (query) => {
      const compiled = loadSparql(P + query, { data: parseRdf(DATA, { format: 'turtle', scope: 'data' }).quads, service });
      const text = writeSparql(compiled.query, run(compiled.nativeProgram), { format: 'tsv' });
      return text.split('\n').slice(1).filter(Boolean).sort();
    };
    assert.deepEqual(rows('SELECT ?s ?v ?age { ?s :p ?v SERVICE <http://example/sparql> { ?s :age ?age } }'),
      ['<http://example/a>\t1\t30', '<http://example/b>\t2\t41']);
    // The endpoint gets the group as a SELECT * query with the prologue.
    assert.equal(asked[0][1], 'PREFIX : <http://example/>\nSELECT * WHERE { ?s :age ?age }');
    assert.deepEqual(rows('SELECT ?s { ?s :p 1 SERVICE SILENT <http://example/down> { ?s :age ?age } }'), ['<http://example/a>']);
    assert.throws(() => rows('SELECT ?s { SERVICE <http://example/down> { ?s :age ?age } }'), /SERVICE <http:\/\/example\/down>: unreachable/);
    // The command asks its host's queryEndpoint, as node.js does over HTTP(S).
    const files = { 'q.rq': `${P}SELECT ?age { SERVICE <http://example/sparql> { :b :age ?age } }`, 'd.ttl': DATA };
    const out = [];
    assert.equal(main(['--to', 'tsv', 'q.rq', 'd.ttl'], { readFile: (path) => files[path], queryEndpoint: service, stdout: (s) => out.push(s), stderr: () => {} }), 0);
    assert.equal(out.join(''), '?age\n41\n');
    // SERVICE ?e asks each endpoint the patterns before it bind ?e to.
    const local = '@prefix : <http://example/> . :x :endpoint <http://example/sparql>, <http://example/down> .';
    const compiled = loadSparql(`${P}SELECT ?e ?age { ?x :endpoint ?e SERVICE SILENT ?e { :a :age ?age } }`,
      { data: parseRdf(local, { format: 'turtle', scope: 'local' }).quads, service });
    const text = writeSparql(compiled.query, run(compiled.nativeProgram), { format: 'tsv' });
    assert.deepEqual(text.split('\n').slice(1).filter(Boolean).sort(), ['<http://example/down>\t', '<http://example/sparql>\t30']);
    // Without a way to query an endpoint, as in the playground, SERVICE is unsupported.
    assert.throws(() => loadSparql(`${P}SELECT * { SERVICE <http://example/sparql> { ?s ?p ?o } }`),
      (error) => error instanceof SparqlUnsupported && /SERVICE needs a way to query its endpoint/.test(error.message));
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
    const dir = temporaryFolder('sparql');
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

  'the work of grouping, distinct rows, subqueries and paths from an IRI grows with the data'() {
    const inferences = (query, n) => {
      const data = Array.from({ length: n }, (_, i) => `<http://example/s${i}> <http://example/p> <http://example/s${i + 1}> ; <http://example/v> ${i} .`).join('\n');
      const compiled = loadSparql(P + query, { data: parseRdf(data, { format: 'turtle', scope: 'data' }).quads });
      const { stats, answers } = run(compiled.nativeProgram);
      assert.equal(answers.length, 1);
      return stats.inferences + stats.derived;
    };
    for (const query of [
      'SELECT DISTINCT ?s { ?s :v ?v }',
      'SELECT DISTINCT ?v { ?s :v ?v } ORDER BY DESC(?v)',
      'SELECT (COUNT(DISTINCT ?s) AS ?n) { ?s :v ?v }',
      'SELECT ?s (COUNT(?v) AS ?n) { ?s :v ?v } GROUP BY ?s',
      'SELECT ?s ?m { ?s :v ?v { SELECT (MAX(?w) AS ?m) { ?x :v ?w } } }',
      'SELECT ?s ?n { ?s :v ?v { SELECT ?s (COUNT(?w) AS ?n) { ?s :v ?w } GROUP BY ?s } }',
      'SELECT ?o { :s1 :p+ ?o }',
      'SELECT ?s { ?s :p* :s20 }',
      // A pattern linked to a value goes before one that is not.
      'SELECT ?s { ?s :p ?o . ?y :v ?w . ?y :p ?s }',
      'SELECT ?s { ?s :p ?o MINUS { ?x :v ?v . ?x :p ?s } }',
      'SELECT ?s { ?s :p ?o MINUS { ?s :v ?v FILTER(?v > 50) } }',
      'SELECT ?s { ?s :p ?o MINUS { ?x :v ?v . ?x :p ?s OPTIONAL { ?x :z ?z } } }',
      'SELECT ?s ?v { ?s :p ?o OPTIONAL { ?x :v ?v . ?x :p ?s } }',
      'SELECT ?s { ?s :p ?o FILTER NOT EXISTS { ?x :v ?v . ?x :p ?s } }',
    ]) {
      const [small, large] = [inferences(query, 40), inferences(query, 160)];
      assert.ok(large < 6 * small, `${query}: ${small} steps for 40 subjects, ${large} for 160`);
    }
  },

  'a path from or to an IRI follows cycles, and starts at a term the graph does not have'() {
    const data = `${P}:a :p :b . :b :p :c . :c :p :a . :x :p :a . :c :q :d .`;
    const iris = (...names) => names.map((name) => `<http://example/${name}>`);
    assert.deepEqual(answer('SELECT ?o { :a :p+ ?o }', { data }), iris('a', 'b', 'c'));
    assert.deepEqual(answer('SELECT ?s { ?s :p+ :a }', { data }), iris('a', 'b', 'c', 'x'));
    assert.deepEqual(answer('SELECT ?o { :x (:p|:q)* ?o }', { data }), iris('a', 'b', 'c', 'd', 'x'));
    assert.deepEqual(answer('SELECT ?o { :nowhere :p* ?o }', { data }), iris('nowhere'));
    // Both ends, and a path used from two starts and between all nodes.
    assert.equal(answer('SELECT ?s { ?s :p+ :a . :x :p+ ?s . ?s :p+ ?s }', { data }).length, 3);
  },

  'a subquery joins its repeated and unbound rows, and is found once'() {
    assert.deepEqual(answer('SELECT ?s ?n { ?s :p ?v { SELECT ?v (COUNT(?x) AS ?n) { ?x :p ?v } GROUP BY ?v } }'),
      ['<http://example/a>\t1', '<http://example/b>\t2', '<http://example/c>\t2']);
    assert.deepEqual(answer('SELECT ?s ?v { ?s :q ?q { SELECT ?v { ?x :p ?v } } }').length, 6);
    // An unbound value of the subquery is compatible with every other.
    assert.deepEqual(answer('SELECT ?s ?q { ?s :p 1 { SELECT ?q { ?x :p ?v OPTIONAL { ?x :q ?q } } } }'), ['<http://example/a>\t', '<http://example/a>\t"x"', '<http://example/a>\t"y"@en']);
  },

  'patterns joined in another order keep SELECT *, and MINUS keeps its filters to itself'() {
    const data = `${P}:a :p :b ; :v 1 . :b :p :c ; :v 2 . :c :p :a ; :v 3 .`;
    const compiled = loadSparql(`${P}SELECT * { ?s :p ?o . ?x :v ?w . FILTER(?w > 1) ?o :p ?x }`, { data: parseRdf(data, { format: 'turtle', scope: 'data' }).quads });
    assert.deepEqual(sparqlResult(compiled.query, run(compiled.nativeProgram)).names, ['s', 'o', 'x', 'w']);
    assert.equal(answer('SELECT * { ?s :p ?o . ?x :v ?w . FILTER(?w > 1) ?o :p ?x }', { data }).length, 2);
    // ?v has no value inside MINUS, so its filter is an error and removes nothing.
    assert.equal(answer('SELECT ?s { ?s :v ?v MINUS { ?s :p ?o FILTER(?v > 1) } }', { data }).length, 3);
    assert.equal(answer('SELECT ?s { ?s :v ?v MINUS { ?s :v ?v FILTER(?v > 1) } }', { data }).length, 1);
    assert.equal(answer('SELECT ?s { ?s :v ?v MINUS { ?s :p ?o { ?o :p ?z FILTER(BOUND(?v)) } } }', { data }).length, 3);
  },

  'ORDER BY keeps rows with NaN, after the other numbers'() {
    const data = `${P}PREFIX x: <http://www.w3.org/2001/XMLSchema#>\n:a :v 3 . :b :v "NaN"^^x:double . :c :v 1 . :d :v "INF"^^x:double .`;
    const values = (order) => answer(`SELECT ?s { ?s :v ?v } ORDER BY ${order}`, { data, ordered: true }).map((row) => row.at(-2)).join('');
    assert.equal(values('?v'), 'cadb');
    assert.equal(values('DESC(?v)'), 'bdac');
  },

  'DISTINCT and GROUP BY keep 0.0 and -0.0 apart'() {
    const data = `${P}:a :v 0.0e0 . :b :v -0.0e0 . :c :v 0.0e0 . :d :v -0.0e0 .`;
    assert.equal(answer('SELECT DISTINCT ?v { ?s :v ?v }', { data }).length, 2);
    assert.deepEqual(answer('SELECT (COUNT(*) AS ?n) { ?s :v ?v } GROUP BY ?v', { data }), ['2', '2']);
  },

  'SPARQL CDT lists and maps: functions, comparison, FOLD and UNFOLD, with checked proofs'() {
    const C = 'PREFIX cdt: <http://w3id.org/awslabs/neptune/SPARQL-CDTs/>\n';
    const list = '"[1, \'two\', <http://example/a>, null, [3, {4: 5}]]"^^cdt:List';
    assert.deepEqual(answer(`${C}SELECT (cdt:size(${list}) AS ?n) (cdt:get(${list}, 2) AS ?g) (cdt:head(cdt:tail(${list})) AS ?h) {}`), ['5\t"two"\t"two"']);
    // null is no value: getting it is an error, and cdt:List keeps an error as null.
    assert.deepEqual(answer(`${C}SELECT (cdt:get(${list}, 4) AS ?x) (STR(cdt:List(1, ?unbound)) AS ?l) {}`), ['\t"[1, null]"']);
    assert.deepEqual(answer(`${C}ASK { FILTER("[1, 2]"^^cdt:List = "[ 1 , 2.0 ]"^^cdt:List && "[1, 1, 2]"^^cdt:List < "[1, 2]"^^cdt:List) }`, { format: 'sparql' }).includes('true'), true);
    assert.deepEqual(answer(`${C}SELECT (STR(cdt:put(cdt:remove("{1: 'a', 2: 'b'}"^^cdt:Map, 1), 3)) AS ?m) {}`), ['"{2: \\"b\\", 3: null}"']);
    // FOLD orders its own rows; UNFOLD gives each element and its position.
    const fold = `${C}SELECT ?x ?i { { SELECT (FOLD(?v ORDER BY DESC(?v)) AS ?l) { ?s :p ?v } } UNFOLD(?l AS ?x, ?i) }`;
    assert.deepEqual(answer(fold), ['1\t3', '2\t1', '2\t2']);
    assert.deepEqual(answer(`${C}SELECT (STR(FOLD(?s, ?v)) AS ?m) { ?s :p ?v }`), ['"{<http://example/a>: 1, <http://example/b>: 2, <http://example/c>: 2}"']);
    const compiled = loadSparql(P + fold, { data: parseRdf(DATA, { format: 'turtle', scope: 'data' }).quads });
    const result = run(compiled.nativeProgram, { proof: true });
    assert.equal(checkProof(compiled.nativeProgram, result.proof).valid, true);
    // A query without lists or maps leaves their rules out; ORDER BY only
    // names the order they would define.
    assert.ok(!loadSparql(`${P}SELECT ?v { ?s :p ?v } ORDER BY ?v`).program.includes('cdt_list_value'));
  },

  'a blank node of a CDT literal is the document node of its label, and keeps one label in output'() {
    const data = '@prefix : <http://example/> . _:b :list "[_:b, 42]"^^<http://w3id.org/awslabs/neptune/SPARQL-CDTs/List> .';
    const C = 'PREFIX cdt: <http://w3id.org/awslabs/neptune/SPARQL-CDTs/>\n';
    assert.deepEqual(answer(`${C}SELECT ?same { ?b :list ?l BIND(SAMETERM(?b, cdt:get(?l, 1)) AS ?same) }`, { data }), ['"true"^^<http://www.w3.org/2001/XMLSchema#boolean>']);
    assert.deepEqual(answer(`${C}SELECT ?b ?l { ?b :list ?l }`, { data }), ['_:b\t"[_:b, 42]"^^<http://w3id.org/awslabs/neptune/SPARQL-CDTs/List>']);
    const constructed = answer(`${C}CONSTRUCT { ?b :list ?l } { BIND(BNODE() AS ?b) BIND(cdt:List(?b) AS ?l) }`, { format: 'turtle' });
    assert.match(constructed, /^(_:\S+) <http:\/\/example\/list> "\[\1\]"\^\^<http:\/\/w3id\.org\/awslabs\/neptune\/SPARQL-CDTs\/List> \.$/m);
  },
};
