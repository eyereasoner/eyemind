// The sentences of Logical English as goals: the variables of a clause by
// their phrases, and the compiler of terms, formulas, conditions and
// aggregates against the templates of a document.
import { ROUNDING_MODES, isArithmeticFunction, takes } from './arith.js';
import { CASE_WORDS } from './le-cases.js';
import { iriOf } from './le-data.js';
import { decimalText } from './le-decimal.js';
import { substitute, varsOf } from './le-goals.js';
import { NEEDS } from './le-helpers.js';
import {
  AGGREGATES, BOOLEAN_VALUES, BOOLEAN_WORDS, COMPARISONS, DEFINITE, FUNCTION_ALIASES, GROUPS, INFLECTED,
  INLINE_NEGATION, INTRODUCING, LANGUAGE_TEMPLATES, LN_AGGREGATES, LN_DEFINITE, LN_GROUPS, LN_INTRODUCING,
  LN_NEGATION, LN_PRONOUNS, NEGATION, OPERATORS, PRONOUNS, RESERVED, VERB_FINAL_MATCHES, balanced, bracketedName,
  depths, findWords, indexOfWords, isWord, joined, languageError, lower, matches, phrase, st, startsWith, wordsAt,
} from './le-words.js';
import { EMPTY, Struct, Var, conjunction, listFromItems } from './terms.js';
import { write } from './writer.js';

// An id names a variable: "a person X", or X alone. As in LE2, an id is one
// capital letter, possibly with digits, or a word of at most six capitals
// other than UK; eyemind reads short names such as Bob as names, as LE1 does.
// Alone, before any phrase introduces it, only a capital letter with
// possibly digits is a variable: LE1 programs use acronyms such as GST and
// CET as names.
export const spelling = (words) => words.map((t) => t.text).join(' ').replaceAll('_', ' ');
const ID = /^(?:[A-Z][0-9]*|(?!UK$)[A-Z][A-Z0-9_]{1,5})$/;
export const BARE_ID = /^[A-Z][0-9]*$/;

// LE2's lists of values (language reference §18.1), and the lists of an
// amount phrase (§18.4), whose values are amounts.
const VALUE_LISTS = [[['any', 'of', 'the', 'following'], 'any'], [['none', 'of', 'the', 'following'], 'none'],
  [['all', 'of', 'the', 'following'], 'all'], [['each', 'of', 'the', 'following'], 'all']];
const LEAST = [[['the', 'least', 'of', 'the', 'following'], 'min'], [['the', 'greatest', 'of', 'the', 'following'], 'max']];
// The places an amount phrase can fill: a sentence's last place of one of
// these types.
const AMOUNT_PLACE = /(?:^|\s)(?:amount|limit|excess|payment|benefit|sum|cost|price|value|fee|premium|deductible|reserve|total|settlement)s?$/i;
// A token that stands for a term already made, such as a fresh variable.
export const valueToken = (value, line) => ({ text: '(…)', kind: 'value', value, line });

// Words with commas between them, as one name.
const commaName = (tokens) => tokens.length > 2 && tokens.some((t) => t.text === ',') &&
  tokens.every((t, k) => t.kind === 'word' || t.kind === 'number' || t.text === ',' && k > 0 && k < tokens.length - 1 && tokens[k - 1].text !== ',');

// The values of a list, one a line, without a final ";", ",", "; or" or
// "; and", and without a marker such as (a), (iv) or a) before them.
function listItems(tokens) {
  const lines = [];
  for (const t of tokens) {
    if (t.bol || !lines.length) lines.push([]);
    lines.at(-1).push(t);
  }
  const short = (t) => (t?.kind === 'word' || t?.kind === 'number') && t.text.length <= 4;
  return lines.map((item) => {
    if (item.length > 1 && isWord(item.at(-1), 'or', 'and') && [';', ','].includes(item.at(-2).text)) item = item.slice(0, -2);
    while (item.length && [';', ','].includes(item.at(-1).text)) item = item.slice(0, -1);
    if (item[0]?.text === '(' && short(item[1]) && item[2]?.text === ')') return item.slice(3);
    if (short(item[0]) && item[1]?.text === ')') return item.slice(2);
    return item;
  }).filter((item) => item.length);
}

// LE2's amount phrases as the tokens of arithmetic: "A, up to L" (or "but
// not more than L") is min(A, L), "A less D" max(A - D, 0), "A or B,
// whichever is the less" min(A, B), and "the least of the following:", one
// value a line, the min of the values. Each phrase acts on all before it.
// Null when the tokens are no amount phrase.
function amountFormula(tokens) {
  const line = tokens[0]?.line ?? 0;
  const token = (text, kind = 'punct', value) => ({ text, kind, line, indent: 0, bol: false, value });
  const group = (part) => [token('('), ...part, token(')')];
  const call = (name, a, b) => [token(name, 'word'), token('('), ...a, token(','), ...b, token(')')];
  const trim = (part) => {
    while (part.length && [',', ';'].includes(part.at(-1).text)) part = part.slice(0, -1);
    return part;
  };
  const level = depths(tokens);
  const modifier = (k) => {
    if (level[k] !== 0) return null;
    const comma = k > 0 && tokens[k - 1].text === ',';
    if (comma && startsWith(tokens, ['whichever', 'is', 'the'], k)) {
      const word = lower(tokens[k + 3] ?? {});
      if (['less', 'lesser', 'lower'].includes(word)) return { op: 'min', length: 4 };
      if (['greater', 'higher'].includes(word)) return { op: 'max', length: 4 };
    }
    // "less than" compares, and is never an amount phrase.
    if (k > 0 && isWord(tokens[k], 'less') && !isWord(tokens[k + 1] ?? {}, 'than')) return { op: 'less', length: 1 };
    if (comma && startsWith(tokens, ['up', 'to'], k)) return { op: 'up to', length: 2 };
    if (comma && startsWith(tokens, ['but', 'not', 'more', 'than'], k)) return { op: 'up to', length: 4 };
    return null;
  };
  let acc = null, alternatives = null, k;
  const least = LEAST.find(([words]) => startsWith(tokens, words) && tokens[words.length]?.text === ':');
  if (least) {
    // The values are the lines below; a line that starts with a modifier
    // ends them.
    const start = least[0].length + 1;
    k = tokens.findIndex((t, m) => m > start && t.bol && modifier(m));
    if (k < 0) k = tokens.length;
    const items = listItems(tokens.slice(start, k));
    if (!items.length) return null;
    acc = items.map(group).reduce((a, b) => call(least[1], a, b));
  } else {
    k = tokens.findIndex((t, m) => modifier(m));
    if (k <= 0) return null;
    // "A or B" waits for "whichever is the less".
    const parts = [[]];
    for (let m = 0; m < k; m++) {
      if (level[m] === 0 && isWord(tokens[m], 'or')) parts.push([]);
      else parts.at(-1).push(tokens[m]);
    }
    if (parts.map(trim).some((part) => !part.length)) return null;
    if (parts.length === 1) acc = group(trim(parts[0]));
    else alternatives = parts.map(trim);
  }
  // The modifiers, each with its operand up to the next one.
  while (k < tokens.length) {
    const found = modifier(k);
    if (!found) return null;
    let next = k + found.length;
    while (next < tokens.length && !modifier(next)) next++;
    const operand = trim(tokens.slice(k + found.length, next));
    if (found.op === 'min' || found.op === 'max') {
      if (!alternatives || operand.length) return null;
      acc = alternatives.map(group).reduce((a, b) => call(found.op, a, b));
      alternatives = null;
    } else {
      if (acc === null || !operand.length) return null;
      acc = found.op === 'less' ? call('max', [...acc, token('-'), ...group(operand)], [token('0', 'number', 0n)])
        : call('min', acc, group(operand));
    }
    k = next;
  }
  return alternatives ? null : acc;
}

// The variables of one clause, by the phrase that introduced them and by
// their id. A scope can be saved and restored while conditions are tried.
export class Scope {
  constructor(variableWording = null) {
    this.names = new Map();
    this.used = new Set(['Scenario']);
    this.marks = [];
    this.variableWording = variableWording;
    this.definites = [];
    // The goals that function calls in the condition being read need first,
    // and the calls made so far, so that one call is asked once.
    this.pre = [];
    this.calls = new Map();
  }

  save() { return [new Map(this.names), new Set(this.used), this.marks.length, this.pre.length, new Map(this.calls), this.definites.length]; }
  restore([names, used, marks, pre, calls, definites]) {
    this.names = names; this.used = used; this.marks.length = marks; this.pre.length = pre; this.calls = calls;
    this.definites.length = definites;
  }

