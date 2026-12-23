// SPARQL 1.2 queries compiled to Logic Script (LS) programs.
//
// A query is read by the SPARQL query parser (sparql-parser.js) and compiled
// to rules over the dataset's quads, rdf(S, P, O, G), where G is
// 'default_graph' or a graph name. Its expressions compile as those of
// SPARQL 1.2 RL do (srl.js), to goals over the same function library. A
// solution of a group graph pattern is one solution of its goals; a variable
// it leaves unbound holds 'undef':
//
//   SELECT ?x ... WHERE { P }    implies(findall_sorted([X, ...], P, Rows),
//                                  sparql_select(['x', ...], Rows))
//   ASK { P }                     implies([findall_sorted(..., P, L), ...], sparql_ask(B))
//   CONSTRUCT { T } WHERE { P }   implies(P, sparql_solution_N(Values, Blanks)),
//                                 then one rule per template triple
//   OPTIONAL { P }                or([P, unify(V, P's value) ...],
//                                    [not(sparql_N(Bound...)), unify(V, 'undef') ...])
//   { P1 } UNION { P2 }           or(P1, P2), each setting what the other binds
//   MINUS { P }                   not(sparql_N(Shared...)), P compatible and
//                                 sharing a bound variable
//   FILTER(E)                     at the end of its group, as SPARQL scopes it
//   BIND(E AS ?v)                 E's value, or 'undef' when E is an error
//   VALUES                        srl_member over the rows, UNDEF as 'undef'
//   GRAPH ?g { P }                ?g a named graph, sparql_graph(G), and P in it
//   EXISTS { P }                  once(or([sparql_N(Bound...), true], false))
//   ?s :p+ ?o                     sparql_path_N(G, S, O), by forward closure rules,
//                                 from or to an IRI only its own steps
//   { SELECT ... }                sparql_subquery_N_row(I, X, ...), its rows found
//                                 once by rules of their own
//   GROUP BY ?k                   findall_sorted of keys and arguments, grouped
//   ORDER BY, OFFSET, LIMIT       sparql_sort and sparql_slice over the rows
//   DESCRIBE ?x                   sparql_triple(X, P, O) for each described X
//
// findall_sorted gives one row per solution, so SELECT keeps SPARQL's duplicates;
// DISTINCT keeps the first of equal rows, and REDUCED, which may keep any
// number of them, keeps them all. A nested group is
// evaluated on its own and joined with what precedes it: a variable bound on
// both sides is shared directly where that gives the same solutions, and
// joined by sparql_join otherwise, which accepts an unbound value on either
// side. An expression sees only the variables its group has bound; using
// another is an error, so its FILTER fails, as in SPARQL.
import { libraryText } from './srl-functions.js';
import { mentionsCdt } from './cdt.js';
import { RuleCompiler, SrlError, Terms, executionContext } from './srl.js';
import { parseQuery } from './sparql-parser.js';
import { loadText, statementSources } from './lang.js';
import { Program, Source } from './program.js';
import { DEFAULT_GRAPH, neutralTerms, termOfNeutral, writeRdf } from './rdf.js';
import { EyemindError, Struct, TermIds, isGround, properListItems } from './terms.js';
import { readTerms } from './reader.js';
import { COMPILED_LIMITS, run } from './engine.js';
import { write } from './writer.js';
import { XSD } from './namespaces.js';

export class SparqlError extends SrlError {}
// A query that uses what eyemind does not support yet.
export class SparqlUnsupported extends SparqlError {}

const q = (text) => JSON.stringify(text);
const conj = (goals) => (goals.length === 0 ? "'true'" : goals.length === 1 ? goals[0] : `[${goals.join(', ')}]`);
const branch = (goals) => (goals.length === 0 ? "'true'" : `[${goals.join(', ')}]`);
const TRUE = `literal('true', datatype('${XSD}boolean'))`;
const FALSE = `literal('false', datatype('${XSD}boolean'))`;
const DEFAULT = { text: q(DEFAULT_GRAPH), variable: null };

const LIBRARY = String.raw`
// SPARQL solutions: 'undef' is an unbound variable.
// sparql_compatible(A, B): A or B is unbound, or both are the same term.
implied_by(sparql_compatible(A, B), once(or(identical(A, 'undef'), or(identical(B, 'undef'), identical(A, B)))))
// sparql_join(A, B, C): A and B are compatible and C is the bound one, if any.
implied_by(sparql_join(A, B, C), once(or([identical(A, 'undef'), unify(C, B)], or([identical(B, 'undef'), unify(C, A)], [identical(A, B), unify(C, A)]))))
// The named graphs of the dataset.
implies([rdf(S, P, O, G), not_identical(G, ${q(DEFAULT_GRAPH)})], sparql_graph(G))
fact(sparql_nonempty([], 'false'), sparql_nonempty([_, ..._], 'true'))
// The terms a constructed triple may have as subject and predicate.
fact(sparql_subject(iri(_)), sparql_subject(bnode(_, _)), sparql_subject(skolem(_, _, _)), sparql_predicate(iri(_)))
// sparql_sort(Items, Directions, Sorted): items [Keys, Row] sorted by their
// keys, 'asc' or 'desc' each, unbound first and then as ORDER BY orders
// terms; items with equal keys keep their order. Sorted holds the rows.
implied_by(sparql_sort(Items, Ds, Rows), [sparql_msort(Items, Ds, Sorted), sparql_rows(Sorted, Rows)])
fact(sparql_msort([], _, []), sparql_msort([X], _, [X]))
implied_by(sparql_msort([A, B, ...T], Ds, S), [sparql_split([A, B, ...T], [A, B, ...T], L, R), sparql_msort(L, Ds, SL), sparql_msort(R, Ds, SR), sparql_merge(SL, SR, Ds, S)])
implied_by(sparql_split(L, [], [], L), 'true')
implied_by(sparql_split(L, [_], [], L), 'true')
implied_by(sparql_split([X, ...L], [_, _, ...F], [X, ...Left], R), sparql_split(L, F, Left, R))
fact(sparql_merge([], R, _, R))
implied_by(sparql_merge([X, ...L], [], _, [X, ...L]), 'true')
implied_by(sparql_merge([X, ...L], [Y, ...R], Ds, [X, ...M]), [sparql_item_order(X, Y, Ds, O), not_identical(O, '>'), sparql_merge(L, [Y, ...R], Ds, M)])
implied_by(sparql_merge([X, ...L], [Y, ...R], Ds, [Y, ...M]), [sparql_item_order(X, Y, Ds, '>'), sparql_merge([X, ...L], R, Ds, M)])
implied_by(sparql_item_order([K1, _], [K2, _], Ds, O), sparql_keys_order(K1, K2, Ds, O))
fact(sparql_keys_order([], [], [], '='))
implied_by(sparql_keys_order([A, ...As], [B, ...Bs], [D, ...Ds], O), [sparql_order(A, B, O1), sparql_direction(D, O1, O2), or([identical(O2, '='), sparql_keys_order(As, Bs, Ds, O)], [not_identical(O2, '='), unify(O, O2)])])
fact(sparql_direction('asc', O, O), sparql_direction('desc', '<', '>'), sparql_direction('desc', '=', '='), sparql_direction('desc', '>', '<'))
implied_by(sparql_order(A, B, O), once(or([identical(A, 'undef'), identical(B, 'undef'), unify(O, '=')], or([identical(A, 'undef'), unify(O, '<')], or([identical(B, 'undef'), unify(O, '>')], [srl_rank_order(A, B, R), sparql_total(R, A, B, O)])))))
// NaN is unordered with every number: it comes after the others.
implied_by(sparql_total(R, _, _, R), not_identical(R, 'unordered'))
implied_by(sparql_total('unordered', A, B, O), [srl_order(A, A, X), srl_order(B, B, Y), compare(O, X, Y)])
fact(sparql_rows([], []))
implied_by(sparql_rows([[_, R], ...T], [R, ...Rs]), sparql_rows(T, Rs))
// sparql_slice(L, Offset, Limit, S): Limit items after the first Offset; all
// of them for the limit 'none'.
implied_by(sparql_slice(L, O, N, S), [sparql_drop(O, L, R), sparql_take(N, R, S)])
fact(sparql_drop(0, L, L))
implied_by(sparql_drop(N, [], []), gt(N, 0))
implied_by(sparql_drop(N, [_, ...T], R), [gt(N, 0), is(M, sub(N, 1)), sparql_drop(M, T, R)])
fact(sparql_take('none', L, L), sparql_take(0, _, []))
implied_by(sparql_take(N, [], []), [is_int(N), gt(N, 0)])
implied_by(sparql_take(N, [X, ...T], [X, ...R]), [is_int(N), gt(N, 0), is(M, sub(N, 1)), sparql_take(M, T, R)])
// sparql_unique(L, Seen, D): the distinct terms of L, which is sorted in the
// standard order; Seen holds those before L that the order calls equal to the
// last one, since 0.0 and -0.0 are equal there and yet not identical.
fact(sparql_unique([], _, []))
implied_by(sparql_unique([X, ...T], Seen, D), or([srl_seen(X, Seen), sparql_unique(T, Seen, D)], [not(srl_seen(X, Seen)), unify(D, [X, ...D1]), sparql_equals(X, Seen, S), sparql_unique(T, S, D1)]))
fact(sparql_equals(X, [], [X]))
implied_by(sparql_equals(X, [Y, ...T], S), [compare(O, X, Y), or([identical(O, '='), unify(S, [X, Y, ...T])], [not_identical(O, '='), unify(S, [X])])])
// sparql_groups(Solutions, Groups): solutions [Key, Arguments], sorted in the
// standard order, grouped by key, in order of first appearance; without
// GROUP BY, one group, even of no solutions. The solutions whose keys the
// order calls equal are taken together, and then grouped by identical keys.
fact(sparql_groups([], []))
implied_by(sparql_groups([[K, V], ...T], Gs), [sparql_run(T, K, Same, Rest), sparql_key_groups([[K, V], ...Same], G1), sparql_groups(Rest, G2), sparql_append(G1, G2, Gs)])
fact(sparql_run([], _, [], []))
implied_by(sparql_run([[K2, V], ...T], K, Same, Rest), [compare(O, K, K2), or([identical(O, '='), unify(Same, [[K2, V], ...S1]), sparql_run(T, K, S1, Rest)], [not_identical(O, '='), unify(Same, []), unify(Rest, [[K2, V], ...T])])])
fact(sparql_append([], L, L))
implied_by(sparql_append([X, ...T], L, [X, ...R]), sparql_append(T, L, R))
implied_by(sparql_key_groups(Ss, Gs), [findall(K, srl_member([K, _], Ss), Ks), srl_distinct(Ks, Ds), findall([K, Vs], [srl_member(K, Ds), findall(V, srl_member([K, V], Ss), Vs)], Gs)])
implied_by(sparql_group(Ss, [[[], Vs]]), findall(V, srl_member([_, V], Ss), Vs))
// The bound values of a column, and whether all of them are.
fact(sparql_bound([], []))
implied_by(sparql_bound([V, ...Vs], Bs), or([identical(V, 'undef'), sparql_bound(Vs, Bs)], [not_identical(V, 'undef'), unify(Bs, [V, ...B1]), sparql_bound(Vs, B1)]))
implied_by(sparql_all_bound(Vs), not(srl_member('undef', Vs)))
// GROUP_CONCAT: the strings of the values joined by a separator.
implied_by(sparql_concat(Vs, Sep, literal(T, datatype('${XSD}string'))), [sparql_strings(Vs, Ss), sparql_join_atoms(Ss, Sep, T)])
// sparql_row(Rows, N, I, Row): Row is the I-th of Rows, counted from N.
fact(sparql_row([R, ..._], N, N, R))
implied_by(sparql_row([_, ...T], N, I, R), [is(M, add(N, 1)), sparql_row(T, M, I, R)])
fact(sparql_strings([], []))
implied_by(sparql_strings([V, ...Vs], [S, ...Ss]), [srl_str(V, literal(S, _)), sparql_strings(Vs, Ss)])
fact(sparql_join_atoms([], _, ''), sparql_join_atoms([S], _, S))
implied_by(sparql_join_atoms([A, B, ...T], Sep, R), [sparql_join_atoms([B, ...T], Sep, R0), atom_concat(A, Sep, A1), atom_concat(A1, R0, R)])`;

