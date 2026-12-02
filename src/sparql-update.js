// SPARQL Update operates on asserted RDF snapshots. Only its WHERE patterns
// are evaluated by Logic Script, each against the dataset for that operation.
import { COMPILED_LIMITS, run } from './engine.js';
import { DEFAULT_GRAPH } from './rdf.js';
import { loadSparqlPattern, sparqlResult, SparqlError } from './sparql.js';
import { QueryParser } from './sparql-parser.js';
import { NativeTerms } from './srl.js';
import { Struct } from './terms.js';
import { write } from './writer.js';

const iri = (value) => new Struct('iri', [value]);
const group = (elements) => ({ type: 'group', elements });
const pattern = (triple) => ({ type: 'triple', triple });

class UpdateParser extends QueryParser {
  parseUpdate() {
    const operations = [];
    const dataLabels = new Set();
    while (true) {
      this.parsePrologue();
      if (this.is('eof')) break;
      // WHERE blank node labels are scoped to one operation.
      this.labelPatterns = new Map();
      const operation = this.parseOperation();
      if (operation.kind === 'insert data') {
        const labels = new Set();
        for (const quad of operation.insert) walkParts(quad, (term) => {
          if (term.type !== 'blank') return;
          if (dataLabels.has(term.value)) throw this.error(`blank node _:${term.value} is used in two INSERT DATA operations`);
          labels.add(term.value);
        });
        for (const label of labels) dataLabels.add(label);
      }
      operations.push({ ...operation, base: this.baseIRI });
      if (!this.matchValue(';') && !this.is('eof')) throw this.error('expected ; between SPARQL Update operations');
    }
    return { operations, prefixes: { ...this.prefixes } };
  }

  parseOperation() {
    for (const kind of ['LOAD', 'CREATE', 'CLEAR', 'DROP', 'COPY', 'MOVE', 'ADD']) {
      if (this.matchWord(kind)) return this.parseManagement(kind.toLowerCase());
    }
    const withGraph = this.matchWord('WITH') ? this.updateIri() : null;
    const deleting = this.matchWord('DELETE');
    if (!deleting) this.expectWord('INSERT');

    if (!withGraph && this.matchWord('DATA')) {
      const quads = this.parseQuads('data', deleting).quads;
      return deleting ? { kind: 'delete data', remove: quads } : { kind: 'insert data', insert: quads };
    }
    if (!withGraph && deleting && this.matchWord('WHERE')) {
      const { quads, elements } = this.parseQuads('head', true);
      return { kind: 'modify', remove: quads, insert: [], where: group(elements), using: [], withGraph };
    }
    const remove = deleting ? this.parseQuads('head', true).quads : [];
    const insert = !deleting || this.matchWord('INSERT') ? this.parseQuads('head', false).quads : [];
    const using = [];
    while (this.matchWord('USING')) {
      const named = this.matchWord('NAMED');
      using.push({ named, term: this.updateIri() });
    }
    this.expectWord('WHERE');
    return { kind: 'modify', remove, insert, where: this.parseGroupGraphPattern(), using, withGraph };
  }

  updateIri() {
    const term = this.parseTerm();
    if (term.type !== 'iri') throw this.error('expected an IRI');
    return term;
  }

  parseManagement(kind) {
    const silent = this.matchWord('SILENT');
    if (kind === 'load') {
      const source = this.updateIri();
      const target = this.matchWord('INTO') ? this.graphIri() : null;
      return { kind, silent, source, target };
    }
    if (kind === 'create') return { kind, silent, target: this.graphIri() };
    if (kind === 'clear' || kind === 'drop') {
      if (this.matchWord('ALL')) return { kind, silent, scope: 'all' };
      if (this.matchWord('NAMED')) return { kind, silent, scope: 'named' };
      return { kind, silent, target: this.matchWord('DEFAULT') ? null : this.graphIri() };
    }
    const graphOrDefault = () => {
      if (this.matchWord('DEFAULT')) return null;
      this.matchWord('GRAPH');
      return this.updateIri();
    };
    const source = graphOrDefault();
    this.expectWord('TO');
    return { kind, silent, source, target: graphOrDefault() };
  }

