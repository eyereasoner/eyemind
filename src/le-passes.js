// Passes over the clauses of a Logical English document, before they are
// stated: recursion as forward rules, the worlds of flip queries,
// source-scoped proofs, and negation through recursion in levels.
import { components, keyOf, varsOf } from './le-goals.js';
import { ADMISSIBLE, ANSWER, SCENARIO, st } from './le-words.js';
import { EyemindError, Struct, Var, listFromItems } from './terms.js';
import { write } from './writer.js';

// LE runs recursive rules with tabling (LE1) or a loop check (LE2), so a rule
// that depends on itself, directly or through others, ends where Prolog's
// search would not. LS forward rules reach the least fixpoint that tabling
// computes. A recursive group of rules therefore becomes forward rules when
// each of its rules binds every variable of its conclusion through the
// relations of its conditions; a rule whose conclusion depends on how it is
// called, such as a counter that goes down, stays backward. Returns the
// relations of the recursive groups that stay backward.
export function forwardRecursion(pending, templates, threaded, assumable = new Set()) {
  const keys = new Set([...templates.map((t) => `${t.name}/${t.arity + (threaded ? 1 : 0)}`), `is_a/${threaded ? 3 : 2}`]);
  const calls = (term, out = new Set()) => {
    if (term instanceof Struct) {
      if (keys.has(keyOf(term))) out.add(keyOf(term));
      else for (const arg of term.args) calls(arg, out);
    }
    return out;
  };
  const rules = pending.filter((clause) => clause.kind === 'backward' && clause.guard?.rule);
  const edges = new Map();
  for (const rule of rules) {
    const from = keyOf(rule.head);
    if (!edges.has(from)) edges.set(from, new Set());
    for (const goal of rule.body) for (const to of calls(goal)) edges.get(from).add(to);
  }
  const component = components(edges.keys(), (v) => edges.get(v) ?? []);
  const recursive = (key) => component.get(key)?.length > 1 || edges.get(key)?.has(key);
  const backward = [];
  const bound = (rule) => {
    const relations = new Set();
    for (const goal of rule.body) if (keys.has(keyOf(goal)) || keyOf(goal) === `${SCENARIO}/1`) varsOf(goal, relations);
    return [...varsOf(rule.head)].every((v) => /^_\d+$/.test(v.name) || relations.has(v));
  };
  for (const members of new Set(component.values())) {
    if (!recursive(members[0])) continue;
    const group = rules.filter((rule) => members.includes(keyOf(rule.head)));
    if (group.every(bound)) for (const rule of group) rule.kind = 'forward';
    else backward.push(...members);
  }
  return backward;
}