  // A name's underscores are spaces, as LE2 reads them: the phrase
  // "Sales Associates" refers to "a Sales_Associates".
  find(words, definite = null) {
    const variable = this.names.get(spelling(words).toLowerCase()) ??
      (words.length === 1 ? this.names.get(`#${words[0].text}`) : undefined);
    if (variable && definite) this.definites.push([variable, definite]);
    return variable;
  }

  // Without an article, preserve case so a name such as Person can stand
  // alongside the variable introduced by "a person".
  findBare(words) {
    const id = words.length === 1 ? this.names.get(`#${words[0].text}`) : undefined;
    return id ?? this.names.get(`=${spelling(words)}`);
  }

  introduce(words, article = null) {
    const existing = this.find(words);
    if (existing) return existing;
    // After a type, LE2 also reads a short capitalized word as the id, as in
    // "a number MyD" or "an account Acc".
    const id = words.length > 1 && (ID.test(words.at(-1).text) || /^[A-Z][A-Za-z0-9]{0,2}$/.test(words.at(-1).text)) ? words.at(-1).text : words.length === 1 && ID.test(words[0].text) ? words[0].text : null;
    if (id && this.names.has(`#${id}`)) return this.names.get(`#${id}`);
    let base = id ?? words.map((t) => t.text[0].toUpperCase() + t.text.slice(1)).join('').replace(/[^\p{L}\p{N}]/gu, '');
    if (!/^\p{Lu}/u.test(base)) base = `V${base}`;
    let name = base;
    for (let n = 2; this.used.has(name); n++) name = `${base}${n}`;
    this.used.add(name);
    const variable = new Var(name);
    this.variableWording?.set(variable, { id, noun: phrase(words), article });
    const spelled = spelling(words);
    this.names.set(spelled.toLowerCase(), variable);
    this.names.set(`=${spelled}`, variable);
    if (id) this.names.set(`#${id}`, variable);
    return variable;
  }
}

// ---------------------------------------------------------------- Compiler

// The words about cases, unless a template of the document has them itself:
// found once per document, for the compilers of all its clauses.
const caseWords = new WeakMap();
function wordsFor(templates, words) {
  const said = (form) => templates.some(({ parts }) => parts.some((_, k) => form.every((word, i) => parts[k + i]?.word === word)));
  return Object.fromEntries(Object.keys(CASE_WORDS.en).map((key) => [key, words[key].filter((form) => key === 'asIn' || !said(form))]));
}

export class Compiler {
  constructor(file, templates, dutch, locale = null) {
    this.file = file;
    this.templates = templates;
    this.dutch = dutch;
    this.locale = locale;
    this.introducing = locale?.introducing ?? (dutch ? LN_INTRODUCING : INTRODUCING);
    this.multiwordQuestions = locale?.words.which.filter((form) => form.length > 1) ?? [];
    this.definite = locale?.definite ?? (dutch ? LN_DEFINITE : DEFINITE);
    this.pronouns = locale?.words.pronouns.flat() ?? (dutch ? LN_PRONOUNS : PRONOUNS);
    this.language = locale?.code ?? (dutch ? 'nl' : 'en');
    this.existential = new Set([...locale?.words.some.flat() ?? (dutch ? ['enig', 'enige'] : ['some']), ...this.pronouns]);
    this.negation = dutch ? LN_NEGATION : NEGATION;
    this.universal = dutch ? ['voor', 'alle', 'gevallen', 'waarin'] : ['for', 'all', 'cases', 'in', 'which'];
    this.consequence = dutch ? ['geldt', 'dat'] : ['it', 'is', 'the', 'case', 'that'];
    this.negations = locale?.words.not ?? (dutch ? [this.negation] : [this.negation, ['not', 'the', 'case', 'that']]);
    this.universals = locale?.words.forAll ?? [this.universal];
    this.consequences = locale?.words.consequence ?? [this.consequence];
    this.andWords = locale?.words.and.flat() ?? [dutch ? 'en' : 'and'];
    this.orWords = locale?.words.or.flat() ?? [dutch ? 'of' : 'or'];
    this.questions = locale?.questions ?? (dutch ? ['welk', 'welke', 'wat', 'wie', 'wanneer', 'waar'] : ['which', 'what', 'who', 'when', 'where']);
    this.stopInVariable = locale ? [...locale.words.that.flat(), ...locale.words.if.flat()] : dutch ? ['dat', 'als'] : ['that', 'if'];
    this.booleanWords = locale ? [locale.phrases.boolFalse[0], locale.phrases.boolTrue[0]] : BOOLEAN_WORDS[dutch ? 'nl' : 'le'];
    if (!caseWords.has(templates)) caseWords.set(templates, wordsFor(templates, locale?.words ?? CASE_WORDS[this.language]));
    this.caseWords = caseWords.get(templates);
    // Whether a sentence reasons by cases, and the variables that name a case.
    this.cases = false;
    this.caseVariables = new Set();
    this.helpers = new Set();
  }

  error(message, line) { languageError(this.file, line, this.dutch, message, this.locale); }

  connective(token) {
    if (isWord(token, ...this.andWords)) return 'and';
    if (isWord(token, ...this.orWords)) return 'or';
    return null;
  }

  qualified(words) {
    // A Dutch qualifier drops its -e after een before a neuter noun: een ander
    // dossier and het andere dossier are one variable.
    if (this.dutch) {
      return words.map((word, i) => i < words.length - 1 && /^(ander|nieuw|vorig|volgend|oud|eerder|later)$/i.test(word.text)
        ? { ...word, text: word.text + 'e' } : word);
    }
    if (this.locale?.code !== 'de') return words;
    return words.map((word, i) => {
      if (i === words.length - 1) return word;
      const base = /^(ander|weiter|neu|vorherig|nächst|aktuell|letzt|gleich|ursprünglich|einzig|gegeben|erst|zweit|dritt|viert|fünft|sechst|siebt|acht|neunt|zehnt)(?:en|er|es|em|e)$/i.exec(word.text);
      return base ? { ...word, text: base[1] + 'e' } : word;
    });
  }

  reference(scope, words, article) {
    const definite = this.dutch || this.locale ? article : null;
    const exact = scope.find(words, definite);
    if (exact) return exact;
    if (INFLECTED[this.language]) return this.inflectedReference(scope, words, definite);
    if (this.locale?.code !== 'de') return exact;
    // German definite phrases can use an oblique ending for the same noun
    // or qualifier. Try the exact spelling first, then the documented endings.
    const qualified = this.qualified(words);
    const noun = qualified.at(-1), found = scope.find(qualified, definite);
    if (found || !noun) return found;
    const spellings = [];
    for (const ending of ['ses', 'en', 'es', 'ns', 'n', 's', 'e']) {
      if (noun.text.endsWith(ending) && noun.text.length > ending.length + 1) spellings.push(noun.text.slice(0, -ending.length));
      spellings.push(noun.text + ending);
    }
    const candidates = new Map();
    for (const text of spellings) {
      const inflected = [...qualified.slice(0, -1), { ...noun, text }];
      const variable = scope.find(inflected);
      if (variable) candidates.set(variable, inflected);
    }
    return candidates.size === 1 ? scope.find(candidates.values().next().value, definite) : undefined;
  }

  // A reference whose words differ from the introduction by their endings:
  // a Scandinavian definite suffix, as personen for en person, or a Polish
  // case, as tej osoby for pewna
  // osoba. Only a reference that fits exactly one variable resolves.
  inflectedReference(scope, words, definite = null) {
    const { same } = INFLECTED[this.language];
    const candidates = new Set();
    for (const [spelled, variable] of scope.names) {
      if (spelled.startsWith('=') || spelled.startsWith('#')) continue;
      const introduced = spelled.split(' ');
      if (introduced.length === words.length &&
          introduced.every((word, i) => same(word, lower(words[i]), i === words.length - 1, definite))) candidates.add(variable);
    }
    if (candidates.size !== 1) return undefined;
    const [variable] = candidates;
    if (definite) scope.definites.push([variable, definite]);
    return variable;
  }

  helper(name, ...args) {
    for (const needed of [name, ...(NEEDS[name] ?? [])]) this.helpers.add(needed);
    return st(name, ...args);
  }

  // A relation's goal: the scenario comes first when the document has any.
  relation(name, args) { return this.scenario === null ? st(name, ...args) : st(name, this.scenario, ...args); }

