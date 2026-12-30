// RDF data as the facts of Logic Markdown relations (MD-SPEC Section 3.1):
// the values of RDF terms, and the triples that the properties and classes
// under ## Data select, from the data itself or from the working graph and
// the reports of the RDF profiles (Section 3.3).
import { decimalTerm } from './le-decimal.js';
import { readDate } from './md-decimal.js';
import { MESSAGE_NS } from './messages.js';
import { RDF, XSD } from './namespaces.js';
import { DEFAULT_GRAPH } from './rdf.js';
import { EyemindError, Struct, Var } from './terms.js';
import { write } from './writer.js';

const INTEGERS = new Set(['integer', 'long', 'int', 'short', 'byte', 'nonNegativeInteger', 'positiveInteger', 'nonPositiveInteger', 'negativeInteger',
  'unsignedLong', 'unsignedInt', 'unsignedShort', 'unsignedByte']);
const isIri = (term) => term instanceof Struct && term.name === 'iri';

// Numbers and dates become those of facts. Every other literal is its text,
// so a comparison that needs a number or date stops instead of guessing.
export function rdfValue(term) {
  if (typeof term === 'string') return term.normalize();
  if (!(term instanceof Struct)) return term;
  if (term.name === 'triple') return new Struct('triple', term.args.map(rdfValue));
  if (term.name !== 'literal') return term;
  const [lexical, kind] = term.args, text = lexical.replace(/^[\t\n\r ]+|[\t\n\r ]+$/g, '');
  const type = kind.name === 'datatype' && kind.args[0].startsWith(XSD) ? kind.args[0].slice(XSD.length) : null;
  if (INTEGERS.has(type) && /^[-+]?\d+$/.test(text)) return BigInt(text);
  if (type === 'decimal') {
    const decimal = decimalTerm(text);
    if (decimal) return decimal.args[1] === 0n ? decimal.args[0] : decimal;
  }
  if ((type === 'double' || type === 'float') && /^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?$/.test(text) && Number.isFinite(Number(text))) return Number(text);
  if (type === 'date' && /^\d{4}-\d{2}-\d{2}$/.test(text)) return readDate(text) ?? lexical;
  if (type === 'boolean' && /^(?:true|false|1|0)$/.test(text)) return text === '1' ? 'true' : text === '0' ? 'false' : text;
  return lexical.normalize();
}

// The places of a relation after those for the value: none, one for where a
// triple stands, or two for the graph and the message.
const places = (relation) => relation.args.length - (relation.isClass ? 1 : 2);
export const readsMessages = (relation) => places(relation) === 2;

// What stands for the default graph of a message in the place of its graph.
// It is a text, so no message can give a named graph this name.
const DEFAULT_PLACE = 'default graph';

// The graph and the message of each node that describes triples in a replayed
// log, by the node as text: the payload itself, or a named graph of it.
function describedGraphs(inputs) {
  const names = new Map(), found = new Map();
  const about = (local) => inputs.flatMap(({ quads }) => quads).filter(([, p]) => isIri(p) && p.args[0] === `${MESSAGE_NS}${local}`);
  for (const [node, , name] of about('graphName')) names.set(write(node), name);
  for (const [, , payload] of about('payload')) found.set(write(payload), { node: payload, graph: DEFAULT_PLACE, message: payload });
  for (const [payload, , node] of about('namedGraph')) {
    if (found.has(write(payload)) && names.has(write(node))) found.set(write(node), { node, graph: names.get(write(node)), message: payload });
  }
  return found;
}

// The same as facts, for the rules that read the working graph of profiles.
export const messageFacts = (inputs, relations) => (relations.some(readsMessages)
  ? [...describedGraphs(inputs).values()].map(({ node, graph, message }) => new Struct('md:message', [node, graph, message])) : []);

