// JSON-LD Rules (.jrl): rules whose patterns are JSON-LD graphs.
// A statement's if and then are anonymous named graphs written as ordinary
// node objects; its and list holds ordered Logic Script goals. Queries
// project through private predicates without asserting their answers.
import { DEFAULT_GRAPH, parseRdf, writeRdf } from './rdf.js';
import { canonicalize } from './rdfc.js';
import { canonicalGraph } from './jrl-graph.js';
import { EMPTY, EyemindError, Struct, Var, compareText, identity, isGround, listFromItems, properListItems } from './terms.js';
import { floatText, quote, write } from './writer.js';

export const JRL = 'https://eyereasoner.github.io/eyemind/jsonld-rules#';
export const JRL_CONTEXT_URL = 'https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld';
const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
const XSD = 'http://www.w3.org/2001/XMLSchema#';
const VARIABLE = `${JRL}var/`;

// The published context, also served at JRL_CONTEXT_URL. A run never
// fetches it: the processor supplies this copy for that URL.
export const JRL_CONTEXT = {
  '@context': {
    '@version': 1.1,
    '@protected': true,
    jrl: JRL,
    var: VARIABLE,
    rdf: RDF,
    rdfs: 'http://www.w3.org/2000/01/rdf-schema#',
    xsd: XSD,
    Program: 'jrl:Program',
    Fact: 'jrl:Fact',
    Rule: 'jrl:Rule',
    RestrictedRule: 'jrl:RestrictedRule',
    BackwardRule: 'jrl:BackwardRule',
    Query: 'jrl:Query',
    Contradiction: 'jrl:Contradiction',
    Tabled: 'jrl:Tabled',
    Float: 'jrl:Float',
    String: 'jrl:String',
    statements: { '@id': 'jrl:statements', '@container': '@list' },
    if: { '@id': 'jrl:if', '@container': '@graph' },
    and: { '@id': 'jrl:and', '@container': '@list' },
    then: { '@id': 'jrl:then', '@container': '@graph' },
    graph: { '@id': 'jrl:graph', '@container': '@graph' },
    quote: { '@id': 'jrl:quote', '@container': '@graph' },
    unquote: { '@id': 'jrl:unquote', '@type': '@id' },
    call: 'jrl:call',
    args: { '@id': 'jrl:args', '@container': '@list' },
    list: { '@id': 'jrl:list', '@container': '@list' },
    tail: 'jrl:tail',
    arity: 'jrl:arity',
    comment: 'rdfs:comment',
    // FactsFrom names its document only within itself.
    FactsFrom: { '@id': 'jrl:FactsFrom', '@context': { document: { '@id': 'jrl:document', '@type': '@id' } } },
    // A proof and a check report name their parts only within themselves,
    // so these names never constrain the context of a program.
    Proof: {
      '@id': 'jrl:Proof',
      '@context': {
        '@propagate': true,
        Claim: 'jrl:Claim',
        Statement: 'jrl:Statement',
        Step: 'jrl:Step',
        Listing: 'jrl:Listing',
        CallTable: 'jrl:CallTable',
        term: 'jrl:term',
        fact: 'jrl:fact',
        by: 'jrl:by',
        bindings: { '@id': 'jrl:bindings', '@container': '@list' },
        variable: 'jrl:variable',
        value: 'jrl:value',
        uses: { '@id': 'jrl:uses', '@container': '@list' },
        pattern: 'jrl:pattern',
        facts: { '@id': 'jrl:facts', '@container': '@list' },
        goal: 'jrl:goal',
        answers: { '@id': 'jrl:answers', '@container': '@list' },
      },
    },
    CheckReport: {
      '@id': 'jrl:CheckReport',
      '@context': {
        '@propagate': true,
        earl: 'http://www.w3.org/ns/earl#',
        outcome: { '@id': 'earl:outcome', '@type': '@id' },
        valid: 'jrl:valid',
        claims: 'jrl:claims',
        steps: 'jrl:steps',
        answers: { '@id': 'jrl:answers', '@container': '@list' },
        halted: 'jrl:halted',
        failures: { '@id': 'jrl:failures', '@container': '@list' },
        detail: 'jrl:detail',
        subject: 'jrl:subject',
      },
    },
  },
};

const isIri = (term) => term instanceof Struct && term.name === 'iri';
const isBlank = (term) => term instanceof Struct && term.name === 'bnode';
const isWitness = (name) => name.startsWith('W_');
const STATEMENTS = new Set(['Fact', 'Rule', 'RestrictedRule', 'BackwardRule', 'Query', 'Contradiction', 'Tabled', 'FactsFrom']);
// The relations the compiled program states itself, by name and arity.
const PRIVATE = new Set(['rdf/4', 'result_rdf/4', 'jrl_result/1']);
const SYNTAX = new Set(['call', 'args', 'list', 'tail']);
const QUOTE = `${JRL}quote`;
const UNQUOTE = `${JRL}unquote`;
const RDF_FUNCTIONS = new Map([
  ['rdf_add', ['srl_add', 3]], ['rdf_sub', ['srl_sub', 3]], ['rdf_mul', ['srl_mul', 3]], ['rdf_div', ['srl_div', 3]],
  ['rdf_equal', ['srl_equal', 3]], ['rdf_order', ['srl_order', 3]],
  ...['count', 'count_distinct', 'sum', 'min', 'max'].map((name) => [`rdf_${name}`, [`srl_${name}`, 2, 'srl_aggregates']]),
]);

// Derived resources may be witnesses, and a call can construct an arbitrary
// LS term. Check the RDF representation before exposing such a binding.
export const JRL_RDF_CHECKS = String.raw`implied_by(jrl_iri(iri(I)), jrl_iri_text(I))
implied_by(jrl_iri_text(I), [is_atom(I), regex_match('^[A-Za-z][A-Za-z0-9+.-]*:', I)])
implied_by(jrl_resource(X), jrl_iri(X))
fact(jrl_resource(bnode(_, _)), jrl_resource(skolem(_, _, _)))
implied_by(jrl_object(X), jrl_resource(X))
implied_by(jrl_object(X), is_number(X))
implied_by(jrl_object(literal(L, datatype(D))), [is_atom(L), jrl_iri_text(D)])
implied_by(jrl_object(literal(L, lang(Tag))), [is_atom(L), jrl_lang(Tag)])
implied_by(jrl_object(literal(L, lang(Tag, Dir))), [is_atom(L), jrl_lang(Tag), or(unify(Dir, 'ltr'), unify(Dir, 'rtl'))])
implied_by(jrl_lang(Tag), [is_atom(Tag), regex_match('^[a-zA-Z]+(-[a-zA-Z0-9]+)*$', Tag)])
implied_by(jrl_object(triple(S, P, O)), [jrl_resource(S), jrl_iri(P), jrl_object(O)])
fact(jrl_object(graph(_)))
implied_by(jrl_subject(X), jrl_resource(X))
fact(jrl_subject(graph(_)))
implied_by(jrl_graph(X), jrl_resource(X))
fact(jrl_graph('default_graph'))
`;

