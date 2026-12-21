// Counterfactual questions change only ground facts. Candidate discovery
// suggests edits. Only a fresh run of the program can establish an answer.
import { Solver } from './engine.js';
import { goalTerm } from './goals.js';
import { Program, isGroundFact } from './program.js';
import { readTerm } from './reader.js';
import { Env, EyemindError, copyResolved, freshTerm, identity, isCallable, isGround, key, unify } from './terms.js';
import { SourceNaming, write } from './writer.js';

const MAX_EDITS = 8; // At most 255 nonempty subsets.
const MAX_INSPECTIONS = 10000;
const MAX_LINKS = 64;

function allowedEdits(edits, stated) {
  const choices = new Map();
  for (const { remove, value } of edits) {
    const fact = readTerm(value);
    if (!isGroundFact(fact)) throw new EyemindError(`${value} is not a ground fact`);
    const id = identity(fact);
    if (remove !== stated.has(id)) {
      throw new EyemindError(`${write(fact)} is ${remove ? 'not' : 'already'} a stated fact`);
    }
    choices.set(id, { remove, fact });
    if (choices.size > MAX_EDITS) throw new EyemindError(`--what-must-change accepts at most ${MAX_EDITS} distinct edits`);
  }
  return [...choices.values()];
}

// Follow matching heads to ground premises. A known fact for one premise
// can bind a variable in another, even when the missing premise comes first.
// Never run primitives backwards or invent constants for unbound variables.
function discover(solver, goal, stated) {
  const rules = new Map(), facts = new Map(), known = new Set();
  function index(map, term, value) {
    const id = key(term);
    if (!map.has(id)) map.set(id, []);
    map.get(id).push(value);
  }
  function remember(fact) {
    if (!isGround(fact)) return;
    index(facts, fact, fact);
    known.add(identity(fact));
  }
  for (const clause of solver.program.clauses) {
    if (clause.parentId !== null || clause.restricted || clause.templates.length) continue;
    if (!clause.body.length) remember(clause.head);
    else for (const head of clause.heads ?? [clause.head]) {
      if (head !== 'true' && head !== 'false') index(rules, head, { head, body: clause.body });
    }
  }
  const inputRelations = new Set(facts.keys());
  for (const node of solver.derived) remember(node.goal);

  // Under negation, look for ways to break a supporting derivation. A
  // second negation reverses the direction again. Multiple supports may
  // need several removals, which the subset search will try together.
  const choices = new Map(), seen = new Set(), queue = [];
  let budget = MAX_INSPECTIONS, truncated = false;
  function enqueue(target, negative, depth) {
    if (!isCallable(target)) return;
    const id = identity(target), visit = (negative ? '-' : '+') + id;
    if (seen.has(visit)) return;
    if (depth > MAX_LINKS) {
      truncated = true;
      return;
    }
    seen.add(visit);
    queue.push({ target, id, negative, depth });
  }
  enqueue(goal, false, 0);
  for (const { target, id, negative, depth } of queue) {
    if (--budget < 0 || choices.size > MAX_EDITS) break;
    const relation = key(target);
    if (relation === 'and/2' || relation === 'or/2') {
      for (const part of target.args) enqueue(part, negative, depth + 1);
      continue;
    }
    if (relation === 'not/1') {
      enqueue(target.args[0], !negative, depth + 1);
      continue;
    }
    if (!negative && known.has(id)) continue;
    if (negative && stated.has(id) && isGroundFact(target)) choices.set(id, { remove: true, fact: target });
    const pattern = isGround(target) ? target : freshTerm(target, 'question');
    let matched = false;
    for (const { head, body } of rules.get(relation) ?? []) {
      if (--budget < 0) break;
      const env = new Env();
      if (!unify(head, pattern, env)) continue;
      matched = true;
      function premises() {
        for (const item of body) {
          if (--budget < 0) return;
          if (isGround(item, env)) enqueue(copyResolved(item, env), negative, depth + 1);
        }
      }
      premises();
      for (const item of body) {
        if (--budget < 0) break;
        if (!isCallable(item) || isGround(item, env)) continue;
        for (const fact of facts.get(key(item)) ?? []) {
          if (--budget < 0) break;
          const mark = env.mark();
          if (unify(item, fact, env)) premises();
          env.undo(mark);
        }
      }
    }
    if (!negative && target !== goal && isGroundFact(target) && (!matched || inputRelations.has(relation))) {
      choices.set(id, { remove: false, fact: target });
    }
  }
  return { edits: [...choices.values()].slice(0, MAX_EDITS), truncated: truncated || budget < 0 || choices.size > MAX_EDITS };
}

function changed(program, edits) {
  const removed = new Set(edits.filter((e) => e.remove).map((e) => identity(e.fact)));
  const base = removed.size ? new Program(program.sources.filter((s) => s.kind !== 'fact' || !removed.has(identity(s.head)))) : program;
  return base.withFacts(edits.filter((e) => !e.remove).map((e) => e.fact));
}

function* combinations(edits, count, start = 0, selected = []) {
  if (!count) yield selected;
  else for (let i = start; i <= edits.length - count; i++) {
    yield* combinations(edits, count - 1, i + 1, [...selected, edits[i]]);
  }
}

export function whatMustChange(program, input, options, supplied) {
  const goal = goalTerm(input);
  const stated = new Set(program.sources.filter((s) => s.kind === 'fact').map((s) => identity(s.head)));
  const allowed = allowedEdits(supplied, stated);
  const stats = { inferences: 0, rounds: 0, derived: 0, trials: 0 };
  function ask(solver) {
    solver.stats = stats;
    solver.forward(false);
    if (solver.haltCode === null) {
      for (const [env] of solver.solve([goal])) return write(goal, env, new SourceNaming());
    }
    return null;
  }
  const original = new Solver(program, options);
  const answer = ask(original);
  const result = (message) => ({ stdout: message + '\n', stats, haltCode: original.haltCode });
  if (original.haltCode !== null) return result("Halted on 'false' before the goal could be tried.");
  if (answer !== null) return result(`No changes needed. Goal holds: ${answer}`);
  const { edits, truncated } = allowed.length ? { edits: allowed } : discover(original, goal, stated);
  const candidates = `${edits.length} candidate edit${edits.length === 1 ? '' : 's'}`;
  const lines = [];
  if (truncated) lines.push('Automatic search limited. Supply explicit edits to explore other possibilities.');
  for (let size = 1; size <= edits.length; size++) {
    const answers = [];
    for (const subset of combinations(edits, size)) {
      stats.trials++;
      const found = ask(new Solver(changed(program, subset), options));
      if (found === null) continue;
      answers.push(`Option ${answers.length + 1}:\n` +
        subset.map(({ remove, fact }) => `  ${remove ? 'Remove' : 'Add'} ${write(fact)}`).join('\n') +
        `\n  Goal holds: ${found}`);
    }
    if (answers.length) {
      lines.push(`Minimum: ${size} of ${candidates}.`, ...answers);
      return result(lines.join('\n'));
    }
  }
  lines.push(edits.length ? `No solution among ${candidates} for ${write(goal)}.` : `No candidate edits found for ${write(goal)}.`,
    'Try --add-fact or --remove-fact with specific ground facts.');
  return result(lines.join('\n'));
}
