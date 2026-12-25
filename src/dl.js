// Typed, function-free Datalog (DL-SPEC.md). A relation always has its
// own LS name, even when the author chose the name of a primitive.
import { EyemindError, Struct, Var, compareTerms } from './terms.js';
import { Program, Source } from './program.js';
import { readTerm } from './reader.js';
import { statementText } from './statement.js';

const comparisons = new Map([['=', 'identical'], ['!=', 'not_identical'], ['<', 'lt'], ['<=', 'le'], ['>', 'gt'], ['>=', 'ge']]);
const identifier = /^[a-zA-Z][a-zA-Z0-9_]*$/;
const fail = (at, message) => { throw new EyemindError(`${at.file}: line ${at.line}: Datalog: ${message}`); };

function read(text, file, declarations, outputs, clauses) {
  const pattern = /\s+|\/\/[^\r\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\r\n]|\\.)*"|[a-zA-Z][a-zA-Z0-9_]*|-?\d+|:-|!=|<=|>=|./gy;
  const tokens = [];
  let line = 1;
  for (const token of text.matchAll(pattern)) {
    const word = token[0];
    if (word === '/' && text[token.index + 1] === '*') fail({ file, line }, 'unterminated block comment');
    if (word === '"') fail({ file, line }, 'unterminated quoted symbol');
    if (!/^(?:\s|\/\/|\/\*)/.test(word)) tokens.push({ word, line, file });
    if (/\r|\n/.test(word)) line += word.split(/\r\n?|\n/).length - 1;
  }
  tokens.push({ word: '', line, file });
  let i = 0;
  const peek = () => tokens[i].word;
  const take = (word) => {
    if (peek() !== word) return false;
    i++;
    return true;
  };
  const expected = (what) => fail(tokens[i], `expected ${what}, found ${peek() || 'end of file'}`);
  const need = (word) => { if (!take(word)) expected(word); };
  const name = () => identifier.test(peek()) ? tokens[i++].word : expected('a name');
  const tuple = (item) => {
    const items = [];
    need('(');
    if (!take(')')) {
      do items.push(item()); while (take(','));
      need(')');
    }
    return items;
  };
  const term = () => {
    const token = tokens[i++];
    const { word } = token;
    if (word.startsWith('"')) {
      try { return JSON.parse(word); } catch { fail(token, 'invalid quoted symbol'); }
    }
    if (/^-?\d+$/.test(word)) return BigInt(word);
    if (identifier.test(word) || word === '_') return new Var(word);
    fail(token, 'expected a variable, quoted symbol or integer');
  };
  const atom = () => ({ at: tokens[i], name: name(), args: tuple(term) });
  while (peek()) {
    const at = tokens[i];
    if (take('.')) {
      if (take('output')) outputs.push({ at, name: name() });
      else if (take('decl')) {
        const relation = name();
        if (declarations.has(relation)) fail(at, `duplicate declaration of ${relation}`);
        const columns = new Set();
        const types = tuple(() => {
          const column = name();
          if (columns.has(column)) fail(at, `duplicate column ${column}`);
          columns.add(column);
          need(':');
          if (!['symbol', 'number'].includes(peek())) expected('symbol or number');
          return name();
        });
        declarations.set(relation, types);
      } else expected('decl or output');
      continue;
    }
    const head = atom();
    const positive = [], negative = [], tests = [];
    if (take(':-')) {
      do {
        if (take('!')) negative.push(atom());
        else if (tokens[i + 1]?.word === '(') positive.push(atom());
        else {
          const left = term();
          if (!comparisons.has(peek())) expected('a comparison operator');
          tests.push({ left, operator: tokens[i++].word, right: term() });
        }
      } while (take(','));
      if (!positive.length) fail(at, 'a rule needs a positive relation in its body');
    }
    need('.');
    clauses.push({ head, positive, negative, tests });
  }
}

function relation(name, args) {
  return args.length ? new Struct('$dl:' + name, args) : '$dl:' + name;
}

function schema(declarations, { name, at }) {
  const types = declarations.get(name);
  if (!types) fail(at, `undeclared relation ${name}`);
  return types;
}