// The facts { name, args, file } that data inputs { name, quads, log } state
// through the relations under ## Data, each { name, iri, isClass, args }. A
// last place more than the value needs says where a triple stands: its named
// graph, or in a replayed RDF Message Log the payload that describes it. Two
// more places hold the graph and the message of a triple in such a log.
export function dataFacts(inputs, relations) {
  checkData(inputs, relations);
  const properties = new Map(), classes = new Map();
  for (const relation of relations) {
    const index = relation.isClass ? classes : properties;
    index.set(relation.iri, [...index.get(relation.iri) ?? [], relation]);
  }
  const facts = new Map(), described = relations.some(readsMessages) ? describedGraphs(inputs) : new Map();
  // Only a relation with a place for the message reads a payload, so the
  // triples of two messages are never taken for those of one.
  const state = (s, p, o, place, file, inPayload) => {
    if (!isIri(p)) return;
    const found = (properties.get(p.args[0]) ?? []).map((relation) => [relation, [s, o]]);
    if (p.args[0] === `${RDF}type` && isIri(o)) found.push(...(classes.get(o.args[0]) ?? []).map((relation) => [relation, [s]]));
    for (const [relation, values] of found) {
      const count = places(relation), message = count === 2 && inPayload ? described.get(write(place)) : null;
      if (count === 2 ? !message : count === 1 ? place === DEFAULT_GRAPH : inPayload) continue;
      const args = [...values, ...(message ? [message.graph, message.message] : count ? [place] : [])].map(rdfValue);
      const key = write(new Struct(relation.name, args));
      if (!facts.has(key)) facts.set(key, { name: relation.name, args, file });
    }
  };
  for (const { name, quads } of inputs) {
    const file = String(name).replace(/^.*[\\/]/, '');
    for (const [s, p, o, graph] of quads) {
      state(s, p, o, graph, file, false);
      if (isIri(p) && p.args[0] === `${MESSAGE_NS}triple` && o instanceof Struct && o.name === 'triple') state(...o.args, s, file, true);
    }
  }
  return [...facts.values()];
}

// Refuse data that no item can read.
function checkData(inputs, relations) {
  const [first] = inputs;
  if (first && !relations.length) throw new EyemindError(`${first.name}: Logic Markdown reads RDF data through a relation named by its property, such as [age](https://example.org/age)(?person, ?years), or an item under ## Data such as - age(?person, ?years) is [age](https://example.org/age)`);
  const log = inputs.find((input) => input.log);
  if (log && !relations.some((relation) => places(relation) || relation.iri.startsWith(MESSAGE_NS))) {
    throw new EyemindError(`${log.name}: no relation can read this replayed RDF Message Log; give one a last place for the message, as in age(?person, ?years, ?message), or read each message on its own with --stream-messages`);
  }
}

const v = (name) => new Var(name);
const st = (name, ...args) => new Struct(name, args);
const isPlaced = (graph) => st('not_identical', graph, DEFAULT_GRAPH);

// The rules { head, body, at } that state the same facts from the relations
// of a compiled profile: its triples, { name, arity }, with or without graph.
export function dataRules(inputs, relations, triples) {
  checkData(inputs, relations);
  const rules = [];
  for (const relation of relations) {
    const { name, iri, isClass, at } = relation, count = places(relation), hasPlace = count === 1;
    const [s, o, value, graph, payload, node] = ['S', 'O', 'V', 'G', 'M', 'N'].map(v);
    const [predicate, object] = isClass ? [`${RDF}type`, st('iri', iri)] : [iri, o];
    const values = isClass ? [] : [st('md:value', o, value)], shown = isClass ? [s] : [s, value];
    const state = (args, body) => rules.push({ head: st('$md:' + name, ...args), body, at });
    for (const { name, arity } of triples) {
      if (arity === 4) {
        const triple = (...terms) => st(name, ...terms);
        if (count === 2) {
          const inner = st('triple', s, st('iri', predicate), object), where = v('W');
          if (name === 'rdf') state([...shown, graph, payload], [triple(node, st('iri', `${MESSAGE_NS}triple`), inner, where), st('md:message', node, graph, payload), ...values]);
          continue;
        }
        // OWL can conclude about a literal, which no table column of subjects holds.
        state(hasPlace ? [...shown, graph] : shown, [triple(s, st('iri', predicate), object, graph), st('md:resource', s), ...(hasPlace ? [isPlaced(graph)] : []), ...values]);
        if (hasPlace && name === 'rdf') {
          state([...shown, payload], [triple(payload, st('iri', `${MESSAGE_NS}triple`), st('triple', s, st('iri', predicate), object), graph), ...values]);
        }
      } else if (!count) state(shown, [st(name, s, st('iri', predicate), object), st('md:resource', s), ...values]);
    }
  }
  return rules;
}

