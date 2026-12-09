import { readFileSync } from 'node:fs';
import { assert, cli, proven } from './helpers.js';
import { isomorphic } from './w3c.js';
import { checkProof, loadText, readTerm, run } from '../src/index.js';
import { defaultFormat, loadInputs, writeConclusions } from '../src/formats.js';
import { parseRdf, rdfDocument, writeRdf } from '../src/rdf.js';
import { JRL_CONTEXT, JRL_CONTEXT_URL } from '../src/jsonld-rules.js';

const JRL = 'https://eyereasoner.github.io/eyemind/jsonld-rules#';
const XSD = 'http://www.w3.org/2001/XMLSchema#';
const EX = 'https://example.org/';
const context = [JRL_CONTEXT_URL, { ex: EX, link: { '@id': 'ex:link', '@type': '@id' } }];
const program = (...statements) => JSON.stringify({ '@context': context, '@type': 'Program', statements });
const ref = (id) => ({ '@id': id });
const rule = (body, then) => ({ '@type': 'Rule', ...body, then });
const ask = (body, then) => ({ '@type': 'Query', ...body, then });
const call = (name, ...args) => ({ call: name, args });
const fact = (...then) => ({ '@type': 'Fact', then });
const dataset = (text, format = 'json-ld') => rdfDocument(parseRdf(text, { format }).quads).split('\n').sort();
const load = (text) => loadInputs([[text, 'rules.jrl']]);

