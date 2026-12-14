// SPARQL 1.2 RL rules translated to SPARQL 1.2 CONSTRUCT queries, by the
// algorithm of the note "Translation of SPARQL-RL to SPARQL" (W3C Data
// Shapes, issue 1303): executing a rule's query over the dataset whose
// default graph is the evaluation graph and whose named graph
// <urn:srl:base-graph> is the base graph gives the rule's evalRule result,
// up to the identity of the blank nodes the head creates, and except for
// triples whose subject is a literal: a rule set, like a SPARQL pattern,
// works over symmetric RDF, where a literal can be a subject, while a
// CONSTRUCT template keeps only RDF triples and leaves such a triple out.
//
//   triple pattern, path            unchanged
//   FILTER(E)                       FILTER(E), in place
//   NOT { P }                       FILTER NOT EXISTS { P }, in place
//   NOT GROUND { P }                FILTER NOT EXISTS { GRAPH base { P } }
//   SET(?v := E)                    BIND(E AS ?v) FILTER(BOUND(?v)), then
//                                   closeGroupPattern
//   GROUP BY ?k { P } [ ?a := F ]   a sub-SELECT joined on the keys, a
//                                   FILTER(BOUND(?a)) for MIN, MAX and SUM,
//                                   then closeGroupPattern
//   WHERE GROUND { B }              WHERE { GRAPH base { B } }
//
// The translation applies the note's simplifications: a closeGroupPattern
// is written only when a later element uses a guarded variable, the
// outermost one is not written, the key sub-query only when a key in scope
// before the group element is not bound by its pattern, and a group element
// with no keys and no aggregations is left out.
import { RDF_TYPE } from './srl-term.js';
import { canonicalBuiltinName } from './srl-builtin-names.js';

export const BASE_GRAPH = 'urn:srl:base-graph';

const XSD = 'http://www.w3.org/2001/XMLSchema#';
const BARE = { [`${XSD}integer`]: /^[+-]?[0-9]+$/, [`${XSD}decimal`]: /^[+-]?[0-9]*\.[0-9]+$/,
  [`${XSD}double`]: /^[+-]?([0-9]+\.?[0-9]*|\.[0-9]+)[eE][+-]?[0-9]+$/ };

// A rule set's rules as CONSTRUCT queries, one document per rule, each with
// the prefixes it uses; ruleSet is parsed and analyzed, as readRuleSet gives it.
export function translateRuleSet(ruleSet, { source = null } = {}) {
  return ruleSet.rules.map((rule, k) => {
    const header = ruleSet.rules.length > 1 || source ? [`# Rule ${k + 1}${rule.name ? ` ${rule.name}` : ''}${source ? ` of ${source}` : ''}`] : [];
    return [...header, translateRule(rule, ruleSet.prefixes)].join('\n');
  });
}

// One rule as the text of a CONSTRUCT query.
export function translateRule(rule, prefixes = {}) {
  const writer = new Writer(prefixes);
  const body = simplify(translateBody(rule.body, rule.groundData ? null : BASE_GRAPH, new Set()));
  const where = rule.groundData ? [{ kind: 'graph', iri: BASE_GRAPH, elements: body }] : body;
  const template = rule.head.map((t) => `${writer.term(t.s, 'subject')} ${writer.term(t.p, 'predicate')} ${writer.term(t.o)} .`);
  const lines = ['CONSTRUCT {', ...template.map((line) => `    ${line}`), '}', 'WHERE {', ...writer.elements(where, '    '), '}'];
  return `${writer.prologue()}${lines.join('\n')}\n`;
}

// The variables in scope after the elements: those of triple patterns
// (a body blank node, the parser's @ variable, is not one), assignment
// variables, group keys and aggregation variables.
function bind(scope, element) {
  if (element.type === 'triple' || element.type === 'path') {
    for (const name of tripleVariables(element.triple)) if (!name.startsWith('@')) scope.add(name);
  } else if (element.type === 'set') {
    scope.add(element.variable);
  } else if (element.type === 'group') {
    for (const key of element.keys) scope.add(key);
    for (const aggregation of element.aggregations) scope.add(aggregation.variable);
  }
  return scope;
}

function tripleVariables(t) {
  const names = [];
  const visit = (term) => {
    if (!term) return;
    if (term.type === 'var') names.push(term.value);
    else if (term.type === 'triple') { visit(term.s); visit(term.p); visit(term.o); }
  };
  visit(t.s); visit(t.p); visit(t.o);
  return names;
}

// Every variable an element mentions, to decide whether a guard's scope
// must be closed.
function mentions(element, names = new Set()) {
  const expression = (e) => {
    if (!e) return;
    if (e.type === 'var') names.add(e.name);
    for (const part of [e.left, e.right, e.expr, ...(e.args ?? []), ...(e.items ?? [])]) expression(part);
  };
  if (element.type === 'triple' || element.type === 'path') for (const name of tripleVariables(element.triple)) names.add(name);
  else if (element.type === 'filter' || element.type === 'set') { expression(element.expr); if (element.variable) names.add(element.variable); }
  else if (element.type === 'not') for (const inner of element.body) mentions(inner, names);
  else if (element.type === 'group') {
    for (const key of element.keys) names.add(key);
    for (const inner of element.pattern) mentions(inner, names);
  }
  return names;
}

