// SPARQL 1.2 queries, read with the tokenizer, terms, triple patterns and
// expressions of the SPARQL 1.2 RL parser (srl-parser.js), and the query
// forms, group graph patterns and solution modifiers of the SPARQL 1.2
// Query grammar.
//
// A query is { form, distinct, reduced, projection, template, describe,
// dataset, where, groupBy, having, orderBy, limit, offset, values }. A group
// graph pattern is { type: 'group', elements }, each element one of
//
//   { type: 'triple' | 'path', triple }       a triple pattern
//   { type: 'filter', expr }                  FILTER, applying to its group
//   { type: 'bind', expr, variable }          BIND(expr AS ?v)
//   { type: 'values', variables, rows }       inline data, UNDEF as null
//   { type: 'group', group }                  a nested group
//   { type: 'union', branches }               groups joined by UNION
//   { type: 'optional', group }               OPTIONAL
//   { type: 'minus', group }                  MINUS
//   { type: 'graph', term, group }            GRAPH
//   { type: 'service', silent, term, group, query }, { type: 'subselect', query }
//   { type: 'unfold', expr, variables }       UNFOLD(expr AS ?v) or (... AS ?v, ?w)
//
// Expressions add EXISTS, NOT EXISTS, BOUND, COALESCE and aggregates to those
// of SPARQL 1.2 RL. UNFOLD and the aggregate FOLD are those of SPARQL CDTs
// (cdt.js).
import { Parser } from './srl-parser.js';
import { isBuiltinName } from './srl-builtin-names.js';
import { resolveIriRef } from './rdf-prelude.js';

const AGGREGATES = new Set(['COUNT', 'SUM', 'MIN', 'MAX', 'AVG', 'SAMPLE', 'GROUP_CONCAT', 'FOLD']);
// Built-in calls of SPARQL 1.2 Query that SPARQL 1.2 RL does not have.
const QUERY_BUILTINS = new Set(['BOUND', 'COALESCE', 'MD5', 'SHA1', 'SHA256', 'SHA384', 'SHA512', 'RAND']);

export class QueryParser extends Parser {
  constructor(source, options = {}) {
    super(source, options);
    // SPARQL predefines no prefixes.
    this.prefixes = { ...options.prefixes };
    this.source = typeof source === 'string' ? source : null;
  }

  // The source text from one token to the end of another, which SERVICE
  // sends to its endpoint; the tokenizer counts lines and columns from 1.
  sourceBetween(first, last) {
    this.lineStarts ??= [0, ...[...this.source.matchAll(/\n/g)].map((m) => m.index + 1)];
    const at = (token) => this.lineStarts[token.line - 1] + token.column - 1;
    return this.source.slice(at(first), at(last) + String(last.value).length);
  }

  // IRIs resolve as the RDF reader resolves those of the data, so that a
  // query names the terms the data holds.
  resolveIRI(value) {
    return resolveIriRef(value, this.baseIRI);
  }

