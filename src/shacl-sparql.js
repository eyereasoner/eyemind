// SHACL-SPARQL: SPARQL-based constraints, SPARQL-based constraint
// components, select and SPARQL expressions, and SPARQL calls of the
// functions a shapes graph declares, compiled by the SPARQL query compiler
// to goals over the working graph. A pre-bound variable is substituted by
// its value in every group of the query, subqueries included: for the
// queries the pre-binding restrictions admit, that is the values insertion
// of the specification, which joins each basic graph pattern and path with
// the one solution of the pre-bound values.
// https://www.w3.org/TR/shacl12-sparql/
import { EyemindError, Struct } from './terms.js';
import { write } from './writer.js';
import { compileSparqlConstruct, compileSparqlGoals, SPARQL_LIBRARY } from './sparql.js';

const SH = 'http://www.w3.org/ns/shacl#';
const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
const RDFS = 'http://www.w3.org/2000/01/rdf-schema#';
const OWL = 'http://www.w3.org/2002/07/owl#';
const XSD = 'http://www.w3.org/2001/XMLSchema#';
const isIri = (t) => t instanceof Struct && t.name === 'iri';
const isBlank = (t) => t instanceof Struct && t.name === 'bnode';
const isString = (t) => t instanceof Struct && t.name === 'literal' && t.args[1]?.name === 'datatype' && t.args[1].args[0] === XSD + 'string';
const TRUE = `literal('true', datatype('${XSD}boolean'))`;
// Variables of the result mapping, which a parameter cannot be named.
const RESERVED_PARAMETERS = new Set(['this', 'path', 'PATH', 'value', 'message', 'failure']);
// The SPARQL path operators of the SHACL path operators.
const PATH_OPERATORS = { inversePath: (x) => `^${x}`, zeroOrMorePath: (x) => `${x}*`, oneOrMorePath: (x) => `${x}+`, zeroOrOnePath: (x) => `${x}?` };
// The graphs whose sh:declare values give the prefixes of a query without sh:prefixes.
const DECLARING = [OWL + 'Ontology', SH + 'ShapesGraph', SH + 'DataGraph', SH + 'RulesGraph'];

