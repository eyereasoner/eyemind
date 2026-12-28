// The certificate of a proof: every answer of a call, and every derived fact.
//
// For each call a question's search makes, a call table lists every answer,
// in search order: called(Call, Answers). For each relation that forward
// rules derive and the search consulted, a listing lists every derived fact:
// derived(Pattern, Facts). A table is checked by expanding its call one level
// against the program, as a search would, with every inner call answered by
// the table of that call, so no table vouches for itself and a wrong one shows
// as a disagreement. A listing is checked by closure: under the listed facts
// no forward rule derives a fact of that relation the listing leaves out; its
// facts' own firings are replayed separately. Nothing is searched for.
//
// Closure does not show the order in which facts were derived. When a
// collection or a once/1 needs that order, the forward rounds of the relations
// it rests on are recomputed over the listings, each body searched over the
// facts listed before that point, and must publish the listed facts in their
// listed order (orderedListing).
//
// The table of a call to a tabled relation holds its answers once each, in
// the standard order, so its order never rests on a listing, and tables may
// depend on themselves through it. Expansion then shows only that the tables
// are closed; that each answer is derived without resting on itself, its
// replay shows (fidelity.js).
import { PRIMITIVE_KEYS, decide, isTest, isWhenGround, primitive, waits } from './builtins.js';
import { freshClause, meetHead, renaming, sameVariant, text, variant } from './common.js';
import { subgoals } from './goals.js';
import { INSPECTION_KEYS } from './inspection.js';
import { bucketEntries, positionIndexes } from './program.js';
import { Lettering, write } from './writer.js';
import {
  Env, EyemindError, Struct, TermIds, Var, compareTerms, compareText, copyResolved, deref, flattenConjunction, freshTerm, identity, indexKey, isCallable, isGround,
  isGroundButAnonymous, key, keyArity, listFromItems, match, sortCollected, unify, variables,
} from './terms.js';

// Terms as a failure message shows them, variables lettered A, B, ... across
// them all.
function shown(...terms) {
  const lettering = new Lettering(true);
  return terms.map((term) => write(term, null, lettering));
}

// A search the certificate cannot establish.
export class Unsettled extends Error {}

// A listing whose facts are not in the order the run derived them.
class Unordered extends Error {}

// While rounds are recomputed, how many calls are searched in place, and how
// deep. A call beyond that leaves the order unestablished.
const IN_PLACE_LIMIT = 500000;
const IN_PLACE_DEPTH = 1000;

// An expansion allocates a set only for a dependency it records.
const NO_DEPENDENCIES = new Set();

// What one expansion relied on: the tables it read, the listings it read,
// the tables whose answer order it needed, and whether it read the source
// rule catalogue or a derived pattern, the only sources of the variables a
// derived pattern keeps.
export class Reliance {
  constructor(ordered = false) {
    this.tables = NO_DEPENDENCIES;
    this.listings = NO_DEPENDENCIES;
    this.ordered = NO_DEPENDENCIES;
    this.inner = ordered ? 1 : 0;
    this.inspected = false;
  }

  add(kind, key) {
    if (this[kind] === NO_DEPENDENCIES) this[kind] = new Set();
    this[kind].add(key);
  }
}

// The answers a tabled call's expansion found as its table holds them: once
// each, in the standard order, and among answers equal in it, such as 0.0
// and -0.0, by their canonical text; or a message when one is not ground.
function tabledAnswers(found) {
  const seen = new Map();
  for (const answer of found) {
    if (!isGround(answer)) return `a tabled call has an answer that is not ground: ${shown(answer)}`;
    seen.set(identity(answer), answer);
  }
  return [...seen.values()].sort((a, b) => compareTerms(a, b) || compareText(text(a), text(b)));
}

// How a listing identifies a fact: a ground fact by identity, a derived
// pattern up to the renaming of its variables (Section 6.3).
function listedKey(fact) {
  return isGround(fact) ? identity(fact) : `pattern ${variant(fact)}`;
}

// Unify a goal with an answer or a fact, its variables renamed apart.
function meets(goal, item, suffix, serial, env, unique = false) {
  return isGround(item) ? match(goal, item, env) : unify(goal, freshTerm(item, `${suffix}${serial}`, undefined, unique), env);
}

// No goals set aside.
const NONE = Object.freeze([]);

// Whether the generators of a rule appended by a template fire as ordinary
// rules: no restricted guard, whose firings depend on the order of rule
// applications, and no witnesses, which the derived rule would share.
export function plainGenerators(program, clause) {
  return clause.scopeIds.every((id) => {
    const generator = program.byId.get(id);
    return !generator || (generator.guard === null && !generator.witnessNames.length);
  });
}

// No tables whose order must be certified, and no evidence for one.
const NO_EVIDENCE = Object.freeze([]);

// Binds a rule's witnesses to the Skolem terms a forward round gives them
// for the solution in env (LS-SPEC Section 8.2); witnesses holds their names
// in the renamed rule.
function skolemize(rule, head, names, witnesses, env) {
  const values = [];
  for (const variable of variables(head).values()) {
    if (witnesses.has(variable.name)) continue;
    const value = copyResolved(variable, env);
    if (!isGround(value)) throw new Unsettled();
    values.push(value);
  }
  const firing = listFromItems(values);
  for (const name of rule.witnessNames) unify(names.get(name), new Struct('skolem', [BigInt(rule.id), name, firing]), env);
}

// The relations a goal calls, those inside controls included; a variable
// called as a goal is unsettled, since its relation is not known.
function calledKeys(goal, out = new Set()) {
  if (goal instanceof Var) throw new Unsettled();
  const inner = subgoals(goal);
  if (inner !== null) for (const part of inner) calledKeys(part, out);
  else if (isCallable(goal)) out.add(key(goal));
  return out;
}

