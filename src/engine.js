// Backward resolution, forward fixpoints and proof recording.
import { PRIMITIVE_KEYS, STATE_TESTS, isWhenGround, primitive } from './builtins.js';
import { Reliance, Settler, Unsettled, markUsed } from './closure.js';
import { freshClause, matchHead, renaming, text, variant } from './common.js';
import { goalTerm, subgoals } from './goals.js';
import { callQuestions, replayTables, replayer } from './fidelity.js';
import { INSPECTION_KEYS } from './inspection.js';
import { checkRendered, clauseDisplay, renderProof } from './proof.js';
import { CONTROL_KEYS, Program } from './program.js';
import {
  Env, EyemindError, Struct, Var, compareTerms, compareText, conjunction, copyResolved, deref, flattenConjunction, freshTerm,
  identity, indexKey, isAnonymous, isCallable, isGround, isGroundButAnonymous, isTerm, key, keyArity, listFromItems,
  match, properListItems, sortCollected, TermIds, unify, variables,
} from './terms.js';
import { Lettering, SourceNaming, write } from './writer.js';

const BUILTIN = 'builtin';
const CONTROL = 'control';
const ABSENT = 'absent';
const COLLECTED = 'collected';
const TABLED = 'tabled';

// A goal that waits (LS-SPEC Section 8.1) starts nothing: its body sets it
// aside. A frame at PICK chooses its next goal, set aside or written, and a
// search started to probe one goal reports WAITING when that goal waits.
const WAIT = Symbol('wait');
const WAITING = Symbol('waiting');
const PICK = -1;

// Programs compiled from RDF, N3 and SPARQL 1.2 RL run longer than eyemind's
// defaults allow.
export const COMPILED_LIMITS = { maxDepth: 1000000, maxIterations: 100000, maxInferences: 1000000000 };

// A table's answers in the standard order, and among answers equal in it,
// such as 0.0 and -0.0, by their canonical text.
function sortTable(table) {
  table.nodes.sort((a, b) => compareTerms(a.goal, b.goal) || compareText(text(a.goal), text(b.goal)));
}

function complete(table) {
  table.complete = true;
  sortTable(table);
}

// One proof step: a goal, how it was justified, and the steps it used.
export class Node {
  constructor(goal, by, bindings = NO_NODES, children = NO_NODES, collectedUses = null, final = false, scoped = NO_NODES) {
    this.goal = goal;
    // A derived fact's node is resolved once and for all when the fact is
    // derived, so whatever uses the fact shares the node, derivation and all.
    this.final = final;
    this.by = by;
    this.bindings = bindings;
    this.children = children;
    // A collection has no children in a proof, so its node keeps the clauses
    // its answers used.
    this.collectedUses = collectedUses;
    this.scoped = scoped;
    this.generic = false;
  }
}

// The step a frame's body will justify once it is finished.
class Pending {
  constructor(goal, by, bindings, cut, prefix = NO_NODES) {
    this.goal = goal;
    this.by = by;
    this.bindings = bindings;
    this.cut = cut;
    this.prefix = prefix;
  }
}

// One body being worked through. Frames never change once made. Until a goal
// of the body waits, index is the goal being solved and the goals before it
// are done. After one waits, delay holds where the body stands, index is the
// goal being solved, or PICK when the next one is to be chosen:
//   next      the next written goal not yet started
//   waiting   the goals set aside, in written order
//   first     the first goal set aside, before which every goal is done
//   base      how many proof nodes those goals before it recorded
//   counts    how many each goal from first on recorded, once done
class Frame {
  constructor(goals, index, nodes, parent, pending, depth, delay = null) {
    this.goals = goals;
    this.index = index;
    this.nodes = nodes;
    this.parent = parent;
    this.pending = pending;
    this.depth = depth;
    this.delay = delay;
  }
}

function bisectLeft(order, value) {
  let low = 0;
  let high = order.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (order[mid] < value) low = mid + 1;
    else high = mid;
  }
  return low;
}

// A choice point: the frame it was made in and its untried alternatives: the
// derived facts from start to stop, then the source clauses. With an order,
// the facts are those at the indexes order[start:stop].
class Point {
  constructor(kind, frame, mark, goal, { alternatives = NO_NODES, facts = NO_NODES, clauses = NO_NODES,
    iterator = null, start = 0, stop = null, order = null } = {}) {
    this.kind = kind;
    this.frame = frame;
    this.mark = mark;
    this.goal = goal;
    this.alternatives = alternatives;
    this.facts = facts;
    this.clauses = clauses;
    this.position = 0;
    this.iterator = iterator;
    this.order = order;
    if (order === null) {
      this.start = start;
      this.stop = stop === null ? facts.length : stop;
    } else {
      this.start = bisectLeft(order, start);
      this.stop = stop === null ? order.length : bisectLeft(order, stop);
    }
  }

  count() {
    if (this.kind === 'branch' || this.kind === 'inspection') return this.alternatives.length;
    return this.stop - this.start + this.clauses.length;
  }
}

const NO_NODES = Object.freeze([]);

// Add a fact number to an index bucket: a single number, then an array of them.
function addToBucket(index, key, number) {
  const bucket = index.get(key);
  if (bucket === undefined) index.set(key, number);
  else if (typeof bucket === 'number') index.set(key, [bucket, number]);
  else bucket.push(number);
}
const QUIET = new Pending(null, null, NO_NODES, null);
const SPLICE = 'splice';

function resolveOne(node, env) {
  const goal = copyResolved(node.goal, env);
  // A state test whose goal no later binding changed is an ordinary builtin.
  const by = isTerm(node.by, 'called', 1) && variant(goal) === variant(node.by.args[0]) ? BUILTIN : node.by;
  return new Node(goal, by,
    node.bindings.map(([name, value]) => [name, copyResolved(value, env)]),
    new Array(node.children.length).fill(null), node.collectedUses, false,
    node.scoped.map((term) => copyResolved(term, env)));
}

// An inspected source rule supplies universal variables. Follow the recorded
// evidence so ordinary fresh variables still receive existential witnesses.
function scopedVariables(nodes, env) {
  const found = new Map();
  const seen = new Set();
  const pending = [...nodes];
  while (pending.length) {
    const node = pending.pop();
    if (seen.has(node)) continue;
    seen.add(node);
    if (isTerm(node.by, 'source', 1)) variables(copyResolved(node.goal, env), found);
    for (const term of node.scoped) variables(copyResolved(term, env), found);
    pending.push(...node.children);
  }
  return found;
}

// A universal derived pattern is renamed together with its evidence at each
// use. Renaming just its head would disconnect the certificate's variables.
function freshNode(node, suffix, names = new Map()) {
  const copies = new Map();
  const make = (source) => new Node(freshTerm(source.goal, suffix, names, true), source.by,
    source.bindings.map(([name, value]) => [name, freshTerm(value, suffix, names, true)]),
    [], source.collectedUses, false, source.scoped.map((term) => freshTerm(term, suffix, names, true)));
  const root = make(node);
  copies.set(node, root);
  const pending = [node];
  while (pending.length) {
    const source = pending.pop();
    const target = copies.get(source);
    for (const child of source.children) {
      if (!copies.has(child)) {
        copies.set(child, make(child));
        pending.push(child);
      }
      target.children.push(copies.get(child));
    }
  }
  return root;
}

// The error for a negation whose goal still has a variable to bind, naming
// the variables as the program wrote them rather than as renamed apart.
function unboundNegation(goal, env) {
  const naming = new SourceNaming();
  const resolved = copyResolved(goal, env);
  const shown = write(resolved, null, naming);
  const unbound = [...new Set([...variables(resolved).values()]
    .filter((variable) => !isAnonymous(variable)).map((variable) => naming.get(variable.name)))];
  const error = new EyemindError('negation requires a goal whose variables are bound, except for anonymous ones: ' +
    `${unbound.join(', ')} ${unbound.length === 1 ? 'is' : 'are'} unbound in ${shown}`);
  error.goal = goal;
  return error;
}

// Resolve a proof forest with an explicit stack: a derivation chain is as deep
// as the search that produced it. A derived fact's node is already final and
// is shared rather than copied, which keeps a long forward chain from being
// copied again at every step.
function resolveNode(node, env) {
  if (node.final) return node;
  const root = resolveOne(node, env);
  const pending = [[node, root]];
  while (pending.length) {
    const [source, target] = pending.pop();
    source.children.forEach((child, index) => {
      if (child.final) {
        target.children[index] = child;
        return;
      }
      const copy = resolveOne(child, env);
      target.children[index] = copy;
      if (child.children.length) pending.push([child, copy]);
    });
  }
  return root;
}

// The source clauses a set of proof nodes rests on.
export function clausesUsed(nodes, used = new Set()) {
  const pending = [...nodes];
  const seen = new Set();
  while (pending.length) {
    const node = pending.pop();
    if (seen.has(node)) continue;
    seen.add(node);
    if (isTerm(node.by, 'clause', 1) || isTerm(node.by, 'source', 1)) used.add(Number(node.by.args[0]));
    if (node.collectedUses) for (const id of node.collectedUses) used.add(id);
    for (const child of node.children) pending.push(child);
  }
  return used;
}