// Explicit quote patterns match their triples in both directions. Local
// blank nodes take distinct labels, and captures take closed values in
// their standalone canonical form, even when they match a nested quote.
export const JRL_GRAPH_TERMS = String.raw`implied_by(jrl_quoted(G, P, Ls), [is_nonvar(G), jrl_qm(G, G, P), jrl_qblanks(Ls), jrl_qdistinct(Ls)])
implied_by(jrl_qm(_, T, P), [is_var(P), unify(T, P)])
implied_by(jrl_qm(G, T, P), [is_nonvar(P), functor(P, N, A), once(or(and(unify(N, 'jrl_capture'), unify(A, 1), unify(K, 'capture')), or(and(unify(N, 'graph'), unify(A, 1), unify(K, 'graph')), unify(K, 'term')))), jrl_qm_(K, G, T, P)])
implied_by(jrl_qm_('capture', G, T, jrl_capture(V)), jrl_qvalue(G, T, V))
implied_by(jrl_qm_('graph', G, T, graph(Ps)), [is_nonvar(T), unify(T, graph(Ts)), jrl_qcover(G, Ps, Ts), jrl_qcovered(G, Ts, Ps)])
implied_by(jrl_qm_('term', G, T, P), [is_nonvar(T), univ(P, [N, ...Ps]), univ(T, [N, ...Ts]), jrl_qargs(G, Ts, Ps)])
fact(jrl_qargs(_, [], []))
implied_by(jrl_qargs(G, [T, ...Ts], [P, ...Ps]), [jrl_qm(G, T, P), jrl_qargs(G, Ts, Ps)])
fact(jrl_qcover(_, [], _))
implied_by(jrl_qcover(G, [P, ...Ps], Ts), [jrl_qmember(T, Ts), jrl_qm(G, T, P), jrl_qcover(G, Ps, Ts)])
fact(jrl_qcovered(_, [], _))
implied_by(jrl_qcovered(G, [T, ...Ts], Ps), [once(and(jrl_qmember(P, Ps), jrl_qm(G, T, P))), jrl_qcovered(G, Ts, Ps)])
implied_by(jrl_qmember(X, [X, ..._]), 'true')
implied_by(jrl_qmember(X, [_, ...R]), jrl_qmember(X, R))
fact(jrl_qblanks([]))
implied_by(jrl_qblanks([V, ...Vs]), [is_nonvar(V), unify(V, qbnode(_)), jrl_qblanks(Vs)])
fact(jrl_qdistinct([]))
implied_by(jrl_qdistinct([X, ...R]), [not(jrl_qmember(X, R)), jrl_qdistinct(R)])
implied_by(jrl_qvalue(_, T, V), [is_var(T), unify(T, V)])
implied_by(jrl_qvalue(G, T, V), [is_nonvar(T), functor(T, N, A), once(or(and(unify(N, 'qbnode'), unify(A, 1), unify(K, 'local')), or(and(unify(N, 'graph'), unify(A, 1), unify(K, 'graph')), unify(K, 'term')))), jrl_qvalue_(K, G, T, V)])
implied_by(jrl_qvalue_('graph', G, T, V), rdf_canonical_subgraph(G, T, V))
implied_by(jrl_qvalue_('term', G, T, V), [univ(T, [N, ...Ts]), jrl_qvalues(G, Ts, Vs), univ(V, [N, ...Vs])])
fact(jrl_qvalues(_, [], []))
implied_by(jrl_qvalues(G, [T, ...Ts], [V, ...Vs]), [jrl_qvalue(G, T, V), jrl_qvalues(G, Ts, Vs)])
// A free variable can still be returned by a universally quantified fact.
implied_by(jrl_open_term(T), once(or(is_var(T), and(is_compound(T), univ(T, [_, ...As]), jrl_open_items(As)))))
implied_by(jrl_open_items([T, ...Ts]), or(jrl_open_term(T), jrl_open_items(Ts)))
// jrl_unquoted(G, S, P, O): a triple of the graph term G, unquoted. G's own
// blank nodes become blank nodes of the data, one for each graph term and
// blank node, labelled by the SHA-256 digest of their canonical text; graph
// terms inside the triple stay graph terms.
implied_by(jrl_unquoted(G, S, P, O), [is_ground(G), rdf_canonical_graph(G, graph(Ts)), jrl_qmember(rdf(S0, P0, O0), Ts), jrl_qassert(graph(Ts), S0, S), jrl_qassert(graph(Ts), P0, P), jrl_qassert(graph(Ts), O0, O), jrl_subject(S), jrl_iri(P), jrl_object(O)])
implied_by(jrl_qassert(G, X, Y), [jrl_qplace(G, X, T), once(or(rdf_canonical_graph(T, Y), unify(T, Y)))])
implied_by(jrl_qown(graph(Ts), L), [jrl_qmember(rdf(S, P, O), Ts), jrl_qmember(qbnode(L), [S, P, O])])
implied_by(jrl_qown(graph(Ts), L), [findall(1, jrl_qchild(Ts, L), [_, _, ..._])])
implied_by(jrl_qchild(Ts, L), [jrl_qmember(rdf(S, P, O), Ts), jrl_qmember(T, [S, P, O]), once(jrl_qcontains(T, L))])
implied_by(jrl_qcontains(graph(Ts), L), [jrl_qmember(rdf(S, P, O), Ts), jrl_qmember(T, [S, P, O]), or(identical(T, qbnode(L)), jrl_qcontains(T, L))])
implied_by(jrl_qplace(G, X, Y), [functor(X, N, A), once(or(and(unify(N, 'qbnode'), unify(A, 1), unify(K, 'local')), or(and(unify(A, 0), unify(K, 'atomic')), unify(K, 'term')))), jrl_qplace_(K, G, X, Y)])
implied_by(jrl_qplace_('local', G, qbnode(L), Y), once(or(and(jrl_qown(G, L), term_text(f(G, L), T), digest('sha256', T, D), unify(Y, bnode('<JSON-LD Rules unquoted>', D))), unify(Y, qbnode(L)))))
fact(jrl_qplace_('atomic', _, X, X))
implied_by(jrl_qplace_('term', G, X, Y), [univ(X, [N, ...As]), jrl_qplaces(G, As, Bs), univ(Y, [N, ...Bs])])
fact(jrl_qplaces(_, [], []))
implied_by(jrl_qplaces(G, [A, ...As], [B, ...Bs]), [jrl_qplace(G, A, B), jrl_qplaces(G, As, Bs)])
`;

const datatype = (term, iri) => term instanceof Struct && term.name === 'literal' &&
  term.args[1].name === 'datatype' && term.args[1].args[0] === iri;

// The script constructs terms regardless of their names. Only the emitted
// statement itself can state a clause, and integer literals keep every digit.
function source(term) {
  if (term instanceof Var) return term.name;
  if (term instanceof Struct) return `struct(${[quote(term.name), ...term.args.map(source)].join(', ')})`;
  if (typeof term === 'bigint') return `${term}n`;
  if (typeof term === 'number') return `float(${floatText(term)})`;
  return quote(term);
}

function variables(terms) {
  const found = new Set(), pending = [...terms];
  while (pending.length) {
    const term = pending.pop();
    if (term instanceof Var) found.add(term.name);
    if (term instanceof Struct) for (const arg of term.args) pending.push(arg);
  }
  return found;
}

const isQuad = (term) => term instanceof Struct && term.name === 'rdf' && term.args.length === 4;

// The relation each RDF function compiles to, with the number of its inputs:
// every argument but the result.
const FUNCTION_INPUTS = new Map([...RDF_FUNCTIONS.values()].map(([name, arity]) => [name, arity - 1]));

// A statement's premises as goals in written order. An RDF function whose
// inputs no goal before it certainly binds waits for them: it becomes
// when_ground([Inputs], Call), which runs once Inputs is ground, or when
// nothing else of the premises is left (LS-SPEC Section 8.1). A triple
// pattern, a graph goal and any other call count as binding their
// variables, and a backward rule's head as bound by its caller, so that a
// call with an unbound head fails rather than waiting on a recursive goal.
function waiting(premises, given) {
  const bound = new Set(given);
  return premises.map((goal) => {
    const count = goal instanceof Struct ? FUNCTION_INPUTS.get(goal.name) : undefined;
    const inputs = count === goal.args?.length - 1 ? [...variables(goal.args.slice(0, count))] : [];
    if (inputs.every((name) => bound.has(name))) {
      for (const name of variables([goal])) bound.add(name);
      return goal;
    }
    return new Struct('when_ground', [listFromItems([listFromItems(inputs.map((name) => new Var(name)))]), goal]);
  });
}