  graphIri() {
    this.expectWord('GRAPH');
    return this.updateIri();
  }

  parseQuads(context, deleting) {
    this.expectValue('{');
    const quads = [], elements = [];
    const options = { context, allowPath: false };
    const append = (triples, g) => {
      for (const triple of triples) {
        const quad = { ...triple, g };
        if (triple.s.type === 'literal' || triple.s.type === 'triple') throw this.error('a literal or triple term cannot be an RDF subject');
        if (deleting) walkParts(quad, (term) => {
          if (term.type === 'blank') throw this.error('blank nodes are not allowed in DELETE templates or data');
        });
        quads.push(quad);
      }
    };
    while (!this.matchValue('}')) {
      if (this.matchWord('GRAPH')) {
        const g = this.parseTerm({ context });
        if (g.type !== 'iri' && g.type !== 'var') throw this.error('GRAPH takes an IRI or a variable');
        this.expectValue('{');
        const triples = [];
        while (!this.matchValue('}')) {
          triples.push(...this.parseTripleStatement(options));
          if (!this.matchValue('.') && !this.checkValue('}')) throw this.error('expected . or } in a quad template');
        }
        append(triples, g);
        elements.push({ type: 'graph', term: g, group: group(triples.map(pattern)) });
        this.matchValue('.');
      } else {
        const triples = this.parseTripleStatement(options);
        append(triples, null);
        elements.push(...triples.map(pattern));
        if (!this.matchValue('.') && !this.checkValue('}') && !this.checkWord('GRAPH')) throw this.error('expected ., GRAPH or } in a quad template');
      }
    }
    return { quads, elements };
  }
}

function walkParts({ s, p, o, g }, visit) {
  for (const term of [s, p, o, g]) {
    if (!term) continue;
    visit(term);
    if (term.type === 'triple') walkParts(term, visit);
  }
}

export function parseSparqlUpdate(text, { base = null, filename = '<input>' } = {}) {
  return new UpdateParser(String(text), { baseIRI: base, filename, strictGrammar: true }).parseUpdate();
}

const terms = new NativeTerms();
const graphName = (term) => term ? iri(term.value) : DEFAULT_GRAPH;
const triplesKey = (s, p, o) => write(new Struct('triple', [s, p, o]));
const graphKey = (name) => name === DEFAULT_GRAPH ? name : write(name);
const subject = (term) => term instanceof Struct && ['bnode', 'skolem', 'iri'].includes(term.name);
const isIri = (term) => term instanceof Struct && term.name === 'iri';
const isBlank = (term) => term instanceof Struct && ['bnode', 'skolem'].includes(term.name);

class GraphStore {
  constructor({ quads, namedGraphs }) {
    this.graphs = new Map();
    this.create(DEFAULT_GRAPH);
    for (const name of namedGraphs) this.create(name);
    for (const quad of quads) this.insert(quad);
    this.blankIds = new Set();
    this.blankScopes = new Set();
    for (const quad of quads) for (const term of quad) this.reserveBlanks(term);
    for (const graph of namedGraphs) this.reserveBlanks(graph);
    this.nextBlank = 0;
    this.nextScope = 0;
  }

  reserveBlanks(term) {
    if (isBlank(term)) {
      this.blankIds.add(write(term));
      if (term.name === 'bnode') this.blankScopes.add(term.args[0]);
    }
    else if (term instanceof Struct && term.name === 'triple') for (const part of term.args) this.reserveBlanks(part);
  }

  blank() {
    let node, key;
    do {
      node = new Struct('bnode', ['sparql-update', String(++this.nextBlank)]);
      key = write(node);
    } while (this.blankIds.has(key));
    this.blankIds.add(key);
    return node;
  }

  whereBlankScope() {
    let scope;
    do scope = `sparql-update/where/${++this.nextScope}`;
    while (this.blankScopes.has(scope));
    return scope;
  }

