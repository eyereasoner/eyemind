// Lists and recursion that makes new values, for Logic Markdown (MD-SPEC
// Sections 3.5 and 4.3): how a list is read and shown, the rules behind in and
// length, and the counter that keeps every recursion finite.
import { Struct, Var, listFromItems, properListItems } from './terms.js';
import { VALUES } from './md-lines.js';
import { write } from './writer.js';

const EMPTY = '[]';
export const isList = (term) => term === EMPTY || (term instanceof Struct && term.name === '.' && term.args.length === 2);

// The variables of terms, also those inside lists, each once.
export function variablesOf(terms, found = new Set()) {
  for (const term of terms) {
    if (term instanceof Var) found.add(term);
    else if (term instanceof Struct) variablesOf(term.args, found);
  }
  return found;
}

// The places between commas. A place that starts with a parenthesis is a list,
// whose own commas do not count; text may have parentheses further on. A lone
// quote gives null, and an unclosed list the text from there.
export function places(text) {
  const found = [];
  let depth = 0, start = 0;
  for (const { 0: token, index } of text.matchAll(new RegExp(VALUES + '|["(),]', 'g'))) {
    if (token === '"') return null;
    if (token === '(' && (depth || !text.slice(start, index).trim())) depth++;
    else if (token === ')' && depth) depth--;
    else if (token === ',' && !depth) {
      found.push(text.slice(start, index).trim());
      start = index + 1;
    }
  }
  return [...found, text.slice(start).trim()];
}

// Whether text on one side of a comparison is a list and no calculation: it is
// empty, has a comma of its own or ends with the rest of another list.
export function readsAsList(text) {
  if (!/^\(.*\)$/s.test(text) || places(text).length > 1) return false;
  const inside = places(text.slice(1, -1));
  return inside !== null && (inside.length > 1 || inside[0] === '');
}

// The term for the text of a list. item reads one value, and refuse reports an
// error. A rule head can put known lists anywhere: join takes those parts.
export function listTerm(text, item, refuse, join = null) {
  if (!text.endsWith(')')) refuse('close the list ' + text + ' with a parenthesis');
  const parts = places(text.slice(1, -1));
  if (parts.length === 1 && parts[0] === '') return EMPTY;
  const spread = (part) => part.startsWith('...');
  if (join && (parts.slice(0, -1).some(spread) || (parts.length === 1 && spread(parts[0])))) {
    return join(listFromItems(parts.map((part) => {
      if (spread(part) && !part.startsWith('...?')) refuse('... puts the values of a variable in a list, as in (...?done, ?next)');
      return spread(part) ? new Struct('all', [item(part.slice(3))]) : new Struct('one', [item(part)]);
    })));
  }
  const rest = parts.at(-1).startsWith('...') ? parts.pop().slice(3) : null;
  if (parts.some((part) => part.startsWith('...'))) refuse('only the last place of a list can hold the rest of it, as in (?first, ...?rest); in a rule head ... can stand anywhere');
  if (rest !== null && !parts.length) refuse('a list with a rest starts with a value, as in (?first, ...?rest)');
  if (rest !== null && !rest.startsWith('?')) refuse('the rest of a list is a variable, as in (?first, ...?rest)');
  return listFromItems(parts.map(item), rest === null ? EMPTY : item(rest));
}

// A list as a page writes it. Text with parentheses needs quotes inside one.
export function showList(list, show) {
  const items = [];
  for (; list instanceof Struct && isList(list); list = list.args[1]) {
    const [value] = list.args;
    items.push(typeof value === 'string' && value !== EMPTY && /[()]/.test(value) ? show(value, true) : show(value));
  }
  if (list !== EMPTY) items.push('...' + show(list));
  return '(' + items.join(', ') + ')';
}

// The parts of a joined list, as a page writes them.
export const showParts = (parts, show) => '(' + properListItems(parts).map(({ name, args }) => (name === 'all' ? '...' : '') + show(args[0])).join(', ') + ')';

// What in and length ask. Anything but a list ends the run, as a condition that
// merely failed would read as a no.
export const LIST_RULES = String.raw`
implied_by(struct('md:in', X, L), [once(or(struct('md:list', L), raise_error('lists: in needs a list'))), struct('md:member', X, L)])
implied_by(struct('md:list', []), 'true')
implied_by(struct('md:list', [_, ..._]), 'true')
implied_by(struct('md:member', X, [X, ..._]), 'true')
implied_by(struct('md:member', X, [_, ...L]), struct('md:member', X, L))
implied_by(struct('md:length', L, N), [once(or(struct('md:list', L), raise_error('lists: length needs a list'))), univ(T, ['all', ...L]), functor(T, _, N)])
implied_by(struct('md:join', [], []), 'true')
implied_by(struct('md:join', [struct('one', X), ...Ps], [X, ...L]), struct('md:join', Ps, L))
implied_by(struct('md:join', [struct('all', A), ...Ps], L), [once(or(struct('md:list', A), raise_error('lists: ... needs a list'))), struct('md:join', Ps, B), struct('md:append', A, B, L)])
implied_by(struct('md:append', [], L, L), 'true')
implied_by(struct('md:append', [X, ...A], B, [X, ...L]), struct('md:append', A, B, L))
`.trim();

const subterms = (term, found = new Set()) => {
  found.add(write(term));
  if (term instanceof Struct) for (const arg of term.args) subterms(arg, found);
  return found;
};

