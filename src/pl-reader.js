// Reading Prolog (.pl) text: its tokens and the terms and clauses of the
// operator syntax PL-SPEC.md describes, with the names of the terms LS reads
// as rules escaped. pl.js compiles what it reads.

import { EMPTY, EyemindError, Struct, Var, listFromItems } from './terms.js';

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

export { COMPARISONS, GOAL_SYNTAX, Parser, Reader, STRING, TEMPLATES, escape, unescape };