// Compile a query's text over a dataset. Options: base (IRI), filename,
// data (RDF quads, from parseRdf), load (the quads of the document an IRI
// names, for FROM and FROM NAMED), context (a recorded execution's now and
// seed) and facts (false to leave the dataset out, for a program that
// states it). Returns { query, program (its text, written on request), rules (its statements
// without the dataset and the function library), library (the names of the
// functions it needs), prefixes, warnings, context }.
export function compileSparql(text, options) {
  return compileQuery(parseQuery(text, options), options).compiled;
}

function compileQuery(query, { filename = '<input>', data = [], load = null, service = null, context = null, facts = true, namedGraphs = [], blankScope } = {}) {
  const compiler = new QueryCompiler(query.baseIRI);
  compiler.blankScope = blankScope;
  compiler.standalone = true;
  compiler.service = service;
  const dataset = !facts ? [] : query.dataset.length ? datasetOf(query.dataset, data, load) : data;
  // The values a SELECT query's one column takes over the dataset, which
  // SERVICE ?v asks of the patterns before it for its endpoints.
  compiler.column = (select) => {
    const sub = compileQuery(select, { filename, data: dataset, service, blankScope }).compiled;
    return sparqlResult(select, run(loadText(sub.program, filename), COMPILED_LIMITS)).rows.map(([value]) => value);
  };
  const rules = [...compiler.query(query)];
  // NOW, UUID and STRUUID read a clock and a seed captured once, which a
  // saved proof keeps, as for SPARQL 1.2 RL.
  if (compiler.needed.has('srl_now') || compiler.needed.has('srl_uuid')) {
    context = executionContext(context);
    rules.push(`implied_by(srl_execution(${q(context.now)}, ${q(context.seed)}), 'true')`);
  } else context = null;
  const ids = dataset.length ? new TermIds() : null;
  const unique = new Map();
  let ground = true;
  for (const [s, p, o, g] of dataset) {
    const fact = new Struct('rdf', [s, p, o, g]);
    const id = ids.of(fact);
    if (id === -1) ground = false;
    unique.set(id === -1 ? write(fact) : id, fact);
  }
  const datasetFacts = [...unique.values()];
  // Lists and maps of the query or the dataset compare as SPARQL CDTs.
  if (mentionsCdt(JSON.stringify(query, (k, v) => (typeof v === 'bigint' ? String(v) : v))) || datasetFacts.some((fact) => mentionsCdt(write(fact.args[2])))) compiler.need('cdt');
  // An update snapshot can also name graphs containing no quads.
  const statements = [...namedGraphs.map((graph) => `fact(sparql_graph(${write(graph)}))`), ...compiler.helpers, ...rules, LIBRARY.trim()];
  const library = libraryText(compiler.needed);
  const header = [
    `// Generated by eyemind from ${String(filename).replace(/[\r\n\u2028\u2029]/g, ' ')}, a SPARQL 1.2 query.`,
    '// rdf(S, P, O, G) is the dataset, G being default_graph or a graph name.',
  ];
  const body = [
    ...statements,
    ...(library ? ['', '// SPARQL functions.', library] : []),
  ].join('\n');
  let program;
  const compiled = {
    query,
    get program() {
      if (program === undefined) {
        const data = datasetFacts.length ? [`facts_from({ text: ${q(datasetFacts.map((fact) => write(fact)).join('\n'))} })`] : [];
        program = [...header, ...data, body].join('\n') + '\n';
      }
      return program;
    },
    rules: statements.join('\n'), library: [...compiler.needed], prefixes: query.prefixes, warnings: compiler.warnings, context,
  };
  return { compiled, body, datasetFacts, ground, factLine: header.length + 1 };
}

// The dataset of FROM and FROM NAMED: the default graph is the merge of the
// graphs FROM names and each FROM NAMED graph is a named graph. A graph is
// the input's named graph of that name, or else the default graph of the
// document load reads for it.
function datasetOf(clauses, data, load) {
  const graph = (name) => {
    const named = data.filter(([, , , g]) => g instanceof Struct && g.name === 'iri' && g.args[0] === name);
    if (named.length) return named.map(([s, p, o]) => [s, p, o]);
    if (!load) throw new SparqlError(`FROM <${name}>: no input is a graph of that name`);
    return load(name).filter(([, , , g]) => g === DEFAULT_GRAPH).map(([s, p, o]) => [s, p, o]);
  };
  return clauses.flatMap(({ named, iri }) => graph(iri).map((t) => [...t, named ? new Struct('iri', [iri]) : DEFAULT_GRAPH]));
}

// The goals of a SELECT or ASK query over one graph of a program that
// states rdf(S, P, O, G), for a query that is part of a larger program, as
// SHACL-SPARQL validators are. Options: base, graph (its text), prefix (of
// the helper predicates), prebound (variable names to the term texts
// substituted for them), functions and reserved (variable names the
// enclosing rule uses). Returns { query, goals, rows, names, helpers,
// needed, warnings, fresh }: goals bind rows to the list of solutions, each
// the list of the values of names, 'undef' for an unbound one.
export function compileSparqlGoals(text, { base = null, filename = '<input>', graph = q(DEFAULT_GRAPH), prefix, prebound, functions, reserved = [] } = {}) {
  const query = parseQuery(text, { base, filename });
  if (query.form !== 'select' && query.form !== 'ask') throw new SparqlError(`a ${query.form.toUpperCase()} query cannot be used here`);
  const compiler = new QueryCompiler(query.baseIRI, { prefix, prebound, functions });
  for (const name of [...reserved, ...[...compiler.prebound.values()].map((e) => e.name)]) compiler.used.add(name);
  const select = compiler.select(query, { shared: new Map(), constants: new Map(compiler.prebound), graph: { text: graph, variable: null }, seeShared: false });
  return { query, goals: select.goals, rows: select.rows, names: select.names, helpers: compiler.helpers, needed: compiler.needed,
    warnings: compiler.warnings, fresh: (hint) => compiler.fresh(hint) };
}

// The rules of a CONSTRUCT query that is part of a larger program, as a
// SHACL SPARQL rule is: premise restricts its solutions and head(S, P, O)
// gives the text of a constructed triple. Other options are those of
// compileSparqlGoals. Returns { query, rules, needed, warnings }.
export function compileSparqlConstruct(text, { base = null, filename = '<input>', graph = q(DEFAULT_GRAPH), prefix, prebound, functions, reserved = [], premise = [], head } = {}) {
  const query = parseQuery(text, { base, filename });
  if (query.form !== 'construct') throw new SparqlError(`a ${query.form.toUpperCase()} query is not a CONSTRUCT query`);
  const compiler = new QueryCompiler(query.baseIRI, { prefix, prebound, functions });
  for (const name of [...reserved, ...[...compiler.prebound.values()].map((e) => e.name)]) compiler.used.add(name);
  compiler.premise = premise;
  compiler.tripleHead = head;
  const rules = compiler.construct(query, { shared: new Map(), constants: new Map(compiler.prebound), graph: { text: graph, variable: null }, seeShared: false });
  return { query, rules: [...compiler.helpers, ...rules], needed: compiler.needed, warnings: compiler.warnings };
}