// Whether a rule can conclude a value that no fact has yet: the result of a
// calculation, a thing that some introduces or a list that it puts together.
export function creates({ heads, positive, tests, some, joins }) {
  if (joins.length) return true;
  const known = variablesOf(positive.flatMap(({ args }) => args));
  if (some.size || tests.some(({ symbol, left, right }) => symbol === '=' && right.calculated && left.value instanceof Var && !known.has(left.value))) return true;
  const given = new Set(positive.flatMap(({ args }) => args.flatMap((arg) => [...subterms(arg)])));
  return heads.some(({ args }) => args.some((arg) => isList(arg) && variablesOf([arg]).size > 0 && !given.has(write(arg))));
}

const conditionsOf = ({ positive, negative, totals = [] }) => [...positive, ...negative, ...totals.flatMap(({ atoms }) => atoms)];

// The relations that depend on a relation which they also lead to.
function roundOf(name, rules) {
  const reach = (from, next) => {
    const seen = new Set(), pending = [from];
    for (const relation of pending) for (const other of next(relation)) {
      if (!seen.has(other)) { seen.add(other); pending.push(other); }
    }
    return seen;
  };
  const below = reach(name, (relation) => rules.filter(({ heads }) => heads.some((head) => head.name === relation)).flatMap((rule) => conditionsOf(rule).map((goal) => goal.name)));
  const above = reach(name, (relation) => rules.filter((rule) => conditionsOf(rule).some((goal) => goal.name === relation)).flatMap(({ heads }) => heads.map((head) => head.name)));
  return new Set([...below].filter((relation) => above.has(relation)));
}

// Each variable as another one plus a whole number, as equalities of a rule say.
function steps(tests) {
  const known = new Map();
  const follow = (variable) => {
    let add = 0n;
    for (let from; (from = known.get(variable));) [variable, add] = [from[0], add + from[1]];
    return [variable, add];
  };
  for (const { symbol, left, right } of tests) {
    const { name, args = [] } = right.value instanceof Struct ? right.value : {};
    if (symbol !== '=' || !(left.value instanceof Var) || !['add', 'sub'].includes(name)) continue;
    const [from, by] = name === 'add' && typeof args[0] === 'bigint' ? [args[1], args[0]] : args;
    if (!(from instanceof Var) || typeof by !== 'bigint' || known.has(left.value) || follow(from)[0] === left.value) continue;
    known.set(left.value, [from, name === 'add' ? by : -by]);
  }
  return follow;
}

// A recursive rule that creates values must count its rounds, or it could go on
// for ever. The counter is one place of each relation in the recursion, which
// goes up by a whole number to a limit that stands outside the recursion, or
// down to one. Returns the variables of the rule that count, null without
// recursion, and undefined when nothing counts.
export function counters(rule, rules) {
  const [head] = rule.heads;
  if (!head) return null;
  const round = roundOf(head.name, rules);
  if (!conditionsOf(rule).some(({ name }) => round.has(name))) return null;
  const inside = rules.filter((other) => other.heads.some(({ name }) => round.has(name)) && conditionsOf(other).some(({ name }) => round.has(name)));
  // An absence, a total or a choice within the recursion has no order of rounds.
  if (inside.some((other) => other.heads.length !== 1 || other.bounds.length || other.denied.length || conditionsOf(other).length !== other.positive.length &&
    conditionsOf({ positive: [], negative: other.negative, totals: other.totals }).some(({ name }) => round.has(name)))) return undefined;
  const width = new Map(inside.flatMap(({ heads, positive }) => [...heads, ...positive]).filter(({ name }) => round.has(name)).map(({ name, args }) => [name, args.length]));
  const names = [...width.keys()];
  const counts = (other, at, up) => {
    const goals = other.positive.filter(({ name }) => round.has(name)), [about] = other.heads;
    if (![about, ...goals].every(({ name }) => at.has(name))) return true;
    const follow = steps(other.tests), place = ({ name, args }) => args[at.get(name)];
    if (![about, ...goals].every((goal) => place(goal) instanceof Var)) return false;
    const [root, last] = follow(place(about)), growing = creates(other);
    for (const goal of goals) {
      const [from, add] = follow(place(goal)), step = up ? last - add : add - last;
      if (from !== root || (growing ? step <= 0n : step < 0n)) return false;
    }
    if (!growing) return true;
    const outside = variablesOf(other.positive.filter(({ name }) => !round.has(name)).flatMap(({ args }) => args));
    const limit = ({ value, variables }) => (variables.size ? [...variables].every((variable) => outside.has(variable)) : value !== undefined && !(value instanceof Var));
    return other.tests.some(({ symbol, left, right }) => {
      const below = ['<', '<='].includes(symbol) === up ? [left, right] : [right, left];
      return ['<', '<=', '>', '>='].includes(symbol) && below[0].value instanceof Var && follow(below[0].value)[0] === root && limit(below[1]);
    });
  };
  const search = (index, at, up) => {
    if (index === names.length) return at;
    for (let i = 0; i < width.get(names[index]); i++) {
      const next = new Map([...at, [names[index], i]]);
      if (inside.every((other) => counts(other, next, up)) && search(index + 1, next, up)) return search(index + 1, next, up);
    }
    return null;
  };
  const at = search(0, new Map(), true) ?? search(0, new Map(), false);
  return at ? [...new Set(rule.positive.filter(({ name }) => round.has(name)).map(({ name, args }) => args[at.get(name)]))] : undefined;
}
