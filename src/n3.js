// N3 documents compiled to Logic Script (LS) programs.
//
// Every N3 statement becomes rdf(Subject, Predicate, Object): the document's
// own triples are facts, and a run concludes the triples its forward rules
// derive that were not already facts. Rules become LS rules:
//
//   { B } => { H }.        implies(B, H)               forward; restricted(B, H)
//                                                      when H has blank nodes
//   { H } <= { B }.        implied_by(H, B)            backward, one per head triple
//   { B } log:query { H }. implies(B, result(H))       selects the output
//   { B } => false.        contradiction(B)            an inference fuse
//   { B } => ?G.           implies(B, n3_unquote(G))   asserts the formula G
//   { A } log:or { B }     or(A, B)                    in a conclusion or stated
//   { A } log:never true   never(A)                    there, and in a premise
//   { A } log:certain true, { A } log:openCase ?C      ask about cases in a
//                                                      premise (LS-SPEC 6.5)
//
// A rule's ?variables and blank nodes are eyemind variables; a blank node
// only the conclusion mentions is the Skolem term of that firing. A variable
// @forAll declares for the document is a variable of each statement that
// mentions it, so a fact stating it is universal; an existential of the
// document is one individual, its witness a function of the universals it
// stands in their scope with. A conclusion with universals of its own states
// backward rules. A quoted formula is a graph term: its own blank nodes and
// universals are qbnode(Label) and qvar(Name), and a rule's graph pattern
// matches it as a set, up to a one-to-one renaming of those. Built-in
// predicates of a body become goals defined in LS (n3-builtins.js).
import { COMPILED_LIMITS, run } from './engine.js';
import { loadText } from './lang.js';
import { Program, Source } from './program.js';
import { readTerm } from './reader.js';
import { Struct, Var, conjunction, copyResolved, isGround, listFromItems, properListItems } from './terms.js';
import { write } from './writer.js';
import { N3SyntaxError, parseN3, typedLiteral, LOG, NIL, RDF, XSD } from './n3-parser.js';
import { triplesFromEyemind, triplesFromTerms, termToEyemind, tripleToEyemind, writeN3 } from './n3-writer.js';
import { documentIris, readDocuments } from './n3-documents.js';
import { graphScopes, sameFormulas } from './n3-formulas.js';

const MATH = 'http://www.w3.org/2000/10/swap/math#';
const STRING = 'http://www.w3.org/2000/10/swap/string#';
const LIST = 'http://www.w3.org/2000/10/swap/list#';
const GRAPH_CONTENT = 'https://eyereasoner.github.io/eyemind/graph#content';
import { BUILTINS, HELPERS, UNSUPPORTED } from './n3-builtins.js';

class N3CompileError extends Error {}

// A term or atom text as a JavaScript string literal.
const q = (text) => JSON.stringify(text);

const RESERVED = new Set(['Math', 'JSON', 'BigInt', 'Infinity', 'NaN', 'undefined', 'console', 'globalThis',
  'parseInt', 'parseFloat', 'isNaN', 'isFinite']);

// Compile an N3 document. Options: base (IRI), source (a name for the
// header). Returns { program, prefixes, queries } where queries counts the
// log:query rules; with any, the program concludes their result/3 triples.
export function compileN3(text, { base = '', source = 'input', documents, goals = [] } = {}) {
  const doc = parseN3(text, { base });
  return compileN3Document(doc, { source, documents, goals });
}

