// Alternatives (LS-SPEC Section 6.5). A rule may conclude or(A, B), at least
// one of its atoms, and never(A), that A is false. certain(G) holds when G
// holds in every case, and open_case(G, Case) gives a case without G.
//
// All of it is a translation to ordinary clauses after those of the program,
// so the engine and the proof checker know nothing of cases. Forward rules
// ground the statements over the atoms that can hold, as clauses of literals,
// and backward rules split them into cases, only for the atoms asked about.
import {
  Env, EyemindError, Struct, Var, compareText, flattenConjunction, freshTerm, isCallable, isGround, isTerm, key, listFromItems, properListItems, unify, variables,
} from './terms.js';
import { AMOUNT_HELPERS, isSum } from './amounts.js';
import { PRIMITIVE_KEYS } from './builtins.js';
import { normalizeGoal, subgoals } from './goals.js';
import { readTerm } from './reader.js';
import { hasInspection } from './inspection.js';
import { containsTemplate } from './templates.js';
import { write } from './writer.js';

const st = (name, ...args) => new Struct(name, args);
const isNever = (term) => isTerm(term, 'never', 1);
const isAsked = (term) => isTerm(term, 'certain', 1) || isTerm(term, 'open_case', 2);
const atomOf = (literal) => (isNever(literal) ? literal.args[0] : literal);
const opposite = (literal) => (isNever(literal) ? literal.args[0] : st('never', literal));
const isSplit = (term) => term instanceof Struct && term.name === 'or' && term.args.length > 1;
const alternatives = (term) => (isSplit(term) ? term.args.flatMap(alternatives) : [term]);
const denies = (term) => isNever(term) && isCallable(term.args[0]);

// Whether a term is of a relation this translation adds, which no
// conclusion reports.
export const isCaseWork = (term) => term instanceof Struct && term.name.startsWith('cases:');

// Whether a Logic Script statement uses alternatives. Only such statements
// ask for the translation: the relations of other input languages can be
// named never or certain without this meaning.
export function statesCases(head, body) {
  return flattenConjunction(head).some((item) => isSplit(item) || denies(item)) || body.some((goal) => some(goal, isAsked));
}

// The statements a case analysis in a proof rests on: the clauses connected
// to the atom it asks about, each named by its first atom.
export function caseStatements(certificate, atom) {
  const text = write(atom);
  for (const [id, answers] of certificate.calls) {
    const call = certificate.callTerms.get(id);
    if (!isTerm(call, 'cases:connected', 2) || write(call.args[0]) !== text || !answers.length) continue;
    return connectedStatements(answers[0]);
  }
  return null;
}

// The same, of the answer cases:connected(Atom, Clauses).
export const connectedStatements = ({ args: [, clauses] }) =>
  properListItems(clauses).map((clause) => st('cases:clause', atomOf(properListItems(clause)[0]), clause));

const RDF_TYPE = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type';

// The atoms a literal stands for when the program is grounded: its whole
// relation, and for a triple those with its property, and its class.
function relation(atom) {
  if (typeof atom === 'string') return atom;
  const constant = (term) => isTerm(term, 'iri', 1) && isGround(term);
  const triple = atom.name === 'rdf' && (atom.args.length === 3 || atom.args.length === 4) && constant(atom.args[1]);
  const typed = triple && atom.args[1].args[0] === RDF_TYPE && constant(atom.args[2]);
  return new Struct(atom.name, atom.args.map((arg, i) => ((triple && i === 1) || (typed && i === 2) ? arg : new Var(`A${i + 1}`))));
}

function meets(left, right) {
  return typeof left === 'string' || typeof right === 'string' ? left === right :
    key(left) === key(right) && unify(freshTerm(left, 'l'), freshTerm(right, 'r'), new Env());
}