// The source clauses that searches behind a trusted boundary could consult.
// A negation or a collection records no derivation in a proof, so follow its
// goal through the program instead: every clause whose head could answer a
// goal it reaches, and the goals in that clause's body, transitively.
export function clausesBehindBoundaries(program, roots) {
  const byKey = new Map();
  for (const clause of program.clauses) {
    for (const head of clause.heads || [clause.head]) {
      if (isCallable(head)) {
        const headKey = key(head);
        if (!byKey.has(headKey)) byKey.set(headKey, []);
        byKey.get(headKey).push(clause);
      }
    }
  }
  const pending = [];
  function visit(goal) {
    if (!isCallable(goal)) return;
    const inner = subgoals(goal);
    if (inner !== null) {
      for (const part of inner) visit(part);
    } else if (!PRIMITIVE_KEYS.has(key(goal))) {
      pending.push(key(goal));
    }
  }
  const nodes = [...roots];
  const visited = new Set();
  while (nodes.length) {
    const node = nodes.pop();
    if (visited.has(node)) continue;
    visited.add(node);
    if (node.by === ABSENT || node.by === COLLECTED) visit(node.goal);
    for (const child of node.children) nodes.push(child);
  }
  const seen = new Set();
  const reached = new Set();
  while (pending.length) {
    const goalKey = pending.pop();
    if (seen.has(goalKey)) continue;
    seen.add(goalKey);
    if (INSPECTION_KEYS.has(goalKey)) {
      // Inspection reads a rule's structure without solving its body.
      for (const entry of program.inspections.get(goalKey)) reached.add(entry.id);
      continue;
    }
    for (const clause of byKey.get(goalKey) || []) {
      reached.add(clause.id);
      for (const parent of clause.scopeIds) if (program.byId.has(parent)) reached.add(parent);
      for (const goal of clause.body) visit(goal);
    }
  }
  return reached;
}

function compareChosen(a, b) {
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    const x = a[i];
    const y = b[i];
    if (x[0] !== y[0]) return x[0] < y[0] ? -1 : 1;
    if (x[1] !== y[1]) return x[1] < y[1] ? -1 : 1;
  }
  return a.length - b.length;
}

export class Solver {
  constructor(program, options) {
    this.program = program;
    this.options = options;
    this.recording = Boolean(options.proof || program.inspectionEnabled);
    this.serial = 0;
    this.facts = new Map();
    // Derived facts indexed by argument: for each name and arity, one map
    // per argument position from an atom or number to the indexes, in order,
    // of the facts with that value there.
    this.factIndex = new Map();
    // Derived facts are also indexed on adjacent argument pairs, so a goal such
    // as rdf(S, P, O, G) with a common subject and a given property finds its
    // facts directly rather than among all the subject's facts.
    this.pairIndex = new Map();
    this.factKeys = new Set();
    this.termIds = new TermIds();
    for (const fact of program.sourceFactsForDerived()) this.factKeys.add(this.factKey(fact));
    this.genericKeys = new Set();
    this.genericPredicates = new Set();
    this.derived = [];
    this.guards = [];
    this.reported = new Map();
    this.stats = { inferences: 0, rounds: 0, derived: 0 };
    this.haltCode = null;
    this.maxDepth = options.maxDepth || 1000000;
    // Semi-naive forward reasoning: while a rule's body is searched with a
    // window, each of its goals sees only the derived facts in its window,
    // and the alternative each goal took is noted in chosen.
    this.window = null;
    this.windowGoals = null;
    this.chosen = null;
    this.snapshots = new Map();
    this.direct = new Map();
    this.groundCalls = new Map();
    this.rules = new Map();
    this.ruleKeys = new Map();
    this.maxInferences = options.maxInferences || 1000000;
    // The tables of calls to tabled relations, by call up to renaming, and
    // those still being made, innermost last; lowest is the position of the
    // lowest such table the current evaluation consulted.
    this.tables = new Map();
    this.tableStack = [];
    this.lowest = Infinity;
    this.bypass = null;
    // Answers gained by any table, and the position from which tables are
    // made for a negation or collection, which needs them complete.
    this.gained = 0;
    this.base = 0;
  }

  // Proof nodes are recorded only when a proof is asked for. Without one,
  // frames share an empty array and a finished body has nothing to hand back.
  advance(frame, node) {
    if (frame.delay !== null) return this.done(frame, this.recording ? [node] : NO_NODES);
    return new Frame(frame.goals, frame.index + 1,
      this.recording ? [...frame.nodes, node] : NO_NODES,
      frame.parent, frame.pending, frame.depth);
  }

  // A goal of a body with goals set aside is done: its proof nodes take the
  // place of the goal as written, and the body's next goal is chosen.
  done(frame, added) {
    const delay = frame.delay;
    if (!this.recording) return new Frame(frame.goals, PICK, NO_NODES, frame.parent, frame.pending, frame.depth, delay);
    let at = delay.base;
    for (let position = delay.first; position < frame.index; position++) at += delay.counts[position - delay.first] ?? 0;
    const counts = delay.counts.slice();
    counts[frame.index - delay.first] = added.length;
    return new Frame(frame.goals, PICK, [...frame.nodes.slice(0, at), ...added, ...frame.nodes.slice(at)],
      frame.parent, frame.pending, frame.depth, { ...delay, counts });
  }

  // The goal at frame.index waits: set it aside and choose the next goal.
  setAside(frame) {
    const delay = frame.delay ?? { next: frame.index + 1, waiting: [], first: frame.index, base: frame.nodes.length, counts: [] };
    return new Frame(frame.goals, PICK, frame.nodes, frame.parent, frame.pending, frame.depth,
      { ...delay, waiting: [...delay.waiting, frame.index] });
  }

  // The next goal of a body with goals set aside: the first set aside that no
  // longer waits, in written order, else the next written goal, else, when
  // none is left, the first when_ground set aside, which runs even while it
  // waits. Any other goal still set aside then raises its error. Returns the
  // frame to continue from, or null when the goal chosen has no solution.
  pick(frame, env, choices) {
    const { goals, delay } = frame;
    const at = (position, waiting) => new Frame(goals, position, frame.nodes, frame.parent, frame.pending, frame.depth,
      { ...delay, waiting });
    for (const position of delay.waiting) {
      const next = this.attempt(at(position, delay.waiting.filter((p) => p !== position)), env, choices, false);
      if (next !== WAIT) return next;
    }
    if (delay.next < goals.length) {
      return new Frame(goals, delay.next, frame.nodes, frame.parent, frame.pending, frame.depth, { ...delay, next: delay.next + 1 });
    }
    if (!delay.waiting.length) return new Frame(goals, goals.length, frame.nodes, frame.parent, frame.pending, frame.depth, delay);
    const forced = delay.waiting.find((p) => isWhenGround(goals[p], env)) ?? delay.waiting[0];
    return this.attempt(at(forced, delay.waiting.filter((p) => p !== forced)), env, choices, true);
  }

  // Start the goal at frame.index: the frame to continue from, null when it
  // has no solution, or WAIT when it waits; with force, it runs or raises
  // its error instead of waiting.
  attempt(frame, env, choices, force) {
    if (frame.depth > this.maxDepth) throw new EyemindError('backward reasoning exceeded max_depth');
    this.stats.inferences++;
    if (this.stats.inferences > this.maxInferences) throw new EyemindError('reasoning exceeded max_inferences');
    const goal = deref(frame.goals[frame.index], env);
    // A renamed-apart variable is named by what its clause or goal wrote.
    if (goal instanceof Var) {
      if (!force) return WAIT;
      throw new EyemindError(`the called variable ${goal.name.split('#')[0]} must be bound`);
    }
    if (!isCallable(goal)) throw new EyemindError(`expected a callable goal, got ${text(goal)}`);
    return this.step(goal, frame, env, choices, force);
  }

  childFrame(parent, goals, pending, depth) {
    // A last goal can return straight to its caller when there is no proof
    // step or control cut to finish. Choice points still retain their own
    // frames, so alternatives backtrack normally.
    if (!this.recording && (pending === QUIET || pending === SPLICE) && parent.delay === null &&
        parent.index + 1 === parent.goals.length) {
      return new Frame(goals, 0, NO_NODES, parent.parent, parent.pending, depth);
    }
    return new Frame(goals, 0, this.recording ? [] : NO_NODES, parent, pending, depth);
  }

  controlPending(goal, cut) {
    if (this.recording || cut !== null) return new Pending(goal, CONTROL, NO_NODES, cut);
    return QUIET;
  }

  // A finished body hands its nodes to the frame that started it: a
  // conjunction splices them in place, anything else wraps them as one step's
  // children.
  closeFrame(frame) {
    const parent = frame.parent;
    if (!this.recording) {
      if (parent.delay !== null) return this.done(parent, NO_NODES);
      return new Frame(parent.goals, parent.index + 1, NO_NODES, parent.parent, parent.pending, parent.depth);
    }
    let added;
    if (frame.pending === SPLICE) {
      added = frame.nodes;
    } else {
      const pending = frame.pending;
      added = [new Node(pending.goal, pending.by, pending.bindings, [...pending.prefix, ...frame.nodes])];
    }
    if (parent.delay !== null) return this.done(parent, added);
    return new Frame(parent.goals, parent.index + 1, [...parent.nodes, ...added], parent.parent, parent.pending, parent.depth);
  }

  // Backward search as an explicit machine rather than nested generators. A
  // frame is one body being worked through; frames are immutable, so a choice
  // point only has to remember the frame it was made in and backtracking is a
  // pointer assignment rather than an undo log. One substitution is threaded
  // through the whole search and restored by the trail, so an answer's
  // bindings are only valid until the next one is requested: every consumer
  // copies what it needs first.
  //
  // With probe, the search of a body of one goal reports WAITING and stops
  // when that goal waits, instead of running or raising its error.
  *solve(goals, env = new Env(), depth = 0, probe = false) {
    let frame = new Frame(goals, 0, this.recording ? [] : NO_NODES, null, null, depth);
    const choices = [];
    const entry = env.mark();
    let failed = false;
    try {
      while (true) {
        if (failed) {
          if (!choices.length) return;
          const point = choices[choices.length - 1];
          env.undo(point.mark);
          const resumed = this.retry(point, env);
          if (resumed === null) {
            choices.pop();
            continue;
          }
          frame = resumed;
          failed = false;
          continue;
        }
        if (frame.index === PICK) {
          const next = this.pick(frame, env, choices);
          if (next === null) failed = true;
          else frame = next;
          continue;
        }
        if (frame.index >= frame.goals.length) {
          if (frame.parent === null) {
            yield [env, frame.nodes];
            failed = true;
            continue;
          }
          // once/1 commits to its first solution by discarding the choice
          // points its own goal created.
          const cut = frame.pending !== SPLICE ? frame.pending.cut : null;
          if (cut !== null && choices.length > cut) choices.length = cut;
          frame = this.closeFrame(frame);
          continue;
        }
        const next = this.attempt(frame, env, choices, false);
        if (next === WAIT) {
          if (probe && frame.parent === null && frame.delay === null) {
            yield WAITING;
            return;
          }
          frame = this.setAside(frame);
          continue;
        }
        if (next === null) {
          failed = true;
          continue;
        }
        frame = next;
      }
    } finally {
      env.undo(entry);
    }
  }