// JSON-LD's unordered graph contents give the same clauses even when a
// control can observe which match the search finds first.
export function orderedJrlDataset(quads) {
  const { issued } = canonicalize(quads);
  const rename = (term) => {
    if (isBlank(term)) return new Struct('bnode', [term.args[0], issued.get(write(term))]);
    if (term instanceof Struct && term.name === 'triple') return new Struct('triple', term.args.map(rename));
    return term;
  };
  const ordered = new Map();
  for (const quad of quads) {
    const key = writeRdf([quad], { format: 'n-quads', blankLabel: (term) => issued.get(write(term)) });
    ordered.set(key, quad.map(rename));
  }
  return [...ordered.keys()].sort(compareText).map((key) => ordered.get(key));
}

// A program's quads in search order. The statement list orders the
// statements, so only what each statement holds needs an order of its own:
// every connected part of the program apart from the cells of that list is
// put in canonical order on its own, and the parts are numbered by the place
// of the statement they hold. A long program is thus no long chain of blank
// nodes for canonicalization to follow.
export function orderedProgramDataset(quads) {
  const STATEMENTS_LIST = `${JRL}statements`, FIRST = `${RDF}first`, REST = `${RDF}rest`;
  const blanksOf = (term, out = []) => {
    if (isBlank(term)) out.push(write(term));
    else if (term instanceof Struct && term.name === 'triple') term.args.forEach((arg) => blanksOf(arg, out));
    return out;
  };
  const isDefault = (graph) => graph === DEFAULT_GRAPH;
  // The cells of each statement list, and the place of each statement.
  const rests = new Map(), firsts = new Map();
  for (const [subject, predicate, object, graph] of quads) {
    if (!isDefault(graph) || !isBlank(subject)) continue;
    if (predicate.args[0] === REST) rests.set(write(subject), object);
    if (predicate.args[0] === FIRST) firsts.set(write(subject), object);
  }
  const cells = new Map(), places = new Map();
  for (const [, predicate, object, graph] of quads) {
    if (!isDefault(graph) || predicate.args[0] !== STATEMENTS_LIST) continue;
    for (let cell = object, place = 0; isBlank(cell) && !cells.has(write(cell)); cell = rests.get(write(cell)), place++) {
      cells.set(write(cell), place);
      const statement = firsts.get(write(cell));
      if (statement !== undefined) for (const label of blanksOf(statement)) if (!places.has(label)) places.set(label, place);
    }
  }
  const skeleton = (quad) => isDefault(quad[3]) && (quad[1].args[0] === STATEMENTS_LIST ||
    (isBlank(quad[0]) && cells.has(write(quad[0])) && (quad[1].args[0] === FIRST || quad[1].args[0] === REST)));
  // Connected parts: blank nodes, named graphs included, that share a quad.
  const parent = new Map();
  const find = (x) => {
    while (parent.get(x) !== x) {
      parent.set(x, parent.get(parent.get(x)));
      x = parent.get(x);
    }
    return x;
  };
  const join = (a, b) => parent.set(find(a), find(b));
  const parts = new Map();
  const ground = [];
  for (const quad of quads) {
    if (skeleton(quad)) continue;
    const labels = [...blanksOf(quad[0]), ...blanksOf(quad[2]), ...(isBlank(quad[3]) ? [write(quad[3])] : [])];
    if (!labels.length) {
      ground.push(quad);
      continue;
    }
    for (const label of labels) if (!parent.has(label)) parent.set(label, label);
    for (const label of labels.slice(1)) join(labels[0], label);
  }
  for (const quad of quads) {
    if (skeleton(quad)) continue;
    const [label] = [...blanksOf(quad[0]), ...blanksOf(quad[2]), ...(isBlank(quad[3]) ? [write(quad[3])] : [])];
    if (label === undefined) continue;
    const root = find(label);
    if (!parts.has(root)) parts.set(root, []);
    parts.get(root).push(quad);
  }
  // A part needs a canonical order only where it has a choice to make: two
  // values of one field, or two triple patterns in one pattern graph. A
  // logical term is a tree whose lists give its order, so a part of calls,
  // arguments and variables keeps the order it was read in.
  const STRUCTURE = new Set([`${JRL}call`, `${JRL}args`, `${JRL}list`, `${JRL}tail`, `${JRL}arity`, FIRST, REST]);
  const fixedOrder = (part) => {
    const fields = new Set(), patterns = new Map();
    for (const [subject, predicate, , graph] of part) {
      const field = `${write(subject)} ${predicate.args[0]} ${isDefault(graph) ? '' : write(graph)}`;
      if (fields.has(field)) return false;
      fields.add(field);
      if (isDefault(graph) || STRUCTURE.has(predicate.args[0])) continue;
      const g = write(graph);
      if (patterns.has(g)) return false;
      patterns.set(g, true);
    }
    return true;
  };
  // Each other part in canonical order, named by the first statement it holds.
  const issued = new Map(), first = new Map();
  for (const label of parent.keys()) {
    const root = find(label), place = places.get(label) ?? Infinity;
    if (!(first.get(root) <= place)) first.set(root, place);
  }
  const numbered = [...parts.entries()].filter(([, part]) => !fixedOrder(part)).map(([root, part]) => {
    const place = first.get(root);
    const { issued: labels } = canonicalize(part);
    const text = writeRdf(part, { format: 'n-quads', blankLabel: (term) => labels.get(write(term)) });
    return { place, text, labels };
  }).sort((a, b) => a.place - b.place || compareText(a.text, b.text));
  numbered.forEach(({ labels }, index) => {
    for (const [label, canonical] of labels) issued.set(label, `p${index}_${canonical}`);
  });
  for (const [label, place] of cells) issued.set(label, `list${place}`);
  const rename = (term) => {
    if (isBlank(term)) return new Struct('bnode', [term.args[0], issued.get(write(term)) ?? term.args[1]]);
    if (term instanceof Struct && term.name === 'triple') return new Struct('triple', term.args.map(rename));
    return term;
  };
  const ordered = new Map();
  for (const quad of quads) {
    const key = writeRdf([quad], { format: 'n-quads', blankLabel: (term) => issued.get(write(term)) ?? write(term) });
    ordered.set(key, quad.map(rename));
  }
  return [...ordered.keys()].sort(compareText).map((key) => ordered.get(key));
}