// Adds the tables and listings an outcome of answers() consulted to used,
// { tables, listings }: those it lists, and those of its summaries. A
// summary merged before is skipped with everything below it, so calls that
// share a long chain of tables mark it once.
export function markUsed(used, outcome) {
  for (const item of outcome.tables) used.tables.add(item);
  for (const item of outcome.listings) used.listings.add(item);
  const merged = used.merged ??= new Set();
  const pending = outcome.summaries.filter((item) => !merged.has(item));
  for (const item of pending) merged.add(item);
  while (pending.length) {
    const summary = pending.pop();
    for (const item of summary.tables) used.tables.add(item);
    for (const item of summary.listings) used.listings.add(item);
    for (const child of summary.children) {
      if (merged.has(child)) continue;
      merged.add(child);
      pending.push(child);
    }
  }
}

// Answers calls from a source of certificate statements: answers(call)
// gives the answers listed for a call, or null; facts(goalKey) the facts
// listed for a relation forward rules derive, or null. Calls and answers are
// compared up to renaming that keeps anonymous variables anonymous, since a
// named unbound variable makes a negation an error. Tables and listings are
// checked once, however many calls rest on them.
export class Settler {
  constructor(program, source) {
    this.program = program;
    this.source = source;
    this.derivedKeys = program.derivedKeys;
    this.factGroups = new Map();
    this.tables = new Map();
    this.listings = new Map();
    this.serial = 0;
    this.variant = (term) => variant(term, true);
    // Numbers for the listed facts, to look conclusions up by, and for the
    // calls without variables that have a table, with their call keys.
    this.ids = new TermIds();
    this.ground = new Map();
    // While forward rounds are recomputed: the number of listed facts of each
    // relation derived so far (orderedListing).
    this.state = null;
  }

  // A check repeatedly consults the same source relations in a fixed program.
  factsOnly(goalKey) {
    let facts = this.factGroups.get(goalKey);
    if (facts === undefined) {
      facts = !this.derivedKeys.has(goalKey) && !this.program.tabled.has(goalKey) &&
        (this.program.groups.get(goalKey) || []).every((clause) => !clause.body.length && clause.parentId === null);
      this.factGroups.set(goalKey, facts);
    }
    return facts;
  }

  // Every answer of a call, as its search finds them with the bindings it
  // has when it runs; inner calls come only from the certificate. The
  // outcome: status 'settled', 'unsettled' or 'failed', the failures as
  // [detail, term] pairs, the answers, the tables and listings consulted
  // (see markUsed), and whether the search read inspected rules or derived
  // patterns.
  answers(call) {
    const root = new Reliance();
    const outcome = { status: 'settled', failures: [], tables: [], listings: [], summaries: [], inspected: false };
    const found = [];
    try {
      const env = new Env();
      const copied = freshTerm(call, `root${++this.serial}`, undefined, true);
      for (const _ of this.solve(copied, env, root)) { // eslint-disable-line no-unused-vars
        found.push(freshTerm(copyResolved(copied, env), `item${++this.serial}`));
      }
    } catch (error) {
      if (error instanceof Unsettled) return { ...outcome, status: 'unsettled' };
      if (!(error instanceof EyemindError)) throw error;
      outcome.failures.push([`the search of ${shown(call)} leads to an error: ${error.message}`, call]);
    }
    if (!outcome.failures.length) {
      // A call whose tables and listings are all sound settles from their
      // summaries; any other is walked below, to say what fails.
      this.checkInOrder(root);
      const summaries = [...root.tables].map((item) => this.summary(item));
      let evidence = null;
      if (summaries.every((item) => item.sound)) {
        const orders = summaries.some((item) => item.orders.length) ? [...root.ordered, ...summaries.flatMap((item) => item.orders)] : root.ordered;
        evidence = this.certifyOrder(orders);
      }
      if (Array.isArray(evidence)) {
        const all = [...summaries, ...evidence];
        const listings = new Set();
        for (const item of all) for (const goalKey of item.listings) listings.add(goalKey);
        const inspected = root.inspected || all.some((item) => item.inspected);
        const tabled = all.some((item) => item.tabled);
        return { ...outcome, listings: [...listings], summaries: all, inspected, tabled, answers: found };
      }
    }
    let unsettled = false;
    const tables = new Set();
    const listings = new Set();
    const ordered = new Set(root.ordered);
    const pendingTables = [...root.tables];
    const pendingListings = [];
    while (pendingTables.length || pendingListings.length) {
      const fromTable = pendingTables.length > 0;
      const entryKey = fromTable ? pendingTables.pop() : pendingListings.pop();
      const seen = fromTable ? tables : listings;
      if (seen.has(entryKey)) continue;
      seen.add(entryKey);
      const entry = fromTable ? this.checkTable(entryKey) : this.checkListing(entryKey);
      if (entry.unsettled) unsettled = true;
      if (fromTable && entry.reliance.inspected) outcome.inspected = true;
      if (entry.failure !== null) {
        // A table or listing that fails is reported for the first boundary
        // resting on it; later ones fail with it, without repeating it.
        if (!entry.reported) outcome.failures.push([entry.failure, entry.subject]);
        entry.reported = true;
        outcome.failed = true;
      }
      pendingTables.push(...entry.reliance.tables);
      pendingListings.push(...entry.reliance.listings);
      for (const item of entry.reliance.ordered) ordered.add(item);
    }
    outcome.tables = [...tables];
    outcome.listings = [...listings];
    outcome.tabled = outcome.tables.some((item) => this.tabledTable(item));
    const circular = this.checkDependencies(tables);
    if (circular !== null) {
      outcome.failures.push([`the call tables are circular at ${shown(circular.call)}`, circular.call]);
    }
    if (root.inspected) outcome.inspected = true;
    if (outcome.failures.length || outcome.failed) return { ...outcome, status: 'failed' };
    const evidence = unsettled ? null : this.certifyOrder(ordered);
    if (evidence?.failure) {
      outcome.failures.push([evidence.failure, call]);
      return { ...outcome, status: 'failed' };
    }
    if (evidence === null) return { ...outcome, status: 'unsettled' };
    // The listings and tables that certify an order are consulted as well.
    outcome.summaries = evidence;
    for (const item of evidence) for (const goalKey of item.listings) listings.add(goalKey);
    outcome.listings = [...listings];
    if (evidence.some((item) => item.inspected)) outcome.inspected = true;
    if (evidence.some((item) => item.tabled)) outcome.tabled = true;
    return { ...outcome, answers: found };
  }