  // Start one goal: the frame to continue from, null when it has no solution,
  // or WAIT when it waits and force is not given (LS-SPEC Section 8.1).
  step(goal, frame, env, choices, force = false) {
    const recording = this.recording;
    const goalKey = key(goal);
    if (goalKey === this.options.observeGoal?.key) this.options.observeGoal.visit(goal, env);
    const windowed = this.window !== null && frame.goals === this.windowGoals;
    if (windowed) this.chosen[frame.index] = [0, 0];
    if (goalKey === 'and/2') return this.childFrame(frame, flattenConjunction(goal), SPLICE, frame.depth);
    if (goalKey === 'not/1') {
      // Negation is a test, not a way to bind its variables; its anonymous
      // variables stand for any value.
      if (!isGroundButAnonymous(goal.args[0], env)) {
        if (!force) return WAIT;
        throw unboundNegation(goal, env);
      }
      const mark = env.mark();
      const iterator = this.solve([goal.args[0]], env, frame.depth + 1);
      const base = this.base;
      let absent;
      try {
        // A negation decides on complete tables only.
        this.base = this.tableStack.length;
        absent = iterator.next().done;
      } finally {
        this.base = base;
        iterator.return();
        env.undo(mark);
      }
      if (!absent) return null;
      return this.advance(frame, recording ? new Node(goal, ABSENT) : null);
    }
    if (goalKey === 'findall/3' || goalKey === 'findall_sorted/3') {
      const items = [];
      const scoped = [];
      const uses = recording ? new Set() : null;
      const mark = env.mark();
      const base = this.base;
      // A collection gathers from complete tables only.
      this.base = this.tableStack.length;
      try {
        for (const [answerEnv, nodes] of this.solve([goal.args[1]], env, frame.depth + 1)) {
          this.serial++;
          const names = new Map();
          items.push(freshTerm(copyResolved(goal.args[0], answerEnv), `collection${this.serial}`, names));
          if (this.program.inspectionEnabled && names.size) {
            for (const name of scopedVariables(nodes, answerEnv).keys()) {
              if (names.has(name)) scoped.push(names.get(name));
            }
          }
          if (recording) clausesUsed(nodes, uses);
        }
      } finally {
        this.base = base;
      }
      env.undo(mark);
      if (!unify(goal.args[2], listFromItems(goalKey === 'findall/3' ? items : sortCollected(items)), env)) {
        env.undo(mark);
        return null;
      }
      if (!recording) return this.advance(frame, null);
      return this.advance(frame, new Node(goal, COLLECTED, NO_NODES, NO_NODES, uses, false, scoped));
    }
    let point;
    if (INSPECTION_KEYS.has(goalKey)) {
      point = new Point('inspection', frame, env.mark(), goal, { alternatives: this.program.inspections.get(goalKey) });
    } else if (goalKey === 'or/2') {
      point = new Point('branch', frame, env.mark(), goal, { alternatives: goal.args });
    } else if (goalKey === 'call/1' || goalKey === 'once/1') {
      const cut = goalKey === 'once/1' ? choices.length : null;
      return this.childFrame(frame, [goal.args[0]], this.controlPending(goal, cut), frame.depth + 1);
    } else if (goalKey === 'when_ground/2') {
      const terms = properListItems(goal.args[0], env);
      if (terms === null) throw new EyemindError(`when_ground/2 needs a proper list of terms, got ${text(copyResolved(goal.args[0], env))}`);
      if (!force && !terms.some((term) => isGround(term, env))) return WAIT;
      return this.childFrame(frame, [goal.args[1]], this.controlPending(goal, null), frame.depth + 1);
    } else if (PRIMITIVE_KEYS.has(goalKey)) {
      // A primitive that would raise an error while it has an unbound
      // variable waits; once it has none, or forced, it raises the error.
      point = new Point('primitive', frame, env.mark(), goal);
      let next;
      try {
        point.iterator = primitive(goal, env);
        next = this.retry(point, env);
      } catch (error) {
        if (force || !(error instanceof EyemindError)) throw error;
        env.undo(point.mark);
        if (isGround(goal, env)) throw error;
        return WAIT;
      }
      if (next !== null) choices.push(point);
      return next;
    } else if (this.program.tabled.has(goalKey) && !this.expanding(goal)) {
      point = new Point('resolve', frame, env.mark(), goal, { facts: this.table(goal, env, frame.depth).nodes });
    } else if (windowed && this.window[frame.index] !== null) {
      const [start, stop, withClauses] = this.window[frame.index];
      point = new Point('resolve', frame, env.mark(), goal, {
        facts: this.facts.get(goalKey) || NO_NODES,
        clauses: withClauses ? this.candidates(goal, env, goalKey) : NO_NODES,
        start, stop, order: this.factOrder(goal, env, goalKey),
      });
    } else {
      // Derived facts are tried before source clauses. Neither list changes
      // while a search runs.
      point = new Point('resolve', frame, env.mark(), goal, {
        facts: this.facts.get(goalKey) || NO_NODES,
        clauses: this.candidates(goal, env, goalKey),
        order: this.factOrder(goal, env, goalKey),
      });
    }
    const next = this.retry(point, env);
    if (next === null) return null;
    if (point.kind === 'primitive' || point.position < point.count()) choices.push(point);
    return next;
  }

  // Whether a goal is the call a table is being made for, which is expanded
  // against the program rather than answered from its own table.
  expanding(goal) {
    if (goal !== this.bypass) return false;
    this.bypass = null;
    return true;
  }

  // The table of a call to a tabled relation (LS-SPEC Section 8.1): every
  // answer of the call in the least model, once each, ground, in the
  // standard order. A call that met tables still being made below it
  // returns its answers so far, and the lowest of those tables, which made
  // it, evaluates it again; a call that met none below it evaluates itself
  // and the tables made above it until none gains an answer, and they are
  // then complete. A ground call has no answer but itself, so it is complete
  // once it has that answer: a table that would evaluate itself again is
  // left to the nearest ground call below it, which stops as soon as it is
  // answered and drops the tables it made, though they could go on forever.
  // Each answer keeps the derivation that first found it.
  table(goal, env, depth) {
    const call = copyResolved(goal, env);
    const callKey = variant(call, true);
    let table = this.tables.get(callKey);
    if (table !== undefined) {
      if (!table.complete && table.index < this.base) {
        throw new EyemindError(`a negation or collection needs the table of ${write(call, null, new Lettering())}, ` +
                               'which a ground tabled call is still making');
      }
      if (!table.complete) this.lowest = Math.min(this.lowest, table.index);
      return table;
    }
    table = { call, ground: isGround(call), nodes: [], ids: new Set(), complete: false, index: this.tableStack.length };
    this.tables.set(callKey, table);
    this.tableStack.push(table);
    const outer = this.lowest;
    const stack = this.tableStack;
    try {
      this.lowest = Infinity;
      let gained = this.gained;
      this.evaluate(table, depth);
      if (this.lowest !== Infinity && this.lowest >= table.index && !(table.ground && table.nodes.length)) {
        let below = table.index - 1;
        while (below >= this.base && !(stack[below].ground && !stack[below].nodes.length)) below--;
        if (below >= this.base) this.lowest = below;
      }
      while (this.lowest >= table.index) {
        // Without a table still being made, one evaluation found every answer.
        if (this.lowest === Infinity || this.gained === gained || (table.ground && table.nodes.length)) {
          for (const member of stack.splice(table.index + 1)) this.tables.delete(variant(member.call, true));
          for (const member of stack.splice(table.index)) complete(member);
          this.lowest = outer;
          return table;
        }
        // Each evaluation reads the tables in the order they will have.
        for (let i = table.index; i < stack.length; i++) sortTable(stack[i]);
        this.lowest = Infinity;
        gained = this.gained;
        for (let i = table.index; i < stack.length && !(table.ground && table.nodes.length); i++) this.evaluate(stack[i], depth);
      }
      this.lowest = Math.min(outer, this.lowest);
      return table;
    } catch (error) {
      // A table an error interrupted is not kept, nor any made above it.
      for (const member of stack.splice(table.index)) this.tables.delete(variant(member.call, true));
      this.lowest = outer;
      throw error;
    }
  }

  // Expand a table's call once against the program, its inner calls
  // answered by their tables as they stand, counting each answer it gains.
  evaluate(table, depth) {
    const call = freshTerm(table.call, `table${++this.serial}`);
    this.bypass = call;
    for (const [answerEnv, nodes] of this.solve([call], new Env(), depth + 1)) {
      const answer = copyResolved(call, answerEnv);
      if (!isGround(answer)) {
        const lettering = new Lettering();
        throw new EyemindError(`the tabled call ${write(table.call, null, lettering)} has an answer that is not ground: ` +
                               `${write(answer, null, lettering)}; a tabled relation's answers bind every argument`);
      }
      const answerId = this.factKey(answer);
      if (table.ids.has(answerId)) continue;
      table.ids.add(answerId);
      let node;
      if (this.recording) {
        node = resolveNode(nodes[0], answerEnv);
        node.final = true;
      } else {
        node = new Node(answer, TABLED);
      }
      table.nodes.push(node);
      this.gained++;
    }
    this.bypass = null;
  }

  candidates(goal, env, goalKey) {
    const candidates = this.program.candidates(goal, env, goalKey);
    if (!this.program.hasTemplates) return candidates;
    if (!candidates.some((clause) => clause.parentId !== null)) return candidates;
    return candidates.flatMap((clause) => clause.parentId === null ? [clause] : this.rules.get(clause.id) || NO_NODES);
  }

