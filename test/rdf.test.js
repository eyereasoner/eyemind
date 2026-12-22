// RDF 1.2 read into eyemind terms and written back. The test runner evaluates
// the complete W3C manifests separately when it writes the EARL reports.
import { checkRdfSyntax } from '../src/rdf-syntax.js';
import { Struct, write } from '../src/index.js';
import { DEFAULT_GRAPH, jsonLdCompact, jsonLdExpand, jsonLdFlatten, jsonLdFrame, parseRdf, rdfDocument, rdfFormat, writeRdf } from '../src/rdf.js';
import { assert, isomorphic } from './helpers.js';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { manifestCases, MIRROR, RDF_MANIFESTS, W3C_BASE } from './w3c.js';

const terms = (text, format = 'turtle') => parseRdf(text, { format, scope: 'd' }).quads.map((q) => q.map((t) => (t === DEFAULT_GRAPH ? t : write(t))));

export const tests = {
  'the syntax check of nested brackets stays linear, and a reified triple still holds no list'() {
    const nested = (n) => `<urn:a> <urn:b> ${'( '.repeat(n)}1${' )'.repeat(n)} .`;
    const start = performance.now();
    checkRdfSyntax(nested(100000), 'turtle');
    assert.ok(performance.now() - start < 5000);
    checkRdfSyntax('<urn:a> <urn:b> << <urn:a> <urn:b> 1 >> , ( 1 ) .', 'turtle');
    assert.throws(() => checkRdfSyntax('<urn:a> <urn:b> ( << <urn:a> <urn:b> ( 1 ) >> ) .', 'turtle'), /holds no lists/);
  },

  'a VERSION label takes no language tag, so any directive may follow it'() {
    const prefix = '@prefix : <http://e/>.', triple = ':a :b :c.';
    for (const format of ['turtle', 'trig']) {
      const expected = parseRdf(`${prefix} ${triple}`, { format }).quads;
      for (const text of [`VERSION "1.2"\n${prefix}\n${triple}`, `version '1.1'\n${prefix}\n${triple}`, `VERSION "1.2" # label\n${prefix}\n${triple}`,
        `VERSION "1.2" ${prefix} ${triple}`, `VERSION "1.2"${prefix}\n${triple}`, `VERSION "1.2" PREFIX : <http://e/>\n${triple}`,
        `@version "1.2". ${prefix} ${triple}`, 'VERSION "1.2"\n@base <http://e/>.\n<a> <b> <c>.']) {
        assert.deepEqual(parseRdf(text, { format }).quads, expected, `${format}: ${text}`);
      }
      assert.throws(() => parseRdf(`VERSION "1.2"@en\n${prefix}\n${triple}`, { format }), /unknown directive @en/);
      // A literal keeps its tag, whatever its name and the space before it.
      for (const tag of ['@prefix', ' @en', '\n@base']) assert.equal(parseRdf(`${prefix} :a :b "x"${tag}.`, { format }).quads[0][2].args[1].args[0], tag.trim().slice(1));
    }
  },

  'the tests compare datasets up to one renaming of blank nodes, inside triple terms too'() {
    const same = (a, b) => isomorphic(parseRdf(a).quads, parseRdf(b).quads);
    assert.ok(same('_:a <http://e/p> _:b .', '_:x <http://e/p> _:y .'));
    assert.ok(!same('_:a <http://e/p> _:a .', '_:x <http://e/p> _:y .'));
    assert.ok(!same('_:a <http://e/p> _:b . _:b <http://e/p> _:a .', '_:x <http://e/p> _:y . _:y <http://e/p> _:y .'));
    assert.ok(!same('_:a <http://e/p> <http://e/o> . _:b <http://e/p> <http://e/o> .', '_:x <http://e/p> <http://e/o> .'));
    assert.ok(!same('<http://e/s> <http://e/p> <http://e/o> .', '<http://e/s> <http://e/p> <http://e/o2> .'));
    assert.ok(same('<< _:a <http://e/p> <http://e/o> >> <http://e/q> _:a .', '<< _:x <http://e/p> <http://e/o> >> <http://e/q> _:x .'));
    assert.ok(!same('<< _:a <http://e/p> <http://e/o> >> <http://e/q> _:b .', '<< _:x <http://e/p> <http://e/o> >> <http://e/q> _:x .'));
  },

  'language tags and language datatypes are validated in default and named RDF graphs'() {
    const body = (object) => `<http://e/s> <http://e/p> ${object} .`;
    const objects = ['"Hello"@cantbethislong', '"Hello"@en-123456789',
      '"Hello"^^<http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>',
      '"Hello"^^<http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>'];
    for (const format of ['turtle', 'trig', 'n-triples', 'n-quads']) {
      for (const object of objects) assert.throws(() => parseRdf(body(object), { format }), /language tag/);
      assert.equal(parseRdf(body('"Hello"@en-GB'), { format }).quads.length, 1);
      assert.equal(parseRdf(body('"Hello"@ar--rtl'), { format }).quads.length, 1);
    }
    for (const object of objects) assert.throws(() => parseRdf(`<http://e/g> { ${body(object)} }`, { format: 'trig' }), /language tag/);
    assert.throws(() => parseRdf('PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>\n' +
      body('"Hello"^^rdf:langString')), /requires a language tag/);
    assert.equal(parseRdf(body('"Hello"^^<urn:datatype>')).quads.length, 1);
  },

  'a language tag may follow white space, and strings may hold U+FFFE and U+FFFF'() {
    for (const format of ['turtle', 'trig', 'n-triples', 'n-quads']) {
      assert.deepEqual(terms('<http://e/s> <http://e/p> "Alice" @en .', format)[0][2], "literal('Alice', lang('en'))");
      assert.equal(parseRdf('<http://e/s> <http://e/p> "\\uFFFE\uFFFF" .', { format }).quads[0][2].args[0], '\uFFFE\uFFFF');
    }
    assert.throws(() => parseRdf('<http://e/s> <http://e/p> "Alice" @ en .', { format: 'turtle' }));
  },

  'N-Triples and N-Quads are written in canonical form, with the blank node labels given'() {
    const quads = parseRdf('_:x <http://e/p> "tab\\t, bell\\u0007, del\\u007F, \\uFFFF and \\"quotes\\""@EN-gb .', { format: 'n-triples', scope: 'd' }).quads;
    assert.equal(writeRdf(quads, { format: 'n-triples' }), '_:b0 <http://e/p> "tab\\t, bell\\u0007, del\\u007F, \\uFFFF and \\"quotes\\""@en-gb .\n');
    assert.equal(writeRdf(quads, { format: 'n-quads', blankLabel: (t) => t.args[1] }).slice(0, 4), '_:x ');
    // A term a program makes keeps its tag in Turtle; N-Triples lowercases it.
    const made = [[quads[0][0], quads[0][1], new Struct('literal', ['x', new Struct('lang', ['EN-gb'])]), DEFAULT_GRAPH]];
    assert.match(writeRdf(made, { format: 'turtle' }), /"x"@EN-gb \.$/m);
    assert.match(writeRdf(made, { format: 'n-triples' }), /"x"@en-gb \.$/m);
  },

  'turtle maps to iri, bnode, literal and integer terms'() {
    const quads = terms('PREFIX : <http://e/>\n:s :p 42, 007, 1.50, "x"@en-GB, "y"@ar--rtl, true, _:b .');
    assert.deepEqual(quads.map((q) => q[2]), [
      '42', "literal('007', datatype('http://www.w3.org/2001/XMLSchema#integer'))",
      "literal('1.50', datatype('http://www.w3.org/2001/XMLSchema#decimal'))", "literal('x', lang('en-gb'))",
      "literal('y', lang('ar', 'rtl'))", "literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))",
      "bnode('d', 'b')",
    ]);
    assert.deepEqual(quads[0].slice(0, 2), ["iri('http://e/s')", "iri('http://e/p')"]);
    assert.equal(quads[0][3], DEFAULT_GRAPH);
  },

  'reified triples, annotations and named graphs'() {
    const quads = terms('PREFIX : <http://e/>\n:G { :s :p :o ~ :r {| :w 9 |} . << :a :b :c >> :q :z }', 'trig');
    assert.ok(quads.every((q) => q[3] === "iri('http://e/G')"));
    assert.ok(quads.some((q) => q[0] === "iri('http://e/r')" && q[2] === "triple(iri('http://e/s'), iri('http://e/p'), iri('http://e/o'))"));
    assert.ok(quads.some((q) => q[1] === "iri('http://e/w')" && q[2] === '9'));
    assert.equal(quads.filter((q) => q[1] === "iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#reifies')").length, 2);
  },

  'a TriG triple whose object is a triple term is no named graph, whatever its predicate'() {
    const quads = terms('VERSION "1.2"\nPREFIX : <http://e/>\nPREFIX log: <http://www.w3.org/2000/10/swap/log#>\n' +
      ':g log:nameOf <<( :s :p :o )>> .\n:h { :a :b :c }', 'trig');
    assert.deepEqual(quads, [
      ["iri('http://e/g')", "iri('http://www.w3.org/2000/10/swap/log#nameOf')", "triple(iri('http://e/s'), iri('http://e/p'), iri('http://e/o'))", DEFAULT_GRAPH],
      ["iri('http://e/a')", "iri('http://e/b')", "iri('http://e/c')", "iri('http://e/h')"],
    ]);
  },

  'relative IRIs may start with = or -, which are not N3 operators in Turtle'() {
    assert.deepEqual(terms('BASE <http://e/>\n<=a> <-b> <=c> .')[0].slice(0, 3), ["iri('http://e/=a')", "iri('http://e/-b')", "iri('http://e/=c')"]);
  },

  'N3 is not Turtle'() {
    for (const text of ['PREFIX : <http://e/>\n{ :a :b :c } :p :z .', 'PREFIX : <http://e/>\n:a = :b .', ':s :p :o .',
      'PREFIX : <http://e/>\n:x .', 'PREFIX : <http://e/>\n:s :p ?x .', 'PREFIX : <http://e/>\n:s :p "a\\zb" .']) {
      assert.throws(() => parseRdf(text), /turtle:/, text);
    }
  },

  'formats follow file extensions'() {
    assert.deepEqual(['a.ttl', 'b.trig', 'c.nt', 'd.nq', 'e.rdf', 'f.jsonld', 'g.js'].map(rdfFormat),
      ['turtle', 'trig', 'n-triples', 'n-quads', 'rdf-xml', 'json-ld', null]);
  },

  'every W3C evaluation result is written in each RDF format and read back the same, or refused'() {
    const refusals = { turtle: /no named graphs/, 'n-triples': /no named graphs/, 'rdf-xml': /no named graphs|U\+0000|triple term as a subject/, 'json-ld': /no triple terms/,
      jelly: /subject is an IRI or a blank node/ };
    let written = 0;
    for (const manifest of RDF_MANIFESTS) for (const c of manifestCases(manifest)) {
      if (!/Eval/.test(c.type) || /Negative/.test(c.type) || !c.result) continue;
      const path = join(MIRROR, c.result.slice(W3C_BASE.length));
      if (!existsSync(path)) continue;
      const quads = parseRdf(readFileSync(path, 'utf8'), { format: rdfFormat(c.result), base: c.result, scope: 'a' }).quads;
      for (const format of ['turtle', 'trig', 'n-triples', 'n-quads', 'rdf-xml', 'json-ld', 'jelly']) {
        let text;
        try {
          text = writeRdf(quads, { format });
        } catch (error) {
          assert.match(error.message, refusals[format] ?? /^$/, `${format} ${c.id}`);
          continue;
        }
        assert.ok(isomorphic(quads, parseRdf(text, { format, base: c.result, scope: 'b' }).quads), `${format} ${c.id}`);
        written++;
      }
    }
    assert.ok(written > 1000 || written === 0, `${written} datasets written`);
  },

  'TriG reads a subject IRI with # before a graph, and IRIs keep characters beyond U+FFFF'() {
    assert.equal(terms('<http://e/a#x> a <http://e/b> .\n<http://e/g> { <http://e/a> a <http://e/b> . }', 'trig').length, 2);
    assert.equal(terms('<http://e/\u{10000}> <http://e/p> <http://e/o> .', 'n-triples')[0][0], "iri('http://e/\u{10000}')");
  },

  'RDF/XML writes control characters as references, in XML 1.1, and JSON-LD 1.2 contexts are read'() {
    const quads = parseRdf('<http://e/s> <http://e/p> "a\\u0001b" .', { format: 'n-triples', scope: 'd' }).quads;
    const xml = writeRdf(quads, { format: 'rdf-xml' });
    assert.match(xml, /^<\?xml version="1\.1"[\s\S]*a&#x1;b/);
    assert.ok(isomorphic(quads, parseRdf(xml, { format: 'rdf-xml', scope: 'e' }).quads));
    assert.throws(() => writeRdf(parseRdf('<http://e/s> <http://e/p> "x" <http://e/g> .', { format: 'n-quads' }).quads, { format: 'turtle' }), /turtle has no named graphs/);
    assert.equal(parseRdf('{"@context": {"@version": 1.2, "@vocab": "http://e/"}, "@id": "http://e/a", "p": "x"}', { format: 'json-ld' }).quads.length, 1);
    assert.throws(() => parseRdf('{"@context": {"@version": 1.2}}', { format: 'json-ld', processingMode: 'json-ld-1.0' }), /processing mode conflict/);
    assert.throws(() => parseRdf('{"@context": {"@version": 1.2}}', { format: 'json-ld', processingMode: 'json-ld-1.1' }), /processing mode conflict/);
  },

  'N-Triples and N-Quads keep an IRI as written, Turtle resolves it'() {
    const text = '<http://e/a/./b/../c> <http://e/p> <http://e/o> .';
    assert.equal(terms(text, 'n-triples')[0][0], "iri('http://e/a/./b/../c')");
    assert.equal(terms(text, 'n-quads')[0][0], "iri('http://e/a/./b/../c')");
    assert.equal(terms(text)[0][0], "iri('http://e/a/c')");
  },

  'RDF/XML gives the same terms, with typed, language and XML literals, lists and reification'() {
    const quads = terms(`<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:e="http://e/" xml:base="http://e/">
      <e:Thing rdf:about="s" e:name="S" xml:lang="EN-gb">
        <e:age rdf:datatype="http://www.w3.org/2001/XMLSchema#integer">42</e:age>
        <e:note rdf:parseType="Literal"><b xmlns="http://w/">x</b></e:note>
        <e:items rdf:parseType="Collection"><rdf:Description rdf:about="i"/></e:items>
        <e:knows rdf:ID="r" rdf:nodeID="n1"/>
      </e:Thing></rdf:RDF>`, 'rdf-xml');
    const has = (p, o) => assert.ok(quads.some((q) => q[1] === `iri('http://e/${p}')` && q[2] === o), `${p} ${o}`);
    has('name', "literal('S', lang('en-gb'))");
    has('age', '42');
    has('note', `literal('<b xmlns="http://w/">x</b>', datatype('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'))`);
    has('knows', "bnode('d', 'n1')");
    assert.ok(quads.some((q) => q[0] === "iri('http://e/#r')" && q[2] === "iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Statement')"));
    assert.ok(quads.some((q) => q[1] === "iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first')" && q[2] === "iri('http://e/i')"));
    assert.throws(() => parseRdf('<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:li/></rdf:RDF>', { format: 'rdf-xml' }),
      /rdf-xml: rdf:li cannot name a node element/);
  },

  'JSON-LD reads local contexts through the loader and reports errors by their code'() {
    const loadDocument = (url) => ({ document: '{"@context": {"@vocab": "http://e/", "knows": {"@type": "@id"}}}', documentUrl: url });
    const quads = parseRdf('{"@context": "ctx.jsonld", "@id": "http://e/a", "knows": "http://e/b", "name": "A"}',
      { format: 'json-ld', base: 'http://e/doc', scope: 'd', loadDocument }).quads.map((q) => q.slice(0, 3).map((t) => write(t)));
    assert.deepEqual(quads.sort(), [["iri('http://e/a')", "iri('http://e/knows')", "iri('http://e/b')"],
      ["iri('http://e/a')", "iri('http://e/name')", "literal('A', datatype('http://www.w3.org/2001/XMLSchema#string'))"]]);
    assert.throws(() => parseRdf('{"@context": "remote.jsonld"}', { format: 'json-ld', base: 'http://e/doc' }), /loading remote context failed/);
    assert.throws(() => parseRdf('{"@context": {"@id": "x"}}', { format: 'json-ld' }), /keyword redefinition/);
  },

  'JSON-LD drops a value that a graph container places directly in a graph'() {
    const text = '{"@context": {"t": {"@id": "http://e/t", "@container": "@graph"}}, "@id": "http://e/a", "t": ["hello", {"@id": "http://e/b", "http://e/p": 1}]}';
    const quads = parseRdf(text, { format: 'json-ld', scope: 'd' }).quads;
    assert.equal(quads.filter((q) => q[3] !== DEFAULT_GRAPH).map((q) => write(q[0])).join(), "iri('http://e/b')");
    assert.ok(!quads.some((q) => write(q[2]).includes('hello')));
  },

  'JSON-LD 1.2 keeps native RDF base directions through JSON-LD, YAML-LD and CBOR-LD'() {
    const input = JSON.stringify({ '@context': { '@vocab': 'http://e/', '@language': 'AR', '@direction': 'rtl' },
      '@id': 'http://e/s', p: 'مرحبا', q: { '@value': 'Hello', '@direction': 'ltr' } });
    const parse = (options = {}) => parseRdf(input, { format: 'json-ld', ...options }).quads;
    const expected = '<http://e/s> <http://e/p> "مرحبا"@ar--rtl .\n<http://e/s> <http://e/q> "Hello"@und--ltr .\n';
    assert.equal(writeRdf(parse(), { format: 'n-quads' }), expected);
    const quads = parseRdf(expected, { format: 'n-quads' }).quads;
    for (const format of ['json-ld', 'yaml-ld', 'cbor-ld']) {
      assert.ok(isomorphic(quads, parseRdf(writeRdf(quads, { format }), { format }).quads), format);
    }
    assert.equal(writeRdf(parse({ processingMode: 'json-ld-1.1' }), { format: 'n-quads' }), expected.replace('@ar--rtl', '@ar').replace('@und--ltr', ''));
    assert.ok(isomorphic(parse({ rdfDirection: null }), parse({ processingMode: 'json-ld-1.1' })));
    assert.ok(isomorphic(parse({ processingMode: 'json-ld-1.1', rdfDirection: 'rdf-1.2' }), quads));
    const legacy = parse({ rdfDirection: 'i18n-datatype' });
    assert.match(writeRdf(legacy, { format: 'n-quads' }), /i18n#ar_rtl/);
    assert.match(writeRdf(legacy, { format: 'n-quads' }), /i18n#_ltr/);
    const compound = parse({ rdfDirection: 'compound-literal' });
    assert.ok(isomorphic(compound, parseRdf(writeRdf(compound, { format: 'json-ld', rdfDirection: 'compound-literal' }),
      { format: 'json-ld', rdfDirection: 'compound-literal' }).quads));
  },

  'JSON-LD validates context protection and protects terms defined through dependencies'() {
    // https://github.com/w3c/json-ld-api/issues/752
    for (const value of ['yes', null, 1]) {
      assert.throws(() => jsonLdExpand({ '@context': { '@protected': value, t: 'http://e/t' }, t: 'v' }), /invalid @protected value/);
    }
    // https://github.com/w3c/json-ld-api/issues/749
    for (const a of ['b:x', { '@id': 'http://e/a', '@type': 'b:x' }, { '@reverse': 'b:x' }]) {
      for (const context of [{ '@protected': true, a, b: 'http://e/' }, { '@protected': true, b: 'http://e/', a }]) {
        assert.throws(() => jsonLdExpand({ '@context': [context, { b: 'http://evil/' }], b: 'v' }), /protected term redefinition/);
      }
    }
    assert.deepEqual(jsonLdExpand({ '@context': [{ '@protected': true, a: 'b:x', b: { '@id': 'http://e/', '@protected': false } },
      { b: 'http://e/b' }], b: 'v' }), [{ 'http://e/b': [{ '@value': 'v' }] }]);
  },

  'JSON-LD compacts, flattens and frames a document with a context'() {
    const context = { '@context': { '@vocab': 'http://e/', knows: { '@type': '@id' }, toString: 'http://e/toString' } };
    const input = [{ '@id': 'http://e/a', '@type': ['http://e/Person'], 'http://e/knows': [{ '@id': 'http://e/b' }],
      'http://e/toString': [{ '@value': 'x' }] }, { '@id': 'http://e/b', 'http://e/name': [{ '@value': 'B' }] }];
    assert.deepEqual(jsonLdCompact(input, context, { base: 'http://e/doc' }), { '@context': context['@context'],
      '@graph': [{ '@id': 'a', '@type': 'Person', knows: 'b', toString: 'x' }, { '@id': 'b', name: 'B' }] });
    // A keyword-like relative reference keeps its ./ when compacted.
    assert.deepEqual(jsonLdCompact([{ 'http://e/p': [{ '@id': 'http://e/@x' }] }], { '@context': { '@base': 'http://e/' } }, { base: 'http://e/' })['http://e/p'],
      { '@id': './@x' });
    const nested = { '@id': 'http://e/a', 'http://e/knows': { '@id': 'http://e/b', 'http://e/name': 'B' } };
    assert.deepEqual(jsonLdFlatten(nested, context, { base: 'http://e/doc' })['@graph'], [{ '@id': 'a', knows: 'b' }, { '@id': 'b', name: 'B' }]);
    // A frame embeds what a node refers to, and gives a property it lacks its default.
    const frame = { '@context': context['@context'], '@type': 'Person', age: { '@default': 'unknown' } };
    assert.deepEqual(jsonLdFrame(input, frame), { '@context': context['@context'], '@id': 'http://e/a', '@type': 'Person', age: 'unknown',
      knows: { '@id': 'http://e/b', name: 'B' }, toString: 'x' });
    assert.throws(() => jsonLdFrame(input, { '@embed': '@last' }), /invalid @embed value/);
  },

  'writing and reading again gives the same dataset'() {
    const text = 'PREFIX : <http://e/>\n:s :p 1, "x"@en, <<( :a :b :c )>> .\n:G { _:b :p 2.5 }\n';
    const { quads, prefixes } = parseRdf(text, { format: 'trig' });
    for (const format of ['trig', 'n-quads']) {
      const again = parseRdf(writeRdf(quads, { format, prefixes }), { format }).quads;
      assert.ok(isomorphic(quads, again), format);
    }
    assert.match(writeRdf(quads.filter((q) => q[3] === DEFAULT_GRAPH), { prefixes }), /^PREFIX : <http:\/\/e\/>\n\n:s :p 1 \./);
  },

  'a graph of more lines than a call takes arguments is written'() {
    const p = new Struct('iri', ['http://e/p']);
    const quads = Array.from({ length: 300000 }, (_, i) => [new Struct('iri', [`http://e/s${i}`]), p, BigInt(i), DEFAULT_GRAPH]);
    const lines = writeRdf(quads, { prefixes: { '': 'http://e/' } }).split('\n');
    assert.equal(lines.length, 300003);
    assert.equal(lines[300001], ':s299999 :p 299999 .');
  },

  'a document of rdf/4 terms for facts_from'() {
    const { quads } = parseRdf('<http://e/s> <http://e/p> "o" .', { format: 'n-triples' });
    assert.equal(rdfDocument(quads), "rdf(iri('http://e/s'), iri('http://e/p'), literal('o', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')");
    assert.ok(quads[0][0] instanceof Struct);
  },
};