// The SPARQL solution library, stated once in a program of such goals.
export const SPARQL_LIBRARY = LIBRARY.trim();

// Compile a query and load the program it states.
export function loadSparql(text, options = {}) {
  return loadQuery(parseQuery(text, options), options);
}

// Match an update's parsed WHERE against its current dataset. Preserve the
// multiplicity of solutions even when the templates use only some bindings.
export function loadSparqlPattern(where, variables, { base = null, ...options } = {}) {
  return loadQuery({ form: 'select', where, projection: variables.map((variable) => ({ variable, expr: null })),
    baseIRI: base, dataset: [], groupBy: [], having: [], orderBy: [], limit: null, offset: null }, options);
}

function loadQuery(query, options) {
  const { compiled, body, datasetFacts, ground, factLine } = compileQuery(query, options);
  const rules = ground ? statementSources(body, factLine + (datasetFacts.length ? 1 : 0)) : null;
  // The native facts occupy the same clauses and source line as facts_from.
  compiled.nativeProgram = rules === null ? loadText(compiled.program, options.filename ?? '<input>')
    : new Program([...datasetFacts.map((fact) => new Source('fact', fact, [], factLine)), ...rules]);
  return compiled;
}

// A group's bindings: a variable's name in the goals, whether it is
// certainly bound or 'maybe' unbound, and whether it was already joined with
// the value its enclosing groups share.
const entry = (name, state, joined) => ({ name, state, joined });

class QueryCompiler extends RuleCompiler {
  // prefix names the helper predicates, so that several queries can share
  // one program; prebound maps variables to the terms substituted for them
  // in every group, subqueries included, or to { maybe: name } for a
  // variable that holds 'undef' when unbound; functions maps the IRI of a
  // function the dataset declares to the goals of a call.
  constructor(base, { prefix = 'sparql', prebound = new Map(), functions = new Map() } = {}) {
    super({ head: [], body: [] }, 1, { needed: new Set(), warnings: [] });
    this.base = base;
    this.terms = new Terms('sparql');
    this.count = 0;
    this.prefix = prefix;
    this.prebound = new Map([...prebound].map(([v, term]) => [v, typeof term === 'string' ? entry(term, 'certain', true) : entry(term.maybe, 'maybe', true)]));
    this.functions = functions;
    // A CONSTRUCT query of a rule: goals its solutions are restricted by,
    // and the head of its triples.
    this.premise = [];
    this.tripleHead = null;
    // Whether the query is a whole program, not part of a larger one.
    this.standalone = false;
  }

  helper(args, goals) {
    const name = `${this.prefix}_${++this.count}`;
    this.helpers.push(`implied_by(${name}(${args.join(', ')}), ${conj(goals)})`);
    return `${name}(${args.join(', ')})`;
  }

  query(query) {
    const ctx = { shared: new Map(), constants: new Map(this.prebound), graph: DEFAULT, seeShared: false };
    if (query.form === 'construct') return this.construct(query, ctx);
    if (query.form === 'describe') return this.describe(query, ctx);
    const select = this.select(query, ctx);
    if (query.form === 'ask') {
      return [`implies([${[...select.goals, `sparql_nonempty(${select.rows}, B)`].join(', ')}], sparql_ask(B))`, 'query(sparql_ask(B))'];
    }
    return [`implies(${conj(select.goals)}, sparql_select([${select.names.map(q).join(', ')}], ${select.rows}))`, 'query(sparql_select(Names, Rows))'];
  }

  // A SELECT query's rows: the pattern's solutions, grouped and aggregated,
  // filtered by HAVING, joined with trailing VALUES, extended by SELECT
  // expressions, ordered, projected, made distinct and sliced, as the
  // SPARQL algebra orders these steps. Returns the goals that bind the
  // variable rows, the projected names and their bindings in the rows.
  select(query, ctx) {
    const where = this.group(query.where, ctx);
    // Aggregates become variables of the group they summarize.
    const aggregates = [];
    const lift = (expr) => replaceAggregates(expr, (node) => {
      aggregates.push(node);
      return { type: 'var', name: `@_agg${aggregates.length}` };
    });
    const projection = query.projection?.map((p) => ({ variable: p.variable, expr: p.expr && lift(p.expr) })) ?? null;
    const having = query.having.map(lift);
    const orderBy = query.orderBy.map((o) => ({ ...o, expr: lift(o.expr) }));
    const outer = [];
    let { local, goals } = where;
    const grouped = query.groupBy.length > 0 || aggregates.length > 0 || having.length > 0;
    if (grouped) {
      if (projection === null && query.form !== 'construct') throw new SparqlError('SELECT * cannot be used with GROUP BY or aggregates');
      ({ local, goals } = this.grouped(query, where, aggregates, outer, ctx));
    }
    const view = () => this.view(local, { ...ctx, constants: new Map(this.prebound) }, false);
    for (const expr of having) {
      const { goals: g, value } = this.expression(expr, view());
      this.need('srl_ebv');
      goals.push(...g, `srl_true(${value})`);
    }
    if (query.values) this.values(query.values, local, goals);
    const columns = projection ?? [...local.keys()].filter((v) => !v.startsWith('@')).map((variable) => ({ variable, expr: null }));
    const seen = new Set();
    for (const { variable, expr } of columns) {
      if (seen.has(variable)) throw new SparqlError(`SELECT names ?${variable} twice`);
      seen.add(variable);
      if (expr === null) {
        if (grouped && !local.has(variable)) throw new SparqlError(`SELECT ?${variable}: ?${variable} is neither grouped nor aggregated`);
        continue;
      }
      if (local.has(variable)) throw new SparqlError(`SELECT (... AS ?${variable}): ?${variable} is already in scope`);
      const ungrouped = grouped && [...expressionVariables(expr)].find((v) => !local.has(v));
      if (ungrouped) throw new SparqlError(`SELECT (... AS ?${variable}): ?${ungrouped} is neither grouped nor aggregated`);
      this.assign(expr, variable, local, goals, view());
    }
    const keys = orderBy.map(({ expr }) => {
      const name = this.fresh('Key');
      const { goals: g, value } = this.expression(expr, view());
      goals.push(`once(or(${branch([...g, `unify(${name}, ${value})`])}, unify(${name}, 'undef')))`);
      return name;
    });
    const row = `[${columns.map(({ variable }) => local.get(variable)?.name ?? "'undef'").join(', ')}]`;
    let rows = this.fresh('Rows');
    // findall_sorted, not findall: an order of solutions resting on derived
    // facts, such as those of a path's closure, is one a proof cannot
    // establish, and SPARQL leaves it open. Repeated rows are kept.
    const collected = [...outer, `findall_sorted(${keys.length ? `[[${keys.join(', ')}], ${row}]` : row}, ${conj(goals)}, ${rows})`];
    const step = (goal) => {
      const next = this.fresh('Rows');
      collected.push(goal(rows, next));
      rows = next;
    };
    // Rows that the ordered values are part of are distinct with them, while
    // they are still sorted in the standard order.
    const unique = query.distinct && orderBy.every(({ expr }) => expr.type === 'var' && seen.has(expr.name));
    if (unique) {
      this.need('srl_distinct');
      step((from, to) => `sparql_unique(${from}, [], ${to})`);
    }
    if (keys.length) {
      this.need('srl_aggregates');
      step((from, to) => `sparql_sort(${from}, [${orderBy.map((o) => (o.descending ? "'desc'" : "'asc'")).join(', ')}], ${to})`);
    }
    if (query.distinct && !unique) {
      this.need('srl_distinct');
      step((from, to) => `srl_distinct(${from}, ${to})`);
    }
    if (query.offset !== null || query.limit !== null) step((from, to) => `sparql_slice(${from}, ${query.offset ?? 0n}, ${query.limit ?? "'none'"}, ${to})`);
    const bindings = new Map(columns.map(({ variable }) => [variable, local.get(variable) ?? entry("'undef'", 'maybe', false)]));
    return { goals: collected, rows, names: columns.map((c) => c.variable), bindings };
  }

  // Grouping: the pattern's solutions, each its keys and the arguments of
  // the aggregates, collected once; then one solution per group, binding
  // its keys and the aggregates' values.
  grouped(query, where, aggregates, outer, ctx) {
    const view = this.view(where.local, ctx, false);
    const goals = [...where.goals];
    const evaluate = (expr, hint) => {
      const name = this.fresh(hint);
      const { goals: g, value } = this.expression(expr, view);
      goals.push(`once(or(${branch([...g, `unify(${name}, ${value})`])}, unify(${name}, 'undef')))`);
      return name;
    };
    const keys = query.groupBy.map(({ expr, variable }) => {
      if (expr.type === 'var' && !variable) return { variable: expr.name, value: where.local.get(expr.name)?.name ?? "'undef'" };
      return { variable, value: evaluate(expr, variable ?? 'Key') };
    });
    const solution = `[${[...where.local.values()].map((e) => e.name).join(', ')}]`;
    // FOLD's argument is [Keys, Row]: the values of its ORDER BY and its
    // one or two expressions.
    const fold = (a) => `[[${a.orderBy.map((o) => evaluate(o.expr, 'Key')).join(', ')}], [${[a.argument, ...(a.value ? [a.value] : [])].map((e) => evaluate(e, 'Arg')).join(', ')}]]`;
    const args = aggregates.map((a) => (a.name === 'FOLD' ? fold(a) : a.argument === '*' ? (a.distinct ? solution : "'row'") : evaluate(a.argument, 'Arg')));
    const solutions = this.fresh('Solutions'), groups = this.fresh('Groups');
    for (const name of ['srl_member', 'srl_distinct', 'srl_length', 'srl_column']) this.need(name);
    outer.push(`findall_sorted([[${keys.map((k) => k.value).join(', ')}], [${args.join(', ')}]], ${conj(goals)}, ${solutions})`,
      `${query.groupBy.length ? 'sparql_groups' : 'sparql_group'}(${solutions}, ${groups})`);
    const local = new Map();
    const names = keys.map((k) => this.fresh(k.variable ?? 'Key'));
    const rows = this.fresh('Group');
    const level = [`srl_member([[${names.join(', ')}], ${rows}], ${groups})`];
    keys.forEach((k, i) => {
      if (k.variable) local.set(k.variable, entry(names[i], where.local.get(k.variable)?.state ?? 'maybe', false));
    });
    aggregates.forEach((a, i) => {
      const column = this.fresh('Values'), value = this.fresh('Aggregate');
      level.push(`srl_column(${rows}, ${i + 1}, ${column})`, `once(or(${branch(this.aggregate(a, column, value, i === 0))}, unify(${value}, 'undef')))`);
      local.set(`@_agg${i + 1}`, entry(value, 'maybe', false));
    });
    return { local, goals: level };
  }