// LE2's flip queries. A changed scenario is the world le:flip(S, Changes): its
// stated facts are those of S, without the removed ones, with the added ones,
// and the rules run in it as in any scenario. A change adds or removes a fact
// of a template that no rule concludes, or one marked undefined or judged,
// filled with individuals the scenario names; an answer is a smallest set of
// at most three changes that makes the goal hold.
const FLIP_LIMIT = 3;
export function flipWorlds(pending, { templates, flips, scenarios, helpers, emit }) {
  const concluded = new Set(pending.filter((c) => c.guard?.rule).map((c) => keyOf(c.head)));
  const marked = templates.filter((t) => t.scenarioElement);
  const changeable = (marked.length ? marked : templates.filter((t) => !t.function && !concluded.has(`${t.name}/${t.arity + 1}`)))
    .filter((t, i, all) => all.findIndex((u) => u.name === t.name && u.arity === t.arity) === i);
  const isChangeable = (name, arity) => changeable.some((t) => t.name === name && t.arity === arity);
  // The facts each scenario states, and the knowledge base's facts, which
  // hold in every world.
  const stated = new Map(scenarios.map((s) => [s, []]));
  for (const clause of pending) {
    const head = clause.head;
    if (clause.kind === 'query' || !(head instanceof Struct) || head.args.length === 0 || head.name.startsWith('le:')) continue;
    const world = head.args[0];
    if (clause.kind === 'fact' && typeof world === 'string' && stated.has(world)) {
      const fact = new Struct(head.name, head.args.slice(1));
      fact.kb = clause.kb === true;
      stated.get(world).push(fact);
    }
    // A knowledge-base fact holds in a changed world too.
    if (world instanceof Var && clause.body?.length === 1 && clause.body[0] instanceof Struct && clause.body[0].name === SCENARIO) {
      clause.body = [st('le:world', world)];
    }
  }
  // The changed worlds are finite: each set of at most FLIP_LIMIT candidate
  // changes of a scenario. Each world states its facts: the scenario's, without
  // the removed ones, with the added ones, so that every rule runs in it.
  const S = new Var('Scenario');
  emit('backward', st('le:world', S), [st(SCENARIO, S)], null, null);
  let size = 0;
  for (const [scenario, facts] of stated) {
    // A place is filled with the individuals of its type, or with every
    // individual when the scenario names none of that type; a kind is no
    // individual.
    const kinds = new Set(facts.filter((f) => f.name === 'is_a').map((f) => f.args[1]));
    const individuals = [...new Set(facts.flatMap((f) => f.name === 'is_a' ? [f.args[0]] : f.args).filter((a) => typeof a === 'string' && !kinds.has(a)))];
    const ofType = (place) => {
      const typed = facts.filter((f) => f.name === 'is_a' && f.args[1] === place.name.split(' ').at(-1)).map((f) => f.args[0]);
      return typed.length ? typed : individuals;
    };
    const candidates = [];
    for (const fact of facts) if (!fact.kb && isChangeable(fact.name, fact.args.length)) candidates.push(st('remove', fact));
    for (const t of changeable) {
      if (t.arity > 2) continue;
      const places = t.parts.filter((part) => part.place).map(ofType);
      const fills = t.arity === 0 ? [[]] : t.arity === 1 ? places[0].map((a) => [a]) : places[0].flatMap((a) => places[1].map((b) => [a, b]));
      for (const fill of fills) {
        const sentence = new Struct(t.name, fill);
        if (!facts.some((f) => write(f) === write(sentence))) candidates.push(st('add', sentence));
      }
    }
    emit('fact', st('le:candidates', scenario, listFromItems(candidates)), [], null, null);
    const subsets = (from, k) => k === 0 ? [[]] : candidates.slice(from).flatMap((c, i) => subsets(from + i + 1, k - 1).map((rest) => [c, ...rest]));
    for (let k = 0; k <= FLIP_LIMIT; k++) {
      for (const changes of subsets(0, k)) {
        const world = st('le:flip', scenario, listFromItems(changes));
        const removed = new Set(changes.filter((c) => c.name === 'remove').map((c) => write(c.args[0])));
        const worldFacts = [...facts.filter((f) => !removed.has(write(f))), ...changes.filter((c) => c.name === 'add').map((c) => c.args[0])];
        size += worldFacts.length + 1;
        if (size > 200000) throw new EyemindError(`a flip query's search is larger than eyemind states: ${candidates.length} candidate changes in scenario ${scenario}`);
        emit('fact', st('le:world', world), [], null, null);
        for (const fact of worldFacts) emit('fact', new Struct(fact.name, [world, ...fact.args]), [], null, null);
      }
    }
  }
  helpers.add('le:choose');
  helpers.add('le:member');
  const sizes = listFromItems(Array.from({ length: FLIP_LIMIT + 1 }, (_, k) => BigInt(k)));
  for (const { name, goals, S: world, changes, line, file } of flips) {
    const size = new Var('K_'), candidates = new Var('Candidates_');
    emit('backward', st('le:flips', name, world, size, changes),
      [st('le:candidates', world, candidates), st('le:choose', size, candidates, changes), ...goals], line, file,
      { counter: { n: 100 }, scenario: st('le:flip', world, changes), rule: false });
    const smaller = new Var('J_');
    emit('backward', st('le:smaller', name, world, size), [st('le:member', smaller, sizes), st('lt', smaller, size), st('le:flips', name, world, smaller, new Var('_'))], line, file);
    const answer = st(ANSWER, name, world, changes);
    emit('backward', answer, [st(SCENARIO, world), st('le:member', size, sizes), st('le:flips', name, world, size, changes),
      st('not', st('le:smaller', name, world, size))], line, file);
    emit('query', answer, [], line, file);
  }
}

