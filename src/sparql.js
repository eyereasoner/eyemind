// SPARQL 1.2 queries compiled to Logic Script (LS) programs.
//
// A query is read by the SPARQL query parser (sparql-parser.js) and compiled
// to rules over the dataset's quads, rdf(S, P, O, G), where G is
// 'default_graph' or a graph name. Its expressions compile as those of
// SPARQL 1.2 RL do (srl.js), to goals over the same function library. A
// solution of a group graph pattern is one solution of its goals; a variable
// it leaves unbound holds 'undef':
//
//   SELECT ?x ... WHERE { P }    implies(findall([X, ...], P, Rows),
//                                  sparql_select(['x', ...], Rows))
//   ASK { P }                     implies([findall(hit, P, L), ...], sparql_ask(B))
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
//
// findall gives one row per solution, so SELECT keeps SPARQL's duplicates;
// DISTINCT keeps the first of equal rows, and REDUCED, which may keep any
// number of them, keeps them all. A nested group is
// evaluated on its own and joined with what precedes it: a variable bound on
// both sides is shared directly where that gives the same solutions, and
// joined by sparql_join otherwise, which accepts an unbound value on either
// side. An expression sees only the variables its group has bound; using
// another is an error, so its FILTER fails, as in SPARQL.
import { libraryText } from './srl-functions.js';
import { RuleCompiler, SrlError, Terms, executionContext } from './srl.js';
import { parseQuery } from './sparql-parser.js';
import { loadText } from './lang.js';
import { DEFAULT_GRAPH, neutralTerms, rdfDocument, writeRdf } from './rdf.js';
import { Env, EyemindError, Struct, isGround, properListItems } from './terms.js';
import { readTerms } from './reader.js';
import { write } from './writer.js';

export class SparqlError extends SrlError {}
// A query that uses what eyemind does not support yet.
export class SparqlUnsupported extends SparqlError {}

const XSD = 'http://www.w3.org/2001/XMLSchema#';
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
fact(sparql_subject(iri(_)), sparql_subject(bnode(_, _)), sparql_subject(skolem(_, _, _)), sparql_predicate(iri(_)))`;

// Compile a query's text over a dataset. Options: base (IRI), filename and
// data (RDF quads, from parseRdf) and context (a recorded execution's now and
// seed). Returns { query, program (its text), prefixes, warnings, context }.
export function compileSparql(text, { base = null, filename = '<input>', data = [], context = null } = {}) {
  const query = parseQuery(text, { base, filename });
  const compiler = new QueryCompiler(query.baseIRI);
  const rules = compiler.query(query);
  // NOW, UUID and STRUUID read a clock and a seed captured once, which a
  // saved proof keeps, as for SPARQL 1.2 RL.
  if (compiler.needed.has('srl_now') || compiler.needed.has('srl_uuid')) {
    context = executionContext(context);
    rules.push(`implied_by(srl_execution(${q(context.now)}, ${q(context.seed)}), 'true')`);
  } else context = null;
  const quads = [...new Map(data.map((quad) => [quad.map((t) => write(t)).join(' '), quad])).values()];
  const library = libraryText(compiler.needed);
  const program = [
    `// Generated by eyemind from ${String(filename).replace(/[\r\n\u2028\u2029]/g, ' ')}, a SPARQL 1.2 query.`,
    '// rdf(S, P, O, G) is the dataset, G being default_graph or a graph name.',
    ...(quads.length ? [`facts_from({ text: ${JSON.stringify(rdfDocument(quads))} })`] : []),
    ...compiler.helpers,
    ...rules,
    LIBRARY.trim(),
    ...(library ? ['', '// SPARQL functions.', library] : []),
  ].join('\n') + '\n';
  return { query, program, prefixes: query.prefixes, warnings: compiler.warnings, context };
}

// Compile a query and load the program it states.
export function loadSparql(text, options = {}) {
  const compiled = compileSparql(text, options);
  return { ...compiled, nativeProgram: loadText(compiled.program, options.filename ?? '<input>') };
}