  // "some" in a conclusion says that something exists. A variable it
  // introduces that no condition binds becomes a witness,
  // le:some(Article, Noun, N, Others): a term of the clause's other
  // variables, so that the fact or rule states one such thing, not every
  // thing, while "a" and "an" keep LE's generic reading.
  witnesses(args, goals, scope) {
    const bound = new Set(), existential = new Map();
    for (const goal of goals) varsOf(goal, bound);
    if (this.scenario instanceof Var) bound.add(this.scenario);
    const own = new Set();
    for (const arg of args) varsOf(arg, own);
    for (const v of own) {
      const wording = scope.variableWording?.get(v);
      if (!bound.has(v) && wording && this.existential.has(wording.article)) existential.set(v, wording);
    }
    if (!existential.size) return args;
    const others = [...own, ...bound].filter((v, i, all) => !existential.has(v) && all.indexOf(v) === i)
      .sort((a, b) => a.name.localeCompare(b.name));
    // A pronoun's witness has no noun: alguém, not alguém alguém.
    const map = new Map([...existential].map(([v, { article, noun, pronoun }]) =>
      [v, new Struct('le:some', [article, pronoun ? '' : noun, BigInt(++this.witnessed.n), listFromItems(others)])]));
    return args.map((arg) => substitute(arg, map));
  }

  // The term a slice of tokens names, or null when it names none.
  term(tokens, scope, { type = false } = {}) {
    if (!tokens.length) return null;
    const [first] = tokens;
    if (tokens.length === 1 && first.kind === 'prefixed') return st('iri', iriOf(first, this.prefixes ?? {}, (m) => this.error(m, first.line)));
    if (tokens.length === 1 && (first.kind === 'string' || first.kind === 'value')) return first.value;
    if (tokens.length === 1 && first.kind === 'date') return st('date', ...first.value);
    if (tokens.length === 1 && first.kind === 'number') return first.value;
    if (tokens.length === 2 && first.text === '-' && tokens[1].kind === 'number') {
      const { value } = tokens[1];
      return value instanceof Struct ? st('decimal', -value.args[0], value.args[1]) : -value;
    }
    if (isWord(first, 'float') && tokens[1]?.text === '(' && tokens.at(-1).text === ')') {
      const literal = tokens.slice(2, -1);
      if (literal.length === 1 && literal[0].kind === 'number' ||
          literal.length === 2 && literal[0].text === '-' && literal[1].kind === 'number') {
        const { value } = literal.at(-1);
        const magnitude = value instanceof Struct ? Number(decimalText(value)) : Number(value);
        return literal.length === 2 ? -magnitude : magnitude;
      }
    }
    if (first.text === '[' && tokens.at(-1).text === ']' && balanced(tokens.slice(1, -1))) {
      const inner = tokens.slice(1, -1), items = [];
      if (!inner.length) return EMPTY;
      const level = depths(inner);
      let start = 0;
      for (let i = 0; i <= inner.length; i++) {
        if (i < inner.length && !(inner[i].text === ',' && level[i] === 0)) continue;
        const item = this.term(inner.slice(start, i), scope);
        if (item === null) return null;
        items.push(item);
        start = i + 1;
      }
      return listFromItems(items);
    }
    // LE2's explicit variable: *a name*.
    if (first.text === '*' && tokens.at(-1).text === '*' && tokens.length > 2 && tokens.slice(1, -1).every((t) => t.kind === 'word')) {
      const words = tokens.slice(1, -1), article = lower(words[0]);
      const definite = this.definite.includes(article);
      const named = this.introducing.has(article) || definite ? words.slice(1) : words;
      const existing = definite ? this.reference(scope, named, article) : scope.find(named);
      return this.mark(scope, existing ??
        scope.introduce(this.qualified(named.length ? named : words), article), this.offset(tokens), tokens.length);
    }
    if (!tokens.every((t) => t.kind === 'word' || t.kind === 'number' || t.text === '&') && !bracketedName(tokens)) {
      return tokens.some((t) => t.kind === 'value') ? this.call(tokens, scope) : null;
    }
    // An indefinite pronoun, such as someone or alguém, introduces a variable
    // on its own, and the same pronoun again in the clause refers to it.
    if (tokens.length === 1 && isWord(first, ...this.pronouns)) {
      const variable = scope.introduce([first], lower(first));
      const wording = scope.variableWording?.get(variable);
      if (wording) wording.pronoun = true;
      return this.mark(scope, variable, this.offset(tokens), 1);
    }
    // A lone which, what, who, when or where asks for a value.
    if (tokens.length === 1 && isWord(first, ...this.questions)) {
      return this.mark(scope, scope.introduce([{ ...first, text: first.text[0].toUpperCase() + first.text.slice(1) }]), this.offset(tokens), 1);
    }
    const question = wordsAt(tokens, this.multiwordQuestions);
    const head = lower(first), rest = tokens.slice(question?.length ?? 1);
    const introducing = question || this.introducing.has(head);
    // A kind is a name, unless a phrase such as "which type" asks for it.
    if (type && !(introducing && rest.length && scope.find(rest) === undefined && rest.length <= 2)) return tokens.map((t) => t.text).join(' ');
    const at = this.offset(tokens);
    // English "another person" is "an other person": the other person refers to it.
    if (!this.dutch && !this.locale && head === 'another' && rest.length && rest.length <= 5 &&
        rest.every((t) => t.kind === 'word' && !isWord(t, ...this.stopInVariable))) {
      return this.mark(scope, scope.introduce([{ ...first, text: 'other' }, ...rest], 'an'), at, tokens.length);
    }
    if (introducing && rest.length && rest.length <= 6 && rest.every((t) => t.kind === 'word' && !isWord(t, ...this.stopInVariable))) {
      return this.mark(scope, scope.introduce(this.qualified(rest), question?.join(' ') ?? head), at, tokens.length);
    }
    const constant = this.constants?.get(tokens.map((t) => t.text.toLowerCase()).join(' '));
    if (this.definite.includes(head) && rest.length) {
      const found = this.reference(scope, rest, head);
      if (found) return this.mark(scope, found, at, tokens.length);
      if (constant !== undefined) return constant;
      const called = this.call(tokens, scope);
      if (called !== null) return called;
      if (this.reviewing && at >= 0) scope.marks.push({ at, length: tokens.length, unresolved: true });
      return first.elision ? first.text + phrase(rest) : joined([head, ...rest.map((t) => t.text)]);
    }
    const found = scope.findBare(tokens);
    if (found) return this.mark(scope, found, at, tokens.length);
    // A Scandinavian noun refers back with its definite suffix and no article.
    if (INFLECTED[this.language]?.suffixed && tokens.every((t) => t.kind === 'word')) {
      const suffixed = this.inflectedReference(scope, tokens);
      if (suffixed) return this.mark(scope, suffixed, at, tokens.length);
    }
    if (constant !== undefined) return constant;
    if (tokens.length === 1 && first.kind === 'word') {
      const boolean = this.booleanWords.indexOf(this.locale ? lower(first) : first.text);
      if (boolean >= 0) return BOOLEAN_VALUES[boolean];
    }
    const called = this.call(tokens, scope);
    if (called !== null) return called;
    if (tokens.length === 1 && BARE_ID.test(first.text) && !this.fact) return this.mark(scope, scope.introduce(tokens), at, 1);
    return joined(tokens.map((t) => t.text));
  }

  // Where a slice starts in the sentence a query renders its answers from.
  offset(tokens) { return this.sentence ? this.sentence.indexOf(tokens[0]) : -1; }

  mark(scope, variable, at, length) {
    if (at >= 0) scope.marks.push({ at, length, variable });
    return variable;
  }

