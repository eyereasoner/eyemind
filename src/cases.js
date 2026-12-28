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
import { AMOUNT_HELPERS, against, distinct, each, isSum, lacks } from './amounts.js';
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

// The statements a case analysis in a proof rests on: the clauses that
// matter for the literal it asks about, each named by its first literal.
export function caseStatements(certificate, literal) {
  const asked = write(literal), atom = write(atomOf(literal));
  for (const [id, answers] of certificate.calls) {
    const call = certificate.callTerms.get(id);
    const about = isTerm(call, 'cases:relevant', 2) ? asked : isTerm(call, 'cases:connected', 2) ? atom : null;
    if (about === null || write(call.args[0]) !== about || !answers.length) continue;
    return connectedStatements(answers[0]);
  }
  return null;
}

// The same, of the answer cases:relevant(Literal, Clauses), or of
// cases:connected(Atom, Clauses) for a contradiction or unknown amounts.
export const connectedStatements = ({ args: [, clauses] }) =>
  properListItems(clauses).map((clause) => st('cases:clause', properListItems(clause)[0], clause));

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

// The clauses that matter for a question, and their splitting, in ordinary
// backward rules. To refute a literal, a clause can only help when it holds
// the opposite of a literal already met, so the clauses are gathered round by
// round along opposites, up to the literals that are settled: those that hold
// as a clause of their own, in every case. The splitting settles all clauses
// of one literal at once. A set of clauses is set(c(L, ...), ...), and one
// goal handles a whole round, so that a proof writes the set once for each.
// The search is deterministic: one answer tells whether there is a case, and
// which. A case that is shown is completed with the literals that follow from
// it one clause at a time, which every whole case with these literals has.
export const HELPERS = `
implied_by(struct('amounts:upto', N, I), [gt(N, 1), is(M, sub(N, 1)), struct('amounts:upto', M, I)])
implied_by(struct('amounts:upto', N, N), gt(N, 0))
implied_by(struct('cases:settled', L), struct('cases:clause', L, [L]))
implied_by(struct('cases:helps', L, [L]), once(struct('cases:settled', L)))
implied_by(struct('cases:helps', L, C), [not(struct('cases:settled', L)), struct('cases:clause', L, C), univ(D, ['c', ...C]), findall(1, [${each('D', 'I', 'K')}, not_identical(K, L), or(struct('cases:settled', K), [${against('K', 'M')}, not(struct('cases:clause', M, _))])], [])])

implied_by(struct('cases:connected', A, Cs), struct('cases:gather', [never(A)], [], Cs))
implied_by(struct('cases:relevant', L, Cs), [${against('L', 'M')}, struct('cases:gather', [L], [M], Cs)])
implied_by(struct('cases:gather', Ls, Seen, Cs), [univ(All, ['all', ...Ls]), univ(Old, ['old', ...Seen]), findall_sorted(C, [${each('All', 'I', 'L')}, struct('cases:helps', L, C), univ(D, ['c', ...C]), findall(1, [${each('D', 'J', 'K')}, ${each('Old', 'H', 'S')}, identical(K, S)], [])], Cs0), ${distinct('Cs0', 'New')}, univ(Set, ['set', ...New]), findall(L, or([${each('Old', 'I', 'L')}], [${each('All', 'I', 'L')}]), Next), univ(Met, ['met', ...Next]), findall_sorted(M, [${each('Set', 'I', 'C')}, univ(D, ['c', ...C]), ${each('D', 'J', 'K')}, ${against('K', 'M')}, ${lacks('Met', 'M')}], Ms0), ${distinct('Ms0', 'Ms')}, struct('cases:further', Ms, Next, New, Cs)])
fact(struct('cases:further', [], _, New, New))
implied_by(struct('cases:further', [L, ...Ls], Seen, New, Cs), [struct('cases:gather', [L, ...Ls], Seen, Rest), univ(Set, ['set', ...New]), univ(More, ['more', ...Rest]), findall(C, or([${each('Set', 'I', 'C')}], [${each('More', 'I', 'C')}]), Cs)])

implied_by(struct('cases:solve', Cs, R), [univ(All, ['all', ...Cs]), findall(D, [${each('All', 'I', 'C')}, univ(D, ['c', ...C])], Ds), univ(Set, ['set', ...Ds]), struct('cases:search', Set, R)])
implied_by(struct('cases:search', Set, R), [findall_sorted(L, [${each('Set', 'I', 'C')}, functor(C, _, 1), arg(1, C, L)], Us0), ${distinct('Us0', 'Us')}, struct('cases:step', Us, Set, R)])
fact(struct('cases:step', [], 'set', struct('cases:open', [])))
implied_by(struct('cases:step', [], Set, R), [functor(Set, _, N), gt(N, 0), ${lacks('Set', "'c'")}, arg(1, Set, C), arg(1, C, L), struct('cases:branch', [L], Set, S), struct('cases:otherwise', S, L, Set, R)])
implied_by(struct('cases:step', Us, Set, 'none'), or([not_identical(Us, []), struct('cases:clash', Us)], once([${each('Set', 'I', 'C')}, identical(C, 'c')])))
implied_by(struct('cases:step', [U, ...Us], Set, R), [${lacks('Set', "'c'")}, not(struct('cases:clash', [U, ...Us])), struct('cases:branch', [U, ...Us], Set, R)])
implied_by(struct('cases:clash', Us), once([univ(All, ['all', ...Us]), ${each('All', 'I', 'never(A)')}, ${each('All', 'J', 'B')}, identical(A, B)]))
fact(struct('cases:otherwise', struct('cases:open', Ls), _, _, struct('cases:open', Ls)))
implied_by(struct('cases:otherwise', 'none', L, Set, R), [${against('L', 'M')}, struct('cases:branch', [M], Set, R)])
implied_by(struct('cases:branch', Us, Set, R), [univ(All, ['all', ...Us]), findall(D, [${each('Set', 'I', 'C')}, findall(1, [${each('C', 'J', 'L')}, ${each('All', 'H', 'U')}, identical(L, U)], []), findall(L, [${each('C', 'J', 'L')}, ${against('L', 'M')}, ${lacks('All', 'M')}], Ls), univ(D, ['c', ...Ls])], Ds), univ(Rest, ['set', ...Ds]), struct('cases:search', Rest, S), struct('cases:record', S, Us, R)])
fact(struct('cases:record', 'none', _, 'none'))
implied_by(struct('cases:record', struct('cases:open', Ls), Us, struct('cases:open', Ms)), [univ(All, ['all', ...Us]), univ(Old, ['old', ...Ls]), findall(L, or([${each('All', 'I', 'L')}], [${each('Old', 'I', 'L')}]), Ms)])

implied_by(certain(A), [struct('cases:possible', A), struct('cases:relevant', A, Cs), struct('cases:solve', [[never(A)], ...Cs], 'none')])
implied_by(certain(never(A)), [struct('cases:possible', A), struct('cases:relevant', never(A), Cs), struct('cases:solve', [[A], ...Cs], 'none')])
implied_by(open_case(A, Case), [struct('cases:possible', A), struct('cases:relevant', A, Cs), struct('cases:solve', [[never(A)], ...Cs], struct('cases:open', Ls)), struct('cases:shown', Ls, Case)])
implied_by(open_case(never(A), Case), [struct('cases:possible', A), struct('cases:relevant', never(A), Cs), struct('cases:solve', [[A], ...Cs], struct('cases:open', Ls)), struct('cases:shown', Ls, Case)])
implied_by(struct('cases:shown', Ls, Case), [univ(Old, ['old', ...Ls]), findall_sorted(K, [${each('Old', 'I', 'L')}, ${against('L', 'M')}, struct('cases:clause', M, C), univ(D, ['c', ...C]), ${each('D', 'J', 'K')}, ${lacks('Old', 'K')}, findall(1, [${each('D', 'H', 'N')}, not_identical(N, K), ${against('N', 'P')}, ${lacks('Old', 'P')}, not(struct('cases:settled', P))], [])], Ks0), ${distinct('Ks0', 'Ks')}, struct('cases:completed', Ks, Ls, Case)])
implied_by(struct('cases:completed', [], Ls, Case), [univ(All, ['all', ...Ls]), findall_sorted(L, [${each('All', 'I', 'L')}], Case)])
implied_by(struct('cases:completed', [K, ...Ks], Ls, Case), [univ(New, ['new', K, ...Ks]), univ(Old, ['old', ...Ls]), findall(L, or([${each('New', 'I', 'L')}], [${each('Old', 'I', 'L')}]), Ms), struct('cases:shown', Ms, Case)])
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
  // and each literal leads to the clause.
  const recorded = (literals) => {
    const clause = listFromItems(literals), result = new Map();
    for (const literal of literals) {
      for (const term of [st('cases:possible', atomOf(literal)), st('cases:clause', literal, clause)]) result.set(write(term), term);
    }
    if (literals.every(isNever)) {
      denials = true;
      result.set('denial', st('cases:denial', atomOf(literals[0])));
    }
    return [...result.values()];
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
