// Logical English, the controlled natural language of Robert Kowalski and his
// colleagues, compiled to ordinary LS clauses. eyemind reads the core that the
// original implementation and Logical English 2 share: templates, a knowledge
// base of facts and rules, scenarios, queries and their expected answers.
// Logisch Nederlands shares the compiler and has its own sentence syntax.
// LE-SPEC.md describes the syntax. No input text is executed.
//
// A template is a predicate whose name joins the template's words. Rules are
// backward clauses, as in LE's Prolog target. When a document has scenarios,
// every relation gets the scenario as its first argument: the knowledge base
// holds in every scenario, a scenario's facts only in that one, so a single
// program answers every query in every scenario.
import { loadText } from './lang.js';
import { abduce } from './le-abduction.js';
import { alternativesOf, casePhrases, caseRules } from './le-cases.js';
import { BARE_ID, Compiler, Scope, valueToken } from './le-compiler.js';
import { dataFacts, iriOf } from './le-data.js';
import { decimalBody, leDecimalRules, usesDecimals } from './le-decimal.js';
import { sections } from './le-documents.js';
import { anonymize, guardNegations, mentions, negatedOnly, openVariables, substitute, varsOf } from './le-goals.js';
import { HELPERS } from './le-helpers.js';
import { leLanguage, leLanguages } from './le-languages.js';
import { expandLeModel, isLeModel } from './le-model.js';
import { flipWorlds, forwardRecursion, scopeProofs, unfold } from './le-passes.js';
import { reviewRule } from './le-review.js';
import {
  ANSWER, BOOLEAN_WORDS, LANGUAGE_TEMPLATES, LN_NEGATION, LN_PREFIXES_SECTION, NEGATION, PREFIXES_SECTION, SCENARIO,
  depths, indexOfWords, isWord, languageError, matches, phrase, quoteBooleanWord, readTemplate, st, startsWith,
  templateName, tokenize, wordsAt,
} from './le-words.js';
import { compilePlResource, plHelpers } from './pl.js';
import { Program, Source } from './program.js';
import { javascript, statements } from './statement.js';
import { EyemindError, Struct, Var, conjunction, isGround, keyArity, keyName, variables } from './terms.js';
import { write } from './writer.js';

// The ways LE2 lets a template be read, after ";": additions that change
// nothing eyemind computes, and additions that make a sentence assumable.
const IGNORED = ['memorable', 'memoised', 'memoized', 'cached', 'undefined', 'scenario element', 'one value', 'single valued'];
const ASSUMABLE = ['assumable', 'unknown', 'assumed', 'judged', 'open textured', 'evaluative'];
// Logisch Nederlands also writes them in Dutch, each for the LE2 word.
const LN_ADDITIONS = new Map([['aanneembaar', 'assumable'], ['onbekend', 'unknown'], ['aangenomen', 'assumed'],
  ['beoordeeld', 'judged'], ['open norm', 'open textured'], ['evaluatief', 'evaluative']]);

// io.readFile reads an included file. The paths of an included file's own
// includes are relative to it; a chain of includes stops at five. data holds
// RDF quads, eyemind terms (rdf.js) from source: each statement whose property
// "the RDF properties are:" binds to a template states a sentence of it.
export function compileLe(inputs, io = null, options = {}) {
  const model = inputs.find(([text]) => isLeModel(text));
  if (model) {
    const [text, file] = model;
    if (inputs.length !== 1 || options.data?.length) throw new EyemindError(`${file}: a Logical English model is a standalone .le document`);
    const parse = (expression) => new Compiler(file, [], false).expression(tokenize(expression, file).slice(0, -1), new Scope());
    const expanded = expandLeModel(text, file, parse);
    return compile([[expanded.text, file]], io, options, expanded.code === 'nl', expanded.locale ?? null, expanded.origins);
  }
  const code = inputs.map(([text]) => leLanguage(text)).find(Boolean);
  return compile(inputs, io, options, code === 'nl', leLanguages[code] ?? null);
}

// The words a document's sentences are read by, in its language: the
// localized vocabulary, or the English or Dutch words.
function vocabulary(dutch, locale) {
  const language = locale?.name ?? (dutch ? 'Logisch Nederlands' : 'Logical English');
  const words = locale?.words;
  const code = locale?.code ?? (dutch ? 'nl' : 'en');
  const booleanWords = locale ? [locale.phrases.boolFalse[0], locale.phrases.boolTrue[0]] : BOOLEAN_WORDS[dutch ? 'nl' : 'le'];
  const prefixSection = locale ? new RegExp(`^[ \\t]*${locale.phrases.prefixes[0].replaceAll(' ', '[ \\t]+')}[ \\t]*:`, 'im')
    : dutch ? LN_PREFIXES_SECTION : PREFIXES_SECTION;
  const ifWords = words?.if.flat() ?? [dutch ? 'als' : 'if'];
  const onlyIfForms = words?.onlyIf ?? [[dutch ? 'alleen' : 'only', ifWords[0]]];
  const copula = words?.is.flat() ?? ['is'];
  const expectsForms = words?.expects ?? [[dutch ? 'verwacht' : 'expects']];  // a phrase, as Swedish förväntar sig
  const answerForms = words?.answers ?? [[dutch ? 'antwoorden' : 'answers']];
  const changesForms = words?.changes ?? [[dutch ? 'wijzigingen' : 'changes']];
  const unknownsForms = words?.unknowns ?? [dutch ? ['en', 'onbekenden'] : ['and', 'unknowns']];
  const anyUnknownsForms = words?.anyUnknowns ?? [dutch ? ['en', 'eventuele', 'onbekenden'] : ['and', 'any', 'unknowns']];
  const mustNot = words?.mustNot ?? [dutch ? ['het', 'mag', 'niet', 'waar', 'zijn', 'dat'] : ['it', 'must', 'not', 'be', 'true', 'that']];
  const unknownWhether = dutch ? [['het', 'is', 'onbekend', 'of']]
    : ['unknown', 'assumed', 'assumable'].map((word) => ['it', 'is', word, 'whether']);
  const negations = words?.not ?? [dutch ? LN_NEGATION : NEGATION];
  return {
    language, words, code, booleanWords, prefixSection, ifWords, onlyIfForms, copula,
    expectsForms, answerForms, changesForms, unknownsForms, anyUnknownsForms, mustNot, unknownWhether, negations,
  };
}