// A group's bindings: a variable's name in the goals, whether it is
// certainly bound or 'maybe' unbound, and whether it was already joined with
// the value its enclosing groups share.
const entry = (name, state, joined) => ({ name, state, joined });

class QueryCompiler extends RuleCompiler {
  constructor(base) {
    super({ head: [], body: [] }, 1, { needed: new Set(), warnings: [] });
    this.base = base;
    this.terms = new Terms('sparql');
    this.count = 0;
  }

  helper(args, goals) {
    const name = `sparql_${++this.count}`;
    this.helpers.push(`implied_by(${name}(${args.join(', ')}), ${conj(goals)})`);
    return `${name}(${args.join(', ')})`;
  }

  query(query) {
    if (query.dataset.length) throw new SparqlUnsupported('FROM and FROM NAMED are not supported yet');
    if (query.form === 'describe') throw new SparqlUnsupported('DESCRIBE is not supported yet');
    for (const [key, word] of [['groupBy', 'GROUP BY'], ['having', 'HAVING'], ['orderBy', 'ORDER BY']]) {
      if (query[key].length) throw new SparqlUnsupported(`${word} is not supported yet`);
    }
    if (query.limit !== null || query.offset !== null) throw new SparqlUnsupported('LIMIT and OFFSET are not supported yet');
    const top = this.group(query.where, { shared: new Map(), constants: new Map(), graph: DEFAULT, seeShared: false });
    const { local, goals } = top;
    if (query.values) this.values(query.values, local, goals);
    if (query.form === 'ask') {
      this.need('srl_member');
      return [`implies([findall('hit', ${conj(goals)}, Hits), sparql_nonempty(Hits, B)], sparql_ask(B))`, 'query(sparql_ask(B))'];
    }
    if (query.form === 'construct') return this.construct(query.template, local, goals);
    // The projection, its expressions evaluated in order after the pattern.
    const projection = query.projection ?? [...local.keys()].filter((v) => !v.startsWith('__')).map((variable) => ({ variable, expr: null }));
    const seen = new Set();
    for (const { variable, expr } of projection) {
      if (seen.has(variable)) throw new SparqlError(`SELECT names ?${variable} twice`);
      seen.add(variable);
      if (expr === null) continue;
      if (local.has(variable)) throw new SparqlError(`SELECT (... AS ?${variable}): ?${variable} is already in scope`);
      this.assign(expr, variable, local, goals, this.view(local, { constants: new Map(), graph: DEFAULT }, false));
    }
    const row = projection.map(({ variable }) => local.get(variable)?.name ?? "'undef'");
    const names = `[${projection.map(({ variable }) => q(variable)).join(', ')}]`;
    const collect = `findall([${row.join(', ')}], ${conj(goals)}, ${query.distinct ? 'All' : 'Rows'})`;
    if (query.distinct) {
      this.need('srl_distinct');
      return [`implies([${collect}, srl_distinct(All, Rows)], sparql_select(${names}, Rows))`, 'query(sparql_select(Names, Rows))'];
    }
    return [`implies(${collect}, sparql_select(${names}, Rows))`, 'query(sparql_select(Names, Rows))'];
  }