  // An aggregate over a group's column of argument values, 'undef' for an
  // unbound argument or an error: COUNT counts the bound ones, SUM, AVG and
  // GROUP_CONCAT are errors with an unbound one, and MIN, MAX and SAMPLE
  // take the bound ones. The first aggregate's column is still sorted.
  aggregate(a, column, value, sorted) {
    if (a.name === 'FOLD') return this.fold(a, column, value);
    const goals = [];
    let values = column;
    const next = (goal) => {
      const name = this.fresh('Values');
      goals.push(goal(values, name));
      values = name;
    };
    if (a.name === 'COUNT' || ['MIN', 'MAX', 'SAMPLE'].includes(a.name)) {
      if (a.argument !== '*') next((from, to) => `sparql_bound(${from}, ${to})`);
    } else goals.push(`sparql_all_bound(${column})`);
    if (a.distinct) next((from, to) => sorted ? `sparql_unique(${from}, [], ${to})` : `srl_distinct(${from}, ${to})`);
    this.need('srl_aggregates');
    switch (a.name) {
      case 'COUNT':
        return [...goals, `srl_length(${values}, ${value})`];
      case 'SUM':
        return [...goals, `srl_sum(${values}, ${value})`];
      case 'AVG': {
        this.need('srl_div');
        const sum = this.fresh('Sum'), n = this.fresh('N');
        return [...goals, `srl_sum(${values}, ${sum})`, `srl_length(${values}, ${n})`,
          `or([eq(${n}, 0), unify(${value}, 0)], [gt(${n}, 0), srl_div(${sum}, ${n}, ${value})])`];
      }
      case 'MIN':
        return [...goals, `srl_min(${values}, ${value})`];
      case 'MAX':
        return [...goals, `srl_max(${values}, ${value})`];
      case 'SAMPLE':
        return [...goals, `unify(${values}, [${value}, ..._])`];
      case 'GROUP_CONCAT':
        this.need('srl_str');
        return [...goals, `sparql_concat(${values}, ${q(a.separator ?? ' ')}, ${value})`];
      default:
        throw new SparqlError(`unknown aggregate ${a.name}`);
    }
  }

  // FOLD: the rows of a group, ordered by its own ORDER BY or as found,
  // the distinct ones for DISTINCT, as a list or, with two expressions, a map.
  fold(a, column, value) {
    this.need('cdt_functions');
    this.need('srl_aggregates');
    const rows = this.fresh('Rows'), goals = [];
    if (a.orderBy.length) goals.push(`sparql_sort(${column}, [${a.orderBy.map((o) => (o.descending ? "'desc'" : "'asc'")).join(', ')}], ${rows})`);
    else goals.push(`sparql_rows(${column}, ${rows})`);
    let items = rows;
    if (a.distinct) {
      items = this.fresh('Rows');
      goals.push(`srl_distinct(${rows}, ${items})`);
    }
    return [...goals, `${a.value ? 'cdt_fold_map' : 'cdt_fold_list'}(${items}, ${value})`];
  }

  // UNFOLD(E AS ?v) and UNFOLD(E AS ?v, ?w): one solution per element of a
  // list or entry of a map, applied to the group's solutions so far.
  unfold(element, local, goals, view) {
    for (const v of element.variables) {
      if (local.has(v)) throw new SparqlError(`UNFOLD(... AS ?${v}): ?${v} is already in scope`);
    }
    this.need('cdt_functions');
    const { goals: g, value } = this.expression(element.expr, view);
    const x = this.fresh('Unfolded');
    const names = element.variables.map((v) => this.fresh(v));
    goals.push(`once(or(${branch([...g, `unify(${x}, ${value})`])}, unify(${x}, 'undef')))`, `cdt_unfold(${[x, ...names].join(', ')})`);
    element.variables.forEach((v, k) => local.set(v, { ...entry(names[k], 'maybe', false), assigned: true }));
  }

  // CONSTRUCT: each solution, with a fresh blank node per template blank
  // node, and each template triple whose variables it binds.
  construct(query, ctx) {
    const select = this.select({ ...query, projection: null }, ctx);
    const vars = [...select.bindings.keys()];
    const names = new Map(vars.map((v) => [v, this.fresh(v)]));
    const blanks = new Map();
    const blank = (label) => {
      if (!blanks.has(label)) blanks.set(label, this.fresh(`Blank_${label}`));
      return blanks.get(label);
    };
    for (const t of query.template) for (const x of [t.s, t.p, t.o]) collectBlanks(x, blank);
    // A pre-bound value is part of the solution, so a blank node is fresh for each.
    const values = `[${[...names.values()].join(', ')}]`, prebound = [...this.prebound.values()].map((e) => e.name);
    const solution = `${this.prefix}_solution(${prebound.length ? `[${[...names.values(), ...prebound].join(', ')}]` : values}, [${[...blanks.values()].join(', ')}])`;
    this.need('srl_member');
    const rules = [`implies([${[...this.premise, ...select.goals, `srl_member(${values}, ${select.rows})`].join(', ')}], ${solution})`];
    for (const t of query.template) {
      const guards = [];
      let complete = true;
      const term = (x) => {
        if (x.type === 'var') {
          const e = select.bindings.get(x.value);
          if (!e && this.prebound.has(x.value)) return this.prebound.get(x.value).name;
          if (!e) complete = false;
          else if (e.state === 'maybe') guards.push(`not_identical(${names.get(x.value)}, 'undef')`);
          return names.get(x.value) ?? "'undef'";
        }
        if (x.type === 'blank') return blank(x.value);
        if (x.type === 'triple') return `triple(${term(x.s)}, ${term(x.p)}, ${term(x.o)})`;
        return this.terms.term(x);
      };
      const [s, p, o] = [term(t.s), term(t.p), term(t.o)];
      if (!complete) continue;
      if (t.s.type === 'var') guards.push(`sparql_subject(${s})`);
      if (t.p.type === 'var') guards.push(`sparql_predicate(${p})`);
      rules.push(`implies([${[solution, ...guards].join(', ')}], ${this.tripleHead ? this.tripleHead(s, p, o) : `sparql_triple(${s}, ${p}, ${o})`})`);
    }
    if (!this.tripleHead) rules.push('query(sparql_triple(S, P, O))');
    return rules;
  }

  // DESCRIBE: the triples of the default graph about each resource named
  // or bound to a named variable, and, as a concise bounded description,
  // those about the blank nodes they reach.
  describe(query, ctx) {
    const vars = query.describe === '*' ? null : query.describe.filter((t) => t.type === 'var').map((t) => t.value);
    const select = this.select({ ...query, projection: vars?.map((variable) => ({ variable, expr: null })) ?? null }, ctx);
    const names = select.names.map((v) => this.fresh(v));
    this.need('srl_member');
    const rules = [];
    if (names.length) {
      const value = this.fresh('R');
      rules.push(`implies([${[...select.goals, `srl_member([${names.join(', ')}], ${select.rows})`, `srl_member(${value}, [${names.join(', ')}])`,
        `not_identical(${value}, 'undef')`].join(', ')}], sparql_described(${value}))`);
    }
    for (const t of query.describe === '*' ? [] : query.describe.filter((t) => t.type !== 'var')) rules.push(`fact(sparql_described(${this.terms.term(t)}))`);
    rules.push(`implies([sparql_described(R), rdf(R, P, O, ${q(DEFAULT_GRAPH)})], sparql_triple(R, P, O))`,
      `implies([sparql_triple(_, _, B), or(unify(B, bnode(_, _)), unify(B, skolem(_, _, _)))], sparql_described(B))`,
      'query(sparql_triple(S, P, O))');
    return rules;
  }

