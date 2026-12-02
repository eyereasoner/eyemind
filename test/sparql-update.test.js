import { parseRdf } from '../src/rdf.js';
import { writeUpdateDataset } from '../src/formats.js';
import { sparqlUpdate } from '../src/index.js';
import { main } from '../src/cli.js';
import { write } from '../src/writer.js';
import { assert, cli } from './helpers.js';

const prefix = 'PREFIX : <urn:example:>\n';
const read = (text) => parseRdf(prefix + text, { format: 'trig', preserveNamedGraphs: true });
const update = (text, options) => sparqlUpdate(prefix + text, options);

export const tests = {
  'SPARQL Update preserves empty named graphs across WHERE, CLEAR, DROP and TriG round trips'() {
    const result = update(`
      CREATE GRAPH :empty;
      INSERT { :s :saw ?g } WHERE { GRAPH ?g {} };
      CLEAR GRAPH :empty;
      DROP GRAPH :old
    `, read(':old {}'));
    const output = writeUpdateDataset(result);
    const parsed = read(output);
    assert.deepEqual(parsed.namedGraphs.map((graph) => write(graph)), ["iri('urn:example:empty')"]);
    assert.deepEqual(parsed.quads.map((quad) => quad.map((term) => write(term))), [
      ["iri('urn:example:s')", "iri('urn:example:saw')", "iri('urn:example:empty')", "'default_graph'"],
      ["iri('urn:example:s')", "iri('urn:example:saw')", "iri('urn:example:old')", "'default_graph'"],
    ]);
    assert.throws(() => writeUpdateDataset(result, { format: 'n-quads' }), /cannot represent empty named graphs/);
  },

  'SPARQL Update uses fresh blank nodes for duplicate INSERT solutions, later WHERE runs and LOADs'() {
    const data = read('_:same :p :o .');
    const result = update(`
      LOAD :source;
      LOAD :source;
      INSERT { [] :p :o } WHERE { VALUES ?x { 1 1 } };
      INSERT { ?b :p :o } WHERE { BIND(BNODE() AS ?b) };
      INSERT { ?b :p :o } WHERE { BIND(BNODE() AS ?b) }
    `, { ...data, load: () => data.quads });
    assert.equal(result.quads.length, 7);
    assert.equal(new Set(result.quads.map(([s]) => write(s))).size, 7);
    assert.equal(data.quads.length, 1);
  },

  'SPARQL Update leaves its input untouched if a later operation fails'() {
    const data = read(':g { :s :p :o }');
    assert.throws(() => update('CLEAR GRAPH :g; DROP GRAPH :absent', data), /graph <urn:example:absent> does not exist/);
    assert.equal(data.quads.length, 1);
    const result = update('DROP SILENT GRAPH :absent; COPY GRAPH :g TO GRAPH :g', data);
    assert.deepEqual(result.quads, data.quads);
  },

  'SPARQL Update prints a dataset and rejects proof options'() {
    const files = ['examples/correct-reading-ru.ru', 'examples/data/correct-reading-ru.trig'];
    const update = cli(['--to', 'n-quads', ...files]);
    assert.equal(update.code, 0, update.stderr);
    assert.match(update.stdout, /<https:\/\/example\.org\/stations\/temperatureC> "18"/);
    const proof = cli(['--proof', ...files]);
    assert.equal(proof.code, 1);
    assert.equal(proof.stdout, '');
    assert.match(proof.stderr, /SPARQL Update writes a dataset/);
  },

  'SPARQL Update CLI loads only explicitly supplied RDF documents'() {
    const files = { 'request.ru': 'LOAD <source.ttl>', 'source.ttl': '<urn:s> <urn:p> <urn:o> .' };
    const run = (args) => {
      const read = [], out = [], err = [];
      const code = main(args, { fileIri: (name) => `file:///test/${name}`, readFile(name) { read.push(name); return files[name]; },
        stdout: (text) => out.push(text), stderr: (text) => err.push(text) });
      return { read, code, stdout: out.join(''), stderr: err.join('') };
    };
    const denied = run(['request.ru']);
    assert.equal(denied.code, 1);
    assert.deepEqual(denied.read, ['request.ru']);
    assert.match(denied.stderr, /no RDF document resolver/);
    const allowed = run(['--load-document', 'source.ttl', 'request.ru']);
    assert.equal(allowed.code, 0, allowed.stderr);
    assert.deepEqual(allowed.read, ['request.ru', 'source.ttl']);
    assert.equal(allowed.stdout, '<urn:s> <urn:p> <urn:o> .\n');
  },

  'SPARQL Update LOAD preserves a dataset and LOAD INTO GRAPH requires a graph'() {
    const data = read(':s :p _:b .\n:g { _:b :p :o }\n:empty {}');
    const options = { load: () => data };
    const result = update('LOAD :source', options);
    assert.deepEqual(result.namedGraphs.map((graph) => graph.args[0]).sort(), ['urn:example:empty', 'urn:example:g']);
    assert.equal(result.quads.length, 2);
    assert.deepEqual(result.quads[0][2], result.quads[1][0]);
    assert.throws(() => update('LOAD :source INTO GRAPH :target', options), /contains named graphs/);
    assert.deepEqual(update('LOAD SILENT :source INTO GRAPH :target', options).namedGraphs, []);
  },
};