  parseQuery() {
    this.parsePrologue();
    const query = { distinct: false, reduced: false, projection: null, template: null, describe: null, dataset: [],
      groupBy: [], having: [], orderBy: [], limit: null, offset: null, values: null, aggregates: false };
    if (this.matchWord('SELECT')) {
      query.form = 'select';
      this.parseProjection(query);
    } else if (this.matchWord('CONSTRUCT')) {
      query.form = 'construct';
      if (this.checkValue('{')) {
        this.advance();
        query.template = this.parseTriplesBlock({ allowPath: false, context: 'head' });
      }
    } else if (this.matchWord('ASK')) {
      query.form = 'ask';
    } else if (this.matchWord('DESCRIBE')) {
      query.form = 'describe';
      query.describe = [];
      if (this.matchValue('*')) query.describe = '*';
      else {
        do query.describe.push(this.parseTerm({ context: 'body' }));
        while (this.is('variable') || this.is('iri') || (this.is('word') && this.peek().value.includes(':')));
      }
    } else {
      throw this.error(`Expected SELECT, CONSTRUCT, ASK or DESCRIBE, got ${this.peek().value}`);
    }
    while (this.matchWord('FROM')) {
      const named = this.matchWord('NAMED');
      query.dataset.push({ named, iri: this.parseIRIValue().value });
    }
    if (query.form === 'construct' && query.template === null) {
      // CONSTRUCT WHERE { triples }: the template is the pattern.
      this.expectWord('WHERE');
      this.expectValue('{');
      this.bodyBnodeLabels = new Map();
      const triples = this.parseTriplesBlock({ allowPath: false, context: 'body' });
      // The pattern's blank nodes are the template's: fresh for each solution.
      const blank = (t) => (t.type === 'var' && t.value.startsWith('__b') ? { type: 'blank', value: t.value.slice(2) }
        : t.type === 'triple' ? { ...t, s: blank(t.s), p: blank(t.p), o: blank(t.o) } : t);
      query.template = triples.map((t) => ({ s: blank(t.s), p: blank(t.p), o: blank(t.o) }));
      query.where = { type: 'group', elements: triples.map((triple) => ({ type: 'triple', triple })) };
    } else if (query.form === 'describe' && !this.checkWord('WHERE') && !this.checkValue('{')) {
      query.where = { type: 'group', elements: [] };
    } else {
      this.matchWord('WHERE');
      query.where = this.parseGroupGraphPattern();
    }
    this.parseSolutionModifiers(query);
    if (this.matchWord('VALUES')) query.values = this.parseDataBlock();
    if (!this.is('eof')) throw this.error(`Expected the end of the query, got ${this.peek().value}`);
    return { ...query, baseIRI: this.baseIRI, prefixes: { ...this.prefixes } };
  }

  parsePrologue() {
    while (true) {
      if (this.matchWord('PREFIX')) this.parsePrefix(false);
      else if (this.matchWord('BASE')) this.parseBase(false);
      else if (this.matchWord('VERSION')) this.parseVersion();
      else return;
    }
  }

  parseVersion() {
    const token = this.expectType('string');
    if (token.long) throw this.error('VERSION takes a short string literal', token);
    this.version = token.value;
  }

  parseProjection(query) {
    if (this.matchWord('DISTINCT')) query.distinct = true;
    else if (this.matchWord('REDUCED')) query.reduced = true;
    if (this.matchValue('*')) return;
    query.projection = [];
    while (this.is('variable') || this.checkValue('(')) {
      if (this.is('variable')) query.projection.push({ variable: this.advance().value, expr: null });
      else {
        this.expectValue('(');
        const expr = this.parseExpression();
        this.expectWord('AS');
        const variable = this.expectType('variable').value;
        this.expectValue(')');
        query.projection.push({ variable, expr });
      }
    }
    if (!query.projection.length) throw this.error('SELECT needs * or at least one variable');
  }

  parseSolutionModifiers(query) {
    if (this.matchWord('GROUP')) {
      this.expectWord('BY');
      do {
        if (this.is('variable')) query.groupBy.push({ expr: { type: 'var', name: this.advance().value }, variable: null });
        else if (this.checkValue('(')) {
          this.advance();
          const expr = this.parseExpression();
          const variable = this.matchWord('AS') ? this.expectType('variable').value : null;
          this.expectValue(')');
          query.groupBy.push({ expr, variable });
        } else query.groupBy.push({ expr: this.parsePrimaryExpression(), variable: null });
      } while (this.is('variable') || this.checkValue('(') || this.startsCall());
    }
    if (this.matchWord('HAVING')) {
      do query.having.push(this.parseConstraint());
      while (this.checkValue('(') || this.startsCall());
    }
    if (this.matchWord('ORDER')) {
      this.expectWord('BY');
      query.orderBy = this.parseOrderConditions();
    }
    for (let k = 0; k < 2; k++) {
      if (query.limit === null && this.matchWord('LIMIT')) query.limit = this.parseCount('LIMIT');
      else if (query.offset === null && this.matchWord('OFFSET')) query.offset = this.parseCount('OFFSET');
    }
  }