  // A group graph pattern, evaluated on its own and joined with the
  // bindings ctx.shared holds. Returns its goals and its bindings. Only its
  // own triple patterns take the values of given.seeds.
  group(group, given) {
    const ctx = { ...given, seeds: null };
    const local = new Map();
    const goals = [];
    const filters = [];
    const patterns = [];
    const monotone = () => ({ ...ctx, shared: new Map([...ctx.shared, ...local]), seeShared: false });
    for (const [index, element] of group.elements.entries()) {
      switch (element.type) {
        case 'triple':
        case 'path':
          patterns.push(...(element.type === 'triple' ? [element.triple]
            : plainPath(element.triple.p) ? this.path(element.triple.s, element.triple.p, element.triple.o) : [{ ...element.triple, closure: true }]));
          // Filters apply to the whole group, so patterns go on after them.
          if (!['triple', 'path', 'filter'].includes(group.elements[index + 1]?.type)) this.patterns(patterns.splice(0), local, given, goals);
          break;
        case 'filter':
          filters.push(element.expr);
          if (!['triple', 'path', 'filter'].includes(group.elements[index + 1]?.type)) this.patterns(patterns.splice(0), local, given, goals);
          break;
        case 'bind':
          if (local.has(element.variable)) throw new SparqlError(`BIND(... AS ?${element.variable}): ?${element.variable} is already in scope`);
          this.assign(element.expr, element.variable, local, goals, this.view(local, ctx, false));
          break;
        case 'values':
          this.values(element, local, goals);
          break;
        case 'unfold':
          this.unfold(element, local, goals, this.view(local, ctx, false));
          break;
        case 'group': {
          // A subquery in braces of its own is joined as a subquery.
          const [only, ...others] = element.group.elements;
          if (only?.type === 'subselect' && !others.length) {
            this.subquery(only.query, local, ctx, goals);
            break;
          }
          const child = this.group(element.group, monotone());
          goals.push(...child.goals);
          this.absorb(child.local, local, goals);
          break;
        }
        case 'union':
          this.union(element, local, monotone(), goals);
          break;
        case 'optional':
          this.optional(element, local, ctx, goals);
          break;
        case 'minus':
          this.minus(element, local, ctx, goals);
          break;
        case 'graph':
          this.graphPattern(element, local, ctx, goals, monotone);
          break;
        case 'subselect':
          this.subquery(element.query, local, ctx, goals);
          break;
        case 'service':
          this.servicePattern(element, local, goals, group.elements.slice(0, index));
          break;
        default:
          throw new SparqlError(`unsupported graph pattern ${element.type}`);
      }
    }
    // An OPTIONAL's filters see the solution it extends, joined first.
    if (ctx.seeShared) this.joinShared(local, ctx, goals);
    for (const expr of filters) {
      const { goals: g, value } = this.expression(expr, this.view(local, ctx, ctx.seeShared));
      this.need('srl_ebv');
      goals.push(...g, `srl_true(${value})`);
    }
    if (!ctx.seeShared) this.joinShared(local, ctx, goals);
    return { goals, local };
  }

  // Join what a group bound with the values its enclosing groups share.
  joinShared(local, ctx, goals) {
    for (const [v, e] of local) {
      const outer = ctx.shared.get(v);
      if (!outer || e.joined) continue;
      const name = this.fresh(v);
      goals.push(`sparql_join(${outer.name}, ${e.name}, ${name})`);
      local.set(v, entry(name, outer.state === 'certain' || e.state === 'certain' ? 'certain' : 'maybe', true));
    }
  }

  // A variable of a triple pattern: certainly bound after it.
  bindVar(v, local, ctx, post) {
    const known = local.get(v);
    const outer = known ? null : ctx.shared.get(v) ?? ctx.constants.get(v) ?? ctx.seeds?.get(v);
    const e = known ?? outer;
    if (e?.state === 'certain') {
      if (!known) local.set(v, entry(e.name, 'certain', true));
      return e.name;
    }
    const name = this.fresh(v.startsWith('@') ? `B${v.slice(3)}` : v);
    if (e) post.push(`sparql_compatible(${e.name}, ${name})`);
    local.set(v, entry(name, 'certain', known ? known.joined : Boolean(outer)));
    return name;
  }

  // The text of a term of a triple pattern, its variables bound in local.
  patternTerm(x, local, ctx, post) {
    if (x.type === 'var') return this.bindVar(x.value, local, ctx, post);
    if (x.type === 'triple') return `triple(${[x.s, x.p, x.o].map((part) => this.patternTerm(part, local, ctx, post)).join(', ')})`;
    return this.terms.term(x);
  }

  // Triple patterns joined in the order written, except that one which names
  // a variable with a value goes before those that name none: it is looked
  // up by that value, where the others would range over all their triples.
  patterns(triples, local, ctx, goals) {
    const written = new Set();
    for (const t of triples) for (const x of [t.s, t.p, t.o]) termVariables(x, written);
    const introduced = [...written].filter((v) => !local.has(v));
    const bound = (v) => (local.get(v) ?? ctx.shared.get(v) ?? ctx.constants.get(v) ?? ctx.seeds?.get(v))?.state === 'certain';
    const rest = [...triples];
    while (rest.length) {
      const linked = rest.findIndex((t) => [...[t.s, t.p, t.o].reduce((found, x) => termVariables(x, found), new Set())].some(bound));
      const [t] = rest.splice(Math.max(0, linked), 1);
      if (t.closure) this.pathPattern(t, local, ctx, goals);
      else this.triple(t, local, ctx, goals);
    }
    // SELECT * names the variables in the order written.
    for (const v of introduced) {
      const e = local.get(v);
      local.delete(v);
      if (e) local.set(v, e);
    }
  }

  triple(t, local, ctx, goals) {
    const post = [], term = (x) => this.patternTerm(x, local, ctx, post);
    goals.push(`rdf(${term(t.s)}, ${term(t.p)}, ${term(t.o)}, ${ctx.graph.text})`, ...post);
  }

  // A property path of sequences and inverses as triple patterns, joined
  // by variables of their own.
  path(s, path, o) {
    if (path.type !== 'path') return [{ s, p: path, o }];
    if (path.kind === 'inverse') return this.path(o, path.path, s);
    if (path.kind === 'sequence') {
      const triples = [];
      let from = s;
      path.parts.forEach((part, k) => {
        const to = k === path.parts.length - 1 ? o : { type: 'var', value: `@_path${++this.count}` };
        triples.push(...this.path(from, part, to));
        from = to;
      });
      return triples;
    }
    throw new SparqlError(`the property path ${path.kind} is not a sequence`);
  }

  // A triple pattern with another property path: its ends bound as a
  // triple pattern binds them, and the path's goals between them. The path
  // is evaluated on its own, as the SPARQL algebra joins it: a zero-length
  // path takes a term as its own other end only where the query names it.
  pathPattern(t, local, ctx, goals) {
    const [sBound, oBound] = [t.s.type !== 'var', t.o.type !== 'var'];
    const post = [], term = (x) => this.patternTerm(x, local, ctx, post);
    const s = term(t.s), o = term(t.o);
    goals.push(...this.pathGoals(t.p, s, o, ctx.graph.text, sBound, oBound), ...post);
  }

  // The goals of a path from s to o in graph g; sBound and oBound say
  // whether s and o are terms the query names. Sequences and
  // alternatives keep SPARQL's duplicates; *, + and ? hold for distinct
  // pairs, which forward closure rules give, cycles included.
  pathGoals(path, s, o, g, sBound, oBound) {
    if (path.type === 'iri') return [`rdf(${s}, ${this.terms.term(path)}, ${o}, ${g})`];
    switch (path.kind) {
      case 'inverse':
        return this.pathGoals(path.path, o, s, g, oBound, sBound);
      case 'sequence': {
        const goals = [];
        let from = s;
        path.parts.forEach((part, k) => {
          const last = k === path.parts.length - 1;
          const to = last ? o : this.fresh('Step');
          goals.push(...this.pathGoals(part, from, to, g, k === 0 && sBound, last && oBound));
          from = to;
        });
        return goals;
      }
      case 'alternative':
        return [path.parts.map((part) => branch(this.pathGoals(part, s, o, g, sBound, oBound))).reduceRight((rest, first) => `or(${first}, ${rest})`)];
      case 'negated': {
        const p = this.fresh('P');
        const side = (inverse) => {
          const members = path.members.filter((m) => m.inverse === inverse);
          return [inverse ? `rdf(${o}, ${p}, ${s}, ${g})` : `rdf(${s}, ${p}, ${o}, ${g})`,
            ...members.map((m) => `not_identical(${p}, iri(${q(m.iri)}))`)];
        };
        const forward = path.members.some((m) => !m.inverse) || !path.members.length;
        const inverse = path.members.some((m) => m.inverse);
        if (forward && inverse) return [`or(${branch(side(false))}, ${branch(side(true))})`];
        return side(inverse);
      }
      case 'oneOrMore':
        return [`${this.closure(path.path, true, s, o)}(${g}, ${s}, ${o})`];
      case 'zeroOrMore':
      case 'zeroOrOne': {
        const name = this.closure(path.path, path.kind === 'zeroOrMore', s, o);
        return [`or(${branch(this.zeroPath(s, o, g, sBound, oBound))}, ${branch([`${name}(${g}, ${s}, ${o})`, `not_identical(${s}, ${o})`])})`];
      }
      default:
        throw new SparqlError(`unsupported property path ${path.kind}`);
    }
  }

  // A zero-length path: a bound end is its own other end, in the graph or
  // not; two unbound ends range over the graph's nodes.
  zeroPath(s, o, g, sBound, oBound) {
    if (sBound || oBound) return [sBound ? `unify(${o}, ${s})` : `unify(${s}, ${o})`];
    if (!this.nodes) {
      this.nodes = true;
      this.helpers.push(`implies(rdf(S, P, O, G), [${this.prefix}_node(G, S), ${this.prefix}_node(G, O)])`);
    }
    return [`${this.prefix}_node(${g}, ${s})`, `unify(${o}, ${s})`];
  }

