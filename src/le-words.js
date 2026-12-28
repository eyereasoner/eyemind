// The words of Logical English: its vocabularies, the tokens of a document,
// and the templates sentences are matched against, built-in ones included,
// in English, Dutch and the localized languages. le.js compiles documents
// with them, and le-answers.js writes answers back as sentences.

import { PRIMITIVE_KEYS } from './builtins.js';
import { CONTROL_KEYS, RESERVED_KEYS } from './program.js';
import { decimalTerm } from './le-decimal.js';
import { literalOf } from './rdf.js';
import { lazyTable, leLanguages } from './le-languages.js';
import { EyemindError, Struct, Var } from './terms.js';
import { XSD } from './namespaces.js';

const st = (name, ...args) => new Struct(name, args);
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
// The built-in and the standard templates of each language, by its code.
const LANGUAGE_TEMPLATES = lazyTable(['en', 'nl', ...Object.keys(leLanguages)], (code) => code in leLanguages ? localizedTemplates(leLanguages[code])
  : { standard: standardTemplates(code === 'nl'), builtins: builtins(code === 'nl') });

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
    articles: () => [...leLanguages.de.definite, ...leLanguages.de.articles],
  },
  nl: {
    prefixes: new Set(['aan', 'af', 'bij', 'door', 'in', 'mee', 'na', 'om', 'op', 'terug', 'toe', 'uit', 'vast', 'weg', 'samen']),
    articles: () => ['de', 'het', 'een', 'enig', 'enige', 'elk', 'elke', 'welk', 'welke'],
  },
};
function verbFinalMatches(words) {
  const { prefixes } = words, articles = new Set(words.articles());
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
// A template's parts after "dat" or "dass", where Dutch and German put the
// verb last: "dat de auto groen is", "dass das Auto den Preis ausschließt".
function subordinate(parts, code) {
  if (!VERB_FINAL[code] || !parts[0]?.place || !parts[1]?.word || parts.length < 3) return parts;
  const [subject, verb, ...rest] = parts, last = rest.at(-1);
  return VERB_FINAL[code].prefixes.has(last.word) ? [subject, ...rest.slice(0, -1), { ...verb, text: last.text + verb.text }] : [subject, ...rest, verb];
}
const VERB_FINAL_MATCHES = lazyTable(Object.keys(VERB_FINAL), (code) => verbFinalMatches(VERB_FINAL[code]));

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

export {
  ADDRESS, ADMISSIBLE, AGGREGATES, ANSWER, BOOLEAN_DATATYPE, BOOLEAN_VALUES, BOOLEAN_WORDS, COMPARISONS, DATE,
  DEFINITE, FUNCTION_ALIASES, GROUPS, INFLECTED, INLINE_NEGATION, INTRODUCING, LANGUAGE_TEMPLATES, LN_AGGREGATES,
  LN_DEFINITE, LN_GROUPS, LN_INTRODUCING, LN_NEGATION, LN_PREFIXES_SECTION, LN_PRONOUNS, LOCAL_NAME, NEGATION,
  OPERATORS, PAYLOAD_TRIPLE, PREFIXES_SECTION, PRONOUNS, RESERVED, SCENARIO, VERB_FINAL_MATCHES, balanced,
  bracketedName, depths, findWords, indexOfWords, isWord, joined, languageError, lower, matches, phrase,
  quoteBooleanWord, readTemplate, st, startsWith, subordinate, templateName, tokenize, wordsAt,
};
