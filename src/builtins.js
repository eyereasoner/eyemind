// The pure primitives.
//
// Only pure primitives belong here. Collections, call and negation are
// controls handled by the solver and explicitly distinguished in proof
// documents.
//
// A test decides a goal at most once: it is handed the goal's arguments, the
// same arguments dereferenced, the substitution and a bind function, and says
// whether the goal holds. Any bindings it made on the way to failing are
// undone for it. A relation can hold several times: it is a generator that
// yields once per solution, and the solver undoes the bindings of one
// solution before asking for the next.
import * as arith from './arith.js';
import {
  EyemindError, Struct, Var, codePoints, compareTerms, copyResolved, deref, identical, isCallable, isGround,
  isGroundButAnonymous, key, listFromItems, properListItems, unify,
} from './terms.js';
import { DIGESTS, utf8 } from './digest.js';
import { canonicalGraph, closedGraph } from './ls-jsonld-graph.js';
import { floatText, write } from './writer.js';
import { isXmlContent } from './xml.js';

function comparison(holds) {
  return (args, resolved, env) => holds(arith.compare(args[0], args[1], env));
}

function same(args, env) {
  return identical(args[0], args[1], env);
}

function notUnify(args, resolved, env) {
  const mark = env.mark();
  const unifies = unify(args[0], args[1], env);
  env.undo(mark);
  return !unifies;
}

function boundedInteger(term, low, high) {
  if (typeof term !== 'bigint' || term < 0n) throw new EyemindError('expected a nonnegative integer');
  if (term < BigInt(low) || term > BigInt(high)) throw new EyemindError(`integer outside ${low}..${high}`);
  return Number(term);
}

let functorSerial = 0;

function functor(args, resolved, env, bind) {
  const [term, name, arity] = resolved;
  if (!(term instanceof Var)) {
    if (term instanceof Struct) return bind(args[1], term.name) && bind(args[2], BigInt(term.args.length));
    return bind(args[1], term) && bind(args[2], 0n);
  }
  const count = boundedInteger(arity, 0, 1024);
  if (name instanceof Var) throw new EyemindError('functor/3 needs a bound name');
  if (count > 0 && typeof name !== 'string') throw new EyemindError('functor/3 needs an atom name');
  if (name instanceof Struct) throw new EyemindError('functor/3 needs an atomic name');
  // Unique names across primitive invocations preserve variable isolation.
  functorSerial++;
  if (count === 0) return bind(args[0], name);
  const fresh = [];
  for (let i = 0; i < count; i++) fresh.push(new Var(`_functor${functorSerial}_${i}`));
  return bind(args[0], new Struct(name, fresh));
}

function arg(args, resolved, env, bind) {
  const [position, term] = resolved;
  const index = boundedInteger(position, 1, 1024);
  if (term instanceof Var) throw new EyemindError('arg/3 needs a bound term');
  return term instanceof Struct && index <= term.args.length && bind(args[2], term.args[index - 1]);
}

function univ(args, resolved, env, bind) {
  const term = resolved[0];
  if (!(term instanceof Var)) {
    if (term instanceof Struct) return bind(args[1], listFromItems([term.name, ...term.args]));
    return bind(args[1], listFromItems([term]));
  }
  let items = properListItems(args[1], env);
  items = items === null ? null : items.map((item) => deref(item, env));
  if (!items || !items.length || items[0] instanceof Var || (items.length > 1 && typeof items[0] !== 'string')) {
    throw new EyemindError('univ/2 needs a nonempty bound term list');
  }
  return bind(args[0], items.length === 1 ? items[0] : new Struct(items[0], items.slice(1)));
}