  // An arithmetic formula or a term: { term, goals, formula }.
  expression(tokens, scope) {
    // In a formula, ET-P is ET - P when its parts are variables.
    tokens = tokens.flatMap((t) => {
      if (t.kind !== 'word' || !t.text.includes('-') || scope.findBare([t])) return [t];
      const parts = t.text.split('-').map((text) => ({ ...t, text }));
      if (!parts.every((part) => scope.findBare([part]))) return [t];
      return parts.flatMap((part, i) => i ? [{ ...t, text: '-', kind: 'punct' }, part] : [part]);
    });
    const level = depths(tokens);
    // An explicit variable, *a name*, is a term, not a product.
    const starred = (from) => {
      if (tokens[from]?.text !== '*') return -1;
      const end = tokens.findIndex((t, j) => j > from && t.kind !== 'word');
      return end > from + 1 && tokens[end].text === '*' ? end : -1;
    };
    if (starred(0) === tokens.length - 1 || !tokens.some((t, i) => level[i] === 0 && (OPERATORS.has(lower(t)) && !(t.kind === 'word' && t.text !== 'mod')) || t.text === '(')) {
      const term = this.term(tokens, scope);
      return term === null ? null : { term, goals: [], formula: false };
    }
    const goals = [];
    let at = 0;
    const peek = () => tokens[at];
    const operand = () => {
      const start = at;
      let depth = 0;
      while (at < tokens.length) {
        const t = tokens[at];
        if (t.text === '[') depth++;
        if (t.text === ']') depth--;
        if (depth === 0 && (OPERATORS.has(lower(t)) && (t.kind !== 'word' || t.text === 'mod') || t.text === '(' || t.text === ')' || t.text === ',')) break;
        at++;
      }
      if (at === start) return null;
      // A function with its last argument in brackets: the double of (N + 1).
      if (peek()?.text === '(' && this.templates.some((t) => t.function)) {
        const words = tokens.slice(start, at), open = at;
        at++;
        const inner = sum();
        if (inner !== null && peek()?.text === ')') {
          at++;
          const value = new Var(`V${scope.pre.length + 1}_`);
          scope.pre.push(st('is', value, inner));
          const call = this.call([...words, { text: '(…)', kind: 'value', value, line: words[0].line }], scope);
          if (call !== null) return call;
        }
        at = open;
      }
      return this.term(tokens.slice(start, at), scope);
    };
    const factor = () => {
      const t = peek();
      if (!t) return null;
      if (t.text === '-') { at++; const f = factor(); return f === null ? null : st('neg', f); }
      // Where an operand starts, * opens an explicit variable.
      if (starred(at) > at) { const end = starred(at); const v = this.term(tokens.slice(at, end + 1), scope); at = end + 1; return v; }
      if (t.text === '(') {
        at++;
        const e = sum();
        if (e === null || peek()?.text !== ')') return null;
        at++;
        return e;
      }
      const name = lower(t), operator = FUNCTION_ALIASES.get(name) ?? name;
      if (t.kind === 'word' && isArithmeticFunction(operator) && tokens[at + 1]?.text === '(') {
        const args = [];
        at += 2;
        while (true) {
          const arg = sum();
          if (arg === null) return null;
          args.push(arg);
          if (peek()?.text !== ',') break;
          at++;
        }
        const roundingMode = name === 'round' && args.length === 3;
        if (peek()?.text !== ')' || (!roundingMode && !takes(operator, args.length)) || FUNCTION_ALIASES.has(name) && args.length !== 1) return null;
        if (roundingMode && !ROUNDING_MODES.has(args[2])) this.error('round needs one of half_up, half_even, down or up as its third argument', t.line);
        at++;
        return st(operator, ...args);
      }
      return operand();
    };
    const product = () => {
      let left = factor();
      while (left !== null && peek() && ['*', '/', '//'].includes(peek().text) || (left !== null && peek() && peek().kind === 'word' && peek().text === 'mod')) {
        const op = peek().text;
        at++;
        const right = factor();
        if (right === null) return null;
        if (op === '/') {
          const quotient = new Var(`Q${this.quotients = (this.quotients ?? 0) + 1}_`);
          goals.push(this.helper('le:divide', left, right, quotient));
          left = quotient;
        } else left = st(op === '*' ? 'mul' : op === '//' ? 'floordiv' : 'mod', left, right);
      }
      return left;
    };
    const sum = () => {
      let left = product();
      while (left !== null && peek() && (peek().text === '+' || peek().text === '-')) {
        const op = peek().text;
        at++;
        const right = product();
        if (right === null) return null;
        left = st(op === '+' ? 'add' : 'sub', left, right);
      }
      return left;
    };
    const term = sum();
    if (term === null || at !== tokens.length) return null;
    // Prolog stops a formula over a name with an error, which LE2 reads as
    // no answer; such a condition fails.
    const names = (t) => typeof t === 'string' ? !['pi', 'e', 'tau'].includes(t)
      : t instanceof Struct && t.name !== 'date' && (t.name === 'round' ? t.args.slice(0, 2) : t.args).some(names);
    if (names(term)) return { term: 0n, goals: [...goals, 'fail'], formula: true };
    return { term, goals, formula: true };
  }

  equal(a, b) {
    if (!a.formula && !b.formula) return [...a.goals, ...b.goals, st('unify', a.term, b.term)];
    if (!a.formula) return [...b.goals, st('is', a.term, b.term)];
    if (!b.formula) return [...a.goals, st('is', b.term, a.term)];
    return [...a.goals, ...b.goals, st('eq', a.term, b.term)];
  }

  different(a, b) {
    if (!a.formula && !b.formula) return [st('not_unify', a.term, b.term)];
    return [...a.goals, ...b.goals, st('ne', a.term, b.term)];
  }

  compare(op, a, b) { return [...a.goals, ...b.goals, st(op, a.term, b.term)]; }

  // One condition: a comparison, or a sentence of a template.
  // A condition, after the goals its function calls need.
  condition(tokens, scope) {
    const start = scope.pre.length;
    const goals = this.conditionOnly(tokens, scope);
    return goals && [...scope.pre.splice(start), ...goals];
  }

  // A function phrase without its value, as in "the price of a cup with
  // capacity 200 ml": a variable that a call of the function binds.
  call(tokens, scope) {
    const functions = this.templates.filter((t) => t.function).sort((a, b) => b.words - a.words);
    for (const template of functions) {
      for (const fills of matches(template.function, tokens)) {
        const saved = scope.save();
        const args = fills.map((fill) => this.term(fill, scope));
        if (args.every((arg) => arg !== null)) {
          const key = `${template.name}(${args.map((arg) => write(arg)).join(', ')})`;
          if (scope.calls.has(key)) return scope.calls.get(key);
          const value = new Var(`F${scope.calls.size + 1}_`);
          scope.pre.push(this.relation(template.name, [...args, value]));
          scope.calls.set(key, value);
          return value;
        }
        scope.restore(saved);
      }
    }
    return null;
  }

  conditionOnly(tokens, scope) {
    const named = this.namedList(tokens, scope);
    if (named) return named;
    // An amount phrase sets the value of a variable, or of a sentence.
    const amount = this.amount(tokens, scope, { condition: true });
    if (amount) {
      const line = tokens[0].line;
      const goals = this.conditionOnly([valueToken(amount.variable, line), { text: '=', kind: 'punct', line }, ...amount.formula], scope);
      return goals && (amount.sentence ? [...goals, this.relation(amount.sentence.name, amount.sentence.args)] : goals);
    }
    const level = depths(tokens);
    const at = tokens.findIndex((t, i) => level[i] === 0 && t.kind === 'punct' && COMPARISONS.has(t.text));
    if (at > 0) {
      const a = this.expression(tokens.slice(0, at), scope), b = a && this.expression(tokens.slice(at + 1), scope);
      if (!a || !b) return null;
      const op = tokens[at].text;
      if (op === '=' || op === '==') return this.equal(a, b);
      if (op === '!=' || op === '\\=') return this.different(a, b);
      if (op === '\\==') return [st('not_identical', a.term, b.term)];
      return this.compare({ '<': 'lt', '>': 'gt', '<=': 'le', '=<': 'le', '>=': 'ge' }[op], a, b);
    }
    let sentence = this.sentenceOf(tokens, scope, { condition: true });
    const positive = sentence ? null : this.withoutNegation(tokens);
    if (positive) {
      sentence = this.sentenceOf(positive, scope, { condition: true });
      if (sentence) {
        const goals = sentence.builtin ? sentence.goals : [this.relation(sentence.name, sentence.args)];
        return [st('not', conjunction(goals))];
      }
    }
    if (!sentence) return null;
    if (sentence.builtin) return sentence.goals;
    return [this.relation(sentence.name, sentence.args)];
  }

  // "any of" or "none of" a named list, a constant: the sentence of a value
  // of the list, or of none of them.
  namedList(tokens, scope) {
    if (this.dutch || this.locale || !this.constants?.size) return null;
    const at = tokens.findIndex((t, k) => k > 0 && isWord(t, 'any', 'none') && isWord(tokens[k + 1] ?? {}, 'of'));
    if (at < 0) return null;
    const list = this.constants.get(tokens.slice(at + 2).map((t) => t.text.toLowerCase()).join(' '));
    if (list !== EMPTY && !(list instanceof Struct && list.name === '.')) return null;
    const value = new Var(`L${this.lists = (this.lists ?? 0) + 1}_`);
    const goals = this.conditionOnly([...tokens.slice(0, at), valueToken(value, tokens[at].line)], scope);
    if (!goals) return null;
    const positive = [...goals, this.helper('le:member', value, list)];
    return isWord(tokens[at], 'none') ? [st('not', conjunction(positive))] : positive;
  }