  // The predicate of a path's distinct steps, sparql_path_N(G, X, Y), or
  // with closed, of one step or more. When s or o is an IRI, only the steps
  // from s, or else to o, are followed, not those between all nodes.
  closure(path, closed, s, o) {
    this.closures ??= new Map();
    const from = closed && s.startsWith('iri(') ? s : null, to = closed && !from && o.startsWith('iri(') ? o : null;
    const key = JSON.stringify([closed, from, to, path]);
    if (this.closures.has(key)) return this.closures.get(key);
    const name = `${this.prefix}_path_${this.closures.size + 1}`;
    this.closures.set(key, name);
    const [g, x, y, z] = [this.fresh('G'), from ?? this.fresh('X'), to ?? this.fresh('Y'), this.fresh('Z')];
    this.helpers.push(`implies(${conj(this.pathGoals(path, x, y, g, false, false))}, ${name}(${g}, ${x}, ${y}))`);
    if (to) this.helpers.push(`implies(${conj([`${name}(${g}, ${x}, ${y})`, ...this.pathGoals(path, z, x, g, false, false)])}, ${name}(${g}, ${z}, ${y}))`);
    else if (closed) this.helpers.push(`implies(${conj([`${name}(${g}, ${x}, ${y})`, ...this.pathGoals(path, y, z, g, false, false)])}, ${name}(${g}, ${x}, ${z}))`);
    return name;
  }

  // BIND and SELECT expressions: the value, or unbound for an error.
  assign(expr, variable, local, goals, view) {
    const { goals: g, value } = this.expression(expr, view);
    const name = this.fresh(variable);
    goals.push(`once(or(${branch([...g, `unify(${name}, ${value})`])}, unify(${name}, 'undef')))`);
    local.set(variable, { ...entry(name, 'maybe', false), assigned: true });
  }

  // Bind v to a column of inline rows, joined with the value it has already.
  joinColumn(v, column, state, local, goals) {
    const known = local.get(v);
    if (!known) return void local.set(v, entry(column, state, false));
    const name = this.fresh(v);
    goals.push(`sparql_join(${known.name}, ${column}, ${name})`);
    local.set(v, entry(name, known.state === 'certain' || state === 'certain' ? 'certain' : 'maybe', known.joined));
  }

  values(element, local, goals) {
    this.need('srl_member');
    const names = element.variables.map((v) => this.fresh(v));
    const rows = element.rows.map((row) => `[${row.map((t) => (t === null ? "'undef'" : t.written ?? this.terms.term(t))).join(', ')}]`);
    goals.push(`srl_member([${names.join(', ')}], [${rows.join(', ')}])`);
    element.variables.forEach((v, k) => {
      const state = element.rows.every((row) => row[k] !== null) ? 'certain' : 'maybe';
      this.joinColumn(v, names[k], state, local, goals);
    });
  }

  // SERVICE: the endpoint's answer to the group, a SELECT * query, joined
  // as inline data. service(endpoint, query) gives the text of its SPARQL
  // JSON results; with SILENT, a failure is one solution binding nothing.
  // SERVICE ?v asks each IRI the patterns before it in its group bind ?v to,
  // found by evaluating them first, and joins each answer with ?v as that
  // endpoint, so the program establishes which endpoint gave which row.
  servicePattern(element, local, goals, before) {
    if (!this.service) throw new SparqlUnsupported('SERVICE needs a way to query its endpoint');
    const variable = element.term.type === 'var' ? element.term.value : null;
    let endpoints = [element.term.value];
    if (variable) {
      if (!before.length) throw new SparqlError(`SERVICE ?${variable}: no pattern before it in its group binds ?${variable}`);
      const select = { form: 'select', distinct: true, reduced: false, projection: [{ variable, expr: null }], template: null, describe: null,
        dataset: [], where: { type: 'group', elements: before }, groupBy: [], having: [], orderBy: [], limit: null, offset: null, values: null,
        prefixes: {}, baseIRI: this.base };
      endpoints = this.column(select).filter((t) => t instanceof Struct && t.name === 'iri').map((t) => t.args[0]);
    }
    const names = variable ? [variable] : [];
    const answers = [];
    for (const endpoint of endpoints) {
      try {
        answers.push({ endpoint, ...readSparqlResults(this.service(endpoint, element.query), `service:${endpoint}#${++this.count}`) });
      } catch (error) {
        if (!element.silent) throw error instanceof EyemindError ? error : new SparqlError(`SERVICE <${endpoint}>: ${error.message}`);
        // One solution binding nothing, or only the endpoint.
        answers.push({ endpoint, names: [], rows: [[]] });
      }
      for (const name of answers.at(-1).names) if (!names.includes(name)) names.push(name);
    }
    const rows = answers.flatMap(({ endpoint, names: given, rows: found }) => found.map((row) => names.map((name) => {
      if (name === variable) return { written: write(new Struct('iri', [endpoint])) };
      const k = given.indexOf(name);
      return k < 0 || row[k] === 'undef' ? null : { written: write(row[k]) };
    })));
    this.values({ variables: names, rows }, local, goals);
  }

  // A subquery is evaluated on its own and joined as its rows: only its
  // projected variables are seen outside it.
  subquery(query, local, ctx, goals) {
    if (query.form !== 'select') throw new SparqlError('a subquery is a SELECT query');
    const select = this.select({ ...query, dataset: [] }, { shared: new Map(), constants: new Map(this.prebound), graph: ctx.graph, seeShared: false });
    this.need('srl_member');
    const states = select.names.map((v) => select.bindings.get(v)?.state ?? 'maybe');
    let names;
    if (this.standalone && !ctx.graph.variable) {
      // Rules of its own find the rows once, not again for each solution of
      // the patterns before it, and state each, with its number since rows
      // can repeat: a value bound on both sides then selects them by index.
      const name = `${this.prefix}_subquery_${++this.count}`, number = this.fresh('N');
      const columns = select.names.map((v) => this.fresh(v));
      this.helpers.push(`implies(${conj(select.goals)}, ${name}(${select.rows}))`,
        `implies([${name}(${select.rows}), sparql_row(${select.rows}, 1, ${number}, [${columns.join(', ')}])], ${name}_row(${[number, ...columns].join(', ')}))`);
      names = select.names.map((v, k) => (states[k] === 'certain' && local.get(v)?.state === 'certain' ? local.get(v).name : this.fresh(v)));
      goals.push(`${name}_row(${[this.fresh('N'), ...names].join(', ')})`);
    } else {
      names = select.names.map((v) => this.fresh(v));
      goals.push(...select.goals, `srl_member([${names.join(', ')}], ${select.rows})`);
    }
    select.names.forEach((v, k) => {
      if (local.get(v)?.name !== names[k]) this.joinColumn(v, names[k], states[k], local, goals);
    });
  }

  // Take a joined child's bindings into its group.
  absorb(childLocal, local, goals) {
    for (const [v, c] of childLocal) {
      const known = local.get(v);
      if (!known) local.set(v, c);
      else if (c.joined) local.set(v, entry(c.name, c.state === 'certain' || known.state === 'certain' ? 'certain' : 'maybe', known.joined));
      else {
        const name = this.fresh(v);
        goals.push(`sparql_join(${known.name}, ${c.name}, ${name})`);
        local.set(v, entry(name, c.state === 'certain' || known.state === 'certain' ? 'certain' : 'maybe', known.joined));
      }
    }
  }

  union(element, local, ctx, goals) {
    const branches = element.branches.map((b) => this.group(b, ctx));
    const vars = [...new Set(branches.flatMap((b) => [...b.local.keys()]))];
    const out = new Map(vars.map((v) => [v, entry(this.fresh(v),
      branches.every((b) => b.local.get(v)?.state === 'certain') ? 'certain' : 'maybe',
      branches.every((b) => b.local.get(v)?.joined))]));
    const alternatives = branches.map((b) => [...b.goals, ...vars.map((v) => `unify(${out.get(v).name}, ${b.local.get(v)?.name ?? "'undef'"})`)]);
    goals.push(alternatives.map(branch).reduceRight((rest, first) => `or(${first}, ${rest})`));
    this.absorb(out, local, goals);
  }

  // The variables a helper's goals may name from outside: those of the
  // group so far, the substituted ones and a graph variable.
  outerNames(local, ctx) {
    const names = [...local.values(), ...ctx.constants.values()].map((e) => e.name);
    if (ctx.graph.variable) names.push(ctx.graph.variable);
    return [...new Set(names)];
  }

  optional(element, local, ctx, goals) {
    const child = this.group(element.group, { ...ctx, shared: new Map(local), seeShared: true });
    const args = this.outerNames(local, ctx);
    const call = this.helper(args, child.goals);
    const vars = [...child.local.keys()];
    const out = new Map(vars.map((v) => [v, this.fresh(v)]));
    const matched = [...child.goals, ...vars.map((v) => `unify(${out.get(v)}, ${child.local.get(v).name})`)];
    const unmatched = [`not(${call})`, ...vars.map((v) => `unify(${out.get(v)}, ${local.get(v)?.name ?? "'undef'"})`)];
    goals.push(`or(${branch(matched)}, ${branch(unmatched)})`);
    for (const v of vars) {
      const known = local.get(v);
      local.set(v, entry(out.get(v), known?.state === 'certain' ? 'certain' : 'maybe', known ? known.joined : false));
    }
  }

  minus(element, local, ctx, goals) {
    // Its triple patterns take the certainly bound values they share: only
    // solutions with those values are compatible. The rest of the group does
    // not see them, since a FILTER in MINUS has no access to outer variables.
    const seeds = new Map([...local].filter(([, e]) => e.state === 'certain'));
    const child = this.group(element.group, { shared: new Map(), constants: new Map(), seeds, graph: ctx.graph, seeShared: false });
    const shared = [...child.local.keys()].filter((v) => local.has(v));
    if (!shared.length) return;
    const body = [...child.goals, ...shared.filter((v) => local.get(v).name !== child.local.get(v).name)
      .map((v) => `sparql_compatible(${local.get(v).name}, ${child.local.get(v).name})`)];
    if (!shared.some((v) => local.get(v).state === 'certain' && child.local.get(v).state === 'certain')) {
      body.push(shared.map((v) => `[not_identical(${local.get(v).name}, 'undef'), not_identical(${child.local.get(v).name}, 'undef')]`)
        .reduceRight((rest, first) => `or(${first}, ${rest})`));
    }
    const args = [...new Set([...shared.map((v) => local.get(v).name), ...(ctx.graph.variable ? [ctx.graph.variable] : [])])];
    goals.push(`not(${this.helper(args, body)})`);
  }

