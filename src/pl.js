// Prolog (.pl): a pure subset of Prolog with set semantics, compiled to
// Logic Script. PL-SPEC.md says what eyemind reads and what each part
// compiles to.
//
// A program is read whole before anything runs. Its statements are facts,
// rules, requests (?-) and table directives. A rule whose body binds every
// variable of its head runs forward. The others, unit clauses and the rules
// of tabled predicates are demand-driven: they run backward, as a search
// does, unless they are recursive; then they run forward too, each gated by
// the demand facts its callers derive, so that every call is answered once
// (the magic-set transformation), as a table would answer it.
import { EMPTY, EyemindError, Struct, Var, conjunction, listFromItems } from './terms.js';
import { CONTROL_KEYS, Program, RESERVED_KEYS, Source } from './program.js';
import { PRIMITIVE_KEYS } from './builtins.js';
import { loadText } from './lang.js';
import { readTerm } from './reader.js';
import { floatText } from './writer.js';

// LS's own keys: a Prolog predicate of one of these names and arities is
// renamed with a leading $, so that it stays an ordinary predicate.
const LS_KEYS = new Set([...PRIMITIVE_KEYS, ...CONTROL_KEYS, ...RESERVED_KEYS]);

// The name of a Prolog string term, whose one argument is its text as an atom.
const STRING = '$string';

// LS reads compounds of these names and arities as rules wherever they
// occur; a Prolog term of one of them has a leading $ in LS.
const TEMPLATES = new Set(['implies/2', 'implied_by/2', 'forward/2', 'backward/2']);
const escape = (name, arity) => TEMPLATES.has(`${name}/${arity}`) ? `$${name}` : name;
const unescape = (name, arity) => name.startsWith('$') && TEMPLATES.has(`${name.slice(1)}/${arity}`) ? name.slice(1) : name;

// ---------------------------------------------------------------- Reading

// Punctuation and operator symbols, longest first so the longest matches.
const SYMBOLS = ['-->', '=\\=', '=:=', '@=<', '@>=', '=..', ':-', '?-', '\\+', '\\=', '=<', '>=', '@<', '@>', '//', '**', '<<', '>>',
  '->', '\\/', '/\\', '(', ')', '[', ']', '{', '}', '|', ',', ';', '+', '-', '*', '/', '^', '\\', '=', '<', '>'];

// Infix operators: priority and type, after ISO 6.3.4.4. xor, is, div, rem
// and mod are names that act as operators.
const INFIX = new Map([
  [':-', [1200, 'xfx']], ['-->', [1200, 'xfx']], [';', [1100, 'xfy']], ['->', [1050, 'xfy']], [',', [1000, 'xfy']],
  ...['=', '\\=', 'is', '<', '=<', '>', '>=', '=:=', '=\\=', '@<', '@=<', '@>', '@>=', '=..'].map((op) => [op, [700, 'xfx']]),
  ...['+', '-', '\\/', '/\\', 'xor'].map((op) => [op, [500, 'yfx']]),
  ...['*', '/', '//', 'div', 'rem', 'mod', '<<', '>>'].map((op) => [op, [400, 'yfx']]),
  ['**', [200, 'xfx']], ['^', [200, 'xfy']],
]);
const INFIX_NAMES = new Set(['is', 'xor', 'div', 'rem', 'mod']);
const PREFIX = new Map([[':-', [1200, 'fx']], ['?-', [1200, 'fx']], ['table', [1150, 'fx']], ['\\+', [900, 'fy']],
  ['-', [200, 'fy']], ['+', [200, 'fy']], ['\\', [200, 'fy']]]);

// The goal-level operators. A term they build is a goal, never data.
const COMPARISONS = new Set(['=', '\\=', 'is', '<', '=<', '>', '>=', '=:=', '=\\=', '@<', '@=<', '@>', '@>=', '=..']);
const GOAL_SYNTAX = new WeakSet();

const ESCAPES = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', '\\': '\\', "'": "'", '"': '"' };

class Reader {
  constructor(text, file) {
    this.text = text;
    this.file = file;
    this.at = 0;
    this.line = 1;
  }

  error(message, line = this.line) {
    throw new EyemindError(`${this.file}: line ${line}: Prolog: ${message}`);
  }

  // The tokens of the whole text. A statement ends with an end token, the
  // full stop followed by layout, a comment or the end of the text.
  tokens() {
    const tokens = [];
    for (;;) {
      const layout = this.layout();
      if (this.at >= this.text.length) return tokens;
      const token = this.token();
      token.layout = layout;
      tokens.push(token);
    }
  }

  // Skip layout and comments; whether there was any.
  layout() {
    const start = this.at;
    for (;;) {
      const ch = this.text[this.at];
      if (ch === undefined) break;
      if (/\s/u.test(ch)) {
        if (ch === '\n') this.line++;
        this.at++;
      } else if (ch === '%') {
        while (this.at < this.text.length && this.text[this.at] !== '\n') this.at++;
      } else if (ch === '/' && this.text[this.at + 1] === '*') {
        const line = this.line, end = this.text.indexOf('*/', this.at + 2);
        if (end < 0) this.error('a block comment is not closed with */', line);
        for (let i = this.at; i < end; i++) if (this.text[i] === '\n') this.line++;
        this.at = end + 2;
      } else {
        break;
      }
    }
    return this.at > start;
  }

  token() {
    const text = this.text, start = this.at, line = this.line, ch = text[start];
    if (/[a-z]/.test(ch)) {
      while (/[A-Za-z0-9_]/.test(text[this.at] ?? '')) this.at++;
      return { kind: 'name', text: text.slice(start, this.at), line };
    }
    if (/[A-Z_]/.test(ch)) {
      while (/[A-Za-z0-9_]/.test(text[this.at] ?? '')) this.at++;
      return { kind: 'var', text: text.slice(start, this.at), line };
    }
    if (/[0-9]/.test(ch)) return this.number(line);
    if (ch === "'") return { kind: 'qname', text: this.quoted("'"), line };
    if (ch === '"') return { kind: 'string', text: this.quoted('"'), line };
    if (ch === '.') {
      const next = text[start + 1];
      if (next === undefined || /\s/u.test(next) || next === '%' || (next === '/' && text[start + 2] === '*')) {
        this.at++;
        return { kind: 'end', text: '.', line };
      }
    }
    const symbol = SYMBOLS.find((s) => text.startsWith(s, start));
    if (symbol) {
      this.at += symbol.length;
      return { kind: 'sym', text: symbol, line };
    }
    if (ch === '.') this.error('a full stop ends a statement only before layout or a comment');
    const why = { '!': ': cut is not supported', '~': ': witnesses have no source syntax' }[ch] ?? '; quote names that use other characters';
    this.error(`unexpected character '${String.fromCodePoint(text.codePointAt(start))}'${why}`);
  }