  // The conditions of ORDER BY, also of FOLD.
  parseOrderConditions() {
    const conditions = [];
    do {
      if (this.matchWord('ASC') || this.checkWord('DESC')) {
        const descending = this.matchWord('DESC');
        this.expectValue('(');
        const expr = this.parseExpression();
        this.expectValue(')');
        conditions.push({ expr, descending });
      } else if (this.is('variable')) conditions.push({ expr: { type: 'var', name: this.advance().value }, descending: false });
      else conditions.push({ expr: this.parseConstraint(), descending: false });
    } while (this.is('variable') || this.checkValue('(') || this.checkWord('ASC') || this.checkWord('DESC') || this.startsCall());
    return conditions;
  }

  parseCount(word) {
    const token = this.expectType('number');
    if (!/^\d+$/.test(token.lexical ?? String(token.value))) throw this.error(`${word} takes a nonnegative integer`, token);
    return BigInt(token.lexical ?? token.value);
  }

  // A FILTER, HAVING or ORDER BY constraint: a bracketted expression or a call.
  parseConstraint() {
    if (this.checkValue('(')) {
      this.advance();
      const expr = this.parseExpression();
      this.expectValue(')');
      return expr;
    }
    if (!this.startsCall()) {
      throw this.error(`Expected a constraint, got ${this.peek().value}`);
    }
    return this.parsePrimaryExpression();
  }

  // A built-in call or a function call by IRI.
  startsCall() {
    const token = this.peek();
    return this.startsBuiltinCall() || ((token.type === 'iri' || (token.type === 'word' && token.value.includes(':'))) && this.peekN(1).value === '(');
  }

  startsBuiltinCall() {
    const token = this.peek();
    if (token.type !== 'word') return false;
    const word = token.value.toUpperCase();
    return word === 'EXISTS' || (word === 'NOT' && this.peekN(1).type === 'word' && this.peekN(1).value.toUpperCase() === 'EXISTS') ||
      ((isBuiltinName(token.value) || QUERY_BUILTINS.has(word) || AGGREGATES.has(word)) && this.peekN(1).value === '(');
  }