  // An amount phrase as the value of a sentence: { sentence, variable,
  // formula }, where the formula is the tokens of the arithmetic that sets
  // the variable. In a condition, an id before "is" takes the value itself.
  amount(tokens, scope, { data = false, condition = false } = {}) {
    if (this.dutch || this.locale) return null;
    const level = depths(tokens);
    const k = tokens.findIndex((t, m) => m > 0 && level[m] === 0 && isWord(t, 'is') && amountFormula(tokens.slice(m + 1)));
    if (k < 0) return null;
    const formula = amountFormula(tokens.slice(k + 1)), prefix = tokens.slice(0, k);
    const named = condition && prefix.length === 1 ? scope.findBare(prefix) : undefined;
    if (named) return { variable: named, formula };
    const variable = new Var(`A${this.amounts = (this.amounts ?? 0) + 1}_`);
    const saved = scope.save();
    const sentence = this.sentenceOf([...prefix, tokens[k], valueToken(variable, tokens[k].line)], scope, { data, condition });
    const template = sentence && !sentence.builtin && this.templates.find((t) => t.name === sentence.name && t.arity === sentence.args.length);
    const place = template?.parts.filter((p) => p.place).at(-1);
    if (place && sentence.args.at(-1) === variable && AMOUNT_PLACE.test(place.name)) return { sentence, variable, formula };
    scope.restore(saved);
    return null;
  }

  // LE2's list of values: a stem, "any of the following:" (or none of, all
  // of, each of) and one value a line, each completing the stem's sentence.
  // An amount list, "the least of the following:", is one condition.
  // Entries, or null when the tokens hold no list.
  valueList(tokens, scope) {
    if (this.dutch || this.locale) return null;
    if (findWords(tokens, LEAST.map(([words]) => words))) {
      const goals = this.condition(tokens, scope);
      if (!goals) this.error(`no template matches "${phrase(tokens)}"`, tokens[0].line);
      return [{ goals }];
    }
    const found = findWords(tokens, VALUE_LISTS.map(([words]) => words));
    if (!found || found.at === 0 || tokens[found.at + found.words.length]?.text !== ':') return null;
    const mode = VALUE_LISTS.find(([words]) => words === found.words)[1];
    const items = listItems(tokens.slice(found.at + found.words.length + 1));
    if (!items.length) this.error(`"${found.words.join(' ')}:" needs a value on each line below it`, tokens[found.at].line);
    // The stem starts after a connective when conditions share its line.
    const level = depths(tokens);
    const starts = [0, ...tokens.flatMap((t, k) => k < found.at && level[k] === 0 && this.connective(t) ? [k + 1] : []).reverse()];
    for (const start of starts) {
      const saved = scope.save();
      const before = start ? this.split(tokens.slice(0, start - 1), scope) : [];
      const stem = tokens.slice(start, found.at);
      const alternatives = before && items.map((item) => this.condition([...stem, ...item], scope));
      if (alternatives?.every(Boolean)) {
        const any = this.join(alternatives, 'or');
        const goals = mode === 'all' ? alternatives.flat() : mode === 'none' ? [st('not', conjunction(any))] : any;
        if (!before.length) return [{ goals }];
        return [...before, { op: this.connective(tokens[start - 1]), indent: tokens[start - 1].indent, goals }];
      }
      scope.restore(saved);
    }
    this.error(`no template matches "${phrase([...tokens.slice(0, found.at), ...items[0]])}"`, tokens[0].line);
  }

  // A section's conditions as one rule reads them: "a loss" is the loss of
  // the rule's head when its head has one.
  sharedConditions(tokens, scope) {
    return tokens.map((t, k) => {
      if (!isWord(t, 'a', 'an')) return t;
      const noun = tokens.slice(k + 1, k + 7);
      for (let n = noun.length; n > 0; n--) {
        if (noun.slice(0, n).every((w) => w.kind === 'word') && scope.find(noun.slice(0, n))) return { ...t, text: 'the' };
      }
      return t;
    });
  }

  // The negations that the write-backs of a labelled rule add to it, each
  // with the write-backs that limit that write-back inside it; null when a
  // write-back without conditions removes the rule.
  limits(label, writebacks, scope) {
    const goals = [];
    for (const { label: own, conditions } of writebacks.get(label) ?? []) {
      if (!conditions) return null;
      const read = this.body(conditions, scope);
      const inner = own === null ? [] : this.limits(own, writebacks, scope);
      if (inner === null) continue; // a removed write-back limits nothing
      goals.push(st('not', conjunction([...read, ...inner])));
    }
    return goals;
  }

  // A condition without its inline negation, or null when it has none.
  withoutNegation(tokens) {
    const [word, after] = INLINE_NEGATION[this.language];
    const level = depths(tokens);
    const not = tokens.findIndex((t, i) => level[i] === 0 && isWord(t, word));
    if (not < 0) return null;
    if (this.language === 'fr') {
      const ne = tokens.findLastIndex((t, i) => i < not && level[i] === 0 && isWord(t, 'ne', "n'"));
      if (ne < 0) return null;
      return tokens.filter((_, i) => i !== ne && i !== not);
    }
    const end = not + (after && isWord(tokens[not + 1] ?? {}, after) ? 2 : 1);
    return [...tokens.slice(0, not), ...tokens.slice(end)];
  }

  // The best template for a sentence: as in LE, one with a "that" place
  // first, then the one with the most words, a declared template before a
  // built-in one. Its arguments are the places' terms.
  sentenceOf(tokens, scope, { data = false, condition = false } = {}) {
    if (this.locale?.code === 'de') tokens = tokens.filter((t, i) => t.text !== ',' || !isWord(tokens[i + 1] ?? {}, 'dass'));
    const meta = (t) => t.parts.some((p) => p.meta) ? 1 : 0;
    const { builtins, standard: types } = LANGUAGE_TEMPLATES[this.language];
    const candidates = [...this.templates, ...(data ? [] : builtins), ...types].sort((a, b) => meta(b) - meta(a) || b.words - a.words);
    for (const template of candidates) {
      const fillsOf = condition && VERB_FINAL_MATCHES[this.language] || matches;
      const places = template.parts.filter((p) => p.place);
      for (const fills of fillsOf(template.parts, tokens)) {
        // A negating word inside a place belongs to the condition, while a
        // literal one in a declared template is matched as a word.
        if (condition && fills.some((fill, i) => !places[i]?.meta && fill.some((t) => isWord(t, INLINE_NEGATION[this.language][0])))) continue;
        const saved = scope.save();
        const args = [];
        for (let i = 0; i < fills.length && args.length === i; i++) {
          const place = places[i];
          const fill = place.genitive && isWord(fills[i][0], 'von') && fills[i].length > 1 ? fills[i].slice(1) : fills[i];
          let value = null;
          if (place.meta) {
            const inner = this.sentenceOf(fill, scope, { data: true, condition: true });
            if (inner) value = inner.builtin ? null : st(inner.name, ...inner.args);
          }
          if (value === null && place.expr) value = this.expression(fill, scope);
          else if (value === null) value = this.term(fill, scope, { type: place.type });
          // A value with commas in it, "land, lawns, or animals", is one name
          // when it ends the sentence, as LE2 reads a value of a list.
          if (value === null && i === places.length - 1 && template.parts.at(-1) === place && commaName(fill)) value = phrase(fill);
          if (value !== null) args.push(value);
        }
        if (args.length === fills.length) {
          // A built-in template with formula places takes { term, goals, formula }.
          const goals = template.builtin ? template.compile(this, args) : null;
          if (goals) return { builtin: true, goals };
          if (!template.builtin) return { name: template.name, args };
        }
        scope.restore(saved);
      }
    }
    return null;
  }

  // ------------------------------------------------------------ Conditions

  // A body of conditions: lines joined by "and" and "or", where a deeper
  // indentation binds tighter, as in LE. Negations, universals and aggregates
  // take the deeper lines that follow them.
  body(tokens, scope) {
    if (this.locale?.code === 'de') {
      const level = depths(tokens);
      tokens = tokens.filter((t, i) => t.text !== ',' || level[i] !== 0 ||
        !(this.connective(tokens[i + 1] ?? {}) || isWord(tokens[i + 1] ?? {}, 'dass', 'ob', 'gilt') ||
          startsWith(tokens, ['in', 'denen'], i + 1)));
    }
    const entries = this.entries(tokens, scope);
    const reportMix = this.reviewing ? () => {
      const at = this.offset(tokens);
      if (at >= 0) scope.marks.push({ at, mixed: true });
    } : null;
    return this.combine(entries, reportMix);
  }

