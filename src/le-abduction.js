// Abduction in Logical English: answers that rest on assumptions, with the
// constraints and denials that limit them.
import { flatten, keyOf } from './le-goals.js';
import { ANSWER, SCENARIO, st } from './le-words.js';
import { EMPTY, EyemindError, Struct, Var, conjunction, listFromItems } from './terms.js';

// Abduction, as LE2 does it. When the program cannot prove a sentence of an
// assumable template, or of an "it is unknown whether" pattern, an answer can
// rest on the assumption that it holds; a negation of such a sentence holds by
// assuming it false. Every relation that can reach one gets a second version,
// NAME:ab, with one more argument: the list of its assumptions, a sentence or
// 'le:not'(sentence). A negation finds every way its goal holds and assumes,
// for each, one of its assumptions false, leaving out a way that contradicts
// what the answer already assumes; a collection or a universal counts every
// way, and assumes all their assumptions. Each answer gets its list, without
// the sentences the facts and rules prove after all, and is rejected when it
// assumes a sentence and its negation, denies a proved sentence, or breaks a
// constraint that more assumptions cannot repair.
export function abduce(pending, { templates, threaded, assumable, abducibles, constraints, denials, helpers, emit }) {
  const user = new Set([...templates.map((t) => `${t.name}/${t.arity + (threaded ? 1 : 0)}`), `is_a/${threaded ? 3 : 2}`,
    `le_is/${threaded ? 3 : 2}`, ...assumable]);
  const calls = (term, out = new Set()) => {
    if (term instanceof Struct) {
      if (user.has(keyOf(term))) out.add(keyOf(term));
      for (const arg of term.args) calls(arg, out);
    }
    return out;
  };
  const clauses = pending.filter((c) => c.kind !== 'query');
  const closure = (start) => {
    const set = new Set(start);
    for (let changed = true; changed;) {
      changed = false;
      for (const clause of clauses) {
        const key = keyOf(clause.head);
        if (set.has(key) || !clause.body) continue;
        if (clause.body.some((goal) => [...calls(goal)].some((k) => set.has(k)))) { set.add(key); changed = true; }
      }
    }
    return set;
  };
  const reach = closure(assumable);
  const reaches = (goal) => [...calls(goal)].some((k) => reach.has(k));
  let n = 0;
  const fresh = () => new Var(`U${++n}_`);
  for (const name of ['le:append', 'le:member', 'le:unknowns', 'le:negate', 'le:union', 'le:pairs', 'le:no_empty']) helpers.add(name);
  const fail = (clause) => { throw new EyemindError(`${clause.file}: line ${clause.line}: Logical English: this combination of assumptions, negation and collection belongs to Logical English 2 and is not supported`); };
  // The goals of a body in the abductive version, given the list of what is
  // assumed before them; and the list after them.
  const transform = (goals, clause, before) => {
    const out = [];
    let acc = before;
    const add = (list) => {
      if (acc === EMPTY) { acc = list; return; }
      const next = fresh();
      out.push(st('le:append', acc, list, next));
      acc = next;
    };
    for (const goal of goals) {
      if (!reaches(goal)) { out.push(goal); continue; }
      if (goal instanceof Struct && reach.has(keyOf(goal))) {
        const u = fresh();
        out.push(new Struct(`${goal.name}:ab`, [...goal.args, u]));
        add(u);
      } else if (goal instanceof Struct && goal.name === 'or' && goal.args.length === 2) {
        const v = fresh();
        const branch = (g) => { const [body, w] = transform(flatten(g), clause, acc); return conjunction([...body, st('unify', v, w)]); };
        out.push(st('or', branch(goal.args[0]), branch(goal.args[1])));
        acc = v;
      } else if (goal instanceof Struct && goal.name === 'not' && goal.args.length === 1) {
        const inner = flatten(goal.args[0]), last = inner.at(-1);
        if (inner.length > 1 && last instanceof Struct && last.name === 'not' && last.args.length === 1 && !reaches(last)) {
          // A universal: every way its conditions hold, with all their
          // assumptions, must meet the consequence.
          const [body, w] = transform(inner.slice(0, -1), clause, EMPTY);
          const local = renameApart(conjunction([...body, last]));
          out.push(st('not', local));
          const ways = fresh(), union = fresh();
          out.push(st('findall', w, conjunction(body), ways), st('le:union', ways, union));
          add(union);
        } else {
          const [body, w] = transform(inner, clause, EMPTY);
          const ways = fresh(), denied = fresh();
          out.push(st('findall', w, conjunction(body), ways), st('le:no_empty', ways), st('le:negate', ways, acc, denied));
          add(denied);
        }
      } else if (goal instanceof Struct && (goal.name === 'findall' || goal.name === 'findall_sorted') && goal.args.length === 3) {
        const [template, inner, list] = goal.args;
        const [body, w] = transform(flatten(inner), clause, EMPTY);
        const pairs = fresh(), ways = fresh(), union = fresh();
        out.push(st('findall', st('le:pair', template, w), conjunction(body), pairs), st('le:pairs', pairs, list, ways), st('le:union', ways, union));
        add(union);
      } else fail(clause);
    }
    return [out, acc];
  };
  const guardOf = (clause) => clause.guard ? { ...clause.guard, counter: { n: clause.guard.counter.n }, rule: false } : null;
  for (const clause of clauses) {
    if (!reach.has(keyOf(clause.head)) || clause.head.name === ANSWER) continue;
    const [body, u] = transform(clause.body ?? [], clause, EMPTY);
    emit('backward', new Struct(`${clause.head.name}:ab`, [...clause.head.args, u]), body, clause.line, clause.file, guardOf(clause));
  }
  // The assumptions themselves. A sentence is assumed when it is not proved
  // and not denied when it is asked, or when it is asked open.
  const assume = (sentence, line, file) => {
    const open = st('findall', 'x', st('is_ground', sentence), EMPTY);
    const closed = conjunction([st('is_ground', sentence), st('not', sentence), st('not', st('le:denied', sentence))]);
    emit('backward', new Struct(`${sentence.name}:ab`, [...sentence.args, listFromItems([sentence])]), [st('or', closed, open)], line, file);
  };
  for (const template of templates.filter((t) => t.assumable)) {
    const args = Array.from({ length: template.arity + (threaded ? 1 : 0) }, (_, i) => new Var(i === 0 && threaded ? 'Scenario' : `A${i}`));
    assume(new Struct(template.name, args), null, null);
  }
  for (const { term, line, file } of abducibles) assume(term, line, file);
  for (const { term, line, file } of denials) emit('fact', st('le:denied', term), [], line, file);
  // Whether an assumed sentence holds after all, relation by relation.
  for (const key of assumable) {
    const [name, arity] = [key.slice(0, key.lastIndexOf('/')), Number(key.slice(key.lastIndexOf('/') + 1))];
    const sentence = new Struct(name, Array.from({ length: arity }, (_, i) => new Var(`A${i}`)));
    emit('backward', st('le:holds', sentence), [sentence], null, null);
  }
  // Constraints: the relations they reach, with an answer's assumptions as
  // the only assumptions, NAME:w; a violation, and the sentence whose
  // assumption repairs it, or 'none'.
  if (constraints.length) {
    helpers.add('le:consistent');
    const world = closure(new Set([...constraints.flatMap((c) => c.goals.flatMap((g) => [...calls(g)]))]));
    const worldly = (goal, u) => {
      if (!(goal instanceof Struct)) return goal;
      if (world.has(keyOf(goal))) return new Struct(`${goal.name}:w`, [...goal.args, u]);
      return new Struct(goal.name, goal.args.map((arg) => worldly(arg, u)));
    };
    for (const clause of clauses) {
      if (!world.has(keyOf(clause.head)) || clause.head.name === ANSWER) continue;
      const u = new Var('U_');
      emit('backward', new Struct(`${clause.head.name}:w`, [...clause.head.args, u]), (clause.body ?? []).map((g) => worldly(g, u)), clause.line, clause.file, guardOf(clause));
    }
    for (const key of world) {
      if (!assumable.has(key)) continue;
      const [name, arity] = [key.slice(0, key.lastIndexOf('/')), Number(key.slice(key.lastIndexOf('/') + 1))];
      const args = Array.from({ length: arity }, (_, i) => new Var(`A${i}`)), u = new Var('U_');
      emit('backward', new Struct(`${name}:w`, [...args, u]), [st('le:member', new Struct(name, args), u)], null, null);
    }
    for (const constraint of constraints) {
      const u = new Var('U_');
      const negated = constraint.goals.find((g) => g instanceof Struct && g.name === 'not' && g.args.length === 1 && assumable.has(keyOf(g.args[0])));
      const fix = negated ? negated.args[0] : 'none';
      emit('backward', st('le:violation', constraint.scenario ?? 'none', u, fix), [...(constraint.scenario instanceof Var ? [st(SCENARIO, constraint.scenario)] : []),
        ...constraint.goals.map((g) => worldly(g, u))], constraint.line, constraint.file,
      { counter: { n: 0 }, scenario: constraint.scenario, rule: false });
    }
  }
  // Every answer gets the list of its unknowns, empty when it needs none.
  for (const clause of pending.filter((c) => c.head instanceof Struct && c.head.name === ANSWER)) {
    const final = fresh();
    if (clause.kind !== 'query') {
      const [body, u] = transform(clause.body, clause, EMPTY);
      const checked = constraints.length ? fresh() : final;
      clause.body = [...body, st('le:unknowns', u, checked), st('le:coherent', checked),
        ...(constraints.length ? [st('le:consistent', threaded ? clause.head.args[1] : 'none', checked, final)] : [])];
      helpers.add('le:coherent');
    }
    clause.head = new Struct(ANSWER, [...clause.head.args, final]);
  }
}

// A universal's check inside a negation: the variables of its assumption
// lists stand for any value there, so they become anonymous, _100000 on.
function renameApart(goal) {
  const map = new Map();
  const visit = (term) => {
    if (term instanceof Var && /^U\d+_$/.test(term.name)) {
      if (!map.has(term)) map.set(term, new Var(`_${100000 + map.size}`));
      return map.get(term);
    }
    if (term instanceof Struct) return new Struct(term.name, term.args.map(visit));
    return term;
  };
  return visit(goal);
}