  // Check the tables and listings a call relies on that no summary covers
  // yet, in the order the walk of answers() checks them: certifying a proof
  // makes each table as it is first checked, and its tables are listed in
  // that order.
  checkInOrder(root) {
    if (!root.tables.size) return;
    const summaries = this.summaries ??= new Map();
    const seen = new Set();
    const pendingTables = [...root.tables];
    const pendingListings = [];
    while (pendingTables.length || pendingListings.length) {
      const fromTable = pendingTables.length > 0;
      const node = fromTable ? pendingTables.pop() : `l:${pendingListings.pop()}`;
      if (seen.has(node) || summaries.has(node)) continue;
      seen.add(node);
      const entry = fromTable ? this.checkTable(node) : this.checkListing(node.slice(2));
      if (entry.reliance === null) continue;
      pendingTables.push(...entry.reliance.tables);
      pendingListings.push(...entry.reliance.listings);
    }
  }

  // What the closure of a table (its call key, which never starts with l:)
  // or a listing ('l:' and its relation) amounts to, shared by every entry of its strongly
  // connected component: the tables of the component and the summaries
  // below it, the listings in the closure, whether a table in it read
  // inspected rules or derived patterns, and whether it is sound: no entry
  // fails or is unsettled, no tables are circular, and every table whose
  // order counts has an exact order. A chain of calls, each resting on the
  // next, is then summarized once rather than walked again for every call.
  summary(start) {
    const summaries = this.summaries ??= new Map();
    if (summaries.has(start)) return summaries.get(start);
    this.exactness ??= new Map();
    // Tarjan's algorithm, with an explicit stack: a chain is as deep as its calls.
    const open = new Map();
    const component = [];
    let index = 0;
    const frame = (node) => {
      const table = !node.startsWith('l:');
      const key = table ? node : node.slice(2);
      const entry = table ? this.checkTable(key) : this.checkListing(key);
      const reliance = entry.reliance;
      const next = [];
      if (reliance !== null) {
        for (const item of reliance.tables) next.push(item);
        for (const item of reliance.listings) next.push(`l:${item}`);
      }
      const top = { node, table, key, entry, next, at: 0, index, low: index++, offset: component.length };
      component.push(top);
      open.set(node, top);
      return top;
    };
    const stack = [frame(start)];
    while (stack.length) {
      const top = stack[stack.length - 1];
      if (top.at < top.next.length) {
        const next = top.next[top.at++];
        if (summaries.has(next)) continue;
        const earlier = open.get(next);
        if (earlier === undefined) stack.push(frame(next));
        else top.low = Math.min(top.low, earlier.index);
        continue;
      }
      stack.pop();
      if (stack.length) {
        const parent = stack[stack.length - 1];
        parent.low = Math.min(parent.low, top.low);
      }
      if (top.low !== top.index) continue;
      // Components occupy a suffix of the open stack. In a chain, each
      // component holds one frame, whose edges we already have.
      const members = component.splice(top.offset);
      const tables = [];
      const listings = new Set();
      const dependencies = new Set();
      let inspected = false;
      let tabled = false;
      let sound = true;
      for (const member of members) {
        const { entry } = member;
        if (member.table) {
          tables.push(member.key);
          inspected ||= Boolean(entry.reliance?.inspected);
          tabled ||= this.program.tabled.has(key(entry.call));
        } else {
          listings.add(member.key);
        }
        sound &&= entry.failure === null && !entry.unsettled && entry.reliance !== null;
        for (const next of member.next) {
          const child = summaries.get(next);
          if (child !== undefined) dependencies.add(child);
        }
      }
      const children = [...dependencies];
      for (const child of children) {
        for (const goalKey of child.listings) listings.add(goalKey);
        sound &&= child.sound;
        inspected ||= child.inspected;
        tabled ||= child.tabled;
      }
      if (sound && this.checkDependencies(tables) !== null) sound = false;
      // The tables whose answer order counts and is not certified without
      // derived facts: certifyOrder decides them, outside this walk.
      let pending = null;
      if (sound) {
        for (const { entry } of members) {
          for (const item of entry.reliance.ordered) if (!this.exactness.get(item)) (pending ??= new Set()).add(item);
        }
        for (const child of children) for (const item of child.orders) (pending ??= new Set()).add(item);
      }
      const result = { tables, orders: pending === null ? NO_EVIDENCE : [...pending], children, listings, inspected, tabled, sound };
      for (const { node } of members) {
        open.delete(node);
        summaries.set(node, result);
      }
    }
    return summaries.get(start);
  }