// The splitting, in ordinary backward rules. A set of clauses is a list of
// lists of literals. It has no case left when one of them is empty, and a
// clause of one literal decides it. The search is deterministic, so one
// answer tells both whether there is a case and which.
export const HELPERS = `
implied_by(struct('cases:member', X, [X, ..._]), 'true')
implied_by(struct('cases:member', X, [_, ...T]), struct('cases:member', X, T))
fact(struct('cases:without', [], _, []))
implied_by(struct('cases:without', [L, ...C], L, D), struct('cases:without', C, L, D))
implied_by(struct('cases:without', [K, ...C], L, [K, ...D]), [not(identical(K, L)), struct('cases:without', C, L, D)])
fact(struct('cases:assume', [], _, _, []))
implied_by(struct('cases:assume', [C, ...Cs], L, M, Ds), [once(struct('cases:member', L, C)), struct('cases:assume', Cs, L, M, Ds)])
implied_by(struct('cases:assume', [C, ...Cs], L, M, [D, ...Ds]), [not(struct('cases:member', L, C)), struct('cases:without', C, M, D), struct('cases:assume', Cs, L, M, Ds)])
implied_by(struct('cases:opposite', never(A), A), 'true')
implied_by(struct('cases:opposite', A, never(A)), not(functor(A, 'never', 1)))
fact(struct('cases:solve', [], struct('cases:open', [])))
implied_by(struct('cases:solve', [C, ...Cs], R), [once(struct('cases:next', [C, ...Cs], N)), struct('cases:step', N, [C, ...Cs], R)])
implied_by(struct('cases:next', Cs, 'empty'), struct('cases:member', [], Cs))
implied_by(struct('cases:next', Cs, struct('cases:unit', L)), struct('cases:member', [L], Cs))
fact(struct('cases:next', [[L, ..._], ..._], struct('cases:split', L)))
fact(struct('cases:step', 'empty', _, 'none'))
implied_by(struct('cases:step', struct('cases:unit', L), Cs, R), [struct('cases:opposite', L, M), struct('cases:branch', Cs, L, M, R)])
implied_by(struct('cases:step', struct('cases:split', L), Cs, R), [struct('cases:opposite', L, M), struct('cases:branch', Cs, L, M, S), struct('cases:otherwise', S, Cs, L, M, R)])
implied_by(struct('cases:branch', Cs, L, M, R), [struct('cases:assume', Cs, L, M, Ds), struct('cases:solve', Ds, S), struct('cases:record', S, L, R)])
fact(struct('cases:record', 'none', _, 'none'))
fact(struct('cases:record', struct('cases:open', Ls), L, struct('cases:open', [L, ...Ls])))
fact(struct('cases:otherwise', struct('cases:open', Ls), _, _, _, struct('cases:open', Ls)))
implied_by(struct('cases:otherwise', 'none', Cs, L, M, R), struct('cases:branch', Cs, M, L, R))

implied_by(struct('cases:connected', A, Cs), struct('cases:reach', [A], [], Cs))
fact(struct('cases:reach', [], _, []))
implied_by(struct('cases:reach', [A, ...As], Seen, Cs), [once(struct('cases:member', A, Seen)), struct('cases:reach', As, Seen, Cs)])
implied_by(struct('cases:reach', [A, ...As], Seen, Cs), [not(struct('cases:member', A, Seen)), findall_sorted(C, struct('cases:clause', A, C), Found), struct('cases:collect', Found, Seen, As, Bs, Cs, Rest), struct('cases:reach', Bs, [A, ...Seen], Rest)])
fact(struct('cases:collect', [], _, As, As, Rest, Rest))
implied_by(struct('cases:collect', [C, ...Found], Seen, As, Bs, Cs, Rest), [once(struct('cases:known', C, Seen)), struct('cases:collect', Found, Seen, As, Bs, Cs, Rest)])
implied_by(struct('cases:collect', [C, ...Found], Seen, As, Bs, [C, ...Cs], Rest), [not(struct('cases:known', C, Seen)), struct('cases:atoms', C, As, Next), struct('cases:collect', Found, Seen, Next, Bs, Cs, Rest)])
implied_by(struct('cases:known', C, Seen), [struct('cases:member', L, C), struct('cases:atom', L, A), struct('cases:member', A, Seen)])
fact(struct('cases:atoms', [], As, As))
implied_by(struct('cases:atoms', [L, ...C], As, [A, ...Bs]), [struct('cases:atom', L, A), struct('cases:atoms', C, As, Bs)])
implied_by(struct('cases:atom', never(A), A), 'true')
implied_by(struct('cases:atom', A, A), not(functor(A, 'never', 1)))

implied_by(certain(A), [struct('cases:possible', A), struct('cases:connected', A, Cs), struct('cases:solve', [[never(A)], ...Cs], 'none')])
implied_by(certain(never(A)), [struct('cases:possible', A), struct('cases:connected', A, Cs), struct('cases:solve', [[A], ...Cs], 'none')])
implied_by(open_case(A, Case), [struct('cases:possible', A), struct('cases:connected', A, Cs), struct('cases:solve', [[never(A)], ...Cs], struct('cases:open', Ls)), findall_sorted(L, struct('cases:member', L, Ls), Case)])
implied_by(open_case(never(A), Case), [struct('cases:possible', A), struct('cases:connected', A, Cs), struct('cases:solve', [[A], ...Cs], struct('cases:open', Ls)), findall_sorted(L, struct('cases:member', L, Ls), Case)])
`;
// The helper clauses as sources, read once for programs with and without
// unknown amounts.
const read = new Map();
function helperSources(amounts) {
  if (!read.has(amounts)) {
    read.set(amounts, (amounts ? AMOUNT_HELPERS : HELPERS).trim().split(/\n+/).flatMap((line) => {
      const { name, args } = readTerm(line);
      const goals = (body) => flattenConjunction(normalizeGoal(body));
      if (name === 'implies') return { kind: 'forward', head: args[1], body: goals(args[0]) };
      if (name === 'contradiction') return { kind: name, head: 'false', body: goals(args[0]) };
      if (name === 'fact') return args.map((head) => ({ kind: name, head, body: [] }));
      return { kind: 'backward', head: args[0], body: goals(args[1]) };
    }));
  }
  return read.get(amounts);
}

