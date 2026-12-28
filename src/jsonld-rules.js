// Logic Script (.jsonld): rules whose patterns are JSON-LD graphs.
// A statement's if and then are anonymous named graphs written as ordinary
// node objects; its and list holds ordered Logic Script goals. Queries
// project through private predicates without asserting their answers.
import { DEFAULT_GRAPH, parseRdf, writeRdf } from './rdf.js';
import { canonicalize } from './rdfc.js';
import { canonicalGraph } from './ls-jsonld-graph.js';
import { EMPTY, EyemindError, Struct, Var, compareText, identity, isGround, listFromItems, properListItems } from './terms.js';
import { floatText, quote, write } from './writer.js';
import { RDF, XSD } from './namespaces.js';

export const LS_JSONLD = 'https://eyereasoner.github.io/eyemind/logic-script#';
export const LS_JSONLD_CONTEXT_URL = 'https://eyereasoner.github.io/eyemind/logic-script.jsonld';
const VARIABLE = `${LS_JSONLD}var/`;
// The selective disclosure statements, one of which makes a program a request.
export const CREDENTIAL_STATEMENTS = ['GenerateKey', 'Issue', 'Present', 'Verify', 'Revoke'];

// The published context, also served at LS_JSONLD_CONTEXT_URL. A run never
// fetches it: the processor supplies this copy for that URL.
export const LS_JSONLD_CONTEXT = {
  '@context': {
    '@version': 1.1,
    '@protected': true,
    ls: LS_JSONLD,
    var: VARIABLE,
    rdf: RDF,
    rdfs: 'http://www.w3.org/2000/01/rdf-schema#',
    xsd: XSD,
    Program: 'ls:Program',
    GenerateKey: { '@id': 'ls:GenerateKey', '@context': { seed: 'ls:seed', count: 'ls:count' } },
    Issue: { '@id': 'ls:Issue', '@context': {
      issuer: 'ls:issuer', seed: 'ls:seed', holderKey: 'ls:holderKey', validFrom: 'ls:validFrom', validUntil: 'ls:validUntil',
      holderKeys: { '@id': 'ls:holderKeys', '@container': '@list' },
    } },
    Present: { '@id': 'ls:Present', '@context': {
      audience: 'ls:audience',
      nonce: 'ls:nonce',
      seed: 'ls:seed',
      at: 'ls:at',
      neverUse: { '@id': 'ls:neverUse', '@container': '@list' },
      neverReveal: { '@id': 'ls:neverReveal', '@container': '@list' },
    } },
    Verify: { '@id': 'ls:Verify', '@context': {
      audience: 'ls:audience',
      nonce: 'ls:nonce',
      at: 'ls:at',
      trust: { '@id': 'ls:trust', '@type': '@json' },
    } },
    Revoke: { '@id': 'ls:Revoke', '@context': {
      issuer: 'ls:issuer', seed: 'ls:seed', validFrom: 'ls:validFrom', validUntil: 'ls:validUntil',
      credentials: { '@id': 'ls:credentials', '@container': '@list' },
    } },
    Fact: 'ls:Fact',
    Rule: 'ls:Rule',
    RestrictedRule: 'ls:RestrictedRule',
    BackwardRule: 'ls:BackwardRule',
    Query: 'ls:Query',
    Contradiction: 'ls:Contradiction',
    Tabled: 'ls:Tabled',
    Float: 'ls:Float',
    String: 'ls:String',
    statements: { '@id': 'ls:statements', '@container': '@list' },
    if: { '@id': 'ls:if', '@container': '@graph' },
    and: { '@id': 'ls:and', '@container': '@list' },
    then: { '@id': 'ls:then', '@container': '@graph' },
    graph: { '@id': 'ls:graph', '@container': '@graph' },
    quote: { '@id': 'ls:quote', '@container': '@graph' },
    unquote: { '@id': 'ls:unquote', '@type': '@id' },
    call: 'ls:call',
    args: { '@id': 'ls:args', '@container': '@list' },
    list: { '@id': 'ls:list', '@container': '@list' },
    tail: 'ls:tail',
    arity: 'ls:arity',
    comment: 'rdfs:comment',
    // FactsFrom names its document only within itself.
    FactsFrom: { '@id': 'ls:FactsFrom', '@context': { document: { '@id': 'ls:document', '@type': '@id' } } },
    // A proof and a check report name their parts only within themselves,
    // so these names never constrain the context of a program.
    Proof: {
      '@id': 'ls:Proof',
      '@context': {
        '@propagate': true,
        prefixes: { '@id': 'ls:prefixes', '@type': '@json' },
        Claim: 'ls:Claim',
        Statement: 'ls:Statement',
        Step: 'ls:Step',
        Listing: 'ls:Listing',
        CallTable: 'ls:CallTable',
        term: 'ls:term',
        fact: 'ls:fact',
        by: 'ls:by',
        bindings: { '@id': 'ls:bindings', '@container': '@list' },
        variable: 'ls:variable',
        value: 'ls:value',
        uses: { '@id': 'ls:uses', '@container': '@list' },
        pattern: 'ls:pattern',
        facts: { '@id': 'ls:facts', '@container': '@list' },
        goal: 'ls:goal',
        answers: { '@id': 'ls:answers', '@container': '@list' },
      },
    },
    CheckReport: {
      '@id': 'ls:CheckReport',
      '@context': {
        '@propagate': true,
        prefixes: { '@id': 'ls:prefixes', '@type': '@json' },
        earl: 'http://www.w3.org/ns/earl#',
        outcome: { '@id': 'earl:outcome', '@type': '@id' },
        valid: 'ls:valid',
        claims: 'ls:claims',
        steps: 'ls:steps',
        answers: { '@id': 'ls:answers', '@container': '@list' },
        halted: 'ls:halted',
        note: 'ls:note',
        failures: { '@id': 'ls:failures', '@container': '@list' },
        detail: 'ls:detail',
        subject: 'ls:subject',
      },
    },
  },
};

const isIri = (term) => term instanceof Struct && term.name === 'iri';
const isBlank = (term) => term instanceof Struct && term.name === 'bnode';