// The sentences of the documents and of what they include, each
// [kind, name, tokens, line, file].
function readItems(inputs, io, { dutch, locale, language, code, prefixSection }, origins) {
  const items = [], read = new Set();
  const prefixed = inputs.some(([text]) => prefixSection.test(String(text)));
  const load = (text, file, keep, depth) => {
    const declared = leLanguage(text);
    if (declared && declared !== code) {
      languageError(file, 1, dutch, `all documents in one run must use ${language}`, locale);
    }
    const tokens = tokenize(String(text), file, prefixed || prefixSection.test(String(text)), dutch, locale);
    const document = sections(tokens, file, dutch, locale);
    if (origins) for (const token of tokens) token.line = origins[token.line - 1] ?? token.line;
    for (const item of document) {
      if (origins) item[3] = origins[item[3] - 1] ?? item[3];
      if (item[0] === 'include') {
        const [, includeKind, names, line] = item;
        const fail = (message) => languageError(file, line, dutch, message, locale);
        for (const name of names) {
          // A web address is read with io.readDocument; a path, relative to
          // the including file or web address, with io.readFile.
          const web = /^https?:/i.test(name), base = String(file);
          if (/^[a-z]+:/i.test(name) && !web) fail(`cannot include ${name}; include a file or an HTTP(S) address`);
          const dir = web ? '' : base.includes('/') ? base.slice(0, base.lastIndexOf('/') + 1) : '';
          const path = dir + name + (/\.(le|pl)$/i.test(name) ? '' : '.le');
          if (read.has(path)) continue;
          if (depth >= 5) fail(`including ${name} makes a chain of more than five includes`);
          const reader = /^https?:/i.test(path) ? io?.readDocument : io?.readFile;
          if (!reader) fail(`including ${name} needs ${/^https?:/i.test(path) ? 'network' : 'file'} access`);
          let included;
          try { included = reader(path); } catch (error) { fail(`cannot read the included ${path}: ${error.message}`); }
          read.add(path);
          // A Prolog resource gives its facts and rules, read as the
          // Prolog input reads a program's clauses.
          if (path.endsWith('.pl')) {
            items.push(['prolog', null, String(included), 1, path]);
            continue;
          }
          // A resource gives its templates, rules, facts and ontology; an
          // included scenario file also gives its scenarios and queries.
          load(included, path, includeKind === 'scenarios', depth + 1);
        }
        continue;
      }
      if (!keep && ['scenario', 'scenario clause', 'query'].includes(item[0])) continue;
      items.push([...item, file]);
    }
  };
  for (const [text, file] of inputs) {
    read.add(String(file));
    load(text, file, true, 0);
  }
  return items;
}

// The templates the documents declare, with their additions after ";".
// They come first: a sentence can use a template declared after it.
function readTemplates(items, starred, { dutch, locale, copula }) {
  const templates = [], byName = new Map();
  const declare = (tokens, error, relation = null) => {
    const parts = readTemplate(tokens, error, starred, dutch, locale);
    const arity = parts.filter((p) => p.place).length;
    if (relation && relation.arity !== arity) error(`a synonym needs the ${relation.arity} places of "${relation.text}"`);
    const name = relation?.name ?? templateName(parts), key = `${name}/${arity}`;
    if (!relation && byName.has(key)) {
      const other = byName.get(key);
      if (other.parts.map((p) => p.word ?? '*').join(' ') === parts.map((p) => p.word ?? '*').join(' ')) return other;
      error(`the templates "${other.text}" and "${phrase(tokens)}" both name the relation ${name}/${arity}; change a word of one`);
    }
    const template = { parts, name, arity, words: parts.filter((p) => p.word).length, text: phrase(tokens) };
    if (!relation) byName.set(key, template);
    templates.push(template);
    return template;
  };
  for (const [, role, tokens, line, file] of items.filter((item) => item[0] === 'template')) {
    const error = (message, at = line) => languageError(file, at, dutch, message, locale);
    // A template, then its additions after ";".
    const pieces = [[]];
    let inside = false;
    for (const t of tokens) {
      if (t.text === '*') inside = !inside;
      if (t.text === ';' && !inside) pieces.push([]);
      else pieces.at(-1).push(t);
    }
    const template = declare(pieces[0], error);
    // A function "... is *a value*" can be written without its value.
    if (role === 'function') {
      const parts = template.parts;
      if (parts.length < 2 || !parts.at(-1).place || !copula.includes(parts.at(-2).word)) {
        error(`a function has the form "... ${copula[0]} ${dutch ? '*een waarde*' : '*a value*'}"`);
      }
      template.function = parts.slice(0, -2);
    }
    for (const addition of pieces.slice(1)) {
      let words = addition.map((t) => t.text.toLowerCase()).join(' ');
      if (dutch && LN_ADDITIONS.has(words)) words = LN_ADDITIONS.get(words);
      if (locale) {
        for (const kind of ['undefined', 'memorable', 'assumable']) {
          if (locale.words[kind]?.some((form) => form.length === addition.length && startsWith(addition, form))) words = kind;
        }
      }
      if (['undefined', 'scenario element'].includes(words)) template.scenarioElement = true;
      if (IGNORED.includes(words) || isWord(addition[0] ?? {}, 'image')) continue;
      if (ASSUMABLE.includes(words)) { template.assumable = true; if (['judged', 'open textured', 'evaluative'].includes(words)) template.scenarioElement = true; continue; }
      // A synonym is another wording of the same relation; an opposite is the
      // wording of a separate relation, which only its own rules conclude.
      const synonym = wordsAt(addition, locale?.words.synonym ?? [[dutch ? 'synoniem' : 'synonym']]);
      if (synonym) { declare(addition.slice(synonym.length), error, template); continue; }
      const opposite = wordsAt(addition, locale?.words.opposite ?? [[dutch ? 'tegengestelde' : 'opposite']]);
      if (opposite) { template.opposite = declare(addition.slice(opposite.length + (addition[opposite.length]?.text === ':' ? 1 : 0)), error); continue; }
      // "; chain of: BASE": the template holds along a chain of BASE's
      // sentences, the thing first and the cause second.
      if (!dutch && !locale && startsWith(addition, ['chain', 'of'])) {
        const base = declare(addition.slice(addition[2]?.text === ':' ? 3 : 2), error);
        if (template.arity !== 2 || base.arity !== 2) error('"; chain of:" joins two templates of two places each, the thing first and its cause second');
        template.chain = { base, line, file };
        continue;
      }
      error(`the template addition "; ${phrase(addition)}" belongs to Logical English 2 and is not supported`);
    }
  }
  return templates;
}