// translateBody of the note: the group graph pattern of a sequence of rule
// elements, given the variables in scope before them; base is the IRI of
// the base graph, or null inside a WHERE GROUND body.
function translateBody(elements, base, scope) {
  let pattern = [];
  elements.forEach((element, i) => {
    const before = new Set(scope);
    bind(scope, element);
    let guarded = [];
    if (element.type === 'triple' || element.type === 'path') {
      pattern.push({ kind: 'triple', triple: element.triple });
    } else if (element.type === 'filter') {
      pattern.push({ kind: 'filter', expr: element.expr });
    } else if (element.type === 'not') {
      const inner = translateBody(element.body, base, new Set(before));
      pattern.push({ kind: 'not', elements: element.groundData && base ? [{ kind: 'graph', iri: base, elements: inner }] : inner });
    } else if (element.type === 'set') {
      pattern.push({ kind: 'bind', expr: element.expr, variable: element.variable }, { kind: 'bound', variable: element.variable });
      guarded = [element.variable];
    } else if (element.type === 'group') {
      if (element.keys.length === 0 && element.aggregations.length === 0) return;
      guarded = element.aggregations.filter((a) => a.function.name !== 'COUNT').map((a) => a.variable);
      pattern.push(translateGroup(element, base, pattern, before), ...guarded.map((variable) => ({ kind: 'bound', variable })));
    }
    // A FILTER applies to its whole group: close the group when a later
    // element could give a guarded variable the value its guard rejected.
    const later = new Set();
    for (const next of elements.slice(i + 1)) mentions(next, later);
    if (guarded.some((name) => later.has(name))) pattern = [{ kind: 'group', elements: pattern }];
  });
  return pattern;
}

// translateGroup of the note: the sub-SELECT of a group element.
function translateGroup(group, base, preceding, scope) {
  const keysIn = group.keys.filter((key) => scope.has(key));
  const inner = new Set();
  for (const element of group.pattern) bind(inner, element);
  let where = translateBody(group.pattern, base, new Set());
  // The key sub-query gives the pattern the values of the keys in scope
  // before the element that it uses but does not bind; its copy of the
  // preceding pattern gets blank nodes of its own.
  if (keysIn.some((key) => !inner.has(key))) {
    where = [{ kind: 'select', distinct: true, projection: keysIn.map((key) => ({ variable: key })), elements: [...preceding], groupBy: [], copy: true }, ...where];
  }
  const projection = [...group.keys.map((key) => ({ variable: key })),
    ...group.aggregations.map((a) => ({ variable: a.variable, aggregate: a.function }))];
  return { kind: 'select', distinct: group.aggregations.length === 0, projection, elements: where,
    groupBy: group.keys.length && group.aggregations.length ? group.keys : [] };
}

// WHERE { { P } } is WHERE { P }.
function simplify(pattern) {
  while (pattern.length === 1 && pattern[0].kind === 'group') pattern = pattern[0].elements;
  return pattern;
}

class Writer {
  constructor(prefixes) {
    this.prefixes = Object.entries(prefixes).filter(([, namespace]) => namespace);
    this.used = new Set();
    this.copies = 0;
    this.rename = null;
  }

  prologue() {
    const lines = this.prefixes.filter(([name]) => this.used.has(name)).map(([name, namespace]) => `PREFIX ${name}: <${namespace}>`);
    return lines.length ? `${lines.join('\n')}\n\n` : '';
  }

  iri(value, position = null) {
    if (value === RDF_TYPE && position === 'predicate') return 'a';
    let best = null;
    for (const [name, namespace] of this.prefixes) {
      const local = value.slice(namespace.length);
      if (value.startsWith(namespace) && /^([A-Za-z_][A-Za-z0-9_-]*|[0-9][A-Za-z0-9_-]*)?$/.test(local) && !local.endsWith('-') &&
          (!best || namespace.length > best[1].length)) best = [name, namespace];
    }
    if (!best) return `<${value}>`;
    this.used.add(best[0]);
    return `${best[0]}:${value.slice(best[1].length)}`;
  }

  blank(label) {
    return `_:${this.rename ? this.rename(label) : label}`;
  }

  term(t, position = null) {
    if (t.type === 'iri') return this.iri(t.value, position);
    if (t.type === 'var') return t.value.startsWith('@') ? this.blank(t.value.slice(2)) : `?${t.value}`;
    if (t.type === 'blank') return this.blank(t.value);
    if (t.type === 'triple') return `<<( ${this.term(t.s, 'subject')} ${this.term(t.p, 'predicate')} ${this.term(t.o)} )>>`;
    if (t.type === 'literal') return this.literal(t);
    if (t.type === 'path') return this.path(t);
    throw new Error(`cannot write the SPARQL 1.2 RL term ${JSON.stringify(t)} in SPARQL`);
  }