// The SHACL-SPARQL support of one graph. index is the shapes compiler's
// subject index and terms its subjects by key, rdfList its list reader,
// expression its node expression compiler and fresh its predicate namer.
export function shaclSparql({ G, lines, needs, index, terms, rdfList, error, fresh, expression }) {
  const values = (s, p) => index.get(write(s))?.get(p) ?? [];
  const one = (s, p) => {
    const list = values(s, p);
    if (list.length > 1) error(s, `has multiple <${p}> values`);
    return list[0];
  };
  const types = (s) => values(s, RDF + 'type').map((t) => t.args?.[0]);
  let stated = false;

  // The ontologies of version IRIs, which sh:prefixes and owl:imports may name.
  const versions = new Map();
  for (const [key, properties] of index) for (const v of properties.get(OWL + 'versionIRI') ?? []) versions.set(write(v), terms.get(key));
  // The prefixes of a query: the sh:declare values its sh:prefixes reach
  // through owl:imports and owl:versionIRI, or else those of the declaring graphs.
  const prefixes = (node) => {
    const declared = new Map(), seen = new Set();
    const declare = (d) => {
      const prefix = one(d, SH + 'prefix'), namespace = one(d, SH + 'namespace');
      if (!(prefix instanceof Struct && prefix.name === 'literal') || !(namespace instanceof Struct && namespace.name === 'literal'))
        error(d, 'needs one literal sh:prefix and one literal sh:namespace');
      const [p, ns] = [prefix.args[0], namespace.args[0]];
      if (declared.has(p) && declared.get(p) !== ns) error(node, `has two namespaces for the prefix ${p}`);
      declared.set(p, ns);
    };
    const visit = (root) => {
      if (seen.has(write(root))) return;
      seen.add(write(root));
      values(root, SH + 'declare').forEach(declare);
      values(root, OWL + 'imports').forEach(visit);
      if (versions.has(write(root))) visit(versions.get(write(root)));
    };
    const roots = values(node, SH + 'prefixes');
    if (roots.length) roots.forEach(visit);
    else for (const [, properties] of index) {
      const declaring = (properties.get(RDF + 'type') ?? []).some((t) => DECLARING.includes(t.args?.[0]));
      if (declaring) (properties.get(SH + 'declare') ?? []).forEach(declare);
    }
    return [...declared].map(([p, ns]) => `PREFIX ${p}: <${ns}>\n`).join('');
  };

  // The SPARQL surface syntax of a SHACL path, substituted for $PATH.
  const pathText = (t) => {
    if (isIri(t)) return `<${t.args[0]}>`;
    if (values(t, RDF + 'first').length) return `(${rdfList(t).map(pathText).join(' / ')})`;
    const alternatives = one(t, SH + 'alternativePath');
    if (alternatives) return `(${rdfList(alternatives).map(pathText).join(' | ')})`;
    for (const [op, render] of Object.entries(PATH_OPERATORS)) {
      const child = one(t, SH + op);
      if (child) return `(${render(pathText(child))})`;
    }
    error(t, 'is not a SHACL path');
  };

  // The pre-binding restrictions: no MINUS, no VALUES naming a pre-bound
  // variable and no AS assigning one; SERVICE is not supported.
  const admit = (node, query, prebound) => {
    const walk = (x) => {
      if (Array.isArray(x)) return x.forEach(walk);
      if (!x || typeof x !== 'object') return;
      if (x.type === 'minus') error(node, 'has a query with MINUS, which pre-binding does not allow');
      if (x.type === 'service') error(node, 'has a query with SERVICE, which is not supported');
      if (x.type === 'bind' && prebound.has(x.variable)) error(node, `has a query that assigns the pre-bound variable ?${x.variable}`);
      if (x.type === 'values' && x.variables?.some((v) => prebound.has(v))) error(node, 'has a query whose VALUES names a pre-bound variable');
      for (const [k, v] of Object.entries(x)) {
        if (k === 'projection' && Array.isArray(v)) for (const p of v) if (p.expr && prebound.has(p.variable)) error(node, `has a query that assigns the pre-bound variable ?${p.variable}`);
        if (k === 'values' && v && Array.isArray(v.variables) && v.variables.some((n) => prebound.has(n))) error(node, 'has a query whose VALUES names a pre-bound variable');
        walk(v);
      }
    };
    walk(query);
  };

  // The custom functions of the shapes graph, called from SPARQL with their
  // own IRI as focus node and their arguments as arg0, arg1, ...; a blank
  // node argument, an error or anything but one output node is an error.
  const functions = new Map();
  for (const [key, properties] of index) {
    const body = properties.get(SH + 'bodyExpression'), subject = terms.get(key);
    if (!body || body.length !== 1 || !isIri(subject) || !types(subject).includes(SH + 'ListParameterExpressionFunction')) continue;
    functions.set(subject.args[0], (args, value) => [...args.map((a) => `not(unify(${a}, bnode(_, _)))`),
      `${expression(body[0])}(${key}, [${args.map((a, i) => `[${i}, ${a}]`).join(', ')}], nodes([${value}]))`]);
  }

  // A query of node, with prebound mapping variable names to the term texts
  // substituted for them, and $PATH replaced by path for a property shape.
  // A CONSTRUCT query has the premise and head of a rule; a global rule,
  // which nothing pre-binds, is not restricted by pre-binding.
  const compile = (text, node, prebound, { path = null, reserved = [], construct = null } = {}) => {
    if (path) text = text.replace(/\$PATH\b/g, pathText(path));
    let compiled;
    try {
      const options = { graph: G, prefix: fresh('q'), prebound, functions, reserved };
      compiled = construct ? compileSparqlConstruct(prefixes(construct.declaring ?? node) + text, { ...options, ...construct })
        : compileSparqlGoals(prefixes(node) + text, options);
    } catch (e) {
      if (e instanceof EyemindError && e.message.startsWith('--shacl:')) throw e;
      // SHACL-SPARQL validation does not permit federated queries.
      if (/^SERVICE /.test(e.message)) error(node, 'has a query with SERVICE, which SHACL-SPARQL validation does not permit');
      error(node, `has a SPARQL query that ${/not supported|unsupported/.test(e.message) ? 'uses what is not supported' : 'cannot be compiled'}: ${e.message}`);
    }
    if (prebound.size) admit(node, compiled.query, prebound);
    for (const n of compiled.needed) needs.add(n);
    if (!stated) { stated = true; lines.push(SPARQL_LIBRARY, LIBRARY); }
    lines.push(...(compiled.helpers ?? compiled.rules).map((h) => h + ';'));
    return compiled;
  };

  // A message with {?name} and {$name} replaced by the values bindings
  // gives them: goals that bind a fresh variable to the message literal.
  const message = (literal, bindings, fresh) => {
    const parts = [], text = literal.args[0];
    let last = 0;
    for (const m of text.matchAll(/\{[?$]([A-Za-z_][A-Za-z0-9_]*)\}/g)) {
      if (!bindings.has(m[1])) continue;
      if (m.index > last) parts.push(`t(${JSON.stringify(text.slice(last, m.index))})`);
      parts.push(`v(${bindings.get(m[1])})`);
      last = m.index + m[0].length;
    }
    if (!parts.length) return { goals: [], value: write(literal) };
    if (last < text.length) parts.push(`t(${JSON.stringify(text.slice(last))})`);
    needs.add('srl_str');
    const out = fresh('Text');
    return { goals: [`sh_sparql_text([${parts.join(', ')}], ${out})`], value: `literal(${out}, ${write(literal.args[1])})` };
  };

  // The results of the solutions of a constraint or SELECT validator: one
  // per solution without ?failure true, and a failure for one with it.
  // issue and focus name the shape's predicates; source is the
  // sh:sourceConstraint or 'sh_none'; messages the declared message literals.
  const results = (q, { issue, focus, cid, component, source, P, value, messages, bindings, owner }) => {
    const n = q.fresh, I = n('Index'), cols = q.names.map((name) => n(`Col_${name}`));
    const at = (name) => cols[q.names.indexOf(name)];
    const row = `sh_sparql_row(${q.rows}, ${I}, [${cols.join(', ')}])`;
    const failure = at('failure');
    if (failure) lines.push(`implies([${focus}(F, _), ${[...q.goals, row].join(', ')}, identical(${failure}, ${TRUE})], sh_failure(${write(owner)}, F));`);
    const [path, val, ms] = [n('Path'), n('Value'), n('Messages')];
    // A pre-bound variable keeps its value, which a projection may leave unbound.
    const all = new Map([...q.names.map((name, k) => [name, cols[k]]), ...bindings]);
    const body = [...q.goals, row];
    if (failure) body.push(`not_identical(${failure}, ${TRUE})`);
    body.push(at('path') ? `sh_sparql_path(${at('path')}, ${P}, ${path})` : `unify(${path}, ${P})`);
    body.push(at('value') ? `sh_sparql_bound(${at('value')}, ${value}, ${val})` : `unify(${val}, ${value})`);
    const texts = messages.map((m) => message(m, all, n)), declared = [...texts.flatMap((t) => t.goals), `unify(${ms}, [${texts.map((t) => t.value).join(', ')}])`];
    body.push(at('message') ? `once(or([not_identical(${at('message')}, 'undef'), unify(${ms}, [${at('message')}])], [${declared.join(', ')}]))` : declared.join(', '));
    lines.push(`implied_by(${issue}(F, ${path}, ${val}, ${component}, sparql(${source}, ${I}, ${ms}), ${cid}), [${body.join(', ')}]);`);
  };

  // The SPARQL-based constraint components of the shapes graph: instances
  // of sh:ConstraintComponent or a subclass, with their parameters.
  const subclasses = new Set([SH + 'ConstraintComponent']);
  for (let grew = true; grew;) {
    grew = false;
    for (const [key, properties] of index) {
      const subject = terms.get(key);
      if (!isIri(subject) || subclasses.has(subject.args[0])) continue;
      if ((properties.get(RDFS + 'subClassOf') ?? []).some((o) => subclasses.has(o.args?.[0]))) { subclasses.add(subject.args[0]); grew = true; }
    }
  }
  // The parameters of a constraint component or SPARQL rule template, each
  // named by the local name of its sh:path.
  const parametersOf = (term) => {
    const parameters = values(term, SH + 'parameter').map((p) => {
      const path = one(p, SH + 'path');
      if (!isIri(path)) error(p, 'is a parameter without an IRI sh:path');
      const name = path.args[0].replace(/^.*[#/:]/, '');
      if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name) || RESERVED_PARAMETERS.has(name)) error(term, `has a parameter that cannot be named ${name}`);
      const optional = one(p, SH + 'optional');
      return { path, name, optional: optional?.args?.[0] === 'true' };
    });
    if (new Set(parameters.map((p) => p.name)).size !== parameters.length) error(term, 'has two parameters of the same name');
    return parameters;
  };
  const components = [];
  for (const [key, properties] of index) {
    const term = terms.get(key);
    if (!isIri(term) || !(properties.get(RDF + 'type') ?? []).some((t) => subclasses.has(t.args?.[0]))) continue;
    const parameters = parametersOf(term);
    if (!parameters.some((p) => !p.optional)) error(term, 'needs a parameter that is not optional');
    components.push({ term, parameters });
  }

  // The constraints of shape s: sh:sparql values and component instances.
  // shape supplies the shapes compiler's names and constraint maker.
  const constraints = (s, shape) => {
    const { issue, focus, v, P, p, constrain, severity } = shape;
    const own = p ? "'sh_none'" : 'F';
    for (const c of values(s, SH + 'sparql')) {
      const deactivated = one(c, SH + 'deactivated');
      if (deactivated?.args?.[0] === 'true') continue;
      const select = one(c, SH + 'select');
      if (!isString(select)) error(c, 'needs one xsd:string sh:select');
      const cid = constrain([['sparql', c]], one(c, SH + 'severity') ?? severity, []);
      if (!cid) continue;
      const q = compile(select.args[0], c, new Map([['this', 'F']]), { path: p });
      if (!q.names.includes('this')) error(c, 'has a SELECT query that does not project ?this');
      results(q, { issue, focus, cid, component: `iri('${SH}SPARQLConstraintComponent')`, source: write(c), P, value: own,
        messages: values(c, SH + 'message'), bindings: new Map([['this', 'F']]), owner: s });
    }
    for (const { term, parameters } of components) {
      if (parameters.some((q) => !q.optional && !values(s, q.path.args[0]).length)) continue;
      const validator = (p ? one(term, SH + 'propertyValidator') : one(term, SH + 'nodeValidator')) ?? one(term, SH + 'validator');
      if (!validator) continue;
      // One constraint for each combination of parameter values.
      let combinations = [[]];
      for (const q of parameters) {
        const given = values(s, q.path.args[0]);
        if (given.length) combinations = combinations.flatMap((c) => given.map((t) => [...c, [q, t]]));
      }
      const messages = values(validator, SH + 'message').length ? values(validator, SH + 'message') : values(term, SH + 'message');
      for (const combination of combinations) {
        const cid = constrain(combination.map(([q, t]) => [q.path.args[0], t]), severity, []);
        if (!cid) continue;
        const bound = new Map(combination.map(([q, t]) => [q.name, write(t)]));
        const ask = one(validator, SH + 'ask'), select = one(validator, SH + 'select');
        if (ask && isString(ask) && !select) {
          // An ASK validator: a result for each value node it answers false.
          const prebound = new Map([['this', 'F'], ['value', 'V'], ...bound]);
          const q = compile(ask.args[0], validator, prebound, { path: p });
          const holds = fresh('ask');
          lines.push(`implied_by(${holds}(F, V), [${q.goals.join(', ')}, unify(${q.rows}, [_, ..._])]);`);
          const n = q.fresh, ms = n('Messages');
          const texts = messages.map((m) => message(m, new Map([...prebound]), n));
          lines.push(`implied_by(${issue}(F, ${P}, V, ${write(term)}, sparql('sh_none', 0, ${ms}), ${cid}), [${v}(F, V), not(${holds}(F, V)), ${[...texts.flatMap((t) => t.goals), `unify(${ms}, [${texts.map((t) => t.value).join(', ')}])`].join(', ')}]);`);
        } else if (select && isString(select) && !ask) {
          const prebound = new Map([['this', 'F'], ...bound]);
          const q = compile(select.args[0], validator, prebound, { path: p });
          if (!q.names.includes('this')) error(validator, 'has a SELECT query that does not project ?this');
          results(q, { issue, focus, cid, component: write(term), source: "'sh_none'", P, value: own, messages, bindings: prebound, owner: s });
        } else error(validator, 'needs one xsd:string sh:ask or sh:select');
      }
    }
  };

  // A select expression or SPARQL expression: the bindings of the one
  // variable it projects, with this pre-bound to the focus node and each
  // $-variable to the value of the scope's variable of that name, argN to
  // its N-th argument, or unbound when the scope has none.
  const nodeExpression = (term, name) => {
    const select = one(term, SH + 'select'), expr = one(term, SH + 'sparqlExpr');
    const source = select ?? expr;
    if (!isString(source) || (select && expr)) error(term, 'needs one xsd:string sh:select or sh:sparqlExpr');
    const text = select ? source.args[0] : `SELECT ((${source.args[0]}) AS ?result) WHERE {}`;
    const scoped = [...new Set([...text.matchAll(/\$([A-Za-z_][A-Za-z0-9_]*)/g)].map((m) => m[1]))].filter((v) => v !== 'this' && v !== 'PATH');
    const prebound = new Map([['this', 'F'], ...scoped.map((v, k) => [v, { maybe: `ShScope${k}` }])]);
    const q = compile(text, term, prebound, { reserved: ['S', 'R', 'L'] });
    if (q.names.length !== 1) error(term, 'needs a query that projects exactly one variable');
    const lookups = scoped.map((v, k) => {
      const key = /^arg(\d+)$/.exec(v);
      return `once(or(ent_member([${key ? key[1] : JSON.stringify(v)}, ShScope${k}], S), unify(ShScope${k}, 'undef')))`;
    });
    lines.push(`implied_by(${name}(F, S, R), once(or([${[...lookups, ...q.goals, `sh_sparql_column(${q.rows}, L)`, 'unify(R, nodes(L))'].join(', ')}], unify(R, failure))));`);
  };
  const isNodeExpression = (term) => isBlank(term) && (values(term, SH + 'select').length > 0 || values(term, SH + 'sparqlExpr').length > 0);

  // The rules of a CONSTRUCT query of a SHACL rule, from declaring's prefixes.
  const construct = (text, node, prebound, { premise, head, declaring = node }) =>
    compile(text, node, prebound, { reserved: ['F'], construct: { premise, head, declaring } });

  return { constraints, nodeExpression, isNodeExpression, construct, parametersOf };
}