// Named constants: "the fee is 5." The name stands for the value wherever
// no variable of the clause has that name.
function readConstants(items, { dutch, locale, copula }) {
  const constants = new Map();
  for (const [, , tokens, line, file] of items.filter((item) => item[0] === 'constant')) {
    const at = tokens.findLastIndex((t) => isWord(t, ...copula));
    const value = at > 0 ? new Compiler(file, [], dutch, locale).term(tokens.slice(at + 1), new Scope()) : null;
    if (value === null || value instanceof Var) languageError(file, line, dutch, `a constant is written "${dutch ? 'het tarief is 5.' : 'the fee is 5.'}"`, locale);
    constants.set(tokens.slice(0, at).map((t) => t.text.toLowerCase()).join(' '), value);
  }
  return constants;
}

// The prefixes of IRIs: "ex is https://example.org/."
function readPrefixes(items, { dutch, locale, copula }) {
  const prefixes = {};
  for (const [, , tokens, line, file] of items.filter((item) => item[0] === 'prefix')) {
    if (tokens.length !== 3 || tokens[0].kind !== 'word' || !isWord(tokens[1], ...copula) || !/^[a-z][a-z0-9+.-]*:/i.test(tokens[2].text)) {
      languageError(file, line, dutch, `a prefix is written "ex ${copula[0]} https://example.org/."`, locale);
    }
    prefixes[tokens[0].text] = tokens[2].text;
  }
  return prefixes;
}

// The templates RDF properties state: "*a person* works for *an
// organisation* is ex:worksFor." The places are subject and object,
// followed, for a template of three places, by the name of the graph.
function readProperties(items, templates, prefixes, starred, { dutch, locale, words, copula }) {
  const properties = new Map();
  for (const [, , tokens, line, file] of items.filter((item) => item[0] === 'property')) {
    const error = (message) => languageError(file, line, dutch, message, locale);
    const at = tokens.findLastIndex((t) => isWord(t, ...copula));
    if (at < 1 || at !== tokens.length - 2) error(`an RDF property is written "${dutch ? '*een persoon* werkt voor *een organisatie*' : '*a person* works for *an organisation*'} is ex:worksFor."`);
    const property = iriOf(tokens[at + 1], prefixes, error);
    if (property === null) error(`"${tokens[at + 1].text}" is not an IRI; write a prefixed name or a web address`);
    const parts = readTemplate(tokens.slice(0, at), error, starred, dutch, locale), shape = parts.map((p) => p.word ?? '*').join(' ');
    const typeShapes = words?.isA.map((form) => `* ${form.join(' ')} *`) ?? [dutch ? '* is een *' : '* is a *'];
    const template = typeShapes.includes(shape) ? { name: 'is_a', arity: 2 }
      : templates.find((t) => t.parts.map((p) => p.word ?? '*').join(' ') === shape);
    // A template as written, its places in asterisks without inner spaces.
    const written = phrase(tokens.slice(0, at)).replace(/\* ([^*]*?) \*/g, '*$1*');
    if (!template) error(`no template is "${written}"`);
    if (template.arity !== 2 && template.arity !== 3) error(`an RDF property needs a template of two places, or three places with the graph name last, found "${written}"`);
    if (!properties.has(property)) properties.set(property, []);
    properties.get(property).push(template);
  }
  return properties;
}

// LE2's write-backs, "rule L does not apply if C.": each limits the rule
// labelled L, which then holds only where C does not. Without conditions,
// the rule never applies. A write-back with a label of its own can be
// limited in turn.
function readWritebacks(items, { dutch, locale, words, ifWords }) {
  const writebacks = new Map(), labels = new Set();
  const ruleWords = words?.rule.flat() ?? [dutch ? 'regel' : 'rule'];
  for (const [kind, , tokens, line, file] of items) {
    if (kind !== 'clause') continue;
    if (tokens.label !== null) labels.add(tokens.label);
    const does = indexOfWords(tokens, ['does', 'not', 'apply']);
    if (dutch || locale || !isWord(tokens[0], ...ruleWords) || does < 2 ||
        !tokens.slice(1, does).every((t) => t.kind === 'word' || t.kind === 'number')) continue;
    const after = tokens.slice(does + 3);
    if (after.length && (after.length === 1 || !isWord(after[0], ...ifWords))) {
      languageError(file, line, dutch, 'a write-back is written "rule NAME does not apply if CONDITIONS." or "rule NAME does not apply."', locale);
    }
    const target = tokens.slice(1, does).map((t) => t.text).join(' ');
    tokens.writeback = target;
    if (!writebacks.has(target)) writebacks.set(target, []);
    writebacks.get(target).push({ label: tokens.label, conditions: after.length ? after.slice(1) : null, line, file });
  }
  const cycle = (label, path) => path.includes(label) ||
    (writebacks.get(label) ?? []).some((limit) => limit.label !== null && cycle(limit.label, [...path, label]));
  for (const [target, [{ line, file }]] of writebacks) {
    if (!labels.has(target)) languageError(file, line, dutch, `the write-back names rule ${target}, but no rule has that label`, locale);
    if (cycle(target, [])) languageError(file, line, dutch, `write-backs limit each other in a cycle through rule ${target}`, locale);
  }
  return writebacks;
}