  // A derived rule's captures are bound before its head meets the caller.
  // Its generator has already been solved; only its own body is searched.
  context(clause, names, env) {
    if (!clause.instance) return NO_NODES;
    const instance = clause.instance;
    const fresh = new Map();
    for (const [name, value] of instance.bindings) {
      if (names.has(name)) unify(names.get(name), instance.generic ? freshTerm(value, this.serial, fresh, true) : value, env);
    }
    return instance.generic ? instance.children.map((node) => freshNode(node, this.serial, fresh)) : instance.children;
  }

  deriveRules(template, captures, bindings, children) {
    const first = template.ids[0];
    let known = this.ruleKeys.get(first);
    if (known === undefined) this.ruleKeys.set(first, known = new Set());
    const generic = this.program.inspectionEnabled && !isGround(captures);
    const id = generic ? variant(captures) : identity(captures);
    if (known.has(id)) return false;
    known.add(id);
    // Ground captures cannot be changed by a caller. Their already-resolved
    // generator evidence can be shared by every use of the derived rule.
    if (!generic) for (const node of children) node.final = true;
    let derived = false;
    for (const ruleId of template.ids) {
      const original = this.program.byId.get(ruleId);
      if (!original) continue;
      const rule = Object.create(original);
      rule.instance = { bindings, children, generic };
      if (this.tables.size) this.tables.clear();
      let instances = this.rules.get(ruleId);
      if (instances === undefined) this.rules.set(ruleId, instances = []);
      instances.push(rule);
      derived = true;
    }
    return derived;
  }

  addFact(goalKey, node) {
    // A table answers from the facts derived so far.
    if (this.tables.size) this.tables.clear();
    if (node.generic) this.genericPredicates.add(goalKey);
    let facts = this.facts.get(goalKey);
    if (facts === undefined) {
      facts = [];
      this.facts.set(goalKey, facts);
    }
    const number = facts.length;
    facts.push(node);
    const arity = keyArity(goalKey);
    if (arity) {
      let positions = this.factIndex.get(goalKey);
      if (positions === undefined) {
        positions = Array.from({ length: arity }, () => new Map());
        this.factIndex.set(goalKey, positions);
      }
      const keys = node.goal.args.map((arg) => indexKey(arg));
      for (let position = 0; position < arity; position++) {
        if (keys[position] !== undefined) addToBucket(positions[position], keys[position], number);
      }
      if (arity > 1) {
        let pairs = this.pairIndex.get(goalKey);
        if (pairs === undefined) {
          pairs = Array.from({ length: arity - 1 }, () => new Map());
          this.pairIndex.set(goalKey, pairs);
        }
        for (let position = 0; position + 1 < arity; position++) {
          const first = keys[position];
          const second = keys[position + 1];
          if (first === undefined || second === undefined) continue;
          let inner = pairs[position].get(first);
          if (inner === undefined) pairs[position].set(first, inner = new Map());
          addToBucket(inner, second, number);
        }
      }
    }
  }

  // A ground fact's number from the run's TermIds, and identity() for
  // anything else, so duplicates are found without building a string.
  factKey(term) {
    const id = this.termIds.of(term);
    return id < 0 ? identity(term) : id;
  }

  // The indexes of the derived facts a goal could match, in order, when an
  // argument of the goal narrows them down; null to try them all.
  factOrder(goal, env, goalKey) {
    if (this.genericPredicates.has(goalKey)) return null;
    const positions = this.factIndex.get(goalKey);
    if (positions === undefined) return null;
    let best = null;
    let size = this.facts.get(goalKey).length;
    const keys = goal.args.map((arg) => indexKey(arg, env));
    const consider = (stored) => {
      const bucket = typeof stored === 'number' ? [stored] : stored ?? NO_NODES;
      if (bucket.length < size) {
        best = bucket;
        size = bucket.length;
      }
    };
    for (let position = 0; position < keys.length && size; position++) {
      if (keys[position] !== undefined) consider(positions[position].get(keys[position]));
    }
    const pairs = this.pairIndex.get(goalKey);
    for (let position = 0; pairs !== undefined && position + 1 < keys.length && size; position++) {
      if (keys[position] !== undefined && keys[position + 1] !== undefined) consider(pairs[position].get(keys[position])?.get(keys[position + 1]));
    }
    return best;
  }

  // How a solved primitive is justified: a state test whose goal still has a
  // variable keeps its instance as called, renamed apart from later bindings.
  primitiveBy(goal, env) {
    if (!STATE_TESTS.has(key(goal))) return BUILTIN;
    const called = copyResolved(goal, env);
    if (isGround(called)) return BUILTIN;
    return new Struct('called', [freshTerm(called, `called${++this.serial}`, new Map(), true)]);
  }

  // Take the next untried alternative of a choice point, or null. The caller
  // has already undone the bindings of the previous one.
  retry(point, env) {
    const recording = this.recording;
    const windowed = this.window !== null && point.frame.goals === this.windowGoals;
    if (point.kind === 'primitive') {
      if (point.iterator.next().done) return null;
      if (windowed) {
        this.chosen[point.frame.index] = [0, point.position];
        point.position++;
      }
      return this.advance(point.frame, recording ? new Node(point.goal, this.primitiveBy(point.goal, env)) : null);
    }
    const count = point.count();
    while (point.position < count) {
      const position = point.position;
      point.position++;
      if (point.kind === 'branch') {
        return this.childFrame(point.frame, [point.alternatives[position]],
          this.controlPending(point.goal, null), point.frame.depth + 1);
      }
      if (point.kind === 'inspection') {
        const source = point.alternatives[position];
        this.serial++;
        if (unify(point.goal, freshTerm(source.term, this.serial, new Map(), true), env)) {
          return this.advance(point.frame, recording ? new Node(point.goal, new Struct('source', [BigInt(source.id)])) : null);
        }
        env.undo(point.mark);
        continue;
      }
      const inWindow = point.stop - point.start;
      if (position < inWindow) {
        let index = point.start + position;
        if (point.order !== null) index = point.order[index];
        let fact = point.facts[index];
        const generic = fact.generic;
        if (generic) fact = freshNode(fact, ++this.serial);
        if (generic ? unify(point.goal, fact.goal, env) : match(point.goal, fact.goal, env)) {
          if (windowed) this.chosen[point.frame.index] = [0, index];
          return this.advance(point.frame, fact);
        }
        env.undo(point.mark);
        continue;
      }
      const clause = point.clauses[position - inWindow];
      if (windowed) this.chosen[point.frame.index] = [1, clause.id];
      this.serial++;
      if (clause.instance) {
        const [head, body, names] = freshClause(clause, this.serial, true);
        const prefix = this.context(clause, names, env);
        if (!unify(point.goal, head, env)) {
          env.undo(point.mark);
          continue;
        }
        const pending = recording
          ? new Pending(point.goal, new Struct('clause', [BigInt(clause.id)]), [...names], null, prefix)
          : QUIET;
        return this.childFrame(point.frame, body.slice(clause.prefixLength), pending, point.frame.depth + 1);
      }
      // The body is renamed only once the head unifies: many candidate
      // clauses of a goal fail on their head.
      const renamed = clause.renaming || renaming(clause);
      if (renamed === null) {
        const names = new Map();
        if (!unify(point.goal, freshTerm(clause.head, this.serial, names, true), env)) {
          env.undo(point.mark);
          continue;
        }
        const body = clause.body.map((goal) => freshTerm(goal, this.serial, names, true));
        const pending = recording
          ? new Pending(point.goal, new Struct('clause', [BigInt(clause.id)]), [...names], null)
          : QUIET;
        return this.childFrame(point.frame, body, pending, point.frame.depth + 1);
      }
      // The head is matched as a pattern, so its variables become the goal's
      // subterms instead of fresh variables bound to them; only a variable
      // with no value from the head gets a fresh one.
      const suffix = String(this.serial);
      const prefixes = renamed.prefixes;
      const values = new Array(prefixes.length);
      const fresh = (i) => new Var(prefixes[i] + suffix, true);
      if (!matchHead(renamed, point.goal, values, fresh, env)) {
        env.undo(point.mark);
        continue;
      }
      for (let i = 0; i < values.length; i++) if (values[i] === undefined) values[i] = fresh(i);
      const body = renamed.body(values);
      const pending = recording
        ? new Pending(point.goal, new Struct('clause', [BigInt(clause.id)]),
          renamed.names.map((name, i) => [name, values[i]]), null)
        : QUIET;
      return this.childFrame(point.frame, body, pending, point.frame.depth + 1);
    }
    return null;
  }

  // For a rule semi-naive search can take, the key of each body goal answered
  // by facts alone, or null for a primitive, a negation or collection, or a
  // goal whose answers no forward rule can change; null for other rules.
  // Negations and collections consult lower strata only (Section 6.1), so
  // they do not change within one.
  directKeys(clause) {
    if (this.direct.has(clause)) return this.direct.get(clause);
    let keys = [];
    // A forward rule's body goals are all callable: Program rejects numbers,
    // and stratification rejects variables a forward rule can reach.
    for (const goal of clause.localBody) {
      const goalKey = key(goal);
      if (PRIMITIVE_KEYS.has(goalKey) || INSPECTION_KEYS.has(goalKey) || goalKey === 'not/1' || goalKey === 'findall/3' ||
          goalKey === 'findall_sorted/3') {
        keys.push(null);
      } else if (CONTROL_KEYS.has(goalKey) || this.program.tabled.has(goalKey) ||
                 (this.program.groups.get(goalKey) || []).some((item) => item.body.length)) {
        if (this.fixed(goal)) {
          keys.push(null);
          continue;
        }
        keys = null;
        break;
      } else {
        keys.push(goalKey);
      }
    }
    this.direct.set(clause, keys);
    return keys;
  }