  // CONSTRUCT: each solution, with a fresh blank node per template blank
  // node, and each template triple whose variables it binds.
  construct(template, local, goals) {
    const vars = [...local.entries()];
    const blanks = new Map();
    const blank = (label) => {
      if (!blanks.has(label)) blanks.set(label, this.fresh(`Blank_${label}`));
      return blanks.get(label);
    };
    for (const t of template) for (const x of [t.s, t.p, t.o]) collectBlanks(x, blank);
    const solution = `sparql_solution([${vars.map(([, e]) => e.name).join(', ')}], [${[...blanks.values()].join(', ')}])`;
    const rules = [`implies(${conj(goals)}, ${solution})`];
    for (const t of template) {
      const guards = [];
      let complete = true;
      const term = (x) => {
        if (x.type === 'var') {
          const e = local.get(x.value);
          if (!e) complete = false;
          else if (e.state === 'maybe') guards.push(`not_identical(${e.name}, 'undef')`);
          return e?.name ?? "'undef'";
        }
        if (x.type === 'blank') return blank(x.value);
        if (x.type === 'triple') return `triple(${term(x.s)}, ${term(x.p)}, ${term(x.o)})`;
        return this.terms.term(x);
      };
      const [s, p, o] = [term(t.s), term(t.p), term(t.o)];
      if (!complete) continue;
      if (t.s.type === 'var') guards.push(`sparql_subject(${s})`);
      if (t.p.type === 'var') guards.push(`sparql_predicate(${p})`);
      rules.push(`implies([${[solution, ...guards].join(', ')}], sparql_triple(${s}, ${p}, ${o}))`);
    }
    rules.push('query(sparql_triple(S, P, O))');
    return rules;
  }

  // A group graph pattern, evaluated on its own and joined with the
  // bindings ctx.shared holds. Returns its goals and its bindings.
  group(group, ctx) {
    const local = new Map();
    const goals = [];
    const filters = [];
    const monotone = () => ({ ...ctx, shared: new Map([...ctx.shared, ...local]), seeShared: false });
    for (const element of group.elements) {
      switch (element.type) {
        case 'triple':
          this.triple(element.triple, local, ctx, goals);
          break;
        case 'path':
          for (const t of this.path(element.triple.s, element.triple.p, element.triple.o)) this.triple(t, local, ctx, goals);
          break;
        case 'filter':
          filters.push(element.expr);
          break;
        case 'bind':
          if (local.has(element.variable)) throw new SparqlError(`BIND(... AS ?${element.variable}): ?${element.variable} is already in scope`);
          this.assign(element.expr, element.variable, local, goals, this.view(local, ctx, false));
          break;
        case 'values':
          this.values(element, local, goals);
          break;
        case 'group': {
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
          throw new SparqlUnsupported('subqueries are not supported yet');
        case 'service':
          throw new SparqlUnsupported('SERVICE is not supported');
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
    const outer = known ? null : ctx.shared.get(v) ?? ctx.constants.get(v);
    const e = known ?? outer;
    if (e?.state === 'certain') {
      if (!known) local.set(v, entry(e.name, 'certain', true));
      return e.name;
    }
    const name = this.fresh(v.startsWith('__') ? `B${v.slice(3)}` : v);
    if (e) post.push(`sparql_compatible(${e.name}, ${name})`);
    local.set(v, entry(name, 'certain', known ? known.joined : Boolean(outer)));
    return name;
  }

  triple(t, local, ctx, goals) {
    const post = [];
    const term = (x) => {
      if (x.type === 'var') return this.bindVar(x.value, local, ctx, post);
      if (x.type === 'triple') return `triple(${term(x.s)}, ${term(x.p)}, ${term(x.o)})`;
      return this.terms.term(x);
    };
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
        const to = k === path.parts.length - 1 ? o : { type: 'var', value: `__path${++this.count}` };
        triples.push(...this.path(from, part, to));
        from = to;
      });
      return triples;
    }
    throw new SparqlUnsupported(`the property path ${path.kind} is not supported yet`);
  }

  // BIND and SELECT expressions: the value, or unbound for an error.
  assign(expr, variable, local, goals, view) {
    const { goals: g, value } = this.expression(expr, view);
    const name = this.fresh(variable);
    goals.push(`once(or(${branch([...g, `unify(${name}, ${value})`])}, unify(${name}, 'undef')))`);
    local.set(variable, { ...entry(name, 'maybe', false), assigned: true });
  }