// A sentence without places, such as "it rains", is an atom in LS.
const atoms = (term) => !(term instanceof Struct) ? term : term.args.length ? new Struct(term.name, term.args.map(atoms)) : term.name;

// The clauses as LS text and as sources, followed by the helpers they use.
function stateClauses(pending, { language, helpers, prologHelpers, tabled }) {
  const { clauses, sources, emit, stateHelpers } = statements((body) => javascript(conjunction(body)));
  const write = ({ kind, head, body, line, file }) => emit(kind, atoms(head), body?.map(atoms), line, file);
  // With tabling, a recursive group that stays backward has its calls tabled,
  // so a search that meets a call again waits for its answers rather than
  // going round, as LE1's tabling does.
  if (tabled.length) {
    clauses.push('// Recursive relations whose calls are tabled.');
    for (const relation of tabled) {
      const [name, arity] = [keyName(relation), BigInt(keyArity(relation))];
      clauses.push(`tabled(${javascript(name)}, ${arity})`);
      sources.push(new Source('tabled', new Struct('tabled', [name, arity]), [], null, null));
    }
  }
  const exactDecimals = pending.some((clause) => usesDecimals(clause.head) || clause.body?.some(usesDecimals));
  const decimal = (clause) => decimalBody(clause.body, clause.kind === 'backward' ? variables(clause.head).keys() : []);
  for (const clause of pending) write(exactDecimals && clause.body ? { ...clause, body: decimal(clause) } : clause);
  // The helpers follow every stated clause, each library under a comment
  // with its title, its clauses at no line of a file.
  if (helpers.has('member')) {
    // An included Prolog resource can supply its own member/2.
    if (pending.some(({ head }) => head instanceof Struct && head.name === 'member' && head.args.length === 2)) helpers.delete('member');
    else helpers.add('le:member');
  }
  const used = Object.keys(HELPERS).filter((name) => helpers.has(name));
  if (used.length) {
    const adapted = new Set(['le:divide', 'le:sum', 'le:min', 'le:max']);
    const text = used.filter((name) => !exactDecimals || !adapted.has(name)).map((name) => HELPERS[name]).join('\n');
    stateHelpers(`${language} helpers`, text);
    if (exactDecimals) {
      for (const name of used.filter((n) => adapted.has(n))) {
        for (const source of loadText(HELPERS[name], `${language} helpers`).sources) {
          write({ ...source, line: null, file: null, body: decimalBody(source.body, source.kind === 'backward' ? variables(source.head).keys() : []) });
        }
      }
    }
  }
  // The helpers of Prolog resources, as the Prolog input states them.
  const prologText = plHelpers(prologHelpers);
  if (prologText) stateHelpers('Prolog helpers', prologText);
  if (exactDecimals) stateHelpers(`${language} decimal arithmetic`, leDecimalRules());
  return { clauses, sources };
}

// An expected answer of a scenario, or null: "one expects answers [...] and
// unknowns [...].", or a flip's minimal change sets, "one expects changes
// [[...], ...].".
function readExpectation(tokens, { expectsForms, answerForms, changesForms, unknownsForms, anyUnknownsForms }, error) {
  const wordCount = (forms, k) => wordsAt(tokens, forms, k)?.length ?? 0;
  const afterExpects = (k) => k + wordCount(expectsForms, k);
  const listStart = (k) => afterExpects(k) + wordCount(answerForms, afterExpects(k));
  const query = (end) => tokens.slice(0, end).map((t) => t.text).join(' ');
  const changesAt = tokens.findIndex((t, k) => afterExpects(k) > k && wordCount(changesForms, afterExpects(k)));
  if (changesAt > 0) {
    const changes = [], after = afterExpects(changesAt);
    let current = null, started = false;
    for (const t of tokens.slice(after + wordCount(changesForms, after))) {
      if (t.text === '[' && current === null && started) current = [];
      else if (t.text === '[') started = true;
      else if (t.text === ']' && current !== null) { changes.push(current); current = null; }
      else if (t.kind === 'string' && current !== null) current.push(t.value);
    }
    return { query: query(changesAt), changes };
  }
  const expects = tokens.findIndex((t, k) => afterExpects(k) > k && tokens[listStart(k)]?.text === '[');
  if (expects <= 0) return null;
  const list = (at) => {
    const close = tokens.findIndex((t, k) => k > at && t.text === ']');
    if (tokens[at]?.text !== '[' || close < 0) error('expected answers are a list of sentences, as in one expects answers ["..."]');
    // Each item is a quoted sentence, or its words up to a comma.
    const items = [];
    let words = [];
    for (const t of [...tokens.slice(at + 1, close), { text: ',' }]) {
      if (t.text !== ',') { words.push(t); continue; }
      if (words.length === 1 && words[0].kind === 'string') items.push(words[0].value);
      else if (words.length) items.push(phrase(words));
      words = [];
    }
    return [items, close];
  };
  const [answers, close] = list(listStart(expects));
  // Expected unknowns are assumptions eyemind does not make.
  // Without "and unknowns", the answers must rest on no unknowns.
  const unknownWords = wordCount(unknownsForms, close + 1);
  const unknowns = unknownWords ? list(close + 1 + unknownWords)[0] : wordCount(anyUnknownsForms, close + 1) ? 'any' : [];
  return { query: query(expects), answers, unknowns };
}