  // The conditions of a slice as entries { op, indent, goals }.
  entries(tokens, scope) {
    const entries = [];
    let i = 0;
    let op = null, indent = tokens[0]?.indent ?? 0;
    while (i < tokens.length) {
      // A construct starts here: it runs to the next line that starts with a
      // connective at its own indentation or less.
      const t = tokens[i];
      const lineIndent = t.indent;
      const end = (from) => {
        for (let k = from; k < tokens.length; k++) {
          if (tokens[k].bol && this.connective(tokens[k]) && tokens[k].indent <= lineIndent) return k;
        }
        return tokens.length;
      };
      let construct = null, next = i;
      const negation = wordsAt(tokens, this.negations, i)?.length ?? 0;
      const aboutCases = this.aboutCases(tokens, i);
      const universal = wordsAt(tokens, this.universals, i);
      if (aboutCases) {
        next = end(i + aboutCases.length);
        construct = this[aboutCases.key](tokens.slice(i + aboutCases.length, next), scope, t.line);
      } else if (negation) {
        next = end(i + negation);
        const inner = tokens.slice(i + negation, next);
        if (!inner.length) this.error(`"${this.negations[0].join(' ')}" needs a condition`, t.line);
        construct = [st('not', conjunction(this.body(inner, scope)))];
      } else if (isWord(t, 'prolog') && i + 1 < tokens.length && !tokens[i + 1].bol) {
        next = end(i + 1);
        construct = this.prologGoal(tokens.slice(i + 1, next), scope);
      } else if (this.group(tokens, i)) {
        const [words, op] = this.group(tokens, i);
        let from = i + words.length + (tokens[i + words.length]?.text === ':' ? 1 : 0);
        next = end(from);
        // Each line at the least indentation below starts one condition.
        const inner = tokens.slice(from, next), items = [];
        const least = Math.min(...inner.filter((u) => u.bol).map((u) => u.indent));
        for (const u of inner) {
          if (u.bol && u.indent === least) items.push([]);
          items.at(-1)?.push(u);
        }
        if (!items.length) this.error(`"${words.join(' ')}" needs conditions on the lines below it`, t.line);
        construct = this.join(items.map((item) => this.body(item, scope)), op);
      } else if (universal) {
        next = end(i + universal.length);
        const inner = tokens.slice(i + universal.length, next);
        const split = findWords(inner, this.consequences);
        if (!split) this.error(`"${universal.join(' ')}" needs "${this.consequences[0].join(' ')}"`, t.line);
        const after = split.at + split.words.length;
        const then = inner.slice(after + (inner[after]?.text === ':' ? 1 : 0));
        const conditions = this.body(inner.slice(0, split.at), scope), consequence = this.body(then, scope);
        construct = [st('not', conjunction([...conditions, st('not', conjunction(consequence))]))];
      } else {
        const aggregate = this.aggregate(tokens, i, scope, end);
        if (aggregate) [construct, next] = aggregate;
      }
      if (construct) {
        entries.push({ op, indent, goals: construct });
        i = next;
      } else {
        // A segment of plain conditions runs to the next line that starts
        // with a connective, or a construct.
        let k = i + 1;
        while (k < tokens.length && !(tokens[k].bol && this.connective(tokens[k]))) k++;
        // A construct inside the segment, after a connective, ends it there.
        let cut = k;
        for (let m = i + 1; m < k; m++) {
          if (this.connective(tokens[m - 1]) && (wordsAt(tokens, this.negations, m) || this.aboutCases(tokens, m) ||
              wordsAt(tokens, this.universals, m) || this.aggregateAt(tokens, m))) { cut = m - 1; break; }
        }
        const listed = this.valueList(tokens.slice(i, cut), scope);
        if (listed) {
          listed[0].op = op; listed[0].indent = indent;
          entries.push(...listed);
          i = cut;
          if (i < tokens.length) { op = this.connective(tokens[i]); indent = tokens[i].indent; i++; }
          continue;
        }
        // "C according to S" proves C from the evidence admissible under S.
        // When a template's own words say "according to", the whole segment
        // is read as conditions first.
        const by = this.locale?.words.accordingTo[0] ?? (this.dutch ? ['volgens'] : ['according', 'to']);
        const own = this.templates.some((t) => t.parts.some((p, k) => by.every((w, m) => t.parts[k + m]?.word === w)));
        let according = indexOfWords(tokens.slice(i, cut), by), whole = null;
        if (according < 0 || own) {
          const saved = scope.save();
          whole = this.split(tokens.slice(i, cut), scope);
          if (whole) according = -1;
          else scope.restore(saved);
        }
        if (according > 0) {
          const scopeTerm = this.term(tokens.slice(i + according + by.length, cut), scope);
          if (scopeTerm === null) this.error(`"${by.join(' ')}" needs a source, not "${phrase(tokens.slice(i + according + by.length, cut))}"`, t.line);
          const inner = this.split(tokens.slice(i, i + according), scope);
          if (!inner) this.error(`no template matches "${phrase(tokens.slice(i, i + according))}"`, t.line);
          entries.push({ op, indent, goals: [st('le:according', conjunction(this.combine(inner)), scopeTerm)] });
          i = cut;
          if (i < tokens.length) { op = this.connective(tokens[i]); indent = tokens[i].indent; i++; }
          continue;
        }
        const pieces = whole ?? this.split(tokens.slice(i, cut), scope);
        if (!pieces) this.error(`no template matches "${phrase(tokens.slice(i, cut))}"`, t.line);
        pieces[0].op = op; pieces[0].indent = indent;
        entries.push(...pieces);
        i = cut;
      }
      if (i < tokens.length) {
        op = this.connective(tokens[i]);
        if (!op) this.error(`expected "${this.andWords[0]}" or "${this.orWords[0]}" before "${phrase(tokens.slice(i, i + 6))}"`, tokens[i].line);
        indent = tokens[i].indent;
        i++;
      }
    }
    if (!entries.length) this.error('a condition is missing', tokens[0]?.line ?? 0);
    return entries;
  }

  // ---------------------------------------------------------------- Cases

  // The words at i that speak of cases, as the method that reads them.
  aboutCases(tokens, i) {
    for (const key of ['never', 'certain', 'openWhether']) {
      const words = wordsAt(tokens, this.caseWords[key], i);
      if (words) return { key, length: words.length };
    }
    return null;
  }

  // One sentence of a template as a goal: what a case can decide.
  sentenceGoal(tokens, scope, words, line) {
    const said = words.join(' ');
    if (!tokens.length) this.error(`"${said}" needs a sentence`, line);
    const pieces = this.split(tokens, scope);
    if (!pieces) this.error(`no template matches "${phrase(tokens)}"`, line);
    if (pieces.length > 1) this.error(`"${said}" takes one sentence; write it again before each sentence`, line);
    const [goal, ...rest] = pieces[0].goals;
    if (rest.length || !this.isSentence(goal)) this.error(`"${said}" needs a sentence of a template, not "${phrase(tokens)}"`, line);
    this.cases = true;
    return goal;
  }

  isSentence(goal) {
    if (goal instanceof Struct && goal.name === 'never') return this.isSentence(goal.args[0]);
    const name = goal instanceof Struct ? goal.name : goal, arity = (goal.args?.length ?? 0) - (this.scenario === null ? 0 : 1);
    return name === 'is_a' || this.templates.some((t) => t.name === name && t.arity === arity);
  }

  // "it is never the case that S": S is false, which a rule or fact says.
  never(tokens, scope, line) { return [st('never', this.sentenceGoal(tokens, scope, this.caseWords.never[0], line))]; }

  // "it is certain that S": S holds in every case. Of several sentences,
  // each is certain.
  certain(tokens, scope, line) {
    const words = this.caseWords.certain[0].join(' ');
    if (!tokens.length) this.error(`"${words}" needs a sentence`, line);
    const goals = this.body(tokens, scope);
    if (!goals.every((goal) => this.isSentence(goal))) {
      this.error(`"${words}" needs sentences of templates, joined by "${this.andWords[0]}", not "${phrase(tokens)}"`, line);
    }
    this.cases = true;
    return goals.map((goal) => st('certain', goal));
  }

  // "it is open whether S, as in which case": some case is without S, and the
  // variable is that case. The case can be left out.
  openWhether(tokens, scope, line) {
    const words = this.caseWords.openWhether[0];
    const at = tokens.findLastIndex((_, k) => k > 0 && wordsAt(tokens, this.caseWords.asIn, k));
    let sentence = at < 0 ? tokens : tokens.slice(0, at);
    if (sentence.at(-1)?.text === ',') sentence = sentence.slice(0, -1);
    const never = wordsAt(sentence, this.caseWords.never);
    const goal = never ? this.never(sentence.slice(never.length), scope, line)[0] : this.sentenceGoal(sentence, scope, words, line);
    let found = new Var(`Case${this.caseVariables.size + 1}_`);
    if (at >= 0) {
      const named = tokens.slice(at + wordsAt(tokens, this.caseWords.asIn, at).length);
      found = this.term(named, scope);
      if (!(found instanceof Var)) this.error(`"${this.caseWords.asIn[0].join(' ')}" needs a variable for the case, not "${phrase(named)}"`, line);
      this.caseVariables.add(found);
    } else (this.unnamed ??= new Set()).add(found);
    this.cases = true;
    return [st('open_case', goal, found)];
  }