export function compileJsonLdRules(text, { filename, base, scope, loadDocument, patterns: first = 0 }) {
  const error = (message) => { throw new EyemindError(`${filename}: ${message}`); };
  const loader = (url) => {
    if (url === JRL_CONTEXT_URL) return { document: JRL_CONTEXT, documentUrl: url };
    if (!loadDocument) throw new EyemindError(`cannot read the context ${url}`);
    return loadDocument(url);
  };
  let quads;
  try {
    quads = orderedProgramDataset(parseRdf(text, { format: 'json-ld', base, scope, loadDocument: loader }).quads);
  } catch (cause) {
    error(cause.message);
  }

  // The fields of every node, per graph, and each graph's triples in the
  // canonical N-Quads order.
  const graphs = new Map(), triples = new Map(), programs = [];
  const DEFAULT = identity(DEFAULT_GRAPH);
  for (const quad of quads) {
    const [subject, predicate, object, graph] = quad;
    const g = identity(graph), key = identity(subject), property = predicate.args[0];
    if (!graphs.has(g)) { graphs.set(g, new Map()); triples.set(g, []); }
    triples.get(g).push(quad);
    const nodes = graphs.get(g);
    if (!nodes.has(key)) nodes.set(key, new Map());
    const fields = nodes.get(key);
    if (!fields.has(property)) fields.set(property, new Map());
    fields.get(property).set(identity(object), object);
    if (g !== DEFAULT) continue;
    if (property === `${RDF}type` && isIri(object) && object.args[0] === `${JRL}Program`) programs.push(subject);
    if (property === `${JRL}where` || property === `${JRL}subject`) {
      error('write patterns as JSON-LD graphs in if and then, and ordered goals in and; see JRL-SPEC Section 3');
    }
  }
  if (programs.length !== 1) error('expected one JSON-LD Rules Program');

  // Graph terms: nodes with a quote field. A graph term may span several
  // graphs, one per item of its quote array, and its level is its quote
  // node, in the graph it occurs in. A blank node belongs to the innermost
  // graph term that holds all its occurrences.
  const levels = new Map(), quoteNodes = new Map();
  for (const [subject, predicate, object, graph] of quads) {
    if (predicate.args[0] !== QUOTE) continue;
    const level = `${identity(graph)} ${identity(subject)}`;
    levels.set(identity(object), level);
    quoteNodes.set(level, identity(graph));
  }
  const isQuote = (node, g) => quoteNodes.has(`${g} ${identity(node)}`);
  // Follow named graphs to their enclosing pattern, then list cells to
  // their statement. Each graph argument of a call has its own scope.
  const referrers = new Map(), statementNodes = new Set(), calls = new Set(), containers = new Map();
  for (const [subject, predicate, object, graph] of quads) {
    if (predicate.args[0] === `${JRL}graph`) containers.set(identity(object), identity(graph));
    if (identity(graph) !== DEFAULT) continue;
    if (predicate.args[0] === `${JRL}call`) calls.add(identity(subject));
    if (!referrers.has(identity(object))) referrers.set(identity(object), identity(subject));
    if (predicate.args[0] === `${RDF}type` && isIri(object) && STATEMENTS.has(object.args[0].slice(JRL.length))) statementNodes.add(identity(subject));
  }
  const scopeOf = (g) => {
    const seen = new Set();
    while (containers.has(g) && !seen.has(g)) {
      seen.add(g);
      g = containers.get(g);
    }
    for (let at = g; at !== undefined && !seen.has(at); at = referrers.get(at)) {
      if (calls.has(at)) return g;
      if (statementNodes.has(at)) return at;
      seen.add(at);
    }
    return null;
  };
  // The levels from a graph or level outward, ending with its statement.
  const ancestry = (g) => {
    if (g.startsWith('statement ')) return [g];
    const chain = [];
    let at = levels.get(g) ?? g;
    while (quoteNodes.has(at)) {
      chain.push(at);
      const outer = quoteNodes.get(at);
      at = levels.get(outer) ?? outer;
    }
    chain.push(`statement ${scopeOf(at)}`);
    return chain;
  };
  const homes = new Map();
  for (const [subject, , object, graph] of quads) {
    const g = identity(graph);
    if (g === DEFAULT) continue;
    const chain = ancestry(g);
    for (const node of [subject, object]) {
      if (!isBlank(node) || isQuote(node, g) || triples.has(identity(node))) continue;
      const key = `${chain.at(-1)} ${identity(node)}`, home = homes.get(key);
      const ancestors = home === undefined ? null : new Set(ancestry(home));
      homes.set(key, ancestors ? chain.find((at) => ancestors.has(at)) : chain[0]);
    }
  }
  const isLocal = (node, g) => isBlank(node) && quoteNodes.has(homes.get(`${ancestry(g).at(-1)} ${identity(node)}`));

  const fieldsOf = (node, g = DEFAULT) => graphs.get(g)?.get(identity(node));
  function values(node, property, g = DEFAULT) {
    return [...(fieldsOf(node, g)?.get(property)?.values() ?? [])];
  }
  function value(node, property, at, optional = false, g = DEFAULT) {
    const found = values(node, property, g);
    const name = property.slice(property.lastIndexOf('#') + 1);
    if (!found.length && optional) return undefined;
    if (found.length !== 1) error(`${at} needs exactly one ${name}`);
    return found[0];
  }

  // Syntax nodes a call or list consumed, per graph, so the triples left in
  // a head graph are exactly its quad patterns.
  const consumed = new Set();
  const mark = (node, g) => consumed.add(`${g} ${identity(node)}`);

  function list(node, property, at, { empty = false, optional = false, g = DEFAULT } = {}) {
    let cell = value(node, JRL + property, at, optional, g);
    const items = [], visited = new Set(), location = `${at} ${property}`;
    if (cell === undefined) return items;
    while (!isIri(cell) || cell.args[0] !== `${RDF}nil`) {
      const key = identity(cell);
      if (visited.has(key)) error(`${location} has a cyclic RDF list`);
      visited.add(key);
      mark(cell, g);
      items.push(value(cell, `${RDF}first`, location, false, g));
      cell = value(cell, `${RDF}rest`, location, false, g);
    }
    if (!items.length && !empty) error(`${location} must be a nonempty RDF list`);
    return items;
  }

  // The quads of graph patterns, which a head checks; a written call to
  // rdf/4 states its quad as LS does, generalized RDF included.
  const patterned = new WeakSet();
  const checked = (term) => isQuad(term) && patterned.has(term);
  let generalized = false;
  const claimed = new Set(), quoteTemplates = new WeakSet();
  const isGraphName = (term) => isBlank(term) && triples.has(identity(term));
  const lines = [], facts = [], library = new Set(), active = new Set();
  // Graph goals are numbered across files, blank nodes within a statement.
  let rdfQueries = false, termQueries = false, rdfChecks = false, graphTerms = false, patterns = first;
  let statement;

  // A call's name, checked once its arity is known. A call to rdf/4 matches
  // or states a quad of any terms, triple terms included, which a JSON-LD
  // graph cannot write.
  const named = new Set(), inspection = new Set();
  function nameOf(term, at) {
    if (!datatype(term, `${XSD}string`) || !term.args[0] || term.args[0] === EMPTY) error(`${at} call needs a predicate name string`);
    return term.args[0];
  }
  function checkName(name, arity, at, role, nested = false) {
    const key = `${name}/${arity}`;
    if (key === 'rdf/4') return;
    if (key === 'jrl_statement/4' || key === 'jrl_source/5') {
      if (role !== 'if') error(`${at} cannot define the read-only relation ${key}`);
      inspection.add(name);
      return;
    }
    if (name === '.' || PRIVATE.has(key) || name.startsWith('jrl_')) error(`${at} uses reserved predicate name ${name}`);
    if (RDF_FUNCTIONS.has(name) && role !== 'if' && !nested) error(`${at} cannot use an RDF function as a head`);
    if (name.startsWith('srl_')) named.add(name);
  }

  // logical: the term is an argument of a call, which LS's own rules govern.
  function variable(term, at, role, logical = false) {
    if (isBlank(term)) {
      if (role === 'fact') return term;
      if (role === 'head') error(`${at} cannot introduce a blank node; only a forward rule's then makes new nodes`);
      // Numbered within the statement, as the reader's labels are not stable.
      const key = identity(term), kind = role === 'then' ? 'W' : 'B';
      const known = statement.blanks.get(key) ?? `${kind}_${[...statement.blanks.values()].filter((name) => name.startsWith(kind)).length + 1}`;
      if (!known.startsWith(kind)) error(`${at} uses one blank node in a premise and a head; carry a binding with a var: variable`);
      statement.blanks.set(key, known);
      return new Var(known);
    }
    if (!isIri(term) || !term.args[0].startsWith(VARIABLE)) return term;
    const name = term.args[0].slice(VARIABLE.length);
    if (name === '_') {
      if (!logical && (role === 'then' || role === 'head')) error(`${at} cannot use the anonymous variable var:_ in a triple head`);
      return new Var('_');
    }
    if (!/^(?:[A-Za-z][A-Za-z0-9_]*|_[A-Za-z0-9_]+)$/.test(name)) error(`${at} has an invalid variable name ${JSON.stringify(name)}`);
    // A name an LS variable can have is that variable, so var:X is X and
    // var:_1 is _1; any other name, such as var:person, is V_person.
    return new Var(/^[A-Z_]/.test(name) ? name : `V_${name}`);
  }

  // A pattern graph: role is 'if' (a premise), 'then' (a forward head),
  // 'head' (a query or backward head) or 'fact'. Heads may hold calls.
  function patternGraph(name, at, role, graphTerm = DEFAULT_GRAPH) {
    const g = identity(name);
    if (claimed.has(g)) error(`${at} reuses a pattern graph`);
    claimed.add(g);
    const own = triples.get(g) ?? [];
    const objects = new Set(own.map(([, , object]) => identity(object)));
    const heads = [];
    for (const [subject] of own) {
      if (consumed.has(`${g} ${identity(subject)}`) || !fieldsOf(subject, g).has(`${JRL}call`)) continue;
      if (role === 'if') error(`${at} puts a call in a graph pattern; list calls in and`);
      if (objects.has(identity(subject))) continue;
      heads.push(term(subject, at, { g, role }));
    }
    for (const [subject, predicate, object] of own) {
      const property = predicate.args[0];
      if (consumed.has(`${g} ${identity(subject)}`) && !isQuote(subject, g) || property === QUOTE) continue;
      if (property === UNQUOTE) {
        // Unquoting states the triples of a graph term in this graph.
        if (role !== 'then') error(`${at} can unquote a graph term only in a forward rule's then`);
        if (fieldsOf(subject, g).size !== 1 || values(subject, UNQUOTE, g).length !== 1) error(`${at} unquote needs one graph term and no other fields`);
        if (objects.has(identity(subject))) error(`${at} unquote states triples; it is no term`);
        heads.push(new Struct('jrl_unquote', [isQuote(object, g) ? graphTermOf(object, g, at, role, null) : variable(object, at, role), graphTerm]));
        continue;
      }
      if (property === `${JRL}graph`) {
        if (graphTerm !== DEFAULT_GRAPH) error(`${at} nests a graph inside a graph`);
        if (!isGraphName(object)) error(`${at} graph needs a JSON-LD graph`);
        // One anonymous graph name covers every triple and the named
        // graph test. Printing _ at each use would make fresh variables.
        const label = role === 'if' && isIri(subject) && subject.args[0] === `${VARIABLE}_`
          ? new Var(`G_${++statement.graphTerms}`) : variable(subject, at, role);
        if (role !== 'fact' && !(label instanceof Var) && !isIri(label)) error(`${at} graph needs an IRI or variable`);
        heads.push(...patternGraph(object, at, role, label));
        // As in SPARQL's GRAPH, a graph variable of a premise names a graph.
        if (role === 'if' && label instanceof Var) heads.push(new Struct('not', [new Struct('unify', [label, DEFAULT_GRAPH])]));
        continue;
      }
      if (isQuote(subject, g) && property.startsWith(JRL) && SYNTAX.has(property.slice(JRL.length))) error(`${at} mixes quote with call or list fields`);
      if (property.startsWith(JRL) && !property.startsWith(VARIABLE)) error(`${at} uses the reserved property ${property}`);
      if (consumed.has(`${g} ${identity(object)}`) && !isQuote(object, g)) error(`${at} uses a call as an RDF object`);
      const matches = [];
      const place = (field) => isQuote(field, g) ? graphTermOf(field, g, at, role, matches) : variable(field, at, role);
      const quad = [...[subject, predicate, object].map(place), graphTerm];
      if (quad[1] instanceof Var && isWitness(quad[1].name)) error(`${at} cannot use a blank node as a predicate`);
      const triple = new Struct('rdf', quad);
      patterned.add(triple);
      heads.push(triple, ...matches);
    }
    for (const [subject] of own) {
      if (isQuote(subject, g) && !consumed.has(`${g} ${identity(subject)}`)) error(`${at} needs a graph term as the subject or object of a triple`);
    }
    return heads;
  }

  // A graph term: the triples of the graphs a quote node holds, as the LS
  // A premise uses graph/1 patterns. Heads construct canonical graphs
  // from their template and the values supplied by the premises.
  function quoted(node, g, at, role, form) {
    const key = `${g} ${identity(node)}`;
    if (form.terms.has(key)) return form.terms.get(key);
    if (['call', 'list'].some((field) => fieldsOf(node, g).has(JRL + field))) error(`${at} mixes quote with call or list fields`);
    mark(node, g);
    const items = [];
    for (const name of values(node, QUOTE, g)) {
      if (!isGraphName(name)) error(`${at} quote needs a JSON-LD graph`);
      const q = identity(name);
      if (claimed.has(q)) error(`${at} reuses a pattern graph`);
      claimed.add(q);
      for (const [subject, predicate, object] of triples.get(q)) {
        const property = predicate.args[0];
        if (property === QUOTE) continue;
        if (property === `${JRL}graph`) error(`${at} a graph term holds triples, not named graphs`);
        if (['call', 'list'].some((field) => fieldsOf(subject, q).has(JRL + field))) error(`${at} a graph term holds triples, not calls`);
        if (property.startsWith(JRL) && !property.startsWith(VARIABLE)) error(`${at} uses the reserved property ${property}`);
        items.push(new Struct('rdf', [subject, predicate, object].map((field) => inner(field, q))));
      }
    }
    function inner(field, q) {
      if (isQuote(field, q)) return quoted(field, q, at, role, form);
      if (!isLocal(field, q)) {
        const term = variable(field, at, role);
        return role === 'if' && term instanceof Var ? new Struct('jrl_capture', [term]) : term;
      }
      const key = identity(field);
      if (!form.locals.has(key)) {
        const local = role === 'if' ? new Var(`Q_${++statement.locals}`) : new Struct('qbnode', [`${statement.label}.b${form.locals.size + 1}`]);
        form.locals.set(key, local);
        if (role === 'if') form.own.push(local);
      }
      return form.locals.get(key);
    }
    const result = new Struct(role === 'if' ? 'graph' : 'rdf_quote_template', [listFromItems(items)]);
    if (role !== 'if') quoteTemplates.add(result);
    form.terms.set(key, result);
    return result;
  }

  // A graph term in a statement, compiled once however many triples use it.
  // In a premise it is a variable that a jrl_quoted goal, added to matches,
  // binds to a graph term isomorphic to the pattern; elsewhere the term itself.
  function graphTermOf(node, g, at, role, matches) {
    const key = `${g} ${identity(node)}`;
    if (statement.terms.has(key)) return statement.terms.get(key);
    const form = { terms: new Map(), locals: new Map(), own: [] };
    const pattern = quoted(node, g, at, role, form);
    let result = pattern;
    if (role === 'if') {
      if (!matches) error(`${at} matches a graph term in a triple pattern, not as an argument of a goal`);
      graphTerms = true;
      result = new Var(`G_${++statement.graphTerms}`);
      matches.push(new Struct('jrl_quoted', [result, pattern, listFromItems(form.own)]));
    } else if (isGround(pattern)) {
      result = canonicalGraph(pattern);
    }
    statement.terms.set(key, result);
    return result;
  }

  // A backward head can receive a graph from its caller. Match that value
  // before solving the premises that may require its bindings.
  function graphValue(term, goals, inputs, at, bound = null) {
    if (!(term instanceof Struct)) return term;
    if (!quoteTemplates.has(term)) {
      const args = term.args.map((arg) => graphValue(arg, goals, inputs, at, bound));
      return args.every((arg, i) => arg === term.args[i]) ? term : new Struct(term.name, args);
    }
    if (bound && [...variables([term])].some((name) => !bound.has(name))) {
      error(`${at} needs variables inside a graph term to occur in the premises`);
    }
    const value = new Var(`C_${++statement.graphTerms}`);
    if (inputs) {
      graphTerms = true;
      const locals = new Map();
      const pattern = (item) => {
        if (item instanceof Var) return new Struct('jrl_capture', [item]);
        if (!(item instanceof Struct)) return item;
        if (item.name === 'qbnode') {
          const label = item.args[0];
          if (!locals.has(label)) locals.set(label, new Var(`Q_${++statement.locals}`));
          return locals.get(label);
        }
        return new Struct(quoteTemplates.has(item) ? 'graph' : item.name, item.args.map(pattern));
      };
      const matched = pattern(term);
      inputs.push(new Struct('or', [
        new Struct('is_var', [value]),
        new Struct('jrl_quoted', [value, matched, listFromItems([...locals.values()])]),
      ]));
    }
    const canon = new Struct('rdf_canonical_graph', [term, value]);
    // Only a universally quantified Fact can supply an open quote. Its
    // template keeps the variables for callers that ask with them free.
    const open = bound === null && inputs !== null;
    goals.push(source(open ? new Struct('or', [canon, new Struct('and', [
      new Struct('jrl_open_term', [term]), new Struct('unify', [value, canonicalGraph(term)]),
    ])]) : canon));
    return value;
  }

  // A graph passed to a call, such as not or findall, becomes a predicate
  // of its own: its blank nodes stay local, as the existentials they are,
  // and a collection rests on the call's table rather than on the order of
  // derived quads.
  function graphGoal(name, at) {
    const outer = statement;
    statement = { ...outer, blanks: new Map(), terms: new Map() };
    const goals = patternGraph(name, at, 'if');
    statement = outer;
    const shared = [...variables(goals)].filter((n) => !/^[BGQ]_/.test(n) && n !== '_').sort();
    const head = shared.length ? new Struct(`jrl_pattern${++patterns}`, shared.map((n) => new Var(n))) : `jrl_pattern${++patterns}`;
    lines.push(`implied_by(${source(head)}, [${goals.map(source).join(', ')}])`);
    return head;
  }

  // Logical terms: calls, lists, variables, atoms and RDF constants.
  function term(node, at, context) {
    const { g = DEFAULT, role = 'if' } = context;
    const fields = fieldsOf(node, g);
    const forms = ['call', 'list'].filter((field) => fields?.has(JRL + field));
    if (forms.length > 1) error(`${at} mixes call and list fields`);
    if (forms.length && fields.has(QUOTE)) error(`${at} mixes quote with call or list fields`);
    const [form] = forms;
    if (form) {
      const key = `${g} ${identity(node)}`;
      if (active.has(key)) error(`${at} has a cyclic term`);
      for (const property of fields.keys()) {
        if (property.startsWith(JRL) && !SYNTAX.has(property.slice(JRL.length))) error(`${at} uses the reserved property ${property}`);
      }
      active.add(key);
      mark(node, g);
      let result;
      if (form === 'list') {
        const items = list(node, 'list', at, { empty: true, g }).map((item) => term(item, at, context));
        const tail = value(node, `${JRL}tail`, at, true, g);
        if (tail !== undefined && !items.length) error(`${at} needs a list item before its tail`);
        result = listFromItems(items, tail === undefined ? EMPTY : term(tail, at, context));
      } else {
        const name = nameOf(value(node, `${JRL}call`, at, false, g), at);
        const args = list(node, 'args', at, { empty: true, optional: true, g }).map((item) => term(item, at, { ...context, nested: true }));
        checkName(name, args.length, at, role, context.nested);
        const builtin = RDF_FUNCTIONS.get(name);
        if (builtin) {
          if (args.length !== builtin[1]) error(`${at} ${name} needs ${builtin[1]} arguments`);
          library.add(builtin[2] ?? builtin[0]);
        }
        result = args.length ? new Struct(builtin?.[0] ?? name, args) : name;
      }
      active.delete(key);
      return result;
    }
    if (isGraphName(node)) {
      if (role !== 'if') error(`${at} can use a graph pattern only as a goal`);
      return graphGoal(node, at);
    }
    if (isQuote(node, g)) return graphTermOf(node, g, at, role, null);
    if (isBlank(node) && fieldsOf(node, g)?.size) error(`${at} needs a call, a list, a graph pattern or a var: variable`);
    if (datatype(node, `${XSD}string`)) return node.args[0];
    if (datatype(node, `${JRL}String`)) return new Struct('literal', [node.args[0], new Struct('datatype', [`${XSD}string`])]);
    if (datatype(node, `${JRL}Float`)) {
      const [lexical] = node.args, number = Number(lexical);
      if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(lexical) || !Number.isFinite(number)) error(`${at} needs a finite float`);
      return number;
    }
    return variable(node, at, role, true);
  }

  const [program] = programs, statements = [];
  const requires = values(program, `${JRL}requires`);
  if (!requires.every(isIri)) error('jrl:requires needs a program IRI');
  for (const [index, node] of list(program, 'statements', 'Program', { empty: true }).entries()) {
    const at = `statement ${index + 1}`;
    statement = { blanks: new Map(), terms: new Map(), locals: 0, graphTerms: 0, label: `s${index + 1}` };
    const type = value(node, `${RDF}type`, at);
    const kind = isIri(type) && type.args[0].startsWith(JRL) ? type.args[0].slice(JRL.length) : null;
    if (!STATEMENTS.has(kind)) error(`${at} must be a Fact, Rule, RestrictedRule, BackwardRule, Query, Contradiction, Tabled or FactsFrom statement`);
    statements.push({ node, type, kind, index: index + 1, start: lines.length });
    // FactsFrom states every expression of a document of terms as a fact,
    // reading the document as data and never running it.
    if (kind === 'FactsFrom') {
      const document = value(node, `${JRL}document`, at);
      if (!isIri(document) || !/^(?:file|https?):/.test(document.args[0])) error(`${at} needs the document to read, a file or an HTTP(S) IRI`);
      const location = document.args[0].startsWith('file:') ? decodeURIComponent(new URL(document.args[0]).pathname) : document.args[0];
      lines.push(`facts_from(${quote(location)})`);
      continue;
    }
    if (kind === 'Tabled') {
      const name = nameOf(value(node, `${JRL}call`, at), at);
      if (RDF_FUNCTIONS.has(name)) error(`${at} cannot table an RDF function`);
      const arity = value(node, `${JRL}arity`, at);
      if (typeof arity !== 'bigint' || arity < 0n) error(`${at} table arity needs a nonnegative integer`);
      if (`${name}/${arity}` !== 'rdf/4') checkName(name, arity, at, 'head');
      lines.push(`tabled(${quote(name)}, ${source(arity)})`);
      continue;
    }
    const graphsOf = (property) => values(node, JRL + property).map((name) => {
      if (!isGraphName(name)) error(`${at} ${property} needs a JSON-LD graph of node objects`);
      return name;
    });
    if (kind === 'Fact') {
      if (values(node, `${JRL}if`).length || values(node, `${JRL}and`).length) error(`${at} a Fact has only then`);
      const heads = graphsOf('then').flatMap((name) => patternGraph(name, `${at} then`, 'fact'));
      if (!heads.length) error(`${at} needs facts in then`);
      for (const head of heads) {
        generalized ||= isQuad(head) && !checked(head);
        const quoteGoals = [], quoteInputs = [];
        const projected = graphValue(head, quoteGoals, quoteInputs, `${at} then`);
        if (quoteGoals.length) {
          lines.push(`implied_by(${source(projected)}, [${[...quoteInputs.map(source), ...quoteGoals].join(', ')}])`);
        } else {
          lines.push(`fact(${source(head)})`);
          facts.push(head);
        }
      }
      continue;
    }
    const matched = graphsOf('if').flatMap((name) => patternGraph(name, `${at} if`, 'if'));
    const ordered = list(node, 'and', at, { optional: true }).flatMap((item, i) => {
      const location = `${at} and goal ${i + 1}`;
      if (isGraphName(item)) return patternGraph(item, location, 'if');
      return [term(item, location, { role: 'if' })];
    });
    const premises = [...matched, ...ordered];
    if (!premises.length) error(`${at} needs a premise in if or and`);
    if (kind === 'Contradiction') {
      if (values(node, `${JRL}then`).length) error(`${at} a Contradiction has no then`);
      lines.push(`contradiction([${waiting(premises, []).map(source).join(', ')}])`);
      continue;
    }
    const forward = kind === 'Rule' || kind === 'RestrictedRule';
    const all = graphsOf('then').flatMap((name) => patternGraph(name, `${at} then`, forward ? 'then' : 'head'));
    if (!all.length) error(`${at} needs a head in then`);
    const goals = waiting(premises, kind === 'BackwardRule' ? variables(all) : []).map(source);
    // An unquoting head states each triple of its graph term, in a clause of
    // its own: jrl_unquoted gives the triples, with new nodes for the graph
    // term's own blank nodes, and checks that each is RDF.
    const unquoting = (head) => head instanceof Struct && head.name === 'jrl_unquote';
    for (const [quoted, name] of all.filter(unquoting).map((head) => head.args)) {
      const free = [...variables([quoted, name])].filter((n) => !variables(premises).has(n));
      if (free.length) error(`${at} unquotes a graph term its premises do not bind`);
      graphTerms = rdfChecks = true;
      const triple = ['U_s', 'U_p', 'U_o'].map((n) => new Var(n));
      const quoteGoals = [];
      const value = graphValue(quoted, quoteGoals, null, `${at} then`, variables(premises));
      lines.push(`implies([${[...goals, ...quoteGoals, source(new Struct('jrl_unquoted', [value, ...triple]))].join(', ')}], [${source(new Struct('rdf', [...triple, name]))}])`);
    }
    const heads = all.filter((head) => !unquoting(head));
    if (!heads.length) continue;
    if (kind === 'BackwardRule' && heads.length !== 1) error(`${at} needs exactly one backward rule head`);
    // A forward head's variable the premises leave free is a witness, as in
    // LS. A triple a query or backward rule projects needs its variables.
    const bound = variables(premises), names = variables(heads);
    for (const name of variables(heads.filter(checked))) {
      if (!forward && !bound.has(name)) error(`${at} then uses unbound variable ${name.startsWith('V_') ? name.slice(2) : name}`);
    }
    generalized ||= heads.some((head) => isQuad(head) && !checked(head));
    for (const quad of heads.filter(checked)) {
      const [, predicate] = quad.args;
      if (predicate instanceof Var && !bound.has(predicate.name)) error(`${at} cannot use a new node as a predicate`);
    }
    const witnesses = forward && [...names].some((name) => !bound.has(name));

    // A variable a premise quad binds is ground and of its position's kind,
    // unless the program states generalized quads. Check the others before
    // a head exposes them.
    const places = new Map();
    for (const quad of premises.filter(isQuad)) {
      quad.args.forEach((arg, i) => {
        if (!(arg instanceof Var)) return;
        if (!places.has(arg.name)) places.set(arg.name, new Set());
        places.get(arg.name).add('spog'[i]);
      });
    }
    // The heads of a statement form one clause, as implies(Body, Heads)
    // does, unless a head is a triple that must be checked to be RDF: then
    // each such head is a clause of its own, so that one ineligible head
    // keeps no other from being derived. Heads that share a witness stay
    // together, so that they jointly identify its firing.
    const together = kind !== 'Query' && (witnesses || !heads.some(checked));
    for (const group of together ? [heads] : heads.map((head) => [head])) {
      const quoteGoals = [], quoteInputs = kind === 'BackwardRule' ? [] : null;
      const projected = group.map((head) => graphValue(head, quoteGoals, quoteInputs, `${at} then`, bound));
      const body = (general) => {
        const known = general ? new Map() : places;
        const grounded = [...variables(group.filter(checked))].filter((name) => bound.has(name) && !known.has(name)).map((name) => `is_ground(${name})`);
        const checks = group.filter(checked).flatMap((quad) => headChecks(quad.args, known, bound));
        rdfChecks ||= checks.length > 0;
        return `[${[...(quoteInputs ?? []).map(source), ...goals, ...grounded, ...checks, ...quoteGoals].join(', ')}]`;
      };
      const [head] = projected;
      // A query whose answer is its own goals, G or and(G1, G2) and so on,
      // is query(G1, G2, ...): no clause of its own reports another term.
      const own = ordered.length && !matched.length && !quoteGoals.length &&
        source(head) === source(ordered.reduce((left, goal) => new Struct('and', [left, goal])));
      if (kind === 'Query' && own) {
        lines.push(`query(${ordered.map(source).join(', ')})`);
      } else if (kind === 'Query') {
        const rdf = isQuad(head);
        rdfQueries ||= rdf;
        termQueries ||= !rdf;
        const result = new Struct(rdf ? 'result_rdf' : 'jrl_result', rdf ? head.args : [head]);
        lines.push((general) => `implied_by(${source(result)}, ${body(general)})`);
      } else if (kind === 'BackwardRule') {
        lines.push((general) => `implied_by(${source(head)}, ${body(general)})`);
      } else {
        lines.push((general) => `${kind === 'Rule' ? 'implies' : 'restricted'}(${body(general)}, [${projected.map(source).join(', ')}])`);
      }
    }
  }
  // The library of the RDF functions states srl_ relations of its own.
  for (const g of triples.keys()) {
    if (g !== DEFAULT && !claimed.has(g)) error('put patterns in a statement\'s if, and or then; a named graph of its own is no pattern');
  }
  // Generalized quads of any file of the run make every head check its terms.
  const render = (general) => `${lines.map((line) => typeof line === 'string' ? line : line(general)).join('\n')}\n`;
  // Each emitted line except a table declaration gives one source clause.
  const origins = [];
  for (const [i, info] of statements.entries()) {
    if (info.kind === 'Tabled') continue;
    const end = statements[i + 1]?.start ?? lines.length;
    for (let j = info.start; j < end; j++) origins.push(info);
  }
  return { render, generalized, facts, library, named, patterns, program, requires, inspection, statements, quads, origins,
    get rdfChecks() { return rdfChecks; }, graphTerms, rdfQueries, termQueries };
}

