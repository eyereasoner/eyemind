// Goals of Logical English rules as terms: their variables, conjunctions and
// relations, the variables a negation stands open for, and the text and the
// dependency components of relations. The passes over a document's rules
// share them.
import { st } from './le-words.js';
import { Struct, Var, conjunction } from './terms.js';
import { write } from './writer.js';

// The variables, each as identity gives it, that occur in negations of the
// goals but nowhere else in the clause, in order of first appearance.
function onlyNegated(head, goals, identity) {
  const outside = new Set(), inside = new Set();
  const visit = (term, negated) => {
    if (term instanceof Var) (negated ? inside : outside).add(identity(term));
    else if (term instanceof Struct) {
      const deeper = negated || (term.name === 'not' && term.args.length === 1);
      for (const arg of term.args) visit(arg, deeper);
    }
  };
  visit(head, false);
  for (const goal of goals) visit(goal, false);
  return [...inside].filter((variable) => !outside.has(variable));
}

// Variables that occur only inside negations stand for any value there: they
// are renamed _0, _1, ..., which LS negation treats as anonymous.
export function anonymize(head, goals, scope) {
  for (const [variable, article] of scope.definites) {
    const wording = scope.variableWording.get(variable);
    if (wording) wording.definite ??= article;
  }
  let n = 0;
  for (const variable of onlyNegated(head, goals, (v) => v)) variable.name = `_${n++}`;
  return n;
}

// A Prolog resource clause's body with each variable that occurs only in
// negations renamed to a fresh anonymous one, numbered on from counter.
export function negatedOnly(head, body, counter) {
  const renamed = new Map(onlyNegated(head, body, (v) => v.name).filter((name) => !/^_\d+$/.test(name)).map((name) => [name, new Var(`_${counter.n++}`)]));
  const rename = (term) => term instanceof Var ? renamed.get(term.name) ?? term
    : term instanceof Struct ? new Struct(term.name, term.args.map(rename)) : term;
  return renamed.size ? body.map(rename) : body;
}

export const varsOf = (term, out = new Set()) => {
  if (term instanceof Var) out.add(term);
  else if (term instanceof Struct) for (const arg of term.args) varsOf(arg, out);
  return out;
};

export function substitute(term, map) {
  if (term instanceof Var) return map.get(term) ?? term;
  if (term instanceof Struct) return new Struct(term.name, term.args.map((arg) => substitute(arg, map)));
  return term;
}

// Prolog's negation, which LE's rules are written for, succeeds when no
// instance of its goal holds if a variable of the goal is still unbound. LS
// requires the variables of a negation to be bound, so a negation whose
// variable no earlier condition binds tests at run time: while the variable
// is unbound, the negation stands for any value there.
export function guardNegations(goals, bound, counter, open, variableWording) {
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

export function flatten(goal) {
  if (goal instanceof Struct && goal.name === 'and' && goal.args.length === 2) return [...flatten(goal.args[0]), ...flatten(goal.args[1])];
  return [goal];
}

// Variables outside negations and collections, in order: a query's answer.
export function openVariables(goals) {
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

// The relation of a goal, as name/arity, or null for a variable.
export const keyOf = (term) => term instanceof Struct ? `${term.name}/${term.args.length}` : null;

// The relations among keys that a term holds, at any depth.
export function relationsIn(term, keys, out = new Set()) {
  if (term instanceof Struct) {
    if (keys.has(keyOf(term))) out.add(keyOf(term));
    for (const arg of term.args) relationsIn(arg, keys, out);
  }
  return out;
}

// Tarjan's strongly connected components of a graph, given its nodes and the
// nodes each one leads to: each node maps to the members of its component.
export function components(nodes, next) {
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

// Explicit constructors keep quoted names, floats and reserved JS names safe.
export function javascript(term) {
  if (term instanceof Var) return `vars(${JSON.stringify(term.name)})`;
  if (term instanceof Struct) return `struct(${JSON.stringify(term.name)}, ${term.args.map(javascript).join(', ')})`;
  if (typeof term === 'bigint') return `${term}n`;
  if (typeof term === 'number') return `float(${write(term)})`;
  return JSON.stringify(term);
}