// The canonical text of a term, made once per label for a blank node: a
// dataset repeats its blank nodes as new terms in every quad that holds them.
// Each term object, once written, is looked up by itself.
function blankWriter() {
  const texts = new Map(), written = new WeakMap();
  return (term) => {
    if (!isBlank(term)) return write(term);
    let text = written.get(term);
    if (text !== undefined) return text;
    const label = `${term.args[0]}\u0001${term.args[1]}`;
    text = texts.get(label);
    if (text === undefined) {
      texts.set(label, text = typeof term.args[0] === 'string' && typeof term.args[1] === 'string'
        ? `bnode(${quote(term.args[0])}, ${quote(term.args[1])})` : write(term));
    }
    written.set(term, text);
    return text;
  };
}

// A key that two terms of a dataset share exactly when identity() keys them
// alike, made without walking the terms the dataset holds most: graph
// names, IRIs and blank nodes. The tags keep the three apart from each
// other and from identity()'s keys, which start with a NUL.
function keyOf(term) {
  if (typeof term === 'string') return `a${term}`;
  if (term instanceof Struct && term.args.length === 1 && term.name === 'iri' && typeof term.args[0] === 'string') return `i${term.args[0]}`;
  if (isBlank(term) && typeof term.args[0] === 'string' && typeof term.args[1] === 'string') {
    return `b${term.args[0].length} ${term.args[0]}${term.args[1]}`;
  }
  return identity(term);
}
const isWitness = (name) => name.startsWith('W_');
const STATEMENTS = new Set(['Fact', 'Rule', 'RestrictedRule', 'BackwardRule', 'Query', 'Contradiction', 'Tabled', 'FactsFrom']);
// The relations the compiled program states itself, by name and arity.
const PRIVATE = new Set(['rdf/4', 'result_rdf/4', 'ls_result/1']);
const SYNTAX = new Set(['call', 'args', 'list', 'tail']);
const QUOTE = `${LS_JSONLD}quote`;
const UNQUOTE = `${LS_JSONLD}unquote`;
const RDF_FUNCTIONS = new Map([
  ['rdf_add', ['srl_add', 3]], ['rdf_sub', ['srl_sub', 3]], ['rdf_mul', ['srl_mul', 3]], ['rdf_div', ['srl_div', 3]],
  ['rdf_equal', ['srl_equal', 3]], ['rdf_order', ['srl_order', 3]],
  ...['count', 'count_distinct', 'sum', 'min', 'max'].map((name) => [`rdf_${name}`, [`srl_${name}`, 2, 'srl_aggregates']]),
]);

// Derived resources may be witnesses, and a call can construct an arbitrary
// LS term. Check the RDF representation before exposing such a binding.
export const LS_JSONLD_RDF_CHECKS = String.raw`implied_by(ls_iri(iri(I)), ls_iri_text(I))
implied_by(ls_iri_text(I), [is_atom(I), regex_match('^[A-Za-z][A-Za-z0-9+.-]*:', I)])
implied_by(ls_resource(X), ls_iri(X))
fact(ls_resource(bnode(_, _)), ls_resource(skolem(_, _, _)))
implied_by(ls_object(X), ls_resource(X))
implied_by(ls_object(X), is_number(X))
implied_by(ls_object(literal(L, datatype(D))), [is_atom(L), ls_iri_text(D)])
implied_by(ls_object(literal(L, lang(Tag))), [is_atom(L), ls_lang(Tag)])
implied_by(ls_object(literal(L, lang(Tag, Dir))), [is_atom(L), ls_lang(Tag), or(unify(Dir, 'ltr'), unify(Dir, 'rtl'))])
implied_by(ls_lang(Tag), [is_atom(Tag), regex_match('^[a-zA-Z]+(-[a-zA-Z0-9]+)*$', Tag)])
implied_by(ls_object(triple(S, P, O)), [ls_resource(S), ls_iri(P), ls_object(O)])
fact(ls_object(graph(_)))
implied_by(ls_subject(X), ls_resource(X))
fact(ls_subject(graph(_)))
implied_by(ls_graph(X), ls_resource(X))
fact(ls_graph('default_graph'))
`;