  // Each solution of a goal, its bindings made in env and undone before the
  // next one, as a search finds them; inner calls are answered by tables.
  * solve(goal, env, reliance) {
    goal = deref(goal, env);
    if (goal instanceof Var) throw new EyemindError('a called variable must be bound');
    if (!isCallable(goal)) throw new EyemindError(`expected a callable goal, got ${text(goal)}`);
    const goalKey = key(goal);
    const mark = env.mark();
    if (goalKey === 'and/2') {
      yield* this.solveAll(flattenConjunction(goal), 0, env, reliance);
    } else if (goalKey === 'or/2') {
      yield* this.solve(goal.args[0], env, reliance);
      yield* this.solve(goal.args[1], env, reliance);
    } else if (goalKey === 'call/1') {
      yield* this.solve(goal.args[0], env, reliance);
    } else if (goalKey === 'when_ground/2') {
      // Its body decided when it runs (solveAll).
      yield* this.solve(goal.args[1], env, reliance);
    } else if (goalKey === 'once/1' || goalKey === 'not/1') {
      const once = goalKey === 'once/1';
      if (!once && !isGroundButAnonymous(goal.args[0], env)) {
        throw new EyemindError('negation has an unbound named variable');
      }
      if (once) reliance.inner++;
      const inner = this.solve(goal.args[0], env, reliance);
      const first = inner.next();
      if (once) reliance.inner--;
      if (once && !first.done) yield;
      inner.return();
      env.undo(mark);
      if (!once && first.done) yield;
    } else if (goalKey === 'findall/3' || goalKey === 'findall_sorted/3') {
      const sorting = goalKey === 'findall_sorted/3';
      const items = [];
      // A sorted collection relies on the order of its tables only when an
      // item has variables, which can make items equal up to their variables.
      const inner = sorting ? new Reliance() : reliance;
      if (!sorting) reliance.inner++;
      for (const _ of this.solve(goal.args[1], env, inner)) { // eslint-disable-line no-unused-vars
        items.push(freshTerm(copyResolved(goal.args[0], env), `collection${++this.serial}`));
      }
      if (sorting) {
        for (const item of inner.tables) reliance.add('tables', item);
        for (const item of inner.listings) reliance.add('listings', item);
        for (const item of inner.ordered) reliance.add('ordered', item);
        if (!items.every((item) => isGround(item))) for (const item of inner.tables) reliance.add('ordered', item);
      } else {
        reliance.inner--;
      }
      env.undo(mark);
      if (unify(goal.args[2], listFromItems(sorting ? sortCollected(items) : items), env)) yield;
    } else if (PRIMITIVE_KEYS.has(goalKey)) {
      // Relative names of unbound variables are not preserved by alpha
      // renaming of a table. A name-dependent comparison needs more evidence.
      if (goalKey === 'compare/3' &&
          (!isGround(goal.args[1], env) || !isGround(goal.args[2], env))) throw new Unsettled();
      for (const _ of primitive(goal, env)) { // eslint-disable-line no-unused-vars
        yield;
        env.undo(mark);
      }
    } else if (INSPECTION_KEYS.has(goalKey)) {
      // The catalogue of source rules, in source order, each renamed apart:
      // its variables are scoped pattern variables (Section 6.3).
      reliance.inspected = true;
      for (const source of this.program.inspections.get(goalKey) || []) {
        if (unify(goal, freshTerm(source.term, `inspect${++this.serial}`), env)) yield;
        env.undo(mark);
      }
    } else if (this.state !== null && this.state.has(goalKey)) {
      yield* this.prefix(goal, env, goalKey, reliance);
    } else if (this.factsOnly(goalKey)) {
      // Facts alone are scanned where they stand, with no table needed.
      yield* this.expand(goal, env, reliance);
    } else if (this.state !== null && this.growing(goalKey)) {
      // No table holds the answers at this point of the rounds: search here.
      yield* this.searchInPlace(() => this.expand(goal, env, reliance));
    } else {
      // A call without variables met before is known by its number.
      const known = this.ground.get(this.ids.find(goal, env));
      const call = known === undefined ? copyResolved(goal, env) : goal;
      const callKey = known ?? this.variant(call);
      let entry = this.tables.get(callKey);
      if (entry === undefined) {
        // A table holds the answers of the whole run, not of a point in it.
        const state = this.state;
        this.state = null;
        let answers;
        try {
          answers = this.source.answers(call, callKey);
        } finally {
          this.state = state;
        }
        if (answers === null) throw new Unsettled();
        // A source that made the table by expanding its call says what that
        // relied on; any other table is checked by expanding it here.
        const reliance = this.source.relied?.(callKey) ?? null;
        entry = { call, answers, checked: reliance !== null, failure: null, subject: call, unsettled: false, reported: false, reliance };
        this.tables.set(callKey, entry);
        if (isGround(call)) this.ground.set(this.ids.of(call), callKey);
      }
      reliance.add('tables', callKey);
      if (reliance.inner) reliance.add('ordered', callKey);
      for (const answer of entry.answers) {
        if (meets(goal, answer, 'answer', ++this.serial, env, true)) yield;
        env.undo(mark);
      }
    }
    env.undo(mark);
  }

  // The listed facts that can match a call, in listing order.
  matching(entry, call, env) {
    let facts = entry.facts;
    for (const [position, index] of entry.positions.entries()) {
      // Only use buckets that leave no potentially matching facts out.
      if (index === null || index[1].length) continue;
      const argument = indexKey(call.args[position], env);
      if (argument === undefined) continue;
      const candidates = bucketEntries(index[0].get(argument));
      if (candidates.length < facts.length) facts = candidates;
      if (!facts.length) break;
    }
    return facts;
  }

  // A call expanded one level, as a search would: the derived facts of its
  // relation in the order derived, then the program's facts and backward
  // rules in clause order, each rule's body solved in its place.
  * expand(call, env, reliance) {
    const goalKey = key(call);
    const mark = env.mark();
    if (this.derivedKeys.has(goalKey)) {
      const entry = this.listing(goalKey);
      reliance.add('listings', goalKey);
      for (const fact of this.matching(entry, call, env)) {
        // A derived pattern is freshened at every use.
        const ground = entry.ground || isGround(fact);
        if (!ground) reliance.inspected = true;
        if (meets(call, fact, 'pattern', ground ? 0 : ++this.serial, env)) yield;
        env.undo(mark);
      }
    }
    const clauses = this.program.hasTemplates ? this.program.groups.get(goalKey) || []
      : this.program.candidates(call, env, goalKey);
    for (const clause of clauses) {
      if (clause.parentId !== null) {
        yield* this.instances(clause, call, env, reliance);
        continue;
      }
      const body = this.entered(clause, call, env);
      if (body !== null) yield* this.solveAll(body, 0, env, reliance);
      env.undo(mark);
    }
  }

  // The body of a clause renamed apart whose head unifies with a call, the
  // bindings made in env; null when it does not.
  entered(clause, call, env) {
    const suffix = `clause${++this.serial}`;
    // A source fact without variables stands for itself.
    if (!clause.body.length && isGround(clause.head)) return match(call, clause.head, env) ? clause.body : null;
    const renamed = renaming(clause);
    if (renamed === null) {
      const [head, body] = freshClause(clause, suffix, true);
      return unify(call, head, env) ? body : null;
    }
    const { prefixes } = renamed;
    const values = new Array(prefixes.length);
    const fresh = (i) => new Var(prefixes[i] + suffix, true);
    if (!meetHead(renamed, call, values, fresh, env)) return null;
    for (let i = 0; i < values.length; i++) values[i] ??= fresh(i);
    return renamed.body(values);
  }