function some(goal, test) {
  if (test(goal)) return true;
  return !isAsked(goal) && (subgoals(goal) ?? []).some((inner) => some(inner, test));
}

// The clauses of a program with alternatives, those it states first and in
// their order. A program without them is returned as it is.
export function expandCases(sources) {
  const heads = (source) => flattenConjunction(source.head);
  if (!sources.some((source) => source.cases)) return sources;
  // Without alternatives, a program's own certain/1 or open_case/2 stays its own.
  if (!sources.some((source) => heads(source).some((head) => isSplit(head) || denies(head))) &&
      sources.some((source) => heads(source).some(isAsked))) return sources;
  const fail = (source, message) => { throw new EyemindError(`line ${source.line}: ${message}`); };
  const rules = sources.map((source) => {
    if (containsTemplate(source.head)) fail(source, 'a program with alternatives cannot conclude rules');
    const body = source.body.flatMap(flattenConjunction);
    if (body.some(hasInspection)) fail(source, 'a program with alternatives cannot inspect its rules');
    if ([...heads(source), ...body].some((term) => some(term, isCaseWork))) fail(source, "a relation whose name begins with 'cases:' is reserved in a program with alternatives");
    const unnamed = body.find((goal) => some(goal, (inner) => isNever(inner) && !isCallable(inner.args[0])));
    if (unnamed) fail(source, `${write(unnamed)} must name the relation it denies`);
    const all = heads(source).map(alternatives);
    for (const head of all.flat()) {
      if (isAsked(head)) fail(source, `${key(head)} asks about cases, so no rule can conclude it`);
      if (isNever(head) || all.some((part) => part.length > 1 && part.includes(head))) {
        const atom = atomOf(head);
        if (!isCallable(atom) || isNever(atom) || ['true', 'false', 'fail'].includes(atom) || subgoals(atom)) {
          fail(source, `an alternative is an atom or never(Atom), not ${write(head)}`);
        }
      }
    }
    if (all.some((part) => part.length > 1)) {
      if (source.kind !== 'forward' && source.kind !== 'fact') fail(source, 'only a fact or an implies() rule can conclude alternatives');
      if (all.some((part) => part.length === 1)) fail(source, 'conclude alternatives in a rule of their own');
    }
    return { source, body, heads: all };
  });

  // A relation is open when a case can decide it: alternatives and denials
  // mention it, a premise or question denies it, or a rule concludes it from
  // an open one.
  const open = [];
  const isOpen = (literal) => {
    const atom = atomOf(literal);
    return isCallable(atom) && !subgoals(atom) && open.some((other) => meets(atom, other));
  };
  const add = (literal) => {
    const pattern = relation(atomOf(literal));
    if (open.some((other) => write(other) === write(pattern))) return false;
    open.push(pattern);
    return true;
  };
  for (const { body, heads: all } of rules) {
    for (const part of all) for (const head of part) if (part.length > 1 || isNever(head) || isSum(head)) add(head);
    for (const goal of body) {
      const literal = isAsked(goal) ? goal.args[0] : goal;
      if (denies(literal) || isSum(literal)) add(literal);
    }
  }
  for (let changed = true; changed;) {
    changed = false;
    for (const { source, body, heads: all } of rules) {
      const literals = body.filter((goal) => !isAsked(goal) && isOpen(goal));
      for (const literal of literals) changed = add(literal) || changed;
      for (const goal of body) if (isAsked(goal) && isCallable(goal.args[0]) && isOpen(goal.args[0])) changed = add(goal.args[0]) || changed;
      for (const head of all.flat()) {
        if (head !== 'true' && head !== 'false' && ((literals.length && source.kind === 'forward') || isOpen(head))) changed = add(head) || changed;
      }
    }
  }

  const added = [];
  const state = (kind, head, body, line = null, file = null) => added.push({ kind, head, body, line, file, origin: 0 });
  let denials = false;
  // The conclusions that record one clause of literals: its atoms can hold,
  // and each of them leads to the clause.
  const recorded = (literals) => {
    const clause = listFromItems(literals), result = [], seen = new Set();
    for (const literal of literals) {
      const atom = atomOf(literal);
      if (seen.has(write(atom))) continue;
      seen.add(write(atom));
      result.push(st('cases:possible', atom), st('cases:clause', atom, clause));
    }
    if (literals.every(isNever)) {
      denials = true;
      result.push(st('cases:denial', atomOf(literals[0])));
    }
    return result;
  };
  const conjoined = (terms) => terms.reduce((left, right) => st('and', left, right));
  const stated = rules.map(({ source, body, heads: all }, index) => {
    const literals = body.filter((goal) => !isAsked(goal) && isOpen(goal));
    const hidden = body.find((goal) => !isAsked(goal) && subgoals(goal) && some(goal, (inner) => !isAsked(inner) && isOpen(inner)));
    if (hidden) fail(source, `${write(hidden)} looks inside a control at a relation that a case decides; ask never(Atom), certain(Atom) or not(certain(Atom))`);
    const about = all.flat().find((head) => head !== 'true' && head !== 'false' && isOpen(head));
    if (!literals.length && about === undefined) return source;
    if (source.kind === 'query') fail(source, `a case decides ${write(literals[0])}, so ask certain(${write(literals[0])}) or open_case(${write(literals[0])}, Case)`);
    if (source.kind === 'backward' || source.kind === 'restricted') {
      fail(source, `a case decides ${write(about ?? literals[0])}, which only a fact, implies() or contradiction() can use; elsewhere ask certain(Atom)`);
    }
    const bound = new Set(body.flatMap((goal) => [...variables(goal).keys()]));
    for (const name of variables(source.head).keys()) {
      if (!bound.has(name)) fail(source, `the variable ${name} of a conclusion about cases must occur in the premise`);
    }
    const splits = all.some((part) => part.length > 1);
    if (!literals.length && !splits) return source;
    // Nothing need mention an atom that a premise denies, so the other
    // premises ground it when they bind its variables.
    const binding = new Set(body.filter((goal) => !isNever(goal) && !subgoals(goal) && !PRIMITIVE_KEYS.has(key(goal)))
      .flatMap((goal) => [...variables(goal).keys()]));
    const grounded = (goal) => (isNever(goal) || isSum(goal)) && [...variables(goal).keys()].every((name) => binding.has(name));
    const possible = body.filter((goal) => !(literals.includes(goal) && grounded(goal)))
      .map((goal) => (literals.includes(goal) ? st('cases:possible', atomOf(goal)) : goal));
    const against = literals.map(opposite);
    const conclusions = all.flatMap((part) => recorded([...(part[0] === 'false' ? [] : part), ...against]));
    const rule = { kind: 'forward', head: conjoined(conclusions), body: possible.length ? possible : ['true'], line: source.line, file: source.file, origin: index + 1 };
    if (splits) return rule;
    added.push(rule);
    return source;
  });
  // In the order of their text, since proofs cite clauses by number.
  const byText = (left, right) => compareText(write(left), write(right));
  for (const atom of open.sort(byText)) {
    state('forward', conjoined(recorded([atom])), [atom]);
    state('forward', conjoined(recorded([st('never', atom)])), [st('never', atom)]);
  }
  if (denials) {
    state('contradiction', 'false', [st('cases:denial', new Var('A')), st('cases:connected', new Var('A'), new Var('Cs')), st('cases:solve', new Var('Cs'), 'none')]);
  }
  for (const { kind, head, body } of helperSources(open.some(isSum))) state(kind, head, body);
  // Of a relation no case decides, the certain atoms are those that hold.
  const settled = new Map();
  for (const { heads: all } of rules) {
    for (const head of all.flat()) {
      if (head === 'true' || head === 'false' || isNever(head) || isOpen(head)) continue;
      const pattern = relation(head);
      settled.set(write(pattern), pattern);
    }
  }
  for (const pattern of [...settled.values()].sort(byText)) state('backward', st('certain', pattern), [pattern]);
  return [...stated, ...added];
}
