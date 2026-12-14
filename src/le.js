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
import { PRIMITIVE_KEYS } from './builtins.js';
import { ROUNDING_MODES, isArithmeticFunction, takes } from './arith.js';
import { CONTROL_KEYS, Program, RESERVED_KEYS, Source } from './program.js';
import { loadText } from './lang.js';
import { compilePlResource, plHelpers } from './pl.js';
import { decimalBody, decimalTerm, decimalText, leDecimalRules, matchesDecimal, usesDecimals } from './le-decimal.js';
import { expandLeModel, isLeModel } from './le-model.js';
import { DEFAULT_GRAPH, literalOf } from './rdf.js';
import { cdtTerm, cdtValue } from './cdt.js';
import { dutchOpener, leLanguage, leLanguages } from './le-languages.js';
import { readTerm } from './reader.js';
import { EMPTY, EyemindError, Struct, Var, conjunction, keyArity, keyName, listFromItems, variables } from './terms.js';
import { write } from './writer.js';

const st = (name, ...args) => new Struct(name, args);
const XSD = 'http://www.w3.org/2001/XMLSchema#';
// The triple terms of a replayed RDF Message payload.
const PAYLOAD_TRIPLE = 'https://eyereasoner.github.io/eyemind/vocab/message#triple';
const BOOLEAN_DATATYPE = `${XSD}boolean`;
const BOOLEAN_WORDS = { le: ['false', 'true'], nl: ['nee', 'ja'] };
const BOOLEAN_VALUES = BOOLEAN_WORDS.le.map((word) => literalOf(word, BOOLEAN_DATATYPE));
const quoteBooleanWord = (text, booleanWords) => booleanWords.includes(text) ? JSON.stringify(text) : text;
const RESERVED = new Set([...PRIMITIVE_KEYS, ...CONTROL_KEYS, ...RESERVED_KEYS].map((key) => key.split('/')[0]));
const SCENARIO = 'le:scenario', ANSWER = 'le:answer';
const INTRODUCING = new Set(['a', 'an', 'some', 'each', 'which']);
const LN_INTRODUCING = new Set(['een', 'enig', 'enige', 'elk', 'elke', 'welk', 'welke']);
const DEFINITE = ['the'], LN_DEFINITE = ['de', 'het'];
// Indefinite pronouns, which stand for some person or thing on their own.
const PRONOUNS = ['someone', 'somebody', 'something'], LN_PRONOUNS = ['iemand', 'iets'];
const NEGATION = ['it', 'is', 'not', 'the', 'case', 'that'];
const LN_NEGATION = ['het', 'is', 'niet', 'zo', 'dat'];
const OPERATORS = new Set(['+', '-', '*', '/', '//', 'mod']);
const COMPARISONS = new Set(['=', '==', '!=', '\\=', '\\==', '<', '>', '<=', '=<', '>=']);
// LE spellings that differ from the Logic Script function names.
const FUNCTION_ALIASES = new Map([['ceiling', 'ceil'], ['truncate', 'trunc'], ['integer', 'round']]);
const AGGREGATES = { sum: 'le:sum', count: 'le:count', average: 'le:average', min: 'le:min', minimum: 'le:min', max: 'le:max', maximum: 'le:max', list: null };
const LN_AGGREGATES = { som: 'sum', aantal: 'count', gemiddelde: 'average', minimum: 'min', maximum: 'max', lijst: 'list' };
const SECTIONS = [
 'the fluents are', 'the events are',
  'the event predicates are', 'the meta predicates are', 'the meta templates are',
];

// The helper relations of aggregates, divisions, lists and dates. Their names
// contain ':', which no template name can, so they never meet a user's relation.
const HELPERS = {
  'le:sum': `implied_by(struct('le:sum', [], 0), 'true')
implied_by(struct('le:sum', [H, ...T], S), [struct('le:sum', T, S0), is(S, add(S0, H))])`,
  'le:count': `implied_by(struct('le:count', [], 0), 'true')
implied_by(struct('le:count', [H, ...T], N), [struct('le:count', T, M), is(N, add(M, 1))])`,
  'le:min': `implied_by(struct('le:min', [X], X), 'true')
implied_by(struct('le:min', [X, Y, ...T], M), [struct('le:min', [Y, ...T], M0), is(M, min(X, M0))])`,
  'le:max': `implied_by(struct('le:max', [X], X), 'true')
implied_by(struct('le:max', [X, Y, ...T], M), [struct('le:max', [Y, ...T], M0), is(M, max(X, M0))])`,
  'le:average': `implied_by(struct('le:average', [X, ...T], A), [struct('le:sum', [X, ...T], S), struct('le:count', [X, ...T], N), struct('le:divide', S, N, A)])`,
  // Prolog's division: exact for integers that divide, a float otherwise.
  'le:divide': `implied_by(struct('le:divide', A, B, Q), [is(X, A), is(Y, B), struct('le:quotient', X, Y, Q)])
implied_by(struct('le:quotient', X, Y, Q), [is_int(X), is_int(Y), eq(mod(X, Y), 0), is(Q, floordiv(X, Y))])
implied_by(struct('le:quotient', X, Y, Q), [not([is_int(X), is_int(Y), eq(mod(X, Y), 0)]), is(Q, div(X, Y))])`,
  'le:reverse': `implied_by(struct('le:reverse', L, R), struct('le:reverse', L, [], R))
implied_by(struct('le:reverse', [], R, R), 'true')
implied_by(struct('le:reverse', [H, ...T], A, R), struct('le:reverse', T, [H, ...A], R))`,
  'le:append': `implied_by(struct('le:append', [], L, L), 'true')
implied_by(struct('le:append', [H, ...T], L, [H, ...R]), struct('le:append', T, L, R))`,
  // The assumptions that the facts and rules do not settle: a proved
  // sentence is not assumed, and a proved sentence cannot be assumed false.
  'le:unknowns': `implied_by(struct('le:unknowns', [], []), 'true')
implied_by(struct('le:unknowns', [G, ...T], R), [is_ground(G), findall('x', unify(G, struct('le:not', _)), []), once(struct('le:holds', G)), struct('le:unknowns', T, R)])
implied_by(struct('le:unknowns', [G, ...T], [G, ...R]), [is_ground(G), findall('x', unify(G, struct('le:not', _)), []), not(struct('le:holds', G)), struct('le:unknowns', T, R)])
implied_by(struct('le:unknowns', [struct('le:not', S), ...T], [struct('le:not', S), ...R]), [is_ground(S), not(struct('le:holds', S)), struct('le:unknowns', T, R)])
implied_by(struct('le:unknowns', [G, ...T], [G, ...R]), [findall('x', is_ground(G), []), struct('le:unknowns', T, R)])`,
  'le:coherent': `implied_by(struct('le:coherent', U), findall('x', [struct('le:member', struct('le:not', S), U), struct('le:member', S, U)], []))`,
  // For each way, in order, a negation assumes one assumption of the way
  // false, unless the way contradicts what is assumed already.
  'le:negate': `implied_by(struct('le:negate', [], A, []), 'true')
implied_by(struct('le:negate', [W, ...Ws], A, N), [findall('x', struct('le:conflicts', W, A), [X, ..._]), struct('le:negate', Ws, A, N)])
implied_by(struct('le:negate', [W, ...Ws], A, [M, ...N]), [findall('x', struct('le:conflicts', W, A), []), struct('le:member', L, W), struct('le:complement', L, M), struct('le:negate', Ws, [M, ...A], N)])
implied_by(struct('le:conflicts', W, A), [struct('le:member', L, W), struct('le:complement', L, M), struct('le:member', M, A)])
implied_by(struct('le:complement', struct('le:not', S), S), 'true')
implied_by(struct('le:complement', S, struct('le:not', S)), findall('x', unify(S, struct('le:not', _)), []))`,
  'le:choose': `implied_by(struct('le:choose', 0, _, []), 'true')
implied_by(struct('le:choose', K, [X, ...Xs], [X, ...Ys]), [gt(K, 0), is(K1, sub(K, 1)), struct('le:choose', K1, Xs, Ys)])
implied_by(struct('le:choose', K, [_, ...Xs], Ys), [gt(K, 0), struct('le:choose', K, Xs, Ys)])`,
  'le:no_empty': `implied_by(struct('le:no_empty', []), 'true')
implied_by(struct('le:no_empty', [[X, ..._], ...T]), struct('le:no_empty', T))`,
  'le:union': `implied_by(struct('le:union', [], []), 'true')
implied_by(struct('le:union', [W, ...Ws], U), [struct('le:union', Ws, U0), struct('le:append', W, U0, U)])`,
  'le:pairs': `implied_by(struct('le:pairs', [], [], []), 'true')
implied_by(struct('le:pairs', [struct('le:pair', T, W), ...Ps], [T, ...Ts], [W, ...Ws]), struct('le:pairs', Ps, Ts, Ws))`,
  // A violated constraint that one more assumption repairs is repaired.
  'le:consistent': `implied_by(struct('le:consistent', S, U, U), findall('x', struct('le:violation', S, U, _), []))
implied_by(struct('le:consistent', S, U, V), [once(struct('le:violation', S, U, F)), not_unify(F, 'none'), struct('le:consistent', S, [F, ...U], V)])`,
  'le:member': `implied_by(struct('le:member', X, [X, ..._]), 'true')
implied_by(struct('le:member', X, [_, ...T]), struct('le:member', X, T))`,
  member: `implied_by(member(X, L), struct('le:member', X, L))`,
  'le:graph_contains': `implied_by(struct('le:graph_contains', graph(T), S, P, O), [is_nonvar(T), struct('le:member', rdf(X, P, Y), T), struct('le:graph_value', X, S), struct('le:graph_value', Y, O)])
implied_by(struct('le:graph_contains', G, S, P, O), [is_nonvar(G), struct('le:payload_triple', G, X, P, Y), struct('le:graph_value', X, S), struct('le:graph_value', Y, O)])
implied_by(struct('le:graph_value', T, V), struct('le:graph_literal', T, V))
implied_by(struct('le:graph_value', T, T), not(struct('le:graph_literal', T, _)))`,
  // Days since 1970-01-01 in the proleptic Gregorian calendar, and back.
  'le:days_after': `implied_by(struct('le:days_after', A, N, B), [is_nonvar(B), is_nonvar(N), struct('le:day_number', B, K), is(J, add(K, N)), struct('le:date_of', J, A)])
implied_by(struct('le:days_after', A, N, B), [is_nonvar(A), is_nonvar(B), is_var(N), struct('le:day_number', A, J), struct('le:day_number', B, K), is(N, sub(J, K))])
implied_by(struct('le:days_after', A, N, B), [is_nonvar(A), is_nonvar(N), is_var(B), struct('le:day_number', A, J), is(K, sub(J, N)), struct('le:date_of', K, B)])
implied_by(struct('le:day_number', date(Y, M, D), N), [
  is(Y1, sub(Y, floordiv(sub(14, M), 12))), is(Era, floordiv(Y1, 400)), is(Yoe, sub(Y1, mul(Era, 400))),
  is(Doy, add(sub(floordiv(add(mul(153, mod(add(M, 9), 12)), 2), 5), 1), D)),
  is(Doe, add(sub(add(mul(Yoe, 365), floordiv(Yoe, 4)), floordiv(Yoe, 100)), Doy)),
  is(N, sub(add(mul(Era, 146097), Doe), 719468))])
implied_by(struct('le:date_of', N, date(Y, M, D)), [
  is(Z, add(N, 719468)), is(Era, floordiv(Z, 146097)), is(Doe, sub(Z, mul(Era, 146097))),
  is(Yoe, floordiv(sub(add(sub(Doe, floordiv(Doe, 1460)), floordiv(Doe, 36524)), floordiv(Doe, 146096)), 365)),
  is(Doy, sub(Doe, sub(add(mul(365, Yoe), floordiv(Yoe, 4)), floordiv(Yoe, 100)))),
  is(Mp, floordiv(add(mul(5, Doy), 2), 153)), is(D, add(sub(Doy, floordiv(add(mul(153, Mp), 2), 5)), 1)),
  is(M, sub(add(Mp, 3), mul(12, floordiv(Mp, 10)))), is(Y, add(add(Yoe, mul(Era, 400)), floordiv(sub(14, M), 12)))])`,
};
// The helpers each helper calls.
const NEEDS = { 'le:average': ['le:sum', 'le:count', 'le:divide'], 'le:graph_contains': ['le:member'] };

// ---------------------------------------------------------------- Tokens