  graphPattern(element, local, ctx, goals, monotone) {
    let graph;
    if (element.term.type === 'var') {
      const post = [];
      const name = this.bindVar(element.term.value, local, ctx, post);
      goals.push(`sparql_graph(${name})`, ...post);
      graph = { text: name, variable: name };
    } else {
      graph = { text: this.terms.term(element.term), variable: null };
      goals.push(`sparql_graph(${graph.text})`);
    }
    const child = this.group(element.group, { ...monotone(), graph });
    goals.push(...child.goals);
    this.absorb(child.local, local, goals);
  }

  // What an expression sees: the group's bindings, an OPTIONAL's filter
  // also those it extends, and the values EXISTS substitutes.
  view(local, ctx, seeShared) {
    const lookup = (v) => local.get(v) ?? (seeShared ? ctx.shared.get(v) : undefined) ?? ctx.constants.get(v);
    const visible = () => new Map([...ctx.constants, ...(seeShared ? ctx.shared : []), ...local]);
    return {
      lookup,
      visible,
      graph: ctx.graph,
      name: (v) => lookup(v)?.name ?? this.fresh(v),
      allBound: () => new Set(visible().keys()),
    };
  }

  expression(expr, scope) {
    if (expr.type === 'var') {
      const e = scope.lookup(expr.name);
      // An unbound variable is an error.
      if (!e) return { goals: ["'fail'"], value: this.fresh('Unbound') };
      return { goals: e.state === 'maybe' ? [`not_identical(${e.name}, 'undef')`] : [], value: e.name };
    }
    if (expr.type === 'exists') {
      const constants = scope.visible();
      const child = this.group(expr.group, { shared: new Map(), constants, graph: scope.graph, seeShared: false });
      const call = this.helper(this.outerNames(new Map(), { constants, graph: scope.graph }), child.goals);
      const value = this.fresh('R');
      const [yes, no] = expr.negated ? [FALSE, TRUE] : [TRUE, FALSE];
      return { goals: [`once(or([${call}, unify(${value}, ${yes})], unify(${value}, ${no})))`], value };
    }
    if (expr.type === 'aggregate') throw new SparqlError('an aggregate is allowed only in SELECT, HAVING and ORDER BY');
    if (expr.type === 'call' && this.functions.has(expr.name)) {
      const args = expr.args.map((a) => this.expression(a, scope));
      const value = this.fresh('R');
      return { goals: [...args.flatMap((a) => a.goals), ...this.functions.get(expr.name)(args.map((a) => a.value), value)], value };
    }
    if (expr.type === 'call') {
      const name = String(expr.name).toUpperCase();
      if (name === 'BOUND') {
        if (expr.args.length !== 1 || expr.args[0].type !== 'var') throw new SparqlError('BOUND takes one variable');
        const e = scope.lookup(expr.args[0].name);
        if (!e) return { goals: [], value: FALSE };
        if (e.state === 'certain') return { goals: [], value: TRUE };
        const value = this.fresh('R');
        return { goals: [`or([identical(${e.name}, 'undef'), unify(${value}, ${FALSE})], [not_identical(${e.name}, 'undef'), unify(${value}, ${TRUE})])`], value };
      }
      if (name === 'COALESCE') {
        const value = this.fresh('R');
        if (!expr.args.length) return { goals: ["'fail'"], value };
        const options = expr.args.map((a) => {
          const { goals: g, value: v } = this.expression(a, scope);
          return branch([...g, `unify(${value}, ${v})`]);
        });
        return { goals: [`once(${options.reduceRight((rest, first) => `or(${first}, ${rest})`)})`], value };
      }
      // The hash functions take a simple literal or an xsd:string.
      if (['MD5', 'SHA1', 'SHA256', 'SHA384', 'SHA512'].includes(name)) {
        if (expr.args.length !== 1) throw new SparqlError(`${name} takes one argument`);
        const { goals: g, value: v } = this.expression(expr.args[0], scope);
        const text = this.fresh('Text'), hex = this.fresh('Hex'), value = this.fresh('R');
        return { goals: [...g, `unify(${v}, literal(${text}, datatype(${q(`${XSD}string`)})))`, `digest(${q(name.toLowerCase())}, ${text}, ${hex})`,
          `unify(${value}, literal(${hex}, datatype(${q(`${XSD}string`)})))`], value };
      }
      // RAND draws from the captured execution seed, by call site and
      // solution, as UUID does, so a proof checks again.
      if (name === 'RAND') {
        if (expr.args.length) throw new SparqlError('RAND takes no arguments');
        this.need('srl_uuid');
        const solution = [...scope.allBound()].filter((x) => !scope.lookup(x).assigned).sort().map((x) => scope.name(x));
        const [seed, text, hex, digits, lexical, value] = ['Seed', 'Text', 'Hex', 'Digits', 'Lexical', 'R'].map((h) => this.fresh(h));
        return { goals: [`srl_execution(_, ${seed})`, `term_text([${seed}, 'rand', ${++this.count}, [${solution.join(', ')}]], ${text})`,
          `digest('sha256', ${text}, ${hex})`, `regex_replace('[a-f]', ${hex}, '', ${digits})`, `atom_concat('0.', ${digits}, ${lexical})`,
          `unify(${value}, literal(${lexical}, datatype(${q(`${XSD}double`)})))`], value };
      }
      // A constant relative IRI is resolved against the query's base.
      const [arg] = expr.args;
      if ((name === 'IRI' || name === 'URI') && expr.args.length === 1 && arg.type === 'literal' && typeof arg.value === 'string' && this.base &&
          !/^[A-Za-z][A-Za-z0-9+.-]*:/.test(arg.value)) {
        return { goals: [], value: `iri(${q(new URL(arg.value, this.base).href)})` };
      }
      // The flags of REGEX and REPLACE, when they and the pattern are
      // constant, become part of the pattern: i, s and m as inline
      // modifiers, x by leaving out whitespace outside character classes,
      // and q by escaping every metacharacter.
      const flagged = (name === 'REGEX' && expr.args.length === 3) || (name === 'REPLACE' && expr.args.length === 4);
      const [, pattern] = expr.args, flags = expr.args.at(-1);
      if (flagged && pattern.type === 'literal' && typeof pattern.value === 'string' && flags.type === 'literal' && typeof flags.value === 'string') {
        if (!/^[smixq]*$/.test(flags.value)) return { goals: ["'fail'"], value: this.fresh('R') };
        let source = pattern.value;
        if (flags.value.includes('q')) source = source.replace(/[\\^$.|?*+()[\]{}]/g, '\\$&');
        else if (flags.value.includes('x')) source = source.replace(/\[(?:\\.|[^\]])*\]|\\.|\s+/g, (m) => (/^\s+$/.test(m) ? '' : m));
        const modifiers = [...'ism'].filter((f) => flags.value.includes(f)).join('');
        if (modifiers) source = `(?${modifiers}:${source})`;
        return super.expression({ ...expr, args: [expr.args[0], { type: 'literal', value: source }, ...expr.args.slice(2, -1)] }, scope);
      }
      // TRIPLE makes a triple term only of an IRI or blank node subject and
      // an IRI predicate.
      if (name === 'TRIPLE' && expr.args.length === 3) {
        const [subject, predicate, object] = expr.args.map((a) => this.expression(a, scope));
        const value = this.fresh('R');
        return { goals: [...subject.goals, ...predicate.goals, ...object.goals, `sparql_subject(${subject.value})`, `sparql_predicate(${predicate.value})`,
          `unify(${value}, triple(${subject.value}, ${predicate.value}, ${object.value}))`], value };
      }
      // BNODE(str) is one blank node for one string in one solution.
      if (name === 'BNODE' && expr.args.length === 1) {
        const { goals: g, value: v } = this.expression(arg, scope);
        // The solution is that of the pattern, not of what expressions add.
        const solution = [...scope.allBound()].filter((x) => !scope.lookup(x).assigned).sort().map((x) => scope.name(x));
        const text = this.fresh('Text'), value = this.fresh('R');
        return { goals: [...g, `term_text(['bnode', ${v}, [${solution.join(', ')}]], ${text})`, `unify(${value}, bnode(${q(this.blankScope ?? 'sparql')}, ${text}))`], value };
      }
    }
    return super.expression(expr, scope);
  }
}

// An expression with each aggregate replaced by what replace gives for it;
// EXISTS patterns are their own scope.
function replaceAggregates(expr, replace) {
  if (!expr || typeof expr !== 'object') return expr;
  switch (expr.type) {
    case 'aggregate': return replace(expr);
    case 'unary': return { ...expr, expr: replaceAggregates(expr.expr, replace) };
    case 'binary': return { ...expr, left: replaceAggregates(expr.left, replace), right: replaceAggregates(expr.right, replace) };
    case 'list': return { ...expr, items: expr.items.map((item) => replaceAggregates(item, replace)) };
    case 'call': return { ...expr, args: expr.args.map((arg) => replaceAggregates(arg, replace)) };
    default: return expr;
  }
}