  parseGroupGraphPattern() {
    this.expectValue('{');
    if (this.checkWord('SELECT')) {
      const query = this.parseSubSelect();
      this.expectValue('}');
      return { type: 'group', elements: [{ type: 'subselect', query }] };
    }
    const elements = [];
    const previous = this.bodyBnodeLabels;
    this.bodyBnodeLabels ??= new Map();
    // A blank node label belongs to one basic graph pattern: a nested group
    // or another graph pattern than a FILTER starts the next one.
    this.bgp = (this.bgp ?? 0) + 1;
    while (!this.matchValue('}')) {
      if (!this.checkWord('FILTER') && !this.is('variable') && this.startsElement()) this.bgp++;
      if (this.matchWord('FILTER')) elements.push({ type: 'filter', expr: this.parseConstraint() });
      else if (this.matchWord('BIND')) {
        this.expectValue('(');
        const expr = this.parseExpression();
        this.expectWord('AS');
        const variable = this.expectType('variable').value;
        this.expectValue(')');
        elements.push({ type: 'bind', expr, variable });
      } else if (this.matchWord('UNFOLD')) {
        this.expectValue('(');
        const expr = this.parseExpression();
        this.expectWord('AS');
        const variables = [this.expectType('variable').value];
        if (this.matchValue(',')) variables.push(this.expectType('variable').value);
        this.expectValue(')');
        if (variables[0] === variables[1]) throw this.error(`UNFOLD names ?${variables[0]} twice`);
        elements.push({ type: 'unfold', expr, variables });
      } else if (this.matchWord('VALUES')) elements.push(this.parseDataBlock());
      else if (this.matchWord('OPTIONAL')) elements.push({ type: 'optional', group: this.parseGroupGraphPattern() });
      else if (this.matchWord('MINUS')) elements.push({ type: 'minus', group: this.parseGroupGraphPattern() });
      else if (this.matchWord('GRAPH')) {
        const term = this.parseTerm({ context: 'graph' });
        if (term.type !== 'iri' && term.type !== 'var') throw this.error('GRAPH takes an IRI or a variable');
        elements.push({ type: 'graph', term, group: this.parseGroupGraphPattern() });
      } else if (this.matchWord('SERVICE')) {
        const silent = this.matchWord('SILENT');
        const term = this.parseTerm({ context: 'graph' });
        const first = this.peek();
        const group = this.parseGroupGraphPattern();
        // The query the endpoint answers: the group with the prologue it needs.
        const prologue = [...(this.baseIRI ? [`BASE <${this.baseIRI}>`] : []),
          ...Object.entries(this.prefixes).map(([name, iri]) => `PREFIX ${name}: <${iri}>`)];
        const query = this.source ? [...prologue, `SELECT * WHERE ${this.sourceBetween(first, this.previous())}`].join('\n') : null;
        elements.push({ type: 'service', silent, term, group, query });
      } else if (this.checkValue('{')) {
        const branches = [this.parseGroupGraphPattern()];
        while (this.matchWord('UNION')) branches.push(this.parseGroupGraphPattern());
        elements.push(branches.length === 1 ? { type: 'group', group: branches[0] } : { type: 'union', branches });
      } else {
        for (const triple of this.parseTripleStatement({ allowPath: true, context: 'body' })) {
          elements.push({ type: triple.p?.type === 'path' ? 'path' : 'triple', triple });
        }
        // Triples continue after a dot; another element may follow without one.
        if (!this.matchValue('.') && !this.checkValue('}') && !this.startsElement()) {
          throw this.error(`Expected ., } or a graph pattern, got ${this.peek().value}`);
        }
        continue;
      }
      this.matchValue('.');
    }
    this.bodyBnodeLabels = previous;
    this.bgp++;
    return { type: 'group', elements };
  }

  bodyBlankNodeVariable(label) {
    this.labelPatterns ??= new Map();
    const at = this.labelPatterns.get(label);
    if (at !== undefined && at !== this.bgp) throw this.error(`the blank node _:${label} is used in two basic graph patterns`);
    this.labelPatterns.set(label, this.bgp);
    return super.bodyBlankNodeVariable(label);
  }

  // A triple pattern's subject needs a predicate, unless it is a blank
  // node with properties of its own.
  parseTripleStatement(options = {}) {
    const subject = this.parseGraphNode({ ...options, position: 'subject' });
    const properties = this.parsePropertyListForSubject(subject.term, options);
    if (!properties.length && !subject.triples.length) throw this.error('a triple pattern needs a predicate and an object');
    return [...subject.triples, ...properties];
  }

  // In a pattern, an anonymous blank node [] may stand for a triple term's
  // subject or object; in data and expressions, a triple term's subject is
  // an IRI, a blank node or a variable.
  parseTripleTermAfterOpen(options = {}) {
    const s = this.parseAnonymousOr(options, () => this.parseTerm(options));
    const pattern = options.context === 'body' || options.context === 'head';
    if (s.type === 'literal' || (s.type === 'triple' && !pattern)) throw this.error(`a triple term's subject may not be a ${s.type === 'triple' ? 'triple term' : 'literal'}`);
    const p = this.parseVerbTerm(options);
    const o = this.parseAnonymousOr(options, () => this.parseTerm(options));
    this.expectValue(')>>');
    return { type: 'triple', s, p, o };
  }

  parseReifiedTripleComponent(options = {}) {
    if (this.checkValue('<<')) return this.parseReifiedTripleNode(options);
    return { term: this.parseAnonymousOr(options, () => this.parseTerm(options)), triples: [] };
  }

  parseAnonymousOr(options, parse) {
    if (options.context !== 'body' || !this.checkValue('[') || this.peekN(1).value !== ']') return parse();
    this.advance();
    this.advance();
    return this.freshGraphNode(options);
  }