export const tests = {
  'JSON-LD Rules match graphs of node objects, bind graph variables to named graphs, and project without asserting query results'() {
    const data = `PREFIX ex: <${EX}>
      ex:a ex:link ex:b, "chat"@fr, [ ex:name "C" ] .
      ex:input { ex:b ex:name "B" . }
    `;
    const rules = program(rule({ if: { '@id': 'var:s', link: 'var:o' } }, [
      { '@id': 'var:o', 'ex:reverse': ref('var:s') },
      { '@id': 'var:s', 'ex:value': ref('var:o') },
    ]));
    const queries = program(
      ask({ if: [{ '@id': 'var:o', 'ex:reverse': ref('var:s') }, { '@id': 'var:g', graph: { '@id': 'var:o', 'var:p': ref('var:name'), 'ex:name': ref('var:name') } }] },
        { '@id': 'var:g', graph: { '@id': 'var:s', 'var:p': ref('var:name') } }),
      ask({ if: { '@id': 'var:s', 'ex:value': { '@value': 'chat', '@language': 'fr' } } }, { '@id': 'var:s', 'ex:translated': true }),
      ask({ if: { '@id': 'var:s', 'ex:translated': true } }, { '@id': 'var:s', 'ex:leaked': true }),
    );
    const loaded = loadInputs([[rules, 'rules.jrl'], [data, 'data.trig'], [queries, 'query.jrl']]);
    const result = proven(loaded.program);
    const format = defaultFormat(loaded.kind);
    assert.equal(format, 'json-ld');
    const expected = `PREFIX ex: <${EX}>
      ex:a ex:translated true .
      ex:input { ex:a ex:name "B" . }
    `;
    assert.deepEqual(dataset(writeConclusions(loaded, result, { format })), dataset(expected, 'trig'));
    assert.ok(checkProof(loadText(loaded.text), result.proof).valid);
    const inferred = loadInputs([[rules, 'rules.jrl'], [data, 'data.trig']]);
    const all = writeConclusions(inferred, run(inferred.program), { format: 'n-quads', all: true });
    assert.match(all, /^_:\S+ <https:\/\/example.org\/reverse> <https:\/\/example.org\/a> \./m);
    assert.match(all, /^<https:\/\/example.org\/a> <https:\/\/example.org\/value> "chat"@fr \./m);
    assert.doesNotMatch(all, /^"chat"@fr/m);
  },

  'JSON-LD Rules read the bundled context, any equivalent expansion, and activate only for .jrl'() {
    assert.deepEqual(JSON.parse(readFileSync('jsonld-rules.jsonld', 'utf8')), JRL_CONTEXT);
    const text = program(rule({ if: { '@id': 'var:s', 'ex:p': 42 } }, { '@id': 'var:s', 'ex:q': 42 }));
    const expanded = writeRdf(parseRdf(text, { format: 'json-ld', loadDocument: () => ({ document: JRL_CONTEXT }) }).quads, { format: 'json-ld' });
    const data = [`<${EX}x> <${EX}p> 42 .`, 'data.ttl'];
    const compact = loadInputs([[text, 'rules.jrl'], data]);
    const equivalent = loadInputs([[expanded, 'rules.jrl'], data]);
    const result = proven(compact.program);
    assert.deepEqual(result.answers, [`rdf(iri('${EX}x'), iri('${EX}q'), 42, 'default_graph')`]);
    assert.ok(checkProof(equivalent.program, result.proof).valid);
    assert.doesNotMatch(compact.text, /jrl_resource|is_ground/);
    assert.throws(() => run(loadInputs([[text, 'data.jsonld'], data]).program), /eyemind reads no remote documents|cannot read the context/);
  },

  'JSON-LD Rules reject unsafe heads, misplaced calls and blank nodes, and the retired quad nodes'() {
    const triple = { '@id': 'var:s', 'ex:p': ref('var:o') };
    assert.throws(() => load(program(rule({ if: triple }, { '@id': 'var:unbound', 'ex:p': 1 }))), /rules\.jrl: statement 1 then uses unbound variable unbound/);
    assert.throws(() => load(program(rule({}, triple))), /statement 1 needs a premise in if or and/);
    assert.throws(() => load(program(rule({ if: [triple, call('q', ref('var:s'))] }, triple))), /puts a call in a graph pattern; list calls in and/);
    assert.throws(() => load(program(rule({ if: { '@id': '_:x', 'ex:p': ref('var:o') } }, { '@id': '_:x', 'ex:q': ref('var:o') }))),
      /one blank node in a premise and a head/);
    assert.throws(() => load(program(ask({ if: triple }, { '@id': 'var:s', 'ex:q': { 'ex:r': ref('var:o') } }))), /only a forward rule's then makes new nodes/);
    assert.throws(() => load(program(rule({ if: triple }, { '@id': 'var:s', 'ex:q': ref('var:_') }))), /anonymous variable var:_ in a head/);
    assert.throws(() => load(program(fact({ '@id': 'ex:a', 'ex:p': ref('var:x') }))), /facts must be ground/);
    assert.throws(() => load(JSON.stringify({ '@context': context, '@graph': [
      { '@type': 'Program', statements: [rule({ if: triple }, triple)] },
      { '@id': 'ex:g', '@graph': triple },
    ] })), /a named graph of its own is no pattern/);
    const retired = { '@context': { jrl: JRL }, '@type': 'jrl:Program', 'jrl:statements': { '@list': [{ '@type': 'jrl:Rule', 'jrl:where': { 'jrl:subject': 'x' } }] } };
    assert.throws(() => load(JSON.stringify(retired)), /write patterns as JSON-LD graphs in if and then/);
    const cyclic = JSON.stringify({ '@context': context, '@graph': [
      { '@type': 'Program', statements: [{ '@type': 'Rule', 'jrl:and': ref('_:cell'), then: triple }] },
      { '@id': '_:cell', 'rdf:first': call('p', ref('var:s'), ref('var:o')), 'rdf:rest': ref('_:cell') },
    ] });
    assert.throws(() => load(cyclic), /and has a cyclic RDF list/);
    assert.throws(() => load('{'), /rules\.jrl:/);
    assert.throws(() => load(program({ '@type': 'Tabled', call: 'rdf', arity: 3 })), /rdf\/4/);
    assert.throws(() => loadInputs([[program(rule({ if: triple }, triple)), 'rules.jrl'], ['', 'rules.n3']]), /takes \.jrl files and RDF data/);
  },

  'JSON-LD Rules table a backward cycle and collect only the reachable answers'() {
    const [x, y, z, reachable] = ['x', 'y', 'z', 'reachable'].map((name) => ref(`var:${name}`));
    const backward = (head, ...and) => ({ '@type': 'BackwardRule', and, then: head });
    const text = program(
      fact(call('edge', 'a', 'b'), call('edge', 'b', 'a'), call('edge', 'b', 'c'), call('closed', 'c')),
      { '@type': 'Tabled', call: 'path', arity: 2 },
      backward(call('path', x, y), call('path', x, z), call('edge', z, y)),
      backward(call('path', x, y), call('edge', x, y)),
      ask({ and: [call('findall_sorted', y, { list: [call('path', 'a', y), call('not', call('closed', y))] }, reachable)] },
        call('open_stops', reachable)),
    );
    const loaded = load(text);
    const result = proven(loaded.program);
    assert.deepEqual(result.answers, ["jrl_result(open_stops(['a', 'b']))"]);
    assert.ok(checkProof(loadText(loaded.text), result.proof).valid);
    assert.match(writeConclusions(loaded, result, { format: 'json-ld' }), /open_stops\(\['a', 'b'\]\)/);
    assert.equal(checkProof(loaded.program, result.proof.replace("['a', 'b']", "['a', 'c']")).valid, false);
  },

  'JSON-LD Rules make one new node per firing for a node object without an @id'() {
    const text = program(
      fact({ '@id': 'ex:a', 'ex:owns': ref('ex:one') }, { '@id': 'ex:b', 'ex:owns': ref('ex:one') }),
      rule({ if: { '@id': 'var:owner', 'ex:owns': ref('var:_') } }, { '@id': 'var:owner', 'ex:invoice': { '@id': '_:invoice', 'ex:owner': ref('var:owner') } }),
      rule({ if: { '@id': 'var:owner', 'ex:invoice': ref('var:invoice') } }, { '@id': 'var:invoice', 'ex:ready': true }),
    );
    const loaded = load(text);
    const result = proven(loaded.program);
    const rdf = parseRdf(writeConclusions(loaded, result, { format: 'json-ld', all: true }), { format: 'json-ld' });
    const values = (property) => rdf.quads.filter(([, p]) => p.args[0] === EX + property);
    const invoices = values('invoice');
    assert.equal(invoices.length, 2);
    assert.notDeepEqual(invoices[0][2], invoices[1][2]);
    for (const [subject, , invoice] of invoices) {
      assert.ok(values('owner').some(([s, , o]) => s.args[1] === invoice.args[1] && o.args[0] === subject.args[0]));
      assert.ok(values('ready').some(([s]) => s.args[1] === invoice.args[1]));
    }
    assert.equal(values('owns').length, 2);
  },

  'JSON-LD Rules keep blank nodes local in a graph goal, under negation and in a collection'() {
    const data = [`PREFIX ex: <${EX}>
      ex:bolt a ex:Product . ex:nut a ex:Product . ex:gear a ex:Product .
      [ ex:product ex:bolt ; ex:quantity 80 ] . [ ex:product ex:bolt ; ex:quantity 80 ] .
      [ ex:product ex:nut ; ex:quantity 5 ] .`, 'stock.ttl'];
    const record = (quantity) => ({ '@graph': { 'ex:product': ref('var:p'), 'ex:quantity': quantity } });
    const text = program(
      ask({ if: { '@id': 'var:p', '@type': 'ex:Product' }, and: [call('not', record(ref('var:_')))] }, { '@id': 'var:p', 'ex:unstocked': true }),
      ask({ if: { '@id': 'var:p', '@type': 'ex:Product' }, and: [
        call('findall', ref('var:q'), record(ref('var:q')), ref('var:qs')), call('rdf_sum', ref('var:qs'), ref('var:sum')),
      ] }, { '@id': 'var:p', 'ex:total': ref('var:sum') }),
    );
    const loaded = loadInputs([[text, 'rules.jrl'], data]);
    const result = proven(loaded.program);
    const expected = `PREFIX ex: <${EX}>
      ex:gear ex:unstocked true ; ex:total 0 . ex:bolt ex:total 160 . ex:nut ex:total 5 .`;
    assert.deepEqual(dataset(writeConclusions(loaded, result, { format: 'json-ld' })), dataset(expected, 'turtle'));
    assert.ok(checkProof(loadText(loaded.text), result.proof).valid);
  },

  'JSON-LD Rules preserve exact LS numbers and use predicate names as data'() {
    const n = ref('var:n');
    const integer = { '@value': '9007199254740993', '@type': `${XSD}integer` };
    const signedZero = { '@value': '-0', '@type': 'Float' };
    const text = program(fact(call('fact', integer, signedZero)), ask({ and: [call('fact', n, signedZero)] }, call('total', n, signedZero)));
    const loaded = load(text);
    const result = proven(loaded.program);
    assert.deepEqual(result.answers, ['jrl_result(total(9007199254740993, -0.0))']);
    assert.ok(checkProof(loadText(loaded.text), result.proof).valid);
  },

  'JSON-LD Rules report contradictions'() {
    const text = program(fact(call('open', 'a'), call('closed', 'a')),
      { '@type': 'Contradiction', and: [call('open', ref('var:x')), call('closed', ref('var:x'))] });
    const loaded = load(text);
    const result = proven(loaded.program);
    assert.equal(result.haltCode, 65);
    assert.match(writeConclusions(loaded, result, { format: 'json-ld' }), /'false'/);
  },

  'JSON-LD Rules call disjunction and exact arithmetic, and skip invalid RDF bindings'() {
    const [n, sum, subject] = ['n', 'sum', 'subject'].map((name) => ref(`var:${name}`));
    const decimal = (lexical) => ({ '@value': lexical, '@type': `${XSD}decimal` });
    const text = program(
      ask({ and: [call('or', call('unify', n, 2), call('unify', n, 3)), call('is', sum, call('mul', n, 5))] }, call('product', sum)),
      ask({ and: [call('rdf_add', decimal('0.1'), decimal('0.2'), sum)] }, { '@id': 'ex:receipt', 'ex:total': sum }),
      ask({ and: [call('unify', subject, call('iri', 42))] }, { '@id': 'var:subject', 'ex:total': 1 }),
    );
    const loaded = load(text);
    const result = proven(loaded.program);
    assert.deepEqual(result.answers, [
      `result_rdf(iri('${EX}receipt'), iri('${EX}total'), literal('0.3', datatype('${XSD}decimal')), 'default_graph')`,
      'jrl_result(product(10))', 'jrl_result(product(15))',
    ]);
    const output = writeConclusions(loaded, result, { format: 'json-ld' });
    assert.match(output, /product\(15\)/);
    assert.match(output, /"@value": "0\.3"/);
  },

  'JSON-LD Rules can match the head and tail of a logical list'() {
    const [head, tail] = ['head', 'tail'].map((name) => ref(`var:${name}`));
    const text = program(fact(call('digits', { list: [0, 1, 2] })),
      ask({ and: [call('digits', { list: [head], tail })] }, call('split', head, tail)));
    assert.deepEqual(proven(load(text).program).answers, ['jrl_result(split(0, [1, 2]))']);
  },

  'JSON-LD Rules keep ordinary three-argument relations as logical answers'() {
    const text = program(fact(call('seed')), rule({ and: [call('seed')] }, call('result', 1, 2, 3)));
    const loaded = load(text);
    const output = writeConclusions(loaded, proven(loaded.program), { format: 'json-ld' });
    assert.deepEqual(JSON.parse(output)[0][`${JRL}term`], [{ '@value': 'result(1, 2, 3)' }]);
  },

  'JSON-LD Rules ports agree with the running Notation3 and SPARQL RL examples'() {
    for (const [name, original, data] of [
      ['family-recursion', 'n3'], ['inventory', 'srl', 'inventory'], ['orders', 'srl', 'orders'],
    ]) {
      const inputs = [`examples/${name}-jrl.jrl`, ...(data ? [`examples/data/${data}-jrl.ttl`] : [])];
      const translated = cli(data ? ['--all', ...inputs] : inputs);
      const native = cli([`examples/${name}-${original}.${original}`]);
      assert.equal(translated.code, 0, translated.stderr);
      assert.equal(native.code, 0, native.stderr);
      const left = parseRdf(translated.stdout, { format: 'json-ld' });
      const right = parseRdf(native.stdout, { format: 'turtle' });
      assert.ok(isomorphic(left.quads, right.quads), name);
    }
  },

  'the train network returns the same answers in JSON-LD Rules and Logical English'() {
    const translated = cli(['examples/train-network-jrl.jrl']);
    const native = cli(['examples/train-network-en.le']);
    assert.equal(translated.code, 0, translated.stderr);
    assert.equal(native.code, 0, native.stderr);
    const answers = JSON.parse(translated.stdout).map((answer) => {
      const term = readTerm(answer[`${JRL}term`][0]['@value']);
      const [from, to] = term.args;
      if (term.name === 'reaches') return `${from} reaches ${to}.`;
      assert.equal(term.name, 'unreachable');
      return `${to} is unreachable from ${from}.`;
    });
    const sentences = native.stdout.split('\n').filter((line) => line && !line.startsWith('%'));
    assert.deepEqual(answers.sort(), sentences.sort());
  },
};