// Explicit quote patterns match their triples in both directions. Local
// blank nodes take distinct labels, and captures take closed values in
// their standalone canonical form, even when they match a nested quote.
export const LS_JSONLD_GRAPH_TERMS = String.raw`implied_by(ls_quoted(G, P, Ls), [is_nonvar(G), ls_qm(G, G, P), ls_qblanks(Ls), ls_qdistinct(Ls)])
implied_by(ls_qm(_, T, P), [is_var(P), unify(T, P)])
implied_by(ls_qm(G, T, P), [is_nonvar(P), functor(P, N, A), once(or(and(unify(N, 'ls_capture'), unify(A, 1), unify(K, 'capture')), or(and(unify(N, 'graph'), unify(A, 1), unify(K, 'graph')), unify(K, 'term')))), ls_qm_(K, G, T, P)])
implied_by(ls_qm_('capture', G, T, ls_capture(V)), ls_qvalue(G, T, V))
implied_by(ls_qm_('graph', G, T, graph(Ps)), [is_nonvar(T), unify(T, graph(Ts)), ls_qcover(G, Ps, Ts), ls_qcovered(G, Ts, Ps)])
implied_by(ls_qm_('term', G, T, P), [is_nonvar(T), univ(P, [N, ...Ps]), univ(T, [N, ...Ts]), ls_qargs(G, Ts, Ps)])
fact(ls_qargs(_, [], []))
implied_by(ls_qargs(G, [T, ...Ts], [P, ...Ps]), [ls_qm(G, T, P), ls_qargs(G, Ts, Ps)])
fact(ls_qcover(_, [], _))
implied_by(ls_qcover(G, [P, ...Ps], Ts), [ls_qmember(T, Ts), ls_qm(G, T, P), ls_qcover(G, Ps, Ts)])
fact(ls_qcovered(_, [], _))
implied_by(ls_qcovered(G, [T, ...Ts], Ps), [once(and(ls_qmember(P, Ps), ls_qm(G, T, P))), ls_qcovered(G, Ts, Ps)])
implied_by(ls_qmember(X, [X, ..._]), 'true')
implied_by(ls_qmember(X, [_, ...R]), ls_qmember(X, R))
fact(ls_qblanks([]))
implied_by(ls_qblanks([V, ...Vs]), [is_nonvar(V), unify(V, qbnode(_)), ls_qblanks(Vs)])
fact(ls_qdistinct([]))
implied_by(ls_qdistinct([X, ...R]), [not(ls_qmember(X, R)), ls_qdistinct(R)])
implied_by(ls_qvalue(_, T, V), [is_var(T), unify(T, V)])
implied_by(ls_qvalue(G, T, V), [is_nonvar(T), functor(T, N, A), once(or(and(unify(N, 'qbnode'), unify(A, 1), unify(K, 'local')), or(and(unify(N, 'graph'), unify(A, 1), unify(K, 'graph')), unify(K, 'term')))), ls_qvalue_(K, G, T, V)])
implied_by(ls_qvalue_('graph', G, T, V), rdf_canonical_subgraph(G, T, V))
implied_by(ls_qvalue_('term', G, T, V), [univ(T, [N, ...Ts]), ls_qvalues(G, Ts, Vs), univ(V, [N, ...Vs])])
fact(ls_qvalues(_, [], []))
implied_by(ls_qvalues(G, [T, ...Ts], [V, ...Vs]), [ls_qvalue(G, T, V), ls_qvalues(G, Ts, Vs)])
// A free variable can still be returned by a universally quantified fact.
implied_by(ls_open_term(T), once(or(is_var(T), and(is_compound(T), univ(T, [_, ...As]), ls_open_items(As)))))
implied_by(ls_open_items([T, ...Ts]), or(ls_open_term(T), ls_open_items(Ts)))
// ls_unquoted(G, S, P, O): a triple of the graph term G, unquoted. G's own
// blank nodes become blank nodes of the data, one for each graph term and
// blank node, labelled by the SHA-256 digest of their canonical text; graph
// terms inside the triple stay graph terms.
implied_by(ls_unquoted(G, S, P, O), [is_ground(G), rdf_canonical_graph(G, graph(Ts)), ls_qmember(rdf(S0, P0, O0), Ts), ls_qassert(graph(Ts), S0, S), ls_qassert(graph(Ts), P0, P), ls_qassert(graph(Ts), O0, O), ls_subject(S), ls_iri(P), ls_object(O)])
implied_by(ls_qassert(G, X, Y), [ls_qplace(G, X, T), once(or(rdf_canonical_graph(T, Y), unify(T, Y)))])
implied_by(ls_qown(graph(Ts), L), [ls_qmember(rdf(S, P, O), Ts), ls_qmember(qbnode(L), [S, P, O])])
implied_by(ls_qown(graph(Ts), L), [findall(1, ls_qchild(Ts, L), [_, _, ..._])])
implied_by(ls_qchild(Ts, L), [ls_qmember(rdf(S, P, O), Ts), ls_qmember(T, [S, P, O]), once(ls_qcontains(T, L))])
implied_by(ls_qcontains(graph(Ts), L), [ls_qmember(rdf(S, P, O), Ts), ls_qmember(T, [S, P, O]), or(identical(T, qbnode(L)), ls_qcontains(T, L))])
implied_by(ls_qplace(G, X, Y), [functor(X, N, A), once(or(and(unify(N, 'qbnode'), unify(A, 1), unify(K, 'local')), or(and(unify(A, 0), unify(K, 'atomic')), unify(K, 'term')))), ls_qplace_(K, G, X, Y)])
implied_by(ls_qplace_('local', G, qbnode(L), Y), once(or(and(ls_qown(G, L), term_text(f(G, L), T), digest('sha256', T, D), unify(Y, bnode('<Logic Script unquoted>', D))), unify(Y, qbnode(L)))))
fact(ls_qplace_('atomic', _, X, X))
implied_by(ls_qplace_('term', G, X, Y), [univ(X, [N, ...As]), ls_qplaces(G, As, Bs), univ(Y, [N, ...Bs])])
fact(ls_qplaces(_, [], []))
implied_by(ls_qplaces(G, [A, ...As], [B, ...Bs]), [ls_qplace(G, A, B), ls_qplaces(G, As, Bs)])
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
export function orderedLsJsonDataset(quads) {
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
function orderedProgramDataset(quads) {
  const write = blankWriter();
  const STATEMENTS_LIST = `${LS_JSONLD}statements`, FIRST = `${RDF}first`, REST = `${RDF}rest`;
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
  const STRUCTURE = new Set([`${LS_JSONLD}call`, `${LS_JSONLD}args`, `${LS_JSONLD}list`, `${LS_JSONLD}tail`, `${LS_JSONLD}arity`, FIRST, REST]);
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
  // Each quad's N-Quads line is its key, written in one pass: a literal
  // escapes its line breaks, so the lines are the quads.
  const keys = writeRdf(quads, { format: 'n-quads', blankLabel: (term) => issued.get(write(term)) ?? write(term) }).split('\n');
  const ordered = new Map();
  quads.forEach((quad, k) => { if (!ordered.has(keys[k])) ordered.set(keys[k], quad.map(rename)); });
  return [...ordered.keys()].sort(compareText).map((key) => ordered.get(key));
}

// A logical program read as the JSON it is, without its RDF dataset: one
// whose context is the published one and whose statements hold only calls,
// lists, variables, IRIs and literals. It compiles to what the RDF reading
// gives, and returns null for anything else, which the RDF reading then
// compiles, or rejects with its own error.
const PREFIXES = /^(?:ls|var|rdf|rdfs|xsd):/;
const PLAIN_IRI = /^[A-Za-z][A-Za-z0-9+.-]*:[^\s<>"{}|\\^`\u0000- ]*$/;
const FIELDS = {
  Fact: ['then'], Rule: ['and', 'then'], RestrictedRule: ['and', 'then'], BackwardRule: ['and', 'then'],
  Query: ['and', 'then'], Contradiction: ['and'], Tabled: ['call', 'arity'], FactsFrom: ['document'],
};
class Indirect extends Error {}