function compile(inputs, io, { data = [], source = 'RDF data', tabling = false, reviewLe = false }, dutch, locale, origins = null) {
  const voice = { dutch, locale, ...vocabulary(dutch, locale) };
  const {
    language, words, code, booleanWords, ifWords, onlyIfForms, copula, mustNot, unknownWhether, negations,
  } = voice;
  const variableWording = new WeakMap(), warnings = [];
  const items = readItems(inputs, io, voice, origins);
  const starred = items.some((item) => item[0] === 'template' && item[2].some((t) => t.text === '*'));
  const templates = readTemplates(items, starred, voice), constants = readConstants(items, voice), prefixes = readPrefixes(items, voice);
  const properties = readProperties(items, templates, prefixes, starred, voice);
  if (data.length && !properties.size) throw new EyemindError(`RDF data joins a ${language} run through "${locale ? locale.phrases.properties[0] + ':' : dutch ? 'de RDF-eigenschappen zijn:' : 'the RDF properties are:'}", which binds templates to properties`);
  const scenarios = [];
  for (const [kind, name, , line, file] of items) {
    if (kind !== 'scenario') continue;
    if (scenarios.includes(name)) languageError(file, line, dutch, `scenario ${name} is stated twice`, locale);
    scenarios.push(name);
  }
  const threaded = scenarios.length > 0;
  const queries = [], expectations = [], helpers = new Set(), prologHelpers = new Set(), pending = [];
  const necessary = new Map(), abducibles = [], constraints = [], denials = [], flips = [];
  // Clauses wait until every one is read: their negations depend on whether
  // any fact or rule leaves a variable of its conclusion open.
  const emit = (kind, head, body, line, file, guard = null) => pending.push({ kind, head, body, line, file, guard });
  for (const name of scenarios) {
    const [, , , line, file] = items.find((item) => item[0] === 'scenario' && item[1] === name);
    emit('fact', st(SCENARIO, name), [], line, file);
  }
  // The two rules a chain template stands for: a direct link, and a link
  // followed by the rest of the chain.
  for (const template of templates.filter((t) => t.chain)) {
    const { base, line, file } = template.chain, S = new Var('Scenario');
    const [X, Y, Z] = ['X', 'Y', 'Z'].map((name) => new Var(name));
    const of = (t, a, b) => threaded ? st(t.name, S, a, b) : st(t.name, a, b);
    const guard = () => ({ counter: { n: 0 }, scenario: threaded ? S : null, rule: true });
    emit('backward', of(template, X, Y), [of(base, X, Y)], line, file, guard());
    emit('backward', of(template, X, Y), [of(base, X, Z), of(template, Z, Y)], line, file, guard());
  }
  const writebacks = readWritebacks(items, voice);
  // An ontology's kinds are transitive: what is a b is a c when the ontology
  // says that b is a c. One rule per such fact keeps the dependencies of
  // rules that negate other kinds apart.
  const kinds = [], witnessed = { n: 0 };
  let cases = null;  // where the document first reasons by cases
  for (let [kind, name, tokens, line, file] of items) {
    if (kind === 'template' || kind === 'scenario' || kind === 'constant' || kind === 'prefix' || kind === 'property') continue;
    if (tokens.writeback) continue;
    const compiler = new Compiler(file, templates, dutch, locale);
    compiler.constants = constants;
    compiler.prefixes = prefixes;
    Object.assign(compiler, { kb: kind === 'clause' ? name : null, label: tokens.label ?? null, designators: [], witnessed });
    if (kind === 'prolog') {
      // The clauses of a Prolog resource. A variable that occurs only in a
      // negation stands for any value there, as it does for Prolog's \+.
      for (const { head, body, line, counter } of compilePlResource(tokens, file, prologHelpers)) {
        if (!body.length && isGround(head)) {
          emit('fact', head, [], line, file);
          continue;
        }
        const goals = negatedOnly(head, body, counter);
        emit('backward', head, goals.length ? goals : ['true'], line, file, goals.length ? { counter, scenario: null, rule: true } : null);
      }
      continue;
    }
    const scope = new Scope(variableWording);
    if (kind === 'query') {
      compiler.scenario = threaded ? new Var('Scenario') : null;
      let body = tokens;
      // LE's "for which event:" names the thing a query asks for.
      const forWhich = dutch ? ['voor', 'welke'] : ['for', 'which'];
      if (startsWith(body, forWhich) || (dutch && startsWith(body, ['voor', 'welk']))) {
        const at = body.findIndex((t) => t.text === ':');
        if (at < 0) compiler.error(`expected ":" after "${forWhich.join(' ')} ..."`, line);
        compiler.term(body.slice(1, at), scope);
        body = body.slice(at + 1);
      }
      // LE2's flip query: "which minimal change to the scenario makes it the
      // case that GOAL". Its goal runs in the world of a scenario with changes.
      const flip = dutch ? ['welke', 'minimale', 'wijziging', 'van', 'het', 'scenario', 'zorgt', 'ervoor', 'dat']
        : ['which', 'minimal', 'change', 'to', 'the', 'scenario', 'makes', 'it', 'the', 'case', 'that'];
      const flipWords = wordsAt(body, words?.flip ?? [flip]);
      if (flipWords) {
        if (!threaded) compiler.error('a flip query changes a scenario; the document has none', line);
        const S = new Var('Scenario'), changes = new Var('Changes_');
        compiler.scenario = st('le:flip', S, changes);
        const goals = compiler.body(body.slice(flipWords.length), scope);
        anonymize(st('le:flip', S, changes), goals, scope);
        flips.push({ name, goals, S, changes, line, file });
        queries.push({ name, flip: true });
        for (const h of compiler.helpers) helpers.add(h);
        continue;
      }
      compiler.sentence = body;
      const goals = compiler.body(body, scope);
      const counter = { n: anonymize(st('true'), goals, scope) };
      const answer = openVariables(goals).filter((v) => !/^_\d+$/.test(v.name) && v !== compiler.scenario && !compiler.unnamed?.has(v));
      if (compiler.cases) cases ??= { line, file };
      const head = st(ANSWER, name, ...(threaded ? [compiler.scenario] : []), ...answer);
      emit('backward', head, threaded ? [st(SCENARIO, compiler.scenario), ...goals] : goals, line, file, { counter, scenario: compiler.scenario });
      emit('query', head, [], line, file);
      // A quoted name is written as the name, as LE writes its answers.
      queries.push({ name, tokens: body.map((t) => t.kind === 'string' ? quoteBooleanWord(t.value, booleanWords) : t.surface ?? t.text),
        attached: body.flatMap((t, i) => t.attached ? [i] : []),
        contractions: new Map(body.flatMap((t, i) => t.contraction ? [[i, t.contraction]] : [])),
        marks: scope.marks.map(({ at, length, variable }) => ({ at, length, slot: answer.indexOf(variable) })),
        cases: answer.flatMap((variable, slot) => compiler.caseVariables.has(variable) ? [slot] : []) });
      for (const h of compiler.helpers) helpers.add(h);
      continue;
    }
    const inScenario = kind === 'scenario clause';
    const expectation = readExpectation(tokens, voice, (message) => compiler.error(message, line));
    if (expectation) {
      if (!inScenario) compiler.error('an expectation belongs to a scenario', line);
      expectations.push({ scenario: name, ...expectation, line });
      continue;
    }
    compiler.scenario = !threaded ? null : inScenario ? name : new Var('Scenario');
    // An integrity constraint, "it must not be true that C": no answer's
    // assumptions may make C true.
    const constraint = wordsAt(tokens, mustNot);
    if (constraint) {
      const goals = compiler.body(tokens.slice(constraint.length), scope);
      anonymize(st('true'), goals, scope);
      constraints.push({ goals, line, file, scenario: compiler.scenario });
      for (const h of compiler.helpers) helpers.add(h);
      continue;
    }
    // A scenario may deny a sentence: it is then neither stated nor assumed.
    const denied = wordsAt(tokens, negations);
    if (denied) {
      if (!inScenario) compiler.error('a negated fact belongs to a scenario', line);
      const sentence = compiler.sentenceOf(tokens.slice(denied.length), scope, { data: true });
      if (!sentence) compiler.error(`no template matches "${phrase(tokens.slice(denied.length))}"`, line);
      denials.push({ term: compiler.relation(sentence.name, sentence.args), line, file });
      continue;
    }
    // "it is unknown whether S" makes the sentences S describes assumable,
    // in the knowledge base or in one scenario.
    if (unknownWhether.some((words) => startsWith(tokens, words))) {
      const sentence = compiler.sentenceOf(tokens.slice(4), scope, { data: true });
      if (!sentence) compiler.error(`no template matches "${phrase(tokens.slice(4))}"`, line);
      abducibles.push({ term: compiler.relation(sentence.name, sentence.args), line, file });
      continue;
    }
    // A fact may carry LE2's picture, "; image ...", which changes nothing.
    const semicolon = tokens.findIndex((t) => t.text === ';');
    if (semicolon > 0 && isWord(tokens[semicolon + 1] ?? {}, 'image')) tokens = tokens.slice(0, semicolon);
    const level = depths(tokens);
    const onlyAt = (k) => onlyIfForms.find((form) => startsWith(tokens, form, k - form.length + 1));
    const endOfHead = (k, only) => {
      const end = only ? k - only.length + 1 : k;
      return locale?.code === 'de' && tokens[end - 1]?.text === ',' ? end - 1 : end;
    };
    const ifAt = tokens.findIndex((t, k) => {
      if (level[k] !== 0 || !isWord(t, ...ifWords)) return false;
      if ((!dutch && !locale) || k === 0) return true;
      // These connectives can also be template words. A separator comes
      // after a complete head, as in Dutch "werkt als".
      const head = tokens.slice(0, endOfHead(k, onlyAt(k)));
      const types = LANGUAGE_TEMPLATES[code].standard;
      return [...templates, ...types].some((t) => !matches(t.parts, head).next().done) || compiler.alternatives(head, new Scope(), true) !== null;
    });
    // "Head only if Body" makes Body necessary: the opposite of the head holds
    // when Body does not, and the head then fails.
    const onlyIf = ifAt > 0 && onlyAt(ifAt);
    let headTokens = ifAt < 0 ? tokens : tokens.slice(0, endOfHead(ifAt, onlyIf));
    // In an ontology, "a student is a person" is about the kinds themselves.
    if (kind === 'ontology clause' && ifAt < 0 && isWord(headTokens[0], ...(locale?.articles ?? (dutch ? ['een'] : ['a', 'an']))) &&
        !isWord(headTokens[1] ?? {}, ...copula)) headTokens = headTokens.slice(1);
    if (!headTokens.length) compiler.error(`a rule needs a conclusion before "${tokens[ifAt].text}"`, line);
    // The conditions of the rule's section, if it has any.
    const shared = kind === 'clause' ? tokens.shared ?? null : null;
    // In a fact, an id that no phrase introduces is a name, as in Q1.
    compiler.fact = ifAt < 0 && !shared;
    if (reviewLe && !dutch && !locale && ifAt >= 0) {
      compiler.reviewing = true;
      compiler.sentence = tokens;
    }
    // A value that is an amount phrase is calculated after the conditions.
    const amount = compiler.amount(headTokens, scope, { data: true });
    const literals = amount ? null : compiler.alternatives(headTokens, scope);
    let head = amount ? amount.sentence : literals ? { name: 'or', args: literals } : compiler.sentenceOf(headTokens, scope, { data: true });
    // A scenario may state "A is B" with no template for it, as LE2 accepts;
    // it is a fact of the relation le_is.
    const isAt = headTokens.findIndex((t) => isWord(t, ...copula));
    if (!head && inScenario && ifAt < 0 && isAt > 0) {
      const a = compiler.term(headTokens.slice(0, isAt), scope), b = compiler.term(headTokens.slice(isAt + 1), scope);
      if (a !== null && b !== null) head = { name: 'le_is', args: [a, b] };
    }
    if (!head) {
      const builtin = compiler.sentenceOf(headTokens, new Scope());
      if (builtin?.builtin) compiler.error(`"${phrase(headTokens)}" is a built-in condition and cannot be concluded`, line);
      compiler.error(`no template matches "${phrase(headTokens)}"`, line);
    }
    // A fact becomes a rule with its section's conditions, the negations of
    // its write-backs, or the calculation of its amount.
    const limited = compiler.label !== null && writebacks.has(compiler.label);
    const asRule = ifAt >= 0 || shared !== null || limited || amount !== null;
    if (literals) {
      cases ??= { line, file };
      if (onlyIf) compiler.error(`"${onlyIf.join(' ')}" needs one sentence before it, which no case decides`, line);
      // "some" in alternatives states one witness that all of them share.
      const args = literals.flatMap((literal) => literal.args ?? []);
      const conclude = (goals) => {
        const stated = literals.some((literal) => literal.name === 'never') ? args : compiler.witnesses(args, goals, scope);
        let at = 0;
        return alternativesOf(literals.map((literal) => literal instanceof Struct ? new Struct(literal.name, literal.args.map(() => stated[at++])) : literal));
      };
      if (!asRule) {
        const stated = conclude(scope.pre), calls = scope.pre.splice(0);
        if (!calls.length && [...varsOf(stated)].every((v) => v === compiler.scenario)) {
          // A fact, stated in every scenario when it is the knowledge base's.
          for (const scenario of compiler.scenario instanceof Var ? scenarios : [null]) {
            emit('fact', scenario === null ? stated : substitute(stated, new Map([[compiler.scenario, scenario]])), [], line, file);
          }
        } else emit('backward', stated, calls, line, file, { counter: { n: 0 }, scenario: compiler.scenario, rule: true });
        continue;
      }
      head = { ...head, conclude };
    }
    if (!asRule) head = { ...head, args: compiler.witnesses(head.args, scope.pre, scope) };
    let headTerm = literals ? alternativesOf(literals) : compiler.relation(head.name, head.args);
    // A function in the conclusion is asked after the conditions.
    const headCalls = scope.pre.splice(0);
    if (kind === 'ontology clause' && ifAt < 0 && head.name === 'is_a' && head.args.every((arg) => isGround(arg))) kinds.push({ term: headTerm, line, file });
    if (!asRule) {
      // A ground fact of the knowledge base is stated in every scenario.
      if (compiler.scenario instanceof Var && !headCalls.length && head.args.every((arg) => isGround(arg))) {
        for (const scenario of scenarios) {
          emit('fact', new Struct(headTerm.name, [scenario, ...headTerm.args.slice(1)]), [], line, file);
          pending.at(-1).kb = true;
        }
        continue;
      }
      const body = [...(compiler.scenario instanceof Var ? [st(SCENARIO, compiler.scenario)] : []), ...headCalls];
      if (!body.length && isGround(headTerm)) emit('fact', headTerm, [], line, file);
      else emit('backward', headTerm, body, line, file);
      // A scenario fact is evidence of its source; one without is never
      // admissible in a source-scoped proof.
      if (inScenario) pending.at(-1).evidence = tokens.source ?? null;
      continue;
    }
    if (ifAt === tokens.length - 1) compiler.error(`a rule needs conditions after "${tokens[ifAt].text}"`, line);
    // A section's conditions come after the head, before the rule's own.
    const goals = shared ? compiler.body(compiler.sharedConditions(shared, scope), scope) : [];
    if (ifAt >= 0) {
      // LE1 also writes "if" followed by a leading "and". A single capital
      // such as Spanish Y can start the condition as a variable.
      const firstCondition = tokens[ifAt + 1];
      const leadingAnd = !BARE_ID.test(firstCondition.text) && compiler.connective(firstCondition) === 'and';
      goals.push(...(firstCondition.text === ':' ? compiler.numbered(tokens.slice(ifAt + 2), scope)
        : compiler.body(tokens.slice(ifAt + (leadingAnd ? 2 : 1)), scope)));
    }
    if (amount) {
      const set = compiler.condition([valueToken(amount.variable, line), { text: '=', kind: 'punct', line }, ...amount.formula], scope);
      if (!set) compiler.error(`no amount can be calculated from "${phrase(headTokens)}"`, line);
      goals.push(...set);
    }
    if (limited) {
      const limits = compiler.limits(compiler.label, writebacks, scope);
      if (limits === null) continue; // a write-back without conditions removes the rule
      goals.push(...limits);
    }
    if (compiler.sentence) reviewRule(tokens, scope, onlyIf ? null : headTerm, headTokens.length, [...goals, ...headCalls], file, warnings);
    if (onlyIf) {
      const template = templates.find((t) => t.name === head.name && t.arity === head.args.length && t.opposite);
      const opposite = compiler.relation(template ? template.opposite.name : `${head.name}:not`, head.args);
      const body = [st('not', conjunction(goals))];
      const counter = { n: anonymize(opposite, body, scope) };
      emit('backward', opposite, body, line, file, { counter, scenario: compiler.scenario, rule: true });
      necessary.set(`${head.name}/${headTerm.args.length}`, { name: head.name, opposite: opposite.name, arity: headTerm.args.length, line, file });
      for (const h of compiler.helpers) helpers.add(h);
      continue;
    }
    goals.push(...headCalls);
    if (literals) headTerm = head.conclude(goals);
    else {
      const concluded = compiler.witnesses(head.args, goals, scope);
      if (concluded !== head.args) headTerm = compiler.relation(head.name, concluded);
    }
    if (compiler.cases) cases ??= { line, file };
    const counter = { n: anonymize(headTerm, goals, scope) };
    emit('backward', headTerm, goals, line, file, { counter, scenario: compiler.scenario, rule: true });
    // LE2's system predicates: the section of a labelled rule, and the
    // designators of its numbered conditions.
    if (compiler.label !== null) {
      emit('fact', st('le_source_section', tokens.part ?? 'main', compiler.label), [], line, file);
      for (const designator of compiler.designators) emit('fact', st('le_source_element', compiler.label, designator, 'true'), [], line, file);
    }
    for (const h of compiler.helpers) helpers.add(h);
  }
  // What a case decides follows by forward rules, over the scenarios as they
  // are: no changes, assumptions or sources vary them.
  let decided = new Set();
  function decideCases() {
    const fail = (message, { line, file } = cases) => languageError(file, line, dutch, message, locale);
    const others = [[flips[0], 'a flip query'], [abducibles[0] ?? constraints[0] ?? denials[0], 'an assumption'],
      [templates.some((t) => t.assumable) && cases, 'an assumable template'],
      [pending.find((clause) => clause.body?.some((goal) => mentions(goal, 'le:according'))), 'a source-scoped condition']];
    for (const [found, what] of others) if (found) fail(`a document that reasons by cases cannot have ${what}`, found);
    const taken = templates.find((t) => ['never/1', 'certain/1', 'open_case/2', 'or/2'].includes(`${t.name}/${t.arity + (threaded ? 1 : 0)}`));
    if (taken) fail(`the template "${taken.text}" has the name of a word about cases; change a word of it`);
    decided = caseRules(pending, { templates, variableWording, threaded, dutch, locale, phrases: casePhrases(code, locale) });
    for (const [key, at] of necessary) if (decided.has(key)) fail(`"${onlyIfForms[0].join(' ')}" cannot limit a sentence that a case decides`, at);
  }
  // The sentences of the data, in every scenario when there are any.
  const inspectGraphs = helpers.has('le:graph_contains');
  for (const { head, kb } of dataFacts(data, { properties, scenarios, threaded, inspectGraphs })) {
    emit('fact', head, [], null, source);
    if (kb) pending.at(-1).kb = true;
  }
  // A fact or rule may leave a variable of its conclusion open. Then no
  // earlier condition surely binds a variable, and every negation tests its
  // variables at run time.
  const open = pending.some(({ kind, head, body, guard }) => kind !== 'query' && (guard ? guard.rule : true) &&
    [...varsOf(head)].some((v) => !/^_\d+$/.test(v.name) && v.name !== 'Scenario' && !openVariables(body).includes(v)));
  // A relation with "only if" rules holds by its other rules, through a base
  // relation, unless its opposite holds.
  for (const [key, { name, opposite, arity, line, file }] of necessary) {
    const base = `${name}:if`;
    for (const clause of pending) {
      if (clause.head instanceof Struct && `${clause.head.name}/${clause.head.args.length}` === key) clause.head = new Struct(base, clause.head.args);
    }
    const args = Array.from({ length: arity }, (_, i) => new Var(i === 0 && threaded ? 'Scenario' : `A${i}`));
    emit('backward', new Struct(name, args), [new Struct(base, args), st('not', new Struct(opposite, args))], line, file,
      { counter: { n: 0 }, scenario: threaded ? args[0] : null, rule: true });
  }
  for (const { term, line, file } of kinds) {
    const S = new Var('Scenario'), X = new Var('X'), [sub, kind] = term.args.slice(-2);
    const isA = (a, b) => threaded ? st('is_a', S, a, b) : st('is_a', a, b);
    emit('backward', isA(X, kind), [isA(X, sub)], line, file, { counter: { n: 0 }, scenario: threaded ? S : null, rule: true });
  }
  if (cases) decideCases();
  if (flips.length) flipWorlds(pending, { templates, flips, scenarios, helpers, emit });
  scopeProofs(pending, { templates, threaded, emit });
  const assumable = new Set([...templates.filter((t) => t.assumable).map((t) => `${t.name}/${t.arity + (threaded ? 1 : 0)}`),
    ...abducibles.map(({ term }) => `${term.name}/${term.args.length}`)]);
  unfold(pending, templates, threaded, decided);
  const backwardRecursion = forwardRecursion(pending, templates, threaded, assumable);
  const abductive = assumable.size > 0 || constraints.length > 0;
  if (abductive) abduce(pending, { templates, threaded, assumable, abducibles, constraints, denials, helpers, emit });
  for (const clause of pending) {
    if (!clause.guard) continue;
    const { counter, scenario } = clause.guard;
    clause.body = guardNegations(clause.body, new Set(scenario instanceof Var ? [scenario] : []), counter, open, variableWording);
  }
  const { clauses, sources } = stateClauses(pending, { language, helpers, prologHelpers, tabled: tabling ? backwardRecursion : [] });
  if (cases) for (const stated of sources) stated.cases = true;
  // Answers write an IRI with the document's prefixes.
  templates.prefixes = prefixes;
  templates.booleanWords = booleanWords;
  templates.locale = locale;
  templates.threaded = threaded;
  templates.code = code;
  templates.caseWords = casePhrases(code, locale);
  return { kind: 'le', text: `// Compiled from ${language} to Logic Script.\n\n` + clauses.join('\n') + '\n',
    program: new Program(sources), prefixes, warnings, compiled: { templates, scenarios, threaded, queries, expectations, abductive, variableWording, dutch, locale } };
}
