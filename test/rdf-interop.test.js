import { basicDecode, basicEncode, parseRdf, writeRdf } from '../src/rdf.js';
import { write } from '../src/writer.js';
import { assert, cli, isomorphic } from './helpers.js';
import { executeMemory } from '../ls-conformance/memory.js';

const prefixes = 'PREFIX : <http://e/>\nPREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>\n';
const read = (text, options = {}) => parseRdf(prefixes + text, { format: 'trig', ...options }).quads;
const form = '_:form a rdf:PropositionForm; rdf:propositionFormSubject :s; rdf:propositionFormPredicate :p; rdf:propositionFormObject :o .\n';

export const tests = {
  'RDF 1.2 interoperability encodes a triple term as its four proposition form triples'() {
    const full = read(':claim rdf:reifies <<( :s :p :o )>>; :source :author .');
    const basic = read(form + ':claim rdf:reifies _:form; :source :author .');
    assert.ok(isomorphic(basicEncode(full), basic));
    assert.ok(isomorphic(basicDecode(basic), full));
    assert.deepEqual(basicEncode(basic), basic);
    assert.deepEqual(basicDecode(full), full);
    assert.equal(basicDecode(basic).length, 2);
  },

  'RDF 1.2 interoperability preserves nested and repeated triple terms, blank nodes and named graphs across formats'() {
    const full = read(`_:form0 :p "مرحبا"@ar--rtl .
      :a rdf:reifies <<( _:form0 :p "مرحبا"@ar--rtl )>> .
      :b rdf:reifies <<( :a :p <<( _:form0 :p "مرحبا"@ar--rtl )>> )>> .
      :c :p <<( _:form0 :p "مرحبا"@ar--rtl )>> .
      _:form1 { :r rdf:reifies <<( _:form0 :p "مرحبا"@ar--rtl )>> . }`, { scope: 'rdf-basic' });
    const encoded = basicEncode(full);
    const forms = encoded.filter((q) => q[2]?.args?.[0] === 'http://www.w3.org/1999/02/22-rdf-syntax-ns#PropositionForm');
    assert.equal(forms.length, 3);
    assert.equal(new Set(forms.map((q) => write(q[0]))).size, 3);
    assert.ok(forms.every((q) => !['form0', 'form1'].includes(q[0].args[1])));
    assert.equal(encoded.length, full.length + 12);
    assert.deepEqual(basicEncode(encoded), encoded);
    assert.ok(isomorphic(basicDecode(encoded.slice().reverse()), full));
    for (const format of ['json-ld', 'yaml-ld', 'cbor-ld', 'trig', 'n-quads', 'jelly']) {
      const basic = parseRdf(writeRdf(encoded, { format }), { format }).quads;
      assert.ok(isomorphic(basic, encoded), format);
      assert.ok(isomorphic(basicDecode(basic), full), format);
    }
    const defaultGraph = full.filter((q) => q[3] === 'default_graph');
    const xml = writeRdf(basicEncode(defaultGraph), { format: 'rdf-xml' });
    assert.ok(isomorphic(basicDecode(parseRdf(xml, { format: 'rdf-xml' }).quads), defaultGraph));
  },

  'RDF 1.2 interoperability rejects ambiguous descriptions and graphs containing both representations'() {
    const mixed = read(form + ':a :p <<( :s :p :o )>> .');
    assert.throws(() => basicEncode(mixed), /both triple terms and blank rdf:PropositionForm/);
    assert.throws(() => basicDecode(mixed), /both triple terms and blank rdf:PropositionForm/);
    for (const [text, message] of [
      ['_:form a rdf:PropositionForm .', /exactly one rdf:propositionFormSubject/],
      [form + '_:form rdf:propositionFormObject :other .', /exactly one rdf:propositionFormObject/],
      [form.replace('rdf:propositionFormObject :o', 'rdf:propositionFormObject _:form'), /cyclic proposition form/],
      [form.replace('rdf:propositionFormSubject :s', 'rdf:propositionFormSubject "literal"'), /needs an IRI or blank node subject/],
      [form + '_:form :p :o .', /extra assertion/],
    ]) assert.throws(() => basicDecode(read(text)), message);
    const duplicate = read(form + '_:form rdf:propositionFormObject :o . :a :p _:form .');
    assert.ok(isomorphic(basicDecode(duplicate), read(':a :p <<( :s :p :o )>> .')));
    const ordinary = read('_:r a rdf:Statement; rdf:subject :s; rdf:predicate :p; rdf:object :o . :named a rdf:PropositionForm .');
    assert.deepEqual(basicDecode(ordinary), ordinary);
    // The draft's transformations apply independently to the graphs.
    const separated = read(form + ':g { :a :p <<( :s :p :o )>> . }');
    assert.doesNotThrow(() => basicEncode(separated));
    assert.doesNotThrow(() => basicDecode(separated));
  },

  'RDF 1.2 interoperability command converts complete datasets to JSON-LD, YAML-LD and CBOR-LD and back'() {
    const text = prefixes + ':r rdf:reifies <<( :s :p :o )>> .';
    const full = parseRdf(text, { format: 'trig' }).quads;
    for (const [format, extension] of [['json-ld', 'jsonld'], ['yaml-ld', 'yamlld']]) {
      const encoded = cli(['--basic-encode', '--to', format], text);
      assert.equal(encoded.code, 0, encoded.stderr);
      assert.ok(encoded.stdout.includes('PropositionForm'));
      const [code, output, error] = executeMemory({ files: { [`data.${extension}`]: encoded.stdout }, args: `--basic-decode data.${extension}` });
      assert.equal(code, 0, error);
      assert.ok(isomorphic(parseRdf(output, { format: 'trig' }).quads, full));
    }
    const binary = cli(['--basic-encode', '--to', 'cbor-ld'], text);
    assert.equal(binary.code, 0, binary.stderr);
    const decoded = cli(['--basic-decode', '--to', 'n-quads'], binary.stdout);
    assert.equal(decoded.code, 0, decoded.stderr);
    assert.ok(isomorphic(parseRdf(decoded.stdout, { format: 'n-quads' }).quads, full));
    const empty = cli(['--basic-encode'], prefixes + ':empty {}');
    assert.equal(empty.code, 0, empty.stderr);
    assert.match(empty.stdout, /:empty \{/);
    assert.match(cli(['--basic-encode', '--basic-decode'], text).stderr, /mutually exclusive/);
    assert.match(cli(['--basic-encode', '--proof'], text).stderr, /cannot be combined/);
    assert.match(cli(['--basic-decode', '--to', 'le'], text).stderr, /needs an RDF output format/);
  },
};