// LE2's source-scoped proof: "C according to S" proves C from the rules and
// facts of the program and only the scenario facts whose source is
// admissible under S. Every relation C can reach gets a second version,
// NAME:sc, with the scope as one more argument; in it, a scenario fact holds
// when its source is admissible under the scope.
export function scopeProofs(pending, { templates, threaded, emit }) {
  const user = new Set([...templates.map((t) => `${t.name}/${t.arity + (threaded ? 1 : 0)}`), `is_a/${threaded ? 3 : 2}`, `${ADMISSIBLE}/${threaded ? 3 : 2}`]);
  const placeholders = [];
  const find = (term) => {
    if (!(term instanceof Struct)) return;
    if (term.name === 'le:according' && term.args.length === 2) placeholders.push(term);
    for (const arg of term.args) find(arg);
  };
  for (const clause of pending) for (const goal of clause.body ?? []) find(goal);
  if (!placeholders.length) return;
  const calls = (term, out = new Set()) => {
    if (term instanceof Struct) {
      if (user.has(keyOf(term))) out.add(keyOf(term));
      for (const arg of term.args) calls(arg, out);
    }
    return out;
  };
  const reach = new Set();
  for (const p of placeholders) for (const k of calls(p.args[0])) reach.add(k);
  for (let changed = true; changed;) {
    changed = false;
    for (const clause of pending) {
      if (!reach.has(keyOf(clause.head))) continue;
      for (const goal of clause.body ?? []) for (const k of calls(goal)) if (!reach.has(k)) { reach.add(k); changed = true; }
    }
  }
  const scoped = (term, scope) => {
    if (!(term instanceof Struct)) return term;
    if (term.name === 'le:according' && term.args.length === 2) return scoped(term.args[0], term.args[1]);
    if (scope !== null && reach.has(keyOf(term))) return new Struct(`${term.name}:sc`, [...term.args, scope]);
    return new Struct(term.name, term.args.map((arg) => scoped(arg, scope)));
  };
  const admissible = (scenario, source, scope) => new Struct(ADMISSIBLE, [...(threaded ? [scenario] : []), source, scope]);
  for (const clause of [...pending]) {
    if (!reach.has(keyOf(clause.head)) || clause.kind === 'query') continue;
    const scope = new Var('Scope_');
    if (clause.evidence === null) continue;
    const head = new Struct(`${clause.head.name}:sc`, [...clause.head.args, scope]);
    if (clause.evidence !== undefined) {
      emit('backward', head, [admissible(clause.head.args[0], clause.evidence, scope)], clause.line, clause.file);
    } else {
      emit('backward', head, (clause.body ?? []).map((goal) => scoped(goal, scope)), clause.line, clause.file,
        clause.guard && { ...clause.guard, counter: { n: clause.guard.counter.n } });
    }
  }
  for (const clause of pending) if (clause.body) clause.body = clause.body.map((goal) => scoped(goal, null));
  // A source is admissible under itself.
  const S = new Var('Scenario'), X = new Var('X');
  emit('backward', admissible(S, X, X), threaded ? [st(SCENARIO, S)] : [], null, null);
}

