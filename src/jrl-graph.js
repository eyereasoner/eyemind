// Canonical graph terms. The RDF encoding gives RDFC-1.0 the unordered
// triples, their positions, the nesting, and the links of quoted blank nodes.
import { DEFAULT_GRAPH } from './rdf.js';
import { canonicalize } from './rdfc.js';
import { Struct, compareText, identity, listFromItems, properListItems } from './terms.js';
import { write } from './writer.js';

const is = (term, name, arity) => term instanceof Struct && term.name === name && term.args.length === arity;
const isGraph = (term) => is(term, 'graph', 1) || is(term, 'rdf_quote_template', 1);
const iri = (name) => new Struct('iri', [`urn:eyemind:quote:${name}`]);
const literal = (text) => new Struct('literal', [text, new Struct('datatype', ['http://www.w3.org/2001/XMLSchema#string'])]);
const [root, row, subject, predicate, object] = ['root', 'triple', 'subject', 'predicate', 'object'].map(iri);
const positions = [subject, predicate, object];
const isNode = (part) => !(part instanceof Struct);

function countBlanks(term, counts) {
  if (is(term, 'qbnode', 1)) {
    const label = identity(term.args[0]);
    counts.set(label, (counts.get(label) ?? 0) + 1);
  } else if (term instanceof Struct) {
    for (const arg of term.args) countBlanks(arg, counts);
  }
  return counts;
}

// A nested graph is closed when none of its quoted blank nodes also occur
// outside it in the enclosing graph. Return its standalone canonical form.
export function closedGraph(part, outer) {
  if (!isGraph(part) || !isGraph(outer)) return null;
  const enclosed = countBlanks(part, new Map()), all = countBlanks(outer, new Map());
  if ([...enclosed].some(([label, count]) => all.get(label) !== count)) return null;
  return canonicalGraph(part);
}

export function canonicalGraph(term) {
  if (!isGraph(term)) return null;
  const references = new Map();
  let serial = 0;
  const blank = () => new Struct('bnode', ['quote', `b${++serial}`]);

  function read(graph, scope, template) {
    const items = properListItems(graph.args[0]);
    if (!items || !items.every((item) => is(item, 'rdf', 3))) return null;
    const triples = [], counts = new Map();
    const count = (node, times = 1) => counts.set(node, (counts.get(node) ?? 0) + times);
    for (const triple of new Map(items.map((item) => [identity(item), item])).values()) {
      const parts = [];
      for (const part of triple.args) {
        if (isGraph(part)) {
          const inserted = template && is(part, 'graph', 1);
          const nested = read(part, inserted ? new Map() : scope, template && !inserted);
          if (!nested) return null;
          for (const [node, times] of nested.counts) count(node, times);
          parts.push(nested);
        } else if (is(part, 'qbnode', 1)) {
          const label = identity(part.args[0]);
          if (!scope.has(label)) scope.set(label, blank());
          const node = scope.get(label);
          count(node);
          parts.push(node);
        } else {
          const value = literal(write(part));
          references.set(identity(value), part);
          parts.push(value);
        }
      }
      triples.push(parts);
    }
    return { triples, counts };
  }

  function encode(graph, external = new Set()) {
    const quads = [];
    function records(value, node) {
      for (const triple of value.triples) {
        const entry = blank();
        quads.push([node, row, entry, DEFAULT_GRAPH]);
        triple.forEach((part, i) => {
          let target = part;
          if (isNode(part)) {
            target = blank();
            records(part, target);
          } else if (external.has(part)) target = iri(`external:${part.args[1]}`);
          quads.push([entry, positions[i], target, DEFAULT_GRAPH]);
        });
      }
    }
    records(graph, root);
    return canonicalize(quads);
  }

  const graph = read(term, new Map(), is(term, 'rdf_quote_template', 1));
  if (!graph) return null;
  // Remove duplicate triples after identifying isomorphic nested values.
  // Labels visible outside a child are fixed when comparing children.
  function distinct(value) {
    const triples = new Map();
    for (const parts of value.triples) {
      const fields = parts.map((part) => {
        if (!isNode(part)) return write(part);
        distinct(part);
        const external = new Set([...part.counts].filter(([node, count]) => graph.counts.get(node) !== count).map(([node]) => node));
        return encode(part, external).nquads;
      });
      triples.set(JSON.stringify(fields), parts);
    }
    value.triples = [...triples.values()];
  }
  distinct(graph);
  const { issued } = encode(graph);
  function decode(value) {
    const triples = new Map();
    for (const parts of value.triples) {
      const triple = new Struct('rdf', parts.map((part) => {
        if (isNode(part)) return decode(part);
        if (is(part, 'bnode', 2)) return new Struct('qbnode', [issued.get(write(part))]);
        return references.get(identity(part));
      }));
      triples.set(write(triple), triple);
    }
    return new Struct('graph', [listFromItems([...triples.keys()].sort(compareText).map((text) => triples.get(text)))]);
  }
  return decode(graph);
}