function compileN3Document(doc, { source = 'input', documents = new Map(), goals = [] } = {}) {
  const facts = [];
  const rules = [];
  const needed = new Set();
  let queries = 0;
  const values = [...SCOPED_OBJECT].some((p) => usesPredicate(doc.triples, p)) ? statedValues(doc.triples) : [];
  // Only a document that mentions rdf:first or rdf:rest can write a
  // list out as triples, so only its built-ins read lists that way.
  const views = ['first', 'rest'].some((name) => mentions(doc.triples, `${RDF}${name}`));
  const { triples, term: witnessed } = withWitnesses(doc.triples);
  // Formulas that are the same are written the same, as the first of them.
  const stated = new Context(false), first = sameFormulas((t) => stated.term(t));
  const interned = (x) => ({ ...x, s: first(x.s), o: first(x.o) });
  const concluded = (t) => (t.t === 'graph' ? { ...t, triples: t.triples.map((x) => (x.p.t === 'iri' && (RULE_IRIS.has(x.p.v) || CASES.has(x.p.v)) ? x : interned(x))) } : t);
  // The backward rules of a predicate that log:table names conclude a tabled
  // relation, so that such a rule can call itself first and still end.
  const backwardHeads = doc.triples.filter((x) => x.p.t === 'iri' && x.p.v === `${LOG}impliedBy` && isFormulaLike(x.s) && isFormulaLike(x.o)).flatMap((x) => triplesOf(x.s));
  const tabled = new Set(doc.triples.filter((x) => x.p.t === 'iri' && x.p.v === `${LOG}table` && x.o.t === 'iri' && usesPredicate(backwardHeads, x.o.v)).map((x) => x.o.v));
  const rulesAsTriples = doc.triples.some((x) => {
    if (x.p.t !== 'iri' || (!RULE_PREDICATES.has(x.p.v) && x.p.v !== `${LOG}query`) || !isFormulaLike(x.s) || !isFormulaLike(x.o)) return false;
    const body = triplesOf(x.p.v === `${LOG}impliedBy` ? x.o : x.s);
    return (x.p.v !== `${LOG}query` && variablePredicate(body)) || [...RULE_PREDICATES].some((p) => usesPredicate(body, p));
  });
  for (const triple of triples) {
    const p = triple.p.t === 'iri' ? triple.p.v : null;
    // A rule is also a triple of the document, its variables quoted, which
    // a rule predicate or a variable predicate can find.
    if (rulesAsTriples && RULE_PREDICATES.has(p) && isFormulaLike(triple.s) && isFormulaLike(triple.o)) facts.push(`fact(${new Context(false).rdf(triple)})`);
    if (p === `${LOG}implies` && isFormulaLike(triple.s) && (isFormulaLike(triple.o) || triple.o.t === 'var')) {
      rules.push(compileRule(triple.s, concluded(triple.o), 'forward', needed, views, values, witnessed));
    } else if (p === `${LOG}impliedBy` && isFormulaLike(triple.s) && isFormulaLike(triple.o)) {
      rules.push(compileRule(triple.o, triple.s, 'backward', needed, views, values, witnessed, tabled));
    } else if (p === `${LOG}query` && isFormulaLike(triple.s) && isFormulaLike(triple.o)) {
      queries++;
      rules.push(compileRule(triple.s, concluded(triple.o), 'query', needed, views, values, witnessed));
    } else if (CASES.has(p)) {
      if (hasVariable(triple)) throw new N3CompileError(`${shortName(p)} is stated with a variable: conclude it in a rule, whose premise says what the variable stands for`);
      const ctx = new Context(false);
      for (const clause of clausesOf(triple)) facts.push(`fact(${alternativesText(clause, ctx)})`);
    } else {
      const ctx = new Context(false, true);
      facts.push(`fact(${ctx.rdf(interned(triple))})`);
    }
  }
  if (tabled.size) rules.push(["tabled('n3_tabled', 3)",
    ...[...tabled].map((p) => `implied_by(rdf(S, iri(${q(p)}), O), n3_tabled(S, iri(${q(p)}), O))`)]);
  if (views) rules.push([
    `implied_by(rdf([H, ..._], iri('${RDF}first'), H), 'true')`,
    `implied_by(rdf([_, ...T], iri('${RDF}rest'), R), n3_view_rest(T, R))`,
    'fact(n3_view_rest([], []))',
    `implied_by(n3_view_rest([H, ...T], [H, ...T]), 'true')`,
  ]);
  // Patterns read from data need the same Unicode adaptation as patterns
  // written directly in a premise. Keep the data itself unchanged.
  for (const literal of [...REGEX_PATTERN.keys()].some((p) => needed.has(p)) ? allStrings(doc.triples) : []) {
    const pattern = unicodePattern(literal.v);
    if (pattern !== literal.v) facts.push(`fact(n3_pattern(${q(literal.v)}, ${q(pattern)}))`);
  }
  // The documents log:semantics and log:content read, fetched beforehand.
  let documentNumber = 0;
  const fetchedFormulas = [];
  for (const [iri, document] of documents) {
    const ctx = new Context(false);
    const subject = `iri(${q(iri)})`;
    // Errors are written as N3 reasoners write them:
    // error(dereference_failed,IRI) and error(parse_error,Message).
    if (document.error !== undefined) {
      facts.push(`fact(n3_document_error(${subject}, ${q(`error(dereference_failed,${iri.replace(/#.*$/, '')})`)}))`);
      continue;
    }
    facts.push(`fact(n3_content(${subject}, ${q(document.text)}))`);
    try {
      const parsed = parseN3(document.text, { base: iri.replace(/#.*$/, '') });
      // Its blank nodes are its own, apart from any other document's.
      const label = `d${++documentNumber}`;
      const own = (t) => (t.t === 'bnode' ? { ...t, scope: `${label}.${t.scope}` } : t.t === 'list' ? { ...t, items: t.items.map(own) }
        : t.t === 'graph' ? { ...t, triples: t.triples.map(ownTriple) } : t.t === 'triple' ? ownTriple(t) : t);
      const ownTriple = (x) => ({ ...x, s: own(x.s), p: own(x.p), o: own(x.o) });
      const formula = first({ t: 'graph', triples: parsed.triples.map(ownTriple), scope: 0 });
      facts.push(`fact(n3_semantics(${subject}, ${ctx.term(formula)}))`);
      fetchedFormulas.push(formula);
    } catch (error) {
      if (!(error instanceof N3SyntaxError)) throw error;
      facts.push(`fact(n3_document_error(${subject}, ${q(`error(parse_error,${error.message})`)}))`);
    }
  }
  // Keep the closures of stated and fetched formulas in the source.
  const known = new Set();
  if (usesPredicate(doc.triples, `${LOG}conclusion`)) {
    const ctx = new Context(false);
    // The blank nodes of a named graph of RDF data, of scope 0, are the document's.
    for (const formula of statedFormulas(doc.triples).map((t) => (t.scope === 0 ? t : first(t)))) {
      const key = ctx.term(formula);
      if (known.has(key)) continue;
      known.add(key);
      facts.push(`fact(n3_conclusion_of(${key}, ${ctx.term(closure(formula))}))`);
    }
    for (const formula of fetchedFormulas) {
      let closed;
      try {
        closed = closure(formula);
      } catch (error) {
        if (error instanceof N3CompileError || error?.name === 'EyemindError') continue;
        throw error;
      }
      facts.push(`fact(n3_conclusion_of(${ctx.term(formula)}, ${ctx.term(closed)}))`);
    }
  }
  // log:parsedAsN3 reads the strings the document states that are N3, parsed
  // now.
  if (usesPredicate(doc.triples, `${LOG}parsedAsN3`)) {
    for (const literal of statedStrings(doc.triples)) {
      let parsed;
      try {
        parsed = parseN3(literal.v);
      } catch (error) {
        if (error instanceof N3SyntaxError) continue;
        throw error;
      }
      const ctx = new Context(false);
      facts.push(`fact(n3_parsed(${ctx.term(literal)}, ${ctx.term(first({ t: 'graph', triples: parsed.triples, scope: 0 }))}))`);
    }
  }
  const lines = [
    `// Generated by eyemind from ${source.replace(/[\r\n]/g, ' ')}, Notation3.`,
    '// Each N3 triple is rdf(Subject, Predicate, Object). Without a log:query',
    '// the conclusions are the triples the forward rules derive.',
    ...facts,
    ...rules.flat(),
  ];
  if (queries > 0) lines.push('query(result(S, P, O))');
  const library = libraryText(needed);
  if (library) lines.push('', '// N3 built-ins.', library);
  const program = `${lines.join('\n')}\n`;
  return { program: needed.has(`${LOG}conclusion`) ? completeClosures(program, goals) : program, prefixes: doc.prefixes, queries };
}

// The deductive closure of a formula: its own triples, rules included, and
// those its rules derive, run as a program of its own.
const CLOSURE_LIMITS = { maxDepth: 1000000, maxIterations: 100000, maxInferences: 100000000 };

function closeFormula(formula) {
  const { program } = compileN3Document({ triples: formula.triples, prefixes: new Map() }, { source: 'a formula' });
  return run(loadText(program, 'formula.js'), CLOSURE_LIMITS);
}

export function closure(formula) {
  const result = closeFormula(formula);
  const derived = triplesFromEyemind(result.answers.join('\n')).triples;
  return { t: 'graph', triples: [...formula.triples, ...derived.map(([s, p, o]) => ({ s: fromEyemind(s), p: fromEyemind(p), o: fromEyemind(o) }))], scope: formula.scope };
}

// Discover the ground closure calls that the program actually reaches.
// Stop at the first missing input, add its closure and replay from the
// source. In particular, a missing closure must never make negation
// succeed in a run that goes on to discover further calls.
function completeClosures(source, goals) {
  let program = source;
  const missing = {};
  let loaded = loadText(program, 'compiled.n3.js');
  const known = new Set(loaded.sources.filter((s) => s.kind === 'fact' && s.head.name === 'n3_conclusion_of')
    .map((s) => write(s.head.args[0])));
  for (let count = 0; count <= CLOSURE_LIMITS.maxIterations; count++) {
    let input;
    try {
      const observeGoal = {
        key: 'n3_conclusion_of/2',
        visit(goal, env) {
          const value = copyResolved(goal.args[0], env);
          if (!(value instanceof Struct) || value.name !== 'graph' || value.args.length !== 1 || !isGround(value)) return;
          const id = write(value);
          if (known.has(id)) return;
          known.add(id);
          input = value;
          throw missing;
        },
      };
      run(loaded, { ...CLOSURE_LIMITS, goals, observeGoal });
      return program;
    } catch (error) {
      if (error !== missing) throw error;
    }
    const triples = properListItems(input.args[0]);
    if (triples === null || !triples.every((t) => t instanceof Struct && t.name === 'rdf' && t.args.length === 3)) continue;
    const formula = fromEyemind(input, { nextScope: 0 });
    const derived = closeFormula(formula).conclusions.filter((t) => t instanceof Struct && t.name === 'rdf' && t.args.length === 3);
    const closed = new Struct('graph', [listFromItems([...triples, ...derived])]);
    program += `fact(n3_conclusion_of(${jsTerm(input)}, ${jsTerm(closed)}))\n`;
    loaded = loadText(program, 'compiled.n3.js');
  }
  throw new N3CompileError('log:conclusion exceeded the limit on distinct formulas');
}

// Use the same numeric spelling as generated JavaScript elsewhere.
function jsTerm(term) {
  if (term instanceof Var) return `qvar(${q(term.name)})`;
  if (typeof term === 'number') return `float(${Object.is(term, -0) ? '-0' : String(term)})`;
  if (term instanceof Struct) return `struct(${[q(term.name), ...term.args.map(jsTerm)].join(', ')})`;
  return write(term);
}

// An eyemind conclusion as the parsed term n3-to-eyemind wrote it from. A
// blank node keeps its label, and a Skolem term becomes one labelled by its
// text, the same for the same firing.
function fromEyemind(t, input = null, ruleScope = null) {
  const convert = (term) => fromEyemind(term, input, ruleScope);
  if (typeof t === 'bigint') return { t: 'int', v: t };
  if (t === '[]') return { t: 'list', items: [] };
  if (!(t instanceof Struct)) throw new N3CompileError(`a closure holds a term N3 cannot state: ${write(t)}`);
  const [a, b, c] = t.args;
  switch (`${t.name}/${t.args.length}`) {
    case 'iri/1': return { t: 'iri', v: a };
    case 'bnode/2':
      return input ? { t: 'compiled', text: jsTerm(t) } : { t: 'bnode', v: typeof b === 'string' ? b : write(t), scope: 0 };
    case 'skolem/3':
      return input ? { t: 'compiled', text: jsTerm(t) } : { t: 'bnode', v: write(t), scope: 0 };
    case 'qvar/1': return { t: 'var', v: a, scope: input ? 0 : undefined };
    case 'qbnode/1':
      return input && ruleScope === null ? { t: 'compiled', text: jsTerm(t) } : { t: 'bnode', v: a, scope: ruleScope ?? 0 };
    case 'triple/3': return { t: 'triple', s: convert(a), p: convert(b), o: convert(c) };
    case 'literal/2':
      if (b instanceof Struct && b.name === 'lang') return { t: 'literal', v: a, lang: b.args[0], dir: b.args[1] ?? null, dt: '' };
      return { t: 'literal', v: a, dt: b.args[0] };
    case 'graph/1': {
      const scope = input ? ++input.nextScope : 0;
      const triples = listOf(a).map((x) => {
        const [s, p, o] = x.args;
        const quotedRule = input && p instanceof Struct && p.name === 'iri' && RULE_IRIS.has(p.args[0]);
        const arg = (term) => fromEyemind(term, input, quotedRule || ruleScope !== null ? scope : null);
        return { s: arg(s), p: arg(p), o: arg(o) };
      });
      return { t: 'graph', scope, triples };
    }
    case './2': return { t: 'list', items: listOf(t).map(convert) };
    default: throw new N3CompileError(`a closure holds a term N3 cannot state: ${write(t)}`);
  }
}

function listOf(t) {
  const items = [];
  for (; t instanceof Struct && t.name === '.'; t = t.args[1]) items.push(t.args[0]);
  return items;
}

// Whether any term of the triples, at any depth, is the IRI.
function mentions(triples, iri) {
  const term = (t) => (t.t === 'iri' ? t.v === iri : t.t === 'graph' ? mentions(t.triples, iri)
    : t.t === 'list' ? t.items.some(term) : t.t === 'triple' ? [t.s, t.p, t.o].some(term) : false);
  return triples.some((x) => [x.s, x.p, x.o].some(term));
}

function usesPredicate(triples, iri) {
  return triples.some((x) => (x.p.t === 'iri' && x.p.v === iri) || [x.s, x.o].some((t) => termUses(t, iri)));
}
function termUses(t, iri) {
  if (t.t === 'graph') return usesPredicate(t.triples, iri);
  if (t.t === 'list') return t.items.some((x) => termUses(x, iri));
  return false;
}

// The plain strings the document's own facts state, each once.
function statedStrings(triples) {
  const found = new Map();
  const visit = (t) => {
    if (t.t === 'literal' && t.dt === `${XSD}string`) found.set(t.v, t);
    else if (t.t === 'list') t.items.forEach(visit);
  };
  for (const x of triples) [x.s, x.o].forEach(visit);
  return [...found.values()];
}

function allStrings(triples) {
  const found = statedStrings(triples);
  for (const x of triples) for (const t of [x.s, x.o]) {
    if (t.t === 'graph') found.push(...allStrings(t.triples));
  }
  return found;
}

// Values stated as data, including RDF collections. Specializing a scoped
// call to these formulas keeps its calls visible to dependency analysis.
function statedValues(triples) {
  const values = [];
  const expand = (t, seen = new Set()) => {
    if (t.t === 'list') return { ...t, items: t.items.map((x) => expand(x, seen)) };
    if (t.t !== 'bnode') return t;
    const key = bnodeKey(t);
    if (seen.has(key)) return t;
    const same = (x) => x.s.t === 'bnode' && bnodeKey(x.s) === key && x.p.t === 'iri';
    const first = triples.find((x) => same(x) && x.p.v === `${RDF}first`);
    const rest = triples.find((x) => same(x) && x.p.v === `${RDF}rest`);
    if (!first || !rest) return t;
    const next = new Set([...seen, key]);
    const tail = expand(rest.o, next);
    return tail.t === 'list' ? { t: 'list', items: [expand(first.o, next), ...tail.items] } : t;
  };
  for (const x of triples) {
    if (x.p.t === 'iri' && RULE_PREDICATES.has(x.p.v)) continue;
    for (const t of [x.s, x.o]) {
      const value = expand(t);
      if (value.t === 'list') values.push({ term: t, value });
    }
  }
  return values;
}

// The formulas the document's own facts state, each once, outermost first.
function statedFormulas(triples) {
  const found = [];
  const visit = (t) => {
    if (t.t === 'graph') found.push(t);
    else if (t.t === 'list') t.items.forEach(visit);
  };
  for (const x of triples) {
    const rule = x.p.t === 'iri' && [`${LOG}implies`, `${LOG}impliedBy`, `${LOG}query`].includes(x.p.v) && isFormulaLike(x.s) && isFormulaLike(x.o);
    if (!rule) [x.s, x.o].forEach(visit);
  }
  return found;
}

const RULE_PREDICATES = new Set([`${LOG}implies`, `${LOG}impliedBy`]);

// Whether a pattern, at any depth of quoted formulas, has a variable predicate.
function variablePredicate(triples) {
  const term = (t) => (t.t === 'graph' ? variablePredicate(t.triples) : t.t === 'list' ? t.items.some(term) : false);
  return triples.some((x) => x.p.t === 'var' || x.p.t === 'bnode' || term(x.s) || term(x.o));
}

// The predicates about cases. log:or and log:never state alternatives and
// denials; log:certain and log:openCase ask what holds in every case, and for
// a case in which something does not.
const CASES = new Set(['or', 'never', 'certain', 'openCase'].map((name) => `${LOG}${name}`));

const hasVariable = (x) => [...keysOfTriple(x)].some((key) => key.startsWith('v:'));
const isTrue = (t) => t.t === 'literal' && t.dt === `${XSD}boolean` && t.v === 'true';

// The triples of a formula about cases, or the object that log:never and
// log:certain have, checked.
function caseTriples(t, name) {
  if (t.t !== 'graph' || !t.triples.length) throw new N3CompileError(`${name} needs a formula of triples, as in { :car a :Green }`);
  if (graphLocals(t).some(({ kind }) => kind === 'e')) throw new N3CompileError(`${name} has a blank node in its formula: use a variable that the premise binds, or an IRI`);
  return t.triples;
}
function affirmed(x) {
  if (!isTrue(x.o)) throw new N3CompileError(`${shortName(x.p.v)} takes the object true, as in { :car a :Green } ${shortName(x.p.v)} true`);
  return caseTriples(x.s, shortName(x.p.v));
}

// What a stated or concluded triple about cases says, as clauses that all
// hold: each a list of alternatives { never, triple }. Of { A. B } log:or { C }
// both A or C and B or C hold, and { A. B } log:never true denies A or B.
function clausesOf(x) {
  const p = x.p.t === 'iri' ? x.p.v : null;
  const name = shortName(p ?? '');
  if (p === `${LOG}or`) {
    const [left, right] = [x.s, x.o].map((t) => caseTriples(t, name).flatMap(clausesOf));
    return left.flatMap((one) => right.map((other) => [...one, ...other]));
  }
  if (p === `${LOG}never`) {
    return [affirmed(x).map(clausesOf).map((clauses) => {
      if (clauses.length > 1 || clauses[0].length > 1 || clauses[0][0].never) throw new N3CompileError(`${name} denies triples, not log:or or log:never`);
      return { never: true, triple: clauses[0][0].triple };
    })];
  }
  if (CASES.has(p)) throw new N3CompileError(`${name} asks about cases, so it belongs in a premise`);
  if (p === null || !isPlainTriple(x) || UNSUPPORTED.has(p) || RULE_IRIS.has(p)) throw new N3CompileError(`an alternative is a triple with a property of its own, not ${p === null ? 'a variable one' : name}`);
  return [[{ never: false, triple: x }]];
}

function alternativesText(clause, ctx) {
  const texts = clause.map(({ never, triple }) => (never ? `never(${ctx.rdf(quotedLocals(triple))})` : ctx.rdf(quotedLocals(triple))));
  return texts.reduceRight((rest, text) => `or(${text}, ${rest})`);
}

const isFormulaLike = (t) => t.t === 'graph' || (t.t === 'literal' && t.dt === `${XSD}boolean`);
const isFalse = (t) => t.t === 'literal' && t.dt === `${XSD}boolean` && t.v === 'false';
const triplesOf = (t) => (t.t === 'graph' ? t.triples : []);

// The definitions a program's built-ins need, each once, helpers first.
function libraryText(needed) {
  const done = new Set();
  const out = [];
  const visit = (name, entry) => {
    if (done.has(name)) return;
    done.add(name);
    for (const dep of entry.needs ?? []) visit(dep, HELPERS[dep]);
    if (entry.text) out.push(entry.text.trim());
  };
  for (const name of [...needed].sort()) visit(name, BUILTINS.get(name) ?? HELPERS[name]);
  return out.join('\n');
}

// The document's blank nodes, at any depth, as witness terms: { t: 'witness',
// label, deps }, deps the universals @forAll declares for the document that
// statements connected through such blank nodes mention, in order. Without
// any, a witness is the blank node itself. Returns { triples, term }, term
// rewriting any term of the document the same way.
function withWitnesses(triples) {
  const isOwn = (t) => (t.t === 'bnode' || t.t === 'var') && t.scope === 0;
  // A rule stored as data keeps its own quick variables. Preserve a
  // document quantifier or a binding shared with the enclosing fact.
  const quoted = new Map(), changed = new Set();
  const owns = triples.map((x) => {
    const own = [], inner = [];
    const visit = (t, scope = null) => {
      if (scope !== null && t.t === 'var' && t.scope === 0 && !t.declared) inner.push([t, scope]);
      else if (isOwn(t)) own.push(t);
      else if (t.t === 'list') t.items.forEach((u) => visit(u, scope));
      else if (t.t === 'graph') {
        for (const y of t.triples) {
          const local = !isRule(x) && isRule(y) ? t.scope : scope;
          for (const u of [y.s, y.p, y.o]) visit(u, local);
        }
      } else if (t.t === 'triple') for (const u of [t.s, t.p, t.o]) visit(u, scope);
    };
    for (const u of [x.s, x.p, x.o]) visit(u);
    if (own.length || inner.length) changed.add(x);
    for (const [t, scope] of inner) {
      if (!own.some((v) => v.t === 'var' && v.v === t.v)) quoted.set(t, scope);
    }
    return own;
  });
  if (!changed.size) return { triples, term: (t) => t };
  const parent = new Map();
  const find = (k) => {
    let root = k;
    while (parent.get(root) !== root) root = parent.get(root);
    for (let next; k !== root; k = next) { next = parent.get(k); parent.set(k, root); }
    return root;
  };
  const universals = new Map();
  // Only a document that declares universals connects its blank nodes.
  const declared = owns.some((own) => own.some((t) => t.t === 'var'));
  for (const own of declared ? owns : []) {
    const blanks = own.filter((t) => t.t === 'bnode').map(bnodeKey);
    for (const k of blanks) if (!parent.has(k)) { parent.set(k, k); universals.set(k, new Map()); }
    for (const k of blanks.slice(1)) {
      const [a, b] = [find(blanks[0]), find(k)];
      if (a !== b) { parent.set(b, a); for (const [key, v] of universals.get(b)) universals.get(a).set(key, v); }
    }
    if (blanks.length) for (const t of own) if (t.t === 'var') universals.get(find(blanks[0])).set(t.v, t);
  }
  const term = (t) => {
    if (quoted.has(t)) return { ...t, scope: quoted.get(t) };
    if (t.t === 'bnode' && t.scope === 0) {
      const deps = declared ? [...universals.get(find(bnodeKey(t))).values()] : [];
      return { t: 'witness', label: bnodeLabel(t), deps };
    }
    return withParts(t, term);
  };
  const triple = (x) => tripleOf(x, term);
  return { triples: triples.map((x) => changed.has(x) ? triple(x) : x), term };
}

// A term with its parts, or a triple with its terms, each replaced by what
// term gives for it.
const tripleOf = (x, term) => ({ ...x, s: term(x.s), p: term(x.p), o: term(x.o) });

function withParts(t, term) {
  if (t.t === 'list') return { ...t, items: t.items.map(term) };
  if (t.t === 'graph') return { ...t, triples: t.triples.map((x) => tripleOf(x, term)) };
  return t.t === 'triple' ? tripleOf(t, term) : t;
}

// Naming for one clause: variables for ?names and, in rules, blank nodes.
// A fact's universals are the variables @forAll declares for the document.
class Context {
  constructor(inRule, universals = false) {
    this.inRule = inRule;
    this.universals = universals;
    this.names = new Map();
    this.used = new Set();
    this.anonymous = new Set();
    this.anonCount = 0;
    this.quoted = null;
  }

  name(key, hint) {
    if (this.names.has(key)) return this.names.get(key);
    let base;
    if (this.anonymous.has(key)) {
      // A variable only a negation mentions: _N names are anonymous to it.
      do base = `_${++this.anonCount}`; while (this.used.has(base));
    } else {
      base = hint.replace(/[^A-Za-z0-9_]/g, '_');
      if (/^[a-z]/.test(base)) base = base[0].toUpperCase() + base.slice(1);
      if (!/^[A-Z]/.test(base) || RESERVED.has(base) || base.startsWith('VAR_')) base = `V${base}`;
      let name = base;
      for (let k = 2; this.used.has(name); k++) name = `${base}_${k}`;
      base = name;
    }
    this.used.add(base);
    this.names.set(key, base);
    return base;
  }

  term(t) {
    if (this.quoted && (t.t === 'var' || (t.t === 'bnode' && this.inRule))) {
      const key = t.t === 'var' ? `v:${t.v}` : bnodeKey(t);
      if (this.quoted.has(key)) return t.t === 'var' ? `qvar(${q(t.v)})` : `qbnode(${q(t.v.replace(/^#/, 'b'))})`;
    }
    switch (t.t) {
      case 'iri': return `iri(${q(t.v)})`;
      // Outside rules a variable belongs to a quoted formula: a constant.
      case 'var': return this.inRule || (this.universals && t.scope === 0) ? this.name(`v:${t.v}`, t.v) : `qvar(${q(t.v)})`;
      case 'witness':
        return t.deps.length ? `bnode('n3', [${[q(t.label), ...t.deps.map((x) => this.term(x))].join(', ')}])` : `bnode('n3', ${q(t.label)})`;
      case 'bnode':
        if (this.inRule) return this.name(bnodeKey(t), `B${t.v.replace(/^#/, '')}`);
        // A quoted formula's own blank node is a variable of that formula.
        return t.scope === 0 ? `bnode('n3', ${q(bnodeLabel(t))})` : `qbnode(${q(bnodeLabel(t))})`;
      case 'local': return `${t.kind}(${q(t.label)})`;
      case 'compiled': return t.text;
      case 'int': return t.v >= -(2n ** 53n) && t.v <= 2n ** 53n ? String(t.v) : `${t.v}n`;
      case 'literal':
        if (t.lang) return `literal(${q(t.v)}, ${t.dir ? `lang(${q(t.lang)}, ${q(t.dir)})` : `lang(${q(t.lang)})`})`;
        return `literal(${q(t.v)}, datatype(${q(t.dt)}))`;
      case 'list': return `[${t.items.map((x) => this.term(x)).join(', ')}]`;
      case 'graph': return `graph([${t.triples.map((x) => this.rdf(x)).join(', ')}])`;
      case 'triple': return `triple(${this.term(t.s)}, ${this.term(t.p)}, ${this.term(t.o)})`;
      default: throw new N3CompileError(`unknown term ${t.t}`);
    }
  }

  rdf(x, name = 'rdf') {
    return `${name}(${this.term(x.s)}, ${this.term(x.p)}, ${this.term(x.o)})`;
  }
}

const bnodeKey = (t) => `b:${t.scope}:${t.v}`;
const bnodeLabel = (t) => (t.scope === 0 ? t.v : `${t.v}.${t.scope}`);

// Variable keys a term mentions, rule blank nodes included.
function keysOf(t, out = new Set()) {
  if (t.t === 'var') out.add(`v:${t.v}`);
  else if (t.t === 'bnode') out.add(bnodeKey(t));
  else if (t.t === 'witness') t.deps.forEach((x) => keysOf(x, out));
  else if (t.t === 'list') t.items.forEach((x) => keysOf(x, out));
  else if (t.t === 'graph') t.triples.forEach((x) => keysOfTriple(x, out));
  else if (t.t === 'triple') keysOfTriple(t, out);
  return out;
}
function keysOfTriple(x, out = new Set()) {
  keysOf(x.s, out);
  keysOf(x.p, out);
  keysOf(x.o, out);
  return out;
}

// Where a regular-expression built-in takes its pattern: the object, or an
// item of the subject list.
const REGEX_PATTERN = new Map([
  [`${STRING}matches`, 'o'], [`${STRING}notMatches`, 'o'], [`${STRING}replace`, 1], [`${STRING}scrape`, 1],
]);

// N3 patterns are often written for regular expressions that let any
// character be escaped, as in "\\:", and a brace stand for itself; eyemind
// reads ECMAScript patterns in Unicode mode, where neither is allowed. A
// constant pattern loses the backslash before other punctuation and has a
// brace that is no quantifier escaped, which means the same.
function unicodePattern(pattern) {
  let out = '';
  let inClass = false;
  for (let i = 0; i < pattern.length; i++) {
    const c = pattern[i];
    if (c === '\\' && i + 1 < pattern.length) {
      const next = pattern[++i];
      // \p{L}, \P{L} and \u{1F600} keep their braces.
      const braced = /^[pPu]\{[^}]*\}/.exec(pattern.slice(i));
      if (braced) {
        out += `\\${braced[0]}`;
        i += braced[0].length - 1;
      } else out += /[A-Za-z0-9^$.*+?()[\]{}|/\\-]/.test(next) ? `\\${next}` : next;
    } else if (inClass) {
      if (c === ']') inClass = false;
      out += c;
    } else if (c === '[') {
      inClass = true;
      out += c;
    } else if (c === '{') {
      const quantifier = /^\{[0-9]+(,[0-9]*)?\}/.exec(pattern.slice(i));
      if (quantifier) {
        out += quantifier[0];
        i += quantifier[0].length - 1;
      } else out += '\\{';
    } else out += c === '}' ? '\\}' : c;
  }
  return out;
}

function withPattern(x, where) {
  const fix = (t) => (t.t === 'literal' ? { ...t, v: unicodePattern(t.v) } : t);
  if (where === 'o') return { ...x, o: fix(x.o) };
  if (x.s.t !== 'list' || x.s.items.length <= where) return x;
  const items = [...x.s.items];
  items[where] = fix(items[where]);
  return { ...x, s: { ...x.s, items } };
}

const SCOPED_SUBJECT = new Set([`${LOG}includes`, `${LOG}notIncludes`]);
// The argument positions where a built-in takes a list, which may be written
// out as rdf:first and rdf:rest triples.
const LIST_SUBJECT = new Set([
  ...['sum', 'product', 'difference', 'quotient', 'integerQuotient', 'remainder', 'exponentiation', 'atan2', 'logarithm',
    'min', 'max'].map((n) => `${MATH}${n}`),
  ...['concatenation', 'format', 'replace', 'scrape', 'substring'].map((n) => `${STRING}${n}`),
  ...['dtlit', 'langlit', 'conjunction', 'skolem', 'equalTo', 'notEqualTo'].map((n) => `${LOG}${n}`),
]);
const LIST_OBJECT = new Set([`${LOG}equalTo`, `${LOG}notEqualTo`]);
function takesList(p, position) {
  // list: built-ins take lists on both sides, but for the element of
  // list:in and list:member.
  if (p.startsWith(LIST)) return !(position === 's' && p === `${LIST}in`) && !(position === 'o' && p === `${LIST}member`);
  return position === 's' ? LIST_SUBJECT.has(p) : LIST_OBJECT.has(p);
}
const SCOPED_OBJECT = new Set([`${LOG}collectAllIn`, `${LOG}forAllIn`]);

function compileRule(body, head, kind, needed, views = true, values = [], witnessed = (t) => t, tabled = new Set()) {
  const ctx = new Context(true);
  if (!isFormulaLike(body)) throw new N3CompileError('a rule premise must be a formula');
  const bodyTriples = triplesOf(body);
  const headKeys = keysOf(head);
  // A ?variable or blank node that stands only as the scope of a scoped
  // built-in means the whole store, as in ?SCOPE log:notIncludes { ... }.
  const scopes = scopeTerms(bodyTriples, kind === 'backward' ? headKeys : new Set());
  const outside = (skip) => {
    const keys = new Set(headKeys);
    for (const x of bodyTriples) if (x !== skip) keysOfTriple(x, keys);
    return keys;
  };
  const goals = (triples, negated) => triples.flatMap((x) => goal(x, negated));
  // A collected list used only as the subject of list:length or math:sum
  // gives the same count and sum in any order, so it is collected sorted,
  // which a proof can certify over derived triples (a sum of doubles may
  // round differently in another order).
  const orderFree = (x, list) => {
    if (list.t !== 'var' && list.t !== 'bnode') return false;
    const [listKey] = keysOf(list);
    if (headKeys.has(listKey)) return false;
    return bodyTriples.every((y) => y === x || !keysOfTriple(y).has(listKey) ||
      ((y.p.v === `${LIST}length` || y.p.v === `${MATH}sum`) && y.s.t === list.t && keysOf(y.s).has(listKey) &&
        !keysOf(y.o).has(listKey)));
  };
  // A body triple with variables, none of which another body triple, or an
  // enclosing rule, can bind.
  const unconstrained = (x) => {
    const keys = keysOfTriple(x);
    if (!keys.size || bodyTriples.indexOf(x) < 0 || ![x.s, x.o].every((t) => t.t === 'var' || t.t === 'bnode')) return false;
    // A backward rule's caller binds its conclusion's variables.
    if (kind === 'backward' && [...keys].some((key) => headKeys.has(key))) return false;
    for (const y of bodyTriples) if (y !== x) for (const key of keysOfTriple(y)) if (keys.has(key)) return false;
    return true;
  };
  // How many negations or collections the goal being compiled is inside.
  let closed = 0;
  let listViews = 0;
  const conj = (gs) => (gs.length === 0 ? "'true'" : gs.length === 1 ? gs[0] : `[${gs.join(', ')}]`);

  // Name a negated formula's own variables anonymously, so negation lets
  // them stand for any value.
  const markAnonymous = (formulaTerms, skip) => {
    const out = outside(skip);
    for (const t of formulaTerms) for (const key of keysOf(t)) if (!out.has(key) && !ctx.names.has(key)) ctx.anonymous.add(key);
  };

  // The goals of a formula over the store, or over the formula within: its
  // triples are looked up there, and its built-ins compute as elsewhere.
  function inScope(formula, within, negated) {
    if (within === null) return goals(formula.triples, negated);
    const plain = formula.triples.filter(isPlainTriple);
    const lookup = { s: within, p: { t: 'iri', v: `${LOG}includes` }, o: { ...formula, triples: plain } };
    return [...(plain.length ? goal(lookup, negated) : []), ...goals(formula.triples.filter((y) => !plain.includes(y)), negated)];
  }

  function goal(x, negated) {
    const p = x.p.t === 'iri' ? x.p.v : null;
    if (p === null) return pattern(x, negated);
    if (CASES.has(p)) return cases(x, p);
    if (UNSUPPORTED.has(p)) throw new N3CompileError(`${shortName(p)} is not supported: eyemind has no ${UNSUPPORTED.get(p)}`);
    if (SCOPED_SUBJECT.has(p)) {
      const neg = p === `${LOG}notIncludes`;
      if (x.o.t !== 'graph') {
        // A formula only known when the rule runs; anything else, or the
        // store against a formula not written out, includes nothing.
        if (x.o.t !== 'var' || isScope(x.s, scopes)) return ["'fail'"];
        needed.add('n3_includes');
        return [`${neg ? 'n3_not_includes' : 'n3_includes'}(${ctx.term(x.s)}, ${ctx.term(x.o)})`];
      }
      if (neg && !negated) markAnonymous([x.o], x);
      if (isScope(x.s, scopes)) {
        if (neg) closed++;
        const inner = goals(x.o.triples, negated || neg);
        if (neg) closed--;
        return neg ? [`not(${conj(inner)})`] : inner;
      }
      needed.add('n3_includes');
      // The subject's own variables stand for themselves: inclusion never
      // instantiates them. The object's universals are the subject's.
      const subject = x.s.t === 'graph' ? quotedLocals(x.s) : x.s;
      const call = `${neg ? 'n3_not_includes' : 'n3_includes'}(${ctx.term(subject)}, graph([${x.o.triples.map((y) => ctx.rdf(y)).join(', ')}]))`;
      const universals = graphLocals(x.o).filter((l) => l.kind === 'u');
      if (neg || !universals.length) return [call];
      needed.add('n3_graph_match');
      return [call, `n3_locals([${universals.map((l) => `u(${ctx.term(l.term)})`).join(', ')}], [], _)`];
    }
    if (SCOPED_OBJECT.has(p)) {
      // A call supplied as data is specialized to the stated values. Its
      // formulas then compile like formulas written directly in the rule.
      const count = p === `${LOG}forAllIn` ? 2 : 3;
      if (x.s.t === 'var' || x.s.t === 'bnode') {
        const call = ++listViews;
        const branches = values.filter(({ value }) => value.items.length === count).map(({ term, value }, i) => {
          // A quoted formula's blank nodes are local pattern variables.
          const own = (t) => t.t === 'bnode' ? { ...t, scope: `call${call}.${i}.${t.scope}` }
            : t.t === 'var' ? { ...t, v: `call${call}.${i}.${t.v}` }
            : t.t === 'list' ? { ...t, items: t.items.map(own) }
              : t.t === 'graph' ? { ...t, triples: t.triples.map((y) => ({ s: own(y.s), p: own(y.p), o: own(y.o) })) } : t;
          // The stated term as its fact states it, the document's universals
          // as variables that only select this branch.
          const stated = (t) => t.t === 'var' && t.scope === 0 ? { ...t, v: `stated${call}.${i}.${t.v}` } : t.t === 'witness' ? { ...t, deps: t.deps.map(stated) }
            : t.t === 'list' ? { ...t, items: t.items.map(stated) }
              : t.t === 'graph' ? { ...t, triples: t.triples.map((y) => ({ s: stated(y.s), p: stated(y.p), o: stated(y.o) })) } : t;
          return conj([`unify(${ctx.term(x.s)}, ${ctx.term(stated(witnessed(term)))})`, ...goal({ ...x, s: own(value) }, negated)]);
        });
        return branches.length ? [`or(${branches.join(', ')})`] : ["'fail'"];
      }
      if (x.s.t !== 'list' || x.s.items.length !== count || x.s.items[count === 2 ? 0 : 1].t !== 'graph' ||
          x.s.items[1].t !== 'graph') return ["'fail'"];
      const within = isScope(x.o, scopes) ? null : x.o;
      const formula = within?.t === 'var' || within?.t === 'bnode' ? [`unify(${ctx.term(within)}, graph(_))`] : [];
      closed++;
      try {
        if (p === `${LOG}collectAllIn`) {
          const [template, where, list] = x.s.items;
          const collect = orderFree(x, list) ? 'findall_sorted' : 'findall';
          return [...formula, `${collect}(${ctx.term(template)}, ${conj(inScope(where, within, negated))}, ${ctx.term(list)})`];
        }
        const [where, then] = x.s.items;
        if (!negated) markAnonymous([where, then], x);
        return [...formula, `not(${conj([...inScope(where, within, true), `not(${conj(inScope(then, within, true))})`])})`];
      } finally {
        closed--;
      }
    }
    if (p === `${LIST}map`) {
      // ((L) P) list:map R: the objects of P for each member of L, in order,
      // with the predicate inlined so its dependencies stay precise.
      if (x.s.t !== 'list' || x.s.items.length !== 2) throw new N3CompileError('list:map needs a subject (List Predicate)');
      needed.add('n3_member');
      const [list, pred] = x.s.items.map((t) => ctx.term(t));
      const [e, y] = [ctx.name(`map:e:${++ctx.anonCount}`, 'E_map'), ctx.name(`map:y:${ctx.anonCount}`, 'Y_map')];
      return [`findall(${y}, [n3_member(${e}, ${list}), rdf(${e}, ${pred}, ${y})], ${ctx.term(x.o)})`];
    }
    if (p === `${LOG}parsedAsN3`) {
      // A string written in the rule is parsed now, and compared with the
      // object as a formula; one known when the rule runs is looked up among
      // the strings the document states, parsed now too; text that is not
      // N3 gives no formula.
      if (x.s.t !== 'literal') {
        needed.add(p);
        return [`n3_log_parsedAsN3(${ctx.term(x.s)}, ${ctx.term(x.o)})`];
      }
      let parsed;
      try {
        parsed = parseN3(x.s.v);
      } catch (error) {
        if (error instanceof N3SyntaxError) return ["'fail'"];
        throw error;
      }
      needed.add(`${LOG}equalTo`);
      return [`n3_log_equalTo(${new Context(false).term({ t: 'graph', triples: parsed.triples, scope: 1 })}, ${ctx.term(x.o)})`];
    }
    if ((p === `${LOG}equalTo` || p === `${LOG}notEqualTo`) && [x.s, x.o].some((t) => !['var', 'bnode', 'graph', 'list'].includes(t.t))) {
      // A constant that is no formula: equality is unification.
      return [`${p === `${LOG}equalTo` ? 'unify' : 'not_unify'}(${ctx.term(x.s)}, ${ctx.term(x.o)})`];
    }
    if (p === `${LOG}conclusion` && x.s.t === 'graph') {
      // A formula written in the rule, sharing no variable with it, has its
      // closure worked out now.
      const out = outside(x);
      if (![...keysOf(x.s)].some((key) => out.has(key))) {
        needed.add(p);
        return [`n3_conclusion_result(${new Context(false).term(closure(x.s))}, ${ctx.term(x.o)})`];
      }
    }
    if (REGEX_PATTERN.has(p)) x = withPattern(x, REGEX_PATTERN.get(p));
    const builtin = BUILTINS.get(p);
    if (builtin && !negated && !closed && unconstrained(x)) {
      // Every variable of the built-in is unbound and no other goal of the
      // premise mentions it: nothing can be computed, and the goal holds
      // without binding anything, as in N3 reasoners.
      return [];
    }
    if (builtin) {
      if (builtin.text) needed.add(p);
      // A list a built-in receives may be written out as rdf:first and
      // rdf:rest triples; n3_as_list reads it as a list, and passes anything
      // else on as it is. Inside a negation or collection it would make the
      // rule depend on every rule that concludes such triples, so there it
      // is left out.
      const viewGoals = [];
      const captured = p === `${LOG}conjunction` ? outside(x) : null;
      const arg = (t, item = false) => {
        if (captured && position === 's') t = conjunctionOperand(t, captured);
        // The items of a written list may be written-out lists too.
        if (t.t === 'list' && views && !item && !closed && takesList(p, position)) return `[${t.items.map((i) => arg(i, true)).join(', ')}]`;
        if (!views || closed || !takesList(p, position) || (t.t !== 'var' && t.t !== 'bnode')) return ctx.term(t);
        needed.add('n3_as_list');
        const key = `list:${++listViews}`;
        ctx.anonymous.add(key);
        const view = ctx.name(key, 'L');
        viewGoals.push(`n3_as_list(${ctx.term(t)}, ${view})`);
        return view;
      };
      let position = 's';
      const s = arg(x.s);
      position = 'o';
      const o = arg(x.o);
      return [...viewGoals, `${builtin.goal}(${s}, ${o})`];
    }
    return pattern(x, negated);
  }

  // A premise about cases. The formula's triples are each asked about.
  function cases(x, p) {
    const name = shortName(p);
    if (p === `${LOG}or`) throw new N3CompileError(`${name} belongs in a conclusion: in a premise, write a rule for each alternative`);
    if (p === `${LOG}never` && closed) throw new N3CompileError(`${name} cannot stand inside a negation or collection: ask { { ... } ${name} true } log:certain true there`);
    const literal = (triple) => {
      const [[{ never, triple: inner }, ...more], ...others] = clausesOf(triple);
      if (more.length || others.length) throw new N3CompileError(`${name} asks about a triple, or about one that log:never denies`);
      return never ? `never(${ctx.rdf(quotedLocals(inner))})` : ctx.rdf(quotedLocals(inner));
    };
    if (p === `${LOG}never`) return [literal(x)];
    if (p === `${LOG}certain`) return affirmed(x).map((triple) => `certain(${literal(triple)})`);
    const asked = caseTriples(x.s, name);
    if (asked.length > 1) throw new N3CompileError(`${name} asks about one triple`);
    if (x.o.t !== 'var' && x.o.t !== 'bnode') throw new N3CompileError(`${name} takes a variable as object, for the formula of a case`);
    needed.add('n3_case');
    const key = `case:${++listViews}`;
    if (closed) ctx.anonymous.add(key);
    const found = ctx.name(key, 'Case');
    return [`open_case(${literal(asked[0])}, ${found})`, `n3_case(${found}, ${ctx.term(x.o)})`];
  }

  // An ordinary triple goal. A quoted formula in it matches a formula as a set
  // of triples, up to a one-to-one renaming of the formula's own variables,
  // each kind to its own kind; a rule variable never stands for one of them.
  function pattern(x, negated) {
    const extra = [];
    const rewrite = (t) => {
      if (t.t === 'list') return { ...t, items: t.items.map(rewrite) };
      if (t.t !== 'graph') return t;
      const locals = graphLocals(t);
      const free = [...keysOf(t)].filter((key) => !locals.some((l) => l.key === key));
      // One triple without variables matches by unification alone.
      if (!locals.length && !free.length && t.triples.length <= 1) return t;
      const key = `graph:${++listViews}`;
      if (negated || closed) ctx.anonymous.add(key);
      const name = ctx.name(key, 'G');
      const triples = t.triples.map((y) => ctx.rdf(y)).join(', ');
      const terms = [...locals.map((l) => `${l.kind}(${ctx.term(l.term)})`), ...free.map((k) => `f(${ctx.names.get(k)})`)];
      needed.add('n3_graph_match');
      extra.push(`n3_graph_match(${name}, graph([${triples}]), [${terms.join(', ')}])`);
      return { t: 'compiled', text: name };
    };
    return [ctx.rdf({ s: rewrite(x.s), p: x.p, o: rewrite(x.o) }), ...extra];
  }

  // The premise's goals in written order. A built-in waits for the goals
  // that bind its inputs, when no goal before it certainly binds them: it
  // is then when_ground(Inputs, Goals), which LS runs once Inputs is ground,
  // or else when nothing more of the premise can run (LS-SPEC Section 8.1).
  // Its inputs are a test's every variable, a collection's template and
  // formula, and another built-in's subject, as far as the rest of the rule
  // shares them; one that also runs backward waits for either side. A
  // backward rule's conclusion counts as bound by the goal that calls it: a
  // built-in on it runs where it is written, in the direction the call
  // allows, so that a call with an unbound conclusion fails rather than
  // waiting for a recursive goal that cannot end.
  const inOrder = () => {
    const bound = new Set(kind === 'backward' ? headKeys : []);
    const known = (keys) => [...keys].every((key) => bound.has(key));
    const named = (keys) => `[${[...keys].filter((key) => ctx.names.has(key)).map((key) => ctx.names.get(key)).join(', ')}]`;
    const suppliedLater = (keys, index) => bodyTriples.slice(index + 1).some((y) => {
      if (!isPlainTriple(y) && TESTS.has(y.p.v)) return false;
      const supplied = isPlainTriple(y) ? keysOfTriple(y) : keysOf(y.o);
      return [...keys].some((key) => supplied.has(key));
    });
    return bodyTriples.flatMap((x, index) => {
      const compiled = goal(x, false);
      const p = x.p.t === 'iri' ? x.p.v : null;
      if (isPlainTriple(x)) {
        keysOfTriple(x, bound);
        return compiled;
      }
      let alternatives = null;
      if (REVERSIBLE.has(p)) {
        if (known(keysOf(x.s))) keysOf(x.o, bound);
        else if (known(keysOf(x.o))) keysOf(x.s, bound);
        else alternatives = [keysOf(x.s), keysOf(x.o)];
      } else if (p === `${MATH}exponentiation` && x.s.t === 'list' && x.s.items.length === 2 &&
          known(keysOf(x.o, keysOf(x.s.items[0]))) && !suppliedLater(keysOf(x.s.items[1]), index)) {
        // A base and a power also give the exponent. It is no integer, so an
        // exponent that a later goal supplies, such as 3, is awaited instead.
        keysOf(x.s, bound);
      } else if (known(builtinInputs(x, outside(x)))) {
        builtinBinds(x, bound);
      } else {
        alternatives = [builtinInputs(x, outside(x))];
      }
      if (alternatives === null || !compiled.length) return compiled;
      return [`when_ground([${alternatives.map(named).join(', ')}], ${conj(compiled)})`];
    });
  };
  const premise = conj(inOrder());

  if (isFalse(head)) return [`contradiction(${premise})`];
  // { B } => ?G. asserts the formula B binds ?G to: unquoting.
  if (head.t === 'var') {
    needed.add('n3_unquote');
    return [`implies(${premise}, n3_unquote(${ctx.term(head)}))`];
  }
  const headTriples = triplesOf(head);
  if (headTriples.length === 0) return [];
  // A conclusion about cases is a rule of its own for each of its clauses. An
  // answer of log:query is written as it stands.
  const aboutCases = kind === 'query' ? [] : headTriples.filter((h) => h.p.t === 'iri' && CASES.has(h.p.v));
  if (aboutCases.length) {
    const name = shortName(aboutCases[0].p.v);
    if (kind === 'backward') throw new N3CompileError(`${name} belongs in the conclusion of a forward rule, { ... } => { ... }`);
    const clauses = aboutCases.flatMap(clausesOf);
    const given = keysOf(body);
    for (const key of aboutCases.flatMap((h) => [...keysOfTriple(h)])) {
      if (!given.has(key)) throw new N3CompileError(`the variable ?${key.slice(2)} of ${name} must occur in the premise`);
    }
    const rules = clauses.map((clause) => `implies(${premise}, ${alternativesText(clause, ctx)})`);
    const others = headTriples.filter((h) => !aboutCases.includes(h));
    return others.length ? [...rules, ...compileRule(body, { ...head, triples: others }, kind, needed, views, values, witnessed, tabled)] : rules;
  }
  if (kind === 'backward') {
    return headTriples.map((h) => `implied_by(${ctx.rdf(h, h.p.t === 'iri' && tabled.has(h.p.v) ? 'n3_tabled' : 'rdf')}, ${premise})`);
  }
  // A conclusion's own universals hold of everything: the triples that
  // mention them, or a blank node in their scope, are backward rules, whose
  // blank nodes are witnesses of the universals and the premise's values.
  const own = kind === 'forward' ? headUniversals(head) : new Set();
  if (own.size) {
    const triples = headWitnesses(head, keysOf(body));
    const universal = (h) => !isRuleTriple(h) && [...keysOfTriple(h)].some((key) => own.has(key));
    const backward = triples.filter(universal).map((h) => `implied_by(${ctx.rdf(h)}, ${premise})`);
    const heads = triples.filter((h) => !universal(h)).flatMap((h) => headTerm(h, kind));
    return heads.length ? [`implies(${premise}, ${heads.length === 1 ? heads[0] : `[${heads.join(', ')}]`})`, ...backward] : backward;
  }
  const heads = headTriples.flatMap((h) => headTerm(h, kind));
  // A conclusion with blank nodes of its own is existential: the rule is
  // restricted, firing only where no known values satisfy the conclusion.
  const premiseKeys = keysOf(body);
  const existential = kind === 'forward' && !headTriples.some(isRuleTriple) &&
    headTriples.some((h) => [...keysOfTriple(quotedLocals(h))].some((key) => !premiseKeys.has(key)));
  return [`${existential ? 'restricted' : 'implies'}(${premise}, ${heads.length === 1 ? heads[0] : `[${heads.join(', ')}]`})`];

  // A conclusion: a triple, or a rule the firing states. captured holds the
  // variables the enclosing premises bind; a derived rule's conclusion may
  // state rules in turn.
  function headTerm(h, k, captured = null) {
    const p = h.p.t === 'iri' ? h.p.v : null;
    if (k === 'forward' && (p === `${LOG}implies` || p === `${LOG}impliedBy`) && isFormulaLike(h.s) &&
        (isFormulaLike(h.o) || (p === `${LOG}implies` && h.o.t === 'var'))) {
      const [b, c] = p === `${LOG}implies` ? [h.s, h.o] : [h.o, h.s];
      const inner = conj(goals(triplesOf(b), false));
      const cs = triplesOf(c);
      if (captured === null) {
        captured = new Set();
        for (const x of bodyTriples) if (!(BUILTINS.has(x.p.v) && unconstrained(x))) keysOfTriple(x, captured);
        for (const key of scopes) captured.delete(key);
      }
      // The firing also concludes the rule as a triple, its own variables
      // quoted as qvar(Name) and qbnode(Label), as N3 reasoners report derived rules.
      ctx.quoted = new Set([...keysOfTriple(h)].filter((key) => !captured.has(key)));
      const asTriple = ctx.rdf(h);
      ctx.quoted = null;
      if (p === `${LOG}implies` && (isFalse(c) || c.t === 'var')) {
        needed.add('n3_fuse');
        return [`implies(${inner}, n3_fuse(${ctx.term(c)}))`, asTriple];
      }
      if (cs.length === 0) return [asTriple];
      if (p === `${LOG}impliedBy`) return [...cs.map((y) => `implied_by(${ctx.rdf(y)}, ${inner})`), asTriple];
      const within = new Set(captured);
      keysOf(b, within);
      const conclusions = cs.flatMap((y) => headTerm(y, k, within));
      return [`implies(${inner}, ${conclusions.length === 1 ? conclusions[0] : `[${conclusions.join(', ')}]`})`, asTriple];
    }
    return [ctx.rdf(quotedLocals(h), k === 'query' ? 'result' : 'rdf')];
  }
}

// A rule written directly as a conjunction operand can have its own
// quick variables. Bindings shared with the surrounding rule stay live.
function conjunctionOperand(term, captured) {
  function quote(t, inRule = false) {
    if (t.t === 'var' && inRule && t.scope === 0 && !t.declared && !captured.has(`v:${t.v}`)) {
      return { t: 'local', kind: 'qvar', label: t.v };
    }
    if (t.t === 'list') return { ...t, items: t.items.map((item) => quote(item, inRule)) };
    if (t.t === 'graph') return { ...t, triples: t.triples.map((x) => triple(x, inRule || isRule(x))) };
    return t.t === 'triple' ? triple(t, inRule) : t;
  }
  const triple = (x, inRule) => ({ ...x, s: quote(x.s, inRule), p: quote(x.p, inRule), o: quote(x.o, inRule) });
  return quote(term);
}

// A quoted formula's own variables, each once: { kind: 'e' or 'u', key, term }.
function graphLocals(g) {
  const scopes = graphScopes(g);
  const found = new Map();
  const visit = (t) => {
    if ((t.t === 'bnode' || t.t === 'var') && scopes.has(t.scope)) {
      const key = t.t === 'var' ? `v:${t.v}` : bnodeKey(t);
      if (!found.has(key)) found.set(key, { kind: t.t === 'var' ? 'u' : 'e', key, term: t });
    } else if (t.t === 'list') t.items.forEach(visit);
    else if (t.t === 'graph') t.triples.forEach((y) => [y.s, y.p, y.o].forEach(visit));
    else if (t.t === 'triple') [t.s, t.p, t.o].forEach(visit);
  };
  visit(g);
  return [...found.values()];
}

// The quoted formulas of a term with their own variables written as quoted
// variables, qbnode(Label) and qvar(Name), as a fact states them.
function quotedLocals(t) {
  const local = (scopes) => (u) => {
    if ((u.t === 'bnode' || u.t === 'var') && scopes.has(u.scope)) {
      return { t: 'local', kind: u.t === 'var' ? 'qvar' : 'qbnode', label: u.t === 'var' ? u.v : bnodeLabel(u) };
    }
    if (u.t === 'list') return { ...u, items: u.items.map(local(scopes)) };
    if (u.t === 'graph') return { ...u, triples: u.triples.map((y) => ({ ...y, s: local(scopes)(y.s), p: local(scopes)(y.p), o: local(scopes)(y.o) })) };
    if (u.t === 'triple') return { ...u, s: local(scopes)(u.s), p: local(scopes)(u.p), o: local(scopes)(u.o) };
    return u;
  };
  const top = (u) => (u.t === 'graph' ? local(graphScopes(u))(u) : u.t === 'list' ? { ...u, items: u.items.map(top) } : u);
  return t.t === 'graph' ? top(t) : { ...t, s: top(t.s), p: top(t.p), o: top(t.o) };
}

const isRuleTriple = (h) => h.p.t === 'iri' && RULE_PREDICATES.has(h.p.v) && isFormulaLike(h.s);

// The keys of the universals a conclusion's @forAll declares.
function headUniversals(head) {
  const out = new Set();
  const visit = (t) => {
    if (t.t === 'var' && t.scope === head.scope) out.add(`v:${t.v}`);
    else if (t.t === 'list') t.items.forEach(visit);
    else if (t.t === 'graph') t.triples.forEach((y) => [y.s, y.p, y.o].forEach(visit));
    else if (t.t === 'triple') [t.s, t.p, t.o].forEach(visit);
  };
  for (const h of triplesOf(head)) if (!isRuleTriple(h)) [h.s, h.p, h.o].forEach(visit);
  return out;
}

// A conclusion's triples with its own blank nodes as witnesses of the
// variables that the triples connected through them mention, in order.
function headWitnesses(head, premiseKeys) {
  const isOwn = (t) => t.t === 'bnode' && t.scope === head.scope && !premiseKeys.has(bnodeKey(t));
  const triples = triplesOf(head);
  const parent = new Map();
  const find = (k) => (parent.get(k) === k ? k : find(parent.get(k)));
  const deps = new Map();
  const variables = (t, out) => {
    if (t.t === 'var') out.set(`v:${t.v}`, t);
    else if (t.t === 'witness') t.deps.forEach((x) => variables(x, out));
    else if (t.t === 'list') t.items.forEach((x) => variables(x, out));
    else if (t.t === 'graph') t.triples.forEach((y) => [y.s, y.p, y.o].forEach((x) => variables(x, out)));
    else if (t.t === 'triple') [t.s, t.p, t.o].forEach((x) => variables(x, out));
    return out;
  };
  for (const h of triples) {
    if (isRuleTriple(h)) continue;
    const blanks = [h.s, h.p, h.o].filter(isOwn).map(bnodeKey);
    for (const k of blanks) if (!parent.has(k)) { parent.set(k, k); deps.set(k, new Map()); }
    for (const k of blanks.slice(1)) {
      const [a, b] = [find(blanks[0]), find(k)];
      if (a !== b) { parent.set(b, a); for (const [key, v] of deps.get(b)) deps.get(a).set(key, v); }
    }
    if (blanks.length) for (const [key, v] of [h.s, h.p, h.o].reduce((m, t) => variables(t, m), new Map())) deps.get(find(blanks[0])).set(key, v);
  }
  const term = (t) => (isOwn(t) && parent.has(bnodeKey(t)) ? { t: 'witness', label: bnodeLabel(t), deps: [...deps.get(find(bnodeKey(t))).values()] } : t);
  return triples.map((h) => (isRuleTriple(h) ? h : { ...h, s: term(h.s), p: term(h.p), o: term(h.o) }));
}

// Built-ins that only test their arguments; the others compute their object
// from their subject.
const TESTS = new Set([
  ...['greaterThan', 'lessThan', 'notGreaterThan', 'notLessThan', 'equalTo', 'notEqualTo'].map((n) => `${MATH}${n}`),
  ...['greaterThan', 'lessThan', 'notGreaterThan', 'notLessThan', 'equalTo', 'notEqualTo', 'contains', 'containsIgnoringCase',
    'startsWith', 'endsWith', 'equalIgnoringCase', 'notEqualIgnoringCase'].map((n) => `${STRING}${n}`),
  `${LOG}notEqualTo`, `${LOG}notIncludes`, `${LOG}forAllIn`, `${LIST}notMember`,
]);
const INLINE = new Set([`${LIST}map`]);
// Built-ins that also run from a bound object to their subject.
const REVERSIBLE = new Set([`${LIST}firstRest`, `${LIST}append`, `${LOG}uri`, `${LOG}dtlit`, `${LOG}langlit`,
  ...['negation', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh', 'degrees', 'radians'].map((n) => `${MATH}${n}`)]);

// Whether a body triple is an ordinary triple rather than a built-in.
const isPlainTriple = (x) => x.p.t !== 'iri' || (!BUILTINS.has(x.p.v) && !INLINE.has(x.p.v) && !TESTS.has(x.p.v) &&
  !SCOPED_SUBJECT.has(x.p.v) && !SCOPED_OBJECT.has(x.p.v));

// The variables a built-in needs bound, of those the rest of its rule
// shares (out): a test's every variable, a collection's template and
// formula, the list of list:in, and another built-in's subject; log:includes
// and log:equalTo need none.
function builtinInputs(x, out) {
  const p = x.p.v;
  if (p === `${LOG}includes` || p === `${LOG}equalTo`) return new Set();
  const keys = TESTS.has(p) ? keysOfTriple(x) : p === `${LOG}collectAllIn` ? keysOf({ t: 'list', items: [...(x.s.items?.slice(0, 2) ?? []), x.o] })
    : keysOf(p === `${LIST}in` ? x.o : x.s);
  return new Set([...keys].filter((key) => out.has(key)));
}

// What a built-in run with its inputs bound binds: a test nothing, a
// collection its list, list:in its subject, and another built-in its object.
function builtinBinds(x, bound) {
  const p = x.p.v;
  if (TESTS.has(p) || SCOPED_SUBJECT.has(p)) return;
  if (p === `${LOG}collectAllIn`) {
    if (x.s.t === 'list' && x.s.items[2]) keysOf(x.s.items[2], bound);
    return;
  }
  keysOf(p === `${LIST}in` ? x.s : x.o, bound);
}

function scopeTerms(triples, given) {
  const candidates = new Map();
  const elsewhere = new Set(given);
  for (const x of triples) {
    const p = x.p.t === 'iri' ? x.p.v : null;
    let scope = null;
    if (SCOPED_SUBJECT.has(p) && (x.s.t === 'var' || x.s.t === 'bnode')) scope = x.s;
    if (SCOPED_OBJECT.has(p) && (x.o.t === 'var' || x.o.t === 'bnode')) scope = x.o;
    for (const t of [x.s, x.p, x.o]) {
      if (t === scope) candidates.set([...keysOf(t)][0], true);
      else keysOf(t, elsewhere);
    }
  }
  return new Set([...candidates.keys()].filter((k) => !elsewhere.has(k)));
}

// A number or other constant scope, as in 1 log:notIncludes { ... }, also
// means the store.
const isScope = (t, scopes) => ((t.t === 'var' || t.t === 'bnode') ? scopes.has([...keysOf(t)][0]) : !['graph', 'list'].includes(t.t));

const SHORT = [['http://www.w3.org/2000/10/swap/', ''], [XSD, 'xsd:']];
function shortName(iri) {
  for (const [ns, pre] of SHORT) {
    if (iri.startsWith(ns)) {
      const rest = iri.slice(ns.length);
      return pre ? pre + rest : rest.replace('#', ':');
    }
  }
  return `<${iri}>`;
}

// N3 sources, given as [text, name] pairs, read as one document: { triples,
// prefixes }. base resolves relative IRIs; blank-node labels are local to
// each source. RDF sources, given as { quads, prefixes }, join as triples;
// named graphs become graph:content formulas, keeping their contents quoted.
function readSources(sources, { base = '', baseOf = () => '' } = {}) {
  if (typeof sources === 'string') sources = [[sources, 'input']];
  const docs = sources.map((source) => (Array.isArray(source)
    ? parseN3(source[0], { base: base || baseOf(source[1]) })
    : { triples: source.triples ?? rdfQuadsToN3(source.quads), prefixes: new Map(Object.entries(source.prefixes ?? {})) }));
  const doc = { triples: [], prefixes: new Map() };
  const graphs = new Map();
  docs.forEach((d, k) => {
    for (const triple of docs.length > 1 ? relabel(d.triples, `s${k}.`) : d.triples) {
      // The same graph can be supplied by several RDF files. Merge after
      // relabelling so their blank nodes keep their own source scopes.
      if (!Array.isArray(sources[k]) && triple.p.v === GRAPH_CONTENT && triple.o.t === 'graph') {
        const key = `${triple.s.t}:${triple.s.v}`;
        if (graphs.has(key)) {
          for (const item of triple.o.triples) graphs.get(key).triples.push(item);
          continue;
        }
        graphs.set(key, triple.o);
      }
      doc.triples.push(triple);
    }
    for (const [name, ns] of d.prefixes) if (!doc.prefixes.has(name)) doc.prefixes.set(name, ns);
  });
  // A document is a set of triples. Only what lists the ways a premise holds
  // can tell that one is stated twice.
  if (LISTED.some((p) => usesPredicate(doc.triples, p))) {
    const ctx = new Context(false), once = (triples) => {
      const seen = new Set();
      return triples.filter((x) => isRule(x) || seen.size !== seen.add(ctx.rdf(x)).size);
    };
    doc.triples = once(doc.triples);
    for (const graph of graphs.values()) graph.triples = once(graph.triples);
  }
  return doc;
}
const LISTED = [`${LOG}collectAllIn`, `${LIST}map`];

// N3 as data for LE. A quoted formula is a value, including any
// rules it contains. The surrounding document only supplies stated triples.
export function readN3Data(text, { base, source, scope }) {
  let doc;
  try {
    doc = parseN3(text, { base });
  } catch (error) {
    if (!(error instanceof N3SyntaxError)) throw error;
    throw new N3CompileError(`${source}: ${error.message}`);
  }
  const outsideQuote = (t) => t.t === 'var' ||
    (t.t === 'list' && t.items.some(outsideQuote)) ||
    (t.t === 'triple' && [t.s, t.p, t.o].some(outsideQuote));
  const ctx = new Context(false);
  return relabel(doc.triples, `${scope}.`).map((triple) => {
    const { s, p, o } = triple;
    if (isRule(triple)) throw new N3CompileError(`${source}: N3 data for LE cannot state a top-level rule or query`);
    if (p.t !== 'iri' || [s, o].some(outsideQuote)) {
      throw new N3CompileError(`${source}: N3 data for LE needs top-level triples with IRI predicates and variables only inside quoted graphs`);
    }
    return readTerm(ctx.rdf(triple)).args;
  });
}

// A document's program: { program, documents }; readFile reads the
// documents it names for log:semantics and log:content.
export function compileSources(sources, { base = '', baseOf, readFile = null, readDocument = null, source, native = false, goals = [] } = {}) {
  const doc = readSources(sources, { base, baseOf });
  const documents = readDocuments(documentIris(doc.triples), readFile, readDocument);
  let program;
  const compiled = native && !documents.size ? plainProgram(doc) : null;
  const display = () => compileN3Document(doc, { source: source ?? sourceNames(sources), documents, goals }).program;
  if (compiled === null) program = display();
  return { doc, nativeProgram: compiled, get program() { return program ??= display(); } };
}

// The loaded program of compileSources. What a case decides is only known
// when the program is loaded, whose messages name LS relations and lines.
export function loadCompiled(compiled, load) {
  if (compiled.nativeProgram) return compiled.nativeProgram;
  try {
    return load(compiled.program);
  } catch (error) {
    if (error?.name !== 'EyemindError') throw error;
    const ask = 'ask { ... } log:certain true or { ... } log:openCase ?Case';
    if (/a case decides result\(/.test(error.message)) throw new N3CompileError(`a log:query premise has a triple that a case decides: ${ask}`);
    if (/a case decides .*only a fact/.test(error.message)) throw new N3CompileError(`a backward rule, or a rule that concludes a blank node, has a triple that a case decides: ${ask}`);
    if (/looks inside a control at a relation that a case decides/.test(error.message)) throw new N3CompileError(`a negation or collection has a triple that a case decides: ${ask}`);
    if (/a program with alternatives cannot (conclude|inspect)/.test(error.message)) throw new N3CompileError('a document with log:or, log:never, log:certain or log:openCase cannot conclude rules');
    throw error;
  }
}

// Ordinary triple rules already are clauses. Build them without generating
// and executing a second language. Other N3 constructs use the full compiler;
// the JavaScript display remains available and keeps the same clause lines.
function plainProgram(doc) {
  const listIris = new Set(['first', 'rest'].map((name) => `${RDF}${name}`));
  const constant = (t) => ['iri', 'literal', 'int'].includes(t.t) && !(t.t === 'iri' && listIris.has(t.v));
  const ordinary = (x) => x.p.t === 'iri' && !CASES.has(x.p.v) && [x.s, x.p, x.o].every((t) => constant(t) || (t.t === 'var' && (t.scope ?? 0) === 0));
  const facts = [];
  const rules = [];
  for (const x of doc.triples) {
    if (x.p.t === 'iri' && x.p.v === `${LOG}implies` && x.s.t === 'graph' && x.o.t === 'graph') {
      if (!x.s.triples.every((b) => ordinary(b) && !BUILTINS.has(b.p.v) && !UNSUPPORTED.has(b.p.v) &&
          !INLINE.has(b.p.v) && !TESTS.has(b.p.v) && !SCOPED_SUBJECT.has(b.p.v) && !SCOPED_OBJECT.has(b.p.v) && !RULE_PREDICATES.has(b.p.v))) return null;
      if (!x.o.triples.every(ordinary)) return null;
      const bound = keysOf(x.s);
      if ([...keysOf(x.o)].some((name) => !bound.has(name))) return null;
      if (x.o.triples.length) rules.push(x);
    } else {
      if (![x.s, x.p, x.o].every(constant) || CASES.has(x.p.v)) return null;
      facts.push(x);
    }
  }
  const iris = new Map();
  const named = new Map();
  const term = (t, ctx) => {
    if (t.t === 'var') {
      const name = ctx.name(`v:${t.v}`, t.v);
      let value = named.get(name);
      if (value === undefined) named.set(name, value = new Var(name));
      return value;
    }
    if (t.t === 'iri') {
      let value = iris.get(t.v);
      if (value === undefined) iris.set(t.v, value = new Struct('iri', [t.v]));
      return value;
    }
    return termToEyemind(t);
  };
  const triple = (x, ctx) => new Struct('rdf', [term(x.s, ctx), term(x.p, ctx), term(x.o, ctx)]);
  const sources = facts.map((x, i) => new Source('fact', triple(x), [], i + 4));
  for (const x of rules) {
    const ctx = new Context(true);
    const body = x.s.triples.map((b) => triple(b, ctx));
    const head = conjunction(x.o.triples.map((h) => triple(h, ctx)));
    sources.push(new Source('forward', head, body.length ? body : ['true'], sources.length + 4));
  }
  return new Program(sources);
}

const sourceNames = (sources) => (typeof sources === 'string' ? 'input' : sources.map((s) => (Array.isArray(s) ? s[1] : 'data')).join(', '));

// The triples of eyemind answers as N3: the derived ones, every triple with
// mode 'all', and the document's own log:outputString strings when the
// result writes strings.
export function answersToN3(doc, answers, { mode = 'new', strings = 'auto', blankNodePrefix = '' } = {}) {
  return conclusionsToN3(doc, triplesFromEyemind(answers.join('\n')), { mode, strings, blankNodePrefix });
}

export function resultToN3(doc, result, options = {}) {
  // Nonground answers retain the document-wide variable names of their
  // canonical text. Forward ground conclusions are already distinct.
  if (!result.conclusions || result.conclusions.some((term) => !isGround(term))) return answersToN3(doc, result.answers, options);
  return conclusionsToN3(doc, triplesFromTerms(result.conclusions, true), options);
}

function conclusionsToN3(doc, { triples, contradiction }, { mode = 'new', strings = 'auto', blankNodePrefix = '' } = {}) {
  const given = doc.triples.filter((x) => !isRule(x)).map(tripleToEyemind);
  if (mode === 'all') triples = [...given, ...triples];
  else if (strings !== false && triples.some(isOutputString)) triples = [...given.filter(isOutputString), ...triples];
  return { n3: writeN3(triples, { prefixes: doc.prefixes, strings, blankNodePrefix }), triples, contradiction };
}

// Reason over N3 sources. Returns { n3, triples, contradiction, program,
// result }; with proof, result.proof is eyemind's checked proof of the
// compiled program.
export function reasonN3(sources, { base = '', mode = 'new', strings = 'auto', limits = {}, proof = false, goals = [], readFile = null, readDocument = null } = {}) {
  const compiled = compileSources(sources, { base, readFile, readDocument, native: true, goals });
  const result = run(loadCompiled(compiled, (program) => loadText(program, 'compiled.js')), { ...COMPILED_LIMITS, ...limits, proof, goals });
  return { ...resultToN3(compiled.doc, result, { mode, strings }), get program() { return compiled.program; }, result };
}

const RULE_IRIS = new Set([`${LOG}implies`, `${LOG}impliedBy`, `${LOG}query`]);
const isRule = (x) => x.p.t === 'iri' && RULE_IRIS.has(x.p.v) && (x.s.t === 'graph' || x.s.t === 'literal') && (x.o.t === 'graph' || x.o.t === 'literal');
const isOutputString = ([, p]) => p instanceof Struct && p.name === 'iri' && p.args[0] === `${LOG}outputString`;

function relabel(triples, prefix) {
  const term = (t) => {
    if (t.t === 'bnode') return { ...t, v: prefix + t.v };
    return withParts(t, term);
  };
  return triples.map((x) => tripleOf(x, term));
}

// N3 has no dataset syntax. A named graph's name points to its formula;
// the formula's triples remain separate from default-graph assertions.
function rdfQuadsToN3(quads) {
  const triples = [];
  const graphs = new Map();
  for (const [s, p, o, g] of quads) {
    const triple = { s: rdfTermToN3(s), p: rdfTermToN3(p), o: rdfTermToN3(o) };
    if (g === 'default_graph') triples.push(triple);
    else {
      const key = write(g);
      if (!graphs.has(key)) {
        const formula = { t: 'graph', triples: [], scope: 0 };
        graphs.set(key, formula);
        triples.push({ s: rdfTermToN3(g), p: { t: 'iri', v: GRAPH_CONTENT }, o: formula });
      }
      graphs.get(key).triples.push(triple);
    }
  }
  return triples;
}

export function rdfTermToN3(t) {
  if (typeof t === 'bigint') return { t: 'int', v: t };
  const [a, b, c] = t.args;
  switch (t.name) {
    case 'iri': return a === NIL ? { t: 'list', items: [] } : { t: 'iri', v: a };
    case 'bnode': return { t: 'bnode', v: `${a}.${b}`, scope: 0 };
    case 'triple': return { t: 'triple', s: rdfTermToN3(a), p: rdfTermToN3(b), o: rdfTermToN3(c) };
    case 'literal':
      if (b.name === 'lang') return { t: 'literal', v: a, lang: b.args[0], dir: b.args[1] ?? null, dt: `${RDF}langString` };
      return typedLiteral(a, b.args[0]);
    default: throw new N3CompileError(`${write(t)} is no RDF term`);
  }
}