  create(name) {
    const key = graphKey(name);
    if (!this.graphs.has(key)) this.graphs.set(key, { name, triples: new Map() });
    return this.graphs.get(key);
  }

  get(name) {
    return this.graphs.get(graphKey(name));
  }

  drop(name) {
    if (name === DEFAULT_GRAPH) this.get(name).triples.clear();
    else this.graphs.delete(graphKey(name));
  }

  insert([s, p, o, g]) {
    this.create(g).triples.set(triplesKey(s, p, o), [s, p, o]);
  }

  remove([s, p, o, g]) {
    this.get(g)?.triples.delete(triplesKey(s, p, o));
  }
}

// Substitution drops a quad if a variable is unbound or the result is
// illegal RDF. One blank-node map is shared by the quads of each solution.
function instantiate(template, row, defaultGraph, blank) {
  const term = (node) => {
    if (node.type === 'var') return row.get(node.value);
    if (node.type === 'blank') return blank(node.value);
    if (node.type !== 'triple') return terms.term(node);
    const s = term(node.s), p = term(node.p), o = term(node.o);
    if (subject(s) && isIri(p) && o !== undefined) return new Struct('triple', [s, p, o]);
  };
  return template.flatMap(({ s, p, o, g }) => {
    const S = term(s), P = term(p), O = term(o), G = g ? term(g) : defaultGraph;
    return subject(S) && isIri(P) && O !== undefined && (G === DEFAULT_GRAPH || isIri(G)) ? [[S, P, O, G]] : [];
  });
}

function freshBlanks(store) {
  const blanks = new Map();
  return (key) => {
    if (!blanks.has(key)) blanks.set(key, store.blank());
    return blanks.get(key);
  };
}

class OperationError extends SparqlError {}

function document(source, load, store) {
  if (!load) throw new OperationError(`no RDF document resolver for <${source}>`);
  let loaded;
  try {
    loaded = load(source);
  } catch (error) {
    throw new OperationError(`cannot read <${source}>: ${error.message}`);
  }
  const { quads, namedGraphs = [] } = Array.isArray(loaded) ? { quads: loaded } : loaded ?? {};
  if (!Array.isArray(quads) || !Array.isArray(namedGraphs)) throw new OperationError(`no RDF dataset for <${source}>`);
  const blank = freshBlanks(store);
  const fresh = (term) => isBlank(term) ? blank(write(term))
    : term instanceof Struct && term.name === 'triple' ? new Struct('triple', term.args.map(fresh)) : term;
  return { quads: quads.map(([s, p, o, g]) => [fresh(s), p, fresh(o), fresh(g)]), namedGraphs: namedGraphs.map(fresh) };
}