function atomText(name, codes) {
  return (args, resolved, env, bind) => {
    const term = resolved[0];
    if (typeof term === 'string') {
      const items = codes ? codePoints(term).map(BigInt) : Array.from(term);
      return bind(args[1], listFromItems(items));
    }
    const items = properListItems(args[1], env);
    if (items === null) throw new EyemindError(`${name} needs a proper list`);
    const chars = [];
    for (let item of items) {
      item = deref(item, env);
      if (codes) {
        chars.push(String.fromCodePoint(boundedInteger(item, 0, 0x10ffff)));
      } else {
        if (typeof item !== 'string' || Array.from(item).length !== 1) {
          throw new EyemindError('atom_chars/2 needs characters');
        }
        chars.push(item);
      }
    }
    return bind(args[0], chars.join(''));
  };
}

// A number's text: an optional sign, digits, and a fraction or an exponent for
// a float. Leading zeros are allowed, as in RDF's lexical forms.
const NUMBER_TEXT = /^[+-]?(?:([0-9]+)|(?:[0-9]+\.[0-9]*|\.[0-9]+)(?:[eE][+-]?[0-9]+)?|[0-9]+[eE][+-]?[0-9]+)$/;

// number_chars(?N, +L) reads the characters as an integer or a float, and
// fails on other text; number_chars(+N, -L) spells N in its canonical text. A
// bound list is read even when N is bound, so '007' gives 7 either way.
function numberChars(args, resolved, env, bind) {
  const number = resolved[0];
  if (!(number instanceof Var) && typeof number !== 'bigint' && typeof number !== 'number') {
    throw new EyemindError('number_chars/2 needs a number or an unbound first argument');
  }
  const items = properListItems(args[1], env)?.map((item) => deref(item, env));
  if (!items || items.some((item) => item instanceof Var)) {
    if (number instanceof Var) throw new EyemindError('number_chars/2 needs a number or a proper list of characters');
    const text = typeof number === 'bigint' ? number.toString() : floatText(number);
    return bind(args[1], listFromItems(Array.from(text)));
  }
  if (items.some((item) => typeof item !== 'string' || Array.from(item).length !== 1)) {
    throw new EyemindError('number_chars/2 needs characters');
  }
  const text = items.join('');
  const match = NUMBER_TEXT.exec(text);
  if (!match) return false;
  if (match[1] !== undefined) return bind(args[0], BigInt(text));
  const value = Number(text);
  // Text too large for a finite float names no number term.
  if (!Number.isFinite(value)) return false;
  return bind(args[0], value);
}

function atomLength(args, resolved, env, bind) {
  if (typeof resolved[0] !== 'string') throw new EyemindError('atom_length/2 needs a bound atom');
  return bind(args[1], BigInt(Array.from(resolved[0]).length));
}

function compare(args, resolved, env, bind) {
  const order = compareTerms(copyResolved(args[1], env), copyResolved(args[2], env));
  return bind(args[0], order < 0 ? '<' : order > 0 ? '>' : '=');
}

function is(args, resolved, env, bind) {
  return bind(args[0], arith.evaluate(args[1], env));
}

// Regular expressions use ECMAScript's syntax and matching (ECMA-262), always
// in its Unicode mode, so a pattern means the same on every host. A pattern
// compiles once.
const patterns = new Map();

function compilePattern(source, flags) {
  try {
    return new RegExp(source, flags);
  } catch (error) {
    // Older engines can apply inline modifiers as RegExp flags when one
    // group encloses the whole pattern. Compiling its body on its own also
    // rejects a partial group, whose closing parenthesis would be unmatched.
    const group = /^\(\?([ims]+):([\s\S]*)\)$/.exec(source);
    if (!group) throw error;
    return new RegExp(group[2], flags + group[1]);
  }
}

function pattern(name, term, global) {
  if (typeof term !== 'string') throw new EyemindError(`${name} needs an atom pattern`);
  const cacheKey = `${global ? 'g' : '-'}${term}`;
  let compiled = patterns.get(cacheKey);
  if (compiled === undefined) {
    try {
      compiled = compilePattern(term, global ? 'gu' : 'u');
    } catch (error) {
      throw new EyemindError(`${name} needs a valid regular expression: ${error.message}`);
    }
    if (patterns.size > 1000) patterns.clear();
    patterns.set(cacheKey, compiled);
  }
  compiled.lastIndex = 0;
  return compiled;
}

