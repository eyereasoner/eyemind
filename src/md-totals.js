// count, sum, min and max over the facts that match, for Logic Markdown: how
// they are read, the goals they become and the rules that work them out. A
// collection gives the values, so it waits for all their facts (LS-SPEC
// Section 7.4), and every step of the work is a rule that a proof repeats.
import { Struct, Var, compareTerms, listFromItems } from './terms.js';

export const TOTALS = ['count', 'sum', 'min', 'max', 'list'];
const call = (name, ...args) => new Struct(name, args);

// The parts of text between a separator that stands outside values and
// parentheses. The separator is a pattern without groups.
export function partsBetween(text, separator, values) {
  const parts = [];
  let depth = 0, start = 0;
  for (const match of text.matchAll(new RegExp(values + '|([()])|(' + separator + ')', 'g'))) {
    if (match[1]) depth += match[1] === '(' ? 1 : -1;
    else if (match[2] && depth === 0) {
      parts.push(text.slice(start, match.index));
      start = match.index + match[0].length;
    }
  }
  return [...parts, text.slice(start)];
}

// The goals of a total whose local variables are fresh: collect a value for
// each way to match, then work them out. A count collects what tells the
// matches apart.
export function totalGoals({ name, value, result }, body, locals, list) {
  const item = name !== 'count' ? value : locals.length === 1 ? locals[0] : listFromItems(locals);
  const goal = body.reduce((left, right) => call('and', left, right));
  return [call('findall_sorted', item, goal, list), call('once', call('md:' + name, list, result))];
}

export const conjuncts = (goal) => (goal.name === 'and' ? goal.args.flatMap(conjuncts) : [goal]);

// Whether a goal collects the matches of a total. The rules of cases and
// unknown amounts have collections of their own.
export const isCollection = (goal) => goal instanceof Struct && goal.name === 'findall_sorted' && conjuncts(goal.args[1])[0].name?.startsWith('$md:') === true;

// The collection and the result of the goals above, in a clause or a step.
export function totalOf(goals, index) {
  const [collected, worked] = [goals[index - 1], goals[index]?.args?.[0]];
  if (!isCollection(collected) || !TOTALS.includes(worked?.name?.slice(3)) || worked.args.length !== 2) return null;
  const body = conjuncts(collected.args[1]);
  return { name: worked.name.slice(3), item: collected.args[0], atoms: body.filter((goal) => goal.name.startsWith('$md:')), body, result: worked.args[1] };
}

// A run of values as one step keeps the proof of a long sum short.
const RUN = 32;
const COUNT_RULE = "implied_by(struct('md:count', L, N), [univ(T, ['all', ...L]), functor(T, _, N)])";

// The values of a list are the collection itself, in the order of terms.
const LIST_RULE = "implied_by(struct('md:list', L, L), 'true')";