  // Whether a goal has the same answers throughout reasoning: it calls only
  // primitives and backward clauses, through control, and no forward rule
  // concludes anything it calls. A rule's goal of this kind narrows its
  // firings as a primitive does, so it leaves the rule to semi-naive search.
  // A derived rule or an inspection may change, so neither is fixed.
  fixed(goal) {
    if (this.program.hasTemplates || this.program.inspectionEnabled) return false;
    if (this.fixedKeys === undefined) {
      this.fixedKeys = new Map();
      this.concluded = new Set();
      for (const clause of this.program.forward) for (const head of clause.heads) if (isCallable(head)) this.concluded.add(key(head));
    }
    const pending = [goal];
    const visiting = new Set();
    while (pending.length) {
      const item = pending.pop();
      if (!isCallable(item)) return false;
      const goalKey = key(item);
      if (CONTROL_KEYS.has(goalKey)) {
        for (const inner of subgoals(item)) pending.push(inner);
        continue;
      }
      if (PRIMITIVE_KEYS.has(goalKey)) continue;
      if (INSPECTION_KEYS.has(goalKey) || this.concluded.has(goalKey)) return false;
      const known = this.fixedKeys.get(goalKey);
      if (known === false) return false;
      if (known === true || visiting.has(goalKey)) continue;
      visiting.add(goalKey);
      for (const clause of this.program.groups.get(goalKey) || NO_NODES) for (const body of clause.body) pending.push(body);
    }
    // Every key reached depends only on fixed keys, cycles included.
    for (const goalKey of visiting) this.fixedKeys.set(goalKey, true);
    return true;
  }

  // The firings of a forward rule against the current state, in the
  // order a full search of its body finds them. After a rule's first search,
  // a rule whose body goals are answered by facts alone is searched
  // semi-naively: only firings that use a fact derived since its last
  // search can conclude anything new, so the body is searched once for each
  // goal that has such facts, that goal limited to them and the goals before
  // it to the older ones. The firings are then put back in the order a
  // full search would find them.
  firings(clause) {
    const keys = this.directKeys(clause);
    let now = null;
    let previous = null;
    if (keys !== null) {
      now = keys.map((goalKey) => goalKey === null ? null : (this.facts.get(goalKey) || NO_NODES).length);
      previous = this.snapshots.get(clause) || null;
      this.snapshots.set(clause, now);
    }
    let positions = null;
    if (previous !== null) {
      positions = [];
      keys.forEach((goalKey, i) => {
        if (goalKey && now[i] > previous[i]) positions.push(i);
      });
      if (!positions.some((i) => this.mayMatchNew(clause.localBody[i], keys[i], previous[i], now[i]))) {
        return []; // nothing derived since its last search can be used, so nothing new follows
      }
    }
    this.serial++;
    const direct = this.directFirings(clause, keys, previous);
    if (direct !== null) return direct;
    const [head, fullBody, names] = freshClause(clause, this.serial, true);
    const body = fullBody.slice(clause.prefixLength);
    const env = new Env();
    const prefix = this.context(clause, names, env);
    // The firings of one call share their duplicate check (see scan).
    this.pendingFirings = new Map();
    const joined = this.joinable(clause, keys);
    const solve = joined ? () => this.join(body, keys, env) : () => this.solve(body, env);
    if (previous === null) return this.scan(clause, head, body, names, env, prefix, solve).map(([found]) => found);
    const found = [];
    for (const delta of positions) {
      const window = keys.map((goalKey, i) => {
        if (goalKey === null) return null;
        if (i < delta) return [0, previous[i], true];
        if (i === delta) return [previous[i], now[i], false];
        return [0, now[i], true];
      });
      this.window = window;
      this.windowGoals = body;
      this.chosen = new Array(body.length).fill(null);
      try {
        // One push each: a scan can find more firings than a call takes arguments.
        for (const item of this.scan(clause, head, body, names, env, prefix, solve)) found.push(item);
      } finally {
        this.window = this.windowGoals = this.chosen = null;
      }
    }
    found.sort((a, b) => compareChosen(a[1], b[1]));
    return found.map(([firing]) => firing);
  }

  // A single ordinary call over ground facts needs only a substitution.
  // Keep the search machine for proofs, templates, witnesses and nonground
  // source facts; otherwise no renamed clause or choice-point frames escape.
  directFirings(clause, keys, previous) {
    if (this.recording || keys === null || keys.length !== 1 || keys[0] === null ||
        clause.parentId !== null || clause.templates.length || clause.captures !== null || clause.witnessNames.length) return null;
    const goalKey = keys[0];
    if (!this.groundHeads(goalKey)) return null;
    if (++this.stats.inferences > this.maxInferences) throw new EyemindError('reasoning exceeded max_inferences');
    const goal = clause.localBody[0];
    const facts = this.facts.get(goalKey) || NO_NODES;
    const order = this.factOrder(goal, null, goalKey);
    const start = previous === null ? 0 : previous[0];
    const found = [];
    const env = new Env();
    const add = (fact) => {
      if (match(goal, fact, env)) {
        const conclusions = flattenConjunction(copyResolved(clause.head, env));
        const claim = conclusions.includes('true') ? copyResolved(goal, env) : null;
        found.push([conclusions, NO_NODES, NO_NODES, claim, null]);
      }
      env.undo(0);
    };
    if (order === null) {
      for (let i = start; i < facts.length; i++) add(facts[i].goal);
    } else {
      for (let i = bisectLeft(order, start); i < order.length; i++) add(facts[order[i]].goal);
    }
    if (previous === null) {
      for (const candidate of this.program.candidates(goal, null, goalKey)) {
        this.serial++;
        add(candidate.head);
      }
    }
    return found;
  }

  // Whether a rule's body goals that consult facts are answered by them
  // alone: derived facts and ground source facts. Without templates or
  // inspections, such a body is a join, and join() searches it without
  // the search machine's frames and choice points.
  joinable(clause, keys) {
    if (keys === null || clause.parentId !== null || clause.templates.length ||
        clause.captures !== null || this.program.hasTemplates || this.program.inspectionEnabled) return false;
    return keys.every((goalKey) => goalKey === null || this.groundHeads(goalKey));
  }

  // Whether every clause of a relation has a ground head, cached per relation.
  groundHeads(goalKey) {
    let ground = this.groundCalls.get(goalKey);
    if (ground === undefined) {
      ground = (this.program.groups.get(goalKey) || []).every((candidate) => isGround(candidate.head));
      this.groundCalls.set(goalKey, ground);
    }
    return ground;
  }

  // The solutions of a joinable body, as solve() finds them: each goal tries
  // the derived facts in its window, through the best index, and then the
  // source facts, counting inferences, serials and the alternatives chosen
  // just as step() and retry() do. Any other goal is solved on its own, and
  // its solutions are chosen in the order they come.
  //
  // In a semi-naive window whose new facts are those of a later goal, when
  // only goals answered by facts come before it, the search starts from that
  // goal instead: its few new facts then bind what the goals before it look
  // up through their indexes, where the written order would try every older
  // fact of the first goal in each round. It does so when the new facts are
  // at most a quarter of the older facts the first goal would try. Matching
  // ground facts does not depend on the order of the matches, and the
  // alternatives chosen are recorded by written position, so the firings
  // are sorted back into the order a full search finds them (firings()),
  // and a proof's evidence is put back in the written order; only the
  // inferences counted differ from a search in the written order.
  *join(goals, keys, env) {
    const count = goals.length;
    const windowed = this.window !== null && goals === this.windowGoals;
    let sequence = null;
    if (windowed) {
      const delta = this.window.findIndex((window) => window !== null && window[2] === false);
      if (delta > 0 && keys.slice(0, delta).every((goalKey) => goalKey !== null)) {
        // The older facts the first goal would try: derived and source.
        const [start, stop, withClauses] = this.window[0];
        const older = stop - start + (withClauses ? (this.program.groups.get(keys[0]) || NO_NODES).length : 0);
        if ((this.window[delta][1] - this.window[delta][0]) * 4 <= older) sequence = [delta, ...[...goals.keys()].filter((position) => position !== delta)];
      }
    }
    const at = (index) => sequence === null ? index : sequence[index];
    const stats = this.stats;
    const levels = new Array(count);
    // When recording, the evidence of each goal by its written position: a
    // derived fact's node, a source fact's citation, or another goal's nodes.
    const evidence = this.recording ? new Array(count) : null;
    const entry = env.mark();
    // Which goal each level solves, and where the body then stands for the
    // next level: the next goal of the sequence and the goals set aside,
    // which wait (LS-SPEC Section 8.1). A goal that is no fact lookup is
    // started on its own; a probe reports when it waits.
    const beginning = { next: 0, waiting: NO_NODES };
    const started = (position, force = false) => {
      const solutions = this.solve([goals[position]], env, 0, !force);
      const first = solutions.next();
      if (!first.done && first.value === WAITING) {
        solutions.return();
        return null;
      }
      return { position, solutions, pending: first, chosen: 0 };
    };
    const choose = (from) => {
      for (const position of from.waiting) {
        const state = started(position);
        if (state !== null) return { ...state, then: { next: from.next, waiting: from.waiting.filter((p) => p !== position) } };
      }
      let next = from.next;
      let waiting = from.waiting;
      while (next < count) {
        const position = at(next++);
        if (keys[position] !== null) return { position, then: { next, waiting } };
        const state = started(position);
        if (state !== null) return { ...state, then: { next, waiting } };
        waiting = [...waiting, position];
      }
      const forced = waiting.find((p) => isWhenGround(goals[p], env)) ?? waiting[0];
      return { ...started(forced, true), then: { next, waiting: waiting.filter((p) => p !== forced) } };
    };
    let level = 0;
    let entering = true;
    try {
      while (level >= 0) {
        if (level === count) {
          yield [env, evidence === null ? NO_NODES : evidence.flat()];
          level--;
          entering = false;
          continue;
        }
        let chosen = null;
        if (entering) chosen = choose(level === 0 ? beginning : levels[level - 1].then);
        const position = entering ? chosen.position : levels[level].position;
        const goal = goals[position];
        if (keys[position] === null) {
          if (entering) levels[level] = chosen;
          const state = levels[level];
          const next = state.pending ?? state.solutions.next();
          state.pending = null;
          if (next.done) {
            levels[level] = null;
            level--;
            entering = false;
          } else {
            if (windowed) this.chosen[position] = [0, state.chosen];
            if (evidence !== null) evidence[position] = next.value[1];
            state.chosen++;
            level++;
            entering = true;
          }
          continue;
        }
        let state;
        if (entering) {
          if (++stats.inferences > this.maxInferences) throw new EyemindError('reasoning exceeded max_inferences');
          if (windowed) this.chosen[position] = [0, 0];
          const goalKey = keys[position];
          const facts = this.facts.get(goalKey) || NO_NODES;
          const order = this.factOrder(goal, env, goalKey);
          let start = 0;
          let stop = null;
          let clauses;
          if (windowed) {
            const window = this.window[position];
            start = window[0];
            stop = window[1];
            clauses = window[2] ? this.program.candidates(goal, env, goalKey) : NO_NODES;
          } else {
            clauses = this.program.candidates(goal, env, goalKey);
          }
          if (order === null) {
            if (stop === null) stop = facts.length;
          } else {
            start = bisectLeft(order, start);
            stop = stop === null ? order.length : bisectLeft(order, stop);
          }
          state = levels[level] = { position, then: chosen.then, mark: env.mark(), facts, order, next: start, stop, clauses, clause: 0 };
        } else {
          state = levels[level];
          env.undo(state.mark);
        }
        let found = false;
        while (state.next < state.stop) {
          const index = state.order === null ? state.next : state.order[state.next];
          state.next++;
          if (match(goal, state.facts[index].goal, env)) {
            if (windowed) this.chosen[position] = [0, index];
            if (evidence !== null) evidence[position] = state.facts[index];
            found = true;
            break;
          }
          env.undo(state.mark);
        }
        while (!found && state.clause < state.clauses.length) {
          const clause = state.clauses[state.clause++];
          if (windowed) this.chosen[position] = [1, clause.id];
          this.serial++;
          if (match(goal, clause.head, env)) {
            if (evidence !== null) evidence[position] = new Node(goal, new Struct('clause', [BigInt(clause.id)]), []);
            found = true;
            break;
          }
          env.undo(state.mark);
        }
        if (found) {
          level++;
          entering = true;
        } else {
          level--;
          entering = false;
        }
      }
    } finally {
      for (let i = count - 1; i >= 0; i--) levels[i]?.solutions?.return();
      env.undo(entry);
    }
  }