// A document's JSON, parsed once for both the test whether it is a program
// and its reading: the last text parsed is kept.
let parsed = { text: null, json: undefined };
export function programJson(text) {
  if (parsed.text !== text) {
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      json = undefined;
    }
    parsed = { text, json };
  }
  return parsed.json;
}

// The text of a statement the direct reading states, as the RDF reading
// writes it.
function statementText({ name, args }) {
  const list = (term) => `[${(properListItems(term) ?? []).map(source).join(', ')}]`;
  switch (name) {
    case 'fact': return `fact(${source(args[0])})`;
    case 'implies': case 'restricted': return `${name}(${list(args[0])}, ${list(args[1])})`;
    case 'implied_by': return `implied_by(${source(args[0])}, ${list(args[1])})`;
    case 'query': return `query(${args.map(source).join(', ')})`;
    case 'contradiction': return `contradiction(${list(args[0])})`;
    case 'tabled': return `tabled(${quote(args[0])}, ${source(args[1])})`;
    default: return `facts_from(${quote(args[0])})`;
  }
}

// The variable of var:NAME: a capital or _ keeps the name, as var:X and
// var:_1 do, and any other, with those of the prefix itself, gets V_, so that
// no two names give one variable.
const compiledName = (name) => (/^[A-Z_]/.test(name) && !name.startsWith('V_') ? name : `V_${name}`);