function whereDataset(store, operation, load) {
  const { using, withGraph } = operation;
  const data = [], namedGraphs = [];
  const append = (name, triples) => {
    if (name !== DEFAULT_GRAPH && triples.length === 0) namedGraphs.push(name);
    for (const [s, p, o] of triples) data.push([s, p, o, name]);
  };
  if (using.length) {
    const seen = new Set();
    const sources = new Map();
    for (const { named, term } of using) {
      const key = `${named}:${term.value}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const name = graphName(term);
      if (!sources.has(term.value)) {
        const graph = store.get(name);
        const triples = graph ? [...graph.triples.values()]
          : document(term.value, load, store).quads.filter((quad) => quad[3] === DEFAULT_GRAPH);
        sources.set(term.value, triples);
      }
      append(named ? name : DEFAULT_GRAPH, sources.get(term.value));
    }
  } else {
    for (const { name, triples } of store.graphs.values()) {
      if (name !== DEFAULT_GRAPH || !withGraph) append(name, [...triples.values()]);
    }
    if (withGraph) {
      const graph = store.get(graphName(withGraph));
      if (graph) append(DEFAULT_GRAPH, [...graph.triples.values()]);
    }
  }
  return { data, namedGraphs };
}

function modify(store, operation, { load, limits, filename, context }) {
  const { where, withGraph, remove, insert, base } = operation;
  const variables = new Set();
  for (const quad of [...remove, ...insert]) walkParts(quad, (term) => {
    if (term.type === 'var') variables.add(term.value);
  });
  const compiled = loadSparqlPattern(where, [...variables], { ...whereDataset(store, operation, load), base, filename, context, blankScope: store.whereBlankScope() });
  const result = run(compiled.nativeProgram, { ...COMPILED_LIMITS, ...limits });
  const { names, rows } = sparqlResult(compiled.query, result);
  const target = graphName(withGraph);
  const bindings = rows.map((row) => new Map(names.flatMap((name, i) => row[i] === 'undef' ? [] : [[name, row[i]]])));
  for (const row of bindings) for (const quad of instantiate(remove, row, target)) store.remove(quad);
  for (const row of bindings) for (const quad of instantiate(insert, row, target, freshBlanks(store))) store.insert(quad);
}

function applyOperation(store, operation, options) {
  const { kind, source, target, scope } = operation;
  const g = graphName(target);
  switch (kind) {
    case 'modify': return modify(store, operation, options);
    case 'insert data':
      for (const quad of instantiate(operation.insert, new Map(), DEFAULT_GRAPH, freshBlanks(store))) store.insert(quad);
      return;
    case 'delete data':
      for (const quad of instantiate(operation.remove, new Map(), DEFAULT_GRAPH)) store.remove(quad);
      return;
    case 'load': {
      const { quads, namedGraphs } = document(source.value, options.load, store);
      if (target && (namedGraphs.length || quads.some((quad) => quad[3] !== DEFAULT_GRAPH))) {
        throw new OperationError(`LOAD INTO GRAPH takes a single RDF graph, but <${source.value}> contains named graphs`);
      }
      if (target) store.create(g);
      for (const name of namedGraphs) store.create(name);
      for (const quad of quads) store.insert(target ? [quad[0], quad[1], quad[2], g] : quad);
      return;
    }
    case 'create':
      if (store.get(g)) throw new OperationError(`graph <${target.value}> already exists`);
      store.create(g);
      return;
    case 'clear':
    case 'drop': {
      const graphs = scope ? [...store.graphs.values()].filter(({ name }) => scope === 'all' || name !== DEFAULT_GRAPH) : [store.get(g)];
      if (!graphs[0] && !scope) throw new OperationError(`graph <${target.value}> does not exist`);
      for (const graph of graphs) {
        if (kind === 'drop') store.drop(graph.name);
        else graph.triples.clear();
      }
      return;
    }
    default: {
      const from = graphName(source);
      if (graphKey(from) === graphKey(g)) return;
      const graph = store.get(from);
      if (!graph) throw new OperationError(`graph <${source.value}> does not exist`);
      const to = store.create(g);
      if (kind !== 'add') to.triples.clear();
      for (const [key, triple] of graph.triples) to.triples.set(key, triple);
      if (kind === 'move') store.drop(from);
    }
  }
}

// The input arrays and their terms are treated as immutable. A caller
// receives a complete new snapshot only after the request succeeds.
export function sparqlUpdate(text, { base = null, filename = '<input>', quads = [], namedGraphs = [], load = null, limits, context } = {}) {
  const request = parseSparqlUpdate(text, { base, filename });
  const store = new GraphStore({ quads, namedGraphs });
  for (const operation of request.operations) {
    try {
      applyOperation(store, operation, { load, limits, filename, context });
    } catch (error) {
      if (!(error instanceof OperationError) || !operation.silent) throw error;
    }
  }
  const result = [...store.graphs.values()];
  return { quads: result.flatMap(({ name, triples }) => [...triples.values()].map(([s, p, o]) => [s, p, o, name])),
    namedGraphs: result.map(({ name }) => name).filter((name) => name !== DEFAULT_GRAPH), prefixes: request.prefixes };
}