  // Whether a body goal, as the rule writes it, could match a fact derived
  // since the rule's last search. The goal's own atoms and numbers narrow the
  // facts down before the rule is renamed and searched.
  mayMatchNew(goal, goalKey, previous, now) {
    const order = this.factOrder(goal, null, goalKey);
    if (order === null) return true;
    const first = bisectLeft(order, previous);
    return first < order.length && order[first] < now;
  }

  // The solutions of a rule's body. A restricted rule's guard is a negation
  // the program did not write: when its premise leaves a variable of its
  // heads unbound, the error names the rule rather than the guard.
  *guarded(clause, guard, solutions) {
    if (clause.guard === null) {
      yield* solutions;
      return;
    }
    try {
      yield* solutions;
    } catch (error) {
      if (!(error instanceof EyemindError) || error.goal !== guard) throw error;
      throw new EyemindError(`restricted rule ${clause.id} needs its premise to bind the variables of its conclusion other than its new values`);
    }
  }

  // Each solution of a renamed rule's body, as what it concludes, with the
  // alternatives its goals took when the body is searched in a window.
  // Bindings last only until the next answer is requested, and adding facts
  // mid-scan would extend a live search, so each firing is copied out
  // first and concluded afterwards.
  scan(clause, head, body, names, env, prefix, solve) {
    const found = [];
    // Without a proof, a firing that only concludes ground facts is the same
    // whichever of its duplicates publishes it. Keeping only the first in
    // publication order, and none whose facts are already known, bounds
    // memory by the new facts rather than the firings, as in a closure
    // where many firings derive each fact.
    const plain = !this.recording && !clause.templates.length && clause.guard === null && !this.program.inspectionEnabled;
    // Whether a firing with these keys, chosen so, would publish nothing:
    // its facts are known, or an earlier duplicate was chosen no later.
    const redundant = (keys, chosen) => {
      if (keys.every((k) => this.factKeys.has(k))) return true;
      const earlier = this.pendingFirings.get(keys.length === 1 ? keys[0] : keys.join('\u0000'));
      return earlier !== undefined && !(chosen !== null && earlier[1] !== null && compareChosen(chosen, earlier[1]) < 0);
    };
    const publish = (keys, firing, chosen) => {
      if (keys.every((k) => this.factKeys.has(k))) return;
      const id = keys.length === 1 ? keys[0] : keys.join('\u0000');
      const earlier = this.pendingFirings.get(id);
      if (earlier) {
        if (chosen !== null && earlier[1] !== null && compareChosen(chosen, earlier[1]) < 0) {
          earlier[0] = firing;
          earlier[1] = chosen;
        }
        return;
      }
      const entry = [firing, chosen];
      this.pendingFirings.set(id, entry);
      found.push(entry);
    };
    // The heads as the rule writes them, renamed: whether a firing is
    // redundant shows in the numbers its conclusions already have, without
    // copying them.
    const heads = plain ? flattenConjunction(head) : null;
    const known = heads !== null && !heads.includes('true') && !heads.includes('false');
    const numbers = known ? new Array(heads.length) : null;
    const numbered = (env) => {
      for (let i = 0; i < heads.length; i++) if ((numbers[i] = this.termIds.find(heads[i], env)) < 0) return false;
      return true;
    };
    for (const [answerEnv, nodes] of this.guarded(clause, body[body.length - 1], solve())) {
      if (known && numbered(answerEnv) && redundant(numbers, this.chosen)) continue;
      const mark = answerEnv.mark();
      const resolved = copyResolved(head, answerEnv);
      if (plain) {
        // Ground conclusions, none of them true or false, need no Skolem
        // terms, claim or guard: their numbers are their keys.
        const conclusions = flattenConjunction(resolved);
        const keys = new Array(conclusions.length);
        let ground = true;
        for (let i = 0; i < conclusions.length && ground; i++) {
          const item = conclusions[i];
          keys[i] = item === 'true' || item === 'false' ? -1 : this.termIds.of(item);
          ground = keys[i] >= 0;
        }
        if (ground) {
          publish(keys, [conclusions, NO_NODES, NO_NODES, null, null], this.chosen !== null ? [...this.chosen] : null);
          answerEnv.undo(mark);
          continue;
        }
      }
      // Head variables the body leaves unbound become Skolem terms, shared
      // between the heads of one conclusion.
      const unresolved = variables(resolved);
      const captured = clause.captures === null ? null : listFromItems(
        clause.captures.map((name) => copyResolved(names.get(name), answerEnv)));
      const relevant = this.program.inspectionEnabled
        ? [...unresolved.keys(), ...(captured === null ? [] : variables(captured).keys())]
        : [];
      // Walking the evidence is linear in its size, so do it only when the
      // conclusion or captures still have variables an inspection could scope.
      if (relevant.length) {
        const scoped = scopedVariables([...prefix, ...nodes], answerEnv);
        if (clause.witnessNames.length && relevant.some((name) => scoped.has(name))) {
          throw new EyemindError('bind inspected rule variables before deriving existential witnesses');
        }
        for (const name of scoped.keys()) unresolved.delete(name);
      }
      if (unresolved.size) {
        // A generated rule also depends on its captures when its head omits
        // them; otherwise two enabled instances could share a witness.
        const witnesses = skolemTerms(clause, head, unresolved, answerEnv, captured);
        [...unresolved.values()].forEach((value, i) => unify(value, witnesses[i], answerEnv));
      }
      const conclusions = unresolved.size
        ? flattenConjunction(head).map((item) => copyResolved(item, answerEnv))
        : flattenConjunction(resolved);
      let children = NO_NODES;
      let bindings = NO_NODES;
      if (this.recording) {
        children = [...prefix, ...nodes].map((node) => resolveNode(node, answerEnv));
      }
      if (this.recording || clause.templates.length) bindings = [...names].map(([name, value]) => [name, copyResolved(value, answerEnv)]);
      const claim = conclusions.some((item) => item === 'true') ? copyResolved(conjunction(body), answerEnv) : null;
      // A restricted firing keeps its guard, checked again once reasoning ends.
      const guard = clause.guard === null || !unresolved.size ? null : copyResolved(body[body.length - 1], answerEnv);
      const chosen = this.chosen !== null ? [...this.chosen] : null;
      const keys = !this.recording && !clause.templates.length && guard === null && claim === null && !this.program.inspectionEnabled &&
        !conclusions.includes('false') ? conclusions.map((item) => this.termIds.of(item)) : null;
      if (keys !== null && !keys.includes(-1)) {
        publish(keys, [conclusions, children, bindings, claim, guard], chosen);
        answerEnv.undo(mark);
        continue;
      }
      found.push([[conclusions, children, bindings, claim, guard], chosen]);
      answerEnv.undo(mark);
    }
    return found;
  }

  // Run the forward rules to a fixpoint, one stratum after another. A rule
  // whose heads are all 'true' only publishes output; when the caller asks its
  // own question that output is discarded, so the rule is skipped. In a
  // stratum, restricted rules run only in a round where the other rules
  // derive nothing, so their guards see what those rules derive.
  forward(reporting = true) {
    this.forwardRounds(reporting);
    // A restricted rule's witness must still be needed once reasoning ends:
    // otherwise later facts satisfy its heads, and the result depends on
    // the order in which rules were applied (LS-SPEC Section 8.2).
    if (this.haltCode !== null) return;
    for (const [clause, guard, conclusions] of this.guards) {
      if (this.holds(guard)) continue;
      throw new EyemindError(`restricted rule ${clause.id} concluded ${text(conclusions[0])}, whose witness later facts make unneeded; ` +
        'the result depends on the order of rule applications');
    }
  }

  // Whether a goal holds in the current state.
  holds(goal) {
    for (const _ of this.solve([goal], new Env())) return true; // eslint-disable-line no-unused-vars
    return false;
  }