// Exact values as whole numbers of one scale: C and S so far, and those of a
// run. The rule of a run is apart, so that a shorter list never copies it.
function valueRules() {
  const run = Array.from({ length: RUN }, (_, i) => i + 1);
  const exact = (value, i) => `once(or([is_int(${value}), unify([C${i}, S${i}], [${value}, 0])], unify(${value}, decimal(C${i}, S${i}))))`;
  const scaled = (i) => `mul(C${i}, pow(10, sub(U, S${i})))`;
  const items = run.map(scaled), sum = items.reduce((left, right) => `add(${left}, ${right})`);
  return String.raw`
implied_by(struct('md:run', Op, [${run.map((i) => 'A' + i).join(', ')}, ...R], R, N), [${run.map((i) => exact('A' + i, i)).join(', ')}, is(U, max(${run.map((i) => 'S' + i).join(', ')})),
  once(or([identical(Op, 'sum'), is(D, ${sum})], or([identical(Op, 'min'), is(D, min(${items.join(', ')}))], is(D, max(${items.join(', ')}))))), struct('md:shortest', D, U, N)])
implied_by(struct('md:sum', L, N), struct('md:added', L, 0, 'none', N))
implied_by(struct('md:added', [], E, 'none', E), 'true')
implied_by(struct('md:added', [], E, F, N), [is_float(F), once(struct('md:float', E, G)), once(is(N, add(F, G)))])
implied_by(struct('md:added', [A, ...As], E, F, N), [once(or([struct('md:run', 'sum', [A, ...As], R, V), struct('md:exactly', E, V, D), unify(G, F)],
  or([is_float(A), unify([R, D], [As, E]), once(or([identical(F, 'none'), unify(G, A)], [is_float(F), is(G, add(F, A))]))],
  or([struct('md:number', A), unify([R, G], [As, F]), struct('md:exactly', E, A, D)], raise_error('arithmetic: sum adds numbers'))))), struct('md:added', R, D, G, N)])
implied_by(struct('md:exactly', A, B, V), [is_int(A), is_int(B), is(V, add(A, B))])
implied_by(struct('md:exactly', A, B, V), [not(and(is_int(A), is_int(B))), struct('md:calculate', 'add', [A, B], V)])
implied_by(struct('md:min', [A, ...As], V), struct('md:furthest', 'min', As, A, V))
implied_by(struct('md:max', [A, ...As], V), struct('md:furthest', 'max', As, A, V))
implied_by(struct('md:furthest', _, [], V, V), 'true')
implied_by(struct('md:furthest', Op, [A, ...As], B, V), [once(or(struct('md:run', Op, [A, ...As], R, N), unify([R, N], [As, A]))), struct('md:further', Op, N, B, D), struct('md:furthest', Op, R, D, V)])
implied_by(struct('md:further', Op, A, B, V), once(or([struct('md:number', A), struct('md:number', B), struct('md:apply', Op, [A, B], V)],
  or([unify([A, B], [struct('$date', _, _, _), struct('$date', _, _, _)]), struct('md:order', A, B, O), struct('md:choose', O, A, B, X, Y), once(or([identical(Op, 'min'), unify(V, X)], unify(V, Y)))],
  raise_error('arithmetic: min and max compare numbers with numbers and dates with dates')))))
`.trim();
}

// The rules for these totals. Those of the values need the rules of md-decimal.js.
export const totalRules = (names) => [...(names.has('count') ? [COUNT_RULE] : []), ...(names.has('list') ? [LIST_RULE] : []), ...([...names].some((name) => !['count', 'list'].includes(name)) ? [valueRules()] : [])].join('\n');

// A term with the variables of this map replaced.
export function replaced(term, map) {
  if (term instanceof Var) return map.get(term) ?? term;
  return term instanceof Struct ? new Struct(term.name, term.args.map((arg) => replaced(arg, map))) : term;
}

// A total of a step with the names that its rule gives the variables inside.
export function relabeled(total, written, labels) {
  const map = new Map();
  const walk = (term, pattern) => {
    if (term instanceof Var && pattern instanceof Var) map.set(term.name, new Var((labels?.get(pattern.name.replace(/In\d+$/, '')) ?? pattern.name).replace(/^\?/, '')));
    else if (term instanceof Struct && pattern instanceof Struct) term.args.forEach((arg, i) => walk(arg, pattern.args[i]));
  };
  const rename = (term) => (term instanceof Var ? map.get(term.name) ?? term : term instanceof Struct ? new Struct(term.name, term.args.map(rename)) : term);
  total.body.forEach((goal, i) => walk(goal, written.body[i]));
  return { ...total, item: rename(total.item), atoms: total.atoms.map(rename), body: total.body.map(rename) };
}

// The facts that match relations together, from facts by the name of their relation.
export function factsOf(atoms, facts) {
  const found = new Set();
  const follow = (index, values, chosen) => {
    if (index === atoms.length) for (const fact of chosen) found.add(fact);
    else for (const fact of facts.get(atoms[index].name) ?? []) {
      const extended = new Map(values);
      const matched = fact.args.length === atoms[index].args.length && atoms[index].args.every((arg, i) => {
        const wanted = arg instanceof Var ? extended.get(arg.name) : arg;
        if (wanted === undefined) extended.set(arg.name, fact.args[i]);
        return wanted === undefined || compareTerms(wanted, fact.args[i]) === 0;
      });
      if (matched) follow(index + 1, extended, [...chosen, fact]);
    }
  };
  follow(0, new Map(), []);
  return [...found];
}

// The calls that a proof keeps in tables, so that a total asked again for each
// match of a rule is worked out once. These state no clause: put them last,
// because clauses are numbered without them.
export const totalTables = (names) => [...names].filter((name) => !['count', 'list'].includes(name)).map((name) => `tabled('md:${name}', 2)`).join('\n');