  // A backward rule appended by a template answers through its instances:
  // one for each solution of its generator's body with captures not met
  // before, in the order the generator found them, each searching only the
  // template's body. The generator ran with none of the caller's bindings,
  // so its body is solved before the head meets the call. Its order is the
  // order of the run only when it consults no derived facts or tables.
  * instances(clause, call, env, reliance) {
    // Without its generator in the program, a rule has no instances.
    if (!clause.scopeIds.every((id) => this.program.byId.has(id))) return;
    if (!plainGenerators(this.program, clause)) throw new Unsettled();
    const mark = env.mark();
    const [head, body, names] = freshClause(clause, `clause${++this.serial}`);
    const captures = listFromItems(clause.captures.map((name) => names.get(name) ?? new Var(name)));
    const generator = new Reliance();
    const seen = new Set();
    for (const _ of this.solveAll(body.slice(0, clause.prefixLength), 0, env, generator)) { // eslint-disable-line no-unused-vars
      if (generator.tables.size || generator.listings.size) throw new Unsettled();
      const values = copyResolved(captures, env);
      if (!isGround(values)) throw new Unsettled();
      const id = identity(values);
      if (seen.has(id)) continue;
      seen.add(id);
      const inner = env.mark();
      if (unify(call, head, env)) yield* this.solveAll(body.slice(clause.prefixLength), 0, env, reliance);
      env.undo(inner);
    }
    if (generator.tables.size || generator.listings.size) throw new Unsettled();
    env.undo(mark);
  }

  // The goals of a body from index on, in the order of goal search (LS-SPEC
  // Section 8.1): a goal that waits is set aside, and before each next goal
  // the goals set aside are tried again in written order. When no written
  // goal is left, a when_ground set aside runs even while it waits, and any
  // other goal set aside raises its error.
  * solveAll(goals, index, env, reliance, waiting = NONE) {
    if (!waiting.length) {
      // Tests have one solution at most, so a run of them needs no search.
      const mark = env.mark();
      while (index < goals.length) {
        const holds = this.decided(goals[index], env);
        if (holds === null) break;
        if (!holds) {
          env.undo(mark);
          return;
        }
        index++;
      }
      if (index === goals.length) yield;
      else if (index === goals.length - 1 && !waits(goals[index], env)) yield* this.solve(goals[index], env, reliance);
      else yield* this.search(goals, index, env, reliance, waiting);
      env.undo(mark);
      return;
    }
    yield* this.search(goals, index, env, reliance, waiting);
  }

  // Whether a test holds, its bindings made in env; null for another goal
  // and for a test that waits. A test that can never run raises its error.
  decided(goal, env) {
    goal = deref(goal, env);
    if (!isCallable(goal)) return null;
    const goalKey = key(goal);
    if (!isTest(goalKey) || goalKey === 'compare/3') return null;
    const mark = env.mark();
    try {
      return decide(goal, env);
    } catch (error) {
      if (!(error instanceof EyemindError)) throw error;
      env.undo(mark);
      if (isGround(goal, env)) throw error;
      return null;
    }
  }

  * search(goals, index, env, reliance, waiting) {
    let position = waiting.find((p) => !waits(goals[p], env));
    if (position === undefined) {
      if (index < goals.length) {
        if (waits(goals[index], env)) {
          yield* this.solveAll(goals, index + 1, env, reliance, [...waiting, index]);
          return;
        }
        for (const _ of this.solve(goals[index], env, reliance)) yield* this.solveAll(goals, index + 1, env, reliance, waiting); // eslint-disable-line no-unused-vars
        return;
      }
      if (!waiting.length) {
        yield;
        return;
      }
      position = waiting.find((p) => isWhenGround(goals[p], env)) ?? waiting[0];
    }
    const rest = waiting.filter((p) => p !== position);
    for (const _ of this.solve(goals[position], env, reliance)) yield* this.solveAll(goals, index, env, reliance, rest); // eslint-disable-line no-unused-vars
  }

  listing(goalKey) {
    let entry = this.listings.get(goalKey);
    if (entry === undefined) {
      const facts = this.source.facts(goalKey);
      if (facts === null) throw new Unsettled();
      const ground = facts.every((fact) => isGround(fact));
      const arity = keyArity(goalKey);
      // Large ground listings are read many times while expanding tables.
      // The buckets retain listing order. Leave patterns and malformed facts
      // on the ordinary scan path.
      const positions = ground && arity && facts.length >= 16 &&
        facts.every((fact) => fact instanceof Struct && key(fact) === goalKey)
        ? positionIndexes(facts, (fact) => fact, arity) : [];
      entry = { facts, ground, positions, checked: false, failure: null, subject: null, unsettled: false, reported: false, reliance: null };
      this.listings.set(goalKey, entry);
    }
    return entry;
  }

  // A table holds when expanding its call gives exactly its answers, in order.
  checkTable(callKey) {
    const entry = this.tables.get(callKey);
    if (entry.checked) return entry;
    entry.checked = true;
    entry.reliance = new Reliance();
    // A ground tabled call can have no answer but itself: a table holding
    // just that is closed, and the answer's replay shows it holds.
    if (this.tabledTable(callKey) && isGround(entry.call) && entry.answers.length === 1 &&
        identity(entry.answers[0]) === identity(entry.call)) return entry;
    try {
      const call = freshTerm(entry.call, `table${++this.serial}`, undefined, true);
      const env = new Env();
      let found = [];
      for (const _ of this.expand(call, env, entry.reliance)) found.push(copyResolved(call, env)); // eslint-disable-line no-unused-vars
      if (this.tabledTable(callKey)) {
        found = tabledAnswers(found);
        if (typeof found === 'string') throw new EyemindError(found);
      }
      const listed = entry.answers;
      let i = 0;
      while (i < found.length && i < listed.length && sameVariant(found[i], listed[i], true)) i++;
      if (i < found.length && i < listed.length) {
        const [call, answer, listing] = shown(entry.call, found[i], listed[i]);
        entry.failure = `the search of ${call} answers ${answer} where its table lists ${listing}`;
      } else if (i < found.length) {
        const [call, answer] = shown(entry.call, found[i]);
        entry.failure = `the table of ${call} leaves out the answer ${answer}`;
      } else if (i < listed.length) {
        const [call, listing] = shown(entry.call, listed[i]);
        entry.failure = `the table of ${call} lists ${listing}, which its search does not answer`;
      }
    } catch (error) {
      if (error instanceof Unsettled) entry.unsettled = true;
      else if (error instanceof EyemindError) entry.failure = `the search of ${shown(entry.call)} leads to an error: ${error.message}`;
      else {
        // Checked again once whatever interrupted it is dealt with.
        entry.checked = false;
        throw error;
      }
    }
    return entry;
  }