  parseTerm(options = {}) {
    const token = this.peek();
    if (token.type === 'word' && /^(true|false)$/i.test(token.value)) {
      this.advance();
      return { type: 'literal', value: token.value.toLowerCase() === 'true', datatype: 'http://www.w3.org/2001/XMLSchema#boolean', lang: null, langDir: null };
    }
    if (token.type === 'word' && token.value.startsWith('_:') && token.value.includes(':', 2)) throw this.error(`invalid blank node label ${token.value}`);
    return super.parseTerm(options);
  }

  // A property path: alternatives of sequences of elements, each an IRI,
  // a negated property set or a bracketted path, inverted with ^ and
  // repeated with ?, * or +. A plain IRI is a predicate.
  parseVerbPathOrSimple(options = {}) {
    if (this.checkType('variable')) return this.parseTerm(options);
    return this.parsePathAlternative();
  }

  parsePathAlternative() {
    const parts = [this.parsePathSequence()];
    while (this.matchValue('|')) parts.push(this.parsePathSequence());
    return parts.length === 1 ? parts[0] : { type: 'path', kind: 'alternative', parts };
  }

  parsePathSequence() {
    const parts = [this.parsePathEltOrInverse()];
    while (this.matchValue('/')) parts.push(this.parsePathEltOrInverse());
    return parts.length === 1 ? parts[0] : { type: 'path', kind: 'sequence', parts };
  }

  parsePathEltOrInverse() {
    if (this.matchValue('^')) return { type: 'path', kind: 'inverse', path: this.parsePathElt() };
    return this.parsePathElt();
  }

  parsePathElt() {
    const path = this.parsePathPrimary();
    const kind = { '?': 'zeroOrOne', '*': 'zeroOrMore', '+': 'oneOrMore' }[this.peek().type === 'operator' ? this.peek().value : ''];
    if (!kind) return path;
    this.advance();
    return { type: 'path', kind, path };
  }

  parsePathPrimary() {
    if (this.matchValue('(')) {
      const path = this.parsePathAlternative();
      this.expectValue(')');
      return path;
    }
    if (this.matchValue('!')) {
      const members = [];
      const one = () => {
        const inverse = this.matchValue('^');
        members.push({ inverse, iri: this.parseIRIValue().value });
      };
      if (this.matchValue('(')) {
        if (!this.checkValue(')')) {
          one();
          while (this.matchValue('|')) one();
        }
        this.expectValue(')');
      } else one();
      return { type: 'path', kind: 'negated', members };
    }
    const token = this.peek();
    if (token.type !== 'iri' && token.type !== 'word') throw this.error(`Expected a path, got ${token.value}`);
    return { type: 'iri', value: this.parseIRIValue().value };
  }

  // A property list ends at a graph pattern keyword after a semicolon.
  parsePropertyListForSubject(subject, options = {}, terminators = ['}', '|}', ']']) {
    const triples = [];
    while (!(terminators.some((value) => this.checkValue(value)) || this.checkValue('.') || this.startsElement())) {
      const predicate = options.allowPath ? this.parseVerbPathOrSimple(options) : this.parseVerbTerm(options);
      do {
        const object = this.parseGraphNode({ ...options, position: 'object' });
        triples.push(...object.triples);
        const triple = { s: subject, p: predicate, o: object.term };
        triples.push(triple, ...this.parseAnnotationsForTriple(triple, options));
      } while (this.matchValue(','));
      if (!this.matchValue(';')) break;
      while (this.matchValue(';'));
    }
    return triples;
  }

  startsElement() {
    return this.checkValue('{') || ['FILTER', 'BIND', 'VALUES', 'OPTIONAL', 'MINUS', 'GRAPH', 'SERVICE', 'UNFOLD'].some((word) => this.checkWord(word));
  }