  values(element, local, goals) {
    this.need('srl_member');
    const names = element.variables.map((v) => this.fresh(v));
    const rows = element.rows.map((row) => `[${row.map((t) => (t === null ? "'undef'" : this.terms.term(t))).join(', ')}]`);
    goals.push(`srl_member([${names.join(', ')}], [${rows.join(', ')}])`);
    element.variables.forEach((v, k) => {
      const state = element.rows.every((row) => row[k] !== null) ? 'certain' : 'maybe';
      const known = local.get(v);
      if (!known) local.set(v, entry(names[k], state, false));
      else {
        const name = this.fresh(v);
        goals.push(`sparql_join(${known.name}, ${names[k]}, ${name})`);
        local.set(v, entry(name, known.state === 'certain' || state === 'certain' ? 'certain' : 'maybe', known.joined));
      }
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
    // Triple patterns alone may take the certainly bound values they share:
    // a solution of them with those values is a compatible one.
    const plain = element.group.elements.every((e) => e.type === 'triple' || e.type === 'path');
    const constants = new Map(plain ? [...local].filter(([, e]) => e.state === 'certain') : []);
    const child = this.group(element.group, { shared: new Map(), constants, graph: ctx.graph, seeShared: false });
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
    if (expr.type === 'aggregate') throw new SparqlUnsupported('aggregates are not supported yet');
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
      if (['MD5', 'SHA1', 'SHA256', 'SHA384', 'SHA512', 'RAND'].includes(name)) throw new SparqlUnsupported(`${name} is not supported yet`);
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
        return { goals: [...g, `term_text(['bnode', ${v}, [${solution.join(', ')}]], ${text})`, `unify(${value}, bnode('sparql', ${text}))`], value };
      }
    }
    return super.expression(expr, scope);
  }
}

function collectBlanks(t, blank) {
  if (t.type === 'blank') blank(t.value);
  else if (t.type === 'triple') [t.s, t.p, t.o].forEach((x) => collectBlanks(x, blank));
}

// The answer of a compiled query in a run's conclusions: { form, names,
// rows } for SELECT, { form, boolean } for ASK, { form, quads } for CONSTRUCT.
export function sparqlResult(query, result) {
  const terms = (result.conclusions?.every((t) => isGround(t)) ? result.conclusions : result.answers.map((a) => readTerms(a)[0][0]))
    .filter((t) => t instanceof Struct);
  const list = (t) => properListItems(t, new Env()) ?? [];
  if (query.form === 'ask') {
    const answer = terms.find((t) => t.name === 'sparql_ask');
    return { form: 'ask', boolean: answer?.args[0] === 'true' };
  }
  if (query.form === 'construct') {
    return { form: 'construct', quads: terms.filter((t) => t.name === 'sparql_triple' && t.args.length === 3).map((t) => [...t.args, DEFAULT_GRAPH]) };
  }
  const answer = terms.find((t) => t.name === 'sparql_select');
  if (!answer) return { form: 'select', names: (query.projection ?? []).map((p) => p.variable), rows: [] };
  return { form: 'select', names: list(answer.args[0]).map(String), rows: list(answer.args[1]).map(list) };
}

export const RESULT_FORMATS = ['sparql-json', 'sparql-xml', 'csv', 'tsv'];

// A query's answer in an output format; 'sparql' is the query form's own:
// SPARQL JSON results for SELECT and ASK, Turtle for CONSTRUCT.
export function writeSparql(query, result, { format = 'sparql', prefixes = {}, blankNodePrefix = '' } = {}) {
  const answer = sparqlResult(query, result);
  if (answer.form === 'construct') {
    if (RESULT_FORMATS.includes(format)) throw new EyemindError(`a CONSTRUCT query writes RDF, not ${format}`);
    return writeRdf(answer.quads, { format: format === 'sparql' ? 'turtle' : format, prefixes, blankNodePrefix });
  }
  if (format === 'sparql') format = 'sparql-json';
  if (!RESULT_FORMATS.includes(format)) throw new EyemindError(`a${answer.form === 'ask' ? 'n ASK' : ' SELECT'} query writes ${RESULT_FORMATS.join(', ')}, not ${format}`);
  if (answer.form === 'ask') return writeBoolean(answer.boolean, format);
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