  // The literals of a conclusion about cases: sentences joined by "or", or one
  // that is never the case. Null for an ordinary conclusion.
  alternatives(tokens, scope, probe = false) {
    if (this.locale?.code === 'de') tokens = tokens.filter((t, i) => t.text !== ',' || !isWord(tokens[i + 1] ?? {}, 'dass'));
    const never = (part) => wordsAt(part, this.caseWords.never);
    const cuts = tokens.flatMap((t, i) => i > 0 && i + 1 < tokens.length && this.connective(t) === 'or' ? [i] : []);
    const misplaced = findWords(tokens, [...this.caseWords.certain, ...this.caseWords.openWhether]);
    if (misplaced && !probe) this.error(`"${misplaced.words.join(' ')}" asks about cases, so no fact or rule can conclude it`, tokens[0].line);
    if (!cuts.length && !never(tokens)) return null;
    // An "or" belongs to a sentence only as a word of its template; in a place
    // it would hide a sentence that no template matches.
    const ors = (part) => part.filter((t) => this.connective(t) === 'or').length;
    const literal = (part) => {
      const denied = never(part);
      const sentence = this.sentenceOf(denied ? part.slice(denied.length) : part, scope, { data: true, condition: Boolean(denied) });
      if (!sentence) return null;
      const template = this.templates.find((t) => t.name === sentence.name && t.arity === sentence.args.length);
      if (ors(part) > ors(template?.parts.filter((p) => p.word) ?? [])) return null;
      const goal = this.relation(sentence.name, sentence.args);
      return denied ? st('never', goal) : goal;
    };
    const read = (start) => {
      for (const cut of [...cuts.filter((c) => c > start), tokens.length]) {
        const saved = scope.save(), first = literal(tokens.slice(start, cut));
        const rest = first && (cut === tokens.length ? [] : read(cut + 1));
        if (rest) return [first, ...rest];
        scope.restore(saved);
      }
      return null;
    };
    const saved = scope.save(), literals = read(0);
    if (literals && (literals.length > 1 || literals[0].name === 'never')) return literals;
    scope.restore(saved);
    if (!probe && cuts.length) {
      const whole = literal(tokens);
      scope.restore(saved);
      const parts = [0, ...cuts.map((c) => c + 1)].map((start, i) => tokens.slice(start, cuts[i]));
      const [first, ...others] = parts.map((part) => literal(part) !== null);
      scope.restore(saved);
      // One sentence may have an "or" in a place, as in "a thing is a share or
      // a unit"; with another complete sentence, the odd part is a mistake.
      if (!whole && first && others.includes(true)) this.error(`no template matches "${phrase(parts[others.indexOf(false) + 1])}"`, tokens[0].line);
    }
    if (!probe && findWords(tokens, this.caseWords.never)) this.error(`no templates match the sentences of "${phrase(tokens)}"`, tokens[0].line);
    return null;
  }

  // An embedded Prolog goal, as LE2 writes one after "prolog": conjunctions
  // with ",", disjunctions with ";", "\\+" for negation and Module:Goal, over
  // LE2's system predicates, a few Prolog tests and the relations of Prolog
  // resources. An argument may be an LE phrase such as "the person".
  prologGoal(tokens, scope) {
    const fail = (message) => this.error(message, tokens[0]?.line ?? 0);
    const level = depths(tokens);
    const split = (sep) => {
      const parts = [];
      let start = 0;
      for (let k = 0; k <= tokens.length; k++) {
        if (k < tokens.length && !(tokens[k].text === sep && level[k] === 0)) continue;
        parts.push(tokens.slice(start, k));
        start = k + 1;
      }
      return parts;
    };
    if (!tokens.length) fail('a prolog goal is missing');
    const alternatives = split(';');
    if (alternatives.length > 1) return [alternatives.map((part) => conjunction(this.prologGoal(part, scope))).reduce((a, b) => st('or', a, b))];
    const parts = split(',');
    if (parts.length > 1) return parts.flatMap((part) => this.prologGoal(part, scope));
    if (tokens[0].text === '(' && tokens.at(-1).text === ')' && balanced(tokens.slice(1, -1))) return this.prologGoal(tokens.slice(1, -1), scope);
    if (tokens[0].text === '\\' && tokens[1]?.text === '+') return [st('not', conjunction(this.prologGoal(tokens.slice(2), scope)))];
    const colon = tokens.findIndex((t, k) => level[k] === 0 && t.text === ':' && tokens[k + 1]?.text !== '-');
    if (colon > 0) return this.prologGoal(tokens.slice(colon + 1), scope);
    const tests = { '=': 'unify', '\\=': 'not_unify', '==': 'identical', '\\==': 'not_identical', '<': 'lt', '>': 'gt', '=<': 'le', '>=': 'ge' };
    const op = tokens.findIndex((t, k) => level[k] === 0 && t.kind === 'punct' && tests[t.text]);
    if (op > 0) return [st(tests[tokens[op].text], this.prologArg(tokens.slice(0, op), scope), this.prologArg(tokens.slice(op + 1), scope))];
    const goal = this.prologArg(tokens, scope, true);
    const [name, args] = goal instanceof Struct ? [goal.name, goal.args] : [goal, []];
    const system = {
      'le_my_kb/1': () => this.kb === null ? 'fail' : st('unify', args[0], this.kb),
      'le_kb/1': () => this.kb === null ? 'fail' : st('unify', args[0], this.kb),
      'le_my_id/1': () => this.label === null ? 'fail' : st('unify', args[0], this.label),
      'atom/1': () => st('is_atom', args[0]), 'number/1': () => st('is_number', args[0]), 'integer/1': () => st('is_int', args[0]),
      'var/1': () => st('is_var', args[0]), 'nonvar/1': () => st('is_nonvar', args[0]), 'true/0': () => 'true', 'fail/0': () => 'fail',
    }[`${name}/${args.length}`];
    if (system) return [system()];
    if (typeof name !== 'string' || RESERVED.has(name)) fail(`the Prolog goal "${phrase(tokens)}" is not supported`);
    if (name === 'member' && args.length === 2) this.helpers.add('member');
    return [goal];
  }

  // A Prolog argument: a variable, atom, number, list or compound, or an LE
  // phrase. An LE definite phrase that refers to no variable starts one.
  prologArg(tokens, scope, callable = false) {
    const fail = () => this.error(`"${phrase(tokens)}" is not a Prolog term`, tokens[0]?.line ?? 0);
    if (!tokens.length) fail();
    const [first] = tokens;
    if (tokens.length === 1 && first.kind === 'word') {
      if (/^[A-Z_]/.test(first.text)) return first.text === '_' ? new Var('_') : this.mark(scope, scope.find([first]) ?? scope.introduce([first]), this.offset(tokens), 1);
      return first.text;
    }
    if (first.kind === 'word' && tokens[1]?.text === '(' && tokens.at(-1).text === ')' && balanced(tokens.slice(2, -1))) {
      const inner = tokens.slice(2, -1), level = depths(inner), args = [];
      let start = 0;
      for (let k = 0; k <= inner.length; k++) {
        if (k < inner.length && !(inner[k].text === ',' && level[k] === 0)) continue;
        args.push(this.prologArg(inner.slice(start, k), scope));
        start = k + 1;
      }
      return new Struct(first.text, args);
    }
    if (callable) fail();
    if (first.text === '[' && tokens.at(-1).text === ']') {
      const inner = tokens.slice(1, -1), level = depths(inner);
      const bar = inner.findIndex((t, k) => t.text === '|' && level[k] === 0);
      const items = [], body = bar < 0 ? inner : inner.slice(0, bar);
      const bodyLevel = depths(body);
      let start = 0;
      for (let k = 0; k <= body.length && body.length; k++) {
        if (k < body.length && !(body[k].text === ',' && bodyLevel[k] === 0)) continue;
        items.push(this.prologArg(body.slice(start, k), scope));
        start = k + 1;
      }
      const tail = bar < 0 ? EMPTY : this.prologArg(inner.slice(bar + 1), scope);
      return items.reduceRight((t, h) => st('.', h, t), tail);
    }
    const term = this.term(tokens, scope);
    if (term === null) fail();
    if (typeof term === 'string' && isWord(first, ...this.definite) && tokens.length > 1) return this.mark(scope, scope.introduce(tokens.slice(1)), this.offset(tokens), tokens.length);
    return term;
  }