  forwardRounds(reporting) {
    const layers = new Map();
    for (const clause of this.program.forward) {
      const rank = this.program.strata.get(clause.id) || 0;
      if (!layers.has(rank)) layers.set(rank, []);
      layers.get(rank).push(clause);
    }
    // In a chain stratum too, a restricted rule runs after those whose heads
    // can satisfy its own.
    if (this.program.layered) {
      for (const [rank, rules] of layers) {
        const restricted = this.program.restraining(rules.filter((clause) => clause.restricted));
        layers.set(rank, [...rules.filter((clause) => !clause.restricted), ...restricted]);
      }
    }
    const ranks = [...layers.keys()].sort((a, b) => a - b);
    const maxIterations = this.options.maxIterations || 1000;
    let rounds = 0;
    const round = (rules) => {
      rounds++;
      if (rounds > maxIterations) throw new EyemindError('forward reasoning exceeded max_iterations');
      this.stats.rounds++;
      return this.round(rules, reporting);
    };
    if (this.program.layered) {
      // Chain strata (LS-SPEC Section 6.4): a layer runs a round only when
      // every lower layer's last round derived nothing, and after a round
      // that derives something the lowest layer runs again.
      for (let i = 0; i < ranks.length;) {
        const changed = round(layers.get(ranks[i]));
        if (changed === 'halt') return;
        i = changed ? 0 : i + 1;
      }
      return;
    }
    for (const rank of ranks) {
      rounds = 0;
      const all = layers.get(rank);
      const restricted = this.program.restraining(all.filter((clause) => clause.restricted));
      const ordinary = restricted.length ? all.filter((clause) => !clause.restricted) : all;
      let changed = true;
      let lean = false;
      while (changed || (!lean && restricted.length)) {
        // After a round of the other rules that derives nothing, a round of
        // the restricted ones; after one of those that derives nothing, done.
        lean = !changed && restricted.length > 0;
        changed = round(lean ? restricted : ordinary);
        if (changed === 'halt') return;
      }
    }
  }

  // One round of rules in clause order: true when it derived something,
  // 'halt' when a contradiction stopped reasoning.
  round(rules, reporting) {
    let changed = false;
    for (const original of rules) {
      const instances = original.parentId === null ? [original] : this.rules.get(original.id) || NO_NODES;
      const firings = [];
      for (const clause of instances) {
        if (!reporting && clause.heads.every((item) => item === 'true')) continue;
        for (const firing of this.firings(clause)) firings.push([clause, firing]);
      }
      // All instances of this template see the same state. Publishing one
      // instance's conclusions during another's search changes recursive
      // bodies and their observable order.
      for (const [clause, [conclusions, children, bindings, claim, guard]] of firings) {
        if (guard) this.guards.push([clause, guard, conclusions]);
        const by = clause.citation ??= new Struct('clause', [BigInt(clause.id)]);
        for (let position = 0; position < conclusions.length; position++) {
          const conclusion = conclusions[position];
          const template = clause.templates.length ? clause.templates.find((item) => item.position === position) : undefined;
          if (template) {
            if (this.deriveRules(template, conclusion, bindings, children)) changed = true;
            continue;
          }
          if (conclusion === 'true') {
            const claimId = this.program.inspectionEnabled ? variant(claim) : this.factKey(claim);
            if (!this.reported.has(claimId)) this.reported.set(claimId, [claim, children, clause.id]);
            continue;
          }
          if (conclusion === 'false') {
            this.derived.push(new Node(conclusion, by, bindings, children, null, true));
            this.haltCode = 65;
            return 'halt';
          }
          const generic = this.program.inspectionEnabled && !isGround(conclusion);
          const conclusionId = generic ? variant(conclusion) : this.factKey(conclusion);
          const factKeys = generic ? this.genericKeys : this.factKeys;
          if (factKeys.has(conclusionId)) continue;
          factKeys.add(conclusionId);
          const node = new Node(conclusion, by, bindings, children, null, true);
          node.generic = generic;
          this.addFact(key(conclusion), node);
          this.derived.push(node);
          this.stats.derived++;
          changed = true;
        }
      }
    }
    return changed;
  }
}

// The Skolem terms for the variables a solution leaves unbound in a rule's
// heads: skolem(Rule, Variable, Arguments), a function of the rule, the
// variable and the values the solution gave the heads' other variables. The
// same firing thus always gives the same terms, and a different one
// different terms.
function skolemTerms(clause, head, unresolved, env, context = null) {
  const values = context === null ? [] : [context];
  for (const variable of variables(head).values()) {
    const value = copyResolved(variable, env);
    if (isGround(value)) values.push(value);
  }
  const argumentsList = listFromItems(values);
  const sourceName = (variable) => {
    const hash = variable.name.indexOf('#');
    return hash < 0 ? variable.name : variable.name.slice(0, hash);
  };
  // A term a head variable stands for is named after that variable, the
  // first in the heads when several share it, whichever way unification
  // bound them. A variable a value of the solution brought in keeps its own
  // name when that is free, and otherwise gets the first free numbered one.
  const named = new Map();
  for (const variable of variables(head).values()) {
    const value = copyResolved(variable, env);
    if (value instanceof Var && unresolved.has(value.name) && !named.has(value.name)) {
      named.set(value.name, sourceName(variable));
    }
  }
  const taken = new Set(named.values());
  const clashing = [];
  for (const variable of unresolved.values()) {
    if (named.has(variable.name)) continue;
    const base = sourceName(variable);
    if (taken.has(base)) {
      clashing.push(variable);
    } else {
      taken.add(base);
      named.set(variable.name, base);
    }
  }
  for (const variable of clashing) {
    const base = sourceName(variable);
    let name = base;
    for (let number = 1; taken.has(name); number++) name = `${base}${number}`;
    taken.add(name);
    named.set(variable.name, name);
  }
  return [...unresolved.keys()].map((name) => new Struct('skolem', [BigInt(clause.id), named.get(name), argumentsList]));
}

// The certificate of a run's answers: a call table for every call its
// original questions make, each answered by expanding the call one level,
// every inner call by its own table, so the tables cost what the searches
// did; and the listings of derived facts those searches consult. Every listed
// fact must replay its recorded firing, which consults further tables for its
// negations and collections. A tabled call's table is the run's own, and
// every answer of one the searches consult replays the derivation that
// first found it. firings are the nodes of a halted run's claims,
// which are replayed instead. What the certificate cannot establish is left
// out, and checking the proof then fails; an invalid one is an error, since a
// proof must not hide it.
function certify(solver, questions, firings) {
  const program = solver.program;
  const computed = new Map();
  const met = new Map();
  const open = new Set();
  const listed = new Map();
  let budget = 0;
  let depth = 0;
  let volume = 0;
  const runLimit = solver.maxInferences;
  const limit = Math.min(runLimit, 500000);
  // Completing a tabled call the run did not finish costs at most what the
  // run itself did, and no less than 10,000 inferences: an open table that
  // never ends, such as one a ground tabled call stopped early, then gives
  // up soon rather than after the whole limit.
  const tableExtra = Math.min(limit, Math.max(10000, solver.stats.inferences));
  let tableLimit = Math.min(runLimit, solver.stats.inferences + tableExtra);
  const callKeyOf = (call) => variant(call, true);
  let recorded = null;
  // The nodes of the answers of tabled calls, whose steps their replays follow.
  const tabled = [];
  const settler = new Settler(program, {
    answers(call) {
      const callKey = callKeyOf(call);
      if (computed.has(callKey)) return computed.get(callKey);
      if (!met.has(callKey)) met.set(callKey, met.size);
      // A tabled call is answered by the run's table, made complete here if
      // the run did not make it; the check closes it and replays its answers.
      if (program.tabled.has(key(call))) {
        let table;
        // A certificate can ask for an open table that the run did not need
        // to finish. Bound that extra search even with large reasoning limits.
        solver.maxInferences = tableLimit;
        try {
          table = solver.table(call, new Env(), 0);
        } catch (error) {
          if (error instanceof EyemindError) throw new Unsettled();
          throw error;
        } finally {
          solver.maxInferences = runLimit;
        }
        tabled.push(...table.nodes);
        recorded = null;
        const answers = table.nodes.map((node) => node.goal);
        computed.set(callKey, answers);
        return answers;
      }
      // A search that met its own call again would not have finished, and
      // one that keeps meeting new calls is cut off.
      if (open.has(callKey) || ++budget > limit) throw new Unsettled();
      // Deep searches are taken up again from an explicit stack.
      if (depth >= CERTIFY_DEPTH) throw new Missing(call);
      depth++;
      open.add(callKey);
      try {
        const term = freshTerm(call, `certificate${++settler.serial}`);
        const env = new Env();
        const answers = [];
        for (const _ of settler.expand(term, env, new Reliance())) { // eslint-disable-line no-unused-vars
          if (++budget > limit) throw new Unsettled();
          // Each answer is written with variables of its own.
          const answer = freshTerm(copyResolved(term, env), `answer${++settler.serial}`);
          if ((volume += text(answer).length) > 8 * 1024 * 1024) throw new Unsettled();
          answers.push(answer);
        }
        computed.set(callKey, answers);
        return answers;
      } catch (error) {
        // A full table can search past where the run stopped, as under once/1,
        // and meet an error the run never did.
        if (error instanceof EyemindError) throw new Unsettled();
        throw error;
      } finally {
        depth--;
        open.delete(callKey);
      }
    },
    facts(goalKey) {
      const nodes = solver.facts.get(goalKey) || NO_NODES;
      listed.set(goalKey, nodes);
      recorded = null;
      return nodes.map((node) => node.goal);
    },
  });
  // Answer a call too deep to reach directly, and the deeper calls it needs.
  function ensure(start) {
    const pending = [start];
    const waiting = new Set([callKeyOf(start)]);
    while (pending.length) {
      const call = pending[pending.length - 1];
      try {
        settler.source.answers(call);
        waiting.delete(callKeyOf(pending.pop()));
      } catch (error) {
        if (!(error instanceof Missing)) throw error;
        const deeper = callKeyOf(error.call);
        if (waiting.has(deeper)) throw new Unsettled();
        waiting.add(deeper);
        pending.push(error.call);
      }
    }
  }
  // Run work to its end, making the tables too deep for it first; null when
  // the certificate cannot be made.
  function attempt(work) {
    for (;;) {
      try {
        return work();
      } catch (error) {
        if (!(error instanceof Missing)) throw error;
        try {
          ensure(error.call);
        } catch (failure) {
          if (!(failure instanceof Unsettled)) throw failure;
          return null;
        }
      }
    }
  }
  // The recorded derivation of a listed fact or a halted claim and of its
  // premises, for the replay of its firing; followed keeps the goals whose
  // steps a replay followed, the steps the proof holds.
  const followed = new Set();
  const stepOf = (goal) => {
    if (recorded === null) {
      recorded = new Map();
      const pending = [...[...listed.values()].flat(), ...firings, ...tabled];
      while (pending.length) {
        const node = pending.pop();
        const goalText = text(node.goal);
        if (recorded.has(goalText)) continue;
        recorded.set(goalText, { by: node.by, bindings: node.bindings, uses: node.children.map((child) => child.goal) });
        pending.push(...node.children);
      }
    }
    const step = recorded.get(text(goal));
    if (step) followed.add(text(goal));
    return step;
  };
  const used = { tables: new Set(), listings: new Set() };
  const replays = replayer(program, settler, stepOf, used);
  for (const question of questions) {
    budget = 0;
    volume = 0;
    tableLimit = Math.min(runLimit, solver.stats.inferences + tableExtra);
    const outcome = attempt(() => settler.answers(question));
    if (outcome === null || outcome.status === 'unsettled') continue;
    if (outcome.status === 'failed') {
      throw new EyemindError(`cannot certify this result: ${outcome.failures[0]?.[0] ?? 'its certificate fails'}`);
    }
    markUsed(used, outcome);
    for (const goalKey of outcome.listings) {
      for (const fact of settler.listings.get(goalKey).facts) attempt(() => replays(fact));
    }
  }
  for (const node of firings) attempt(() => replays(node.goal));
  replayTables(program, settler, used, (answer) => attempt(() => replays.answer(answer)));
  return {
    // Tables in the order their calls were first met.
    tables: [...settler.tables].filter(([callKey]) => used.tables.has(callKey))
      .sort(([a], [b]) => met.get(a) - met.get(b)).map(([, entry]) => [entry.call, entry.answers]),
    listings: [...settler.listings.keys()].filter((goalKey) => used.listings.has(goalKey)).map((goalKey) => [goalKey, listed.get(goalKey)]),
    tabled,
    followed,
  };
}