  literal(t) {
    const lexical = t.lexical ?? String(t.value);
    if (t.datatype === `${XSD}boolean`) return String(t.value === true || t.value === 'true');
    if (BARE[t.datatype]?.test(lexical)) return lexical;
    const text = string(typeof t.value === 'string' && t.lexical === undefined ? t.value : lexical);
    if (t.lang) return `${text}@${t.lang}${t.langDir ? `--${t.langDir}` : ''}`;
    if (t.datatype && t.datatype !== `${XSD}string`) return `${text}^^${this.iri(t.datatype)}`;
    return text;
  }

  path(p) {
    if (p.type !== 'path') return this.iri(p.value);
    if (p.kind === 'inverse') return `^${p.path.type === 'path' ? `(${this.path(p.path)})` : this.path(p.path)}`;
    return p.parts.map((part) => (part.type === 'path' && part.kind === 'sequence' ? `(${this.path(part)})` : this.path(part))).join('/');
  }

  // An expression; a binary operation is parenthesized unless it is the
  // whole of an argument.
  expression(e, whole = false) {
    const group = (text) => (whole ? text : `(${text})`);
    switch (e.type) {
      case 'var': return `?${e.name}`;
      case 'term': return this.term(e.value);
      case 'literal':
        if (e.term) return this.literal(e.term);
        return typeof e.value === 'boolean' ? String(e.value) : string(String(e.value));
      case 'unary': return `${e.op}(${this.expression(e.expr)})`;
      case 'binary':
        if (e.op === 'IN' || e.op === 'NOT IN') return group(`${this.expression(e.left)} ${e.op} (${e.right.items.map((item) => this.expression(item, true)).join(', ')})`);
        return group(`${this.expression(e.left)} ${e.op} ${this.expression(e.right)}`);
      case 'call': {
        const name = canonicalBuiltinName(e.name) ?? this.iri(e.name);
        return `${name}(${e.args.map((arg) => this.expression(arg, true)).join(', ')})`;
      }
      default: throw new Error(`cannot write the SPARQL 1.2 RL expression ${e.type} in SPARQL`);
    }
  }

  // The lines of a group graph pattern's elements, indented by pad.
  elements(elements, pad) {
    const block = (open, inner) => [`${pad}${open}`, ...this.elements(inner, `${pad}    `), `${pad}}`];
    return elements.flatMap((element) => {
      switch (element.kind) {
        case 'triple':
          return [`${pad}${this.term(element.triple.s, 'subject')} ${this.term(element.triple.p, 'predicate')} ${this.term(element.triple.o)} .`];
        case 'filter': return [`${pad}FILTER(${this.expression(element.expr, true)})`];
        case 'bind': return [`${pad}BIND(${this.expression(element.expr, true)} AS ?${element.variable})`];
        case 'bound': return [`${pad}FILTER(BOUND(?${element.variable}))`];
        case 'not': return block('FILTER NOT EXISTS {', element.elements);
        case 'graph': return block(`GRAPH <${element.iri}> {`, element.elements);
        case 'group': return block('{', element.elements);
        case 'select': return this.select(element, pad);
        default: throw new Error(`unknown pattern element ${element.kind}`);
      }
    });
  }

  select(element, pad) {
    const projection = element.projection.map(({ variable, aggregate }) => {
      if (!aggregate) return `?${variable}`;
      const argument = aggregate.argument === '*' ? '*' : `?${aggregate.argument}`;
      return `(${aggregate.name}(${aggregate.distinct ? 'DISTINCT ' : ''}${argument}) AS ?${variable})`;
    });
    // One blank node label cannot be used in two basic graph patterns: the
    // copy in a key sub-query renames its blank nodes.
    const outer = this.rename;
    if (element.copy) {
      const copy = ++this.copies;
      this.rename = (label) => `${outer ? outer(label) : label}_k${copy}`;
    }
    const where = this.elements(element.elements, `${pad}      `);
    this.rename = outer;
    return [`${pad}{ SELECT ${element.distinct ? 'DISTINCT ' : ''}${projection.join(' ')}`, `${pad}  WHERE {`, ...where, `${pad}  }`,
      ...(element.groupBy.length ? [`${pad}  GROUP BY ${element.groupBy.map((key) => `?${key}`).join(' ')}`] : []), `${pad}}`];
  }
}

function string(value) {
  return `"${value.replace(/[\\"\n\r\t\b\f]/g, (c) => ({ '\\': '\\\\', '"': '\\"', '\n': '\\n', '\r': '\\r', '\t': '\\t', '\b': '\\b', '\f': '\\f' })[c])
    .replace(/[\u0000-\u001f\u007f]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`)}"`;
}