  parseSubSelect() {
    this.expectWord('SELECT');
    const query = { form: 'select', distinct: false, reduced: false, projection: null, groupBy: [], having: [], orderBy: [],
      limit: null, offset: null, values: null };
    this.parseProjection(query);
    this.matchWord('WHERE');
    query.where = this.parseGroupGraphPattern();
    this.parseSolutionModifiers(query);
    if (this.matchWord('VALUES')) query.values = this.parseDataBlock();
    return query;
  }

  // VALUES ?v { ... } or VALUES (?v ...) { (...) ... }, UNDEF as null.
  parseDataBlock() {
    const variables = [];
    const rows = [];
    if (this.is('variable')) {
      variables.push(this.advance().value);
      this.expectValue('{');
      while (!this.matchValue('}')) rows.push([this.parseDataValue()]);
      return { type: 'values', variables, rows };
    }
    this.expectValue('(');
    while (!this.matchValue(')')) {
      const variable = this.expectType('variable').value;
      if (variables.includes(variable)) throw this.error(`VALUES names ?${variable} twice`);
      variables.push(variable);
    }
    this.expectValue('{');
    while (!this.matchValue('}')) {
      this.expectValue('(');
      const row = [];
      while (!this.matchValue(')')) row.push(this.parseDataValue());
      if (row.length !== variables.length) throw this.error(`a VALUES row has ${row.length} values for ${variables.length} variables`);
      rows.push(row);
    }
    return { type: 'values', variables, rows };
  }

  parseDataValue() {
    if (this.matchWord('UNDEF')) return null;
    if (this.is('variable')) throw this.error('VALUES data may not contain variables');
    const term = this.parseTerm({ context: 'data' });
    if (term.type === 'blank') throw this.error('VALUES data may not contain blank nodes');
    return term;
  }

  parsePrimaryExpression() {
    const token = this.peek();
    if (token.type === 'word') {
      const word = token.value.toUpperCase();
      if (word === 'EXISTS' || (word === 'NOT' && this.peekN(1).type === 'word' && this.peekN(1).value.toUpperCase() === 'EXISTS')) {
        this.advance();
        const negated = word === 'NOT';
        if (negated) this.advance();
        return { type: 'exists', negated, group: this.parseGroupGraphPattern() };
      }
      if (AGGREGATES.has(word) && this.peekN(1).value === '(') {
        this.advance();
        return this.parseAggregate(word);
      }
      if (token.value.startsWith('_:')) throw this.error('an expression may not contain a blank node');
      if (word === 'TRUE' || word === 'FALSE') {
        this.advance();
        return { type: 'literal', value: word === 'TRUE' };
      }
      if (QUERY_BUILTINS.has(word) && this.peekN(1).value === '(') {
        this.advance();
        return this.parseFunctionCallAfterName(word);
      }
    }
    return super.parsePrimaryExpression();
  }

  parseAggregate(name) {
    this.expectValue('(');
    const distinct = this.matchWord('DISTINCT');
    let argument = null;
    if (name === 'COUNT' && this.matchValue('*')) argument = '*';
    else argument = this.parseExpression();
    let separator = null;
    if (name === 'GROUP_CONCAT' && this.matchValue(';')) {
      this.expectWord('SEPARATOR');
      this.expectValue('=');
      separator = this.expectType('string').value;
    }
    // FOLD(?v) makes a list and FOLD(?k, ?v) a map, of the group's
    // solutions in the order of an ORDER BY of their own.
    if (name === 'FOLD') {
      const value = this.matchValue(',') ? this.parseExpression() : null;
      let orderBy = [];
      if (this.matchWord('ORDER')) {
        this.expectWord('BY');
        orderBy = this.parseOrderConditions();
      }
      this.expectValue(')');
      return { type: 'aggregate', name, distinct, argument, value, orderBy };
    }
    this.expectValue(')');
    return { type: 'aggregate', name, distinct, argument, separator };
  }
}

// Parse a query's text. Options: base (IRI) and filename.
export function parseQuery(text, { base = null, filename = '<input>' } = {}) {
  return new QueryParser(String(text), { baseIRI: base, filename, strictGrammar: true }).parseQuery();
}