// How many calls deep a certificate's tables are made by direct recursion.
const CERTIFY_DEPTH = 100;

// A call whose table is not made yet, too deep to make it directly.
class Missing extends Error {
  constructor(call) {
    super('missing table');
    this.call = call;
  }
}

// What a run concluded. answers are the conclusions as printable text and
// bindings one object per answer of the goal's variables; with a proof, proof
// is the document and proofReport its check, clausesUsed the ids of the
// source clauses the conclusions rest on, and clausesBehindBoundaries the ids
// of clauses only searches behind a trusted boundary could consult.
export class Result {
  constructor(fields) {
    Object.defineProperties(this, Object.getOwnPropertyDescriptors(fields));
  }

  // The derived facts as text, written only when asked for.
  get inferred() {
    return this.derived.map((node) => text(node.goal));
  }
}

// Reason over a program: forward to a fixpoint, then answer any goals.
// program is a Program; goal or goals are terms or goal text. Without one,
// the program's own query() rules answer, and without those every newly
// derived fact is a conclusion.
export function run(program, { goal = null, goals = null, proof = false, maxDepth = null,
  maxIterations = null, maxInferences = null, observeGoal = null } = {}) {
  if (!(program instanceof Program)) throw new EyemindError('run() needs a Program; load one first');
  const options = { proof, maxDepth, maxIterations, maxInferences, observeGoal };
  for (const name of ['maxDepth', 'maxIterations', 'maxInferences']) {
    const value = options[name];
    if (value !== null && (!Number.isSafeInteger(value) || value < 1)) {
      throw new EyemindError(`${name} needs a positive safe integer`);
    }
  }
  if (goals === null) goals = goal === null ? [] : [goal];
  try {
    return reason(program, [...goals], options);
  } catch (error) {
    if (error instanceof RangeError) {
      // Search itself is iterative, but a few term walks are recursive, so a
      // term nested deeply enough can exhaust the host stack.
      throw new EyemindError('reasoning exhausted the host stack on a deeply nested term');
    }
    throw error;
  }
}

// The comment that opens a run's output and proof: what its conclusions are
// (LS-SPEC Section 8.6), and that there are none when there are none.
function conclusionsHeading(kind, count) {
  if (kind === 'halted') return "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.";
  if (kind === 'goals') {
    return count ? '// Answers: each instance of a goal that holds.' : '// No answers: no instance of a goal holds.';
  }
  if (kind === 'queries') {
    return count ? '// Answers: each instance of a query() that holds.' : '// No answers: no query() instance holds.';
  }
  return count ? '// Conclusions: the facts the program derives, in the order derived.'
    : '// No conclusions: the program derives no facts.';
}

function reason(program, goalInputs, options) {
  const solver = new Solver(program, options);
  const goals = goalInputs.map(goalTerm);
  solver.forward(!goals.length);
  const roots = [];
  const bindings = [];
  const claims = [];
  const seen = new Set();
  if (goals.length && solver.haltCode === null) {
    for (const goal of goals) {
      for (const [answerEnv, nodes] of solver.solve([goal])) {
        const conclusion = copyResolved(goal, answerEnv);
        const conclusionId = variant(conclusion);
        if (seen.has(conclusionId)) continue;
        seen.add(conclusionId);
        if (options.proof) for (const node of nodes) roots.push(resolveNode(node, answerEnv));
        claims.push(conclusion);
        const answer = new Map();
        for (const [name, value] of variables(goal)) {
          if (!name.startsWith('_')) answer.set(name, copyResolved(value, answerEnv));
        }
        bindings.push(answer);
      }
    }
  } else if (solver.haltCode === null && program.forward.some((clause) => clause.heads.includes('true'))) {
    // A program that asks its own questions concludes their answers, even none.
    for (const [claim, children] of solver.reported.values()) {
      claims.push(claim);
      roots.push(...children);
    }
  } else {
    for (const node of solver.derived) {
      roots.push(node);
      claims.push(node.goal);
    }
  }
  const heading = conclusionsHeading(solver.haltCode !== null ? 'halted'
    : goals.length ? 'goals'
      : program.forward.some((clause) => clause.heads.includes('true')) ? 'queries' : 'derived', claims.length);
  // Variables are named A, B, ... in the order the conclusions show them; the
  // bindings of each answer name them as its conclusion does.
  const lettering = new Lettering();
  let answers = null;
  let answerBindings = null;
  let stdout = null;
  // A halted run's claims are replayed from their firings; the questions of
  // any other run are answered by the certificate.
  const firings = solver.haltCode !== null ? roots : [];
  const rendered = options.proof
    ? renderProof(program, claims, certify(solver, callQuestions(program, goalInputs, claims), firings), firings, true, heading)
    : null;
  const document = rendered !== null ? rendered[0] : null;
  // A rule that reports a claim is used by it, though a proof records only
  // the claim's support.
  const used = options.proof ? clausesUsed(roots) : null;
  if (used !== null && solver.haltCode === null && !goals.length) {
    for (const [, , clauseId] of solver.reported.values()) used.add(clauseId);
  }
  if (used !== null) {
    for (const id of [...used]) for (const parent of program.byId.get(id)?.scopeIds || []) used.add(parent);
  }
  let report = null;
  if (document !== null) {
    // The generated proof is checked before it is returned, against the goals
    // as they were given: an atom goal is a string, which read again as goal
    // text would be a variable or no term at all.
    report = checkRendered(program, rendered[1], goalInputs);
    if (!report.valid) throw new EyemindError(`cannot certify this result: ${report.failures[0].detail}`);
  }
  let behind = null;
  if (used !== null) {
    behind = [...clausesBehindBoundaries(program, roots)].filter((id) => !used.has(id)).sort((a, b) => a - b);
  }
  return new Result({
    conclusions: claims,
    // Native writers consume terms directly. Canonical text is made only
    // when asked for, with conclusions named before their bindings.
    get answers() { return answers ??= claims.map((claim) => write(claim, null, lettering)); },
    get bindings() {
      this.answers;
      return answerBindings ??= bindings.map((answer) => {
        const out = {};
        for (const [name, value] of answer) out[name] = write(value, null, lettering);
        return out;
      });
    },
    derived: solver.derived,
    clausesUsed: used !== null ? [...used].sort((a, b) => a - b) : null,
    clausesBehindBoundaries: behind,
    get stdout() { return stdout ??= document ?? [heading, ...this.answers].map((line) => `${line}\n`).join(''); },
    proof: document,
    proofReport: report,
    stats: solver.stats,
    haltCode: solver.haltCode,
  });
}

// The clauses that make no difference to the conclusions, as text: one
// unused(line(N), Clause) per clause no conclusion's proof rests on, unless
// leaving it out changes what the program concludes: a clause only a negation
// or a collection consults may still decide a conclusion.
export function unusedClauses(program, options = {}) {
  const settings = { ...options, proof: false };
  const result = run(program, { ...settings, proof: true });
  const used = new Set(result.clausesUsed);
  const behind = new Set(result.clausesBehindBoundaries);
  const conclusions = (outcome) => JSON.stringify([[...outcome.answers].sort(), outcome.haltCode]);
  const baseline = conclusions(result);
  function matters(clause) {
    try {
      return conclusions(run(new Program(program.sources, clause.id), settings)) !== baseline;
    } catch (error) {
      if (error instanceof EyemindError) return true;
      throw error;
    }
  }
  const lines = [];
  for (const clause of program.clauses) {
    if (used.has(clause.id) || (behind.has(clause.id) && matters(clause))) continue;
    const written = new Struct('unused', [new Struct('line', [BigInt(clause.line ?? 0)]), clauseDisplay(clause)]);
    lines.push(`${write(written)}\n`);
  }
  return lines.join('');
}