function text(name, term, what = 'text') {
  if (typeof term !== 'string') throw new EyemindError(`${name} needs an atom ${what}`);
  return term;
}

// regex_match(+P, +T): some part of T matches P.
function regexMatch(args, resolved) {
  return pattern('regex_match/2', resolved[0], false).test(text('regex_match/2', resolved[1]));
}

// regex_replace(+P, +T, +R, ?Out): Out is T with every match of P replaced
// by R, where $& is the match, $1 ... $99 and $<name> its groups, $` and $'
// the text before and after it, and $$ a dollar sign.
function regexReplace(args, resolved, env, bind) {
  const compiled = pattern('regex_replace/4', resolved[0], true);
  const source = text('regex_replace/4', resolved[1]);
  const replacement = text('regex_replace/4', resolved[2], 'replacement');
  return bind(args[3], source.replace(compiled, replacement));
}

// atom_lower(+A, ?L), atom_upper(+A, ?U): Unicode default case conversion,
// with its full mappings, so 'ß' becomes 'SS', and no locale.
function caseConversion(name, convert) {
  return (args, resolved, env, bind) => bind(args[1], convert(text(name, resolved[0], 'atom')));
}

// digest(+Algorithm, +A, ?Hex): the lowercase hexadecimal digest of A's UTF-8
// bytes, by md5, sha1, sha256, sha384 or sha512.
function digest(args, resolved, env, bind) {
  const algorithm = DIGESTS.get(resolved[0]);
  if (algorithm === undefined) throw new EyemindError(`digest/3 needs md5, sha1, sha256, sha384 or sha512, not ${write(resolved[0])}`);
  return bind(args[2], algorithm(utf8(text('digest/3', resolved[1], 'atom'))));
}

// term_text(+T, ?A): A is the canonical text of the ground term T.
function termText(args, resolved, env, bind) {
  if (!isGround(args[0], env)) throw new EyemindError('term_text/2 needs a ground term');
  return bind(args[1], write(copyResolved(args[0], env)));
}

