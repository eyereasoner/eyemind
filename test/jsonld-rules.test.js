import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { assert, cli, proven } from './helpers.js';
import { isomorphic } from './helpers.js';
import { checkProof, loadText, readTerm, run } from '../src/index.js';
import { defaultFormat, loadInputs, writeConclusions } from '../src/formats.js';
import { parseRdf, rdfDocument, writeRdf } from '../src/rdf.js';
import { explainLsJson } from '../src/ls-jsonld-explain.js';
import { LS_JSONLD_CONTEXT, LS_JSONLD_CONTEXT_URL, compileJsonLdRules, writeJsonLdRules } from '../src/jsonld-rules.js';
import { loadSources } from '../src/lang.js';
import { write } from '../src/writer.js';

const LS_JSONLD = 'https://eyereasoner.github.io/eyemind/logic-script#';
const XSD = 'http://www.w3.org/2001/XMLSchema#';
const EX = 'https://example.org/';
const context = [LS_JSONLD_CONTEXT_URL, { ex: EX, link: { '@id': 'ex:link', '@type': '@id' } }];
const program = (...statements) => JSON.stringify({ '@context': context, '@type': 'Program', statements });
const ref = (id) => ({ '@id': id });
const rule = (body, then) => ({ '@type': 'Rule', ...body, then });
const ask = (body, then) => ({ '@type': 'Query', ...body, then });
const call = (name, ...args) => ({ call: name, args });
const fact = (...then) => ({ '@type': 'Fact', then });
const dataset = (text, format = 'json-ld') => rdfDocument(parseRdf(text, { format }).quads).split('\n').sort();
const load = (text) => loadInputs([[text, 'rules.jsonld']]);