// A requirement checks the supplied documents only. The optional source
// relations hold their syntax as data, separate from the working dataset.
export function jrlCatalogue(files) {
  const requested = new Set(files.flatMap((file) => [...file.inspection]));
  for (const file of files) {
    for (const iri of file.requires) {
      const matches = files.filter((other) => identity(other.program) === identity(iri));
      if (matches.length !== 1) throw new EyemindError(`${file.name}: requires exactly one JRL program <${iri.args[0]}>, found ${matches.length}`);
    }
  }
  const lines = [];
  for (const { program, statements, quads } of files) {
    const add = (name, args) => lines.push(`fact(${source(new Struct(name, [program, ...args]))})`);
    if (requested.has('jrl_statement')) {
      for (const { index, node, type } of statements) add('jrl_statement', [BigInt(index), node, type]);
    }
    if (requested.has('jrl_source')) {
      for (const quad of quads) add('jrl_source', quad);
    }
  }
  return lines.length ? lines.join('\n') + '\n' : '';
}

// A variable may move, for example from object to subject. Project only
// bindings that make a valid quad, with a separate guard for each head.
const NEEDS = [['jrl_subject', 'sp'], ['jrl_iri', 'p'], ['jrl_object', 'spo'], ['jrl_graph', 'spg']];
function headChecks(args, places, bound) {
  return args.flatMap((term, i) => {
    if (!(term instanceof Var) || !bound.has(term.name)) return [];
    const [check, safe] = NEEDS[i], seen = places.get(term.name);
    return seen && [...seen].some((place) => safe.includes(place)) ? [] : [`${check}(${term.name})`];
  });
}

