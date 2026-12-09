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
const STATEMENTS = new Set(['Fact', 'Rule', 'BackwardRule', 'Query', 'Contradiction', 'Tabled']);
const PRIVATE = new Set(['rdf', 'result_rdf', 'jrl_result', 'skolem']);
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

const isQuad = (term) => term instanceof Struct && term.name === 'rdf';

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

  const claimed = new Set();
  const isGraphName = (term) => isBlank(term) && triples.has(identity(term));
  const lines = [], facts = [], library = new Set(), active = new Set();
  // Graph goals are numbered across files, blank nodes within a statement.
  let rdfQueries = false, termQueries = false, rdfChecks = false, patterns = first;
  let statement;

  function nameOf(term, at) {
    if (!datatype(term, `${XSD}string`) || !term.args[0] || term.args[0] === EMPTY) error(`${at} call needs a predicate name string`);
    const name = term.args[0];
    if (name === '.' || PRIVATE.has(name) || name.startsWith('srl_') || name.startsWith('jrl_')) error(`${at} uses reserved predicate name ${name}`);
    return name;
  }

  function variable(term, at, role) {
    if (isBlank(term)) {
      if (role === 'fact') return term;
      if (role === 'head') error(`${at} cannot introduce a blank node; only a forward rule's then makes new nodes`);
      // Numbered within the statement, as the reader's labels are not stable.
      const key = identity(term), kind = role === 'then' ? 'W' : 'B';
      const known = statement.blanks.get(key) ?? `${kind}_${statement.blanks.size + 1}`;
      if (!known.startsWith(kind)) error(`${at} uses one blank node in a premise and a head; carry a binding with a var: variable`);
      statement.blanks.set(key, known);
      return new Var(known);
    }
    if (!isIri(term) || !term.args[0].startsWith(VARIABLE)) return term;
    const name = term.args[0].slice(VARIABLE.length);
    if (name === '_') {
      if (role === 'then' || role === 'head') error(`${at} cannot use the anonymous variable var:_ in a head`);
      if (role === 'fact') error(`${at} facts must be ground`);
      return new Var('_');
    }
    if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(name)) error(`${at} has an invalid variable name ${JSON.stringify(name)}`);
    if (role === 'fact') error(`${at} facts must be ground`);
    return new Var(`V_${name}`);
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
      heads.push(new Struct('rdf', quad));
    }
    return heads;
  }

  // A graph passed to a call, such as not or findall, becomes a predicate
  // of its own: its blank nodes stay local, as the existentials they are,
  // and a collection rests on the call's table rather than on the order of
  // derived quads.
  function graphGoal(name, at) {
    const goals = patternGraph(name, at, 'if');
    const shared = [...variables(goals)].filter((n) => n.startsWith('V_')).sort();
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
        const args = list(node, 'args', at, { empty: true, optional: true, g }).map((item) => term(item, at, context));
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
    if (isBlank(node)) error(`${at} needs a call, a list, a graph pattern or a var: variable`);
    if (datatype(node, `${XSD}string`)) return node.args[0];
    if (datatype(node, `${JRL}String`)) return new Struct('literal', [node.args[0], new Struct('datatype', [`${XSD}string`])]);
    if (datatype(node, `${JRL}Float`)) {
      const [lexical] = node.args, number = Number(lexical);
      if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(lexical) || !Number.isFinite(number)) error(`${at} needs a finite float`);
      return number;
    }
    return variable(node, at, role);
  }

  const [program] = programs;
  for (const [index, node] of list(program, 'statements', 'Program').entries()) {
    const at = `statement ${index + 1}`;
    statement = { blanks: new Map() };
    const type = value(node, `${RDF}type`, at);
    const kind = isIri(type) && type.args[0].startsWith(JRL) ? type.args[0].slice(JRL.length) : null;
    if (!STATEMENTS.has(kind)) error(`${at} must be a Fact, Rule, BackwardRule, Query, Contradiction or Tabled declaration`);
    if (kind === 'Tabled') {
      const target = value(node, `${JRL}call`, at);
      const name = datatype(target, `${XSD}string`) && target.args[0] === 'rdf' ? 'rdf' : nameOf(target, at);
      if (RDF_FUNCTIONS.has(name)) error(`${at} cannot table an RDF function`);
      const arity = value(node, `${JRL}arity`, at);
      if (typeof arity !== 'bigint' || arity < 0n) error(`${at} table arity needs a nonnegative integer`);
      if (name === 'rdf' && arity !== 4n) error(`${at} lists RDF quad patterns as rdf/4`);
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
        if (!isGround(head)) error(`${at} facts must be ground`);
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
    const heads = graphsOf('then').flatMap((name) => patternGraph(name, `${at} then`, kind === 'Rule' ? 'then' : 'head'));
    if (!heads.length) error(`${at} needs a head in then`);
    if (heads.some((head) => head instanceof Struct && head.name.startsWith('srl_'))) error(`${at} cannot use an RDF function as a head`);
    if (kind === 'BackwardRule' && heads.length !== 1) error(`${at} needs exactly one backward rule head`);
    const bound = variables(premises), names = variables(heads);
    const witnesses = [...names].some(isWitness);
    for (const name of names) {
      if (!isWitness(name) && !bound.has(name)) error(`${at} then uses unbound variable ${name.slice(2)}`);
    }

    // A variable a premise quad binds is ground and of its position's kind.
    // Check the others before a head exposes them.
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
      const grounded = [...variables(group)].filter((name) => !isWitness(name) && !places.has(name)).map((name) => `is_ground(${name})`);
      const checks = group.filter(isQuad).flatMap((quad) => headChecks(quad.args, places));
      rdfChecks ||= checks.length > 0;
      const body = `[${[...goals, ...grounded, ...checks].join(', ')}]`;
      const [head] = group;
      if (kind === 'Query') {
        const rdf = isQuad(head);
        rdfQueries ||= rdf;
        termQueries ||= !rdf;
        const result = new Struct(rdf ? 'result_rdf' : 'jrl_result', rdf ? head.args : [head]);
        lines.push(`implied_by(${source(result)}, ${body})`);
      } else if (kind === 'BackwardRule') {
        lines.push(`implied_by(${source(head)}, ${body})`);
      } else {
        lines.push(`implies(${body}, [${group.map(source).join(', ')}])`);
      }
    }
  }
  for (const g of triples.keys()) {
    if (g !== DEFAULT && !claimed.has(g)) error('put patterns in a statement\'s if, and or then; a named graph of its own is no pattern');
  }
  return { text: `${lines.join('\n')}\n`, facts, library, patterns, rdfChecks, rdfQueries, termQueries };
}

// A variable may move, for example from object to subject. Project only
// bindings that make a valid quad, with a separate guard for each head.
const NEEDS = [['jrl_resource', 'sp'], ['jrl_iri', 'p'], ['jrl_object', 'spo'], ['jrl_graph', 'spg']];
function headChecks(args, places) {
  return args.flatMap((term, i) => {
    if (!(term instanceof Var) || isWitness(term.name)) return [];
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
