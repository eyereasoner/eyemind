// RDF data as sentences of Logical English templates: the values of RDF
// terms, the IRIs that tokens name, and the facts that properties state.
import { cdtTerm, cdtValue } from './cdt.js';
import { spelling } from './le-compiler.js';
import { decimalTerm } from './le-decimal.js';
import { ADDRESS, BOOLEAN_DATATYPE, BOOLEAN_VALUES, DATE, PAYLOAD_TRIPLE, st } from './le-words.js';
import { XSD } from './namespaces.js';
import { DEFAULT_GRAPH } from './rdf.js';
import { javascript } from './statement.js';
import { Struct } from './terms.js';

// The facts RDF data states through the templates of its properties, in every
// scenario when there are any, each { head, kb }, kb for a fact of the
// knowledge base the scenarios share. A program that inspects graphs also
// gets the triples of replayed RDF Message payloads, and the graph literals
// of the values, after the rest.
export function dataFacts(data, { properties, scenarios, threaded, inspectGraphs }) {
  const facts = [], stated = new Set(), quoted = new Map();
  const state = (head, kb) => {
    const key = javascript(head);
    if (stated.has(key)) return;
    stated.add(key);
    facts.push({ head, kb });
  };
  for (const [s, p, o, graph = DEFAULT_GRAPH] of data) {
    // A replayed RDF Message payload contains the triples its triple terms describe.
    if (inspectGraphs && p instanceof Struct && p.name === 'iri' && p.args[0] === PAYLOAD_TRIPLE && o instanceof Struct && o.name === 'triple') {
      graphLiterals(o, quoted);
      state(st('le:payload_triple', s, ...o.args), false);
    }
    const bindings = p instanceof Struct && p.name === 'iri' ? properties.get(p.args[0]) : undefined;
    if (!bindings) continue;
    const args = [rdfValue(s), rdfValue(o)];
    if (inspectGraphs) for (const value of args) graphLiterals(value, quoted);
    for (const { name, arity } of bindings) {
      if (arity === 3 && graph === DEFAULT_GRAPH) continue;
      const values = arity === 3 ? [...args, graph] : args;
      for (const scenario of threaded ? scenarios : [null]) state(scenario === null ? st(name, ...values) : st(name, scenario, ...values), threaded);
    }
  }
  for (const head of quoted.values()) facts.push({ head, kb: false });
  return facts;
}

// The IRI a token names: a prefixed name of a declared prefix, or a web
// address; null for any other token.
export function iriOf(token, prefixes, error) {
  if (token.kind === 'prefixed') {
    const at = token.text.indexOf(':'), prefix = token.text.slice(0, at);
    if (!(prefix in prefixes)) error(`the prefix ${prefix} of ${token.text} is not declared in "the prefixes are:"`);
    return prefixes[prefix] + token.text.slice(at + 1);
  }
  return token.kind === 'word' && ADDRESS.test(token.text) ? token.text : null;
}

const INTEGER = new Set(['integer', 'long', 'int', 'short', 'byte', 'nonNegativeInteger', 'positiveInteger', 'nonPositiveInteger', 'negativeInteger',
  'unsignedLong', 'unsignedInt', 'unsignedShort', 'unsignedByte'].map((name) => XSD + name));
const FLOAT = new Set(['double', 'float'].map((name) => XSD + name));

// RDF strings become text, dates and numbers become LE values, and boolean
// spellings are normalized. Other terms keep their RDF representation.
function rdfValue(term) {
  if (!(term instanceof Struct) || term.name !== 'literal' || term.args.length !== 2) return term;
  const [lexical, kind] = term.args;
  if (!(kind instanceof Struct) || typeof lexical !== 'string') return term;
  if (kind.name === 'lang') return lexical;
  const datatype = kind.args[0];
  if (datatype === `${XSD}string`) return lexical;
  if (datatype === BOOLEAN_DATATYPE && kind.name === 'datatype') {
    const spelling = lexical.replace(/^[\t\n\r ]+|[\t\n\r ]+$/g, '');
    if (spelling === '1' || spelling === 'true') return lexical === 'true' ? term : BOOLEAN_VALUES[1];
    if (spelling === '0' || spelling === 'false') return lexical === 'false' ? term : BOOLEAN_VALUES[0];
    return term;
  }
  if (datatype === `${XSD}date` && DATE.test(lexical) && lexical.length === 10) return st('date', ...DATE.exec(lexical).slice(1).map(BigInt));
  if (INTEGER.has(datatype) && /^[+-]?\d+$/.test(lexical)) return BigInt(lexical);
  if (datatype === `${XSD}decimal`) return decimalTerm(lexical) ?? term;
  if (FLOAT.has(datatype) && Number.isFinite(Number(lexical)) && lexical.trim() !== '') return Number(lexical);
  // A SPARQL CDT list is a list of its elements' values, a map a list of
  // [key, value] pairs, and null the name null.
  const composite = kind.name === 'datatype' ? cdtValue(lexical, datatype) : null;
  if (composite) return cdtTerm(composite, rdfValue);
  return term;
}

// Keep the quoted terms intact. When inspecting their triples, expose the
// same view of literal values as in the surrounding LE or LN sentences.
function graphLiterals(term, found) {
  const values = [term];
  while (values.length) {
    const value = values.pop();
    if (!(value instanceof Struct)) continue;
    const normal = rdfValue(value);
    if (normal === value) {
      for (const arg of value.args) values.push(arg);
    } else {
      const head = st('le:graph_literal', value, normal);
      found.set(javascript(head), head);
    }
  }
}