// LE runs a rule top-down, so a negation or a collection may reach the rule's
// own relation, through other rules, as long as the data never closes the
// cycle. LS stratifies statically, so such a group of relations is unfolded
// into levels: a negation or collection at level k calls level k + 1, a
// relation of its own. The answers are exact up to DEPTH levels; a program
// that needs more stops with an error that says so.
const DEPTH = 8;
export function unfold(pending, templates, threaded) {
  const keys = new Set([...templates.map((t) => `${t.name}/${t.arity + (threaded ? 1 : 0)}`), `is_a/${threaded ? 3 : 2}`, `le_is/${threaded ? 3 : 2}`]);
  const closedControl = (term) => term instanceof Struct && ((term.name === 'not' && term.args.length === 1) || ((term.name === 'findall' || term.name === 'findall_sorted') && term.args.length === 3));
  const edges = new Map();
  const visitCalls = (term, from, closed, rule) => {
    if (!(term instanceof Struct)) return;
    if (keys.has(keyOf(term))) edges.get(from).push([keyOf(term), closed, rule]);
    for (const arg of term.args) visitCalls(arg, from, closed || closedControl(term), rule);
  };
  const rules = pending.filter((c) => c.kind !== 'query' && c.head instanceof Struct && keys.has(keyOf(c.head)));
  for (const rule of rules) {
    if (!edges.has(keyOf(rule.head))) edges.set(keyOf(rule.head), []);
    for (const goal of rule.body ?? []) visitCalls(goal, keyOf(rule.head), false, rule);
  }
  // The strongly connected components, and those with a closed edge inside.
  const component = components(edges.keys(), (v) => (edges.get(v) ?? []).map(([w]) => w));
  const unfolded = new Set();
  for (const [from, list] of edges) {
    for (const [to, closed] of list) if (closed && component.get(from)?.includes(to)) for (const m of component.get(from)) unfolded.add(m);
  }
  if (!unfolded.size) return;
  const descriptions = new Map(templates.map((t) => [`${t.name}/${t.arity + (threaded ? 1 : 0)}`, t.text.replace(/\* ([^*]+?) \*/g, '$1')]));
  const diagnostics = new Map();
  for (const group of new Set([...unfolded].map((key) => component.get(key)))) {
    const involved = new Set();
    for (const key of group) {
      for (const [to, , rule] of edges.get(key) ?? []) {
        if (group.includes(to)) {
          const label = `"${descriptions.get(key) ?? rule.head.name}"`;
          involved.add(rule.file && rule.line !== null ? `${label} (${rule.file}:${rule.line})` : label);
        }
      }
    }
    const message = `unstratified negation or collection dependency (exceeded ${DEPTH} levels) involving ${[...involved].join(', ')}`;
    for (const key of group) diagnostics.set(key, message);
  }
  const named = (term, level) => level === 0 ? term : new Struct(`${term.name}#${level}`, term.args);
  const rename = (term, level, closed) => {
    if (!(term instanceof Struct)) return term;
    if (unfolded.has(keyOf(term))) {
      const target = closed ? level + 1 : level;
      // Past the last level, the call stops the run and says why.
      if (target >= DEPTH) return st('raise_error', diagnostics.get(keyOf(term)));
      return named(term, target);
    }
    return new Struct(term.name, term.args.map((arg) => rename(arg, level, closed || closedControl(term))));
  };
  const copies = [];
  for (const clause of pending) {
    if (clause.kind === 'query' || !unfolded.has(keyOf(clause.head))) {
      if (clause.body) clause.body = clause.body.map((goal) => rename(goal, 0, false));
      continue;
    }
    for (let level = 1; level < DEPTH; level++) {
      copies.push({ ...clause, head: named(clause.head, level), body: clause.body?.map((goal) => rename(goal, level, false)),
        guard: clause.guard && { ...clause.guard, counter: { n: clause.guard.counter.n } } });
    }
    if (clause.body) clause.body = clause.body.map((goal) => rename(goal, 0, false));
  }
  pending.push(...copies);
}