// Check cycles at relation level, even when constants in a rule would
// allow the LS engine to separate individual calls into different strata.
function checkStrata(clauses) {
  const edges = new Map();
  for (const { head, positive, negative } of clauses) {
    if (!edges.has(head.name)) edges.set(head.name, new Set());
    for (const atom of [...positive, ...negative]) edges.get(head.name).add(atom.name);
  }
  for (const { head, negative } of clauses) {
    if (!negative.length) continue;
    const reachable = new Set(negative.map((atom) => atom.name));
    for (const name of reachable) {
      if (name === head.name) fail(head.at, `unstratified negation involving ${name}`);
      for (const next of edges.get(name) ?? []) reachable.add(next);
    }
  }
}

function compileClause({ head, positive, negative, tests }, declarations) {
  const variables = new Map();
  let anonymous = 0;
  const typeOf = (arg) => {
    if (!(arg instanceof Var)) return typeof arg === 'bigint' ? 'number' : 'symbol';
    if (!variables.has(arg.name)) fail(head.at, `variable ${arg.name} needs a positive body relation`);
    return variables.get(arg.name).type;
  };
  const value = (arg) => arg instanceof Var ? variables.get(arg.name).variable : arg;
  const call = (atom, bind = false) => {
    const types = schema(declarations, atom);
    if (types.length !== atom.args.length) fail(atom.at, `${atom.name} expects ${types.length} arguments`);
    return relation(atom.name, atom.args.map((arg, index) => {
      const type = types[index];
      if (arg instanceof Var && arg.name === '_') {
        if (atom === head) fail(atom.at, 'a head cannot contain _');
        return new Var('_' + anonymous++);
      }
      if (bind && arg instanceof Var && !variables.has(arg.name)) {
        variables.set(arg.name, { variable: new Var('V' + variables.size), type });
      }
      if (typeOf(arg) !== type) fail(atom.at, `${atom.name} argument ${index + 1} expects ${type}`);
      return value(arg);
    }));
  };
  const body = positive.map((atom) => call(atom, true));
  for (const { left, operator, right } of tests) {
    const type = typeOf(left);
    if (type !== typeOf(right)) fail(head.at, 'comparison operands must have the same type');
    if (type !== 'number' && !['=', '!='].includes(operator)) fail(head.at, `${operator} requires numbers`);
    body.push(new Struct(comparisons.get(operator), [value(left), value(right)]));
  }
  for (const atom of negative) body.push(new Struct('not', [call(atom)]));
  return new Source(body.length ? 'forward' : 'fact', call(head), body, head.at.line, head.at.file);
}

export function compileDl(inputs) {
  const declarations = new Map(), outputs = [], clauses = [];
  for (const [text, file] of inputs) read(text, file, declarations, outputs, clauses);
  if (!outputs.length) throw new EyemindError('Datalog: specify at least one .output relation');
  const sources = clauses.map((clause) => compileClause(clause, declarations));
  checkStrata(clauses);
  const names = new Set();
  for (const output of outputs) {
    const { name, at } = output;
    if (names.has(name)) fail(at, `duplicate output ${name}`);
    names.add(name);
    const args = schema(declarations, output).map((_, i) => new Var('V' + i));
    sources.push(new Source('query', 'true', [relation(name, args)], at.line, at.file));
  }
  const lines = sources.map(({ kind, head, body }) => kind === 'query'
    ? statementText(kind, body[0], []) : statementText(kind, head, body));
  return { kind: 'dl', program: new Program(sources), prefixes: {}, compiled: { names },
    text: '// Compiled from Datalog to Logic Script.\n\n' + lines.join('\n') + '\n' };
}

// The answer order is independent of the order in which the forward
// engine discovered tuples. Each output gets a separate sorted block.
export function writeDl(result, loaded) {
  const rows = new Map([...loaded.compiled.names].map((name) => ['$dl:' + name, []]));
  for (const text of result.answers) {
    const term = readTerm(text);
    const name = typeof term === 'string' ? term : term.name;
    if (!rows.has(name)) throw new EyemindError('Datalog output requires answers to .output relations');
    rows.get(name).push(term);
  }
  const lines = [];
  for (const [name, terms] of rows) {
    for (const term of terms.sort((a, b) => compareTerms(a, b))) {
      const args = (term.args ?? []).map((arg) => typeof arg === 'bigint' ? String(arg) : JSON.stringify(arg));
      lines.push(`${name.slice(4)}(${args.join(', ')}).`);
    }
  }
  return lines.length ? lines.join('\n') + '\n' : '';
}