// Graph terms in RDF output, as a rule document writes them: each distinct
// graph term of a graph is a blank node whose quote is a named graph of its
// triples, and the term's own blank nodes are blank nodes of that graph.
export function graphTermWriter() {
  const scope = '<JSON-LD Rules graph terms>', known = new Map();
  return function expand(quad) {
    const added = [];
    const place = (term, graph, owner) => {
      if (term instanceof Struct && term.name === 'qbnode' && term.args.length === 1) return new Struct('bnode', [scope, `${owner}.${term.args[0]}`]);
      if (!(term instanceof Struct && term.name === 'graph' && term.args.length === 1)) return term;
    const key = `${identity(graph)} ${identity(term)}`;
      if (known.has(key)) return known.get(key);
      const n = known.size + 1, node = new Struct('bnode', [scope, `t${n}`]), name = new Struct('bnode', [scope, `g${n}`]);
      known.set(key, node);
      added.push([node, new Struct('iri', [QUOTE]), name, graph]);
      for (const triple of properListItems(term.args[0]) ?? []) {
        added.push([...triple.args.slice(0, 3).map((part) => place(part, name, owner || `t${n}`)), name]);
      }
      return node;
    };
    const [s, p, o, g] = quad;
    return [[place(s, g, ''), p, place(o, g, ''), g], ...added];
  };
}