  // A listing holds when its facts are of its relation and no forward rule
  // derives, under the listed facts, a fact of that relation it leaves out.
  checkListing(goalKey) {
    const entry = this.listings.get(goalKey);
    if (entry.checked) return entry;
    entry.checked = true;
    entry.reliance = new Reliance();
    const listed = new Set();
    try {
      for (const fact of entry.facts) {
        if (!isCallable(fact) || key(fact) !== goalKey) {
          entry.failure = `derived facts of ${goalKey} list ${shown(fact)}`;
          entry.subject = fact;
          return entry;
        }
        // Only a program that inspects source rules derives patterns.
        if (!isGround(fact) && !this.program.inspectionEnabled) {
          entry.failure = `derived facts of ${goalKey} list ${shown(fact)}, which is not ground`;
          entry.subject = fact;
          return entry;
        }
        listed.add(isGround(fact) ? this.ids.of(fact) : listedKey(fact));
      }
      for (const rule of this.program.forward) {
        if (!rule.plainHeads.some((head) => isCallable(head) && key(head) === goalKey)) continue;
        // Without its generator in the program, an appended rule never fires.
        if (!rule.scopeIds.every((id) => this.program.byId.has(id))) continue;
        if (!plainGenerators(this.program, rule)) throw new Unsettled();
        // A rule appended by a template fires once for each instance, so as a
        // rule over facts it is its full body. Witnesses that depend on a
        // captured context are not recomputed here.
        if ((rule.parentId === null && rule.captures !== null) ||
            ((rule.parentId !== null || rule.templates.length) && rule.witnessNames.length)) throw new Unsettled();
        const missing = this.closes(rule, goalKey, listed, entry.reliance);
        if (missing !== null) {
          entry.failure = `derived facts of ${goalKey} leave out ${shown(missing)}, which clause ${rule.id} derives`;
          entry.subject = missing;
          return entry;
        }
      }
      // A restricted rule fires only where nothing known satisfies its heads,
      // which only the order of the run decides: such a listing needs
      // certified order, and consults what certified it.
      if (this.program.forward.some((rule) => rule.restricted && rule.plainHeads.some((head) => isCallable(head) && key(head) === goalKey))) {
        const order = this.orderedListing(goalKey);
        if (order.failure !== null) {
          entry.failure = order.failure;
          return entry;
        }
        if (!order.ordered) throw new Unsettled();
        for (const node of order.consulted) {
          if (!node.startsWith('l:')) entry.reliance.add('tables', node);
          else if (node.slice(2) !== goalKey) entry.reliance.add('listings', node.slice(2));
        }
      }
    } catch (error) {
      if (error instanceof Unsettled) entry.unsettled = true;
      else if (error instanceof EyemindError) entry.failure = `the closure of ${goalKey} leads to an error: ${error.message}`;
      else {
        entry.checked = false;
        throw error;
      }
    }
    return entry;
  }

  // The first conclusion of rule with key goalKey, its witnesses made as a
  // forward round makes them, that is neither listed nor a ground fact of the
  // program; null when there is none.
  closes(rule, goalKey, listed, reliance) {
    const [head, body, names] = freshClause(rule, `closure${++this.serial}`, true);
    const witnesses = new Set(rule.witnessNames.map((name) => names.get(name).name));
    const heads = flattenConjunction(head).filter((item) => isCallable(item) && key(item) === goalKey);
    const env = new Env();
    for (const _ of this.solveAll(body, 0, env, reliance)) { // eslint-disable-line no-unused-vars
      const mark = env.mark();
      if (witnesses.size) skolemize(rule, head, names, witnesses, env);
      for (const item of heads) {
        // Most conclusions are listed, which their number tells uncopied.
        if (listed.has(this.ids.find(item, env))) continue;
        const conclusion = copyResolved(item, env);
        // Only a program that inspects source rules derives patterns; whether
        // a listed pattern's variables came from an inspection, rather than
        // standing for a Skolem term, its replay decides.
        if (!isGround(conclusion) && !this.program.inspectionEnabled) throw new Unsettled();
        const conclusionId = listedKey(conclusion);
        if (isGround(conclusion) ? !this.program.groundFactKeys.has(conclusionId) : !listed.has(conclusionId)) return conclusion;
      }
      env.undo(mark);
    }
    return null;
  }

  // The evidence that each table of items has certified answer order
  // (LS-SPEC Section 11.3): an array; null when it cannot be established;
  // { failure } when a listing is not in the order derived. A table has it when it does without
  // derived facts (checkDependencies), or when every listing its expansion
  // reads has certified order and so does every table it depends on. The
  // evidence is the summaries of the listings and tables that certified the
  // listings' order, which an outcome consults with its own.
  certifyOrder(items) {
    let open = false;
    for (const item of items) {
      if (!this.exactness.get(item)) {
        open = true;
        break;
      }
    }
    if (!open) return NO_EVIDENCE;
    const evidence = [];
    const seen = new Set();
    const visited = new Set();
    const pending = [...items];
    while (pending.length) {
      const item = pending.pop();
      if (visited.has(item) || this.exactness.get(item)) continue;
      visited.add(item);
      const entry = this.tables.get(item);
      if (!entry || entry.reliance === null) return null;
      for (const goalKey of entry.reliance.listings) {
        const order = this.orderedListing(goalKey);
        if (order.failure !== null) return { failure: order.failure };
        if (!order.ordered) return null;
        for (const node of order.consulted) {
          if (seen.has(node)) continue;
          seen.add(node);
          const summary = this.summary(node);
          if (!summary.sound) return null;
          evidence.push(summary);
          pending.push(...summary.orders);
        }
      }
      pending.push(...entry.reliance.tables);
    }
    return evidence;
  }

