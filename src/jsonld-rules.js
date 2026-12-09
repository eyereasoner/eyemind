// JSON-LD Rules (.jrl): rules whose patterns are JSON-LD graphs.
// A statement's if and then are anonymous named graphs written as ordinary
// node objects; its and list holds ordered Logic Script goals. Queries
// project through private predicates without asserting their answers.
import { DEFAULT_GRAPH, parseRdf } from './rdf.js';
import { EMPTY, EyemindError, Struct, Var, identity, isGround, listFromItems } from './terms.js';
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
    call: 'jrl:call',
    args: { '@id': 'jrl:args', '@container': '@list' },
    list: { '@id': 'jrl:list', '@container': '@list' },
    tail: 'jrl:tail',
    arity: 'jrl:arity',
    comment: 'rdfs:comment',
  },
};

const isIri = (term) => term instanceof Struct && term.name === 'iri';
const isBlank = (term) => term instanceof Struct && term.name === 'bnode';
const isWitness = (name) => name.startsWith('W_');
const STATEMENTS = new Set(['Fact', 'Rule', 'RestrictedRule', 'BackwardRule', 'Query', 'Contradiction', 'Tabled']);
// The relations the compiled program states itself, by name and arity.
const PRIVATE = new Set(['rdf/4', 'result_rdf/4', 'jrl_result/1']);
const SYNTAX = new Set(['call', 'args', 'list', 'tail']);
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
implied_by(jrl_graph(X), jrl_resource(X))
fact(jrl_graph('default_graph'))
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

export function compileJsonLdRules(text, { filename, base, scope, loadDocument, patterns: first = 0 }) {
  const error = (message) => { throw new EyemindError(`${filename}: ${message}`); };
  const loader = (url) => {
    if (url === JRL_CONTEXT_URL) return { document: JRL_CONTEXT, documentUrl: url };
    if (!loadDocument) throw new EyemindError(`cannot read the context ${url}`);
    return loadDocument(url);
  };
  let quads;
  try {
    ({ quads } = parseRdf(text, { format: 'json-ld', base, scope, loadDocument: loader }));
  } catch (cause) {
    error(cause.message);
  }

  // The fields of every node, per graph, and each graph's triples in the
  // order the JSON-LD reader produced them.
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
  const claimed = new Set();
  const isGraphName = (term) => isBlank(term) && triples.has(identity(term));
  const lines = [], facts = [], library = new Set(), active = new Set();
  // Graph goals are numbered across files, blank nodes within a statement.
  let rdfQueries = false, termQueries = false, rdfChecks = false, patterns = first;
  let statement;

  // A call's name, checked once its arity is known. A call to rdf/4 matches
  // or states a quad of any terms, triple terms included, which a JSON-LD
  // graph cannot write.
  const named = new Set();
  function nameOf(term, at) {
    if (!datatype(term, `${XSD}string`) || !term.args[0] || term.args[0] === EMPTY) error(`${at} call needs a predicate name string`);
    return term.args[0];
  }
  function checkName(name, arity, at, role) {
    const key = `${name}/${arity}`;
    if (key === 'rdf/4') return;
    if (name === '.' || PRIVATE.has(key) || name.startsWith('jrl_')) error(`${at} uses reserved predicate name ${name}`);
    if (RDF_FUNCTIONS.has(name) && role !== 'if' && role !== 'term') error(`${at} cannot use an RDF function as a head`);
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
    if (!/^(?:[A-Za-z][A-Za-z0-9_]*|_[0-9]+)$/.test(name)) error(`${at} has an invalid variable name ${JSON.stringify(name)}`);
    // var:_1, var:_2, ... keep the LS names a negation treats as anonymous.
    return new Var(name.startsWith('_') ? name : `V_${name}`);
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
      if (consumed.has(`${g} ${identity(subject)}`)) continue;
      const property = predicate.args[0];
      if (property === `${JRL}graph`) {
        if (graphTerm !== DEFAULT_GRAPH) error(`${at} nests a graph inside a graph`);
        if (!isGraphName(object)) error(`${at} graph needs a JSON-LD graph`);
        const label = variable(subject, at, role);
        if (role !== 'fact' && !(label instanceof Var) && !isIri(label)) error(`${at} graph needs an IRI or variable`);
        heads.push(...patternGraph(object, at, role, label));
        // As in SPARQL's GRAPH, a graph variable of a premise names a graph.
        if (role === 'if' && label instanceof Var) heads.push(new Struct('not', [new Struct('unify', [label, DEFAULT_GRAPH])]));
        continue;
      }
      if (property.startsWith(JRL) && !property.startsWith(VARIABLE)) error(`${at} uses the reserved property ${property}`);
      if (consumed.has(`${g} ${identity(object)}`)) error(`${at} uses a call as an RDF object`);
      const quad = [...[subject, predicate, object].map((field) => variable(field, at, role)), graphTerm];
      if (quad[1] instanceof Var && isWitness(quad[1].name)) error(`${at} cannot use a blank node as a predicate`);
      const triple = new Struct('rdf', quad);
      patterned.add(triple);
      heads.push(triple);
    }
    return heads;
  }

  // A graph passed to a call, such as not or findall, becomes a predicate
  // of its own: its blank nodes stay local, as the existentials they are,
  // and a collection rests on the call's table rather than on the order of
  // derived quads.
  function graphGoal(name, at) {
    const goals = patternGraph(name, at, 'if');
    const shared = [...variables(goals)].filter((n) => !n.startsWith('B_') && n !== '_').sort();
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
        checkName(name, args.length, at, context.nested ? 'term' : role);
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

  const [program] = programs;
  for (const [index, node] of list(program, 'statements', 'Program').entries()) {
    const at = `statement ${index + 1}`;
    statement = { blanks: new Map() };
    const type = value(node, `${RDF}type`, at);
    const kind = isIri(type) && type.args[0].startsWith(JRL) ? type.args[0].slice(JRL.length) : null;
    if (!STATEMENTS.has(kind)) error(`${at} must be a Fact, Rule, RestrictedRule, BackwardRule, Query, Contradiction or Tabled declaration`);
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
        lines.push(`fact(${source(head)})`);
        facts.push(head);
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
    const goals = premises.map(source);
    if (kind === 'Contradiction') {
      if (values(node, `${JRL}then`).length) error(`${at} a Contradiction has no then`);
      lines.push(`contradiction([${goals.join(', ')}])`);
      continue;
    }
    const forward = kind === 'Rule' || kind === 'RestrictedRule';
    const heads = graphsOf('then').flatMap((name) => patternGraph(name, `${at} then`, forward ? 'then' : 'head'));
    if (!heads.length) error(`${at} needs a head in then`);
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
    // Keep all heads of an existential rule in one LS clause, so they share
    // a witness and the head variables jointly identify its firing.
    for (const group of witnesses ? [heads] : heads.map((head) => [head])) {
      const body = (general) => {
        const known = general ? new Map() : places;
        const grounded = [...variables(group.filter(checked))].filter((name) => bound.has(name) && !known.has(name)).map((name) => `is_ground(${name})`);
        const checks = group.filter(checked).flatMap((quad) => headChecks(quad.args, known, bound));
        rdfChecks ||= checks.length > 0;
        return `[${[...goals, ...grounded, ...checks].join(', ')}]`;
      };
      const [head] = group;
      if (kind === 'Query') {
        const rdf = isQuad(head);
        rdfQueries ||= rdf;
        termQueries ||= !rdf;
        const result = new Struct(rdf ? 'result_rdf' : 'jrl_result', rdf ? head.args : [head]);
        lines.push((general) => `implied_by(${source(result)}, ${body(general)})`);
      } else if (kind === 'BackwardRule') {
        lines.push((general) => `implied_by(${source(head)}, ${body(general)})`);
      } else {
        lines.push((general) => `${kind === 'Rule' ? 'implies' : 'restricted'}(${body(general)}, [${group.map(source).join(', ')}])`);
      }
    }
  }
  // The library of the RDF functions states srl_ relations of its own.
  if (library.size && named.size) error(`uses reserved predicate name ${[...named][0]} beside an RDF function`);
  for (const g of triples.keys()) {
    if (g !== DEFAULT && !claimed.has(g)) error('put patterns in a statement\'s if, and or then; a named graph of its own is no pattern');
  }
  // Generalized quads of any file of the run make every head check its terms.
  const render = (general) => `${lines.map((line) => typeof line === 'string' ? line : line(general)).join('\n')}\n`;
  return { render, generalized, facts, library, patterns, get rdfChecks() { return rdfChecks; }, rdfQueries, termQueries };
}