// Preserve a logical answer alongside RDF output using canonical LS data
// text. The answer nodes have a scope that no companion RDF file uses.
export function logicalAnswer(term, index) {
  const node = new Struct('bnode', ['<JSON-LD Rules answers>', `answer${index}`]);
  const iri = (value) => new Struct('iri', [value]);
  const value = term instanceof Struct && term.name === 'jrl_result' ? term.args[0] : term;
  return [
    new Struct('rdf', [node, iri(`${RDF}type`), iri(`${JRL}Answer`), DEFAULT_GRAPH]),
    new Struct('rdf', [node, iri(`${JRL}term`), new Struct('literal', [write(value), new Struct('datatype', [`${XSD}string`])]), DEFAULT_GRAPH]),
  ];
}

// A program as a JSON-LD Rules document: every statement of the loaded
// program, whatever its input language, as the JRL statement that states
// the same clauses. Facts that a JSON-LD graph writes exactly are graph
// patterns; other quads, and every rule's quad head, are calls to rdf/4,
// which state a quad as LS does. The compiler's own relations are renamed.
const EMULATED = 'emulated_';
const CONTEXT_PREFIXES = new Set(Object.keys(JRL_CONTEXT['@context']).filter((name) => !name.startsWith('@')));
const isList = (term) => term instanceof Struct && term.name === '.' && term.args.length === 2;
const writable = (iri) => typeof iri === 'string' && /^[A-Za-z][A-Za-z0-9+.-]*:[^\s<>"{}|\\^`]*$/.test(iri) &&
  !CONTEXT_PREFIXES.has(iri.slice(0, iri.indexOf(':'))) && !iri.startsWith(JRL);

export function writeJsonLdRules(sources) {
  const statements = [];
  const exportName = (name) => {
    if (RDF_FUNCTIONS.has(name)) throw new EyemindError(`cannot export ${name} to JSON-LD Rules: that name denotes a JRL RDF function`);
    return name;
  };
  for (const statement of sources) {
    const names = new Map(), used = new Set();
    const collect = (term) => {
      if (term instanceof Var) used.add(term.name);
      if (term instanceof Struct) term.args.forEach(collect);
    };
    collect(statement.head);
    statement.body.forEach(collect);
    // An LS name JRL cannot spell gets one of its own, unused in the statement.
    const variableName = (v) => {
      if (v.name === '_' || v.name.startsWith('_#')) return '_';
      if (/^(?:[A-Za-z][A-Za-z0-9_]*|_[0-9]+)$/.test(v.name)) return v.name;
      if (!names.has(v.name)) {
        let name, n = names.size;
        do name = `V${++n}${v.name.replace(/[^A-Za-z0-9_]/g, '')}`; while (used.has(name));
        names.set(v.name, name);
      }
      return names.get(v.name);
    };
    const term = (t) => {
      if (t instanceof Var) return { '@id': `var:${variableName(t)}` };
      if (typeof t === 'bigint') return Number.isSafeInteger(Number(t)) ? Number(t) : { '@value': String(t), '@type': 'xsd:integer' };
      if (typeof t === 'number') return { '@value': floatText(t), '@type': 'Float' };
      if (typeof t === 'string') return t;
      if (isList(t)) {
        const items = [];
        for (; isList(t); t = t.args[1]) items.push(term(t.args[0]));
        return t === EMPTY ? { list: items } : { list: items, tail: term(t) };
      }
      if (t.name === 'iri' && t.args.length === 1 && writable(t.args[0])) return { '@id': t.args[0] };
      const name = t.name.startsWith('jrl_') || (t.name === 'result_rdf' && t.args.length === 4) ? EMULATED + t.name : exportName(t.name);
      return t.args.length ? { call: name, args: t.args.map(term) } : { call: name };
    };
    const node = (t) => {
      if (t instanceof Var) return `${VARIABLE}${variableName(t)}`;
      return isIri(t) && writable(t.args[0]) ? t.args[0] : null;
    };
    // A ground quad of IRIs and literals, as the node object JSON-LD reads.
    const pattern = ([s, p, o, g]) => {
      if (![s, p, o, g].every((x) => isGround(x))) return null;
      let object = null;
      if (isIri(o)) object = node(o) && { '@id': node(o) };
      else if (typeof o === 'bigint') object = term(o);
      else if (o instanceof Struct && o.name === 'literal' && typeof o.args[0] === 'string' && o.args[1].args.length === 1 &&
               typeof o.args[1].args[0] === 'string') {
        if (o.args[1].name === 'datatype' && writable(o.args[1].args[0])) object = { '@value': o.args[0], '@type': o.args[1].args[0] };
        if (o.args[1].name === 'lang') object = { '@value': o.args[0], '@language': o.args[1].args[0] };
      }
      const subject = node(s), predicate = node(p), graph = g === DEFAULT_GRAPH ? null : node(g);
      if (!object || !subject || !predicate || (g !== DEFAULT_GRAPH && !graph)) return null;
      const triple = { '@id': subject, [predicate]: object };
      return graph ? { '@id': graph, graph: triple } : triple;
    };
    const head = (t, fact = false) => {
      if (typeof t === 'string') return { call: exportName(t) };
      if (fact && isQuad(t)) return pattern(t.args) ?? term(t);
      return term(t);
    };
    const heads = (h, fact = false) => {
      const items = [];
      for (; isList(h); h = h.args[1]) items.push(h.args[0]);
      return (items.length ? items : [h]).map((t) => head(t, fact));
    };
    // A body's conjunctions are its goals in order, as LS flattens them.
    const flat = (goal) => goal instanceof Struct && goal.name === 'and' && goal.args.length === 2 ? goal.args.flatMap(flat) : [goal];
    const and = statement.body.flatMap(flat).map(term);
    const reported = statement.body[0];
    switch (statement.kind) {
      case 'fact': {
        for (const item of heads(statement.head, true)) statements.push({ '@type': 'Fact', then: item });
        break;
      }
      case 'forward': statements.push({ '@type': 'Rule', and, then: heads(statement.head) }); break;
      case 'restricted': statements.push({ '@type': 'RestrictedRule', and, then: heads(statement.head) }); break;
      case 'backward': statements.push({ '@type': 'BackwardRule', and, then: heads(statement.head) }); break;
      case 'contradiction': statements.push({ '@type': 'Contradiction', and }); break;
      case 'tabled': statements.push({ '@type': 'Tabled', call: exportName(statement.head.args[0]), arity: Number(statement.head.args[1]) }); break;
      case 'query':
        // A compiled program's reported quads or terms: a JRL query reports
        // the quad, or the term, its renamed relation holds.
        if (statement.body.length === 1 && reported instanceof Struct && ['result_rdf/4', 'jrl_result/1'].includes(`${reported.name}/${reported.args.length}`)) {
          if (reported.name === 'jrl_result') throw new EyemindError('this program is already JSON-LD Rules');
          statements.push({ '@type': 'Query', and, then: { call: 'rdf', args: reported.args.map(term) } });
        } else {
          // LS reports a query of several goals as and(and(G1, G2), G3).
          statements.push({ '@type': 'Query', and, then: head(statement.body.reduce((left, goal) => new Struct('and', [left, goal]))) });
        }
        break;
      default: throw new EyemindError(`a ${statement.kind} statement has no JSON-LD Rules form`);
    }
  }
  // One statement a line keeps a long program readable and diffable.
  return `{\n  "@context": ${JSON.stringify(JRL_CONTEXT_URL)},\n  "@type": "Program",\n  "statements": [\n` +
    `${statements.map((statement) => `    ${JSON.stringify(statement)}`).join(',\n')}\n  ]\n}\n`;
}
