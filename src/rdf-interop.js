// RDF 1.2 Interoperability, Sections 3.1 and 3.2: reversible conversion
// between Full and Basic RDF datasets. https://www.w3.org/TR/rdf12-interop/
import { CDT_LIST, CDT_MAP, exportCdtLexical } from './cdt.js';
import { RDF } from './namespaces.js';
import { EyemindError, Struct } from './terms.js';
import { write } from './writer.js';

const st = (name, ...args) => new Struct(name, args);
const iri = (name) => st('iri', RDF + name);
const TYPE = iri('type'), FORM = iri('PropositionForm');
const PARTS = ['Subject', 'Predicate', 'Object'].map((part) => iri(`propositionForm${part}`));
const isIri = (t) => t instanceof Struct && t.name === 'iri' && t.args.length === 1;
const isTriple = (t) => t instanceof Struct && t.name === 'triple' && t.args.length === 3;
const isBlank = (t) => t instanceof Struct && ((t.name === 'bnode' && t.args.length === 2) || (t.name === 'skolem' && t.args.length === 3));
const isRdf = (t, name) => isIri(t) && t.args[0] === RDF + name;
const isForm = ([s, p, o]) => isBlank(s) && isRdf(p, 'type') && isRdf(o, 'PropositionForm');

function graphs(quads) {
  const groups = new Map();
  for (const quad of quads) {
    const key = write(quad[3]);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(quad);
  }
  return groups.values();
}

// Form nodes are fresh across the dataset, including blank nodes inside
// triple terms and in graph names (and scoped nodes inside CDT literals).
function blankIssuer(quads) {
  const taken = new Set();
  const visit = (t) => {
    if (isBlank(t)) taken.add(write(t));
    else if (isTriple(t)) t.args.forEach(visit);
    else if (t instanceof Struct && t.name === 'literal' && t.args[1]?.name === 'datatype' &&
        [CDT_LIST, CDT_MAP].includes(t.args[1].args[0])) {
      exportCdtLexical(t.args[0], (node) => { visit(node); return '_:b'; });
    }
  };
  for (const quad of quads) quad.forEach(visit);
  let next = 0;
  return () => {
    let node;
    do { node = st('bnode', 'rdf-basic', `form${next++}`); } while (taken.has(write(node)));
    return node;
  };
}

function rejectMixed(graph) {
  if (graph.some(isForm) && graph.some((q) => isTriple(q[2]))) {
    throw new EyemindError('RDF 1.2 interoperability: a graph contains both triple terms and blank rdf:PropositionForm nodes');
  }
}

// One form per distinct triple term per graph, with its nested object
// encoded recursively. The reifier and any asserted triples are preserved.
export function basicEncode(quads) {
  if (!quads.some((q) => isTriple(q[2]))) return quads;
  const fresh = blankIssuer(quads);
  return Array.from(graphs(quads)).flatMap((graph) => {
    rejectMixed(graph);
    const forms = new Map(), output = [], g = graph[0][3];
    const encode = (term) => {
      if (!isTriple(term)) return term;
      const key = write(term);
      if (forms.has(key)) return forms.get(key);
      const [s, p, o] = term.args;
      const object = encode(o), node = fresh();
      forms.set(key, node);
      output.push([node, TYPE, FORM, g]);
      [s, p, object].forEach((part, i) => output.push([node, PARTS[i], part, g]));
      return node;
    };
    for (const [s, p, o, name] of graph) output.push([s, p, encode(o), name]);
    return output;
  });
}

// Resolve form descriptions before replacing their references, so input
// order is immaterial and malformed or cyclic descriptions are rejected.
export function basicDecode(quads) {
  if (!quads.some(isForm)) return quads;
  return Array.from(graphs(quads)).flatMap((graph) => {
    rejectMixed(graph);
    const forms = new Map();
    for (const q of graph) if (isForm(q)) forms.set(write(q[0]), [new Map(), new Map(), new Map()]);
    if (!forms.size) return graph;
    const remaining = [];
    const partNames = PARTS.map((part) => part.args[0]);
    for (const q of graph) {
      if (isForm(q)) continue;
      const parts = forms.get(write(q[0]));
      if (!parts) {
        remaining.push(q);
        continue;
      }
      const part = isIri(q[1]) ? partNames.indexOf(q[1].args[0]) : -1;
      if (part === -1) throw new EyemindError(`RDF 1.2 interoperability: ${write(q[0])} has an extra assertion as a proposition form subject`);
      parts[part].set(write(q[2]), q[2]);
    }
    const decoded = new Map(), active = new Set();
    const resolve = (term) => {
      const key = write(term), parts = forms.get(key);
      if (!parts) return term;
      if (decoded.has(key)) return decoded.get(key);
      if (active.has(key)) throw new EyemindError(`RDF 1.2 interoperability: cyclic proposition form ${key}`);
      active.add(key);
      const values = parts.map((part, i) => {
        if (part.size !== 1) throw new EyemindError(`RDF 1.2 interoperability: ${key} needs exactly one rdf:${partNames[i].slice(RDF.length)}`);
        return part.values().next().value;
      });
      const [s, p, o] = values.map(resolve);
      if (!(isIri(s) || isBlank(s)) || !isIri(p)) {
        throw new EyemindError(`RDF 1.2 interoperability: ${key} needs an IRI or blank node subject and an IRI predicate`);
      }
      const triple = st('triple', s, p, o);
      decoded.set(key, triple);
      active.delete(key);
      return triple;
    };
    // Validate even unreferenced descriptions, and restore the object of
    // every remaining triple. RDF graphs have set semantics.
    for (const q of graph) if (isForm(q)) resolve(q[0]);
    const output = new Map();
    for (const [s, p, o, g] of remaining) {
      const quad = [s, p, resolve(o), g];
      output.set(quad.map((t) => write(t)).join(' '), quad);
    }
    return [...output.values()];
  });
}