// The variables an expression names outside its EXISTS patterns.
function expressionVariables(expr, out = new Set()) {
  if (!expr || typeof expr !== 'object') return out;
  if (expr.type === 'var') out.add(expr.name);
  else if (expr.type === 'unary') expressionVariables(expr.expr, out);
  else if (expr.type === 'binary') [expr.left, expr.right].forEach((e) => expressionVariables(e, out));
  else if (expr.type === 'list') expr.items.forEach((e) => expressionVariables(e, out));
  else if (expr.type === 'call') expr.args.forEach((e) => expressionVariables(e, out));
  return out;
}

// A path of IRIs, sequences and inverses only: triple patterns.
const plainPath = (path) => path.type !== 'path' || (['inverse', 'sequence'].includes(path.kind) && (path.kind === 'inverse' ? plainPath(path.path) : path.parts.every(plainPath)));

// The variables of a term of a triple pattern, inside triple terms too.
function termVariables(x, found) {
  if (x.type === 'var') found.add(x.value);
  else if (x.type === 'triple') for (const part of [x.s, x.p, x.o]) termVariables(part, found);
  return found;
}

function collectBlanks(t, blank) {
  if (t.type === 'blank') blank(t.value);
  else if (t.type === 'triple') [t.s, t.p, t.o].forEach((x) => collectBlanks(x, blank));
}

// The answer of a compiled query in a run's conclusions: { form, names,
// rows } for SELECT, { form, boolean } for ASK, { form, quads } for CONSTRUCT
// and DESCRIBE.
export function sparqlResult(query, result) {
  const terms = (result.conclusions?.every((t) => isGround(t)) ? result.conclusions : result.answers.map((a) => readTerms(a)[0][0]))
    .filter((t) => t instanceof Struct);
  const list = (t) => properListItems(t) ?? [];
  if (query.form === 'ask') {
    const answer = terms.find((t) => t.name === 'sparql_ask');
    return { form: 'ask', boolean: answer?.args[0] === 'true' };
  }
  if (query.form === 'construct' || query.form === 'describe') {
    return { form: 'construct', quads: terms.filter((t) => t.name === 'sparql_triple' && t.args.length === 3).map((t) => [...t.args, DEFAULT_GRAPH]) };
  }
  const answer = terms.find((t) => t.name === 'sparql_select');
  if (!answer) return { form: 'select', names: (query.projection ?? []).map((p) => p.variable), rows: [] };
  return { form: 'select', names: list(answer.args[0]).map(String), rows: list(answer.args[1]).map(list) };
}

export const RESULT_FORMATS = ['sparql-json', 'sparql-xml', 'csv', 'tsv'];

// A query's answer in an output format; 'sparql' is the query form's own:
// SPARQL JSON results for SELECT and ASK, Turtle for CONSTRUCT and DESCRIBE.
export function writeSparql(query, result, { format = 'sparql', prefixes = {}, blankNodePrefix = '' } = {}) {
  const answer = sparqlResult(query, result);
  if (answer.form === 'construct') {
    if (RESULT_FORMATS.includes(format)) throw new EyemindError(`a ${query.form.toUpperCase()} query writes RDF, not ${format}`);
    return writeRdf(answer.quads, { format: format === 'sparql' ? 'turtle' : format, prefixes, blankNodePrefix });
  }
  if (format === 'sparql') format = 'sparql-json';
  if (answer.form === 'ask') return writeBoolean(answer.boolean, format);
  if (!RESULT_FORMATS.includes(format)) throw new EyemindError(`a SELECT query writes ${RESULT_FORMATS.join(', ')}, not ${format}`);
  const values = neutralTerms(answer.rows.flat().filter((t) => t !== 'undef'), blankNodePrefix);
  let k = 0;
  const rows = answer.rows.map((row) => row.map((t) => (t === 'undef' ? null : values[k++])));
  return writeRows(answer.names, rows, format);
}

function writeBoolean(value, format) {
  if (format === 'sparql-json') return `${JSON.stringify({ head: {}, boolean: value }, null, 2)}\n`;
  if (format === 'sparql-xml') return `<?xml version="1.0"?>\n<sparql xmlns="http://www.w3.org/2005/sparql-results#">\n  <head/>\n  <boolean>${value}</boolean>\n</sparql>\n`;
  throw new EyemindError(`an ASK query writes sparql-json or sparql-xml, not ${format}`);
}

// SPARQL JSON results, as an endpoint answers SERVICE: { names, rows }, each
// row a term or 'undef' per name, blank nodes of scope.
export function readSparqlResults(text, scope) {
  let json;
  try {
    json = JSON.parse(text);
  } catch (error) {
    throw new SparqlError(`SPARQL results are not JSON: ${error.message}`);
  }
  const names = json?.head?.vars, bindings = json?.results?.bindings;
  if (!Array.isArray(names) || !Array.isArray(bindings)) throw new SparqlError('SPARQL JSON results need head.vars and results.bindings');
  const neutral = (b) => {
    if (b.type === 'uri') return { termType: 'iri', value: b.value };
    if (b.type === 'bnode') return { termType: 'blank', value: b.value };
    if (b.type === 'triple') return { termType: 'triple', subject: neutral(b.value.subject), predicate: neutral(b.value.predicate), object: neutral(b.value.object) };
    if (b.type === 'literal' || b.type === 'typed-literal') {
      return { termType: 'literal', value: b.value, datatype: b.datatype, language: b['xml:lang'], direction: b['its:dir'] };
    }
    throw new SparqlError(`a SPARQL JSON binding of type ${b.type} is no RDF term`);
  };
  return { names, rows: bindings.map((row) => names.map((name) => (row[name] ? termOfNeutral(neutral(row[name]), scope) : 'undef'))) };
}

// Rows of neutral terms, null for unbound, as SPARQL results.
export function writeRows(names, rows, format) {
  if (format === 'sparql-json') {
    const json = (t) => {
      if (t.termType === 'iri') return { type: 'uri', value: t.value };
      if (t.termType === 'blank') return { type: 'bnode', value: t.value };
      if (t.termType === 'triple') return { type: 'triple', value: { subject: json(t.subject), predicate: json(t.predicate), object: json(t.object) } };
      if (t.language) return { type: 'literal', value: t.value, 'xml:lang': t.language, ...(t.direction ? { 'its:dir': t.direction } : {}) };
      return { type: 'literal', value: t.value, ...(t.datatype === `${XSD}string` ? {} : { datatype: t.datatype }) };
    };
    const bindings = rows.map((row) => Object.fromEntries(names.flatMap((n, i) => (row[i] ? [[n, json(row[i])]] : []))));
    return `${JSON.stringify({ head: { vars: names }, results: { bindings } }, null, 2)}\n`;
  }
  if (format === 'sparql-xml') {
    const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const xml = (t) => {
      if (t.termType === 'iri') return `<uri>${esc(t.value)}</uri>`;
      if (t.termType === 'blank') return `<bnode>${esc(t.value)}</bnode>`;
      if (t.termType === 'triple') return `<triple><subject>${xml(t.subject)}</subject><predicate>${xml(t.predicate)}</predicate><object>${xml(t.object)}</object></triple>`;
      if (t.language) return `<literal xml:lang="${esc(t.language)}"${t.direction ? ` its:dir="${t.direction}"` : ''}>${esc(t.value)}</literal>`;
      return `<literal${t.datatype === `${XSD}string` ? '' : ` datatype="${esc(t.datatype)}"`}>${esc(t.value)}</literal>`;
    };
    const its = rows.some((row) => row.some((t) => t?.direction)) ? ' xmlns:its="http://www.w3.org/2005/11/its"' : '';
    return `<?xml version="1.0"?>\n<sparql xmlns="http://www.w3.org/2005/sparql-results#"${its}>\n  <head>\n` +
      names.map((n) => `    <variable name="${esc(n)}"/>\n`).join('') + '  </head>\n  <results>\n' +
      rows.map((row) => `    <result>\n${names.flatMap((n, i) => (row[i] ? [`      <binding name="${esc(n)}">${xml(row[i])}</binding>\n`] : [])).join('')}    </result>\n`).join('') +
      '  </results>\n</sparql>\n';
  }
  if (format === 'csv') {
    const field = (text) => (/[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text);
    const csv = (t) => (t.termType === 'blank' ? `_:${t.value}` : t.termType === 'triple' ? `<< ${tsv(t.subject)} ${tsv(t.predicate)} ${tsv(t.object)} >>` : t.value);
    return [names.join(','), ...rows.map((row) => row.map((t) => (t ? field(csv(t)) : '')).join(','))].join('\r\n') + '\r\n';
  }
  if (format === 'tsv') return [names.map((n) => `?${n}`).join('\t'), ...rows.map((row) => row.map((t) => (t ? tsv(t) : '')).join('\t'))].join('\n') + '\n';
  throw new EyemindError(`a SELECT query writes ${RESULT_FORMATS.join(', ')}, not ${format}`);
}

// A term as Turtle, as SPARQL TSV results write it.
function tsv(t) {
  const string = (text) => `"${text.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\t/g, '\\t')}"`;
  if (t.termType === 'iri') return `<${t.value}>`;
  if (t.termType === 'blank') return `_:${t.value}`;
  if (t.termType === 'triple') return `<<( ${tsv(t.subject)} ${tsv(t.predicate)} ${tsv(t.object)} )>>`;
  if (t.language) return `${string(t.value)}@${t.language}${t.direction ? `--${t.direction}` : ''}`;
  if (t.datatype === `${XSD}integer` && /^[+-]?\d+$/.test(t.value)) return t.value;
  if (t.datatype === `${XSD}string`) return string(t.value);
  return `${string(t.value)}^^<${t.datatype}>`;
}