  // Whether the facts listed for a relation are in the order the run derived
  // them: { ordered, consulted, failure }, consulted the listings ('l:') and
  // tables (their call keys) the recomputation read. Decided once for all the relations
  // of one recomputation.
  orderedListing(goalKey) {
    const orders = this.orders ??= new Map();
    if (orders.has(goalKey)) return orders.get(goalKey);
    // A relation met again while its own order is recomputed is not ordered.
    orders.set(goalKey, { ordered: false, consulted: [], failure: null });
    let result;
    try {
      result = this.recompute(goalKey);
    } catch (error) {
      if (!(error instanceof Unsettled || error instanceof EyemindError)) {
        // Decided again once whatever interrupted it is dealt with.
        orders.delete(goalKey);
        throw error;
      }
      result = { ordered: false, consulted: [], failure: null, relations: [goalKey] };
    }
    for (const relation of result.relations) orders.set(relation, result);
    return result;
  }

  // Recompute the forward evaluation of a relation and of every derived
  // relation the rules concluding them read, stratum by stratum and round by
  // round as LS-SPEC Section 8.2 runs it: each rule searches the facts
  // derived before it in that round, all its solutions are found before any
  // is published, and each conclusion that is new must be the next listed
  // fact of its relation. The other rules run in rounds, in clause order,
  // until one derives nothing; then a round of the restricted rules, in
  // restraint order, whose guards, the last goals of their bodies, see the
  // facts derived before them; and the other rules again when it derives
  // something. Every listed fact must have been derived, and every guard of a
  // restricted firing must hold again in the final facts. Other relations
  // derive nothing these relations read, so these are the run's own rounds
  // for them. Not established: templates, chain strata, inspection,
  // tabled relations that read derived facts, and searches in place beyond a bound.
  recompute(goalKey) {
    const program = this.program;
    if (program.layered || program.hasTemplates || program.inspectionEnabled) throw new Unsettled();
    const relations = new Set([goalKey]);
    const rules = new Set();
    const pending = [goalKey];
    const add = (relation) => {
      if (relations.has(relation)) return;
      relations.add(relation);
      pending.push(relation);
    };
    while (pending.length) {
      const relation = pending.pop();
      const below = this.derivedBelow(relation);
      if (below === null) throw new Unsettled();
      below.forEach(add);
      for (const rule of program.forward) {
        if (rules.has(rule) || !rule.plainHeads.some((head) => isCallable(head) && key(head) === relation)) continue;
        if (rule.parentId !== null || rule.templates.length || rule.captures !== null) throw new Unsettled();
        rules.add(rule);
        const read = new Set(rule.plainHeads.filter((head) => isCallable(head)).map((head) => key(head)));
        for (const goal of rule.body) calledKeys(goal, read);
        for (const item of read) {
          const reached = this.derivedBelow(item);
          if (reached === null) throw new Unsettled();
          reached.forEach(add);
        }
      }
    }
    for (const relation of relations) {
      if (program.tabled.has(relation) || (program.groups.get(relation) || []).some((clause) => clause.parentId !== null)) throw new Unsettled();
    }
    const listed = new Map([...relations].map((relation) => [relation, this.listing(relation)]));
    this.inPlace = 0;
    this.placed = 0;
    if ([...listed.values()].some((entry) => !entry.ground)) throw new Unsettled();
    const failed = (failure) => ({ ordered: false, consulted: [], failure, relations: [...relations] });
    const counts = new Map([...relations].map((relation) => [relation, 0]));
    const published = new Set();
    const reliance = new Reliance();
    // The forward rules of each stratum, and its restricted rules in
    // restraint order, which the whole stratum's restricted rules decide.
    const strata = new Map();
    for (const rule of program.forward) {
      const rank = program.strata.get(rule.id) || 0;
      if (!strata.has(rank)) strata.set(rank, { all: [], ordinary: [] });
      strata.get(rank).all.push(rule);
      if (rules.has(rule) && !rule.restricted) strata.get(rank).ordinary.push(rule);
    }
    const guards = [];
    const round = (members) => {
      let changed = false;
      for (const rule of members) {
        const [head, body, names] = freshClause(rule, `order${++this.serial}`, true);
        const witnesses = new Set(rule.witnessNames.map((name) => names.get(name).name));
        const env = new Env();
        const found = [];
        this.state = new Map(counts);
        try {
          for (const _ of this.solveAll(body, 0, env, reliance)) { // eslint-disable-line no-unused-vars
            const mark = env.mark();
            // A restricted firing's guard is checked again once the rounds end.
            if (rule.guard !== null && witnesses.size) guards.push([rule, copyResolved(body[body.length - 1], env)]);
            if (witnesses.size) skolemize(rule, head, names, witnesses, env);
            found.push(...flattenConjunction(copyResolved(head, env)));
            env.undo(mark);
          }
        } finally {
          this.state = null;
        }
        for (const conclusion of found) {
          if (!isCallable(conclusion) || !relations.has(key(conclusion))) continue;
          const id = identity(conclusion);
          if (published.has(id) || program.groundFactKeys.has(id)) continue;
          const relation = key(conclusion);
          const facts = listed.get(relation).facts;
          const at = counts.get(relation);
          if (at >= facts.length || identity(facts[at]) !== id) {
            const [derived, listing] = shown(conclusion, facts[at] ?? 'nothing');
            throw new Unordered(`derived facts of ${relation} are not in the order derived: clause ${rule.id} derives ${derived} where the listing has ${listing}`);
          }
          counts.set(relation, at + 1);
          published.add(id);
          changed = true;
        }
      }
      return changed;
    };
    try {
      for (const rank of [...strata.keys()].sort((a, b) => a - b)) {
        const { all, ordinary } = strata.get(rank);
        const restricted = program.restraining(all.filter((rule) => rule.restricted)).filter((rule) => rules.has(rule));
        if (!ordinary.length && !restricted.length) continue;
        // After a round of the other rules that derives nothing, a round of the
        // restricted ones; after one of those that derives nothing, done.
        let changed = true;
        let lean = false;
        while (changed || (!lean && restricted.length)) {
          lean = !changed && restricted.length > 0;
          changed = round(lean ? restricted : ordinary);
        }
      }
    } catch (error) {
      if (error instanceof Unordered) return failed(error.message);
      throw error;
    }
    for (const [relation, entry] of listed) {
      if (counts.get(relation) < entry.facts.length) {
        return failed(`derived facts of ${relation} list ${shown(entry.facts[counts.get(relation)])}, which no forward round derives`);
      }
    }
    // A restricted firing whose heads later facts satisfy makes the result
    // depend on the order of rule applications, which is an error.
    this.state = counts;
    try {
      for (const [rule, guard] of guards) {
        let holds = false;
        for (const _ of this.solve(guard, new Env(), reliance)) { // eslint-disable-line no-unused-vars
          holds = true;
          break;
        }
        if (!holds) return failed(`restricted rule ${rule.id} fires where the final facts satisfy its conclusion: ${shown(guard.args[0])}`);
      }
    } finally {
      this.state = null;
    }
    const consulted = [...[...relations].map((relation) => `l:${relation}`), ...reliance.tables];
    return { ordered: true, consulted, failure: null, relations: [...relations] };
  }