  // A grouped alternative at i: its words and how it joins its conditions.
  group(tokens, i) {
    for (const [words, op] of this.locale?.groups ?? (this.dutch ? LN_GROUPS : GROUPS)) {
      const after = tokens[i + words.length];
      if (startsWith(tokens, words, i) && after && (after.text === ':' || after.bol)) return [words, op];
    }
    return null;
  }

  // Conditions joined by one connective.
  join(parts, op) {
    if (op === 'and') return parts.flat();
    return [parts.map((goals) => conjunction(goals)).reduce((a, b) => st('or', a, b))];
  }

  // LE2's numbered body: items such as "4.2.1. the A is connected to an E;
  // and". An item's connective joins it to the next item of its level; an item
  // "either:", "all of:" or "it is not the case that:" groups the items
  // numbered below it.
  numbered(tokens, scope) {
    const items = [];
    for (const t of tokens) {
      if (t.kind === 'designator') {
        items.push({ depth: t.text.split('.').length - 1, tokens: [], line: t.line });
        this.designators?.push(t.text.slice(0, -1));
      }
      else if (items.length) items.at(-1).tokens.push(t);
      else this.error('a numbered condition starts with its number, such as 1.', t.line);
    }
    for (const item of items) {
      let words = item.tokens;
      item.op = this.connective(words.at(-1) ?? {});
      if (item.op) words = words.slice(0, -1);
      if (words.at(-1)?.text === ';') words = words.slice(0, -1);
      if (words.at(-1)?.text === ':') { item.opens = true; words = words.slice(0, -1); }
      item.words = words;
    }
    const level = (from, depth) => {
      const parts = [];
      let i = from;
      while (i < items.length && items[i].depth >= depth) {
        const item = items[i];
        let j = i + 1;
        while (j < items.length && items[j].depth > item.depth) j++;
        let goals;
        const group = item.opens ? this.group([...item.words, { text: ':' }], 0) : null;
        if (group && group[0].length === item.words.length) goals = this.join(level(i + 1, item.depth + 1).map((p) => p.goals), group[1]);
        else if (item.opens && wordsAt(item.words, this.negations)?.length === item.words.length) {
          goals = [st('not', conjunction(this.join(level(i + 1, item.depth + 1).map((p) => p.goals), 'and')))];
        } else {
          if (j > i + 1) this.error(`the numbered condition "${phrase(item.words)}" has conditions below it; end it with "either:", "all of:" or "it is not the case that:"`, item.line);
          if (!item.words.length) this.error('a numbered condition is missing', item.line);
          goals = this.body(item.words, scope);
        }
        parts.push({ goals, op: item.op });
        i = j;
      }
      return parts;
    };
    const parts = level(0, items[0]?.depth ?? 1);
    if (!parts.length) this.error('a numbered body needs numbered conditions', tokens[0]?.line ?? 0);
    let goals = parts[0].goals;
    for (let k = 1; k < parts.length; k++) {
      goals = (parts[k - 1].op ?? 'and') === 'or' ? [st('or', conjunction(goals), conjunction(parts[k].goals))] : [...goals, ...parts[k].goals];
    }
    return goals;
  }

  // Where the words of an aggregate start, after its result phrase.
  aggregateAt(tokens, i) {
    for (let k = i; k < tokens.length && !(k > i && this.connective(tokens[k])); k++) {
      const name = lower(tokens[k + 2] ?? {});
      if (this.locale) {
        const words = this.locale.words;
        const start = wordsAt(tokens, words.isThe, k);
        if (!start) continue;
        const at = k + start.length;
        const op = ['sum', 'count', 'average', 'min', 'max', 'list'].find((name) => wordsAt(tokens, words[name], at));
        if (!op) continue;
        const after = at + wordsAt(tokens, words[op], at).length;
        const each = wordsAt(tokens, words.ofEach, after);
        if (each) return { at: k, op, item: after + each.length - 1, delimiters: words.suchThat };
      } else if (this.dutch) {
        if (startsWith(tokens, ['is'], k) && isWord(tokens[k + 1] ?? {}, ...LN_DEFINITE) && Object.hasOwn(LN_AGGREGATES, name) &&
            isWord(tokens[k + 3] ?? {}, 'van') && isWord(tokens[k + 4] ?? {}, 'elk', 'elke')) {
          return { at: k, op: LN_AGGREGATES[name], item: k + 4, delimiters: [['waarvoor']] };
        }
      } else {
        if (startsWith(tokens, ['is', 'the'], k) && AGGREGATES[name] !== undefined && startsWith(tokens, ['of', 'each'], k + 3)) {
          return { at: k, op: name, item: k + 4, delimiters: [['such', 'that']] };
        }
        if (startsWith(tokens, ['is', 'a', 'collection', 'of'], k)) return { at: k, op: 'list', item: k + 4, delimiters: [['where']] };
      }
    }
    return null;
  }

  aggregate(tokens, i, scope, end) {
    const aggregate = this.aggregateAt(tokens, i);
    if (!aggregate) return null;
    const { at, op, item, delimiters } = aggregate;
    const split = findWords(tokens, delimiters, item + 1);
    if (!split) return null;
    const after = split.at + split.words.length, next = end(after);
    return [this.collect(tokens.slice(i, at), tokens.slice(item, split.at), tokens.slice(after, next), op, scope), next];
  }

  collect(result, each, conditions, op, scope) {
    const line = (result[0] ?? each[0]).line;
    const total = this.term(result, scope);
    if (total === null) this.error(`the result of an aggregate is a variable such as "a number N", not "${phrase(result)}"`, line);
    const template = this.term(each, scope);
    if (template === null) this.error(`an aggregate collects a variable, not "${phrase(each)}"`, line);
    if (!conditions.length) this.error(`an aggregate needs conditions after "${this.dutch ? 'waarvoor' : 'such that'}"`, line);
    const goals = this.body(conditions, scope);
    const items = new Var(`L${this.lists = (this.lists ?? 0) + 1}_`);
    // A sum, count, average, minimum or maximum does not depend on the order
    // of its values, so it collects them sorted, which a proof can certify
    // even when they rest on derived facts; a list keeps the order found.
    const found = st(AGGREGATES[op] === null ? 'findall' : 'findall_sorted', template, conjunction(goals), items);
    return AGGREGATES[op] === null ? [found, st('unify', total, items)] : [found, this.helper(AGGREGATES[op], items, total)];
  }

  // Splits a segment into conditions at an inline "and" or "or", or a line
  // break, wherever every piece is a condition; fewer tokens first.
  split(tokens, scope) {
    const cuts = [];
    for (let i = 1; i < tokens.length; i++) {
      const op = this.connective(tokens[i]);
      if (op && i + 1 < tokens.length) cuts.push({ at: i, skip: 1, op, indent: tokens[i].indent });
      else if (tokens[i].bol && !this.connective(tokens[i - 1])) cuts.push({ at: i, skip: 0, op: 'and', indent: tokens[i].indent });
    }
    const attempt = (from, start) => {
      const options = [...cuts.filter((c) => c.at > start), { at: tokens.length, skip: 0 }];
      for (const cut of options) {
        const saved = scope.save();
        const goals = this.condition(tokens.slice(start, cut.at), scope);
        if (goals) {
          if (cut.at === tokens.length) return [{ goals }];
          const rest = attempt(cut, cut.at + cut.skip);
          if (rest) { rest[0].op = cut.op; rest[0].indent = cut.indent; return [{ goals }, ...rest]; }
        }
        scope.restore(saved);
      }
      return null;
    };
    return attempt(null, 0);
  }

  // Entries joined by their connectives: the shallowest connectives last,
  // and connectives at one indentation from the top down.
  combine(entries, reportMix = null) {
    if (entries.length === 1) return entries[0].goals;
    const least = Math.min(...entries.slice(1).map((e) => e.indent));
    const groups = [[entries[0]]];
    for (const entry of entries.slice(1)) {
      if (entry.indent === least) groups.push([entry]);
      else groups.at(-1).push(entry);
    }
    const operators = new Set(groups.slice(1).map(([entry]) => entry.op));
    if (operators.has('and') && operators.has('or')) reportMix?.();
    let goals = this.combine([{ ...groups[0][0], op: null }, ...groups[0].slice(1)], reportMix);
    for (const group of groups.slice(1)) {
      const right = this.combine([{ ...group[0], op: null }, ...group.slice(1)], reportMix);
      goals = group[0].op === 'or' ? [st('or', conjunction(goals), conjunction(right))] : [...goals, ...right];
    }
    return goals;
  }
}