function directProgram(text, { base, patterns }) {
  const document = programJson(text);
  if (document === undefined) return null;
  const indirect = () => { throw new Indirect(); };
  const object = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
  const only = (value, keys) => { if (!object(value) || Object.keys(value).some((k) => !keys.includes(k))) indirect(); };
  const comment = (value) => value === undefined || typeof value === 'string' || (Array.isArray(value) && value.every((item) => typeof item === 'string'));
  const facts = [], library = new Set(), named = new Set(), statements = [];
  // The statements stated, for loadSources, each on the line of its number in
  // the file; their text is written on demand.
  const stated = [];
  const say = (name, args) => stated.push({ name, args, line: statements.at(-1).index });
  let generalized = false, rdfQueries = false, termQueries = false, request = null;
  try {
    only(document, ['@context', '@type', 'statements', 'comment']);
    if (document['@context'] !== LS_JSONLD_CONTEXT_URL || document['@type'] !== 'Program' || !comment(document.comment)) indirect();
    if (!Array.isArray(document.statements)) indirect();
    const checkName = (name, arity, role, nested) => {
      const key = `${name}/${arity}`;
      if (key === 'rdf/4') return;
      if (name === '.' || PRIVATE.has(key) || name.startsWith('ls_')) indirect();
      if (RDF_FUNCTIONS.has(name) && role !== 'if' && !nested) indirect();
      if (name.startsWith('srl_')) named.add(name);
    };
    const callName = (name) => (typeof name === 'string' && name && name !== EMPTY ? name : indirect());
    const term = (value, role, nested = false) => {
      if (typeof value === 'string') return value;
      if (typeof value === 'number') return Number.isSafeInteger(value) ? BigInt(value) : indirect();
      if (!object(value)) return indirect();
      if ('call' in value) {
        only(value, ['call', 'args']);
        const name = callName(value.call);
        if (value.args !== undefined && !Array.isArray(value.args)) indirect();
        const args = (value.args ?? []).map((item) => term(item, role, true));
        checkName(name, args.length, role, nested);
        const builtin = RDF_FUNCTIONS.get(name);
        if (builtin) {
          if (args.length !== builtin[1]) indirect();
          library.add(builtin[2] ?? builtin[0]);
        }
        return args.length ? new Struct(builtin?.[0] ?? name, args) : name;
      }
      if ('list' in value) {
        only(value, ['list', 'tail']);
        if (!Array.isArray(value.list) || (value.tail !== undefined && !value.list.length)) indirect();
        const items = value.list.map((item) => term(item, role, nested));
        return listFromItems(items, value.tail === undefined ? EMPTY : term(value.tail, role, nested));
      }
      if ('@id' in value) {
        only(value, ['@id']);
        const id = value['@id'];
        if (typeof id !== 'string') indirect();
        const name = id.startsWith('var:') ? id.slice(4) : id.startsWith(VARIABLE) ? id.slice(VARIABLE.length) : null;
        if (name === '_') return new Var('_');
        if (name !== null) return /^(?:[A-Za-z][A-Za-z0-9_]*|_[A-Za-z0-9_]+)$/.test(name) ? new Var(compiledName(name)) : indirect();
        return PLAIN_IRI.test(id) && !PREFIXES.test(id) && !id.startsWith('_:') ? new Struct('iri', [id]) : indirect();
      }
      only(value, ['@value', '@type']);
      const [lexical, type] = [value['@value'], value['@type']];
      if (typeof lexical !== 'string') indirect();
      if (['Float', 'ls:Float', `${LS_JSONLD}Float`].includes(type)) {
        const number = Number(lexical);
        return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(lexical) && Number.isFinite(number) ? number : indirect();
      }
      if (['String', 'ls:String', `${LS_JSONLD}String`].includes(type)) return new Struct('literal', [lexical, new Struct('datatype', [`${XSD}string`])]);
      if (['xsd:integer', `${XSD}integer`].includes(type) && /^-?(?:0|[1-9][0-9]*)$/.test(lexical)) return BigInt(lexical);
      return indirect();
    };
    // A then holds calls; a statement's heads are in the order of their text.
    const heads = (value, role) => {
      const items = Array.isArray(value) ? value : [value];
      if (!items.length || items.some((item) => !object(item) || !('call' in item))) indirect();
      return items.map((item) => term(item, role)).sort(byText);
    };
    const premisesOf = (value) => {
      if (value === undefined) return [];
      return (Array.isArray(value) ? value : [value]).map((item) => (Array.isArray(item) || item === null || typeof item === 'boolean' ? indirect() : term(item, 'if')));
    };
    for (const [i, node] of document.statements.entries()) {
      const kind = object(node) ? node['@type'] : null;
      const credential = CREDENTIAL_STATEMENTS.includes(kind);
      if (typeof kind !== 'string' || (!credential && !Object.hasOwn(FIELDS, kind))) indirect();
      if (!comment(node.comment)) indirect();
      statements.push({ node: new Struct('bnode', ['<JSON-LD program>', `s${i + 1}`]), type: new Struct('iri', [LS_JSONLD + kind]), kind, index: i + 1, start: stated.length });
      if (credential) {
        if (request) throw new EyemindError('use only one GenerateKey, Issue, Present, Verify or Revoke statement');
        const { and, comment: note, ...fields } = node;
        request = fields;
        if (kind !== 'Present' && kind !== 'Verify') {
          if (and !== undefined) throw new EyemindError(`${kind} asks no question, so it takes no "and"`);
        } else {
          if (!Array.isArray(and) || and.length !== 1 || typeof and[0]?.call !== 'string') {
            throw new EyemindError(`${kind} needs one ground call in "and"`);
          }
          say('query', premisesOf(and));
        }
        continue;
      }
      only(node, ['@type', 'comment', ...FIELDS[kind]]);
      if (kind === 'FactsFrom') {
        const location = node.document;
        if (typeof location !== 'string' || PREFIXES.test(location) || location.startsWith('_:') || /[\s<>"{}|\\^`%#?]/.test(location)) indirect();
        let iri;
        try {
          iri = base ? new URL(location, base).href : new URL(location).href;
        } catch {
          indirect();
        }
        if (!/^(?:file|https?):/.test(iri) || (!base && !PLAIN_IRI.test(location))) indirect();
        const path = iri.startsWith('file:') ? decodeURIComponent(new URL(iri).pathname) : iri;
        say('facts_from', [path]);
        continue;
      }
      if (kind === 'Tabled') {
        const name = callName(node.call), arity = node.arity;
        if (RDF_FUNCTIONS.has(name) || !Number.isSafeInteger(arity) || arity < 0) indirect();
        if (`${name}/${arity}` !== 'rdf/4') checkName(name, arity, 'head', false);
        say('tabled', [name, BigInt(arity)]);
        continue;
      }
      if (kind === 'Fact') {
        for (const head of heads(node.then, 'fact')) {
          generalized ||= isQuad(head);
          say('fact', [head]);
          facts.push(head);
        }
        continue;
      }
      const premises = premisesOf(node.and);
      if (!premises.length) indirect();
      if (kind === 'Contradiction') {
        const goals = waiting(premises, []);
        say('contradiction', [listFromItems(goals)]);
        continue;
      }
      const forward = kind === 'Rule' || kind === 'RestrictedRule';
      const all = heads(node.then, forward ? 'then' : 'head');
      if (kind === 'BackwardRule' && all.length !== 1) indirect();
      const goals = waiting(premises, kind === 'BackwardRule' ? variables(all) : []);
      generalized ||= all.some(isQuad);
      if (kind === 'Rule' || kind === 'RestrictedRule') {
        const name = kind === 'Rule' ? 'implies' : 'restricted';
        say(name, [listFromItems(goals), listFromItems(all)]);
      } else if (kind === 'BackwardRule') {
        say('implied_by', [all[0], listFromItems(goals)]);
      } else {
        for (const head of all) {
          // A query whose answer is its own goals is query(G1, G2, ...).
          if (source(head) === source(premises.reduce((left, goal) => new Struct('and', [left, goal])))) {
            say('query', premises);
            continue;
          }
          const rdf = isQuad(head);
          rdfQueries ||= rdf;
          termQueries ||= !rdf;
          const result = new Struct(rdf ? 'result_rdf' : 'ls_result', rdf ? head.args : [head]);
          say('implied_by', [result, listFromItems(goals)]);
        }
      }
    }
  } catch (error) {
    if (error instanceof Indirect) return null;
    throw error;
  }
  const render = () => `${stated.map(statementText).join('\n')}\n`;
  const origins = [];
  for (const [i, info] of statements.entries()) {
    if (info.kind === 'Tabled') continue;
    const end = statements[i + 1]?.start ?? stated.length;
    for (let j = info.start; j < end; j++) origins.push(info);
  }
  return { render, generalized, facts, library, named, patterns, program: new Struct('bnode', ['<JSON-LD program>', 'program']), requires: [],
    inspection: new Set(), statements, origins, rdfChecks: false, graphTerms: false, rdfQueries, termQueries, direct: true, stated, request };
}

// Heads in the order of their canonical texts: a then is a set of graphs,
// whose RDF reading gives no order of its own.
const byText = (a, b) => compareText(write(a), write(b));

// An integer JSON number of magnitude 2^53 or more and below 10^21, which
// JSON-LD makes an xsd:integer after JSON parsing may have rounded it.
function inexactInteger(value) {
  if (typeof value === 'number') return Number.isInteger(value) && !Number.isSafeInteger(value) && Math.abs(value) < 1e21 ? value : null;
  if (value === null || typeof value !== 'object') return null;
  for (const item of Object.values(value)) {
    const found = inexactInteger(item);
    if (found !== null) return found;
  }
  return null;
}

// A program's dataset, indexed for compiling: the fields of every node, per
// graph, each graph's triples in the canonical N-Quads order, and its Program
// nodes.
function indexDataset(quads, error) {
  const DEFAULT = keyOf(DEFAULT_GRAPH);
  const graphs = new Map(), triples = new Map(), programs = [];
  for (const quad of quads) {
    const [subject, predicate, object, graph] = quad;
    const g = keyOf(graph), key = keyOf(subject), property = predicate.args[0];
    if (!graphs.has(g)) { graphs.set(g, new Map()); triples.set(g, []); }
    triples.get(g).push(quad);
    const nodes = graphs.get(g);
    if (!nodes.has(key)) nodes.set(key, new Map());
    const fields = nodes.get(key);
    if (!fields.has(property)) fields.set(property, new Map());
    fields.get(property).set(keyOf(object), object);
    if (g !== DEFAULT) continue;
    if (property === `${RDF}type` && isIri(object) && object.args[0] === `${LS_JSONLD}Program`) programs.push(subject);
    if (property === `${LS_JSONLD}where` || property === `${LS_JSONLD}subject`) {
      error('write patterns as JSON-LD graphs in if and then, and ordered goals in and; see LS-SPEC Section 17');
    }
  }
  if (programs.length !== 1) error('expected one node of type Program in the Logic Script file');

  // Graph terms: nodes with a quote field. A graph term may span several
  // graphs, one per item of its quote array, and its level is its quote
  // node, in the graph it occurs in. A blank node belongs to the innermost
  // graph term that holds all its occurrences.
  const levels = new Map(), quoteNodes = new Map();
  for (const [subject, predicate, object, graph] of quads) {
    if (predicate.args[0] !== QUOTE) continue;
    const level = `${keyOf(graph)} ${keyOf(subject)}`;
    levels.set(keyOf(object), level);
    quoteNodes.set(level, keyOf(graph));
  }
  const isQuote = (node, g) => quoteNodes.has(`${g} ${keyOf(node)}`);
  // Follow named graphs to their enclosing pattern, then list cells to
  // their statement. Each graph argument of a call has its own scope.
  const referrers = new Map(), statementNodes = new Set(), calls = new Set(), containers = new Map();
  for (const [subject, predicate, object, graph] of quads) {
    if (predicate.args[0] === `${LS_JSONLD}graph`) containers.set(keyOf(object), keyOf(graph));
    if (keyOf(graph) !== DEFAULT) continue;
    if (predicate.args[0] === `${LS_JSONLD}call`) calls.add(keyOf(subject));
    if (!referrers.has(keyOf(object))) referrers.set(keyOf(object), keyOf(subject));
    if (predicate.args[0] === `${RDF}type` && isIri(object) && STATEMENTS.has(object.args[0].slice(LS_JSONLD.length))) statementNodes.add(keyOf(subject));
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
    const g = keyOf(graph);
    if (g === DEFAULT) continue;
    const chain = ancestry(g);
    for (const node of [subject, object]) {
      if (!isBlank(node) || isQuote(node, g) || triples.has(keyOf(node))) continue;
      const key = `${chain.at(-1)} ${keyOf(node)}`, home = homes.get(key);
      const ancestors = home === undefined ? null : new Set(ancestry(home));
      homes.set(key, ancestors ? chain.find((at) => ancestors.has(at)) : chain[0]);
    }
  }
  const isLocal = (node, g) => isBlank(node) && quoteNodes.has(homes.get(`${ancestry(g).at(-1)} ${keyOf(node)}`));
  return { graphs, triples, programs, isQuote, isLocal };
}

export function compileJsonLdRules(text, { filename, base, scope, loadDocument, patterns: first = 0, direct = true }) {
  const inexact = inexactInteger(programJson(text) ?? null);
  if (inexact !== null) {
    throw new EyemindError(`${filename}: the JSON number ${BigInt(inexact)} is an integer beyond 2^53, where JSON numbers are not exact; ` +
      `write it as {"@value": "...", "@type": "xsd:integer"}`);
  }
  if (direct) {
    const compiled = directProgram(text, { base, patterns: first });
    // The source relations read a program's dataset: it is made on demand.
    if (compiled) {
      return Object.defineProperty(compiled, 'quads', {
        get: () => {
          if (compiled.request) {
            return parseRdf(text, { format: 'json-ld', base, scope, loadDocument: () => ({ document: LS_JSONLD_CONTEXT }) }).quads;
          }
          return compileJsonLdRules(text, { filename, base, scope, loadDocument, patterns: first, direct: false }).quads;
        },
      });
    }
  }
  const identity = keyOf;
  const error = (message) => { throw new EyemindError(`${filename}: ${message}`); };
  const loader = (url) => {
    if (url === LS_JSONLD_CONTEXT_URL) return { document: LS_JSONLD_CONTEXT, documentUrl: url };
    if (!loadDocument) throw new EyemindError(`cannot read the context ${url}`);
    return loadDocument(url);
  };
  let quads;
  try {
    quads = orderedProgramDataset(parseRdf(text, { format: 'json-ld', base, scope, loadDocument: loader }).quads);
  } catch (cause) {
    error(cause.message);
  }

  const DEFAULT = identity(DEFAULT_GRAPH);
  const { graphs, triples, programs, isQuote, isLocal } = indexDataset(quads, error);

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
    let cell = value(node, LS_JSONLD + property, at, optional, g);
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
    if (key === 'ls_statement/4' || key === 'ls_source/5') {
      if (role !== 'if') error(`${at} cannot define the read-only relation ${key}`);
      inspection.add(name);
      return;
    }
    if (name === '.' || PRIVATE.has(key) || name.startsWith('ls_')) error(`${at} uses reserved predicate name ${name}`);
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
    return new Var(compiledName(name));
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
      if (consumed.has(`${g} ${identity(subject)}`) || !fieldsOf(subject, g).has(`${LS_JSONLD}call`)) continue;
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
        heads.push(new Struct('ls_unquote', [isQuote(object, g) ? graphTermOf(object, g, at, role, null) : variable(object, at, role), graphTerm]));
        continue;
      }
      if (property === `${LS_JSONLD}graph`) {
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
      if (isQuote(subject, g) && property.startsWith(LS_JSONLD) && SYNTAX.has(property.slice(LS_JSONLD.length))) error(`${at} mixes quote with call or list fields`);
      if (property.startsWith(LS_JSONLD) && !property.startsWith(VARIABLE)) error(`${at} uses the reserved property ${property}`);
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
    if (['call', 'list'].some((field) => fieldsOf(node, g).has(LS_JSONLD + field))) error(`${at} mixes quote with call or list fields`);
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
        if (property === `${LS_JSONLD}graph`) error(`${at} a graph term holds triples, not named graphs`);
        if (['call', 'list'].some((field) => fieldsOf(subject, q).has(LS_JSONLD + field))) error(`${at} a graph term holds triples, not calls`);
        if (property.startsWith(LS_JSONLD) && !property.startsWith(VARIABLE)) error(`${at} uses the reserved property ${property}`);
        items.push(new Struct('rdf', [subject, predicate, object].map((field) => inner(field, q))));
      }
    }
    function inner(field, q) {
      if (isQuote(field, q)) return quoted(field, q, at, role, form);
      if (!isLocal(field, q)) {
        const term = variable(field, at, role);
        return role === 'if' && term instanceof Var ? new Struct('ls_capture', [term]) : term;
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
  // In a premise it is a variable that a ls_quoted goal, added to matches,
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
      matches.push(new Struct('ls_quoted', [result, pattern, listFromItems(form.own)]));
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
        if (item instanceof Var) return new Struct('ls_capture', [item]);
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
        new Struct('ls_quoted', [value, matched, listFromItems([...locals.values()])]),
      ]));
    }
    const canon = new Struct('rdf_canonical_graph', [term, value]);
    // Only a universally quantified Fact can supply an open quote. Its
    // template keeps the variables for callers that ask with them free.
    const open = bound === null && inputs !== null;
    goals.push(source(open ? new Struct('or', [canon, new Struct('and', [
      new Struct('ls_open_term', [term]), new Struct('unify', [value, canonicalGraph(term)]),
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
    const head = shared.length ? new Struct(`ls_pattern${++patterns}`, shared.map((n) => new Var(n))) : `ls_pattern${++patterns}`;
    lines.push(`implied_by(${source(head)}, [${goals.map(source).join(', ')}])`);
    return head;
  }

  // Logical terms: calls, lists, variables, atoms and RDF constants.
  function term(node, at, context) {
    const { g = DEFAULT, role = 'if' } = context;
    const fields = fieldsOf(node, g);
    const forms = ['call', 'list'].filter((field) => fields?.has(LS_JSONLD + field));
    if (forms.length > 1) error(`${at} mixes call and list fields`);
    if (forms.length && fields.has(QUOTE)) error(`${at} mixes quote with call or list fields`);
    const [form] = forms;
    if (form) {
      const key = `${g} ${identity(node)}`;
      if (active.has(key)) error(`${at} has a cyclic term`);
      for (const property of fields.keys()) {
        if (property.startsWith(LS_JSONLD) && !SYNTAX.has(property.slice(LS_JSONLD.length))) error(`${at} uses the reserved property ${property}`);
      }
      active.add(key);
      mark(node, g);
      let result;
      if (form === 'list') {
        const items = list(node, 'list', at, { empty: true, g }).map((item) => term(item, at, context));
        const tail = value(node, `${LS_JSONLD}tail`, at, true, g);
        if (tail !== undefined && !items.length) error(`${at} needs a list item before its tail`);
        result = listFromItems(items, tail === undefined ? EMPTY : term(tail, at, context));
      } else {
        const name = nameOf(value(node, `${LS_JSONLD}call`, at, false, g), at);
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
    if (datatype(node, `${LS_JSONLD}String`)) return new Struct('literal', [node.args[0], new Struct('datatype', [`${XSD}string`])]);
    if (datatype(node, `${LS_JSONLD}Float`)) {
      const [lexical] = node.args, number = Number(lexical);
      if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(lexical) || !Number.isFinite(number)) error(`${at} needs a finite float`);
      return number;
    }
    return variable(node, at, role, true);
  }

  // Heads that are all calls, in the order of their texts.
  const callHeads = (heads) => heads.every((head) => !patterned.has(head) && !(head instanceof Struct && head.name === 'ls_unquote'))
    ? heads.sort(byText) : heads;

  const [program] = programs, statements = [];
  const requires = values(program, `${LS_JSONLD}requires`);
  if (!requires.every(isIri)) error('ls:requires needs a program IRI');
  for (const [index, node] of list(program, 'statements', 'Program', { empty: true }).entries()) {
    const at = `statement ${index + 1}`;
    statement = { blanks: new Map(), terms: new Map(), locals: 0, graphTerms: 0, label: `s${index + 1}` };
    const type = value(node, `${RDF}type`, at);
    const kind = isIri(type) && type.args[0].startsWith(LS_JSONLD) ? type.args[0].slice(LS_JSONLD.length) : null;
    if (!STATEMENTS.has(kind)) error(`${at} must be a Fact, Rule, RestrictedRule, BackwardRule, Query, Contradiction, Tabled or FactsFrom statement`);
    statements.push({ node, type, kind, index: index + 1, start: lines.length });
    // FactsFrom states every expression of a document of terms as a fact,
    // reading the document as data and never running it.
    if (kind === 'FactsFrom') {
      const document = value(node, `${LS_JSONLD}document`, at);
      if (!isIri(document) || !/^(?:file|https?):/.test(document.args[0])) error(`${at} needs the document to read, a file or an HTTP(S) IRI`);
      const location = document.args[0].startsWith('file:') ? decodeURIComponent(new URL(document.args[0]).pathname) : document.args[0];
      lines.push(`facts_from(${quote(location)})`);
      continue;
    }
    if (kind === 'Tabled') {
      const name = nameOf(value(node, `${LS_JSONLD}call`, at), at);
      if (RDF_FUNCTIONS.has(name)) error(`${at} cannot table an RDF function`);
      const arity = value(node, `${LS_JSONLD}arity`, at);
      if (typeof arity !== 'bigint' || arity < 0n) error(`${at} table arity needs a nonnegative integer`);
      if (`${name}/${arity}` !== 'rdf/4') checkName(name, arity, at, 'head');
      lines.push(`tabled(${quote(name)}, ${source(arity)})`);
      continue;
    }
    const graphsOf = (property) => values(node, LS_JSONLD + property).map((name) => {
      if (!isGraphName(name)) error(`${at} ${property} needs a JSON-LD graph of node objects`);
      return name;
    });
    if (kind === 'Fact') {
      if (values(node, `${LS_JSONLD}if`).length || values(node, `${LS_JSONLD}and`).length) error(`${at} a Fact has only then`);
      const heads = callHeads(graphsOf('then').flatMap((name) => patternGraph(name, `${at} then`, 'fact')));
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
      if (values(node, `${LS_JSONLD}then`).length) error(`${at} a Contradiction has no then`);
      lines.push(`contradiction([${waiting(premises, []).map(source).join(', ')}])`);
      continue;
    }
    const forward = kind === 'Rule' || kind === 'RestrictedRule';
    const all = callHeads(graphsOf('then').flatMap((name) => patternGraph(name, `${at} then`, forward ? 'then' : 'head')));
    if (!all.length) error(`${at} needs a head in then`);
    const goals = waiting(premises, kind === 'BackwardRule' ? variables(all) : []).map(source);
    // An unquoting head states each triple of its graph term, in a clause of
    // its own: ls_unquoted gives the triples, with new nodes for the graph
    // term's own blank nodes, and checks that each is RDF.
    const unquoting = (head) => head instanceof Struct && head.name === 'ls_unquote';
    for (const [quoted, name] of all.filter(unquoting).map((head) => head.args)) {
      const free = [...variables([quoted, name])].filter((n) => !variables(premises).has(n));
      if (free.length) error(`${at} unquotes a graph term its premises do not bind`);
      graphTerms = rdfChecks = true;
      const triple = ['U_s', 'U_p', 'U_o'].map((n) => new Var(n));
      const quoteGoals = [];
      const value = graphValue(quoted, quoteGoals, null, `${at} then`, variables(premises));
      lines.push(`implies([${[...goals, ...quoteGoals, source(new Struct('ls_unquoted', [value, ...triple]))].join(', ')}], [${source(new Struct('rdf', [...triple, name]))}])`);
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
        const result = new Struct(rdf ? 'result_rdf' : 'ls_result', rdf ? head.args : [head]);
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
export function lsJsonCatalogue(files) {
  const requested = new Set(files.flatMap((file) => [...file.inspection]));
  for (const file of files) {
    for (const iri of file.requires) {
      const matches = files.filter((other) => identity(other.program) === identity(iri));
      if (matches.length !== 1) throw new EyemindError(`${file.name}: requires exactly one Logic Script file declaring <${iri.args[0]}>, found ${matches.length}`);
    }
  }
  const lines = [];
  for (const file of files) {
    const add = (name, args) => lines.push(`fact(${source(new Struct(name, [file.program, ...args]))})`);
    if (requested.has('ls_statement')) {
      for (const { index, node, type } of file.statements) add('ls_statement', [BigInt(index), node, type]);
    }
    // A program read directly makes its dataset only when it is asked for.
    if (requested.has('ls_source')) {
      for (const quad of file.quads) add('ls_source', quad);
    }
  }
  return lines.length ? lines.join('\n') + '\n' : '';
}

// A variable may move, for example from object to subject. Project only
// bindings that make a valid quad, with a separate guard for each head.
const NEEDS = [['ls_subject', 'sp'], ['ls_iri', 'p'], ['ls_object', 'spo'], ['ls_graph', 'spg']];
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
  const scope = '<Logic Script graph terms>', known = new Map();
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
  const node = new Struct('bnode', ['<Logic Script answers>', `answer${index}`]);
  const iri = (value) => new Struct('iri', [value]);
  const value = term instanceof Struct && term.name === 'ls_result' ? term.args[0] : term;
  return [
    new Struct('rdf', [node, iri(`${RDF}type`), iri(`${LS_JSONLD}Answer`), DEFAULT_GRAPH]),
    new Struct('rdf', [node, iri(`${LS_JSONLD}term`), new Struct('literal', [write(value), new Struct('datatype', [`${XSD}string`])]), DEFAULT_GRAPH]),
  ];
}

// A program as a Logic Script document: every statement of the loaded
// program, whatever its input language, as the LS in JSON-LD statement that states
// the same clauses. Facts that a JSON-LD graph writes exactly are graph
// patterns; other quads, and every rule's quad head, are calls to rdf/4,
// which state a quad as LS does. The compiler's own relations are renamed.
const EMULATED = 'emulated_';
const CONTEXT_PREFIXES = new Set(Object.keys(LS_JSONLD_CONTEXT['@context']).filter((name) => !name.startsWith('@')));
const isList = (term) => term instanceof Struct && term.name === '.' && term.args.length === 2;
const writable = (iri) => typeof iri === 'string' && /^[A-Za-z][A-Za-z0-9+.-]*:[^\s<>"{}|\\^`]*$/.test(iri) &&
  !CONTEXT_PREFIXES.has(iri.slice(0, iri.indexOf(':'))) && !iri.startsWith(LS_JSONLD);

export function writeJsonLdRules(sources) {
  const statements = [];
  const exportName = (name) => {
    if (RDF_FUNCTIONS.has(name)) throw new EyemindError(`cannot export ${name} to Logic Script: that name denotes a LS in JSON-LD RDF function`);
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
    // An LS name LS in JSON-LD cannot spell gets one of its own, unused in the statement.
    const variableName = (v) => {
      if (v.name === '_' || v.name.startsWith('_#')) return '_';
      // V_x is read back from var:x.
      if (/^V_[A-Za-z]/.test(v.name) && compiledName(v.name.slice(2)) === v.name && /^[A-Za-z0-9_]+$/.test(v.name)) return v.name.slice(2);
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
      const name = t.name.startsWith('ls_') || (t.name === 'result_rdf' && t.args.length === 4) ? EMULATED + t.name : exportName(t.name);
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
        // A compiled program's reported quads or terms: a LS in JSON-LD query reports
        // the quad, or the term, its renamed relation holds.
        if (statement.body.length === 1 && reported instanceof Struct && ['result_rdf/4', 'ls_result/1'].includes(`${reported.name}/${reported.args.length}`)) {
          if (reported.name === 'ls_result') throw new EyemindError('this program is already Logic Script');
          statements.push({ '@type': 'Query', and, then: { call: 'rdf', args: reported.args.map(term) } });
        } else {
          // LS reports a query of several goals as and(and(G1, G2), G3).
          statements.push({ '@type': 'Query', and, then: head(statement.body.reduce((left, goal) => new Struct('and', [left, goal]))) });
        }
        break;
      default: throw new EyemindError(`a ${statement.kind} statement has no Logic Script form`);
    }
  }
  // One statement a line keeps a long program readable and diffable.
  return `{\n  "@context": ${JSON.stringify(LS_JSONLD_CONTEXT_URL)},\n  "@type": "Program",\n  "statements": [\n` +
    `${statements.map((statement) => `    ${JSON.stringify(statement)}`).join(',\n')}\n  ]\n}\n`;
}