  // While rounds are recomputed: whether a search of a relation can read a
  // derived relation that has facts still to come. Its table, of the whole
  // run, then says nothing of this point. Once all of them are derived, the
  // table holds what the run found here.
  growing(goalKey) {
    const reached = this.derivedBelow(goalKey);
    if (reached === null) throw new Unsettled();
    for (const relation of reached) if (this.state.get(relation) < this.listing(relation).facts.length) return true;
    return false;
  }

  // The relations forward rules conclude that a search of a backward relation
  // can reach through the bodies of its clauses; null when it calls a
  // variable, or a tabled relation from which it reaches one.
  derivedBelow(goalKey) {
    const reads = this.reads ??= new Map();
    if (reads.has(goalKey)) return reads.get(goalKey);
    const seen = new Set([goalKey]);
    const pending = [goalKey];
    let found = new Set(), tabled = false;
    while (pending.length) {
      const item = pending.pop();
      if (this.program.tabled.has(item)) tabled = true;
      if (this.derivedKeys.has(item)) found.add(item);
      try {
        const called = new Set();
        for (const clause of this.program.groups.get(item) || []) for (const goal of clause.body) calledKeys(goal, called);
        for (const next of called) {
          if (seen.has(next)) continue;
          seen.add(next);
          pending.push(next);
        }
      } catch (error) {
        if (!(error instanceof Unsettled)) throw error;
        found = null;
        break;
      }
    }
    if (tabled && found?.size) found = null;
    reads.set(goalKey, found);
    return found;
  }

  // A goal of a relation whose rounds are being recomputed, answered as the
  // search at that point of the run answers it: the facts derived so far, in
  // the order derived, then the program's facts and backward rules in clause
  // order, a rule's body searched in place.
  * prefix(goal, env, goalKey, reliance) {
    const mark = env.mark();
    const entry = this.listings.get(goalKey);
    const count = this.state.get(goalKey);
    const facts = this.matching(entry, goal, env);
    if (facts !== entry.facts) entry.places ??= new Map(entry.facts.map((fact, i) => [fact, i]));
    for (const [i, fact] of facts.entries()) {
      if ((facts === entry.facts ? i : entry.places.get(fact)) >= count) break;
      if (match(goal, fact, env)) yield;
      env.undo(mark);
    }
    for (const clause of this.program.candidates(goal, env, goalKey)) {
      const body = this.entered(clause, goal, env);
      if (body !== null) {
        if (!body.length) yield;
        else yield* this.searchInPlace(() => this.solveAll(body, 0, env, reliance));
      }
      env.undo(mark);
    }
  }

  // A search made while rounds are recomputed, within the bounds on them.
  * searchInPlace(search) {
    if (++this.inPlace > IN_PLACE_LIMIT || this.placed >= IN_PLACE_DEPTH) throw new Unsettled();
    this.placed++;
    try {
      yield* search();
    } finally {
      this.placed--;
    }
  }

  // Whether a table is that of a call to a tabled relation.
  tabledTable(callKey) {
    const entry = this.tables.get(callKey);
    return entry !== undefined && this.program.tabled.has(key(entry.call));
  }

  // Check the table dependency graph once: detect a cycle that passes no
  // table of a tabled call, or cache in dependency order which tables have
  // certified answer order: those of tabled calls, those independent of
  // forward listings, and those with one distinct answer.
  checkDependencies(tables) {
    const exact = this.exactness ??= new Map();
    const open = new Set();
    const frame = (item) => [item, [...this.tables.get(item).reliance.tables], 0];
    for (const start of tables) {
      if (exact.has(start)) continue;
      const stack = [frame(start)];
      open.add(start);
      while (stack.length) {
        const top = stack[stack.length - 1];
        if (top[2] >= top[1].length) {
          const entry = this.tables.get(top[0]);
          // A table with at most one distinct answer has that order however
          // the facts it rests on were published.
          exact.set(top[0], this.tabledTable(top[0]) ||
            (!entry.reliance.listings.size && top[1].every((item) => exact.get(item))) ||
            entry.answers.every((answer) => sameVariant(entry.answers[0], answer, true)));
          open.delete(top[0]);
          stack.pop();
          continue;
        }
        const next = top[1][top[2]++];
        if (open.has(next)) {
          // A cycle through the table of a tabled call is the fixpoint that
          // table is; any other would be a table vouching for itself.
          const at = stack.findIndex((item) => item[0] === next);
          if (stack.slice(at).some((item) => this.tabledTable(item[0]))) continue;
          return this.tables.get(next);
        }
        if (exact.has(next)) continue;
        open.add(next);
        stack.push(frame(next));
      }
    }
    return null;
  }
}
