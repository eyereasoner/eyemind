// The W3C Update manifests specify a request, initial graphs, and resulting
// graphs. Compare the whole dataset so blank node joins across graphs count.
import { readFileSync } from 'node:fs';
import { DEFAULT_GRAPH, parseRdf, rdfFormat } from '../src/rdf.js';
import { SparqlUnsupported } from '../src/sparql.js';
import { parseSparqlUpdate, sparqlUpdate } from '../src/sparql-update.js';
import { SyntaxErrorWithLocation } from '../src/srl-tokenizer.js';
import { Struct } from '../src/terms.js';
import { write } from '../src/writer.js';
import { SPARQL_UPDATE_MANIFESTS, sparqlManifestEntries } from './sparql.js';
import { W3C_BASE, isomorphic } from './w3c.js';

const UT = 'http://www.w3.org/2009/sparql/tests/test-update#';
const LABEL = 'http://www.w3.org/2000/01/rdf-schema#label';
const TYPES = new Set(['UpdateEvaluationTest', 'PositiveUpdateSyntaxTest', 'NegativeUpdateSyntaxTest',
  'PositiveUpdateSyntaxTest11', 'NegativeUpdateSyntaxTest11']);

export function sparqlUpdateCases({ mirror } = {}) {
  return sparqlManifestEntries(SPARQL_UPDATE_MANIFESTS, TYPES, mirror).map(
    ({ action, expected, iri, local, objects, id, name, type, manifest }) => {
      const evaluation = type === 'UpdateEvaluationTest';
      const graphs = (node) => [
        ...objects(node, `${UT}data`).map((file) => ({ file: iri(file), graph: DEFAULT_GRAPH })),
        ...objects(node, `${UT}graphData`).map((data) => {
          const file = iri(objects(data, `${UT}graph`)[0]);
          return { file, graph: new Struct('iri', [iri(objects(data, LABEL)[0])]) };
        }),
      ];
      const before = evaluation ? graphs(action) : [];
      const after = evaluation ? graphs(expected) : [];
      return { id, name, type, manifest, local, before, after, data: [...before, ...after].map(({ file }) => file),
        action: iri(evaluation ? objects(action, `${UT}request`)[0] : action), fails: evaluation && objects(expected, `${UT}result`).some((term) => iri(term) === `${UT}failure`) };
    });
}

export function scoreSparqlUpdateCase(c) {
  const read = (url) => {
    if (!url.startsWith(W3C_BASE)) throw new Error(`no mirrored fixture for ${url}`);
    return readFileSync(c.local(url), 'utf8');
  };
  const load = (url, scope = url) => parseRdf(read(url), { format: rdfFormat(url) ?? 'turtle', base: url, scope }).quads;
  const dataset = (graphs) => {
    const parsed = graphs.map(({ file, graph }, i) => {
      const { quads, namedGraphs } = parseRdf(read(file), { format: rdfFormat(file) ?? 'turtle', base: file, scope: `${i}:${file}`, preserveNamedGraphs: true });
      return graph === DEFAULT_GRAPH ? { quads, namedGraphs } : { quads: quads.map(([s, p, o]) => [s, p, o, graph]), namedGraphs: [graph] };
    });
    return { quads: parsed.flatMap((data) => data.quads), namedGraphs: parsed.flatMap((data) => data.namedGraphs) };
  };
  let text, before, after;
  try {
    text = read(c.action);
    before = dataset(c.before);
    after = dataset(c.after);
  } catch (error) {
    return { status: 'failed', message: `test harness: ${error.message}` };
  }
  const options = { base: c.action, filename: c.action };
  try {
    parseSparqlUpdate(text, options);
  } catch (error) {
    return c.type.startsWith('Negative') && error instanceof SyntaxErrorWithLocation ? { status: 'passed' }
      : { status: 'failed', message: error.message };
  }
  if (c.type.startsWith('Negative')) return { status: 'failed', message: 'the invalid request was accepted' };
  if (c.type.startsWith('Positive')) return { status: 'passed' };
  let result;
  try {
    result = sparqlUpdate(text, { ...options, ...before, load });
  } catch (error) {
    if (error instanceof SparqlUnsupported) return { status: 'unsupported', message: error.message };
    return c.fails && !(error instanceof TypeError || error instanceof ReferenceError) ? { status: 'passed' }
      : { status: 'failed', message: error.message };
  }
  if (c.fails) return { status: 'failed', message: 'the request succeeded but should have failed' };
  const names = (graphs) => [...new Set(graphs.map((graph) => write(graph)))].sort().join('\n');
  // Whole-dataset fixtures may omit graphs emptied by a triple deletion.
  // The graph-management manifests name expected empty graphs explicitly.
  const datasetFile = c.after.some(({ file, graph }) => graph === DEFAULT_GRAPH && ['trig', 'n-quads'].includes(rdfFormat(file)));
  const expectedNames = new Set(after.namedGraphs.map((graph) => write(graph)));
  const actualNames = datasetFile ? result.namedGraphs.filter((graph) => expectedNames.has(write(graph))) : result.namedGraphs;
  if (names(actualNames) !== names(after.namedGraphs)) return { status: 'failed', message: 'the set of named graphs differs' };
  return isomorphic(result.quads, after.quads) ? { status: 'passed' } : { status: 'failed', message: 'the resulting dataset differs' };
}