// A variable may move, for example from object to subject. Project only
// bindings that make a valid quad, with a separate guard for each head.
const NEEDS = [['jrl_resource', 'sp'], ['jrl_iri', 'p'], ['jrl_object', 'spo'], ['jrl_graph', 'spg']];
function headChecks(args, places, bound) {
  return args.flatMap((term, i) => {
    if (!(term instanceof Var) || !bound.has(term.name)) return [];
    const [check, safe] = NEEDS[i], seen = places.get(term.name);
    return seen && [...seen].some((place) => safe.includes(place)) ? [] : [`${check}(${term.name})`];
  });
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
      const name = t.name.startsWith('jrl_') || (t.name === 'result_rdf' && t.args.length === 4) ? EMULATED + t.name : t.name;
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
      if (typeof t === 'string') return { call: t };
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
        const last = statements.at(-1);
        if (last?.['@type'] === 'Fact') last.then.push(...heads(statement.head, true));
        else statements.push({ '@type': 'Fact', then: heads(statement.head, true) });
        break;
      }
      case 'forward': statements.push({ '@type': 'Rule', and, then: heads(statement.head) }); break;
      case 'restricted': statements.push({ '@type': 'RestrictedRule', and, then: heads(statement.head) }); break;
      case 'backward': statements.push({ '@type': 'BackwardRule', and, then: heads(statement.head) }); break;
      case 'contradiction': statements.push({ '@type': 'Contradiction', and }); break;
      case 'tabled': statements.push({ '@type': 'Tabled', call: statement.head.args[0], arity: Number(statement.head.args[1]) }); break;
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