// A word may join parts with hyphens and apostrophes; a final 's is a word of
// its own, so that "the person's" meets a template's "*a person*'s".
const WORD = /^(?:\p{N}+\p{L}|[\p{L}_])[\p{L}\p{N}_]*(?:-[\p{L}\p{N}_]+|['’](?!s(?![\p{L}\p{N}_]))[\p{L}\p{N}_]+)*/u;
const POSSESSIVE = /^['’]s(?![\p{L}\p{N}_])/u;
const DESIGNATOR = /^\d+(?:\.\d+)*\.(?=[ \t]*\p{L})/u;
// LE2's grouped alternatives, before ":" or a line break, and how they join
// the conditions below them.
const GROUPS = [[['at', 'least', 'one', 'of'], 'or'], [['any', 'of'], 'or'], [['either'], 'or'], [['all', 'of'], 'and']];
const LN_GROUPS = [[['minstens', 'één', 'van'], 'or'], [['alle', 'volgende'], 'and']];
const DATE = /^(\d{4})-(\d{2})-(\d{2})(?![\p{L}\p{N}_])/u;
// A date followed at once by a time is a name, as written: only dates have a
// calendar meaning.
const DATE_TIME = /^\d{4}-\d{2}-\d{2}[T:]\d{2}(?::\d{2}){1,2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})?(?![\p{L}\p{N}_])/u;
// A web address is a name up to white space, without a final full stop or
// comma, so that it can end a sentence.
const ADDRESS = /^[a-z][a-z0-9+.-]*:\/\/\S*[^\s.,;:]/i;
// A prefixed name such as ex:worksFor, in a document that declares prefixes.
const PREFIXED = /^[A-Za-z][\w-]*:[\p{L}\p{N}_](?:[\p{L}\p{N}_.-]*[\p{L}\p{N}_-])?/u;
const LOCAL_NAME = /^[\p{L}\p{N}_](?:[\p{L}\p{N}_.-]*[\p{L}\p{N}_-])?$/u;
const PREFIXES_SECTION = /^[ \t]*the[ \t]+prefixes[ \t]+are[ \t]*:/im;
const LN_PREFIXES_SECTION = /^[ \t]*de[ \t]+prefixen[ \t]+zijn[ \t]*:/im;
// Numbers may group thousands with commas, as in 1,000,000.
const NUMBER = /^(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?(?![\p{L}\p{N}_])/u;
const COMMA_NUMBER = /^(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d+)?(?:[eE][+-]?\d+)?(?![\p{L}\p{N}_])/u;
const DOTTED_DATE = /^(\d{2})\.(\d{2})\.(\d{4})(?![\p{L}\p{N}_])/u;
const SYMBOLS = ['\\==', '>=', '=<', '<=', '==', '!=', '\\=', '//'];

// Tokens carry their line, the indentation of that line (a tab counts four
// spaces, as LE's editor shows it) and whether they begin it.
function tokenize(text, file, prefixed = false, dutch = false, locale = null) {
  const tokens = [];
  let line = 1, indent = 0, bol = true, pos = 0;
  const fail = (message) => languageError(file, line, dutch, message, locale);
  const number = locale ? COMMA_NUMBER : NUMBER;
  while (pos < text.length) {
    const c = text[pos];
    if (c === '\n') { line++; indent = 0; bol = true; pos++; continue; }
    if (c === ' ' || c === '\t' || c === '\r') { if (bol) indent += c === '\t' ? 4 : c === ' ' ? 1 : 0; pos++; continue; }
    if (c === '%' || c === '#') { while (pos < text.length && text[pos] !== '\n') pos++; continue; }
    if (text.startsWith('/*', pos)) {
      const end = text.indexOf('*/', pos + 2);
      if (end < 0) fail('a block comment is not closed with */');
      line += (text.slice(pos, end).match(/\n/g) ?? []).length;
      pos = end + 2;
      continue;
    }
    const tail = text.slice(pos), elision = locale?.elision?.exec(tail)?.[0];
    let token;
    if (elision) {
      token = { text: elision, kind: 'word' };
    } else if (POSSESSIVE.test(tail) && pos > 0 && !/\s/.test(text[pos - 1])) {
      token = { text: tail.slice(0, 2), kind: 'word' };
    } else if (c === '"' || c === "'") {
      const match = (c === '"' ? /^"(?:[^"\\\n]|\\.)*"/ : /^'(?:[^'\\\n]|\\.)*'/).exec(tail);
      if (!match) fail('a quoted text is not closed on its line');
      token = { text: match[0], kind: 'string', value: match[0].slice(1, -1).replace(/\\(.)/g, '$1') };
    } else if (bol && DESIGNATOR.test(tail)) {
      // A numbered condition starts its line with a designator such as 4.2.1.
      token = { text: DESIGNATOR.exec(tail)[0], kind: 'designator' };
    } else if (ADDRESS.test(tail)) {
      token = { text: ADDRESS.exec(tail)[0], kind: 'word' };
    } else if (prefixed && PREFIXED.test(tail)) {
      token = { text: PREFIXED.exec(tail)[0], kind: 'prefixed' };
    } else if (DATE_TIME.test(tail)) {
      token = { text: DATE_TIME.exec(tail)[0], kind: 'word' };
    } else if (DATE.test(tail)) {
      const [raw, y, m, d] = DATE.exec(tail);
      token = { text: raw, kind: 'date', value: [BigInt(y), BigInt(m), BigInt(d)] };
    } else if (locale?.code === 'de' && DOTTED_DATE.test(tail)) {
      const [raw, d, m, y] = DOTTED_DATE.exec(tail);
      token = { text: raw, kind: 'date', value: [BigInt(y), BigInt(m), BigInt(d)] };
    } else if (number.test(tail)) {
      const raw = number.exec(tail)[0];
      const digits = locale ? raw.replaceAll('.', '').replace(',', '.') : raw.replaceAll(',', '');
      token = { text: raw, kind: 'number', value: /[eE]/.test(digits) ? Number(digits) : digits.includes('.') ? decimalTerm(digits) : BigInt(digits) };
    } else if (WORD.test(tail)) {
      token = { text: WORD.exec(tail)[0], kind: 'word' };
    } else {
      const symbol = SYMBOLS.find((s) => tail.startsWith(s)) ?? c;
      token = { text: symbol, kind: 'punct' };
      // A full stop ends a sentence when white space or the end follows it.
      if (symbol === '.' && (pos + 1 === text.length || /\s/.test(text[pos + 1]))) token.kind = 'stop';
    }
    // A bracket written against its word, a word after an elision and a number
    // written against its minus sign stay together when an answer repeats them.
    const attached = c === '(' && pos > 0 && !/\s/.test(text[pos - 1]) || tokens.at(-1)?.elision && !/\s/.test(text[pos - 1]) ||
      token.kind === 'number' && tokens.at(-1)?.text === '-' && text[pos - 1] === '-';
    const contraction = token.kind === 'word' && locale?.contractions[lower(token)];
    if (contraction) {
      const [preposition, article] = contraction.split(' ');
      const followedByValue = locale.code === 'de' && /^\s+[+-]?\d/.test(tail.slice(token.text.length));
      tokens.push({ text: preposition, kind: 'word', line, indent, bol, surface: followedByValue ? token.text : undefined,
        contraction: followedByValue ? undefined : token.text, omittedArticle: followedByValue ? article : undefined });
      if (!followedByValue) tokens.push({ text: article, kind: 'word', line, indent, bol: false });
    } else {
      const folded = locale && token.kind === 'word' ? token.text.toLowerCase().replaceAll('’', "'") : undefined;
      tokens.push({ ...token, line, indent, bol, attached, folded, elision: Boolean(elision) });
    }
    bol = false;
    pos += token.text.length;
  }
  tokens.push({ text: '', kind: 'end', line, indent: 0, bol: true });
  return tokens;
}

// A name may hold words in brackets after its first word, as in "Core Based
// Statistical Areas (Branch)"; brackets around anything else are a formula.
function bracketedName(tokens) {
  let open = false;
  return tokens.every((t, i) => {
    if (t.text === '(' && t.kind === 'punct') return i > 0 && !open && tokens[i + 1]?.kind === 'word' && (open = true);
    if (t.text === ')' && t.kind === 'punct') return open && tokens[i - 1]?.text !== '(' && !(open = false);
    return t.kind === 'word' || t.kind === 'number' || t.text === '&';
  }) && !open;
}

const lower = (token) => token.kind === 'word' ? token.folded ?? token.text.toLowerCase() : token.text;
const isWord = (token, ...words) => token.kind === 'word' && words.includes(lower(token));
function languageError(file, line, dutch, message, locale = null) {
  throw new EyemindError(`${file}: line ${line}: ${locale?.name ?? (dutch ? 'Logisch Nederlands' : 'Logical English')}: ${message}`);
}
// Words joined as written: no space before a comma, a closing bracket or 's.
const joined = (words) => words.join(' ').replace(/ ([,:\])])/g, '$1').replace(/([[(]) /g, '$1').replace(/ (['’]s)(?= |$)/g, '$1').replace(/ +$/, '');
const phrase = (tokens) => joined(tokens.map((t) => t.text));
// Whether tokens start with these words, compared without case.
const startsWith = (tokens, words, at = 0) => words.every((word, i) => tokens[at + i] && lower(tokens[at + i]) === word);
const indexOfWords = (tokens, words, from = 0) => {
  for (let i = from; i + words.length <= tokens.length; i++) if (startsWith(tokens, words, i)) return i;
  return -1;
};
const wordsAt = (tokens, forms, at = 0) => forms.find((words) => startsWith(tokens, words, at));
function findWords(tokens, forms, from = 0) {
  for (let at = from; at < tokens.length; at++) {
    const words = wordsAt(tokens, forms, at);
    if (words) return { at, words };
  }
  return null;
}

// Brackets balance in a slice, and its words lie outside them.
function balanced(tokens) {
  let depth = 0;
  for (const token of tokens) {
    if (token.text === '[' || token.text === '(') depth++;
    else if (token.text === ']' || token.text === ')') { if (--depth < 0) return false; }
  }
  return depth === 0;
}

function depths(tokens) {
  const out = [];
  let depth = 0;
  for (const token of tokens) {
    if (token.kind === 'punct' && (token.text === ']' || token.text === ')')) depth--;
    out.push(depth);
    if (token.kind === 'punct' && (token.text === '[' || token.text === '(')) depth++;
  }
  return out;
}

// ---------------------------------------------------------------- Templates

// A template's parts are words and places. A place after "that" holds a
// sentence; a place after "is a" in the built-in type template holds a type.
function readTemplate(tokens, error, starred = true, dutch = false, locale = null) {
  const parts = [];
  const articles = locale?.articles ?? (dutch ? ['een'] : ['a', 'an']);
  const introducing = locale?.introducing ?? (dutch ? LN_INTRODUCING : INTRODUCING);
  const definite = locale?.definite ?? (dutch ? LN_DEFINITE : DEFINITE);
  const meta = locale?.words.that[0][0] ?? (dutch ? 'dat' : 'that');
  // In a document without asterisks, as LE1 also writes templates, "a" or
  // "an" and the word after it make a place, in a template that starts with
  // one; a sentence such as "the applicant has a good credit score" keeps its
  // words.
  if (!isWord(tokens[0] ?? {}, ...articles)) starred = true;
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (locale?.code === 'de' && token.text === ',' && isWord(tokens[i + 1] ?? {}, 'dass')) continue;
    if (!starred && isWord(token, ...articles) && tokens[i + 1]?.kind === 'word') {
      parts.push({ place: true, name: tokens[i + 1].text, meta: parts.at(-1)?.word === meta });
      i++;
    } else if (token.text === '*') {
      const end = tokens.findIndex((t, j) => j > i && t.text === '*');
      if (end < 0) error('a place in a template needs a closing *', token.line);
      const words = tokens.slice(i + 1, end);
      if (!words.length || !words.every((t) => t.kind === 'word')) {
        error(`a place in a template is a phrase such as *${locale?.phrases.nominal[0] ?? (dutch ? 'een persoon' : 'a person')}*`, token.line);
      }
      const named = introducing.has(lower(words[0])) || isWord(words[0], ...definite) ? words.slice(1) : words;
      parts.push({ place: true, name: named.map((t) => t.text).join(' ') || words[0].text, meta: parts.at(-1)?.word === meta,
        genitive: locale?.code === 'de' && isWord(words[0], 'einer', 'eines', 'des') });
      i = end;
    } else if (token.text === ';') {
      error('template additions after ";" belong to Logical English 2 and are not supported', token.line);
    } else {
      const word = lower(token);
      const elided = locale?.code === 'fr' ? { de: "d'", le: "l'", la: "l'", que: "qu'" }
        : locale?.code === 'it' ? { di: "d'", lo: "l'", la: "l'", una: "un'" } : {};
      const alternate = locale ? elided[word] : !dutch && (word === 'a' ? 'an' : word === 'an' ? 'a' : null);
      parts.push({ word, text: token.text, alternate });
    }
  }
  if (!parts.some((part) => part.word)) error('a template needs at least one word', tokens[0]?.line);
  return parts;
}

function templateName(parts) {
  const name = parts.filter((part) => part.word).map((part) => part.text).join('_');
  return RESERVED.has(name) || name === 'date' ? `le_${name}` : name;
}

// Built-in templates. Each compiles its arguments to goals. The fourth
// entry allows formulas, and the optional operation names the same binding
// in the localized template table.
const BUILTIN_FORMS = [
  ['*a* is equal to *b*', '*a* is gelijk aan *b*', (c, [a, b]) => c.equal(a, b), true, 'equal'],
  ['*a* is different from *b*', '*a* verschilt van *b*', (c, [a, b]) => c.different(a, b), true, 'different'],
  ['*a* is not equal to *b*', '*a* is niet gelijk aan *b*', (c, [a, b]) => c.different(a, b), true],
  ['*a* is greater than or equal to *b*', '*a* is groter dan of gelijk aan *b*', (c, [a, b]) => c.compare('ge', a, b), true, 'ge'],
  ['*a* is greater or equal to *b*', '*a* is groter of gelijk aan *b*', (c, [a, b]) => c.compare('ge', a, b), true],
  ['*a* is less than or equal to *b*', '*a* is kleiner dan of gelijk aan *b*', (c, [a, b]) => c.compare('le', a, b), true, 'le'],
  ['*a* is less or equal to *b*', '*a* is kleiner of gelijk aan *b*', (c, [a, b]) => c.compare('le', a, b), true],
  ['*a* is greater than *b*', '*a* is groter dan *b*', (c, [a, b]) => c.compare('gt', a, b), true, 'gt'],
  ['*a* is less than *b*', '*a* is kleiner dan *b*', (c, [a, b]) => c.compare('lt', a, b), true, 'lt'],
  ['*a* is after or equal to *b*', '*a* valt op of na *b*', (c, [a, b]) => [st('or', st('compare', '>', a, b), st('compare', '=', a, b))], false, 'geDate'],
  ['*a* is before or equal to *b*', '*a* valt op of voor *b*', (c, [a, b]) => [st('or', st('compare', '<', a, b), st('compare', '=', a, b))], false, 'leDate'],
  ['*a* is not before *b*', '*a* valt niet voor *b*', (c, [a, b]) => [st('or', st('compare', '>', a, b), st('compare', '=', a, b))]],
  ['*a* is after *b*', '*a* valt na *b*', (c, [a, b]) => [st('compare', '>', a, b)], false, 'gtDate'],
  ['*a* is before *b*', '*a* valt voor *b*', (c, [a, b]) => [st('compare', '<', a, b)], false, 'ltDate'],
  ['*a* is *n* days after *b*', '*a* valt *n* dagen na *b*', (c, [a, n, b]) => [c.helper('le:days_after', a, n, b)], false, 'daysAfter'],
  ['*a* is *n* day after *b*', '*a* valt *n* dag na *b*', (c, [a, n, b]) => [c.helper('le:days_after', a, n, b)]],
  ['*a* is in *b*', '*a* zit in *b*', (c, [a, b]) => [c.helper('le:member', a, b)], false, 'member'],
  ['*a graph* contains the triple (*a subject*, *a predicate*, *an object*)',
    '*een graaf* bevat de triple (*een onderwerp*, *een predicaat*, *een object*)',
    (c, args) => [c.helper('le:graph_contains', ...args)], false, 'graphContains'],
  ['*a* is known', '*a* is bekend', (c, [a]) => [st('is_nonvar', a)], false, 'known'],
  ['the minimum of *a* and *b* is *c*', 'het minimum van *a* en *b* is *c*', (c, [a, b, m]) => [st('is', m, st('min', a, b))], false, 'minimum'],
  ['the maximum of *a* and *b* is *c*', 'het maximum van *a* en *b* is *c*', (c, [a, b, m]) => [st('is', m, st('max', a, b))], false, 'maximum'],
  ['the length of *a* is *b*', 'de lengte van *a* is *b*', (c, [a, n]) => [c.helper('le:count', a, n)], false, 'length'],
  ['*a* is the reverse of *b*', '*a* is de omkering van *b*', (c, [a, b]) => [c.helper('le:reverse', b, a)], false, 'reverse'],
  ['appending *a* then *b* gives *c*', '*a* gevolgd door *b* geeft *c*', (c, [a, b, d]) => [c.helper('le:append', a, b, d)], false, 'append'],
  ['*a* has *b* as head before *c*', '*a* heeft *b* als eerste element en *c* als rest', (c, [a, b, d]) => [st('unify', a, st('.', b, d))], false, 'headTail'],
  // LE1's "X is Y" equates, or evaluates a formula; it yields to any other
  // template. Between two names it would only fail, so it does not apply,
  // and a sentence no template matches is reported.
  ['*a* is *b*', '*a* is *b*', (c, [a, b]) => a.formula || b.formula || a.term instanceof Var || b.term instanceof Var ? c.equal(a, b) : null, true, 'is'],
];

function builtinParts(text, dutch, locale = null) {
  return readTemplate(tokenize(text, 'built-in', false, dutch, locale).slice(0, -1), (m) => { throw new Error(m); }, true, dutch, locale);
}

const builtins = (dutch) => BUILTIN_FORMS.map(([en, nl, compile, expr]) => {
  const parts = builtinParts(dutch ? nl : en, dutch);
  for (const part of parts) if (part.place) part.expr = expr;
  return { parts, compile, builtin: true, words: parts.filter((p) => p.word).length };
});
// "X is a T" names a type when no template says more; it is the relation is_a.
// LE1 also writes "X is of type T".
function typeTemplates(dutch) {
  const forms = dutch ? ['*een zaak* is een *soort*', '*een zaak* is van het type *soort*']
    : ['*an object* is a *type*', '*an object* is an *type*', '*an object* is of type *type*'];
  return forms.map((text) => {
    const parts = builtinParts(text, dutch);
    parts.at(-1).type = true;
    return { parts, name: 'is_a', arity: 2, typed: true, words: parts.filter((p) => p.word).length };
  });
}

// LE2's admissibility of evidence: a source is admissible under itself, and
// under what the program's facts and rules say.
const ADMISSIBLE = 'is_admissible_under';
function standardTemplates(dutch) {
  const parts = builtinParts(dutch ? '*een bron* is toelaatbaar onder *een kader*' : '*a source* is admissible under *a scope*', dutch);
  return [...typeTemplates(dutch), { parts, name: ADMISSIBLE, arity: 2, words: 3 }];
}
const BUILTINS = builtins(false), LN_BUILTINS = builtins(true);
const TYPE_TEMPLATES = standardTemplates(false), LN_TYPE_TEMPLATES = standardTemplates(true);

// Localized spellings reuse the same operations and relation names as LE.
const LOCAL_OPERATIONS = new Map(BUILTIN_FORMS.flatMap(([, , compile, expr, op]) => op ? [[op, [compile, expr]]] : []));
function localizedTemplates(locale) {
  const form = (text) => {
    const parts = builtinParts(text, false, locale);
    return { parts, words: parts.filter((p) => p.word).length };
  };
  const standard = locale.phrases.isA.map((phrase) => {
    const template = form(`*x* ${phrase} *x*`);
    template.parts.at(-1).type = true;
    return { ...template, name: 'is_a', arity: 2, typed: true };
  });
  const builtins = [];
  for (const [op, text] of locale.builtins) {
    const template = form(text);
    if (op === 'admissible') standard.push({ ...template, name: ADMISSIBLE, arity: 2 });
    else {
      const [compile, expr] = LOCAL_OPERATIONS.get(op);
      for (const part of template.parts) if (part.place) part.expr = expr;
      builtins.push({ ...template, compile, builtin: true });
    }
  }
  return { standard, builtins };
}
const LOCAL_TEMPLATES = Object.fromEntries(Object.values(leLanguages).map((locale) => [locale.code, localizedTemplates(locale)]));

// Every way a template's words meet the tokens, as the slices of its places:
// each place takes at least one token, and its brackets balance.
function* matches(parts, tokens, i = 0, j = 0, fills = []) {
  if (i === parts.length) { if (j === tokens.length) yield fills; return; }
  const part = parts[i];
  if (part.word) {
    if (j < tokens.length && sameWord(tokens[j], part)) yield* matches(parts, tokens, i + 1, j + 1, fills);
    // A German date can follow either a preposition or its contracted form.
    // For "am DATE", the tokenizer supplies "an" and retains the missing "dem".
    if (parts[i - 1]?.word && tokens[j - 1]?.omittedArticle === part.word) yield* matches(parts, tokens, i + 1, j, fills);
    return;
  }
  const last = i === parts.length - 1;
  for (let k = last ? tokens.length : j + 1; k <= tokens.length; k++) {
    const slice = tokens.slice(j, k);
    if (!balanced(slice)) continue;
    yield* matches(parts, tokens, i + 1, k, [...fills, slice]);
    if (last) break;
  }
}

// A German or Dutch subordinate clause can move the template's finite verb
// to the end, where a separable prefix and the verb form one word.
const VERB_FINAL = {
  de: {
    prefixes: new Set(['ab', 'an', 'auf', 'aus', 'bei', 'ein', 'fest', 'fort', 'her', 'hin', 'los', 'mit',
      'nach', 'vor', 'weg', 'weiter', 'zu', 'zurück', 'zusammen']),
    articles: new Set([...leLanguages.de.definite, ...leLanguages.de.articles]),
  },
  nl: {
    prefixes: new Set(['aan', 'af', 'bij', 'door', 'in', 'mee', 'na', 'om', 'op', 'terug', 'toe', 'uit', 'vast', 'weg', 'samen']),
    articles: new Set(['de', 'het', 'een', 'enig', 'enige', 'elk', 'elke', 'welk', 'welke']),
  },
};
function verbFinalMatches({ prefixes, articles }) {
  return function* (parts, tokens) {
    yield* matches(parts, tokens);
    if (!parts[0]?.place || !parts[1]?.word || parts.length < 3) return;
    const [subject, verb, ...rest] = parts;
    const prefix = rest.at(-1)?.word;
    const moved = [[subject, ...rest, verb]];
    if (prefixes.has(prefix)) moved.push([subject, ...rest.slice(0, -1), { word: prefix + verb.word }]);
    // Moving the verb can leave two places next to each other. Keep an
    // article with its noun when trying the resulting splits.
    for (const form of moved) {
      for (const fills of matches(form, tokens)) {
        if (!fills.some((fill) => fill.length === 1 && articles.has(lower(fill[0])))) yield fills;
      }
    }
  };
}
const VERB_FINAL_MATCHES = Object.fromEntries(Object.entries(VERB_FINAL).map(([code, words]) => [code, verbFinalMatches(words)]));

// The words that negate a condition in place, as in "the contrary is not
// shown" or "het dossier is niet verzekerd"; a second word may follow, as
// in "nicht mehr". French negates with ne ... pas around the verb.
const INLINE_NEGATION = { en: ['not'], nl: ['niet', 'meer'], de: ['nicht', 'mehr'], pt: ['não'], es: ['no'], it: ['non'], fr: ['pas'],
  sv: ['inte'], da: ['ikke'], pl: ['nie'] };

// How a reference may differ from its introduction, by language. In Swedish
// and Danish the noun takes a definite suffix, and a qualifier its definite
// form: en annan person, den andra personen. Polish words compare by stem.
const byLength = (endings) => [...endings].sort((a, b) => b.length - a.length);
const POLISH_ENDINGS = byLength(['ami', 'ach', 'owi', 'ego', 'emu', 'iej', 'ymi', 'imi', 'ów', 'om', 'ej', 'ie', 'ią', 'ię', 'ym', 'im', 'ą', 'ę', 'a', 'e', 'i', 'o', 'u', 'y']);
const polishStem = (word) => {
  const ending = POLISH_ENDINGS.find((e) => word.endsWith(e) && word.length - e.length >= 2);
  return ending ? word.slice(0, -ending.length) : word;
};
const scandinavian = (suffixes, qualifiers) => ({
  suffixed: true,
  same: (introduced, referred, last, definite) => last
    ? Boolean(definite && referred === introduced) ||
      suffixes.some((s) => referred === introduced + s || (s.startsWith('e') && introduced.endsWith('e') && referred === introduced + s.slice(1)))
    : referred === introduced || qualifiers[introduced]?.includes(referred),
});
const INFLECTED = {
  sv: scandinavian(['en', 'et', 'n', 't', 'na', 'arna', 'erna', 'orna'], { annan: ['andra'], annat: ['andra'], ny: ['nya'], nytt: ['nya'] }),
  da: scandinavian(['en', 'et', 'n', 't', 'ene', 'ne'], { anden: ['anden'], andet: ['andet'], ny: ['nye'], nyt: ['nye'] }),
  pl: { same: (introduced, referred) => polishStem(introduced) === polishStem(referred) },
};

function sameWord(token, part) {
  const word = lower(token);
  return word === part.word || word === part.alternate;
}

// ---------------------------------------------------------------- Variables

// An id names a variable: "a person X", or X alone. As in LE2, an id is one
// capital letter, possibly with digits, or a word of at most six capitals
// other than UK; eyemind reads short names such as Bob as names, as LE1 does.
// Alone, before any phrase introduces it, only a capital letter with
// possibly digits is a variable: LE1 programs use acronyms such as GST and
// CET as names.
const spelling = (words) => words.map((t) => t.text).join(' ').replaceAll('_', ' ');
const ID = /^(?:[A-Z][0-9]*|(?!UK$)[A-Z][A-Z0-9_]{1,5})$/;
const BARE_ID = /^[A-Z][0-9]*$/;

// The variables of one clause, by the phrase that introduced them and by
// their id. A scope can be saved and restored while conditions are tried.
class Scope {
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

class Compiler {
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
    const localized = LOCAL_TEMPLATES[this.locale?.code];
    const builtins = localized?.builtins ?? (this.dutch ? LN_BUILTINS : BUILTINS);
    const types = localized?.standard ?? (this.dutch ? LN_TYPE_TEMPLATES : TYPE_TEMPLATES);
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
        !(this.connective(tokens[i + 1] ?? {}) || isWord(tokens[i + 1] ?? {}, 'dass', 'gilt') ||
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
      const universal = wordsAt(tokens, this.universals, i);
      if (negation) {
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
          if (this.connective(tokens[m - 1]) && (wordsAt(tokens, this.negations, m) ||
              wordsAt(tokens, this.universals, m) || this.aggregateAt(tokens, m))) { cut = m - 1; break; }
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

// Variables that occur only inside negations stand for any value there: they
// are renamed _0, _1, ..., which LS negation treats as anonymous.
function anonymize(head, goals, scope) {
  for (const [variable, article] of scope.definites) {
    const wording = scope.variableWording.get(variable);
    if (wording) wording.definite ??= article;
  }
  const outside = new Set(), inside = new Set();
  const visit = (term, negated) => {
    if (term instanceof Var) (negated ? inside : outside).add(term);
    else if (term instanceof Struct) {
      const deeper = negated || (term.name === 'not' && term.args.length === 1);
      for (const arg of term.args) visit(arg, deeper);
    }
  };
  visit(head, false);
  for (const goal of goals) visit(goal, false);
  let n = 0;
  for (const variable of inside) if (!outside.has(variable)) variable.name = `_${n++}`;
  return n;
}

// A Prolog resource clause's body with each variable that occurs only in
// negations renamed to a fresh anonymous one, numbered on from counter.
function negatedOnly(head, body, counter) {
  const outside = new Set(), inside = new Set();
  const visit = (term, negated) => {
    if (term instanceof Var) (negated ? inside : outside).add(term.name);
    else if (term instanceof Struct) {
      const deeper = negated || (term.name === 'not' && term.args.length === 1);
      for (const arg of term.args) visit(arg, deeper);
    }
  };
  visit(head, false);
  for (const goal of body) visit(goal, false);
  const renamed = new Map([...inside].filter((name) => !outside.has(name) && !/^_\d+$/.test(name)).map((name) => [name, new Var(`_${counter.n++}`)]));
  const rename = (term) => term instanceof Var ? renamed.get(term.name) ?? term
    : term instanceof Struct ? new Struct(term.name, term.args.map(rename)) : term;
  return renamed.size ? body.map(rename) : body;
}

const varsOf = (term, out = new Set()) => {
  if (term instanceof Var) out.add(term);
  else if (term instanceof Struct) for (const arg of term.args) varsOf(arg, out);
  return out;
};

function substitute(term, map) {
  if (term instanceof Var) return map.get(term) ?? term;
  if (term instanceof Struct) return new Struct(term.name, term.args.map((arg) => substitute(arg, map)));
  return term;
}

// Prolog's negation, which LE's rules are written for, succeeds when no
// instance of its goal holds if a variable of the goal is still unbound. LS
// requires the variables of a negation to be bound, so a negation whose
// variable no earlier condition binds tests at run time: while the variable
// is unbound, the negation stands for any value there.
function guardNegations(goals, bound, counter, open, variableWording) {
  const out = [];
  for (const goal of goals) {
    if (goal instanceof Struct && goal.name === 'not' && goal.args.length === 1) {
      const inner = conjunction(guardNegations(flatten(goal.args[0]), new Set(bound), counter, open, variableWording));
      const unbound = [...varsOf(inner)].filter((v) => !/^_\d+$/.test(v.name) && !bound.has(v));
      if (!unbound.length || unbound.length > 3) out.push(st('not', inner));
      else {
        const cases = [];
        for (let mask = 0; mask < 1 << unbound.length; mask++) {
          const map = new Map(), tests = [];
          unbound.forEach((v, i) => {
            if (mask & (1 << i)) {
              tests.push(st('is_var', v));
              const anonymous = new Var(`_${counter.n++}`);
              map.set(v, anonymous);
              const wording = variableWording.get(v);
              if (wording) variableWording.set(anonymous, wording);
            } else tests.push(st('is_nonvar', v));
          });
          cases.push(conjunction([...tests, st('not', substitute(inner, map))]));
        }
        out.push(cases.reduce((a, b) => st('or', a, b)));
      }
      continue;
    }
    if (goal instanceof Struct && goal.name === 'or' && goal.args.length === 2) {
      const branches = goal.args.map((branch) => conjunction(guardNegations(flatten(branch), new Set(bound), counter, open, variableWording)));
      out.push(st('or', ...branches));
      if (!open) varsOf(goal, bound);
      continue;
    }
    out.push(goal);
    if (open) continue;
    if (goal instanceof Struct && (goal.name === 'findall' || goal.name === 'findall_sorted') && goal.args.length === 3) varsOf(goal.args[2], bound);
    else varsOf(goal, bound);
  }
  return out;
}

function flatten(goal) {
  if (goal instanceof Struct && goal.name === 'and' && goal.args.length === 2) return [...flatten(goal.args[0]), ...flatten(goal.args[1])];
  return [goal];
}

// Variables outside negations and collections, in order: a query's answer.
function openVariables(goals) {
  const out = [];
  const visit = (term) => {
    if (term instanceof Var) { if (!out.includes(term)) out.push(term); }
    else if (term instanceof Struct && !(term.name === 'not' && term.args.length === 1) && !((term.name === 'findall' || term.name === 'findall_sorted') && term.args.length === 3)) {
      for (const arg of term.args) visit(arg);
    } else if (term instanceof Struct && (term.name === 'findall' || term.name === 'findall_sorted')) visit(term.args[2]);
  };
  for (const goal of goals) visit(goal);
  return out;
}

// ---------------------------------------------------------------- Documents

// The sections of one document as sentences: [kind, name, tokens, line].
// A source or document named in a trailer: its words, or a quoted text.
function sourceTerm(words) {
  if (words.length === 1 && words[0].kind === 'string') return words[0].value;
  return words.map((t) => t.text).join(' ');
}

function sections(tokens, file, dutch, locale) {
  const error = (message, line) => languageError(file, line, dutch, message, locale);
  const words = locale?.words;
  const templateSections = Object.entries(dutch ? { templates: 'de sjablonen zijn', predicates: 'de predicaten zijn', functions: 'de functies zijn' }
    : { templates: 'the templates are', predicates: 'the predicates are', functions: 'the functions are' })
    .flatMap(([kind, text]) => (words?.[kind] ?? [text.split(' ')]).map((form) => [form, kind === 'functions']));
  const sections = locale ? ['prefixes', 'properties', 'ontology', 'constants'].flatMap((kind) =>
    words[kind].map((form) => [form.join(' '), kind])) : dutch ? [
    ['de prefixen zijn', 'prefixes'], ['de rdf-eigenschappen zijn', 'properties'],
    ['de ontologie is', 'ontology'], ['de constanten zijn', 'constants'],
  ] : [
    ['the prefixes are', 'prefixes'], ['the rdf properties are', 'properties'],
    ['the ontology is', 'ontology'], ['the constants are', 'constants'],
  ];
  const headers = sections.map(([words, kind]) => [[...words.split(' '), ':'], kind]);
  const knowledgeBases = words?.kb ?? (dutch ? [['de', 'kennisbank']] : [['the', 'knowledge', 'base']]);
  const includes = words?.includes ?? [[dutch ? 'bevat' : 'includes']];
  const includesThese = dutch ? 'bevat deze' : 'includes these';
  const resources = words?.resources ?? [[...includesThese.split(' '), dutch ? 'bronnen' : 'resources']];
  const scenarios = words?.scenarios ?? [[...includesThese.split(' '), dutch ? 'scenario-bestanden' : 'scenarios']];
  const query = words?.query.flat() ?? [dutch ? 'vraag' : 'query'];
  const scenario = words?.scenario.flat() ?? ['scenario'];
  const rule = words?.rule.flat() ?? [dutch ? 'regel' : 'rule'];
  const ifWords = words?.if.flat() ?? [dutch ? 'als' : 'if'];
  const copula = words?.is.flat() ?? ['is'];
  const templateHeader = templateSections[0][0].join(' ') + ':';
  // LE2's provenance, in the words of the document's language.
  const statedIn = words?.statedIn[0] ?? (dutch ? ['zoals', 'vermeld', 'in'] : ['as', 'stated', 'in']);
  const atWord = words?.at[0][0] ?? (dutch ? 'op' : 'at');
  const accordingTo = words?.accordingTo[0] ?? (dutch ? ['volgens'] : ['according', 'to']);
  const notes = words ? [...words.because, ...words.confer] : (dutch ? [['omdat'], ['vergelijk']] : [['because'], ['confer']]);
  const publishedAt = dutch ? ['is', 'gepubliceerd', 'op'] : ['is', 'published', 'at'];
  const textOf = dutch ? ['de', 'tekst', 'van'] : ['the', 'text', 'of'], textAt = dutch ? ['staat', 'op'] : ['is', 'at'];
  const withProvenance = words?.withProvenance[0] ?? (dutch ? ['met', 'herkomst'] : ['with', 'provenance']);
  const out = [];
  let i = 0, section = null, label = null, part = 'main';
  const colon = (from) => {
    for (let k = from; k < tokens.length && tokens[k].kind !== 'stop' && tokens[k].kind !== 'end'; k++) if (tokens[k].text === ':') return k;
    return -1;
  };
  const ends = (forms, at) => forms.find((form) => startsWith(tokens, form, at - form.length));
  while (tokens[i].kind !== 'end') {
    const line = tokens[i].line;
    const opener = wordsAt(tokens, words?.opener ?? (dutch ? [dutchOpener.split(' ')] : []), i);
    if (opener) {
      if (!startsWith(tokens, [':', 'prolog'], i + opener.length) || tokens[i + opener.length + 2]?.kind !== 'stop') {
        error(`write "${opener.join(' ')}: prolog."`, line);
      }
      i += opener.length + 3;
      continue;
    }
    if (startsWith(tokens, ['the', 'target', 'language', 'is'], i)) {
      while (tokens[i].kind !== 'stop' && tokens[i].kind !== 'end') i++;
      if (tokens[i].kind === 'stop') i++;
      continue;
    }
    const matchedTemplate = templateSections.find(([form]) => startsWith(tokens, form, i));
    if (matchedTemplate) {
      const [form, functions] = matchedTemplate;
      if (tokens[i + form.length]?.text !== ':') error(`expected ":" after "${form.join(' ')}"`, line);
      section = { kind: 'templates', functions };
      i += form.length + 1;
      continue;
    }
    const header = headers.find(([words]) => startsWith(tokens, words, i));
    if (header) {
      section = { kind: header[1] };
      i += header[0].length;
      continue;
    }
    // LE2 also opens a knowledge base with "the contract NAME states that:".
    const contract = wordsAt(tokens, words?.contract ?? [['the', 'contract']], i);
    const states = contract && colon(i) > 0 && ends(words?.states ?? [['states', 'that']], colon(i));
    if (states) {
      section = { kind: 'kb', name: tokens.slice(i + contract.length, colon(i) - states.length).map((t) => t.text).join(' ') };
      i = colon(i) + 1;
      continue;
    }
    const kb = wordsAt(tokens, knowledgeBases, i);
    if (kb) {
      const at = colon(i);
      // "includes these resources:" or "includes these scenarios:" names other
      // files, separated by commas, up to a full stop.
      const scenarioFiles = at > 0 && ends(scenarios, at);
      if (scenarioFiles || at > 0 && ends(resources, at)) {
        let end = at + 1;
        while (tokens[end].kind !== 'stop' && tokens[end].kind !== 'end') end++;
        const names = [];
        let name = [];
        for (const t of [...tokens.slice(at + 1, end), { text: ',' }]) {
          if (t.text !== ',') { name.push(t.text); continue; }
          if (name.length) names.push(name.join(''));
          name = [];
        }
        out.push(['include', scenarioFiles ? 'scenarios' : 'resources', names, line]);
        i = end + 1;
        continue;
      }
      const inclusion = at > 0 && ends(includes, at);
      if (!inclusion) error(`expected "${kb.join(' ')} ${dutch ? 'NAAM' : 'NAME'} ${includes[0].join(' ')}:"`, line);
      section = { kind: 'kb', name: tokens.slice(i + kb.length, at - inclusion.length).map((t) => t.text).join(' ') };
      i = at + 1;
      continue;
    }
    if (isWord(tokens[i], ...scenario, ...query) && tokens[i].bol) {
      const at = colon(i);
      // LE2's "scenario NAME is, as stated in DOCUMENT:" names the default
      // document of the scenario's facts.
      const stated = indexOfWords(tokens.slice(i, at), [',', ...statedIn]);
      const isAt = stated > 0 ? i + stated - 1 : at - 1;
      if (at > i + 2 && isWord(tokens[isAt], ...copula) && (stated < 0 || tokens[i + stated]?.text === ',')) {
        const name = tokens.slice(i + 1, isAt).map((t) => t.text).join(' ');
        const document = stated > 0 ? sourceTerm(tokens.slice(i + stated + 1 + statedIn.length, at)) : null;
        section = { kind: isWord(tokens[i], ...query) ? 'query' : 'scenario', name, line, document };
        if (section.kind === 'scenario') out.push(['scenario', name, [], line]);
        i = at + 1;
        continue;
      }
      if (at > 0) error(dutch || locale ? `expected "${lower(tokens[i])} ${dutch ? 'NAAM' : 'NAME'} ${copula[0]}:"`
        : `the header "${phrase(tokens.slice(i, at + 1))}" belongs to Logical English 2 and is not supported`, line);
    }
    // LE2 labels a rule with "rule NAME:", and marks sections of rules with
    // "section NAME is:" or "the annexes to the contract are:". Neither
    // changes what the rules mean.
    // A label may give the rule's provenance, "rule NAME with provenance
    // DOCUMENT, confer ...:", which changes nothing in the proof.
    const provenance = isWord(tokens[i], ...rule) ? indexOfWords(tokens.slice(i, Math.max(colon(i), i)), withProvenance) : -1;
    const labelEnd = provenance > 1 ? i + provenance : colon(i);
    if (isWord(tokens[i], ...rule) && colon(i) > i + 1 && labelEnd < i + 5 && tokens.slice(i + 1, labelEnd).every((t) => t.kind === 'word' || t.kind === 'number')) {
      label = tokens.slice(i + 1, labelEnd).map((t) => t.text).join(' ');
      i = colon(i) + 1;
      continue;
    }
    // A facts background helps an assistant read facts from a text; the
    // answers are the same without it.
    if (startsWith(tokens, ['the', 'facts', 'background', 'includes', 'these', 'resources', ':'], i)) {
      while (tokens[i].kind !== 'stop' && tokens[i].kind !== 'end') i++;
      i++;
      continue;
    }
    if (isWord(tokens[i], ...(words?.section.flat() ?? ['section'])) && tokens[i].bol && colon(i) > 0 && isWord(tokens[colon(i) - 1], ...copula)) {
      part = tokens.slice(i + 1, colon(i) - 1).map((t) => t.text).join(' ');
      i = colon(i) + 1;
      continue;
    }
    if (startsWith(tokens, ['the', 'annexes', 'to', 'the'], i) && colon(i) > 0 && isWord(tokens[colon(i) - 1], 'are')) {
      part = 'annexes';
      i = colon(i) + 1;
      continue;
    }
    const unsupported = SECTIONS.find((words) => startsWith(tokens, words.split(' '), i));
    if (unsupported) error(`the section "${unsupported}" belongs to Logical English 2 and is not supported`, line);
    let end = i;
    while (tokens[end].kind !== 'stop' && tokens[end].kind !== 'end') end++;
    if (tokens[end].kind === 'end') error(`a sentence must end with a full stop: "${phrase(tokens.slice(i, Math.min(end, i + 12)))}"`, line);
    const sentence = tokens.slice(i, end);
    if (!section) error(`a sentence comes before any section; start with "${templateHeader}"`, line);
    if (section.kind === 'templates') {
      // Templates are separated by full stops, and by commas that end a
      // line or come before a place: a template's own words may hold commas.
      // A part without words of its own belongs to the template before it.
      const level = depths(sentence), parts = [];
      let start = 0;
      for (let k = 0; k <= sentence.length; k++) {
        const separates = sentence[k]?.text === ',' && level[k] === 0 && (k + 1 === sentence.length || sentence[k + 1].bol || sentence[k + 1].text === '*');
        if (k < sentence.length && !separates) continue;
        if (k > start) {
          const part = sentence.slice(start, k);
          let inside = false;
          const words = part.some((t) => { if (t.text === '*') inside = !inside; return !inside && t.kind === 'word'; });
          if (!words && parts.length && sentence[start - 1]?.text === ',') parts.at(-1).push(sentence[start - 1], ...part);
          else parts.push(part);
        }
        start = k + 1;
      }
      for (const part of parts) out.push(['template', section.functions ? 'function' : null, part, part[0].line]);
    } else if (section.kind === 'constants') {
      out.push(['constant', null, sentence, line]);
    } else if (section.kind === 'prefixes' || section.kind === 'properties') {
      out.push([section.kind === 'prefixes' ? 'prefix' : 'property', null, sentence, line]);
    } else if (section.kind === 'query') {
      out.push(['query', section.name, sentence, line]);
      section = { kind: 'after query' };
    } else if (section.kind === 'after query') {
      error('a query has one sentence; start a new section after it', line);
    } else {
      // The location of a document changes nothing in the proof.
      const quoted = sentence.at(-1)?.kind === 'string';
      if (quoted && (startsWith(sentence, publishedAt, sentence.length - 4) ||
          (startsWith(sentence, textOf) && startsWith(sentence, textAt, sentence.length - 3)))) {
        i = end + 1;
        continue;
      }
      // A fact's trailers, ", according to SOURCE", ", as stated in DOCUMENT
      // at LOCATOR", ", because ..." and ", confer ...", keep its source.
      let fact = sentence, source = section.document ?? null;
      const level = depths(sentence), trailer = (k) => sentence[k]?.text === ',' && level[k] === 0 &&
        (startsWith(sentence, accordingTo, k + 1) || startsWith(sentence, statedIn, k + 1) || wordsAt(sentence, notes, k + 1));
      const first = sentence.findIndex((t, k) => trailer(k));
      if (first > 0 && !sentence.slice(0, first).some((t, k) => level[k] === 0 && isWord(t, ...ifWords))) {
        fact = sentence.slice(0, first);
        let according = null, document = null;
        for (let k = first; k < sentence.length; k++) {
          if (!trailer(k)) continue;
          let stop = k + 1;
          while (stop < sentence.length && !trailer(stop)) stop++;
          const words = sentence.slice(k + 1, stop);
          if (startsWith(words, accordingTo)) according = sourceTerm(words.slice(accordingTo.length));
          if (startsWith(words, statedIn)) {
            const at = words.findIndex((t, m) => m > statedIn.length && isWord(t, atWord));
            document = sourceTerm(words.slice(statedIn.length, at > 0 ? at : words.length));
          }
        }
        source = according ?? document ?? source;
      }
      // A rule's label and section, which LE2's system predicates report.
      Object.assign(fact, { label, part, source });
      const sentence_ = fact;
      label = null;
      out.push([{ kb: 'clause', ontology: 'ontology clause' }[section.kind] ?? 'scenario clause', section.name ?? null, sentence_, line]);
    }
    i = end + 1;
  }
  return out;
}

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

// A variable has to occur on both sides of an alternative to occur on
// every path. In a conjunction, either side can supply the occurrence.
function mentionsOnEveryPath(goal, variable) {
  if (goal instanceof Struct && goal.args.length === 2) {
    if (goal.name === 'or') return goal.args.every((branch) => mentionsOnEveryPath(branch, variable));
    if (goal.name === 'and') return goal.args.some((part) => mentionsOnEveryPath(part, variable));
  }
  return varsOf(goal).has(variable);
}

// A single edit or adjacent swap can turn a reference into a new name.
function nearVariableName(first, second) {
  if (first === second || Math.min(first.length, second.length) < 4 || Math.abs(first.length - second.length) > 1) return false;
  let at = 0;
  while (at < first.length && first[at] === second[at]) at++;
  if (first.length !== second.length) {
    const [longer, shorter] = first.length > second.length ? [first, second] : [second, first];
    return longer.slice(at + 1) === shorter.slice(at);
  }
  return first.slice(at + 1) === second.slice(at + 1) ||
    first[at] === second[at + 1] && first[at + 1] === second[at] && first.slice(at + 2) === second.slice(at + 2);
}

function reviewWording(tokens, scope, file, warnings) {
  const seen = new Set(), reported = new Set();
  const marks = [...scope.marks].sort((a, b) => a.at - b.at);
  for (const { at, length, variable, unresolved, mixed } of marks) {
    const line = tokens[at].line;
    if (mixed && !reported.has(at)) {
      warnings.push({ file, line, message: '“and” and “or” are mixed at the same indentation. Logical English combines them from left to right at that level. Use indentation or an explicit group to show which conditions belong together.' });
      reported.add(at);
    } else if (unresolved) {
      const name = spelling(tokens.slice(at + 1, at + length)).toLowerCase();
      const candidates = [...seen].map((v) => scope.variableWording.get(v)?.noun)
        .filter((noun) => noun && nearVariableName(name, noun.toLowerCase()));
      if (candidates.length === 1) {
        warnings.push({ file, line,
          message: `“${phrase(tokens.slice(at, at + length))}” is read as a name. If it refers to the earlier variable, write “the ${candidates[0]}”.` });
      }
    } else if (variable) {
      const wording = scope.variableWording.get(variable);
      if (seen.has(variable) && !reported.has(variable) && length > 1 && isWord(tokens[at], 'a', 'an') && wording && !wording.id) {
        warnings.push({ file, line,
          message: `“${phrase(tokens.slice(at, at + length))}” reuses the earlier variable. Use “the ${wording.noun}” to make that reference clear, or give the new variable a different name.` });
        reported.add(variable);
      }
      seen.add(variable);
    }
  }
}

function reviewNegations(goals, head) {
  const outside = varsOf(head), negated = new Map();
  const visit = (goal) => {
    if (goal instanceof Struct && goal.name === 'not' && goal.args.length === 1) {
      for (const variable of varsOf(goal.args[0])) negated.set(variable, (negated.get(variable) ?? 0) + 1);
    } else if (goal instanceof Struct && ['and', 'or'].includes(goal.name) && goal.args.length === 2) {
      for (const part of goal.args) visit(part);
    } else varsOf(goal, outside);
  };
  for (const goal of goals) visit(goal);
  return [...negated].filter(([variable, count]) => count > 1 && !outside.has(variable)).map(([variable]) => variable);
}

// Use the parser's successful variable matches so comments, names and
// failed template matches cannot introduce a warning.
function reviewRule(tokens, scope, head, headEnd, goals, file, warnings) {
  reviewWording(tokens, scope, file, warnings);
  for (const variable of reviewNegations(goals, head)) {
    const mark = scope.marks.find((mark) => mark.variable === variable);
    if (!mark) continue;
    warnings.push({ file, line: tokens[mark.at].line,
      message: `“${phrase(tokens.slice(mark.at, mark.at + mark.length))}” occurs only in separate negated conditions. Each checks for any matching value independently. To check the same value in both, introduce it in a positive condition.` });
  }
  const reported = new Set();
  for (const { at, length, variable } of scope.marks) {
    const another = isWord(tokens[at], 'another') && length >= 2;
    const qualified = length >= 3 && isWord(tokens[at], 'a', 'an') &&
      isWord(tokens[at + 1], 'other', 'different', 'distinct', 'second');
    if ((!another && !qualified) || reported.has(variable)) continue;
    const words = tokens.slice(at + (another ? 1 : 2), at + length);
    const noun = phrase(words);
    const second = qualified && isWord(tokens[at + 1], 'second');
    const firstWords = second ? [{ ...tokens[at + 1], text: 'first' }, ...words] : words;
    const firstNamed = scope.find(firstWords), unqualified = scope.find(words);
    const earlier = (candidate) => candidate !== variable && scope.marks.some((mark) => mark.at < at && mark.variable === candidate);
    const first = earlier(firstNamed) ? firstNamed : earlier(unqualified) ? unqualified : null;
    if (!first) continue;
    if (goals.some((goal) => goal instanceof Struct && goal.name === 'not_unify' && goal.args.length === 2 &&
      (goal.args[0] === first && goal.args[1] === variable || goal.args[0] === variable && goal.args[1] === first))) continue;
    reported.add(variable);
    const firstNoun = scope.variableWording.get(first)?.noun ?? noun;
    const otherNoun = another ? `other ${noun}` : phrase(tokens.slice(at + 1, at + length));
    warnings.push({ file, line: tokens[at].line,
      message: `“${phrase(tokens.slice(at, at + length))}” can refer to the same value as “the ${firstNoun}”. If they must differ, add “and the ${otherNoun} is different from the ${firstNoun}” after both are introduced.` });
  }

  const inConditions = new Set();
  for (const goal of goals) varsOf(goal, inConditions);
  for (const variable of varsOf(head)) {
    if (goals.some((goal) => mentionsOnEveryPath(goal, variable))) continue;
    const mark = scope.marks.find((mark) => mark.at < headEnd && mark.variable === variable);
    if (!mark) continue;
    const wording = phrase(tokens.slice(mark.at, mark.at + mark.length));
    const omission = inConditions.has(variable) ? 'is missing from at least one alternative' : 'never appears in the conditions';
    warnings.push({ file, line: tokens[mark.at].line,
      message: `“${wording}” is a variable in the conclusion that ${omission}. If the conditions should determine its value, refer to it in each alternative or use the variable you meant in the conclusion.` });
  }
}

function compile(inputs, io, { data = [], source = 'RDF data', tabling = false, reviewLe = false }, dutch, locale, origins = null) {
  const items = [], read = new Set(), variableWording = new WeakMap();
  const warnings = [];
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
  // Templates first: a sentence can use a template declared after it.
  const templates = [], byName = new Map();
  const starred = items.some((item) => item[0] === 'template' && item[2].some((t) => t.text === '*'));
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
      error(`the template addition "; ${phrase(addition)}" belongs to Logical English 2 and is not supported`);
    }
  }
  // Named constants: "the fee is 5." The name stands for the value wherever
  // no variable of the clause has that name.
  const constants = new Map();
  for (const [, , tokens, line, file] of items.filter((item) => item[0] === 'constant')) {
    const at = tokens.findLastIndex((t) => isWord(t, ...copula));
    const value = at > 0 ? new Compiler(file, [], dutch, locale).term(tokens.slice(at + 1), new Scope()) : null;
    if (value === null || value instanceof Var) languageError(file, line, dutch, `a constant is written "${dutch ? 'het tarief is 5.' : 'the fee is 5.'}"`, locale);
    constants.set(tokens.slice(0, at).map((t) => t.text.toLowerCase()).join(' '), value);
  }
  // The prefixes of IRIs: "ex is https://example.org/."
  const prefixes = {};
  for (const [, , tokens, line, file] of items.filter((item) => item[0] === 'prefix')) {
    if (tokens.length !== 3 || tokens[0].kind !== 'word' || !isWord(tokens[1], ...copula) || !/^[a-z][a-z0-9+.-]*:/i.test(tokens[2].text)) {
      languageError(file, line, dutch, `a prefix is written "ex ${copula[0]} https://example.org/."`, locale);
    }
    prefixes[tokens[0].text] = tokens[2].text;
  }
  // The templates RDF properties state: "*a person* works for *an
  // organisation* is ex:worksFor." The places are subject and object,
  // followed, for a template of three places, by the name of the graph.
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
  if (data.length && !properties.size) throw new EyemindError(`RDF data joins a ${language} run through "${locale ? locale.phrases.properties[0] + ':' : dutch ? 'de RDF-eigenschappen zijn:' : 'the RDF properties are:'}", which binds templates to properties`);
  const scenarios = [];
  for (const [kind, name, , line, file] of items) {
    if (kind !== 'scenario') continue;
    if (scenarios.includes(name)) languageError(file, line, dutch, `scenario ${name} is stated twice`, locale);
    scenarios.push(name);
  }
  const threaded = scenarios.length > 0;
  const clauses = [], sources = [], queries = [], expectations = [], helpers = new Set(), prologHelpers = new Set(), pending = [], necessary = new Map(), abducibles = [], constraints = [], denials = [], flips = [];
  // Clauses wait until every one is read: their negations depend on whether
  // any fact or rule leaves a variable of its conclusion open.
  const emit = (kind, head, body, line, file, guard = null) => pending.push({ kind, head, body, line, file, guard });
  const write = ({ kind, head, body, line, file }) => {
    if (line !== null) clauses.push(`// ${String(file).replace(/[\r\n\u2028\u2029]/g, ' ')}: line ${line}`);
    if (kind === 'fact') {
      clauses.push(`fact(${javascript(head)})`);
      sources.push(new Source('fact', head, [], line, file));
    } else if (kind === 'query') {
      clauses.push(`query(${javascript(head)})`);
      sources.push(new Source('query', 'true', [head], line, file));
    } else if (kind === 'forward') {
      clauses.push(`implies(${javascript(conjunction(body))}, ${javascript(head)})`);
      sources.push(new Source('forward', head, body, line, file));
    } else {
      clauses.push(`implied_by(${javascript(head)}, ${body.length ? javascript(conjunction(body)) : "'true'"})`);
      sources.push(new Source('backward', head, body.length ? body : ['true'], line, file));
    }
  };
  for (const name of scenarios) {
    const [, , , line, file] = items.find((item) => item[0] === 'scenario' && item[1] === name);
    emit('fact', st(SCENARIO, name), [], line, file);
  }
  // An ontology's kinds are transitive: what is a b is a c when the ontology
  // says that b is a c. One rule per such fact keeps the dependencies of
  // rules that negate other kinds apart.
  const kinds = [], witnessed = { n: 0 };
  for (let [kind, name, tokens, line, file] of items) {
    if (kind === 'template' || kind === 'scenario' || kind === 'constant' || kind === 'prefix' || kind === 'property') continue;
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
      const answer = openVariables(goals).filter((v) => !/^_\d+$/.test(v.name) && v !== compiler.scenario);
      const head = st(ANSWER, name, ...(threaded ? [compiler.scenario] : []), ...answer);
      emit('backward', head, threaded ? [st(SCENARIO, compiler.scenario), ...goals] : goals, line, file, { counter, scenario: compiler.scenario });
      emit('query', head, [], line, file);
      // A quoted name is written as the name, as LE writes its answers.
      queries.push({ name, tokens: body.map((t) => t.kind === 'string' ? quoteBooleanWord(t.value, booleanWords) : t.surface ?? t.text),
        attached: body.flatMap((t, i) => t.attached ? [i] : []),
        contractions: new Map(body.flatMap((t, i) => t.contraction ? [[i, t.contraction]] : [])),
        marks: scope.marks.map(({ at, length, variable }) => ({ at, length, slot: answer.indexOf(variable) })) });
      for (const h of compiler.helpers) helpers.add(h);
      continue;
    }
    const inScenario = kind === 'scenario clause';
    // An expected answer: "one expects answers [...] and unknowns [...]."
    const expectsAt = (k) => wordsAt(tokens, expectsForms, k)?.length ?? 0;
    const listStart = (k) => k + expectsAt(k) + (wordsAt(tokens, answerForms, k + expectsAt(k))?.length ?? 0);
    const expects = tokens.findIndex((t, k) => expectsAt(k) && tokens[listStart(k)]?.text === '[');
    // "NAME expects changes [[...], ...]": the minimal change sets of a flip.
    const changesAt = tokens.findIndex((t, k) => expectsAt(k) && wordsAt(tokens, changesForms, k + expectsAt(k)));
    if (changesAt > 0) {
      if (!inScenario) compiler.error('an expectation belongs to a scenario', line);
      const sets = [];
      let current = null;
      const after = changesAt + expectsAt(changesAt);
      for (const t of tokens.slice(after + wordsAt(tokens, changesForms, after).length)) {
        if (t.text === '[' && current === null && sets.started) current = [];
        else if (t.text === '[') sets.started = true;
        else if (t.text === ']' && current !== null) { sets.push(current); current = null; }
        else if (t.kind === 'string' && current !== null) current.push(t.value);
      }
      expectations.push({ scenario: name, query: tokens.slice(0, changesAt).map((t) => t.text).join(' '), changes: [...sets], line });
      continue;
    }
    if (expects > 0) {
      if (!inScenario) compiler.error('an expectation belongs to a scenario', line);
      const list = (at) => {
        const close = tokens.findIndex((t, k) => k > at && t.text === ']');
        if (tokens[at]?.text !== '[' || close < 0) compiler.error('expected answers are a list of sentences, as in one expects answers ["..."]', line);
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
      const unknownWords = wordsAt(tokens, unknownsForms, close + 1);
      const unknowns = unknownWords ? list(close + 1 + unknownWords.length)[0]
        : wordsAt(tokens, anyUnknownsForms, close + 1) ? 'any' : [];
      expectations.push({ scenario: name, query: tokens.slice(0, expects).map((t) => t.text).join(' '), answers, unknowns, line });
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
      const types = LOCAL_TEMPLATES[locale?.code]?.standard ?? LN_TYPE_TEMPLATES;
      return [...templates, ...types].some((t) => !matches(t.parts, head).next().done);
    });
    // "Head only if Body" makes Body necessary: the opposite of the head holds
    // when Body does not, and the head then fails.
    const onlyIf = ifAt > 0 && onlyAt(ifAt);
    let headTokens = ifAt < 0 ? tokens : tokens.slice(0, endOfHead(ifAt, onlyIf));
    // In an ontology, "a student is a person" is about the kinds themselves.
    if (kind === 'ontology clause' && ifAt < 0 && isWord(headTokens[0], ...(locale?.articles ?? (dutch ? ['een'] : ['a', 'an']))) &&
        !isWord(headTokens[1] ?? {}, ...copula)) headTokens = headTokens.slice(1);
    if (!headTokens.length) compiler.error(`a rule needs a conclusion before "${tokens[ifAt].text}"`, line);
    // In a fact, an id that no phrase introduces is a name, as in Q1.
    compiler.fact = ifAt < 0;
    if (reviewLe && !dutch && !locale && ifAt >= 0) {
      compiler.reviewing = true;
      compiler.sentence = tokens;
    }
    let head = compiler.sentenceOf(headTokens, scope, { data: true });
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
    if (ifAt < 0) head = { ...head, args: compiler.witnesses(head.args, scope.pre, scope) };
    let headTerm = compiler.relation(head.name, head.args);
    // A function in the conclusion is asked after the conditions.
    const headCalls = scope.pre.splice(0);
    if (kind === 'ontology clause' && ifAt < 0 && head.name === 'is_a' && head.args.every(isGround)) kinds.push({ term: headTerm, line, file });
    if (ifAt < 0) {
      // A ground fact of the knowledge base is stated in every scenario.
      if (compiler.scenario instanceof Var && !headCalls.length && head.args.every(isGround)) {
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
    // LE1 also writes "if" followed by a leading "and". A single capital
    // such as Spanish Y can start the condition as a variable.
    const firstCondition = tokens[ifAt + 1];
    const leadingAnd = !BARE_ID.test(firstCondition.text) && compiler.connective(firstCondition) === 'and';
    const goals = firstCondition.text === ':' ? compiler.numbered(tokens.slice(ifAt + 2), scope)
      : compiler.body(tokens.slice(ifAt + (leadingAnd ? 2 : 1)), scope);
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
    const concluded = compiler.witnesses(head.args, goals, scope);
    if (concluded !== head.args) headTerm = compiler.relation(head.name, concluded);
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
  // The sentences of the data, in every scenario when there are any.
  const stated = new Set(), quoted = new Map(), inspectGraphs = helpers.has('le:graph_contains');
  for (const [s, p, o, graph = DEFAULT_GRAPH] of data) {
    // A replayed RDF Message payload contains the triples its triple terms describe.
    if (inspectGraphs && p instanceof Struct && p.name === 'iri' && p.args[0] === PAYLOAD_TRIPLE && o instanceof Struct && o.name === 'triple') {
      const head = st('le:payload_triple', s, ...o.args), key = javascript(head);
      graphLiterals(o, quoted);
      if (!stated.has(key)) { stated.add(key); emit('fact', head, [], null, source); }
    }
    const bindings = p instanceof Struct && p.name === 'iri' ? properties.get(p.args[0]) : undefined;
    if (!bindings) continue;
    const args = [rdfValue(s), rdfValue(o)];
    if (inspectGraphs) for (const value of args) graphLiterals(value, quoted);
    for (const { name, arity } of bindings) {
      if (arity === 3 && graph === DEFAULT_GRAPH) continue;
      const values = arity === 3 ? [...args, graph] : args;
      for (const scenario of threaded ? scenarios : [null]) {
        const head = scenario === null ? st(name, ...values) : st(name, scenario, ...values), key = javascript(head);
        if (stated.has(key)) continue;
        stated.add(key);
        emit('fact', head, [], null, source);
        if (threaded) pending.at(-1).kb = true;
      }
    }
  }
  for (const head of quoted.values()) emit('fact', head, [], null, source);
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
  if (flips.length) flipWorlds(pending, { templates, flips, scenarios, helpers, emit });
  scopeProofs(pending, { templates, threaded, emit });
  const assumable = new Set([...templates.filter((t) => t.assumable).map((t) => `${t.name}/${t.arity + (threaded ? 1 : 0)}`),
    ...abducibles.map(({ term }) => `${term.name}/${term.args.length}`)]);
  unfold(pending, templates, threaded);
  const backwardRecursion = forwardRecursion(pending, templates, threaded, assumable);
  const abductive = assumable.size > 0 || constraints.length > 0;
  if (abductive) abduce(pending, { templates, threaded, assumable, abducibles, constraints, denials, helpers, emit });
  for (const clause of pending) {
    if (!clause.guard) continue;
    const { counter, scenario } = clause.guard;
    clause.body = guardNegations(clause.body, new Set(scenario instanceof Var ? [scenario] : []), counter, open, variableWording);
  }
  // With tabling, a recursive group that stays backward has its calls tabled,
  // so a search that meets a call again waits for its answers rather than
  // going round, as LE1's tabling does.
  if (tabling && backwardRecursion.length) {
    clauses.push('// Recursive relations whose calls are tabled.');
    for (const relation of backwardRecursion) {
      const [name, arity] = [keyName(relation), BigInt(keyArity(relation))];
      clauses.push(`tabled(${javascript(name)}, ${arity})`);
      sources.push(new Source('tabled', new Struct('tabled', [name, arity]), [], null, null));
    }
  }
  const exactDecimals = pending.some((clause) => usesDecimals(clause.head) || clause.body?.some(usesDecimals));
  const decimal = (clause) => decimalBody(clause.body, clause.kind === 'backward' ? variables(clause.head).keys() : []);
  for (const clause of pending) write(exactDecimals && clause.body ? { ...clause, body: decimal(clause) } : clause);
  // The helpers follow every stated clause.
  if (helpers.has('member')) {
    // An included Prolog resource can supply its own member/2.
    if (pending.some(({ head }) => head instanceof Struct && head.name === 'member' && head.args.length === 2)) helpers.delete('member');
    else helpers.add('le:member');
  }
  const used = Object.keys(HELPERS).filter((name) => helpers.has(name));
  if (used.length) {
    const adapted = new Set(['le:divide', 'le:sum', 'le:min', 'le:max']);
    const text = used.filter((name) => !exactDecimals || !adapted.has(name)).map((name) => HELPERS[name]).join('\n');
    clauses.push(`// ${language} helpers.`, text);
    sources.push(...loadText(text, `${language} helpers`).sources.map((s) => Object.assign(s, { line: null, file: null })));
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
  if (prologText) {
    clauses.push('// Prolog helpers.', prologText);
    sources.push(...loadText(prologText, 'Prolog helpers').sources.map((s) => Object.assign(s, { line: null, file: null })));
  }
  if (exactDecimals) {
    const text = leDecimalRules();
    clauses.push(`// ${language} decimal arithmetic.`, text);
    sources.push(...loadText(text, `${language} decimal arithmetic`).sources.map((s) => Object.assign(s, { line: null, file: null })));
  }
  // Answers write an IRI with the document's prefixes.
  templates.prefixes = prefixes;
  templates.booleanWords = booleanWords;
  templates.locale = locale;
  return { kind: 'le', text: `// Compiled from ${language} to Logic Script.\n\n` + clauses.join('\n') + '\n',
    program: new Program(sources), prefixes, warnings, compiled: { templates, scenarios, threaded, queries, expectations, abductive, variableWording, dutch, locale } };
}

// The IRI a token names: a prefixed name of a declared prefix, or a web
// address; null for any other token.
function iriOf(token, prefixes, error) {
  if (token.kind === 'prefixed') {
    const at = token.text.indexOf(':'), prefix = token.text.slice(0, at);
    if (!(prefix in prefixes)) error(`the prefix ${prefix} of ${token.text} is not declared in "the prefixes are:"`);
    return prefixes[prefix] + token.text.slice(at + 1);
  }
  return token.kind === 'word' && ADDRESS.test(token.text) ? token.text : null;
}

const INTEGER = new Set(['integer', 'long', 'int', 'short', 'byte', 'nonNegativeInteger', 'positiveInteger', 'nonPositiveInteger', 'negativeInteger',
  'unsignedLong', 'unsignedInt', 'unsignedShort', 'unsignedByte'].map((name) => XSD + name));
const FLOAT = new Set(['double', 'float'].map((name) => XSD + name));

// RDF strings become text, dates and numbers become LE values, and boolean
// spellings are normalized. Other terms keep their RDF representation.
function rdfValue(term) {
  if (!(term instanceof Struct) || term.name !== 'literal' || term.args.length !== 2) return term;
  const [lexical, kind] = term.args;
  if (!(kind instanceof Struct) || typeof lexical !== 'string') return term;
  if (kind.name === 'lang') return lexical;
  const datatype = kind.args[0];
  if (datatype === `${XSD}string`) return lexical;
  if (datatype === BOOLEAN_DATATYPE && kind.name === 'datatype') {
    const spelling = lexical.replace(/^[\t\n\r ]+|[\t\n\r ]+$/g, '');
    if (spelling === '1' || spelling === 'true') return lexical === 'true' ? term : BOOLEAN_VALUES[1];
    if (spelling === '0' || spelling === 'false') return lexical === 'false' ? term : BOOLEAN_VALUES[0];
    return term;
  }
  if (datatype === `${XSD}date` && DATE.test(lexical) && lexical.length === 10) return st('date', ...DATE.exec(lexical).slice(1).map(BigInt));
  if (INTEGER.has(datatype) && /^[+-]?\d+$/.test(lexical)) return BigInt(lexical);
  if (datatype === `${XSD}decimal`) return decimalTerm(lexical) ?? term;
  if (FLOAT.has(datatype) && Number.isFinite(Number(lexical)) && lexical.trim() !== '') return Number(lexical);
  // A SPARQL CDT list is a list of its elements' values, a map a list of
  // [key, value] pairs, and null the name null.
  const composite = kind.name === 'datatype' ? cdtValue(lexical, datatype) : null;
  if (composite) return cdtTerm(composite, rdfValue);
  return term;
}

// Keep the quoted terms intact. When inspecting their triples, expose the
// same view of literal values as in the surrounding LE or LN sentences.
function graphLiterals(term, found) {
  const values = [term];
  while (values.length) {
    const value = values.pop();
    if (!(value instanceof Struct)) continue;
    const normal = rdfValue(value);
    if (normal === value) {
      for (const arg of value.args) values.push(arg);
    } else {
      const head = st('le:graph_literal', value, normal);
      found.set(javascript(head), head);
    }
  }
}

// The relation of a goal, as name/arity, or null for a variable.
const keyOf = (term) => term instanceof Struct ? `${term.name}/${term.args.length}` : null;

// Tarjan's strongly connected components of a graph, given its nodes and the
// nodes each one leads to: each node maps to the members of its component.
function components(nodes, next) {
  const index = new Map(), low = new Map(), stack = [], onStack = new Set(), component = new Map();
  let counter = 0;
  const visit = (v) => {
    index.set(v, counter); low.set(v, counter++); stack.push(v); onStack.add(v);
    for (const w of next(v)) {
      if (!index.has(w)) { visit(w); low.set(v, Math.min(low.get(v), low.get(w))); }
      else if (onStack.has(w)) low.set(v, Math.min(low.get(v), index.get(w)));
    }
    if (low.get(v) === index.get(v)) {
      const members = [];
      let w;
      do { w = stack.pop(); onStack.delete(w); members.push(w); } while (w !== v);
      for (const m of members) component.set(m, members);
    }
  };
  for (const v of nodes) if (!index.has(v)) visit(v);
  return component;
}

// LE runs recursive rules with tabling (LE1) or a loop check (LE2), so a rule
// that depends on itself, directly or through others, ends where Prolog's
// search would not. LS forward rules reach the least fixpoint that tabling
// computes. A recursive group of rules therefore becomes forward rules when
// each of its rules binds every variable of its conclusion through the
// relations of its conditions; a rule whose conclusion depends on how it is
// called, such as a counter that goes down, stays backward. Returns the
// relations of the recursive groups that stay backward.
function forwardRecursion(pending, templates, threaded, assumable = new Set()) {
  const keys = new Set([...templates.map((t) => `${t.name}/${t.arity + (threaded ? 1 : 0)}`), `is_a/${threaded ? 3 : 2}`]);
  const calls = (term, out = new Set()) => {
    if (term instanceof Struct) {
      if (keys.has(keyOf(term))) out.add(keyOf(term));
      else for (const arg of term.args) calls(arg, out);
    }
    return out;
  };
  const rules = pending.filter((clause) => clause.kind === 'backward' && clause.guard?.rule);
  const edges = new Map();
  for (const rule of rules) {
    const from = keyOf(rule.head);
    if (!edges.has(from)) edges.set(from, new Set());
    for (const goal of rule.body) for (const to of calls(goal)) edges.get(from).add(to);
  }
  const component = components(edges.keys(), (v) => edges.get(v) ?? []);
  const recursive = (key) => component.get(key)?.length > 1 || edges.get(key)?.has(key);
  const backward = [];
  const bound = (rule) => {
    const relations = new Set();
    for (const goal of rule.body) if (keys.has(keyOf(goal)) || keyOf(goal) === `${SCENARIO}/1`) varsOf(goal, relations);
    return [...varsOf(rule.head)].every((v) => /^_\d+$/.test(v.name) || relations.has(v));
  };
  for (const members of new Set(component.values())) {
    if (!recursive(members[0])) continue;
    const group = rules.filter((rule) => members.includes(keyOf(rule.head)));
    if (group.every(bound)) for (const rule of group) rule.kind = 'forward';
    else backward.push(...members);
  }
  return backward;
}

// LE2's flip queries. A changed scenario is the world le:flip(S, Changes): its
// stated facts are those of S, without the removed ones, with the added ones,
// and the rules run in it as in any scenario. A change adds or removes a fact
// of a template that no rule concludes, or one marked undefined or judged,
// filled with individuals the scenario names; an answer is a smallest set of
// at most three changes that makes the goal hold.
const FLIP_LIMIT = 3;
function flipWorlds(pending, { templates, flips, scenarios, helpers, emit }) {
  const concluded = new Set(pending.filter((c) => c.guard?.rule).map((c) => keyOf(c.head)));
  const marked = templates.filter((t) => t.scenarioElement);
  const changeable = (marked.length ? marked : templates.filter((t) => !t.function && !concluded.has(`${t.name}/${t.arity + 1}`)))
    .filter((t, i, all) => all.findIndex((u) => u.name === t.name && u.arity === t.arity) === i);
  const isChangeable = (name, arity) => changeable.some((t) => t.name === name && t.arity === arity);
  // The facts each scenario states, and the knowledge base's facts, which
  // hold in every world.
  const stated = new Map(scenarios.map((s) => [s, []]));
  for (const clause of pending) {
    const head = clause.head;
    if (clause.kind === 'query' || !(head instanceof Struct) || head.args.length === 0 || head.name.startsWith('le:')) continue;
    const world = head.args[0];
    if (clause.kind === 'fact' && typeof world === 'string' && stated.has(world)) {
      const fact = new Struct(head.name, head.args.slice(1));
      fact.kb = clause.kb === true;
      stated.get(world).push(fact);
    }
    // A knowledge-base fact holds in a changed world too.
    if (world instanceof Var && clause.body?.length === 1 && clause.body[0] instanceof Struct && clause.body[0].name === SCENARIO) {
      clause.body = [st('le:world', world)];
    }
  }
  // The changed worlds are finite: each set of at most FLIP_LIMIT candidate
  // changes of a scenario. Each world states its facts: the scenario's, without
  // the removed ones, with the added ones, so that every rule runs in it.
  const S = new Var('Scenario');
  emit('backward', st('le:world', S), [st(SCENARIO, S)], null, null);
  let size = 0;
  for (const [scenario, facts] of stated) {
    // A place is filled with the individuals of its type, or with every
    // individual when the scenario names none of that type; a kind is no
    // individual.
    const kinds = new Set(facts.filter((f) => f.name === 'is_a').map((f) => f.args[1]));
    const individuals = [...new Set(facts.flatMap((f) => f.name === 'is_a' ? [f.args[0]] : f.args).filter((a) => typeof a === 'string' && !kinds.has(a)))];
    const ofType = (place) => {
      const typed = facts.filter((f) => f.name === 'is_a' && f.args[1] === place.name.split(' ').at(-1)).map((f) => f.args[0]);
      return typed.length ? typed : individuals;
    };
    const candidates = [];
    for (const fact of facts) if (!fact.kb && isChangeable(fact.name, fact.args.length)) candidates.push(st('remove', fact));
    for (const t of changeable) {
      if (t.arity > 2) continue;
      const places = t.parts.filter((part) => part.place).map(ofType);
      const fills = t.arity === 0 ? [[]] : t.arity === 1 ? places[0].map((a) => [a]) : places[0].flatMap((a) => places[1].map((b) => [a, b]));
      for (const fill of fills) {
        const sentence = new Struct(t.name, fill);
        if (!facts.some((f) => write(f) === write(sentence))) candidates.push(st('add', sentence));
      }
    }
    emit('fact', st('le:candidates', scenario, listFromItems(candidates)), [], null, null);
    const subsets = (from, k) => k === 0 ? [[]] : candidates.slice(from).flatMap((c, i) => subsets(from + i + 1, k - 1).map((rest) => [c, ...rest]));
    for (let k = 0; k <= FLIP_LIMIT; k++) {
      for (const changes of subsets(0, k)) {
        const world = st('le:flip', scenario, listFromItems(changes));
        const removed = new Set(changes.filter((c) => c.name === 'remove').map((c) => write(c.args[0])));
        const worldFacts = [...facts.filter((f) => !removed.has(write(f))), ...changes.filter((c) => c.name === 'add').map((c) => c.args[0])];
        size += worldFacts.length + 1;
        if (size > 200000) throw new EyemindError(`a flip query's search is larger than eyemind states: ${candidates.length} candidate changes in scenario ${scenario}`);
        emit('fact', st('le:world', world), [], null, null);
        for (const fact of worldFacts) emit('fact', new Struct(fact.name, [world, ...fact.args]), [], null, null);
      }
    }
  }
  helpers.add('le:choose');
  helpers.add('le:member');
  const sizes = listFromItems(Array.from({ length: FLIP_LIMIT + 1 }, (_, k) => BigInt(k)));
  for (const { name, goals, S: world, changes, line, file } of flips) {
    const size = new Var('K_'), candidates = new Var('Candidates_');
    emit('backward', st('le:flips', name, world, size, changes),
      [st('le:candidates', world, candidates), st('le:choose', size, candidates, changes), ...goals], line, file,
      { counter: { n: 100 }, scenario: st('le:flip', world, changes), rule: false });
    const smaller = new Var('J_');
    emit('backward', st('le:smaller', name, world, size), [st('le:member', smaller, sizes), st('lt', smaller, size), st('le:flips', name, world, smaller, new Var('_'))], line, file);
    const answer = st(ANSWER, name, world, changes);
    emit('backward', answer, [st(SCENARIO, world), st('le:member', size, sizes), st('le:flips', name, world, size, changes),
      st('not', st('le:smaller', name, world, size))], line, file);
    emit('query', answer, [], line, file);
  }
}

// LE2's source-scoped proof: "C according to S" proves C from the rules and
// facts of the program and only the scenario facts whose source is
// admissible under S. Every relation C can reach gets a second version,
// NAME:sc, with the scope as one more argument; in it, a scenario fact holds
// when its source is admissible under the scope.
function scopeProofs(pending, { templates, threaded, emit }) {
  const user = new Set([...templates.map((t) => `${t.name}/${t.arity + (threaded ? 1 : 0)}`), `is_a/${threaded ? 3 : 2}`, `${ADMISSIBLE}/${threaded ? 3 : 2}`]);
  const placeholders = [];
  const find = (term) => {
    if (!(term instanceof Struct)) return;
    if (term.name === 'le:according' && term.args.length === 2) placeholders.push(term);
    for (const arg of term.args) find(arg);
  };
  for (const clause of pending) for (const goal of clause.body ?? []) find(goal);
  if (!placeholders.length) return;
  const calls = (term, out = new Set()) => {
    if (term instanceof Struct) {
      if (user.has(keyOf(term))) out.add(keyOf(term));
      for (const arg of term.args) calls(arg, out);
    }
    return out;
  };
  const reach = new Set();
  for (const p of placeholders) for (const k of calls(p.args[0])) reach.add(k);
  for (let changed = true; changed;) {
    changed = false;
    for (const clause of pending) {
      if (!reach.has(keyOf(clause.head))) continue;
      for (const goal of clause.body ?? []) for (const k of calls(goal)) if (!reach.has(k)) { reach.add(k); changed = true; }
    }
  }
  const scoped = (term, scope) => {
    if (!(term instanceof Struct)) return term;
    if (term.name === 'le:according' && term.args.length === 2) return scoped(term.args[0], term.args[1]);
    if (scope !== null && reach.has(keyOf(term))) return new Struct(`${term.name}:sc`, [...term.args, scope]);
    return new Struct(term.name, term.args.map((arg) => scoped(arg, scope)));
  };
  const admissible = (scenario, source, scope) => new Struct(ADMISSIBLE, [...(threaded ? [scenario] : []), source, scope]);
  for (const clause of [...pending]) {
    if (!reach.has(keyOf(clause.head)) || clause.kind === 'query') continue;
    const scope = new Var('Scope_');
    if (clause.evidence === null) continue;
    const head = new Struct(`${clause.head.name}:sc`, [...clause.head.args, scope]);
    if (clause.evidence !== undefined) {
      emit('backward', head, [admissible(clause.head.args[0], clause.evidence, scope)], clause.line, clause.file);
    } else {
      emit('backward', head, (clause.body ?? []).map((goal) => scoped(goal, scope)), clause.line, clause.file,
        clause.guard && { ...clause.guard, counter: { n: clause.guard.counter.n } });
    }
  }
  for (const clause of pending) if (clause.body) clause.body = clause.body.map((goal) => scoped(goal, null));
  // A source is admissible under itself.
  const S = new Var('Scenario'), X = new Var('X');
  emit('backward', admissible(S, X, X), threaded ? [st(SCENARIO, S)] : [], null, null);
}

// LE runs a rule top-down, so a negation or a collection may reach the rule's
// own relation, through other rules, as long as the data never closes the
// cycle. LS stratifies statically, so such a group of relations is unfolded
// into levels: a negation or collection at level k calls level k + 1, a
// relation of its own. The answers are exact up to DEPTH levels; a program
// that needs more stops with an error that says so.
const DEPTH = 8;
function unfold(pending, templates, threaded) {
  const keys = new Set([...templates.map((t) => `${t.name}/${t.arity + (threaded ? 1 : 0)}`), `is_a/${threaded ? 3 : 2}`, `le_is/${threaded ? 3 : 2}`]);
  const closedControl = (term) => term instanceof Struct && ((term.name === 'not' && term.args.length === 1) || ((term.name === 'findall' || term.name === 'findall_sorted') && term.args.length === 3));
  const edges = new Map();
  const visitCalls = (term, from, closed, rule) => {
    if (!(term instanceof Struct)) return;
    if (keys.has(keyOf(term))) edges.get(from).push([keyOf(term), closed, rule]);
    for (const arg of term.args) visitCalls(arg, from, closed || closedControl(term), rule);
  };
  const rules = pending.filter((c) => c.kind !== 'query' && c.head instanceof Struct && keys.has(keyOf(c.head)));
  for (const rule of rules) {
    if (!edges.has(keyOf(rule.head))) edges.set(keyOf(rule.head), []);
    for (const goal of rule.body ?? []) visitCalls(goal, keyOf(rule.head), false, rule);
  }
  // The strongly connected components, and those with a closed edge inside.
  const component = components(edges.keys(), (v) => (edges.get(v) ?? []).map(([w]) => w));
  const unfolded = new Set();
  for (const [from, list] of edges) {
    for (const [to, closed] of list) if (closed && component.get(from)?.includes(to)) for (const m of component.get(from)) unfolded.add(m);
  }
  if (!unfolded.size) return;
  const descriptions = new Map(templates.map((t) => [`${t.name}/${t.arity + (threaded ? 1 : 0)}`, t.text.replace(/\* ([^*]+?) \*/g, '$1')]));
  const diagnostics = new Map();
  for (const group of new Set([...unfolded].map((key) => component.get(key)))) {
    const involved = new Set();
    for (const key of group) {
      for (const [to, , rule] of edges.get(key) ?? []) {
        if (group.includes(to)) {
          const label = `"${descriptions.get(key) ?? rule.head.name}"`;
          involved.add(rule.file && rule.line !== null ? `${label} (${rule.file}:${rule.line})` : label);
        }
      }
    }
    const message = `unstratified negation or collection dependency (exceeded ${DEPTH} levels) involving ${[...involved].join(', ')}`;
    for (const key of group) diagnostics.set(key, message);
  }
  const named = (term, level) => level === 0 ? term : new Struct(`${term.name}#${level}`, term.args);
  const rename = (term, level, closed) => {
    if (!(term instanceof Struct)) return term;
    if (unfolded.has(keyOf(term))) {
      const target = closed ? level + 1 : level;
      // Past the last level, the call stops the run and says why.
      if (target >= DEPTH) return st('raise_error', diagnostics.get(keyOf(term)));
      return named(term, target);
    }
    return new Struct(term.name, term.args.map((arg) => rename(arg, level, closed || closedControl(term))));
  };
  const copies = [];
  for (const clause of pending) {
    if (clause.kind === 'query' || !unfolded.has(keyOf(clause.head))) {
      if (clause.body) clause.body = clause.body.map((goal) => rename(goal, 0, false));
      continue;
    }
    for (let level = 1; level < DEPTH; level++) {
      copies.push({ ...clause, head: named(clause.head, level), body: clause.body?.map((goal) => rename(goal, level, false)),
        guard: clause.guard && { ...clause.guard, counter: { n: clause.guard.counter.n } } });
    }
    if (clause.body) clause.body = clause.body.map((goal) => rename(goal, 0, false));
  }
  pending.push(...copies);
}

// Abduction, as LE2 does it. When the program cannot prove a sentence of an
// assumable template, or of an "it is unknown whether" pattern, an answer can
// rest on the assumption that it holds; a negation of such a sentence holds by
// assuming it false. Every relation that can reach one gets a second version,
// NAME:ab, with one more argument: the list of its assumptions, a sentence or
// 'le:not'(sentence). A negation finds every way its goal holds and assumes,
// for each, one of its assumptions false, leaving out a way that contradicts
// what the answer already assumes; a collection or a universal counts every
// way, and assumes all their assumptions. Each answer gets its list, without
// the sentences the facts and rules prove after all, and is rejected when it
// assumes a sentence and its negation, denies a proved sentence, or breaks a
// constraint that more assumptions cannot repair.
function abduce(pending, { templates, threaded, assumable, abducibles, constraints, denials, helpers, emit }) {
  const user = new Set([...templates.map((t) => `${t.name}/${t.arity + (threaded ? 1 : 0)}`), `is_a/${threaded ? 3 : 2}`,
    `le_is/${threaded ? 3 : 2}`, ...assumable]);
  const calls = (term, out = new Set()) => {
    if (term instanceof Struct) {
      if (user.has(keyOf(term))) out.add(keyOf(term));
      for (const arg of term.args) calls(arg, out);
    }
    return out;
  };
  const clauses = pending.filter((c) => c.kind !== 'query');
  const closure = (start) => {
    const set = new Set(start);
    for (let changed = true; changed;) {
      changed = false;
      for (const clause of clauses) {
        const key = keyOf(clause.head);
        if (set.has(key) || !clause.body) continue;
        if (clause.body.some((goal) => [...calls(goal)].some((k) => set.has(k)))) { set.add(key); changed = true; }
      }
    }
    return set;
  };
  const reach = closure(assumable);
  const reaches = (goal) => [...calls(goal)].some((k) => reach.has(k));
  let n = 0;
  const fresh = () => new Var(`U${++n}_`);
  for (const name of ['le:append', 'le:member', 'le:unknowns', 'le:negate', 'le:union', 'le:pairs', 'le:no_empty']) helpers.add(name);
  const fail = (clause) => { throw new EyemindError(`${clause.file}: line ${clause.line}: Logical English: this combination of assumptions, negation and collection belongs to Logical English 2 and is not supported`); };
  // The goals of a body in the abductive version, given the list of what is
  // assumed before them; and the list after them.
  const transform = (goals, clause, before) => {
    const out = [];
    let acc = before;
    const add = (list) => {
      if (acc === EMPTY) { acc = list; return; }
      const next = fresh();
      out.push(st('le:append', acc, list, next));
      acc = next;
    };
    for (const goal of goals) {
      if (!reaches(goal)) { out.push(goal); continue; }
      if (goal instanceof Struct && reach.has(keyOf(goal))) {
        const u = fresh();
        out.push(new Struct(`${goal.name}:ab`, [...goal.args, u]));
        add(u);
      } else if (goal instanceof Struct && goal.name === 'or' && goal.args.length === 2) {
        const v = fresh();
        const branch = (g) => { const [body, w] = transform(flattenGoal(g), clause, acc); return conjunction([...body, st('unify', v, w)]); };
        out.push(st('or', branch(goal.args[0]), branch(goal.args[1])));
        acc = v;
      } else if (goal instanceof Struct && goal.name === 'not' && goal.args.length === 1) {
        const inner = flattenGoal(goal.args[0]), last = inner.at(-1);
        if (inner.length > 1 && last instanceof Struct && last.name === 'not' && last.args.length === 1 && !reaches(last)) {
          // A universal: every way its conditions hold, with all their
          // assumptions, must meet the consequence.
          const [body, w] = transform(inner.slice(0, -1), clause, EMPTY);
          const local = renameApart(conjunction([...body, last]));
          out.push(st('not', local));
          const ways = fresh(), union = fresh();
          out.push(st('findall', w, conjunction(body), ways), st('le:union', ways, union));
          add(union);
        } else {
          const [body, w] = transform(inner, clause, EMPTY);
          const ways = fresh(), denied = fresh();
          out.push(st('findall', w, conjunction(body), ways), st('le:no_empty', ways), st('le:negate', ways, acc, denied));
          add(denied);
        }
      } else if (goal instanceof Struct && (goal.name === 'findall' || goal.name === 'findall_sorted') && goal.args.length === 3) {
        const [template, inner, list] = goal.args;
        const [body, w] = transform(flattenGoal(inner), clause, EMPTY);
        const pairs = fresh(), ways = fresh(), union = fresh();
        out.push(st('findall', st('le:pair', template, w), conjunction(body), pairs), st('le:pairs', pairs, list, ways), st('le:union', ways, union));
        add(union);
      } else fail(clause);
    }
    return [out, acc];
  };
  const guardOf = (clause) => clause.guard ? { ...clause.guard, counter: { n: clause.guard.counter.n }, rule: false } : null;
  for (const clause of clauses) {
    if (!reach.has(keyOf(clause.head)) || clause.head.name === ANSWER) continue;
    const [body, u] = transform(clause.body ?? [], clause, EMPTY);
    emit('backward', new Struct(`${clause.head.name}:ab`, [...clause.head.args, u]), body, clause.line, clause.file, guardOf(clause));
  }
  // The assumptions themselves. A sentence is assumed when it is not proved
  // and not denied when it is asked, or when it is asked open.
  const assume = (sentence, line, file) => {
    const open = st('findall', 'x', st('is_ground', sentence), EMPTY);
    const closed = conjunction([st('is_ground', sentence), st('not', sentence), st('not', st('le:denied', sentence))]);
    emit('backward', new Struct(`${sentence.name}:ab`, [...sentence.args, listFromItems([sentence])]), [st('or', closed, open)], line, file);
  };
  for (const template of templates.filter((t) => t.assumable)) {
    const args = Array.from({ length: template.arity + (threaded ? 1 : 0) }, (_, i) => new Var(i === 0 && threaded ? 'Scenario' : `A${i}`));
    assume(new Struct(template.name, args), null, null);
  }
  for (const { term, line, file } of abducibles) assume(term, line, file);
  for (const { term, line, file } of denials) emit('fact', st('le:denied', term), [], line, file);
  // Whether an assumed sentence holds after all, relation by relation.
  for (const key of assumable) {
    const [name, arity] = [key.slice(0, key.lastIndexOf('/')), Number(key.slice(key.lastIndexOf('/') + 1))];
    const sentence = new Struct(name, Array.from({ length: arity }, (_, i) => new Var(`A${i}`)));
    emit('backward', st('le:holds', sentence), [sentence], null, null);
  }
  // Constraints: the relations they reach, with an answer's assumptions as
  // the only assumptions, NAME:w; a violation, and the sentence whose
  // assumption repairs it, or 'none'.
  if (constraints.length) {
    helpers.add('le:consistent');
    const world = closure(new Set([...constraints.flatMap((c) => c.goals.flatMap((g) => [...calls(g)]))]));
    const worldly = (goal, u) => {
      if (!(goal instanceof Struct)) return goal;
      if (world.has(keyOf(goal))) return new Struct(`${goal.name}:w`, [...goal.args, u]);
      return new Struct(goal.name, goal.args.map((arg) => worldly(arg, u)));
    };
    for (const clause of clauses) {
      if (!world.has(keyOf(clause.head)) || clause.head.name === ANSWER) continue;
      const u = new Var('U_');
      emit('backward', new Struct(`${clause.head.name}:w`, [...clause.head.args, u]), (clause.body ?? []).map((g) => worldly(g, u)), clause.line, clause.file, guardOf(clause));
    }
    for (const key of world) {
      if (!assumable.has(key)) continue;
      const [name, arity] = [key.slice(0, key.lastIndexOf('/')), Number(key.slice(key.lastIndexOf('/') + 1))];
      const args = Array.from({ length: arity }, (_, i) => new Var(`A${i}`)), u = new Var('U_');
      emit('backward', new Struct(`${name}:w`, [...args, u]), [st('le:member', new Struct(name, args), u)], null, null);
    }
    for (const constraint of constraints) {
      const u = new Var('U_');
      const negated = constraint.goals.find((g) => g instanceof Struct && g.name === 'not' && g.args.length === 1 && assumable.has(keyOf(g.args[0])));
      const fix = negated ? negated.args[0] : 'none';
      emit('backward', st('le:violation', constraint.scenario ?? 'none', u, fix), [...(constraint.scenario instanceof Var ? [st(SCENARIO, constraint.scenario)] : []),
        ...constraint.goals.map((g) => worldly(g, u))], constraint.line, constraint.file,
      { counter: { n: 0 }, scenario: constraint.scenario, rule: false });
    }
  }
  // Every answer gets the list of its unknowns, empty when it needs none.
  for (const clause of pending.filter((c) => c.head instanceof Struct && c.head.name === ANSWER)) {
    const final = fresh();
    if (clause.kind !== 'query') {
      const [body, u] = transform(clause.body, clause, EMPTY);
      const checked = constraints.length ? fresh() : final;
      clause.body = [...body, st('le:unknowns', u, checked), st('le:coherent', checked),
        ...(constraints.length ? [st('le:consistent', threaded ? clause.head.args[1] : 'none', checked, final)] : [])];
      helpers.add('le:coherent');
    }
    clause.head = new Struct(ANSWER, [...clause.head.args, final]);
  }
}

// A universal's check inside a negation: the variables of its assumption
// lists stand for any value there, so they become anonymous, _100000 on.
function renameApart(goal) {
  const map = new Map();
  const visit = (term) => {
    if (term instanceof Var && /^U\d+_$/.test(term.name)) {
      if (!map.has(term)) map.set(term, new Var(`_${100000 + map.size}`));
      return map.get(term);
    }
    if (term instanceof Struct) return new Struct(term.name, term.args.map(visit));
    return term;
  };
  return visit(goal);
}

function flattenGoal(goal) {
  if (goal instanceof Struct && goal.name === 'and' && goal.args.length === 2) return [...flattenGoal(goal.args[0]), ...flattenGoal(goal.args[1])];
  return [goal];
}

function isGround(term) {
  if (term instanceof Var) return false;
  if (term instanceof Struct) return term.args.every(isGround);
  return true;
}

// Explicit constructors keep quoted names, floats and reserved JS names safe.
function javascript(term) {
  if (term instanceof Var) return `vars(${JSON.stringify(term.name)})`;
  if (term instanceof Struct) return `struct(${JSON.stringify(term.name)}, ${term.args.map(javascript).join(', ')})`;
  if (typeof term === 'bigint') return `${term}n`;
  if (typeof term === 'number') return `float(${write(term)})`;
  return JSON.stringify(term);
}

// ---------------------------------------------------------------- Answers

// A value as LE writes it: names as they are, dates as YYYY-MM-DD, lists in
// brackets and a sentence through its template.
export function leValue(term, templates) {
  if (term instanceof Var) return '_';
  const booleanWords = templates.booleanWords ?? BOOLEAN_WORDS.le;
  if (typeof term === 'string') return term === EMPTY ? '[]' : quoteBooleanWord(term, booleanWords);
  if (typeof term === 'bigint' || typeof term === 'number') {
    const text = write(term);
    return templates.locale ? text.replace('.', ',') : text;
  }
  if (term instanceof Struct) {
    if (term.name === 'literal' && term.args.length === 2) {
      const [lexical, kind] = term.args;
      if (kind instanceof Struct && kind.name === 'datatype' && kind.args[0] === BOOLEAN_DATATYPE) {
        const boolean = BOOLEAN_WORDS.le.indexOf(lexical);
        if (boolean >= 0) return booleanWords[boolean];
      }
    }
    const decimal = decimalText(term);
    if (decimal !== null) return templates.locale ? decimal.replace('.', ',') : decimal;
    if (term.name === 'iri' && term.args.length === 1 && typeof term.args[0] === 'string') return leIri(term.args[0], templates.prefixes ?? {});
    // A witness reads as the phrase that introduced it, "some person", and
    // an RDF blank node as the label it has in its document, _:p.
    if (term.name === 'le:some' && term.args.length === 4) return term.args[1] ? `${term.args[0]} ${term.args[1]}` : `${term.args[0]}`;
    if (term.name === 'bnode' && term.args.length === 2 && typeof term.args[1] === 'string') return `_:${term.args[1]}`;
    if (term.name === 'date' && term.args.length === 3 && term.args.every((a) => typeof a === 'bigint')) {
      const [y, m, d] = term.args.map(String);
      return `${y.padStart(4, '0')}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
    }
    if (term.name === '.' && term.args.length === 2) {
      const items = [];
      let rest = term;
      while (rest instanceof Struct && rest.name === '.' && rest.args.length === 2) { items.push(rest.args[0]); rest = rest.args[1]; }
      if (rest === EMPTY) return `[${items.map((item) => leValue(item, templates)).join(', ')}]`;
    }
    const template = templates.find((t) => t.name === term.name && t.arity === term.args.length);
    if (template) {
      let n = 0;
      return template.parts.map((p) => p.place ? leValue(term.args[n++], templates) : p.text).join(' ');
    }
  }
  return write(term);
}

// An IRI as a prefixed name, with the longest prefix whose remainder is a
// local name, or as written.
function leIri(value, prefixes) {
  let best = null;
  for (const [name, namespace] of Object.entries(prefixes)) {
    if (!value.startsWith(namespace) || (best !== null && namespace.length <= prefixes[best].length)) continue;
    if (LOCAL_NAME.test(value.slice(namespace.length))) best = name;
  }
  return best === null ? value : `${best}:${value.slice(prefixes[best].length)}`;
}

// The answers of a query as sentences: the query's words, with each variable
// it found a value for written as that value. Keep a call's opening bracket
// attached to the function name when the query writes them together.
export function sentence(query, values, templates) {
  const words = [];
  for (let i = 0; i < query.tokens.length; i++) {
    const mark = query.marks.find((m) => m.at === i);
    const value = mark && mark.slot >= 0 ? values[mark.slot] : undefined;
    const contraction = query.contractions?.get(i);
    // An answer that leaves a variable open writes _ there, as LE does.
    if (value !== undefined) {
      if (templates.locale?.code === 'de' && value instanceof Struct && value.name === 'date' && words.at(-1)?.toLowerCase() === 'an') {
        words[words.length - 1] = 'am';
      }
      words.push(value instanceof Var ? '_' : leValue(value, templates));
      i += mark.length - 1;
    } else if (words.length && query.attached?.includes(i)) words[words.length - 1] += query.tokens[i];
    else if (contraction && !query.marks.some((m) => m.at === i + 1 && m.slot >= 0)) {
      words.push(contraction);
      i++;
    }
    else words.push(query.tokens[i]);
  }
  return joined(words);
}

export function answerHeading(query, scenario, dutch, locale = null) {
  const label = locale?.phrases.query[0] ?? (dutch ? 'vraag' : 'query');
  const withScenario = locale?.phrases.withScenario[0] ?? (dutch ? 'bij scenario' : 'with scenario');
  return `% ${label} ${query}${scenario === null ? '' : ` ${withScenario} ${scenario}`}`;
}

// The conclusions of a run: each query's answers in each scenario, as
// sentences, and any expected answers that differ from them.
export function writeLe(result, loaded) {
  const { templates, scenarios, threaded, queries, expectations, abductive, dutch, locale } = loaded.compiled;
  const wording = (key, en, nl) => locale?.phrases[key][0] ?? (dutch ? nl : en);
  const and = ` ${wording('and', 'and', 'en')} `;
  const noChange = wording('noChange', 'no change is needed', 'geen wijziging nodig');
  const differs = wording('differs', 'not as expected', 'afwijking');
  const expects = wording('expects', 'expects', 'verwacht');
  // Per scenario and query, each answer with the sets of unknowns it rests
  // on; an answer that also holds without any is definite.
  const found = new Map();
  // A negative assumption reads "it is not the case that S".
  const unknown = (term) => {
    if (term instanceof Struct && term.name === 'le:not' && term.args.length === 1) {
      return `${wording('not', NEGATION.join(' '), LN_NEGATION.join(' '))} ${unknown(term.args[0])}`;
    }
    // Without a scenario argument a sentence with no places is an atom.
    if (typeof term === 'string') return leValue(new Struct(term, []), templates);
    return leValue(threaded && term instanceof Struct ? new Struct(term.name, term.args.slice(1)) : term, templates);
  };
  for (const answer of result.answers) {
    const term = readTerm(answer);
    if (!(term instanceof Struct) || term.name !== ANSWER) continue;
    const [name, ...rest] = term.args;
    const scenario = threaded ? rest.shift() : null;
    const assumed = abductive ? listTerms(rest.pop()).map(unknown) : [];
    const query = queries.find((q) => q.name === name);
    if (!query) continue;
    const key = `${scenario}\u0000${name}`;
    if (!found.has(key)) found.set(key, new Map());
    // A flip's answer is its changes: "add: S and remove: T".
    const flip = (changes) => listTerms(changes)
      .map((c) => `${wording(c.name, c.name, { add: 'voeg toe', remove: 'verwijder' }[c.name])}: ${leValue(c.args[0], templates)}`).sort().join(and) || noChange;
    const text = query.flip ? flip(rest[0]) : sentence(query, rest, templates), answers = found.get(key);
    if (!answers.has(text)) answers.set(text, []);
    const sets = answers.get(text), set = [...new Set(assumed)].sort();
    if (!sets.some((other) => other.join('\u0000') === set.join('\u0000'))) sets.push(set);
  }
  // LE2 writes the underscores of names as spaces and repeats an answer for
  // each proof; expected answers are compared as a set, either way.
  // An expected number with decimals matches an answer's number rounded to
  // as many decimals, as LE2 compares them.
  const same = (a) => a.replaceAll('_', ' ').replace(/\s*-\s*/g, '-').replace(/\s+/g, ' ').trim();
  // Brackets and list separators can adjoin numbers. A comma inside a
  // number, including a decimal comma, is part of that number.
  const answerWords = (text) => text.split(/ |([[\]()]|,(?= |$))/).filter(Boolean);
  const matches = (want, got) => {
    const w = answerWords(want), g = answerWords(got);
    return w.length === g.length && w.every((word, i) => {
      if (word === g[i]) return true;
      const localized = (n) => locale && /^-?(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d+)?(?:e[+-]?\d+)?$/i.test(n)
        ? n.replaceAll('.', '').replace(',', '.') : n;
      const expected = localized(word), actual = localized(g[i]);
      if (expected !== word && expected === actual) return true;
      const decimals = /^-?\d+\.(\d+)$/.exec(expected);
      return decimals !== null && /^-?\d+(\.\d+)?(e[+-]?\d+)?$/.test(actual) && matchesDecimal(expected, actual, decimals[1].length);
    });
  };
  const equal = (a, b) => {
    const x = [...new Set(a.map(same))], y = [...new Set(b.map(same))];
    return x.every((w) => y.some((g) => matches(w, g))) && y.every((g) => x.some((w) => matches(w, g)));
  };
  const blocks = [];
  for (const scenario of threaded ? scenarios : [null]) {
    for (const query of queries) {
      const answers = found.get(`${scenario}\u0000${query.name}`) ?? new Map();
      const lines = [answerHeading(query.name, scenario, dutch, locale)];
      const unknowns = new Set();
      for (const [text, sets] of answers) {
        lines.push(`${text}.`);
        if (sets.some((set) => !set.length)) continue;
        const assuming = wording('assuming', 'assuming that', 'aangenomen dat');
        sets.forEach((set, i) => lines.push(`% ${i ? wording('or', 'or', 'of') + ' ' : ''}${assuming} ${set.join(and)}`));
        for (const set of sets) for (const u of set) unknowns.add(u);
      }
      if (!answers.size) lines.push(`% ${wording('noAnswers', 'no answers', 'geen antwoorden')}`);
      // An expectation without "and unknowns", or with an empty list, wants
      // answers that rest on nothing; "and any unknowns" compares the answers.
      for (const expected of expectations.filter((e) => e.scenario === scenario && e.query === query.name)) {
        if (expected.changes) {
          const sets = expected.changes.map((set) => [...set].sort().join(and) || noChange);
          if (!equal(sets, [...answers.keys()])) {
            lines.push(`% ${differs}: ${query.name} ${expects} ${wording('changes', 'changes', 'wijzigingen')} [${expected.changes.map((set) => `[${set.map((c) => JSON.stringify(c)).join(', ')}]`).join(', ')}]`);
          }
          continue;
        }
        const ok = equal(expected.answers, [...answers.keys()]) && (expected.unknowns === 'any' || equal(expected.unknowns, [...unknowns]));
        if (ok) continue;
        const quoted = (items) => `[${items.map((a) => JSON.stringify(a)).join(', ')}]`;
        const tail = expected.unknowns === 'any' ? ` ${wording('anyUnknowns', 'and any unknowns', 'en eventuele onbekenden')}`
          : expected.unknowns.length ? ` ${wording('unknowns', 'and unknowns', 'en onbekenden')} ${quoted(expected.unknowns)}` : '';
        lines.push(`% ${differs}: ${query.name} ${expects} ${wording('answers', 'answers', 'antwoorden')} ${quoted(expected.answers)}${tail}`);
      }
      blocks.push(lines.join('\n'));
    }
  }
  return blocks.length ? blocks.join('\n\n') + '\n' : `% ${wording('noQueries', 'no queries', 'geen vragen')}\n`;
}

function listTerms(term) {
  const items = [];
  while (term instanceof Struct && term.name === '.' && term.args.length === 2) { items.push(term.args[0]); term = term.args[1]; }
  return items;
}