// IEEE-754 exceptional values are atoms, keeping core numbers finite.
// The conversion is explicit, like float(N) in arithmetic expressions.
function float64(args, resolved, env, bind) {
  const [op, a, b] = resolved;
  if (!['parse', 'compare', 'trunc', 'convert', 'add', 'sub', 'mul', 'div', 'neg', 'abs', 'ceil', 'floor', 'round'].includes(op)) {
    throw new EyemindError(`float64/4: unknown operation ${write(op)}`);
  }
  const special = { INF: Infinity, '-INF': -Infinity, NaN: NaN };
  const decode = (v) => typeof v === 'number' || typeof v === 'bigint' ? Number(v)
    : typeof v === 'string' && Object.hasOwn(special, v) ? special[v] : undefined;
  const encode = (v) => Number.isNaN(v) ? 'NaN' : v === Infinity ? 'INF' : v === -Infinity ? '-INF' : v;
  const y = decode(b);
  if (y === undefined) return false;
  if (op === 'parse') {
    if (typeof a !== 'string' || !/^[\t\n\r ]*(?:[+-]?(?:INF|(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?)|NaN)[\t\n\r ]*$/.test(a)) return false;
    const text = a.trim();
    return bind(args[3], encode(/^[+]?INF$/.test(text) ? Infinity : text === '-INF' ? -Infinity : Number(text)));
  }
  const x = decode(a);
  if (x === undefined) return false;
  if (op === 'compare') return bind(args[3], Number.isNaN(x) || Number.isNaN(y) ? 'unordered' : x < y ? '<' : x > y ? '>' : '=');
  if (op === 'trunc') return Number.isFinite(x) && bind(args[3], BigInt(Math.trunc(x)));
  const operations = {
    convert: () => x, add: () => x + y, sub: () => x - y, mul: () => x * y, div: () => x / y,
    neg: () => -x, abs: () => Math.abs(x), ceil: () => Math.ceil(x), floor: () => Math.floor(x), round: () => Math.round(x),
  };
  return bind(args[3], encode(operations[op]()));
}

const isNumberValue = (term) => typeof term === 'bigint' || typeof term === 'number';

export const TESTS = new Map([
  ['true/0', () => true],
  ['fail/0', () => false],
  ['false/0', () => false],
  ['raise_error/1', (args, resolved) => { throw new EyemindError(text('raise_error/1', resolved[0])); }],
  ['unify/2', (args, resolved, env, bind) => bind(args[0], args[1])],
  ['not_unify/2', notUnify],
  ['identical/2', (args, resolved, env) => same(args, env)],
  ['not_identical/2', (args, resolved, env) => !same(args, env)],
  ['is/2', is],
  ['eq/2', comparison((n) => n === 0)],
  ['ne/2', comparison((n) => n !== 0)],
  ['lt/2', comparison((n) => n < 0)],
  ['le/2', comparison((n) => n <= 0)],
  ['gt/2', comparison((n) => n > 0)],
  ['ge/2', comparison((n) => n >= 0)],
  ['is_var/1', (args, resolved) => resolved[0] instanceof Var],
  ['is_nonvar/1', (args, resolved) => !(resolved[0] instanceof Var)],
  ['is_ground/1', (args, resolved, env) => isGround(args[0], env)],
  ['is_atom/1', (args, resolved) => typeof resolved[0] === 'string'],
  ['is_number/1', (args, resolved) => isNumberValue(resolved[0])],
  ['is_int/1', (args, resolved) => typeof resolved[0] === 'bigint'],
  ['is_float/1', (args, resolved) => typeof resolved[0] === 'number'],
  ['is_compound/1', (args, resolved) => resolved[0] instanceof Struct],
  ['functor/3', functor],
  ['arg/3', arg],
  ['univ/2', univ],
  ['atom_chars/2', atomText('atom_chars/2', false)],
  ['atom_codes/2', atomText('atom_codes/2', true)],
  ['atom_length/2', atomLength],
  ['number_chars/2', numberChars],
  ['compare/3', compare],
  ['atom_lower/2', caseConversion('atom_lower/2', (a) => a.toLowerCase())],
  ['atom_upper/2', caseConversion('atom_upper/2', (a) => a.toUpperCase())],
  ['digest/3', digest],
  ['term_text/2', termText],
  ['rdf_canonical_graph/2', (args, resolved, env, bind) => {
    if (!isGround(resolved[0], env)) return false;
    const value = canonicalGraph(copyResolved(resolved[0], env));
    return value !== null && bind(args[1], value);
  }],
  ['rdf_canonical_subgraph/3', (args, resolved, env, bind) => {
    if (!isGround(resolved[0], env) || !isGround(resolved[1], env)) return false;
    const value = closedGraph(copyResolved(resolved[1], env), copyResolved(resolved[0], env));
    return value !== null && bind(args[2], value);
  }],
  ['float64/4', float64],
  ['regex_match/2', regexMatch],
  ['xml_content/1', (args, resolved) => isXmlContent(text('xml_content/1', resolved[0]))],
  ['regex_replace/4', regexReplace],
]);

// Whether position at falls inside a character of two UTF-16 units.
const splitsCharacter = (value, at) => at > 0 && at < value.length &&
  /[\uD800-\uDBFF]/.test(value[at - 1]) && /[\uDC00-\uDFFF]/.test(value[at]);

function* atomConcat(args, resolved, env, mark) {
  const [left, right, whole] = resolved;
  if (typeof left === 'string' && typeof right === 'string') {
    if (unify(args[2], left + right, env)) yield env;
    else env.undo(mark);
    return;
  }
  if (typeof whole !== 'string') throw new EyemindError('atom_concat/3 needs the result or both operands bound');
  // One known operand leaves at most one split, between two characters.
  if (typeof left === 'string' || typeof right === 'string') {
    const at = typeof left === 'string' ? left.length : whole.length - right.length;
    const fits = typeof left === 'string' ? whole.startsWith(left) : whole.endsWith(right);
    if (fits && !splitsCharacter(whole, at) && unify(args[0], whole.slice(0, at), env) && unify(args[1], whole.slice(at), env)) yield env;
    env.undo(mark);
    return;
  }
  const chars = Array.from(whole);
  for (let i = 0; i <= chars.length; i++) {
    if (unify(args[0], chars.slice(0, i).join(''), env) && unify(args[1], chars.slice(i).join(''), env)) yield env;
    env.undo(mark);
  }
}

// regex_find(+P, +T, ?Groups): one solution per match of P in T, from left
// to right without overlaps; Groups is the match followed by its groups, a
// group that took no part in the match being ''.
function* regexFind(args, resolved, env, mark) {
  const compiled = pattern('regex_find/3', resolved[0], true);
  const source = text('regex_find/3', resolved[1]);
  for (const match of source.matchAll(compiled)) {
    if (unify(args[2], listFromItems(Array.from(match, (group) => group ?? '')), env)) yield env;
    env.undo(mark);
  }
}

const RELATIONS = new Map([['atom_concat/3', atomConcat], ['regex_find/3', regexFind]]);

// Tests that a later binding can make false: is_var(X) holds while X is
// unbound, not_identical(X, a) until X is a, and compare orders a variable
// before every other term. A proof records such a step by the goal as it
// was called, called(Goal), since its final instance need not hold.
export const STATE_TESTS = new Set(['is_var/1', 'not_identical/2', 'compare/3']);
export const PRIMITIVE_KEYS = new Set([...TESTS.keys(), ...RELATIONS.keys()]);

// Whether decide() solves the primitives of this key.
export const isTest = (goalKey) => TESTS.has(goalKey);

// Solve a primitive that has at most one solution: whether it holds, or null
// for one that can have more, which primitive() enumerates.
export function decide(goal, env) {
  const test = TESTS.get(key(goal));
  if (test === undefined) return null;
  const args = goal instanceof Struct ? goal.args : [];
  const mark = env.mark();
  if (test(args, args.map((a) => deref(a, env)), env, (a, b) => unify(a, b, env))) return true;
  env.undo(mark);
  return false;
}

// Solve a primitive goal: a generator yielding env once per solution.
export function* primitive(goal, env) {
  const holds = decide(goal, env);
  if (holds !== null) {
    if (holds) yield env;
    return;
  }
  const relation = RELATIONS.get(key(goal));
  if (relation === undefined) throw new EyemindError(`unsupported primitive ${key(goal)}`);
  yield* relation(goal.args, goal.args.map((a) => deref(a, env)), env, env.mark());
}

// Whether a goal waits (LS-SPEC Section 8.1): it cannot run yet, so its body
// sets it aside and goes on with the goals after it. A called variable waits
// while it is unbound; not(G) while G has a named unbound variable;
// when_ground(Terms, G) while no term of Terms is ground; and a primitive
// while it would raise an error and still has an unbound variable. A goal
// that cannot run for another reason raises its error where it is.
export function waits(goal, env) {
  goal = deref(goal, env);
  if (goal instanceof Var) return true;
  if (!isCallable(goal)) return false;
  const goalKey = key(goal);
  if (goalKey === 'not/1') return !isGroundButAnonymous(goal.args[0], env);
  if (goalKey === 'when_ground/2') {
    const terms = properListItems(goal.args[0], env);
    return terms !== null && !terms.some((term) => isGround(term, env));
  }
  if (!PRIMITIVE_KEYS.has(goalKey) || isGround(goal, env)) return false;
  const mark = env.mark();
  let solutions = null;
  try {
    solutions = primitive(goal, env);
    solutions.next();
    return false;
  } catch (error) {
    if (!(error instanceof EyemindError)) throw error;
    return true;
  } finally {
    solutions?.return();
    env.undo(mark);
  }
}

// Whether a goal is when_ground(Terms, Goal), which runs when its body has
// nothing else left to run, even while it waits.
export const isWhenGround = (goal, env) => {
  goal = deref(goal, env);
  return isCallable(goal) && key(goal) === 'when_ground/2';
};