// The values of RDF terms as LS. The literals and triple terms of the data
// have theirs stated as facts, and a literal that a profile makes is read by rules.
export function valueRules(inputs) {
  const given = new Map();
  const add = (term) => {
    if (!(term instanceof Struct) || (term.name !== 'literal' && term.name !== 'triple')) return;
    const key = write(term);
    if (given.has(key)) return;
    given.set(key, st('md:literal', term, rdfValue(term)));
    if (term.name === 'triple') term.args.forEach(add);
  };
  for (const { quads } of inputs) for (const [, , object] of quads) add(object);
  return { facts: [...given.values()], rules: VALUE_RULES };
}

const VALUE_RULES = String.raw`
implied_by(struct('md:resource', T), [not(functor(T, 'literal', 2)), is_compound(T)])
implied_by(struct('md:value', T, V), once(or(struct('md:literal', T, V), struct('md:made', T, V))))
implied_by(struct('md:made', T, T), not(functor(T, 'literal', 2)))
implied_by(struct('md:made', literal(L, lang(_)), L), 'true')
implied_by(struct('md:made', literal(L, lang(_, _)), L), 'true')
implied_by(struct('md:made', literal(L, datatype(D)), V), once(or([struct('md:typed', D, K), struct('md:read', K, L, V)], unify(V, L))))
${[...INTEGERS].map((type) => `fact(struct('md:typed', '${XSD}${type}', 'integer'))`).join('\n')}
fact(struct('md:typed', '${XSD}decimal', 'decimal'), struct('md:typed', '${XSD}double', 'float'), struct('md:typed', '${XSD}float', 'float'), struct('md:typed', '${XSD}boolean', 'boolean'), struct('md:typed', '${XSD}date', 'date'))
implied_by(struct('md:read', 'integer', L, V), [regex_find('^[ \\t\\n\\r]*([+-]?[0-9]+)[ \\t\\n\\r]*$', L, [_, I]), struct('md:digits', I, V)])
implied_by(struct('md:read', 'decimal', L, V), [struct('md:srl_decimal_text', L, decimal(C, S)), struct('md:shortest', C, S, V)])
implied_by(struct('md:read', 'float', L, V), [float64('parse', L, 0, V), is_float(V)])
implied_by(struct('md:read', 'boolean', L, V), [regex_find('^[ \\t\\n\\r]*(true|false|1|0)[ \\t\\n\\r]*$', L, [_, B]), struct('md:truth', B, V)])
implied_by(struct('md:read', 'date', L, struct('$date', Y, M, D)), [regex_find('^[ \\t\\n\\r]*([0-9]{4})-([0-9]{2})-([0-9]{2})[ \\t\\n\\r]*$', L, [_, A, B, C]), struct('md:digits', A, Y), struct('md:digits', B, M), struct('md:digits', C, D), gt(Y, 0), gt(M, 0), le(M, 12), struct('md:days', Y, M, N), gt(D, 0), le(D, N)])
implied_by(struct('md:digits', L, N), [atom_chars(L, Cs), number_chars(N, Cs)])
implied_by(struct('md:days', Y, M, N), once(or([not_identical(M, 2), is(N, add(30, mod(add(M, floordiv(M, 8)), 2)))], or([eq(mod(Y, 4), 0), or(ne(mod(Y, 100), 0), eq(mod(Y, 400), 0)), unify(N, 29)], unify(N, 28)))))
fact(struct('md:truth', 'true', 'true'), struct('md:truth', '1', 'true'), struct('md:truth', 'false', 'false'), struct('md:truth', '0', 'false'))
`.trim();