  number(line) {
    const text = this.text, start = this.at;
    if (text[start] === '0' && /['xob]/.test(text[start + 1] ?? '')) this.error('only decimal numbers are supported');
    while (/[0-9]/.test(text[this.at] ?? '')) this.at++;
    let real = false;
    if (text[this.at] === '.' && /[0-9]/.test(text[this.at + 1] ?? '')) {
      real = true;
      this.at++;
      while (/[0-9]/.test(text[this.at] ?? '')) this.at++;
    }
    if (/[eE]/.test(text[this.at] ?? '')) {
      const mark = this.at;
      this.at++;
      if (/[+-]/.test(text[this.at] ?? '')) this.at++;
      if (!/[0-9]/.test(text[this.at] ?? '')) this.error(`the exponent of ${text.slice(start, this.at)} has no digits`);
      while (/[0-9]/.test(text[this.at] ?? '')) this.at++;
      real = mark > start;
    }
    if (text[this.at] === '_' && /[0-9]/.test(text[this.at + 1] ?? '')) this.error('digit groups are not supported in numbers');
    const spelled = text.slice(start, this.at);
    if (!real) return { kind: 'int', text: spelled, value: BigInt(spelled), line };
    const value = Number(spelled);
    if (!Number.isFinite(value)) this.error(`${spelled} is too large for a real`);
    return { kind: 'float', text: spelled, value: value === 0 ? 0 : value, line };
  }

  // The text of a quoted atom or string, whose delimiter is doubled inside.
  quoted(delimiter) {
    const text = this.text, line = this.line;
    let out = '';
    this.at++;
    for (;;) {
      if (this.at >= text.length) this.error(`a quoted ${delimiter === '"' ? 'string' : 'atom'} is not closed`, line);
      const ch = text[this.at];
      if (ch === delimiter) {
        if (text[this.at + 1] === delimiter) {
          out += delimiter;
          this.at += 2;
          continue;
        }
        this.at++;
        return out;
      }
      if (ch === '\\') {
        out += this.escape();
        continue;
      }
      if (ch === '\n') this.line++;
      out += ch;
      this.at++;
    }
  }

  escape() {
    const text = this.text, letter = text[this.at + 1];
    if (letter in ESCAPES) {
      this.at += 2;
      return ESCAPES[letter];
    }
    const hex = (count) => {
      const digits = text.slice(this.at + 2, this.at + 2 + count);
      if (!new RegExp(`^[0-9A-Fa-f]{${count}}$`).test(digits)) this.error(`\\${letter} needs ${count} hexadecimal digits`);
      this.at += 2 + count;
      return parseInt(digits, 16);
    };
    if (letter === 'u' || letter === 'U') {
      let code = hex(letter === 'u' ? 4 : 8);
      if (code >= 0xd800 && code <= 0xdbff && letter === 'u') {
        if (text[this.at] !== '\\' || text[this.at + 1] !== 'u') this.error('a high surrogate escape needs a low surrogate escape after it');
        const low = hex(4);
        if (low < 0xdc00 || low > 0xdfff) this.error('a high surrogate escape needs a low surrogate escape after it');
        code = 0x10000 + ((code - 0xd800) << 10) + (low - 0xdc00);
      } else if ((code >= 0xd800 && code <= 0xdfff) || code > 0x10ffff) {
        this.error(`\\${letter} does not escape a Unicode scalar value`);
      }
      return String.fromCodePoint(code);
    }
    this.error(`\\${letter ?? ''} is not an escape`);
  }
}

// Statements as terms, read by operator precedence.
class Parser {
  constructor(tokens, file, internal = false) {
    this.internal = internal;
    this.tokens = tokens;
    this.file = file;
    this.at = 0;
  }

  error(message, token = this.peek()) {
    throw new EyemindError(`${this.file}: line ${token?.line ?? this.tokens.at(-1)?.line ?? 1}: Prolog: ${message}`);
  }

  peek() {
    return this.tokens[this.at];
  }

  next() {
    const token = this.tokens[this.at++];
    if (!token) this.error('the last statement is not ended with a full stop', this.tokens.at(-1));
    return token;
  }

  expect(text) {
    const token = this.next();
    if (token.kind !== 'sym' || token.text !== text) this.error(`expected ${text}, not ${describe(token)}`, token);
  }

  // The next statement: its term, its line and its variable names.
  statement() {
    if (this.at >= this.tokens.length) return null;
    this.names = new Map();
    this.anonymous = 0;
    const first = this.peek();
    if (first.kind === 'sym' && first.text === ':-') {
      const directive = this.tokens[this.at + 1];
      if (directive?.kind === 'name' && directive.text !== 'table') {
        this.error(`only table directives are supported, not :- ${directive.text}`, directive);
      }
    }
    const { term } = this.parse(1200);
    const end = this.next();
    if (end.kind !== 'end') this.error(`expected the end of the statement, not ${describe(end)}`, end);
    return { term, line: first.line, anonymous: this.anonymous };
  }

  variable(name) {
    if (name === '_') return new Var(`_${this.anonymous++}`);
    // LS reads _ followed by digits as anonymous; such a Prolog name is shared.
    const own = /^_\d+$/.test(name) ? `${name}'` : name;
    if (!this.names.has(own)) this.names.set(own, new Var(own));
    return this.names.get(own);
  }

  // Whether a token can begin a term, so that a prefix operator before it
  // applies to it.
  startsTerm(token) {
    if (!token) return false;
    if (['int', 'float', 'string', 'var', 'name', 'qname'].includes(token.kind)) return !(token.kind === 'name' && INFIX_NAMES.has(token.text));
    return token.kind === 'sym' && (token.text === '(' || token.text === '[' || PREFIX.has(token.text));
  }

  primary(max) {
    const token = this.next();
    if (token.kind === 'int' || token.kind === 'float') return { term: token.value, prec: 0, literal: true };
    if (token.kind === 'string') return { term: new Struct(STRING, [token.text]), prec: 0 };
    if (token.kind === 'var') return { term: this.variable(token.text), prec: 0 };
    if (token.kind === 'sym' && token.text === '(') {
      const inner = this.parse(1200);
      this.expect(')');
      return { term: inner.term, prec: 0 };
    }
    if (token.kind === 'sym' && token.text === '[') return { term: this.list(), prec: 0 };
    // A curly term is a goal of a DCG body.
    if (token.kind === 'sym' && token.text === '{') {
      const inner = this.parse(1200);
      this.expect('}');
      const term = new Struct('{}', [inner.term]);
      GOAL_SYNTAX.add(term);
      return { term, prec: 0 };
    }
    if (token.kind === 'name' || token.kind === 'qname' || (token.kind === 'sym' && PREFIX.has(token.text))) {
      const after = this.peek();
      if (after?.kind === 'sym' && after.text === '(' && !after.layout) {
        if (token.text.startsWith('$') && !this.internal) this.error(`compound names beginning with $ are reserved, as in ${token.text}`, token);
        this.next();
        const args = [this.parse(999).term];
        while (this.peek()?.kind === 'sym' && this.peek().text === ',') {
          this.next();
          args.push(this.parse(999).term);
        }
        this.expect(')');
        return { term: new Struct(escape(token.text, args.length), args), prec: 0 };
      }
      if (token.kind !== 'qname' && PREFIX.has(token.text) && this.startsTerm(after)) return this.prefix(token, max);
      return { term: token.text, prec: 0 };
    }
    this.error(`unexpected ${describe(token)}`, token);
  }

  prefix(token, max) {
    // A minus before a number is a negative number, a term of priority 0.
    const after = this.peek();
    if (token.text === '-' && (after.kind === 'int' || after.kind === 'float')) {
      const number = this.parse(Math.min(max, 200));
      if (number.literal) return { term: number.term === 0 ? 0 : -number.term, prec: 0, literal: true };
      return { term: new Struct('-', [number.term]), prec: 200 };
    }
    const [priority, type] = PREFIX.get(token.text);
    if (priority > max) this.error(`${token.text} needs parentheses here`, token);
    const operand = this.parse(type === 'fy' ? priority : priority - 1);
    // A minus before a number literal makes a negative number.
    if (token.text === '-' && operand.literal) return { term: operand.term === 0 ? 0 : -operand.term, prec: 0, literal: true };
    const term = new Struct(token.text, [operand.term]);
    if (token.text !== '-' && token.text !== '+' && token.text !== '\\') GOAL_SYNTAX.add(term);
    return { term, prec: priority };
  }

  parse(max) {
    let { term, prec, literal } = this.primary(max);
    for (;;) {
      const token = this.peek();
      const op = token && ((token.kind === 'sym' && INFIX.has(token.text)) || (token.kind === 'name' && INFIX_NAMES.has(token.text))) ? token.text : null;
      if (op === null) break;
      const [priority, type] = INFIX.get(op);
      if (priority > max) break;
      if (prec > (type === 'yfx' ? priority : priority - 1)) this.error(`${op} needs parentheses around its left operand here`, token);
      this.next();
      const right = this.parse(type === 'xfy' ? priority : priority - 1);
      term = new Struct(op, [term, right.term]);
      if (COMPARISONS.has(op) || op === ':-' || op === '-->' || op === ';' || op === '->') GOAL_SYNTAX.add(term);
      prec = priority;
      literal = false;
    }
    return { term, prec, literal };
  }

  list() {
    if (this.peek()?.kind === 'sym' && this.peek().text === ']') {
      this.next();
      return EMPTY;
    }
    const items = [this.parse(999).term];
    let tail = EMPTY;
    for (;;) {
      const token = this.next();
      if (token.kind === 'sym' && token.text === ',') items.push(this.parse(999).term);
      else if (token.kind === 'sym' && token.text === '|') {
        tail = this.parse(999).term;
        this.expect(']');
        break;
      } else if (token.kind === 'sym' && token.text === ']') break;
      else this.error(`expected , | or ] in a list, not ${describe(token)}`, token);
    }
    return listFromItems(items, tail);
  }
}

function describe(token) {
  if (token.kind === 'end') return 'the end of the statement';
  return token.kind === 'string' ? `"${token.text}"` : token.kind === 'qname' ? `'${token.text}'` : token.text;
}

// ---------------------------------------------------------------- Terms

const isAnonymous = (v) => /^_\d+$/.test(v.name);

function varsOf(term, out = new Map()) {
  if (term instanceof Var) out.set(term.name, term);
  else if (term instanceof Struct) for (const arg of term.args) varsOf(arg, out);
  return out;
}

const varNames = (term) => [...varsOf(term).keys()];
const boundIn = (term, bound) => varNames(term).every((name) => bound.has(name));

function rename(term, names) {
  if (term instanceof Var) return names.get(term.name) ?? term;
  if (term instanceof Struct) return new Struct(term.name, term.args.map((arg) => rename(arg, names)));
  return term;
}

// ---------------------------------------------------------------- Arithmetic

// Evaluable functors whose value LS computes the same way, by name/arity.
const DIRECT = new Map([['+/2', 'add'], ['-/2', 'sub'], ['*/2', 'mul'], ['//2', 'div'], ['-/1', 'neg'], ['+/1', 'pos'],
  ['abs/1', 'abs'], ['min/2', 'min'], ['max/2', 'max'], ['sqrt/1', 'sqrt'], ['exp/1', 'exp'], ['log/1', 'log'],
  ['sin/1', 'sin'], ['cos/1', 'cos'], ['tan/1', 'tan'], ['asin/1', 'asin'], ['acos/1', 'acos'], ['atan/1', 'atan'],
  ['float/1', 'float'], ['gcd/2', 'gcd'], ['xor/2', 'xor'], ['/\\/2', 'and'], ['\\//2', 'or'],
  ['\\/1', 'not'], ['<</2', 'shl'], ['>>/2', 'shr']]);
// Evaluable functors that a helper computes from the values of their
// arguments, checking their types as ISO does.
const CHECKED = new Map([['///2', '$pl:intdiv'], ['rem/2', '$pl:rem'], ['div/2', '$pl:floordiv'], ['mod/2', '$pl:mod'],
  ['^/2', '$pl:power'], ['**/2', '$pl:real_power'], ['atan2/2', '$pl:atan2'], ['sign/1', '$pl:sign'], ['floor/1', '$pl:floor'], ['ceiling/1', '$pl:ceiling'],
  ['round/1', '$pl:round'], ['truncate/1', '$pl:truncate'], ['float_integer_part/1', '$pl:integer_part'],
  ['float_fractional_part/1', '$pl:fractional_part']]);
const CONSTANTS = new Set(['pi', 'e']);

const lsCall = (name, ...args) => new Struct(name, args);
const direct = (fn, args) => lsCall(fn, ...args);

// The helper rules, in LS, keyed by the helper they define; requires names
// the helpers each needs.
const HELPERS = {
  '$pl:int': `implied_by(struct('$pl:int', X), once(or(is_int(X), raise_error('Prolog: this arithmetic operation requires integers'))))`,
  '$pl:real': `implied_by(struct('$pl:real', X), once(or(is_float(X), raise_error('Prolog: this arithmetic operation requires a real; write float(X) for an integer X'))))`,
  // // truncates toward zero, where floordiv rounds down.
  '$pl:intdiv': `implied_by(struct('$pl:intdiv', A, B, Q), [struct('$pl:int', A), struct('$pl:int', B), is(F, floordiv(A, B)), once(or([ne(mod(A, B), 0), lt(F, 0), is(Q, add(F, 1))], unify(Q, F)))])`,
  '$pl:rem': `implied_by(struct('$pl:rem', A, B, R), [struct('$pl:intdiv', A, B, Q), is(R, sub(A, mul(B, Q)))])`,
  '$pl:floordiv': `implied_by(struct('$pl:floordiv', A, B, Q), [struct('$pl:int', A), struct('$pl:int', B), is(Q, floordiv(A, B))])`,
  '$pl:mod': `implied_by(struct('$pl:mod', A, B, M), [struct('$pl:int', A), struct('$pl:int', B), is(M, mod(A, B))])`,
  // An integer to a negative integer power is an integer only for the bases
  // 1 and -1 (ISO Corrigendum 3).
  '$pl:power': `implied_by(struct('$pl:power', A, B, R), once(or([is_int(A), is_int(B), lt(B, 0), struct('$pl:negative_power', A, B, R)], [is_int(A), is_int(B), is(R, pow(A, B))], struct('$pl:real_pow', A, B, R))))
implied_by(struct('$pl:negative_power', A, B, R), once(or([eq(A, 1), unify(R, 1)], [eq(A, -1), eq(mod(B, 2), 0), unify(R, 1)], [eq(A, -1), unify(R, -1)], [eq(A, 0), raise_error('Prolog: zero to a negative power')], raise_error('Prolog: an integer to a negative integer power needs a real base, as in 2.0 ^ -1'))))`,
  // A real power: a negative base needs an integer exponent, whose parity
  // gives the sign exactly, and a nonzero power must not underflow to zero.
  '$pl:real_power': `implied_by(struct('$pl:real_power', A, B, R), [once(or(not([lt(A, 0), is_float(B)]), raise_error('Prolog: a negative base of ** needs an integer exponent'))), struct('$pl:real_pow', float(A), B, R)])`,
  '$pl:real_pow': `implied_by(struct('$pl:real_pow', A, B, R), [once(or([lt(A, 0), is_int(B), is(M, pow(abs(float(A)), B)), once(or([eq(mod(B, 2), 0), unify(R, M)], is(R, neg(M))))], is(R, pow(float(A), B)))), once(or(eq(A, 0), ne(R, 0), raise_error('Prolog: the power underflows to zero')))])`,
  '$pl:atan2': `implied_by(struct('$pl:atan2', Y, X, R), [once(or(ne(Y, 0), ne(X, 0), raise_error('Prolog: atan2 is undefined when both arguments are zero'))), is(R, atan2(Y, X))])`,
  // ISO reads a number after leading layout.
  '$pl:number_chars': `implied_by(struct('$pl:number_chars', N, L), [once(or([is_ground(L), struct('$pl:layout', L, M)], unify(M, L))), number_chars(N, M)])
implied_by(struct('$pl:layout', L, R), once(or([unify(L, [C, ...T]), or(unify(C, ' '), unify(C, '\\n'), unify(C, '\\t'), unify(C, '\\r')), struct('$pl:layout', T, R)], unify(R, L))))`,
  '$pl:sign': `implied_by(struct('$pl:sign', X, S), once(or([is_int(X), gt(X, 0), unify(S, 1)], [is_int(X), lt(X, 0), unify(S, -1)], [is_int(X), unify(S, 0)], [gt(X, 0), unify(S, float(1.0))], [lt(X, 0), unify(S, float(-1.0))], unify(S, float(0.0)))))`,
  '$pl:floor': `implied_by(struct('$pl:floor', X, R), [struct('$pl:real', X), is(R, floor(X))])`,
  '$pl:ceiling': `implied_by(struct('$pl:ceiling', X, R), [struct('$pl:real', X), is(R, ceil(X))])`,
  '$pl:truncate': `implied_by(struct('$pl:truncate', X, R), [struct('$pl:real', X), is(R, trunc(X))])`,
  // ISO rounds halfway cases toward positive infinity; doubling a real is
  // exact, and comparisons across integers and reals are exact too.
  '$pl:round': `implied_by(struct('$pl:round', X, R), [struct('$pl:real', X), is(F, floor(X)), once(or([ge(mul(2, X), add(mul(2, F), 1)), is(R, add(F, 1))], unify(R, F)))])`,
  '$pl:integer_part': `implied_by(struct('$pl:integer_part', X, R), [struct('$pl:real', X), is(R, float(trunc(X)))])`,
  '$pl:fractional_part': `implied_by(struct('$pl:fractional_part', X, R), [struct('$pl:real', X), is(R, sub(X, float(trunc(X))))])`,
  // Lexicographic comparison of two atoms or two strings.
  '$pl:lex': `implied_by(struct('$pl:lex', A, B, O), [once(or([is_atom(A), is_atom(B)], [is_compound(A), is_compound(B), unify(A, struct('${STRING}', _)), unify(B, struct('${STRING}', _))], raise_error('Prolog: @<, @=<, @> and @>= compare two atoms or two strings'))), compare(O, A, B)])`,
  // Keep the LS encodings of strings and rule templates out of Prolog's term lists.
  '$pl:univ': `implied_by(struct('$pl:univ', T, L), [
  is_nonvar(T),
  once(or([unify(T, struct('${STRING}', _)), unify(R, [T])],
    [univ(T, Raw), once(or([unify(Raw, [F, A, B]), struct('$pl:functor_name', Name, F), unify(R, [Name, A, B])], unify(R, Raw)))])),
  unify(L, R)
])
implied_by(struct('$pl:univ', T, L), [
  is_var(T), univ(Raw, L),
  once(or([unify(L, [Name, A, ...Args]),
    once(or([atom_concat('$', _, Name), raise_error('Prolog: compound names beginning with $ are reserved')],
      [unify(Args, [B]), struct('$pl:functor_name', Name, F), univ(R, [F, A, B])], unify(R, Raw)))], unify(R, Raw))),
  unify(T, R)
])
${[...TEMPLATES].map((key) => {
    const name = key.split('/')[0];
    return `fact(struct('$pl:functor_name', '${name}', '$${name}'))`;
  }).join('\n')}`,
  '$pl:text': `implied_by(struct('$pl:text', S, A), once(or([is_compound(S), unify(S, struct('${STRING}', A))], raise_error('Prolog: this predicate requires a string'))))`,
  '$pl:string_codes': `implied_by(struct('$pl:string_codes', S, L), [is_nonvar(S), struct('$pl:text', S, A), atom_codes(A, L)])
implied_by(struct('$pl:string_codes', S, L), [is_var(S), atom_codes(A, L), unify(S, struct('${STRING}', A))])`,
  '$pl:string_concat': `implied_by(struct('$pl:string_concat', A, B, C), [struct('$pl:text', A, X), struct('$pl:text', B, Y), atom_concat(X, Y, Z), unify(C, struct('${STRING}', Z))])`,
  '$pl:string_length': `implied_by(struct('$pl:string_length', S, N), [struct('$pl:text', S, A), atom_length(A, N)])`,
  '$pl:contains_text': `implied_by(struct('$pl:contains_text', T, P), [struct('$pl:text', T, X), struct('$pl:text', P, Y), atom_lower(X, LX), atom_lower(Y, LY), once([atom_concat(_, R, LX), atom_concat(LY, _, R)])])`,
  // Aggregation over distinct tuples: findall_sorted puts equal tuples
  // next to each other.
  '$pl:distinct': `implied_by(struct('$pl:distinct', [], []), 'true')
implied_by(struct('$pl:distinct', [X], [X]), 'true')
implied_by(struct('$pl:distinct', [X, Y, ...T], R), [identical(X, Y), struct('$pl:distinct', [Y, ...T], R)])
implied_by(struct('$pl:distinct', [X, Y, ...T], [X, ...R]), [not_identical(X, Y), struct('$pl:distinct', [Y, ...T], R)])`,
  '$pl:count': `implied_by(struct('$pl:count', L, N), struct('$pl:count', L, 0, N))
implied_by(struct('$pl:count', [], N, N), 'true')
implied_by(struct('$pl:count', [_, ...T], A, N), [is(B, add(A, 1)), struct('$pl:count', T, B, N)])`,
  '$pl:sum': `implied_by(struct('$pl:sum', L, S), struct('$pl:sum', L, 0, S))
implied_by(struct('$pl:sum', [], S, S), 'true')
implied_by(struct('$pl:sum', [[_, V], ...T], A, S), [struct('$pl:eval', V, X), is(B, add(A, X)), struct('$pl:sum', T, B, S)])`,
  '$pl:min': `implied_by(struct('$pl:min', [[_, V], ...T], M), [struct('$pl:eval', V, X), struct('$pl:min', T, X, M)])
implied_by(struct('$pl:min', [], M, M), 'true')
implied_by(struct('$pl:min', [[_, V], ...T], A, M), [struct('$pl:eval', V, X), is(B, min(A, X)), struct('$pl:min', T, B, M)])`,
  '$pl:max': `implied_by(struct('$pl:max', [[_, V], ...T], M), [struct('$pl:eval', V, X), struct('$pl:max', T, X, M)])
implied_by(struct('$pl:max', [], M, M), 'true')
implied_by(struct('$pl:max', [[_, V], ...T], A, M), [struct('$pl:eval', V, X), is(B, max(A, X)), struct('$pl:max', T, B, M)])`,
  '$pl:items': `implied_by(struct('$pl:items', [], []), 'true')
implied_by(struct('$pl:items', [[_, I], ...T], [I, ...R]), struct('$pl:items', T, R))`,
  // The library built-ins. A list's length is counted, or a list of that
  // many fresh variables is made.
  '$pl:length': `implied_by(struct('$pl:length', L, N), [is_nonvar(L), once(or(is_var(N), is_int(N), raise_error('Prolog: length/2 needs an integer length'))), struct('$pl:count_list', L, 0, N)])
implied_by(struct('$pl:length', L, N), [is_var(L), once(or([is_int(N), ge(N, 0)], raise_error('Prolog: length/2 needs a list or a nonnegative integer length'))), struct('$pl:make_list', N, L)])
implied_by(struct('$pl:count_list', [], N, N), 'true')
implied_by(struct('$pl:count_list', [_, ...T], A, N), [once(or(is_var(N), lt(A, N))), is(B, add(A, 1)), struct('$pl:count_list', T, B, N)])
implied_by(struct('$pl:make_list', 0, []), 'true')
implied_by(struct('$pl:make_list', N, [_, ...T]), [gt(N, 0), is(M, sub(N, 1)), struct('$pl:make_list', M, T)])`,
  '$pl:atom': `implied_by(struct('$pl:atom', A), once(or(is_atom(A), raise_error('Prolog: this predicate requires an atom'))))`,
  '$pl:atom_length': `implied_by(struct('$pl:atom_length', A, N), [struct('$pl:atom', A), atom_length(A, N)])`,
  '$pl:sub_atom': `implied_by(struct('$pl:sub_atom', A, B, L, F, S), [struct('$pl:atom', A), atom_concat(X, R, A), atom_concat(S, Y, R), atom_length(X, B), atom_length(S, L), atom_length(Y, F)])`,
  '$pl:upcase_atom': `implied_by(struct('$pl:upcase_atom', A, U), [struct('$pl:atom', A), atom_upper(A, U)])`,
  '$pl:downcase_atom': `implied_by(struct('$pl:downcase_atom', A, D), [struct('$pl:atom', A), atom_lower(A, D)])`,
  '$pl:atom_number': `implied_by(struct('$pl:atom_number', A, N), [is_nonvar(A), struct('$pl:atom', A), atom_chars(A, C), struct('$pl:number_chars', N, C)])
implied_by(struct('$pl:atom_number', A, N), [is_var(A), once(or(is_number(N), raise_error('Prolog: atom_number/2 needs an atom or a number'))), number_chars(N, C), atom_chars(A, C)])`,
  '$pl:number_codes': `implied_by(struct('$pl:number_codes', N, L), [is_nonvar(N), number_chars(N, C), atom_chars(A, C), atom_codes(A, L)])
implied_by(struct('$pl:number_codes', N, L), [is_var(N), atom_codes(A, L), atom_chars(A, C), struct('$pl:number_chars', N, C)])`,
  '$pl:char_code': `implied_by(struct('$pl:char_code', C, X), [once(or([is_atom(C), atom_length(C, 1)], [is_var(C), is_int(X)], raise_error('Prolog: char_code/2 needs a one-character atom or a code'))), atom_codes(C, [X])])`,
  '$pl:succ': `implied_by(struct('$pl:succ', X, Y), [is_nonvar(X), once(or([is_int(X), ge(X, 0)], raise_error('Prolog: succ/2 needs nonnegative integers'))), is(Z, add(X, 1)), unify(Y, Z)])
implied_by(struct('$pl:succ', X, Y), [is_var(X), once(or([is_int(Y), ge(Y, 0)], raise_error('Prolog: succ/2 needs nonnegative integers'))), gt(Y, 0), is(X, sub(Y, 1))])`,
  // Sorting is in LS's standard order, as aggregates are, over a ground list.
  '$pl:sortable': `implied_by(struct('$pl:sortable', L), once(or([is_ground(L), struct('$pl:proper', L)], raise_error('Prolog: sorting needs a ground list'))))
implied_by(struct('$pl:proper', []), 'true')
implied_by(struct('$pl:proper', [_, ...T]), struct('$pl:proper', T))
implied_by(struct('$pl:member', X, [X, ..._]), 'true')
implied_by(struct('$pl:member', X, [_, ...T]), struct('$pl:member', X, T))`,
  '$pl:msort': `implied_by(struct('$pl:msort', L, S), [struct('$pl:sortable', L), findall_sorted(X, struct('$pl:member', X, L), R), unify(S, R)])`,
  '$pl:sort': `implied_by(struct('$pl:sort', L, S), [struct('$pl:msort', L, M), struct('$pl:distinct', M, R), unify(S, R)])`,
  // keysort/2 is stable: equal keys keep their order in the list.
  '$pl:keysort': `implied_by(struct('$pl:keysort', L, S), [struct('$pl:sortable', L), findall_sorted([K, I, P], [struct('$pl:indexed', L, 0, I, P), once(or(unify(P, struct('-', K, _)), raise_error('Prolog: keysort/2 sorts pairs Key-Value')))], R), struct('$pl:thirds', R, T), unify(S, T)])
implied_by(struct('$pl:indexed', [X, ..._], I, I, X), 'true')
implied_by(struct('$pl:indexed', [_, ...T], A, I, X), [is(B, add(A, 1)), struct('$pl:indexed', T, B, I, X)])
implied_by(struct('$pl:thirds', [], []), 'true')
implied_by(struct('$pl:thirds', [[_, _, P], ...T], [P, ...R]), struct('$pl:thirds', T, R))`,
};

const REQUIRES = {
  '$pl:intdiv': ['$pl:int'], '$pl:rem': ['$pl:intdiv'], '$pl:floordiv': ['$pl:int'], '$pl:mod': ['$pl:int'],
  '$pl:floor': ['$pl:real'], '$pl:ceiling': ['$pl:real'], '$pl:truncate': ['$pl:real'], '$pl:round': ['$pl:real'],
  '$pl:integer_part': ['$pl:real'], '$pl:power': ['$pl:real_pow'], '$pl:real_power': ['$pl:real_pow'], '$pl:fractional_part': ['$pl:real'], '$pl:string_codes': ['$pl:text'],
  '$pl:string_concat': ['$pl:text'], '$pl:string_length': ['$pl:text'], '$pl:contains_text': ['$pl:text'],
  '$pl:sum': ['$pl:eval'], '$pl:min': ['$pl:eval'], '$pl:max': ['$pl:eval'],
  '$pl:atom_length': ['$pl:atom'], '$pl:sub_atom': ['$pl:atom'], '$pl:upcase_atom': ['$pl:atom'], '$pl:downcase_atom': ['$pl:atom'],
  '$pl:atom_number': ['$pl:atom', '$pl:number_chars'], '$pl:number_codes': ['$pl:number_chars'],
  '$pl:msort': ['$pl:sortable'], '$pl:sort': ['$pl:msort', '$pl:distinct'], '$pl:keysort': ['$pl:sortable'],
  '$pl:eval': [...new Set(CHECKED.values())],
};

// The evaluator of expressions only known when a rule runs: a variable bound
// to an expression, as Prolog's is/2 allows.
function evaluator() {
  const lines = [
    `implied_by(struct('$pl:eval', X, V), [is_number(X), unify(V, X)])`,
    `implied_by(struct('$pl:eval', X, _), [is_var(X), raise_error('Prolog: an evaluated expression has an unbound variable')])`,
  ];
  const args = (n) => Array.from({ length: n }, (_, i) => `A${i}`);
  const values = (n) => Array.from({ length: n }, (_, i) => `X${i}`);
  const evaluate = (n) => args(n).map((a, i) => `struct('$pl:eval', ${a}, X${i})`);
  const ops = [];
  for (const [key, fn] of DIRECT) {
    const [name, arity] = [key.slice(0, key.lastIndexOf('/')), Number(key.slice(key.lastIndexOf('/') + 1))];
    const value = `${fn}(${values(arity).join(', ')})`;
    lines.push(`implied_by(struct('$pl:eval', struct(${JSON.stringify(name)}, ${args(arity).join(', ')}), V), [${[...evaluate(arity), `is(V, ${value})`].join(', ')}])`);
    ops.push([name, arity]);
  }
  for (const [key, helper] of CHECKED) {
    const [name, arity] = [key.slice(0, key.lastIndexOf('/')), Number(key.slice(key.lastIndexOf('/') + 1))];
    lines.push(`implied_by(struct('$pl:eval', struct(${JSON.stringify(name)}, ${args(arity).join(', ')}), V), [${[...evaluate(arity), `struct('${helper}', ${values(arity).join(', ')}, V)`].join(', ')}])`);
    ops.push([name, arity]);
  }
  for (const name of CONSTANTS) {
    lines.push(`implied_by(struct('$pl:eval', '${name}', V), is(V, '${name}'))`);
    ops.push([name, 0]);
  }
  lines.push(`implied_by(struct('$pl:eval', X, _), [is_nonvar(X), not(is_number(X)), not(struct('$pl:evaluable', X)), struct('$pl:unsupported', X)])`);
  lines.push(`implied_by(struct('$pl:evaluable', X), [functor(X, N, A), struct('$pl:op', N, A)])`);
  for (const [name, arity] of ops) lines.push(`fact(struct('$pl:op', ${JSON.stringify(name)}, ${arity}))`);
  lines.push(`implied_by(struct('$pl:unsupported', X), once(or([unify(X, struct('${STRING}', _)), raise_error('Prolog: a string is not a number')], ` +
    `[functor(X, N, A), number_chars(A, C), atom_chars(D, C), atom_concat(N, '/', N1), atom_concat(N1, D, N2), ` +
    `atom_concat('Prolog: ', N2, N3), atom_concat(N3, ' is not an evaluable function', M), raise_error(M)])))`);
  return lines.join('\n');
}

// ---------------------------------------------------------------- Statements

const BUILTIN_KEYS = new Set(['true/0', 'false/0', ...[...COMPARISONS].map((op) => `${op}/2`), 'atom_chars/2', 'atom_codes/2',
  'atom_concat/3', 'number_chars/2', 'string_codes/2', 'string_concat/3', 'string_length/2', 'contains_text/2']);
const SPECIAL_NAMES = new Set(['aggregate_all', 'fresh', 'why', 'check']);
const keyOf = (term) => typeof term === 'string' ? `${term}/0` : `${term.name}/${term.args.length}`;

// Read every input into facts, rules, requests and table declarations.
// The pure extensions are lowered to the subset as they are read, and the
// library adds the clauses of the predicates the program uses but does not
// define.
function readProgram(inputs) {
  const clauses = [], requests = [], tables = new Set(), shared = { n: 0 };
  let numbered = 0;
  // A clause, after its body is lowered. Helper clauses that the lowering
  // makes follow it; their names begin with $pl: and are not checked.
  const addClause = (head, bodyTerm, rule, line, file, counter, fail, internal = false) => {
    if (head instanceof Var) fail('a variable cannot be the head of a clause');
    if (typeof head !== 'string' && !(head instanceof Struct)) fail('the head of a clause is an atom or a compound');
    if (head === EMPTY || (head instanceof Struct && head.name === STRING)) fail('a string or a list is not a predicate');
    const key = keyOf(head), name = typeof head === 'string' ? head : head.name;
    if (!internal) {
      if (BUILTIN_KEYS.has(key) || SPECIAL_NAMES.has(name) || LOWERED.has(key)) fail(`${key} is built in and cannot be defined`);
      if (typeof head === 'string' && name.startsWith('$')) fail(`predicate names beginning with $ are reserved, as in ${key}`);
    }
    if (head instanceof Struct) for (const arg of head.args) checkData(arg, fail);
    const helpers = [];
    const lowering = new Lowering(rule ? new Struct(':-', [head, bodyTerm]) : head, false, counter, shared, fail, helpers);
    const body = rule ? goalsOf(conjunctionTerm(lowering.goals(bodyTerm)), fail, true) : [];
    let fresh = null;
    const at = body.findIndex((goal) => goal instanceof Struct && goal.name === 'fresh' && goal.args.length === 1);
    if (at >= 0) {
      const witness = body[at].args[0];
      if (at !== body.length - 1) fail('fresh/1 must be the last goal of its rule');
      if (!(witness instanceof Var) || isAnonymous(witness)) fail('fresh/1 takes a named variable');
      if (!varsOf(head).has(witness.name)) fail(`the variable ${witness.name} of fresh/1 must occur in the rule head`);
      if (body.slice(0, at).some((goal) => varsOf(goal).has(witness.name))) fail(`the variable ${witness.name} of fresh/1 must not occur before it`);
      if (body.slice(0, at).some((goal) => containsFresh(goal))) fail('fresh/1 is allowed once per rule');
      fresh = witness;
      body.pop();
    }
    if (body.some(containsFresh)) fail('fresh/1 is allowed only as the last goal of a rule');
    const ground = varsOf(head).size === 0;
    clauses.push({ head, body, fresh, line, file, unit: !rule && !ground, fact: !rule && ground, counter });
    for (const helper of helpers) addClause(helper.head, helper.body, true, line, file, counter, fail, true);
  };
  for (const [text, file] of inputs) {
    const reader = new Reader(String(text), file);
    const parser = new Parser(reader.tokens(), file);
    for (let statement; (statement = parser.statement()) !== null;) {
      const { term, line } = statement;
      const fail = (message) => {
        throw new EyemindError(`${file}: line ${line}: Prolog: ${message}`);
      };
      const counter = { n: statement.anonymous };
      if (term instanceof Struct && term.name === ':-' && term.args.length === 1) {
        const declared = term.args[0];
        if (!(declared instanceof Struct && declared.name === 'table' && declared.args.length === 1)) fail('only table directives are supported');
        for (const item of conjuncts(declared.args[0])) {
          if (!(item instanceof Struct && item.name === '/' && item.args.length === 2 && typeof item.args[0] === 'string' &&
              typeof item.args[1] === 'bigint' && item.args[1] >= 0n)) {
            fail('a table directive names predicates as Name/Arity with a nonnegative arity');
          }
          const [name, arity] = item.args;
          if (name.startsWith('$')) fail(`predicate names beginning with $ are reserved, as in ${name}/${arity}`);
          tables.add(`${escape(name, arity)}/${arity}`);
        }
        continue;
      }
      if (term instanceof Struct && term.name === '?-' && term.args.length === 1) {
        const asked = term.args[0];
        // A request's goals are lowered as a clause whose every variable is seen.
        const lowered = (goals) => {
          const helpers = [];
          const result = goalsOf(conjunctionTerm(new Lowering(goals, true, counter, shared, fail, helpers).goals(goals)), fail);
          for (const helper of helpers) addClause(helper.head, helper.body, true, line, file, counter, fail, true);
          return result;
        };
        if (asked === 'why' || asked === 'check') {
          if (!requests.some((r) => r.kind === 'query')) fail(`?- ${asked} needs an ordinary query before it`);
          requests.push({ kind: asked, line, file });
        } else if (asked instanceof Struct && asked.name === 'check' && asked.args.length === 1) {
          requests.push({ kind: 'check', n: ++numbered, goals: lowered(asked.args[0]), line, file, counter });
        } else if (asked instanceof Struct && asked.name === 'why' && asked.args.length === 1) {
          requests.push({ kind: 'query', n: ++numbered, goals: lowered(asked.args[0]), written: conjuncts(asked.args[0]), line, file, counter });
          requests.push({ kind: 'why', line, file });
        } else {
          requests.push({ kind: 'query', n: ++numbered, goals: lowered(asked), written: conjuncts(asked), line, file, counter });
        }
        continue;
      }
      if (term instanceof Struct && term.name === '-->' && term.args.length === 2) {
        const [head, body] = dcgRule(term.args[0], term.args[1], counter, fail);
        addClause(head, body, true, line, file, counter, fail);
        clauses.at(-1).grammar = true;
        continue;
      }
      const rule = term instanceof Struct && term.name === ':-' && term.args.length === 2;
      addClause(rule ? term.args[0] : term, rule ? term.args[1] : null, rule, line, file, counter, fail);
    }
  }
  addLibrary(clauses, requests);
  return { clauses, requests, tables };
}

// ---------------------------------------------------------------- Lowering

// The pure extensions are rewritten to the subset: a disjunction, a negated
// conjunction and forall/2 become helper predicates of the variables they
// share with the rest of their clause; findall/3, bagof/3 and setof/3 become
// aggregates; phrase/2 and phrase/3 call a DCG body. In a request every
// variable is seen, so a disjunction keeps all its variables.
const LOWERED = new Set(['findall/3', 'bagof/3', 'setof/3', 'forall/2', 'phrase/2', 'phrase/3']);
const PLAIN = new Set([',', ';', '->', '\\+', 'forall', 'findall', 'bagof', 'setof', 'aggregate_all', 'phrase', 'fresh', '{}']);

class Lowering {
  constructor(whole, request, counter, shared, fail, helpers) {
    this.request = request;
    this.counter = counter;
    this.shared = shared;
    this.fail = fail;
    this.helpers = helpers;
    this.counts = occurrences(whole);
  }

  fresh(name) { return new Var(`_${name}__${this.counter.n++}`); }
  anonymous() { return new Var(`_${this.counter.n++}`); }

  // The variables of part that the rest of the clause also has, in order.
  sharedVars(part, all = false) {
    const own = occurrences(part);
    return [...varsOf(part).values()].filter((v) => !isAnonymous(v) && (all || (this.counts.get(v.name) ?? 0) > own.get(v.name)));
  }

  helper(kind, part, body, all = false) {
    const args = this.sharedVars(part, all), name = `$pl:${kind}:${++this.shared.n}`;
    const head = args.length ? new Struct(name, args) : name;
    for (const branch of body) this.helpers.push({ head, body: branch });
    return head;
  }

  goals(term) { return conjuncts(term).flatMap((goal) => this.goal(goal)); }

  goal(goal) {
    if (typeof goal === 'string' && goal.startsWith('$')) this.fail(`predicate names beginning with $ are reserved, as in ${goal}`);
    if (!(goal instanceof Struct)) return [goal];
    const [a, b, c] = goal.args, key = keyOf(goal);
    if (key === '->/2' || (key === ';/2' && a instanceof Struct && keyOf(a) === '->/2')) {
      this.fail('if-then-else is not supported; write one rule for each case, with the condition and its negation');
    }
    if (key === ';/2') return [this.helper('or', goal, disjuncts(goal), this.request)];
    if (key === '{}/1') this.fail('a curly term is a goal only in a DCG body');
    if (key === '\\+/1') {
      if (a instanceof Struct && PLAIN.has(a.name) || a instanceof Var) {
        if (a instanceof Var) return [goal];
        return [new Struct('\\+', [this.helper('not', goal, [a])])];
      }
      return [goal];
    }
    if (key === 'forall/2') return [new Struct('\\+', [this.helper('forall', goal, [new Struct(',', [a, new Struct('\\+', [b])])])])];
    if (key === 'findall/3') return this.goal(new Struct('aggregate_all', [new Struct('list', [a]), b, c]));
    if (key === 'bagof/3' || key === 'setof/3') return this.collect(goal);
    if (key === 'aggregate_all/3') return [new Struct('aggregate_all', [a, conjunctionTerm(this.goals(b)), c])];
    if (key === 'phrase/2' || key === 'phrase/3') return this.goals(dcgBody(a, b, goal.args.length === 3 ? c : EMPTY, this, this.fail));
    return [goal];
  }

  // bagof/3 and setof/3: an aggregate for each group of the producer's free
  // variables, those not in the template and not marked with ^. A group
  // exists only when the producer has a solution in it, so the list is
  // never empty; setof/3 sorts it and removes duplicates.
  collect(goal) {
    let [template, producer, result] = goal.args;
    const hidden = new Set(varNames(template));
    while (producer instanceof Struct && producer.name === '^' && producer.args.length === 2) {
      for (const name of varNames(producer.args[0])) hidden.add(name);
      producer = producer.args[1];
    }
    const free = [...varsOf(producer).values()].filter((v) => !isAnonymous(v) && !hidden.has(v.name));
    const list = goal.name === 'setof' ? this.fresh('List') : result;
    const out = [];
    if (free.length) {
      const name = `$pl:group:${++this.shared.n}`, head = new Struct(name, free);
      this.helpers.push({ head, body: producer });
      out.push(head);
    }
    out.push(...this.goal(new Struct('aggregate_all', [new Struct('list', [template]), producer, list])));
    if (!free.length) out.push(new Struct('\\=', [list, EMPTY]));
    if (goal.name === 'setof') out.push(new Struct('$pl:setof_sort', [list, result]));
    return out;
  }
}

function occurrences(term, out = new Map()) {
  if (term instanceof Var) out.set(term.name, (out.get(term.name) ?? 0) + 1);
  else if (term instanceof Struct) for (const arg of term.args) occurrences(arg, out);
  return out;
}

function disjuncts(term) {
  return term instanceof Struct && term.name === ';' && term.args.length === 2 ? [...disjuncts(term.args[0]), ...disjuncts(term.args[1])] : [term];
}

const conjunctionTerm = (goals) => goals.length ? goals.reduceRight((rest, goal) => new Struct(',', [goal, rest])) : 'true';

// A DCG rule as a clause over a difference list: the head gets the list it
// starts from and the rest it leaves, and each body element passes them on.
function dcgRule(head, body, counter, fail) {
  if (head instanceof Struct && head.name === ',' && head.args.length === 2) fail('pushback in a DCG rule head is not supported');
  if (!(typeof head === 'string' || head instanceof Struct) || head === EMPTY || head instanceof Struct && head.name === STRING) {
    fail('the head of a DCG rule is an atom or a compound');
  }
  const names = { fresh: (name) => new Var(`_${name}__${counter.n++}`), anonymous: () => new Var(`_${counter.n++}`) };
  const s0 = names.fresh('S0'), s = names.fresh('S');
  return [nonterminal(head, s0, s), dcgBody(body, s0, s, names, fail)];
}

function nonterminal(term, s0, s) {
  return typeof term === 'string' ? new Struct(term, [s0, s]) : new Struct(term.name, [...term.args, s0, s]);
}

function dcgBody(body, s0, s, names, fail) {
  if (body instanceof Var) fail('a variable is not a DCG body; call//N is not supported');
  if (typeof body === 'bigint' || typeof body === 'number') fail(`the number ${body} is not a DCG body`);
  if (body === EMPTY) return new Struct('=', [s0, s]);
  if (body instanceof Struct && body.name === STRING) fail('a DCG terminal is a list, such as [a, b]; strings are distinct terms here');
  if (body instanceof Struct && body.name === '.' && body.args.length === 2) {
    const items = [];
    let tail = body;
    for (; tail instanceof Struct && tail.name === '.' && tail.args.length === 2; tail = tail.args[1]) items.push(tail.args[0]);
    if (tail !== EMPTY) fail('a DCG terminal is a proper list');
    return new Struct('=', [s0, items.reduceRight((rest, item) => new Struct('.', [item, rest]), s)]);
  }
  if (body instanceof Struct) {
    const [a, b] = body.args, key = keyOf(body);
    if (key === ',/2') {
      const middle = names.fresh('S');
      return new Struct(',', [dcgBody(a, s0, middle, names, fail), dcgBody(b, middle, s, names, fail)]);
    }
    if (key === ';/2') return new Struct(';', [dcgBody(a, s0, s, names, fail), dcgBody(b, s0, s, names, fail)]);
    if (key === '->/2') fail('if-then-else is not supported in a DCG body');
    if (key === '\\+/1') return new Struct(',', [new Struct('\\+', [dcgBody(a, s0, names.anonymous(), names, fail)]), new Struct('=', [s0, s])]);
    if (key === '{}/1') return new Struct(',', [a, new Struct('=', [s0, s])]);
    if (key === 'call/1' || body.name === 'call') fail('call//N is not supported in a DCG body');
  }
  return nonterminal(body, s0, s);
}

// ---------------------------------------------------------------- Library

// Pure list and number predicates, added when a program uses one and does
// not define it. Each is ordinary Prolog, run and proved like the program's
// own rules.
const LIBRARY_TEXT = `
append([], L, L).
append([H|T], L, [H|R]) :- append(T, L, R).
member(X, [X|_]).
member(X, [_|T]) :- member(X, T).
reverse(L, R) :- '$pl:reverse'(L, [], R).
'$pl:reverse'([], R, R).
'$pl:reverse'([X|T], A, R) :- '$pl:reverse'(T, [X|A], R).
nth0(I, L, E) :- '$pl:nth'(L, 0, I, E).
nth1(I, L, E) :- '$pl:nth'(L, 1, I, E).
'$pl:nth'([E|_], I, I, E).
'$pl:nth'([_|T], A, I, E) :- B is A + 1, '$pl:nth'(T, B, I, E).
last([X|T], Y) :- '$pl:last'(T, X, Y).
'$pl:last'([], X, X).
'$pl:last'([X|T], _, Y) :- '$pl:last'(T, X, Y).
sum_list(L, S) :- '$pl:sum_list'(L, 0, S).
'$pl:sum_list'([], S, S).
'$pl:sum_list'([X|T], A, S) :- B is A + X, '$pl:sum_list'(T, B, S).
max_list([X|T], M) :- '$pl:max_list'(T, X, M).
'$pl:max_list'([], M, M).
'$pl:max_list'([X|T], A, M) :- B is max(A, X), '$pl:max_list'(T, B, M).
min_list([X|T], M) :- '$pl:min_list'(T, X, M).
'$pl:min_list'([], M, M).
'$pl:min_list'([X|T], A, M) :- B is min(A, X), '$pl:min_list'(T, B, M).
select(X, [X|T], T).
select(X, [H|T], [H|R]) :- select(X, T, R).
permutation([], []).
permutation(L, [H|T]) :- select(H, L, R), permutation(R, T).
list_to_set(L, S) :- '$pl:list_to_set'(L, [], S).
'$pl:list_to_set'([], _, []).
'$pl:list_to_set'([X|T], Seen, [X|R]) :- \\+ member(X, Seen), '$pl:list_to_set'(T, [X|Seen], R).
'$pl:list_to_set'([X|T], Seen, R) :- member(X, Seen), '$pl:list_to_set'(T, Seen, R).
subtract([], _, []).
subtract([X|T], D, R) :- member(X, D), subtract(T, D, R).
subtract([X|T], D, [X|R]) :- \\+ member(X, D), subtract(T, D, R).
between(L, H, L) :- L =< H.
between(L, H, X) :- L < H, M is L + 1, between(M, H, X).
numlist(L, H, R) :- L =< H, '$pl:numlist'(L, H, R).
'$pl:numlist'(H, H, [H]).
'$pl:numlist'(L, H, [L|T]) :- L < H, M is L + 1, '$pl:numlist'(M, H, T).
`;

// The library predicates that LS helpers answer, with the helper of each.
const LIBRARY_BUILTINS = new Map([['length/2', '$pl:length'], ['atom_length/2', '$pl:atom_length'], ['sub_atom/5', '$pl:sub_atom'],
  ['atom_number/2', '$pl:atom_number'], ['number_codes/2', '$pl:number_codes'], ['char_code/2', '$pl:char_code'],
  ['upcase_atom/2', '$pl:upcase_atom'], ['downcase_atom/2', '$pl:downcase_atom'], ['succ/2', '$pl:succ'],
  ['msort/2', '$pl:msort'], ['sort/2', '$pl:sort'], ['keysort/2', '$pl:keysort']]);

// The binding modes of the library's Prolog predicates: the arguments,
// counted from 0, that a call must bind, as alternatives.
const LIBRARY_MODES = new Map([['append/3', [[0, 1], [2]]], ['member/2', [[1]]], ['select/3', [[1]]], ['permutation/2', [[0]]],
  ['reverse/2', [[0]]], ['nth0/3', [[1]]], ['nth1/3', [[1]]], ['last/2', [[0]]], ['sum_list/2', [[0]]], ['max_list/2', [[0]]],
  ['min_list/2', [[0]]], ['between/3', [[0, 1]]], ['numlist/3', [[0, 1]]], ['list_to_set/2', [[0]]], ['subtract/3', [[0, 1]]]]);

// The library predicates that the program being compiled does not define:
// built-ins answered by LS helpers, and the Prolog predicates it calls.
let library = new Set();
let libraryPredicates = new Set();
const isBuiltin = (key) => BUILTIN_KEYS.has(key) || library.has(key) || key === '$pl:setof_sort/2';

// The library's clauses, read afresh for each program, since compiling a
// program changes its clauses.
function libraryByKey() {
  const libraryClauses = new Map();
  const parser = new Parser(new Reader(LIBRARY_TEXT, 'Prolog library').tokens(), 'Prolog library', true);
  for (let statement; (statement = parser.statement()) !== null;) {
    const { term, line } = statement;
    const rule = term instanceof Struct && term.name === ':-' && term.args.length === 2;
    const head = rule ? term.args[0] : term, body = rule ? conjuncts(term.args[1]) : [];
    const ground = varsOf(head).size === 0;
    const key = keyOf(head);
    if (!libraryClauses.has(key)) libraryClauses.set(key, []);
    libraryClauses.get(key).push({ head, body, fresh: null, line, file: 'Prolog library', unit: !rule && !ground, fact: !rule && ground, anonymous: statement.anonymous });
  }
  return libraryClauses;
}

// Adds the clauses of each library predicate the program calls and does not
// define, and of those they call, and selects the library built-ins.
function addLibrary(clauses, requests) {
  const defined = new Set(clauses.map((clause) => keyOf(clause.head)));
  library = new Set([...LIBRARY_BUILTINS.keys()].filter((key) => !defined.has(key)));
  const lib = libraryByKey(), added = new Set();
  libraryPredicates = added;
  const visit = (goals) => {
    for (const goal of goals) {
      for (const call of callsOf(goal)) {
        const key = keyOf(call);
        if (defined.has(key) || added.has(key) || !lib.has(key)) continue;
        added.add(key);
        for (const clause of lib.get(key)) {
          clauses.push({ ...clause, library: true, counter: { n: clause.anonymous } });
          visit(clause.body);
        }
      }
    }
  };
  for (const clause of [...clauses]) visit(clause.body);
  for (const request of requests) if (request.goals) visit(request.goals);
}

function conjuncts(term) {
  return term instanceof Struct && term.name === ',' && term.args.length === 2 ? [...conjuncts(term.args[0]), ...conjuncts(term.args[1])] : [term];
}

function containsFresh(goal) {
  if (!(goal instanceof Struct)) return false;
  if (goal.name === 'fresh' && goal.args.length === 1) return true;
  if (goal.name === 'aggregate_all' && goal.args.length === 3) return conjuncts(goal.args[1]).some(containsFresh);
  if (goal.name === '\\+' && goal.args.length === 1) return containsFresh(goal.args[0]);
  return false;
}

// The goals of a body or request, checked: a goal's arguments are data.
function goalsOf(term, fail, ruleBody = false) {
  const goals = conjuncts(term);
  for (const goal of goals) {
    checkGoal(goal, fail);
    if (!ruleBody && containsFresh(goal)) fail('fresh/1 is allowed only as the last goal of a rule');
  }
  return goals;
}

function checkGoal(goal, fail) {
  if (goal instanceof Var) fail('a variable is not a goal; call/N is not supported');
  if (typeof goal === 'bigint' || typeof goal === 'number') fail(`the number ${goal} is not a goal`);
  if (goal === EMPTY || (goal instanceof Struct && (goal.name === STRING || goal.name === '.'))) fail('a string or a list is not a goal');
  if (typeof goal === 'string') {
    if (goal.startsWith('$') && !goal.startsWith('$pl:')) fail(`predicate names beginning with $ are reserved, as in ${goal}`);
    return;
  }
  if (goal.name === '\\+' && goal.args.length === 1) {
    const inner = goal.args[0];
    if (inner instanceof Struct && inner.name === ',' && inner.args.length === 2) fail('\\+ negates one goal; define a helper predicate for a conjunction');
    checkGoal(inner, fail);
    if (inner instanceof Struct && (inner.name === '\\+' || inner.name === 'aggregate_all' || inner.name === 'fresh')) {
      fail('\\+ negates one ordinary goal or built-in test; define a helper predicate');
    }
    return;
  }
  if (goal.name === 'aggregate_all' && goal.args.length === 3) {
    const [template, producer, result] = goal.args;
    const ok = template === 'count' || (template instanceof Struct && template.args.length === 1 && ['sum', 'min', 'max', 'list'].includes(template.name));
    if (!ok) fail('aggregate_all/3 takes count, sum(V), min(V), max(V) or list(T) as its template');
    if (template instanceof Struct) checkData(template.args[0], fail);
    goalsOf(producer, fail);
    checkData(result, fail);
    return;
  }
  for (const arg of goal.args) checkData(arg, fail);
}

function checkData(term, fail) {
  if (!(term instanceof Struct)) return;
  if (GOAL_SYNTAX.has(term)) fail(`${term.name} is a goal, not a term; write '${term.name}'(...) for the term`);
  if (term.name === '.' && term.args.length === 2) {
    let tail = term;
    while (tail instanceof Struct && tail.name === '.' && tail.args.length === 2) {
      checkData(tail.args[0], fail);
      tail = tail.args[1];
    }
    if (!(tail instanceof Var) && tail !== EMPTY) fail('a list must end with [] or a variable');
    return;
  }
  for (const arg of term.args) checkData(arg, fail);
}

// ---------------------------------------------------------------- Modes

// Which variables a goal needs bound, given those bound before it, and
// which it binds: null when its needs are not met.
function step(goal, bound) {
  const all = (term) => boundIn(term, bound);
  const binding = (...terms) => {
    const next = new Set(bound);
    for (const term of terms) for (const name of varNames(term)) next.add(name);
    return next;
  };
  if (typeof goal === 'string') return bound;
  const key = keyOf(goal), [a, b, c] = goal.args;
  if (goal.name === '\\+' && goal.args.length === 1) {
    return [...varsOf(a).values()].every((v) => isAnonymous(v) || bound.has(v.name)) ? bound : null;
  }
  if (goal.name === 'aggregate_all' && goal.args.length === 3) return binding(c);
  switch (key) {
    case '=/2': case '=../2': case 'atom_chars/2': case 'atom_codes/2': case 'number_chars/2': case 'string_codes/2':
      return all(a) || all(b) ? binding(a, b) : null;
    case 'is/2': return all(b) ? binding(a) : null;
    case 'atom_concat/3': return all(c) || (all(a) && all(b)) ? binding(a, b, c) : null;
    case 'string_concat/3': return all(a) && all(b) ? binding(c) : null;
    case 'string_length/2': return all(a) ? binding(b) : null;
    case '\\=/2': case 'contains_text/2':
      return all(goal) ? bound : null;
    case '$pl:setof_sort/2': return all(a) ? binding(b) : null;
    default:
      if (libraryPredicates.has(key) && LIBRARY_MODES.has(key)) {
        return LIBRARY_MODES.get(key).some((need) => need.every((i) => all(goal.args[i]))) ? binding(goal) : null;
      }
      if (library.has(key)) {
        switch (key) {
          case 'atom_length/2': case 'upcase_atom/2': case 'downcase_atom/2': case 'msort/2': case 'sort/2': case 'keysort/2':
            return all(a) ? binding(b) : null;
          case 'sub_atom/5': return all(a) ? binding(goal) : null;
          default: return all(a) || all(b) ? binding(goal) : null;
        }
      }
      if (COMPARISONS.has(goal.name) && goal.args.length === 2) return all(goal) ? bound : null;
      return binding(goal);
  }
}

// Arithmetic and negation wait until later goals of their clause bind their
// inputs (LS-SPEC Section 8.1); any other goal must have them when reached.
const ARITHMETIC = new Set(['is/2', '</2', '=</2', '>/2', '>=/2', '=:=/2', '=\\=/2']);
const waits = (goal) => goal instanceof Struct && (ARITHMETIC.has(keyOf(goal)) || (goal.name === '\\+' && goal.args.length === 1));

// Left to right from bound: the variables bound after the goals, or the
// first goal whose needs are not met. With wait, as a demand-driven rule
// runs, a goal that waits is set aside and tried again after each goal, and
// one that still waits at the end is the goal whose needs are not met; a
// rule runs forward only when its goals meet their needs in written order.
function modes(goals, bound, wait = false) {
  let waiting = [];
  const settle = () => {
    for (let index = 0; index < waiting.length;) {
      const next = step(waiting[index], bound);
      if (next === null) {
        index++;
        continue;
      }
      bound = next;
      waiting = waiting.filter((_, i) => i !== index);
      index = 0;
    }
  };
  for (const goal of goals) {
    const next = step(goal, bound);
    if (next === null) {
      if (!wait || !waits(goal)) return { bound, failed: goal };
      waiting = [...waiting, goal];
      continue;
    }
    bound = next;
    settle();
  }
  return { bound, failed: waiting[0] ?? null };
}

// ---------------------------------------------------------------- Compiling

// The ordinary calls a goal makes, those under negations and in aggregate
// producers included.
function callsOf(goal, out = []) {
  if (typeof goal === 'string') {
    if (!isBuiltin(`${goal}/0`)) out.push(goal);
  } else if (goal instanceof Struct) {
    if (goal.name === '\\+' && goal.args.length === 1) callsOf(goal.args[0], out);
    else if (goal.name === 'aggregate_all' && goal.args.length === 3) for (const inner of conjuncts(goal.args[1])) callsOf(inner, out);
    else if (!isBuiltin(keyOf(goal))) out.push(goal);
  }
  return out;
}

// The LS name of a Prolog predicate.
const lsName = (name, arity) => LS_KEYS.has(`${name}/${arity}`) ? `$${name}` : name;
const lsGoal = (goal) => typeof goal === 'string' ? lsName(goal, 0) : new Struct(lsName(goal.name, goal.args.length), goal.args);

const demandName = (key, adornment) => `$pl:call:${key}:${adornment}`;

// Compile programs of Prolog, given as [text, file] pairs, to LS. data
// holds RDF quads, which state rdf/4 facts; io is unused, as a Prolog
// program reads no other files, and is taken as the other compilers take it.
export function compilePl(inputs, io = null, { data = [], source = 'RDF data' } = {}) {
  const { clauses, requests, tables } = readProgram(inputs);
  // A rule runs forward when its body binds every variable of its head
  // from no bindings; tabled predicates and unit clauses are demand-driven.
  // Witness rules run forward so they see the facts that can satisfy their head.
  for (const clause of clauses) {
    if (clause.fact) continue;
    const { bound, failed } = modes(clause.body, new Set());
    if (clause.fresh) bound.add(clause.fresh.name);
    clause.restricted = failed === null && boundIn(clause.head, bound);
    // Library predicates answer only the calls that need them.
    // Grammar rules read the list their call gives them.
    clause.demand = !clause.fresh && (clause.unit || clause.library || clause.grammar || tables.has(keyOf(clause.head)) || !clause.restricted);
    if (clause.fresh && !clause.restricted) {
      throw new EyemindError(`${clause.file}: line ${clause.line}: Prolog: a rule with fresh/1 must bind every other variable of its head from its body`);
    }
  }
  const { byKey, demanded, magic } = planDemands(clauses, requests);
  // A rule with fresh/1 makes a witness only when no known value fits its
  // head: LS's restricted rule, whose guard checks that. When no other
  // clause derives its predicate, only its own firings can fit, so a plain
  // forward rule makes the same witnesses, and a proof can certify them.
  const witnessing = (clause) => {
    const key = keyOf(clause.head);
    return clause.fresh && (byKey.get(key).length > 1 || (key === 'rdf/4' && data.length)) ? 'restricted' : 'forward';
  };
  const sources = [], text = [], used = new Set(), need = needer(used);
  const emit = (kind, head, body, line, file) => {
    if (kind === 'query') sources.push(new Source('query', 'true', [head], line, file));
    else sources.push(new Source(kind, head, kind === 'backward' && !body.length ? ['true'] : body, line, file));
    if (line !== null) text.push(`// ${String(file).replace(/[\r\n\u2028\u2029]/g, ' ')}: line ${line}`);
    text.push(statementText(kind, head, body));
  };
  // The demands to answer: [key, adornment] pairs met so far, in order.
  // While a gated rule compiles, its demand rules wait in collected, to be
  // stated over its supplementary facts.
  const demands = new Map();
  let collected = null;
  const demand = (call, bound, prefix, line, file) => {
    const key = keyOf(call), args = typeof call === 'string' ? [] : call.args;
    const adornment = args.map((arg) => boundIn(arg, bound) ? 'b' : 'f').join('');
    const name = demandName(key, adornment), given = args.filter((_, i) => adornment[i] === 'b');
    const head = given.length ? new Struct(name, given) : name;
    // With no goals before it, a call's bound arguments are constants.
    if (collected !== null) collected.push({ head, prefix, line, file });
    else if (prefix.length) emit('forward', head, prefix, line, file);
    else emit('fact', head, [], line, file);
    if (!demands.has(`${key}:${adornment}`)) demands.set(`${key}:${adornment}`, { key, adornment });
  };
  const context = (clause, prefix, bound, groups) => ({
    clause, prefix, bound, groups, need,
    demand: (call, at, before) => magic.has(keyOf(call)) && demand(call, at, before, clause.line, clause.file),
  });

  for (const clause of clauses) {
    const { head, line, file } = clause;
    if (clause.fact) {
      emit('fact', lsGoal(head), [], line, file);
      continue;
    }
    if (clause.demand && magic.has(keyOf(head))) continue;
    if (clause.demand) {
      // A search answers it: its answers must be ground, as Prolog's are
      // here, and a call's bindings may group an aggregate.
      const given = new Set(clause.restricted ? [] : varNames(head));
      const ctx = context(clause, null, new Set(given), given);
      const body = compileGoals(clause.body, ctx);
      body.push(groundCheck(head));
      emit('backward', lsGoal(head), body, line, file);
      continue;
    }
    const ctx = context(clause, [], new Set(), new Set());
    const body = compileGoals(clause.body, ctx);
    emit(witnessing(clause), lsGoal(head), body.length ? body : ['true'], line, file);
  }
  for (const request of requests) {
    if (request.kind !== 'query' && !(request.kind === 'check' && request.goals)) continue;
    const clause = { head: null, line: request.line, file: request.file, counter: request.counter };
    const ctx = context(clause, [], new Set(), new Set());
    const body = compileGoals(request.goals, ctx);
    if (request.kind === 'query') {
      request.variables = [...new Map(request.goals.flatMap((goal) => [...outerVars(goal).values()]).map((v) => [v.name, v])).values()];
      const answer = new Struct('$pl:answer', [BigInt(request.n), listFromItems(request.variables)]);
      emit('backward', answer, body, request.line, request.file);
      emit('query', answer, [], null, null);
    } else {
      const check = new Struct('$pl:check', [BigInt(request.n)]);
      emit('backward', check, [new Struct('once', [conjunction(body)])], request.line, request.file);
      emit('query', check, [], null, null);
    }
  }
  // Whether facts alone answer an LS goal: a demand, a supplementary fact,
  // or a predicate that no backward rule defines.
  const keyed = (goal) => {
    const name = typeof goal === 'string' ? goal : goal.name, arity = typeof goal === 'string' ? 0 : goal.args.length;
    if (name.startsWith('$pl:') && !name.startsWith('$pl:ctx')) return name.startsWith('$pl:call:') || name.startsWith('$pl:sup:');
    if (LS_KEYS.has(`${name}/${arity}`)) return false;
    const own = byKey.has(`${name}/${arity}`) || !name.startsWith('$') ? `${name}/${arity}` : `${name.slice(1)}/${arity}`;
    return !(demanded.has(own) && !magic.has(own));
  };
  let chains = 0;
  // Each demanded call of a recursive demand-driven predicate: its rules,
  // gated by the demand, which give the demands of their own calls.
  for (const { key, adornment } of demands.values()) {
    for (const clause of byKey.get(key) ?? []) {
      if (!clause.demand) continue;
      const head = clause.head, args = typeof head === 'string' ? [] : head.args;
      const given = args.filter((_, i) => adornment[i] === 'b');
      const gate = given.length ? new Struct(demandName(key, adornment), given) : demandName(key, adornment);
      const start = new Set(given.flatMap(varNames));
      const where = `${clause.file}: line ${clause.line}: Prolog: ${shownKey(key)}`;
      const called = adornment.includes('b') ? `called with argument${adornment.split('').filter((a) => a === 'b').length > 1 ? 's' : ''} ${[...adornment].flatMap((a, i) => a === 'b' ? [i + 1] : []).join(', ')} bound` : 'called with no argument bound';
      const { bound, failed } = modes(clause.body, clause.restricted ? new Set() : start, true);
      if (failed !== null) throw new EyemindError(`${where}, ${called}, cannot run ${writePlTerm(failed)}: it needs more of its variables bound`);
      if (clause.fresh) bound.add(clause.fresh.name);
      for (const name of start) bound.add(name);
      const open = varNames(head).filter((name) => !bound.has(name));
      if (open.length) throw new EyemindError(`${where}, ${called}, leaves ${open.join(', ')} unbound`);
      // A rule that binds its head from its body groups its aggregates
      // only by its own goals, so its gate follows them; a rule that needs
      // its call's bindings starts with its gate.
      const last = clause.restricted ? clause.body.reduce((at, goal, i) => goal instanceof Struct && goal.name === 'aggregate_all' ? i + 1 : at, 0) : 0;
      const ctx = context(clause, [], new Set(), new Set(clause.restricted ? [] : start));
      collected = [];
      const body = compileGoals(clause.body.slice(0, last), ctx);
      body.push(gate);
      ctx.prefix.push(gate);
      for (const name of start) ctx.bound.add(name);
      body.push(...compileGoals(clause.body.slice(last), ctx));
      const waiting = collected;
      collected = null;
      const { rules, over } = supplementary(body, lsGoal(head), `$pl:sup:${++chains}`, keyed);
      rules.forEach(([to, from], i) => emit(i === rules.length - 1 ? witnessing(clause) : 'forward', to, from, clause.line, clause.file));
      for (const { head: wanted, prefix, line, file } of waiting) {
        const from = over(prefix);
        if (from.length) emit('forward', wanted, from, line, file);
        else emit('fact', wanted, [], line, file);
      }
    }
  }
  for (const [s, p, o, g] of data) emit('fact', new Struct('rdf', [s, p, o, g]), [], null, source);
  // The helpers follow the program's clauses.
  const helpers = plHelpers(used);
  if (helpers) {
    text.push('// Prolog helpers.', helpers);
    sources.push(...loadText(helpers, 'Prolog helpers').sources.map((s) => Object.assign(s, { line: null, file: null })));
  }
  const renamed = new Map([...byKey.keys()].filter((key) => LS_KEYS.has(key)).map((key) => [`$${key}`, key]));
  return { kind: 'pl', text: `// Compiled from Prolog to Logic Script.\n\n${text.join('\n')}\n`, program: new Program(sources),
    prefixes: {}, compiled: { requests, renamed } };
}

// Adds a helper, and the helpers it calls, to used.
function needer(used) {
  const need = (helper) => {
    if (used.has(helper)) return;
    used.add(helper);
    for (const other of REQUIRES[helper] ?? []) need(other);
  };
  return need;
}

// The LS text of the helpers in used, or '' when there are none.
export function plHelpers(used) {
  const helpers = Object.keys(HELPERS).filter((name) => used.has(name));
  return [...helpers.map((name) => HELPERS[name]), ...(used.has('$pl:eval') ? [evaluator()] : [])].join('\n');
}

// The clauses of a Prolog resource that a Logical English document includes,
// as LS heads and bodies, and the helpers they need, added to used. Its rules
// run backward, as Prolog runs them for LE: a call's bindings reach each
// body, and an aggregate is grouped by them. Its directives and requests are
// left out, unparsed, and fresh/1 is not available.
export function compilePlResource(text, file, used) {
  library = new Set();
  libraryPredicates = new Set();
  // The helpers the lowering names are numbered across a document's resources.
  const shared = used.lowered ??= { n: 0 };
  const tokens = new Reader(String(text), file).tokens(), parser = new Parser(tokens, file), need = needer(used);
  const clauses = [];
  for (;;) {
    const first = parser.peek();
    if (first?.kind === 'sym' && (first.text === ':-' || first.text === '?-')) {
      while (parser.next().kind !== 'end');
      continue;
    }
    const statement = parser.statement();
    if (statement === null) break;
    const { term, line } = statement;
    const fail = (message) => {
      throw new EyemindError(`${file}: line ${line}: Prolog: ${message}`);
    };
    const rule = term instanceof Struct && term.name === ':-' && term.args.length === 2;
    const head = rule ? term.args[0] : term;
    if (typeof head !== 'string' && !(head instanceof Struct)) fail('the head of a clause is an atom or a compound');
    if (head === EMPTY || (head instanceof Struct && head.name === STRING)) fail('a string or a list is not a predicate');
    const key = keyOf(head), name = typeof head === 'string' ? head : head.name;
    if (BUILTIN_KEYS.has(key) || SPECIAL_NAMES.has(name)) fail(`${key} is built in and cannot be defined`);
    if (typeof head === 'string' && name.startsWith('$')) fail(`predicate names beginning with $ are reserved, as in ${key}`);
    if (head instanceof Struct) for (const arg of head.args) checkData(arg, fail);
    if (term instanceof Struct && term.name === '-->') fail('a DCG rule is not available in a Prolog resource');
    // The extensions are lowered as in a program; helper clauses follow.
    const counter = { n: statement.anonymous };
    const pending = [{ head, body: rule ? term.args[1] : null }];
    while (pending.length) {
      const next = pending.shift(), helpers = [];
      const whole = next.body === null ? next.head : new Struct(':-', [next.head, next.body]);
      const body = next.body === null ? [] : goalsOf(conjunctionTerm(new Lowering(whole, false, counter, shared, fail, helpers).goals(next.body)), fail, true);
      if (body.some(containsFresh)) fail('fresh/1 is not available in a Prolog resource, whose rules run backward');
      const given = new Set(varNames(next.head));
      const ctx = { clause: { head: next.head, line, file, counter }, prefix: null, bound: new Set(given), groups: given, need, demand: () => false };
      clauses.push({ head: lsGoal(next.head), body: compileGoals(body, ctx), line, counter });
      pending.push(...helpers);
    }
  }
  return clauses;
}

// Which demand-driven predicates are answered through demand facts: those
// on a cycle of calls, and those whose demand-driven rules call one, whose
// callers then derive its demand. A negation or an aggregate whose call's
// demand depends on the goal that makes it would be on a cycle of
// dependencies, though Prolog decides it after the call is complete. Such
// a call gets its own copy of the predicates it reaches that demand facts
// or forward rules answer, with demands of its own; when even the copy is
// on a cycle, its gated predicates are searched instead, without tables.
// The copies' names begin with $pl:ctx, and they join clauses.
function planDemands(clauses, requests) {
  // origin maps a copied goal to the goal of the program it copies: each
  // negation or aggregate of the program is copied once at most.
  const searched = new Set(), copies = new Set(), settled = new Set(), origin = new Map();
  const base = (goal) => origin.get(goal) ?? goal;
  let contexts = 0;
  for (;;) {
    const byKey = new Map();
    for (const clause of clauses) {
      const key = keyOf(clause.head);
      if (!byKey.has(key)) byKey.set(key, []);
      byKey.get(key).push(clause);
    }
    const calls = new Map([...byKey.keys()].map((key) => [key, new Set()]));
    for (const clause of clauses) for (const goal of clause.body) for (const call of callsOf(goal)) {
      if (byKey.has(keyOf(call))) calls.get(keyOf(clause.head)).add(keyOf(call));
    }
    const demanded = new Set([...byKey].filter(([, list]) => list.some((c) => c.demand)).map(([key]) => key));
    const magic = new Set([...demanded].filter((key) => !searched.has(key) && onCycle(key, calls)));
    for (let changed = true; changed;) {
      changed = false;
      for (const key of demanded) {
        if (magic.has(key) || searched.has(key)) continue;
        if (byKey.get(key).some((c) => c.demand && c.body.some((goal) => callsOf(goal).some((call) => magic.has(keyOf(call)))))) {
          magic.add(key);
          changed = true;
        }
      }
    }
    // A cycle that searching does not break has no demand on it: LS then
    // rejects the program's negation on a cycle.
    const sites = demandCycles(clauses, requests, magic).filter(({ owner, at }) => !settled.has((owner.goals ?? owner.body)[at]));
    if (!sites.length) return { byKey, demanded, magic };
    // The predicates whose answers rest on demand facts.
    const resting = new Set(magic);
    for (let changed = true; changed;) {
      changed = false;
      for (const [key, list] of byKey) {
        if (resting.has(key) || searched.has(key) || !list.some((c) => !c.fact) || ![...calls.get(key)].some((to) => resting.has(to))) continue;
        resting.add(key);
        changed = true;
      }
    }
    const reach = (keys) => {
      const found = new Set(), pending = [...keys];
      while (pending.length) {
        const key = pending.pop();
        if (found.has(key) || !resting.has(key)) continue;
        found.add(key);
        pending.push(...calls.get(key));
      }
      return found;
    };
    for (const { owner, at } of sites) {
      const goals = owner.goals ?? owner.body, goal = goals[at];
      const keys = reach(callsOf(goal).map(keyOf));
      if (copies.has(base(goal))) {
        const search = (key) => {
          if (!demanded.has(key) || searched.has(key)) return;
          searched.add(key);
          for (const next of calls.get(key)) search(next);
        };
        for (const key of keys) search(key);
        settled.add(goal);
        continue;
      }
      const context = ++contexts, names = new Map([...keys].map((key) => [key, `$pl:ctx${context}:${key.slice(0, key.lastIndexOf('/'))}`]));
      for (const key of keys) {
        for (const clause of byKey.get(key)) {
          const body = clause.body.map((g) => {
            const renamed = renameCalls(g, names);
            if (renamed !== g) origin.set(renamed, base(g));
            return renamed;
          });
          clauses.push({ ...clause, head: renameCalls(clause.head, names), body, counter: { n: clause.counter.n } });
        }
      }
      goals[at] = renameCalls(goal, names);
      origin.set(goals[at], base(goal));
      copies.add(base(goal));
    }
  }
}

// A goal with the calls of the keys names maps renamed; data is unchanged.
function renameCalls(goal, names) {
  if (typeof goal === 'string') return names.has(`${goal}/0`) ? names.get(`${goal}/0`) : goal;
  if (!(goal instanceof Struct)) return goal;
  if (goal.name === '\\+' && goal.args.length === 1) return new Struct('\\+', [renameCalls(goal.args[0], names)]);
  if (goal.name === 'aggregate_all' && goal.args.length === 3) {
    const [template, producer, result] = goal.args;
    const renamed = conjuncts(producer).map((inner) => renameCalls(inner, names)).reduce((a, b) => new Struct(',', [a, b]));
    return new Struct('aggregate_all', [template, renamed, result]);
  }
  const key = keyOf(goal);
  return names.has(key) ? new Struct(names.get(key), goal.args) : goal;
}

// The negations and aggregates that lie on a cycle of dependencies that
// demand facts close, as { owner, at }: a clause or request and the
// position of the goal. A rule depends on its calls and, when gated, on its
// demand; a demand depends on the goals before the call that derives it.
function demandCycles(clauses, requests, magic) {
  const edges = new Map(), strict = [];
  const edge = (from, to, closed, site = null) => {
    if (!edges.has(from)) edges.set(from, []);
    edges.get(from).push({ to, closed });
    if (closed && site !== null) strict.push({ from, to, site });
  };
  // A request derives demands too, from the goals before each call.
  const asked = requests.filter((r) => r.goals).map((r) => ({ request: r, body: r.goals, demand: false }));
  for (const clause of [...clauses, ...asked]) {
    if (clause.fact) continue;
    const key = clause.request !== undefined ? `?- ${clause.request.n}` : keyOf(clause.head), gated = clause.demand && magic.has(key);
    const before = gated ? [{ to: `call:${key}`, closed: false }] : [];
    if (gated) edge(key, `call:${key}`, false);
    clause.body.forEach((goal, at) => {
      const closed = goal instanceof Struct && ((goal.name === '\\+' && goal.args.length === 1) || (goal.name === 'aggregate_all' && goal.args.length === 3));
      const made = callsOf(goal).map((call) => keyOf(call));
      // Within the goal, the calls before a call are plain goals of its
      // demand's rule.
      const site = { owner: clause.request ?? clause, at };
      made.forEach((to, i) => {
        edge(key, to, closed, site);
        if (magic.has(to)) for (const prior of [...before, ...made.slice(0, i).map((other) => ({ to: other, closed: false }))]) edge(`call:${to}`, prior.to, prior.closed, prior.site);
      });
      before.push(...made.map((to) => ({ to, closed, site })));
    });
  }
  const components = stronglyConnected(edges);
  const sites = new Map();
  for (const { from, to, site } of strict) {
    if (components.has(from) && components.get(from) === components.get(to)) sites.set(`${sites.size}`, site);
  }
  // One site per goal.
  return [...new Map([...sites.values()].map((site) => [site.owner.goals?.[site.at] ?? site.owner.body[site.at], site])).values()];
}

// Tarjan's strongly connected components: each node's component number.
function stronglyConnected(edges) {
  const index = new Map(), low = new Map(), component = new Map(), stack = [], on = new Set();
  let next = 0, count = 0;
  const visit = (start) => {
    const work = [[start, 0]];
    index.set(start, next);
    low.set(start, next++);
    stack.push(start);
    on.add(start);
    while (work.length) {
      const top = work.at(-1), [node, at] = top, list = edges.get(node) ?? [];
      if (at < list.length) {
        top[1]++;
        const to = list[at].to;
        if (!index.has(to)) {
          index.set(to, next);
          low.set(to, next++);
          stack.push(to);
          on.add(to);
          work.push([to, 0]);
        } else if (on.has(to)) low.set(node, Math.min(low.get(node), index.get(to)));
        continue;
      }
      work.pop();
      if (work.length) low.set(work.at(-1)[0], Math.min(low.get(work.at(-1)[0]), low.get(node)));
      if (low.get(node) === index.get(node)) {
        for (let item; item !== node;) {
          item = stack.pop();
          on.delete(item);
          component.set(item, count);
        }
        count++;
      }
    }
  };
  for (const node of edges.keys()) if (!index.has(node)) visit(node);
  return component;
}

// A gated rule as a chain of rules through supplementary facts, one link
// for each goal that facts answer: the link joins one supplementary fact,
// holding the variables bound so far that later goals or the head need,
// with that goal's new facts through an index, so that a long chain of
// demands costs each new fact one lookup rather than a search of every
// demand (LS's semi-naive join starts from the new facts). over(prefix)
// states the goals of a prefix of the body over the supplementary fact of
// its whole links.
function supplementary(body, head, name, keyed) {
  const splits = body.flatMap((goal, i) => i > 0 && keyed(goal) ? [i] : []);
  if (!splits.length) return { rules: [[head, body]], over: (prefix) => prefix };
  const bounds = [0, ...splits, body.length];
  const segments = bounds.slice(0, -1).map((from, k) => body.slice(from, bounds[k + 1]));
  const links = [];
  for (let k = 0; k < segments.length - 1; k++) {
    const before = new Map(segments.slice(0, k + 1).flat().flatMap((goal) => [...varsOf(goal)]));
    const after = new Set([...segments.slice(k + 1).flat(), head].flatMap(varNames));
    const carried = [...before.values()].filter((v) => after.has(v.name));
    links.push(carried.length ? new Struct(`${name}:${k + 1}`, carried) : `${name}:${k + 1}`);
  }
  const rules = segments.map((segment, k) => [k < links.length ? links[k] : head, k ? [links[k - 1], ...segment] : segment]);
  const over = (prefix) => {
    let k = -1, length = 0;
    while (k + 1 < links.length && segments[k + 1].every((goal, i) => prefix[length + i] === goal)) length += segments[++k].length;
    return k < 0 ? prefix : [links[k], ...prefix.slice(length)];
  };
  return { rules, over };
}

// Whether a key lies on a cycle of calls.
function onCycle(start, calls) {
  const seen = new Set(), pending = [...calls.get(start) ?? []];
  while (pending.length) {
    const key = pending.pop();
    if (key === start) return true;
    if (seen.has(key)) continue;
    seen.add(key);
    pending.push(...calls.get(key) ?? []);
  }
  return false;
}

// The variables of a query that an answer reports: those outside its
// aggregates' producers and templates, other than _.
function outerVars(goal, out = new Map()) {
  if (goal instanceof Var) {
    if (!isAnonymous(goal)) out.set(goal.name, goal);
  } else if (goal instanceof Struct) {
    if (goal.name === 'aggregate_all' && goal.args.length === 3) outerVars(goal.args[2], out);
    else for (const arg of goal.args) outerVars(arg, out);
  }
  return out;
}

// A predicate's key as the program names it: a copy's key names its original.
const shownKey = (key) => key.replace(/^\$pl:ctx\d+:/, '');

function groundCheck(head) {
  const message = `Prolog: an answer of ${shownKey(keyOf(head))} is not ground; call it with more of its arguments bound`;
  return new Struct('once', [new Struct('or', [new Struct('is_ground', [lsGoal(head)]), new Struct('raise_error', [message])])]);
}

// A fresh anonymous variable of a clause: anonymous, so that a negation may
// leave it unbound until it binds it.
const temp = (ctx) => new Var(`_${ctx.clause.counter.n++}`);

// The LS goals of Prolog goals, left to right. ctx.prefix holds the LS goals
// before them, which derive the demand of a recursive demand-driven call;
// ctx.bound the variables bound before them; ctx.groups the variables an
// aggregate may be grouped by beyond those.
//
// Arithmetic whose inputs no goal before it binds waits for them: its goals
// become when_ground([Inputs], Goals), and its result counts as bound only
// once a goal after it can be compiled. A negation waits in LS on its own.
function compileGoals(goals, ctx) {
  const out = [];
  for (const goal of goals) {
    const compiled = compileGoal(goal, { ...ctx, prefix: ctx.prefix === null ? null : [...ctx.prefix, ...out] });
    const next = step(goal, ctx.bound);
    if (next === null && goal instanceof Struct && ARITHMETIC.has(keyOf(goal))) {
      const inputs = (goal.name === 'is' ? [goal.args[1]] : goal.args).flatMap(varNames);
      out.push(new Struct('when_ground', [listFromItems([listFromItems([...new Set(inputs)].map((name) => new Var(name)))]), conjunction(compiled)]));
      continue;
    }
    out.push(...compiled);
    for (const name of next ?? varNames(goal)) ctx.bound.add(name);
  }
  if (ctx.prefix !== null) ctx.prefix.push(...out);
  return out;
}

function compileGoal(goal, ctx) {
  if (typeof goal === 'string') {
    if (goal === 'true') return ['true'];
    if (goal === 'false') return ['fail'];
    if (ctx.prefix !== null) ctx.demand(goal, ctx.bound, ctx.prefix);
    return [lsGoal(goal)];
  }
  const [a, b] = goal.args;
  if (goal.name === '\\+' && goal.args.length === 1) {
    const inner = compileGoal(a, { ...ctx, bound: new Set(ctx.bound) });
    return [new Struct('not', [conjunction(inner)])];
  }
  if (goal.name === 'aggregate_all' && goal.args.length === 3) return aggregate(goal, ctx);
  switch (keyOf(goal)) {
    case '=/2': return [new Struct('unify', [a, b])];
    case '\\=/2': return [new Struct('not_unify', [a, b])];
    case 'is/2': {
      const goals = [], value = arith(b, ctx, goals);
      return [...goals, new Struct('is', [a, value])];
    }
    case '</2': case '=</2': case '>/2': case '>=/2': case '=:=/2': case '=\\=/2': {
      const goals = [], x = arith(a, ctx, goals), y = arith(b, ctx, goals);
      const test = { '<': 'lt', '=<': 'le', '>': 'gt', '>=': 'ge', '=:=': 'eq', '=\\=': 'ne' }[goal.name];
      return [...goals, new Struct(test, [x, y])];
    }
    case '@</2': case '@>/2': case '@=</2': case '@>=/2': {
      ctx.need('$pl:lex');
      if (goal.name === '@<' || goal.name === '@>') return [new Struct('$pl:lex', [a, b, goal.name === '@<' ? '<' : '>'])];
      const order = temp(ctx);
      return [new Struct('$pl:lex', [a, b, order]), new Struct('not_unify', [order, goal.name === '@=<' ? '>' : '<'])];
    }
    case '=../2':
      ctx.need('$pl:univ');
      return [new Struct('$pl:univ', [a, b])];
    case 'atom_chars/2': case 'atom_codes/2': case 'atom_concat/3': return [goal];
    case 'number_chars/2':
      ctx.need('$pl:number_chars');
      return [new Struct('$pl:number_chars', goal.args)];
    case 'string_codes/2': case 'string_concat/3': case 'string_length/2': case 'contains_text/2':
      ctx.need(`$pl:${goal.name}`);
      return [new Struct(`$pl:${goal.name}`, goal.args)];
    case '$pl:setof_sort/2':
      ctx.need('$pl:sort');
      return [new Struct('$pl:sort', goal.args)];
    default:
      if (library.has(keyOf(goal))) {
        const helper = LIBRARY_BUILTINS.get(keyOf(goal));
        ctx.need(helper);
        return [new Struct(helper, goal.args)];
      }
      if (ctx.prefix !== null) ctx.demand(goal, ctx.bound, ctx.prefix);
      return [lsGoal(goal)];
  }
}

// An arithmetic expression as an LS expression, with the goals that compute
// its parts first: a variable may be bound to an expression, which the
// evaluator computes, and some functors need their types checked.
function arith(term, ctx, goals) {
  if (typeof term === 'bigint' || typeof term === 'number') return term;
  if (term instanceof Var) {
    ctx.need('$pl:eval');
    const value = temp(ctx);
    goals.push(new Struct('once', [new Struct('or', [conjunction([new Struct('is_number', [term]), new Struct('unify', [value, term])]),
      new Struct('$pl:eval', [term, value])])]));
    return value;
  }
  if (typeof term === 'string' && CONSTANTS.has(term)) return term;
  if (term instanceof Struct && DIRECT.has(keyOf(term))) return direct(DIRECT.get(keyOf(term)), term.args.map((arg) => arith(arg, ctx, goals)));
  if (term instanceof Struct && CHECKED.has(keyOf(term))) {
    const helper = CHECKED.get(keyOf(term));
    ctx.need(helper);
    const values = term.args.map((arg) => {
      const value = arith(arg, ctx, goals);
      if (typeof value !== 'object' || value instanceof Var) return value;
      const named = temp(ctx);
      goals.push(new Struct('is', [named, value]));
      return named;
    });
    const result = temp(ctx);
    goals.push(new Struct(helper, [...values, result]));
    return result;
  }
  // Anything else is evaluated, or refused, when the rule runs.
  ctx.need('$pl:eval');
  const value = temp(ctx);
  goals.push(new Struct('$pl:eval', [term, value]));
  return value;
}

// aggregate_all(Template, Producer, Result) over the distinct tuples of the
// producer's own variables: those it does not share with the goals before
// it, renamed apart so that no later goal or head sees them.
function aggregate(goal, ctx) {
  const [template, producer, result] = goal.args;
  const outer = new Set([...ctx.bound, ...ctx.groups]);
  const own = new Map();
  for (const v of [...varsOf(template).values(), ...varsOf(producer).values()]) {
    if (!outer.has(v.name) && !own.has(v.name)) own.set(v.name, isAnonymous(v) ? temp(ctx) : new Var(`${v.name}__${ctx.clause.counter.n++}`));
  }
  const goals = conjuncts(rename(producer, own));
  const item = template instanceof Struct ? rename(template.args[0], own) : null;
  const { bound } = modes(goals, new Set(outer));
  if (item !== null && !boundIn(item, bound)) {
    throw new EyemindError(`${ctx.clause.file}: line ${ctx.clause.line}: Prolog: the producer of aggregate_all/3 must bind every variable of its template ${writePlTerm(template)}`);
  }
  const inner = compileGoals(goals, { ...ctx, bound: new Set(outer), prefix: ctx.prefix === null ? null : [...ctx.prefix] });
  const tuple = listFromItems([...own.values()]);
  const collected = temp(ctx), distinct = temp(ctx), value = temp(ctx);
  const kind = template === 'count' ? 'count' : template.name;
  const helper = kind === 'list' ? '$pl:items' : `$pl:${kind}`;
  ctx.need('$pl:distinct');
  ctx.need(helper);
  return [
    new Struct('findall_sorted', [kind === 'count' ? tuple : listFromItems([tuple, item]), conjunction(inner), collected]),
    new Struct('$pl:distinct', [collected, distinct]),
    new Struct(helper, [distinct, value]),
    new Struct('unify', [result, value]),
  ];
}

// ---------------------------------------------------------------- Program text

function statementText(kind, head, body) {
  const goals = body.length === 1 ? js(body[0]) : `[${body.map(js).join(', ')}]`;
  if (kind === 'fact') return `fact(${js(head)})`;
  if (kind === 'query') return `query(${js(head)})`;
  if (kind === 'backward') return `implied_by(${js(head)}, ${body.length ? goals : "'true'"})`;
  return `${kind === 'restricted' ? 'restricted' : 'implies'}(${goals}, ${js(head)})`;
}

// Explicit constructors keep quoted names, floats and reserved JS names safe.
function js(term) {
  if (term instanceof Var) return `vars(${JSON.stringify(term.name)})`;
  if (term instanceof Struct) return `struct(${JSON.stringify(term.name)}, ${term.args.map(js).join(', ')})`;
  if (typeof term === 'bigint') return `${term}n`;
  if (typeof term === 'number') return `float(${floatText(term)})`;
  return JSON.stringify(term);
}

// ---------------------------------------------------------------- Answers

// A term in Prolog's canonical text: atoms bare when they can be, strings
// double-quoted, compounds in functional notation and lists in brackets.
export function writePlTerm(term) {
  if (term instanceof Var) return isAnonymous(term) ? '_' : term.name.replace(/'$/, '');
  if (typeof term === 'bigint') return String(term);
  if (typeof term === 'number') return realText(term);
  if (term === EMPTY) return '[]';
  if (typeof term === 'string') return atomText(term);
  if (term.name === STRING && term.args.length === 1 && typeof term.args[0] === 'string') return quoteText(term.args[0], '"');
  if (term.name === '.' && term.args.length === 2) {
    const items = [];
    let tail = term;
    while (tail instanceof Struct && tail.name === '.' && tail.args.length === 2) {
      items.push(writePlTerm(tail.args[0]));
      tail = tail.args[1];
    }
    if (tail !== EMPTY && !(tail instanceof Var)) throw new EyemindError(`Prolog: [${items.join(', ')} | ${writePlTerm(tail)}] is not a list: its tail is neither a list nor a variable`);
    return `[${items.join(', ')}${tail === EMPTY ? '' : ` | ${writePlTerm(tail)}`}]`;
  }
  return `${atomText(unescape(term.name, term.args.length))}(${term.args.map(writePlTerm).join(', ')})`;
}

// A real as its shortest decimal digits, always with a fraction or an
// exponent, which has no sign or leading zeros of its own: 1e21, 4.8e-5.
const realText = (value) => floatText(value === 0 ? 0 : value).replace(/e([+-])0*(\d)/, (_, sign, digit) => `e${sign === '-' ? '-' : ''}${digit}`);

// A record on one line when it fits in 88 columns. Otherwise a list of
// plain values fills lines, and other lists and compounds put one item per
// line, indented by four spaces; a one-argument compound keeps its argument
// beside it. Answer bindings go one per line.
function layout(term, indent = 0, broken = false) {
  const inline = writePlTerm(term);
  if ((!broken || term === EMPTY) && indent + [...inline].length <= 88) return inline;
  if (!(term instanceof Struct) || term.name === STRING) return inline;
  const padding = ' '.repeat(indent + 4), items = listItems(term);
  if (items !== null) {
    if (items.every((item) => !(item instanceof Struct) || (item.name === STRING && item.args.length === 1))) {
      const lines = [padding];
      items.forEach((item, at) => {
        const text = `${writePlTerm(item)}${at + 1 < items.length ? ',' : ''}`;
        if (lines.at(-1).length > padding.length && [...lines.at(-1)].length + 1 + [...text].length > 88) lines.push(padding + text);
        else lines[lines.length - 1] += (lines.at(-1).length > padding.length ? ' ' : '') + text;
      });
      return `[\n${lines.join('\n')}\n${' '.repeat(indent)}]`;
    }
    return `[\n${items.map((item) => padding + layout(item, indent + 4)).join(',\n')}\n${' '.repeat(indent)}]`;
  }
  if (term.name === '.' && term.args.length === 2) return inline;
  const name = atomText(unescape(term.name, term.args.length));
  if (term.args.length === 1) return `${name}(${layout(term.args[0], indent)})`;
  return `${name}(\n${term.args.map((arg) => padding + layout(arg, indent + 4)).join(',\n')}\n${' '.repeat(indent)})`;
}

function listItems(term) {
  const items = [];
  while (term instanceof Struct && term.name === '.' && term.args.length === 2) {
    items.push(term.args[0]);
    term = term.args[1];
  }
  return term === EMPTY && items.length ? items : null;
}

const atomText = (name) => /^[a-z][A-Za-z0-9_]*$/.test(name) ? name : quoteText(name, "'");

function quoteText(text, delimiter) {
  let out = delimiter;
  for (const ch of text) {
    const code = ch.codePointAt(0);
    if (ch === delimiter || ch === '\\') out += `\\${ch}`;
    else if (ch === '\n') out += '\\n';
    else if (ch === '\r') out += '\\r';
    else if (ch === '\t') out += '\\t';
    else if (code < 0x20 || (code >= 0x7f && code <= 0x9f) || code === 0x2028 || code === 0x2029 || (code >= 0xd800 && code <= 0xdfff)) {
      out += `\\u${code.toString(16).padStart(4, '0')}`;
    } else out += ch;
  }
  return out + delimiter;
}

// A Prolog predicate's own name, for an LS name renamed with $.
function plName(term, renamed) {
  if (typeof term === 'string') return renamed.has(`${term}/0`) ? term.slice(1) : term;
  if (term instanceof Struct && renamed.has(`${term.name}/${term.args.length}`)) return new Struct(term.name.slice(1), term.args);
  return term;
}

function substitute(term, values) {
  if (term instanceof Var) return values.has(term.name) ? values.get(term.name) : term;
  if (term instanceof Struct) return new Struct(term.name, term.args.map((arg) => substitute(arg, values)));
  return term;
}

function isGroundTerm(term) {
  if (term instanceof Var) return false;
  if (term instanceof Struct) return term.args.every(isGroundTerm);
  return true;
}

// The output of a Prolog run: each query's answers and each goal check's
// result, in order; without requests, the facts the rules derive.
export function writePl(result, loaded) {
  const { requests, renamed } = loaded.compiled;
  const answers = result.answers.map((text) => readTerm(text));
  const numbered = requests.filter((r) => r.n !== undefined);
  if (!numbered.length) {
    const lines = [];
    for (const term of answers) {
      const name = typeof term === 'string' ? term : term?.name;
      if (typeof name !== 'string' || name.startsWith('$pl:') || name === 'false') continue;
      lines.push(`${layout(plName(term, renamed))}.`);
    }
    return lines.length ? `${lines.join('\n')}\n` : '';
  }
  const found = new Map(numbered.map((r) => [r.n, []]));
  for (const term of answers) {
    if (!(term instanceof Struct)) continue;
    if (term.name === '$pl:answer' || term.name === '$pl:check') found.get(Number(term.args[0]))?.push(term.args[1] ?? null);
  }
  const blocks = [];
  for (const request of numbered) {
    const got = found.get(request.n);
    if (request.kind === 'check') {
      blocks.push(`% Goal check ${request.n}\ncheck_result(${request.n}, ${got.length ? 'true' : 'false'}).`);
      continue;
    }
    const lines = [`% Answer ${request.n}`], seen = new Set();
    // Answers are facts when every goal calls an ordinary predicate and no
    // goal has an anonymous variable.
    // The goals as the query writes them, before the extensions are lowered.
    const goals = request.written ?? request.goals;
    const plain = goals.every((goal) => (typeof goal === 'string' || goal instanceof Struct) && !isBuiltin(keyOf(goal)) &&
      !LOWERED.has(keyOf(goal)) && !(goal instanceof Struct && PLAIN.has(goal.name)) &&
      !(goal instanceof Struct && (SPECIAL_NAMES.has(goal.name) || goal.name === '\\+')) && [...varsOf(goal).values()].every((v) => !isAnonymous(v)));
    for (const list of got) {
      const items = [];
      for (let t = list; t instanceof Struct && t.name === '.'; t = t.args[1]) items.push(t.args[0]);
      const values = new Map(request.variables.map((v, i) => [v.name, items[i]]));
      const shown = plain ? request.variables : request.variables.filter((v) => !v.name.startsWith('_'));
      const open = shown.filter((v) => !isGroundTerm(values.get(v.name)));
      if (open.length) {
        throw new EyemindError(`${request.file}: line ${request.line}: Prolog: an answer of query ${request.n} leaves ${open.map((v) => v.name.replace(/'$/, '')).join(', ')} unbound`);
      }
      const bindings = listFromItems(shown.map((v) => new Struct('binding', [new Struct(STRING, [v.name.replace(/'$/, '')]), values.get(v.name)])));
      const texts = plain
        ? goals.map((goal) => `${layout(substitute(goal, values))}.`)
        : [`answer(${request.n}, ${layout(bindings, 0, true)}).`];
      for (const line of texts) {
        if (seen.has(line)) continue;
        seen.add(line);
        lines.push(line);
      }
    }
    if (!got.length) lines.push(`no_answer(${request.n}).`);
    blocks.push(lines.join('\n'));
  }
  return `${blocks.join('\n\n')}\n`;
}