const LIBRARY = String.raw`
// sh_sparql_row(Rows, I, Row): Row is the solution at index I of Rows.
implied_by(sh_sparql_row(Rows, I, Row), sh_sparql_nth(Rows, 0, I, Row));
implied_by(sh_sparql_nth([Row, ..._], I, I, Row), 'true');
implied_by(sh_sparql_nth([_, ...T], N, I, Row), [is(M, add(N, 1)), sh_sparql_nth(T, M, I, Row)]);
// The bound value of a column, or a default for an unbound one.
fact(sh_sparql_bound('undef', D, D));
implied_by(sh_sparql_bound(V, _, V), not_identical(V, 'undef'));
// ?path gives the result path when it is an IRI.
implied_by(sh_sparql_path(iri(X), _, iri(X)), 'true');
implied_by(sh_sparql_path(V, D, D), not(unify(V, iri(_))));
// The bound values of a one-column result.
fact(sh_sparql_column([], []));
implied_by(sh_sparql_column([[V], ...T], L), or([identical(V, 'undef'), sh_sparql_column(T, L)], [not_identical(V, 'undef'), unify(L, [V, ...L1]), sh_sparql_column(T, L1)]));
// A message: its text parts and the string values of its variables.
fact(sh_sparql_text([], ''));
implied_by(sh_sparql_text([t(A), ...T], S), [sh_sparql_text(T, S0), atom_concat(A, S0, S)]);
implied_by(sh_sparql_text([v(V), ...T], S), [sh_sparql_text(T, S0), once(or(srl_str(V, literal(A, _)), unify(A, ''))), atom_concat(A, S0, S)]);
// A solution with ?failure true is a failure of the validation.
contradiction(sh_failure(_, _));`;