export const tests = {
  'unused clauses of a file read through RDF give their statement numbers'() {
    const text = program(
      fact({ '@id': 'ex:a', 'ex:p': ref('ex:b') }, { '@id': 'ex:c', 'ex:q': ref('ex:d') }),
      rule({ if: { '@id': 'var:x', 'ex:p': ref('var:y') } }, { '@id': 'var:x', 'ex:r': ref('var:y') }),
      fact({ '@id': 'ex:e', 'ex:q': ref('ex:f') }),
    );
    const lines = cli(['--unused'], text).stdout.trim().split('\n');
    assert.deepEqual(lines.map((line) => line.match(/^unused\(line\((\d+)\)/)[1]), ['1', '3']);
  },

  'var:x and var:V_x are two variables in both readers, and survive an export'() {
    const pair = [ref('var:x'), ref('var:V_x'), ref('var:X')];
    const text = program(fact(call('p', 1, 2, 3)), ask({ and: [call('p', ...pair)] }, call('r', ...pair)));
    const direct = JSON.stringify({ ...JSON.parse(text), '@context': LS_JSONLD_CONTEXT_URL });
    for (const source of [text, direct]) assert.deepEqual(proven(load(source).program).answers, ['ls_result(r(1, 2, 3))']);
    const rules = program(fact(call('p', 1, 2, 3)), rule({ and: [call('p', ...pair)] }, call('r', ...pair)));
    const exported = cli(['--program', '--to', 'ls-jsonld'], rules).stdout;
    assert.match(exported, /"var:x".*"var:V_x".*"var:X"/);
    assert.deepEqual(proven(load(exported).program).answers, ['r(1, 2, 3)']);
  },

  // LS-SPEC 22: the query's answer is left out, and 'false' is a logical conclusion.
  'a halted run writes its derived facts and false as RDF, not the answers of its queries'() {
    const body = { if: { '@id': 'var:x', 'ex:q': ref('var:y') } };
    const result = cli(['--to', 'n-quads'], program(
      fact({ '@id': 'ex:a', 'ex:p': ref('ex:b') }),
      rule({ if: { '@id': 'var:x', 'ex:p': ref('var:y') } }, { '@id': 'var:x', 'ex:q': ref('var:y') }),
      ask(body, { '@id': 'var:x', 'ex:answer': ref('var:y') }),
      { '@type': 'Contradiction', ...body },
    ));
    assert.equal(result.code, 65, result.stderr);
    const expected = `<${EX}a> <${EX}q> <${EX}b> .
_:c <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <${LS_JSONLD}Answer> .
_:c <${LS_JSONLD}term> "'false'" .`;
    assert.ok(isomorphic(parseRdf(result.stdout, { format: 'n-quads' }).quads, parseRdf(expected, { format: 'n-quads' }).quads), result.stdout);
  },

  'LS in JSON-LD reads policy annotations only from programs and explains the checked decision'() {
    const files = ['examples/trusted-reports.jsonld', 'examples/data/trusted-reports.jsonld'];
    const [client, policy] = files.map((name) => [readFileSync(name, 'utf8'), name]);
    const data = ['PREFIX ex: <https://example.org/rail/> ex:reopening ex:accepts ex:traveller .', 'extra.ttl'];
    const loaded = loadInputs([client, data, policy]);
    const result = proven(loaded.program);
    assert.deepEqual(result.answers, ["result_rdf(iri('https://example.org/rail/North'), iri('http://www.w3.org/ns/prov#wasDerivedFrom'), iri('https://example.org/rail/notice'), 'default_graph')"]);
    assert.ok(checkProof(loadText(loaded.text), result.proof).valid);
    const explanation = explainLsJson(loaded, result.proof);
    assert.match(explanation, /Query .*publish> .*statement 2/);
    assert.match(explanation, /Rule .*reopening> .*statement 1/);
    assert.match(explanation, /accepts> .*dispatcher> in program .*policy>/);
    assert.match(explanation, /quote \{ .*North> .*Open>/);
    assert.doesNotMatch(explanation, /South|traveller/);
    assert.throws(() => explainLsJson(loaded, result.proof.replace('rail/North', 'rail/South')), /invalid proof/);
    const changed = loadInputs([[policy[0].replace('ex:dispatcher', 'ex:traveller'), policy[1]], client]);
    assert.match(proven(changed.program).answers.join(''), /rail\/South.*rail\/post/);
    assert.equal(checkProof(changed.program, result.proof).valid, false);
    assert.throws(() => loadInputs([client, data]), /requires exactly one Logic Script file declaring .*policy>, found 0/);
    assert.throws(() => loadInputs([client, policy, [policy[0], 'other.jsonld']]), /found 2/);
    assert.throws(() => load(client[0].replace('{ "@id": "ex:policy" }', '42')), /needs a program IRI/);
    assert.match(cli(['--explain', ...files]).stdout, /because .*wasAttributedTo> .*dispatcher>/);
  },

  'LS in JSON-LD source goals join unnamed nodes and keep source syntax out of the working graph'() {
    const x = ref('var:x'), s = ref('var:s'), p = ref('var:p');
    const data = program(fact({ '@id': 'ex:a', link: 'ex:b' }), ask({ and: [
      call('ls_statement', p, 1, s, ref('ls:Fact')),
      call('ls_source', p, s, ref('ls:then'), x, 'default_graph'),
      call('ls_source', p, ref('ex:a'), ref('ex:link'), ref('ex:b'), x),
    ] }, call('found')), ask({ if: { '@id': 'var:s', '@type': 'ls:Program' } }, call('leak')));
    const loaded = load(data);
    assert.deepEqual(proven(loaded.program).answers, ["ls_result('found')"]);
    assert.throws(() => load(program(fact(call('ls_source', p, s, x, x, x)))), /read-only/);
    const forged = call('and', call('ls_source', p, s, x, x, x), call('other'));
    assert.throws(() => load(program(rule({ and: [call('true')] }, forged))), /read-only/);
    assert.throws(() => load(program({ '@type': 'Tabled', call: 'ls_source', arity: 5 })), /read-only/);
    assert.doesNotMatch(load(program(fact(call('ordinary')))).text, /ls_source|ls_statement/);
  },

  'LS in JSON-LD explains recursive answers, shared premises and empty results'() {
    const result = cli(['--explain', 'examples/family-recursion.jsonld', 'examples/data/family-recursion.jsonld']);
    assert.equal(result.code, 0, result.stderr);
    assert.match(result.stdout, /BackwardRule .*statement 2/);
    assert.match(result.stdout, /because of \[\d+\]/);
    const empty = load(program(ask({ and: [call('missing')] }, call('none'))));
    assert.equal(explainLsJson(empty, proven(empty.program).proof), 'No answers.\n');
  },

  'Logic Script match graphs of node objects, bind graph variables to named graphs, and project without asserting query results'() {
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
    const loaded = loadInputs([[rules, 'rules.jsonld'], [data, 'data.trig'], [queries, 'query.jsonld']]);
    const result = proven(loaded.program);
    const format = defaultFormat(loaded.kind);
    assert.equal(format, 'json-ld');
    const expected = `PREFIX ex: <${EX}>
      ex:a ex:translated true .
      ex:input { ex:a ex:name "B" . }
    `;
    assert.deepEqual(dataset(writeConclusions(loaded, result, { format })), dataset(expected, 'trig'));
    assert.ok(checkProof(loadText(loaded.text), result.proof).valid);
    const inferred = loadInputs([[rules, 'rules.jsonld'], [data, 'data.trig']]);
    const all = writeConclusions(inferred, run(inferred.program), { format: 'n-quads', all: true });
    assert.match(all, /^_:\S+ <https:\/\/example.org\/reverse> <https:\/\/example.org\/a> \./m);
    assert.match(all, /^<https:\/\/example.org\/a> <https:\/\/example.org\/value> "chat"@fr \./m);
    assert.doesNotMatch(all, /^"chat"@fr/m);
  },

  'Logic Script read the bundled context, any equivalent expansion, and a .jsonld file of type Program'() {
    assert.deepEqual(JSON.parse(readFileSync('logic-script.jsonld', 'utf8')), LS_JSONLD_CONTEXT);
    const text = program(rule({ if: { '@id': 'var:s', 'ex:p': 42 } }, { '@id': 'var:s', 'ex:q': 42 }));
    const expanded = writeRdf(parseRdf(text, { format: 'json-ld', loadDocument: () => ({ document: LS_JSONLD_CONTEXT }) }).quads, { format: 'json-ld' });
    const data = [`<${EX}x> <${EX}p> 42 .`, 'data.ttl'];
    const compact = loadInputs([[text, 'rules.jsonld'], data]);
    const equivalent = loadInputs([[expanded, 'rules.jsonld'], data]);
    const result = proven(compact.program);
    assert.deepEqual(result.answers, [`rdf(iri('${EX}x'), iri('${EX}q'), 42, 'default_graph')`]);
    assert.ok(checkProof(equivalent.program, result.proof).valid);
    const expandedJsonLd = loadInputs([[expanded, 'rules.jsonld'], data]);
    assert.ok(checkProof(expandedJsonLd.program, result.proof).valid);
    assert.doesNotMatch(compact.text, /ls_subject|ls_resource|is_ground/);
    // As .jsonld the same document is a program too: its top object is of
    // type Program, and its published context is supplied without a host
    // that could retrieve it.
    const asJsonLd = loadInputs([[text, 'rules.jsonld'], data]);
    assert.equal(asJsonLd.text, compact.text.replaceAll('rules.jsonld', 'rules.jsonld'));
  },

  'Logic Script reject unsafe heads, misplaced calls and blank nodes, and the retired quad nodes'() {
    const triple = { '@id': 'var:s', 'ex:p': ref('var:o') };
    assert.throws(() => load(program(ask({ if: triple }, { '@id': 'var:unbound', 'ex:p': 1 }))), /rules\.jsonld: statement 1 then uses unbound variable unbound/);
    assert.throws(() => load(program(rule({ if: triple }, { '@id': 'var:s', 'var:unbound': 1 }))), /cannot use a new node as a predicate/);
    assert.throws(() => load(program(rule({}, triple))), /statement 1 needs a premise in if or and/);
    assert.throws(() => load(program(rule({ if: [triple, call('q', ref('var:s'))] }, triple))), /puts a call in a graph pattern; list calls in and/);
    assert.throws(() => load(program(rule({ if: { '@id': '_:x', 'ex:p': ref('var:o') } }, { '@id': '_:x', 'ex:q': ref('var:o') }))),
      /one blank node in a premise and a head/);
    assert.throws(() => load(program(ask({ if: triple }, { '@id': 'var:s', 'ex:q': { 'ex:r': ref('var:o') } }))), /only a forward rule's then makes new nodes/);
    assert.throws(() => load(program(rule({ if: triple }, { '@id': 'var:s', 'ex:q': ref('var:_') }))), /anonymous variable var:_ in a triple head/);
    assert.throws(() => load(JSON.stringify({ '@context': context, '@graph': [
      { '@type': 'Program', statements: [rule({ if: triple }, triple)] },
      { '@id': 'ex:g', '@graph': triple },
    ] })), /a named graph of its own is no pattern/);
    const retired = { '@context': { ls: LS_JSONLD }, '@type': 'ls:Program', 'ls:statements': { '@list': [{ '@type': 'ls:Rule', 'ls:where': { 'ls:subject': 'x' } }] } };
    assert.throws(() => load(JSON.stringify(retired)), /write patterns as JSON-LD graphs in if and then/);
    const cyclic = JSON.stringify({ '@context': context, '@graph': [
      { '@type': 'Program', statements: [{ '@type': 'Rule', 'ls:and': ref('_:cell'), then: triple }] },
      { '@id': '_:cell', 'rdf:first': call('p', ref('var:s'), ref('var:o')), 'rdf:rest': ref('_:cell') },
    ] });
    assert.throws(() => load(cyclic), /and has a cyclic RDF list/);
    assert.throws(() => load('{'), /JSON is malformed/);
    assert.throws(() => load(program({ '@type': 'Tabled', call: 'ls_pattern1', arity: 1 })), /reserved predicate name ls_pattern1/);
    assert.throws(() => load(program(rule({ if: triple }, call('rdf_add', 1, 2, 3)))), /cannot use an RDF function as a head/);
    assert.throws(() => loadInputs([[program(rule({ if: triple }, triple)), 'rules.jsonld'], ['', 'rules.n3']]), /a Logic Script file cannot be combined with a different rule language in one run/);
  },

  'Logic Script table a backward cycle and collect only the reachable answers'() {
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
    assert.deepEqual(result.answers, ["ls_result(open_stops(['a', 'b']))"]);
    assert.ok(checkProof(loadText(loaded.text), result.proof).valid);
    assert.match(writeConclusions(loaded, result, { format: 'json-ld' }), /open_stops\(\['a', 'b'\]\)/);
    assert.equal(checkProof(loaded.program, result.proof.replace("['a', 'b']", "['a', 'c']")).valid, false);
  },

  'Logic Script make one new node per firing for a node object without an @id'() {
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

  'Logic Script keep blank nodes local in a graph goal, under negation and in a collection'() {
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
    const loaded = loadInputs([[text, 'rules.jsonld'], data]);
    const result = proven(loaded.program);
    const expected = `PREFIX ex: <${EX}>
      ex:gear ex:unstocked true ; ex:total 0 . ex:bolt ex:total 160 . ex:nut ex:total 5 .`;
    assert.deepEqual(dataset(writeConclusions(loaded, result, { format: 'json-ld' })), dataset(expected, 'turtle'));
    assert.ok(checkProof(loadText(loaded.text), result.proof).valid);
  },

  'Logic Script preserve exact LS numbers and use predicate names as data'() {
    const n = ref('var:n');
    const integer = { '@value': '9007199254740993', '@type': `${XSD}integer` };
    const signedZero = { '@value': '-0', '@type': 'Float' };
    const text = program(fact(call('fact', integer, signedZero)), ask({ and: [call('fact', n, signedZero)] }, call('total', n, signedZero)));
    const loaded = load(text);
    const result = proven(loaded.program);
    assert.deepEqual(result.answers, ['ls_result(total(9007199254740993, -0.0))']);
    assert.ok(checkProof(loadText(loaded.text), result.proof).valid);
  },

  'Logic Script report contradictions'() {
    const text = program(fact(call('open', 'a'), call('closed', 'a')),
      { '@type': 'Contradiction', and: [call('open', ref('var:x')), call('closed', ref('var:x'))] });
    const loaded = load(text);
    const result = proven(loaded.program);
    assert.equal(result.haltCode, 65);
    assert.match(writeConclusions(loaded, result, { format: 'json-ld' }), /'false'/);
  },

  'Logic Script call disjunction and exact arithmetic, and skip invalid RDF bindings'() {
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
      'ls_result(product(10))', 'ls_result(product(15))',
    ]);
    const output = writeConclusions(loaded, result, { format: 'json-ld' });
    assert.match(output, /product\(15\)/);
    assert.match(output, /"@value": "0\.3"/);
  },

  'Logic Script can match the head and tail of a logical list'() {
    const [head, tail] = ['head', 'tail'].map((name) => ref(`var:${name}`));
    const text = program(fact(call('digits', { list: [0, 1, 2] })),
      ask({ and: [call('digits', { list: [head], tail })] }, call('split', head, tail)));
    assert.deepEqual(proven(load(text).program).answers, ['ls_result(split(0, [1, 2]))']);
  },

  'Logic Script keep ordinary three-argument relations as logical answers'() {
    const text = program(fact(call('seed')), rule({ and: [call('seed')] }, call('result', 1, 2, 3)));
    const loaded = load(text);
    const output = writeConclusions(loaded, proven(loaded.program), { format: 'json-ld' });
    assert.deepEqual(JSON.parse(output)[0][`${LS_JSONLD}term`], [{ '@value': 'result(1, 2, 3)' }]);
  },

  'Logic Script ports agree with the running Notation3 and SPARQL RL examples'() {
    for (const [name, original, data] of [
      ['family-recursion', 'n3'], ['inventory', 'srl', true], ['orders', 'srl', true],
      ['property-paths', 'srl', true], ['good-cobbler', 'srl', true],
    ]) {
      const inputs = [`examples/${name}.jsonld`, `examples/data/${name}.jsonld`];
      const translated = cli(data ? ['--all', ...inputs] : inputs);
      const native = cli([`examples/${name}-${original}.${original}`]);
      assert.equal(translated.code, 0, translated.stderr);
      assert.equal(native.code, 0, native.stderr);
      const left = parseRdf(translated.stdout, { format: 'json-ld' });
      const right = parseRdf(native.stdout, { format: 'turtle' });
      assert.ok(isomorphic(left.quads, right.quads), name);
    }
    // Graph terms and unquoting: the same triples, a graph term among them.
    const conclusions = (args, pattern) => cli(['--to', 'eyemind', ...args]).stdout.split('\n')
      .filter((line) => line.startsWith('rdf(')).map((line) => line.replace(pattern, ')')).sort();
    const quoted = conclusions(['examples/graph-terms.jsonld'], /, 'default_graph'\)$/);
    assert.equal(quoted.length, 7);
    assert.deepEqual(quoted, conclusions(['examples/graph-terms-n3.n3'], /\)$/));
  },

  'Logic Script give logical heads the LS rules: witnesses, unbound and anonymous variables, restricted rules'() {
    const [x, y] = ['x', 'y'].map((name) => ref(`var:${name}`));
    const text = program(
      fact(call('person', 'ann'), call('person', 'bob'), call('parent', 'bob', 'ann'), call('same', x, x)),
      rule({ and: [call('person', x)] }, call('parent', x, y)),
      { '@type': 'RestrictedRule', and: [call('person', x)], then: call('mother', x, ref('_:m')) },
      { '@type': 'BackwardRule', and: [call('person', x)], then: call('tagged', x, ref('var:_1')) },
      ask({ and: [call('parent', x, y), call('not', call('same', x, ref('var:_1')))] }, call('found', x)),
      ask({ and: [call('same', 1, y)] }, call('same', y)),
      ask({ and: [call('tagged', 'ann', y)] }, call('tag', y)),
    );
    const loaded = load(text);
    const result = proven(loaded.program);
    assert.ok(result.answers.includes('ls_result(same(1))'));
    assert.ok(result.answers.includes('ls_result(tag(A))'));
    assert.ok(!result.answers.some((answer) => answer.startsWith('ls_result(found(')));
    assert.match(loaded.text, /^restricted\(/m);
    assert.ok(checkProof(loadText(loaded.text), result.proof).valid);
  },

  'a call to rdf/4 states generalized quads, which make every triple head check its terms'() {
    const text = program(
      fact(call('rdf', { '@value': '1.0', '@type': `${XSD}decimal` }, ref('ex:p'), ref('ex:o'), 'default_graph')),
      rule({ and: [call('rdf', ref('var:s'), ref('ex:p'), ref('var:o'), 'default_graph')] },
        call('rdf', ref('var:o'), ref('ex:q'), ref('var:s'), 'default_graph')),
      ask({ if: { '@id': 'var:s', 'ex:p': ref('var:o') } }, { '@id': 'var:s', 'ex:r': ref('var:o') }),
      ask({ if: { '@id': 'var:o', 'ex:q': ref('var:s') } }, { '@id': 'var:o', 'ex:r': ref('var:s') }),
    );
    const loaded = load(text);
    const result = proven(loaded.program);
    assert.deepEqual(result.answers, [`result_rdf(iri('${EX}o'), iri('${EX}r'), literal('1.0', datatype('${XSD}decimal')), 'default_graph')`]);
    assert.match(loaded.text, /ls_subject\(V_s\)/);
  },

  'supported Logic Script clauses round-trip through Logic Script'() {
    const source = `fact(edge('a', 'b'), edge('b', 'c'), big(9007199254740993), half(float(0.5)), iri_of(iri('rdf:type')))
tabled('path', 2)
implied_by(path(X, Y), edge(X, Y))
implied_by(path(X, Y), [path(X, Z), edge(Z, Y)])
implies([edge(X, _), not(edge(_1, X))], root(X, W))
restricted(root(X, _), labelled(X, L))
query(path('a', Y), big(N), half(H), iri_of(I))
query(root(R, _))
contradiction(edge(X, X))`;
    const original = loadText(source);
    const lsJson = writeJsonLdRules(original.sources);
    assert.match(lsJson, /^ {4}\{"@type":"Tabled","call":"path","arity":2\},$/m);
    const emulated = loadInputs([[lsJson, 'emulated.jsonld']]);
    const result = proven(emulated.program);
    const plain = (answer) => answer.replace(/^ls_result\((.*)\)$/, '$1').replace(/skolem\([^[]*/g, 'skolem(');
    assert.deepEqual(result.answers.map(plain).sort(), run(original).answers.map(plain).sort());
    assert.ok(checkProof(loadText(emulated.text), result.proof).valid);
    const written = cli(['--program', '--to', 'ls-jsonld', 'test/programs/socrates.jsonld']);
    assert.equal(written.code, 0, written.stderr);
    assert.deepEqual(cli(['--to', 'ls-jsonld', 'test/programs/socrates.jsonld']).stderr, 'eyemind: --to ls-jsonld writes a program, a proof or a check report as Logic Script; use it with --program, --proof, --prove-and-check or --check-proof\n');
  },

  'LS in JSON-LD export preserves empty programs and the fact order observed by once'() {
    const empty = writeJsonLdRules(loadText('fact()').sources);
    assert.deepEqual(run(load(empty).program).answers, []);
    const ordered = loadText("fact(p('second'), p('first'))\nquery(once(p(X)))");
    const exported = load(writeJsonLdRules(ordered.sources));
    assert.deepEqual(run(exported.program).answers, ["once(p('second'))"]);
    assert.throws(() => writeJsonLdRules(loadText('fact(rdf_add(1, 2, 3))').sources),
      /cannot export rdf_add to Logic Script: that name denotes a LS in JSON-LD RDF function/);
  },

  'LS in JSON-LD graph order is the same in compact and reordered inputs, including companion data'() {
    const first = ask({ and: [call('once', { '@graph': { '@id': 'ex:root', link: 'var:x' } })] }, call('selected', ref('var:x')));
    const document = (links) => program(fact({ '@id': 'ex:root', link: links }), first);
    const compact = load(document(['ex:c', 'ex:b']));
    const reordered = load(document(['ex:b', 'ex:c']));
    assert.equal(compact.text, reordered.text);
    assert.deepEqual(proven(compact.program).answers, [`ls_result(selected(iri('${EX}b')))`]);

    const input = (links) => loadInputs([[program(first), 'rules.jsonld'], [`PREFIX ex: <${EX}> ex:root ex:link ${links} .`, 'data.ttl']]);
    const companion = input('ex:c, ex:b');
    assert.equal(companion.text, input('ex:b, ex:c').text);
    assert.deepEqual(proven(companion.program).answers, [`ls_result(selected(iri('${EX}b')))`]);
  },

  'LS in JSON-LD quotes constructed with bindings have the same term and checked join as ground quotes'() {
    const puts = (subject, person, dishes) => ({ '@id': subject, 'ex:says': { quote: { '@id': person, 'ex:likes': dishes.map(ref) } } });
    const text = program(
      fact(puts('ex:alice', '_:person', ['ex:tea', 'ex:toast'])),
      fact({ '@id': 'ex:bob', link: 'ex:toast' }),
      rule({ if: { '@id': 'ex:bob', link: 'var:dish' } }, puts('ex:bob', '_:who', ['var:dish', 'ex:tea'])),
      ask({ if: ['ex:alice', 'ex:bob'].map((subject) => ({ '@id': subject, 'ex:says': ref('var:claim') })) }, call('same')),
    );
    const loaded = load(text);
    const result = proven(loaded.program);
    assert.deepEqual(result.answers, ["ls_result('same')"]);
    assert.ok(checkProof(loadText(loaded.text), result.proof).valid);
    assert.equal(checkProof(loaded.program, result.proof.replace("ls_result('same')", "ls_result('different')")).valid, false);
  },

  'LS in JSON-LD quotes in named graphs and call arguments keep their own blank nodes across scopes'() {
    const named = (graph) => ({ '@id': 'ex:g', graph });
    const claim = (id) => ({ '@id': 'ex:bob', 'ex:says': { quote: { '@id': id, link: 'ex:tea' } } });
    const other = { '@id': '_:n', link: 'ex:coffee' };
    const text = program(
      fact(named(claim('_:n')), claim('_:m')),
      fact(named(other), other),
      ask({ if: named(claim('_:who')) }, call('quoted')),
      ask({ if: other, and: [call('not', { '@graph': claim('_:n') })] }, call('missing')),
      ask({ if: { '@id': 'var:_', graph: claim('_:someone') } }, call('anywhere')),
    );
    const loaded = load(text);
    const result = proven(loaded.program);
    assert.deepEqual(result.answers, ["ls_result('quoted')", "ls_result('anywhere')"]);
    assert.ok(checkProof(loadText(loaded.text), result.proof).valid);
  },

  'LS in JSON-LD nested quotes use sets and captured closed graphs have standalone identities'() {
    const says = (who, value) => ({ '@id': who, 'ex:says': value });
    const claim = (name) => ({ quote: { '@id': `_:${name}`, 'ex:likes': ref('ex:tea') } });
    const enclosing = (...claims) => ({ quote: { '@id': 'ex:topic', 'ex:has': claims } });
    const text = program(
      fact(says('ex:alice', enclosing(claim('a'), claim('b')))),
      fact(says('ex:bob', enclosing(claim('c')))),
      fact(says('ex:carol', claim('d'))),
      fact(says('ex:dan', { quote: [{ '@id': '_:shared', 'ex:known': true }, { '@id': 'ex:topic', 'ex:has': claim('shared') }] })),
      ask({ if: [says('ex:alice', ref('var:claim')), says('ex:bob', ref('var:claim'))] }, call('same_set')),
      ask({ if: [says('ex:alice', enclosing(ref('var:part'))), says('ex:carol', ref('var:part'))] }, call('same_part')),
      ask({ if: says('ex:dan', { quote: [{ '@id': '_:matching', 'ex:known': true }, { '@id': 'ex:topic', 'ex:has': ref('var:part') }] }) }, call('open_part')),
    );
    assert.deepEqual(proven(load(text).program).answers, ["ls_result('same_set')", "ls_result('same_part')"]);
  },

  'graph terms match up to isomorphism, keep their own blank nodes, and are written as quote graphs'() {
    const says = { '@id': 'ex:says', '@type': '@id' }, p = { '@id': 'ex:p', '@type': '@id' }, q = { '@id': 'ex:q', '@type': '@id' };
    const local = [LS_JSONLD_CONTEXT_URL, { ex: EX, says, p, q }];
    const doc = (...statements) => JSON.stringify({ '@context': local, '@type': 'Program', statements });
    const nested = (outer, inner, first = true) => {
      const triples = [{ '@id': outer, p: 'ex:c' }, { '@id': 'ex:bob', 'ex:believes': { quote: { '@id': inner, q: 'ex:d' } } }];
      return { quote: first ? triples : triples.reverse() };
    };
    const text = doc(
      fact({ '@id': 'ex:ann', says: nested('_:a', '_:a') }, { '@id': 'ex:cid', says: nested('_:b', '_:b', false) },
        { '@id': 'ex:dan', says: nested('_:e', '_:f') }, { '@id': 'ex:eve', says: { quote: { '@id': 'ex:eve', p: 'ex:c' } } },
        { quote: { '@id': 'ex:x', p: 'ex:y' }, q: 'ex:z' }),
      // One blank node in both graph terms, written in either order.
      rule({ if: { '@id': 'var:s', says: nested('_:u', '_:u') } }, { '@id': 'var:s', '@type': 'ex:Shared' }),
      // Two blank nodes; the same label in another statement is another node.
      rule({ if: { '@id': 'var:s', says: nested('_:u', '_:w') } }, { '@id': 'var:s', '@type': 'ex:Separate' }),
      // A rule variable takes closed values only, never a blank node of the term.
      rule({ if: { '@id': 'var:s', says: { quote: { '@id': 'var:who', p: 'ex:c' } } } }, { '@id': 'var:s', 'ex:names': ref('var:who') }),
      // A whole graph term matches, not a part of it.
      rule({ if: { '@id': 'var:s', says: { quote: { '@id': '_:k', p: 'ex:c' } } } }, { '@id': 'var:s', '@type': 'ex:Single' }),
      rule({ if: { quote: { '@id': 'var:x', p: 'var:y' }, q: 'var:z' } }, { '@id': 'var:x', 'ex:r': ref('var:z') }),
      rule({ if: { '@id': 'var:s', says: { quote: { '@id': 'var:s', p: 'var:o' } } } },
        { '@id': 'var:s', 'ex:repeats': { quote: { '@id': '_:n', p: 'var:o', q: 'var:s' } } }),
    );
    const loaded = load(text);
    const result = proven(loaded.program);
    const short = (answer) => answer.replaceAll(EX, 'ex:').replaceAll('http://www.w3.org/1999/02/22-rdf-syntax-ns#', 'rdf:');
    assert.deepEqual(result.answers.map(short), [
      "rdf(iri('ex:ann'), iri('rdf:type'), iri('ex:Shared'), 'default_graph')",
      "rdf(iri('ex:cid'), iri('rdf:type'), iri('ex:Shared'), 'default_graph')",
      "rdf(iri('ex:dan'), iri('rdf:type'), iri('ex:Separate'), 'default_graph')",
      "rdf(iri('ex:eve'), iri('ex:names'), iri('ex:eve'), 'default_graph')",
      "rdf(iri('ex:x'), iri('ex:r'), iri('ex:z'), 'default_graph')",
      "rdf(iri('ex:eve'), iri('ex:repeats'), graph([rdf(qbnode('c14n2'), iri('ex:p'), iri('ex:c')), rdf(qbnode('c14n2'), iri('ex:q'), iri('ex:eve'))]), 'default_graph')",
    ]);
    assert.ok(checkProof(loadText(loaded.text), result.proof).valid);
    // As RDF, a derived graph term is a node whose quote is a named graph.
    const trig = writeConclusions(loaded, result, { format: 'trig' });
    const expected = `PREFIX ex: <${EX}> PREFIX ls: <${LS_JSONLD}>
      ex:ann a ex:Shared . ex:cid a ex:Shared . ex:dan a ex:Separate . ex:eve ex:names ex:eve . ex:x ex:r ex:z .
      ex:eve ex:repeats _:t . _:t ls:quote _:g . _:g { _:n ex:p ex:c ; ex:q ex:eve . }`;
    assert.ok(isomorphic(parseRdf(trig, { format: 'trig' }).quads, parseRdf(expected, { format: 'trig' }).quads), trig);
    for (const [statement, message] of [
      [rule({ if: { '@id': 'var:s', p: 'var:o' }, and: [call('eq', ref('var:o'), { quote: { '@id': 'ex:a', p: 'ex:b' } })] }, { '@id': 'var:s', q: 'ex:z' }), /matches a graph term in a triple pattern/],
      [fact({ '@id': 'ex:a', p: { quote: { '@id': 'ex:g', graph: { '@id': 'ex:a', p: 'ex:b' } } } }), /a graph term holds triples, not named graphs/],
      [fact({ '@id': 'ex:a', p: { quote: call('f', 1) } }), /a graph term holds triples, not calls/],
      [fact({ quote: { '@id': 'ex:a', p: 'ex:b' } }), /needs a graph term as the subject or object of a triple/],
    ]) {
      assert.throws(() => load(doc(statement)), message);
    }
  },

  'a logical program read directly compiles as its RDF reading does, and states the same clauses'() {
    const v = (name) => ref(`var:${name}`);
    const text = JSON.stringify({ '@context': LS_JSONLD_CONTEXT_URL, '@type': 'Program', comment: 'read directly', statements: [
      { '@type': 'Fact', comment: 'every kind of term', then: call('n', 5, { '@value': '123456789012345678901234', '@type': 'xsd:integer' },
        { '@value': '1.5', '@type': 'Float' }, { '@value': 'x', '@type': 'String' }, ref('http://example.org/a'), { list: [1, v('_')], tail: v('T') }) },
      { '@type': 'Rule', and: [call('n', v('A'), v('B'), v('C'), v('D'), v('E'), v('L'))], then: [call('h2'), call('h1', v('A')), call('h10')] },
      { '@type': 'BackwardRule', and: [call('n', v('x'), v('_'), v('_'), v('_'), v('_'), v('_')), 'true'], then: call('b', v('x')) },
      { '@type': 'Query', and: [call('h1', v('A'))], then: call('h1', v('A')) },
      { '@type': 'Query', and: [call('b', v('X'))], then: call('r', v('X')) },
      { '@type': 'Contradiction', and: [call('b', 6)] },
      { '@type': 'Tabled', call: 'b', arity: 1 },
    ] });
    const options = { filename: 'p.jsonld', base: 'file:///work/p.jsonld' };
    const direct = compileJsonLdRules(text, options), rdf = compileJsonLdRules(text, { ...options, direct: false });
    assert.ok(direct.direct && !rdf.direct);
    assert.equal(direct.render(false), rdf.render(false));
    assert.deepEqual([direct.termQueries, direct.rdfQueries, direct.facts.map((f) => write(f))], [rdf.termQueries, rdf.rdfQueries, rdf.facts.map((f) => write(f))]);
    assert.deepEqual(direct.origins.map((o) => o.index), rdf.origins.map((o) => o.index));
    // A then is a set of graphs: its calls are in the order of their texts.
    assert.ok(direct.render(false).includes("implies([struct('n', A, B, C, D, E, L)], ['h10', 'h2', struct('h1', A)])"));
    const clauses = (sources) => loadSources(sources).sources.map((c) => `${c.kind} ${c.line} ${write(c.head)} ${c.body.map((g) => write(g))}`);
    assert.deepEqual(clauses([[null, 'p.jsonld', direct.stated]]), clauses([[rdf.render(false), 'p.jsonld']]));
    // Graph patterns, and any form it does not know, are left to the RDF reading.
    assert.equal(compileJsonLdRules(program(rule({ if: { '@id': 'var:s', 'ex:p': 1 } }, { '@id': 'var:s', 'ex:q': 1 })), options).direct, undefined);
    assert.equal(compileJsonLdRules(text.replace('"read directly"', '{"@id": "ex:x"}'), options).direct, undefined);
    // Its dataset is still made when the source relations ask for it.
    assert.deepEqual(direct.quads.length, rdf.quads.length);
  },

  'an integer JSON number beyond 2^53 is rejected, and an xsd:integer value keeps every digit'() {
    const square = (n) => `{"@context": "${LS_JSONLD_CONTEXT_URL}", "@type": "Program", "statements": [{"@type": "Query", ` +
      `"and": [{"call": "is", "args": [{"@id": "var:S"}, {"call": "mul", "args": [${n}, ${n}]}]}], "then": {"call": "square", "args": [{"@id": "var:S"}]}}]}`;
    assert.throws(() => load(square('9007199254740993')), /rules\.jsonld: the JSON number 9007199254740992 is an integer beyond 2\^53/);
    assert.throws(() => load(square('-9007199254740992')), /beyond 2\^53/);
    const exact = { '@value': '9007199254740993', '@type': 'xsd:integer' };
    assert.deepEqual(run(load(square(JSON.stringify(exact))).program).answers, ["ls_result(square(81129638414606699710187514626049))"]);
    assert.deepEqual(run(load(square('9007199254740991')).program).answers, ["ls_result(square(81129638414606663681390495662081))"]);
  },

  'FactsFrom reads proofs, check reports and conclusions, as text and as JSON-LD'() {
    const dir = mkdtempSync(join(tmpdir(), 'eyemind-facts-from-'));
    const save = (name, text) => { writeFileSync(join(dir, name), text); return name; };
    const policy = 'test/programs/socrates.jsonld';
    const files = {
      proof: save('proof.js', cli(['--proof', policy]).stdout),
      lsJsonProof: save('proof.jsonld', cli(['--proof', '--to', 'ls-jsonld', policy]).stdout),
      report: save('report.jsonld', cli(['-c', '--to', 'ls-jsonld', policy]).stdout),
      answers: save('answers.jsonld', cli([policy]).stdout),
    };
    const reader = (document, ...statements) => save('reader.jsonld', JSON.stringify({ '@context': LS_JSONLD_CONTEXT_URL, '@type': 'Program',
      statements: [{ '@type': 'FactsFrom', document }, ...statements] }));
    const ask = (goal) => cli(['--goal', goal, join(dir, 'reader.jsonld')]).stdout.split('\n').slice(1).filter(Boolean);
    // A proof's records are proof_record facts, beside its claims.
    for (const proof of [files.proof, files.lsJsonProof]) {
      reader(proof);
      assert.deepEqual(ask("type('socrates', X)"), ["type('socrates', 'mortal')", "type('socrates', 'human')"]);
      assert.equal(ask("proof_record(step(G, By, B, U))").length, 2);
    }
    reader(files.report);
    assert.deepEqual(ask('verdict(V)'), ["verdict('checked')"]);
    reader(files.answers);
    assert.deepEqual(ask('type(S, C)'), ["type('socrates', 'mortal')", "type('socrates', 'human')"]);
    save('other.jsonld', '{"x": 1}');
    reader('other.jsonld');
    assert.match(cli([join(dir, 'reader.jsonld')]).stderr, /expected a JSON-LD proof, check report or the conclusions eyemind writes/);
  },

  'a Logic Script file supplies an output contract of the RDF profiles'() {
    const contract = JSON.stringify({ '@context': [LS_JSONLD_CONTEXT_URL, { ex: EX }], '@type': 'Program', statements: [
      { '@type': 'Query', if: { '@id': 'var:x', '@type': 'ex:B' }, then: { '@id': 'var:x', '@type': 'ex:B' } }] });
    const data = `PREFIX ex: <${EX}> PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#> ex:a a ex:A . ex:A rdfs:subClassOf ex:B . ex:B rdfs:subClassOf ex:C .`;
    const loaded = loadInputs([[data, 'data.ttl'], [contract, 'contract.jsonld']], null, { owl2rl: true });
    const answers = run(loaded.program).answers.join('\n');
    assert.match(answers, /example\.org\/a'\), iri\('http:\/\/www\.w3\.org\/1999\/02\/22-rdf-syntax-ns#type'\), iri\('https:\/\/example\.org\/B'\)/);
    assert.doesNotMatch(answers, /example\.org\/C'/);
    const other = JSON.stringify({ '@context': LS_JSONLD_CONTEXT_URL, '@type': 'Program', statements: [{ '@type': 'Fact', then: call('p', 1) }] });
    assert.throws(() => loadInputs([[data, 'data.ttl'], [other, 'contract.jsonld']], null, { owl2rl: true }), /an output contract states only queries of triple patterns/);
  },

  'the train network returns the same answers in Logic Script and Logical English'() {
    const translated = cli(['examples/train-network.jsonld']);
    const native = cli(['examples/train-network-en.le']);
    assert.equal(translated.code, 0, translated.stderr);
    assert.equal(native.code, 0, native.stderr);
    const answers = JSON.parse(translated.stdout).map((answer) => {
      const term = readTerm(answer[`${LS_JSONLD}term`][0]['@value']);
      const [from, to] = term.args;
      if (term.name === 'reaches') return `${from} reaches ${to}.`;
      assert.equal(term.name, 'unreachable');
      return `${to} is unreachable from ${from}.`;
    });
    const sentences = native.stdout.split('\n').filter((line) => line && !line.startsWith('%'));
    assert.deepEqual(answers.sort(), sentences.sort());
  },
};
