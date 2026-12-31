// A program: its clauses, validated, indexed and stratified.
import { PRIMITIVE_KEYS } from './builtins.js';
import { containsTemplate, expandTemplates } from './templates.js';
import { expandCases } from './cases.js';
import { chainStrata } from './chains.js';
import { subgoals } from './goals.js';
import { hasInspection, inspectionTerm } from './inspection.js';
import {
  EMPTY, Env, EyemindError, Struct, Var, conjunction, flattenConjunction, freshTerm, identity, indexKey, isCallable,
  isCollection, isGround, isTerm, key, keyArity, listFromItems, unify, variables,
} from './terms.js';
import { write } from './writer.js';

export const CONTROL_KEYS = new Set(['and/2', 'or/2', 'not/1', 'call/1', 'once/1', 'when_ground/2', 'findall/3', 'findall_sorted/3']);
export const RESERVED_KEYS = new Set(['step/4', 'derived/2', 'called/2', 'activated/2', 'implies/2', 'implied_by/2', 'forward/2', 'backward/2']);

export function isGroundFact(fact) {
  return isCallable(fact) && isGround(fact) && fact !== EMPTY && !isTerm(fact, '.', 2) &&
    !RESERVED_KEYS.has(key(fact)) && !PRIMITIVE_KEYS.has(key(fact)) && !CONTROL_KEYS.has(key(fact));
}

// The statements that state a forward rule, and how an error names them.
const FORWARD_KINDS = { forward: 'a forward rule', restricted: 'restricted()', query: 'query()', contradiction: 'contradiction()' };

export class Clause {
  constructor(id, head, heads, body, forward, line, captures = null) {
    this.id = id;
    this.head = head;
    // Only a forward rule can have several heads, so only it stores them.
    this.heads = heads;
    this.body = body;
    this.forward = forward;
    this.line = line;
    this.captures = captures;
    this.parentId = null;
    this.origin = null; // of a clause cases.js adds: the clause it is made from, or 0
    this.restricted = false;
    this.guard = null;
    this.statedBody = body;
    this.prefixLength = 0;
    this.localBody = body;
    this.templates = [];
    this.scopeIds = [];
    this.extraTerms = [];
    this.renaming = null; // how to rename it apart, worked out once it is used often
    this.citation = null; // clause(Id), cited by the facts it derives, made once it derives one
    this.uses = 0;
    this.witnessed = null;
  }

  // The names of the variables only the conclusion mentions: a forward rule
  // gives each a Skolem witness per firing (LS-SPEC Section 8.2).
  get witnessNames() {
    if (this.witnessed === null) {
      const inBody = new Set();
      for (const goal of this.body) for (const name of variables(goal).keys()) inBody.add(name);
      for (const name of this.captures || []) inBody.add(name);
      this.witnessed = [...variables(this.head).keys()].filter((name) => !inBody.has(name));
    }
    return this.witnessed;
  }
}

// One clause as a program states it, before validation. kind is 'fact',
// 'backward', 'forward', 'restricted', 'query' or 'contradiction'; body is a
// list of goals. A source of kind 'tabled' states no clause: its head is
// tabled(Name, Arity), the relation whose calls are tabled.
export class Source {
  constructor(kind, head, body, line = null, file = null) {
    this.kind = kind;
    this.head = head;
    this.body = body;
    this.line = line;
    this.file = file;
  }
}

// The relation a tabled(Name, Arity) statement names, as its key.
function tabledKey(source) {
  const [name, arity] = source.head.args;
  if (source.head.args.length !== 2 || typeof name !== 'string' || typeof arity !== 'bigint' || arity < 0n) {
    throw new EyemindError(`line ${source.line}: tabled() names a relation by its name and arity, such as tabled('path', 2)`);
  }
  const tabledKey = `${name}/${arity}`;
  if (RESERVED_KEYS.has(tabledKey) || PRIMITIVE_KEYS.has(tabledKey) || CONTROL_KEYS.has(tabledKey) || tabledKey === 'true/0' || tabledKey === 'false/0') {
    throw new EyemindError(`line ${source.line}: ${tabledKey} is a primitive, a control or a reserved relation, which cannot be tabled`);
  }
  return tabledKey;
}

// The keys of the names and arities met so far, so that heads sharing a
// name and arity share one key string instead of each making its own.
class KeyCache {
  constructor() {
    this.byName = new Map();
  }

  of(item) {
    if (typeof item === 'string') return key(item);
    let byArity = this.byName.get(item.name);
    if (byArity === undefined) this.byName.set(item.name, byArity = []);
    const arity = item.args.length;
    return byArity[arity] ?? (byArity[arity] = key(item));
  }
}

function pushGoals(goal, out) {
  if (goal instanceof Struct && goal.name === 'and' && goal.args.length === 2) {
    out.push(...flattenConjunction(goal));
  } else {
    out.push(goal);
  }
}

// options: without leaves out the clause with that number, counting from 1.
// The other clauses keep their numbers, and so the Skolem terms their rules
// make, so leaving a clause out changes nothing else.
export class Program {
  constructor(sources, without = null) {
    this.sources = [...sources];
    // (Clause, Message) => Message with the place in the document, if known.
    this.locate = null;
    // Tabled relations are declared, not stated as clauses, so they take no
    // clause number.
    const declared = this.sources.filter((source) => source.kind === 'tabled');
    this.tabled = new Set(declared.map(tabledKey));
    const stated = declared.length ? this.sources.filter((source) => source.kind !== 'tabled') : this.sources;
    const expanded = expandTemplates(expandCases(stated));
    this.hasTemplates = expanded.some((source) => source.parentId !== undefined);
    this.maxClauseId = expanded.length;
    this.hasCases = expanded.some((source) => source.origin === 0);
    this.clauses = [];
    this.byId = new Map();
    this.groups = new Map();
    this.forward = [];
    this.derivedKeys = new Set();
    let stratifying = false;
    // Most heads of a program share a few names and arities: their keys are
    // made once, and a key once allowed as a head is not checked again.
    const keys = new KeyCache();
    const allowed = new Set();
    const count = expanded.length;
    for (let index = 0; index < count; index++) {
      const source = expanded[index];
      const ordinal = index + 1;
      // A rule about cases is left out with the clause made from it.
      if (ordinal === without || (without !== null && source.origin === without)) continue;
      const forward = Object.hasOwn(FORWARD_KINDS, source.kind);
      const body = [];
      for (const goal of source.body) pushGoals(goal, body);
      if (forward && !body.length) {
        throw new EyemindError(`line ${source.line}: ${FORWARD_KINDS[source.kind]} needs at least one goal`);
      }
      if (source.kind === 'fact' && body.length) throw new EyemindError(`line ${source.line}: a fact has no body`);
      const heads = forward ? flattenConjunction(source.head) : [source.head];
      if ((source.kind === 'forward' || source.kind === 'restricted') && heads.some((item) => item === 'true' || item === 'false')) {
        // query() and contradiction() state these, and say so.
        throw new EyemindError(`line ${source.line}: ${source.kind === 'forward' ? 'implies' : 'restricted'}() cannot conclude 'true' or 'false'; ` +
                              'write query(Premise) or contradiction(Premise)');
      }
      for (const goal of body) {
        // A statement checks this as it runs; a program built from its
        // clauses directly is checked here, so no search meets a number.
        if (!isCallable(goal) && !(goal instanceof Var)) {
          throw new EyemindError(`line ${source.line}: a goal must be an atom, a compound term or a variable, not a number`);
        }
        if (!stratifying && mayNeedStratifying(goal)) stratifying = true;
      }
      let headKey = null;
      const templatePositions = new Set((source.templates || []).map((item) => item.position));
      for (const [position, item] of heads.entries()) {
        if (templatePositions.has(position)) continue;
        if (!isCallable(item)) throw new EyemindError(`line ${source.line}: a head must be an atom or a compound term`);
        // A list goal is a conjunction, so a clause with a list head could never be called.
        if (item === EMPTY || isTerm(item, '.', 2)) {
          throw new EyemindError(`line ${source.line}: a head cannot be a list; name the relation, such as items(${write(item)})`);
        }
        const itemKey = keys.of(item);
        headKey = itemKey;
        if (allowed.has(itemKey)) continue;
        if (RESERVED_KEYS.has(itemKey) ||
            ((PRIMITIVE_KEYS.has(itemKey) || CONTROL_KEYS.has(itemKey)) &&
             !(forward && (item === 'true' || item === 'false')))) {
          throw new EyemindError(`line ${source.line}: unsupported or reserved head ${itemKey}`);
        }
        allowed.add(itemKey);
      }
      const stated = body.length;
      const guard = source.kind === 'restricted' ? restriction(ordinal, source.head, heads, body) : null;
      if (guard !== null) body.push(guard);
      const clause = new Clause(ordinal, source.head, forward ? heads : null, body, forward, source.line, source.captures ?? null);
      clause.guard = guard;
      clause.statedBody = guard === null ? body : body.slice(0, stated);
      clause.parentId = source.parentId ?? null;
      clause.origin = source.origin ?? null;
      // An expectation runs when nothing else can, so a contradiction comes first.
      clause.last = source.last === true;
      // A restricted rule does not fire where its conclusion already holds.
      clause.restricted = source.kind === 'restricted';
      clause.prefixLength = source.prefixLength ?? 0;
      clause.localBody = clause.prefixLength ? body.slice(clause.prefixLength) : body;
      clause.templates = source.templates || [];
      clause.originalHead = source.originalHead ?? source.head;
      clause.plainHeads = templatePositions.size ? heads.filter((_, position) => !templatePositions.has(position)) : heads;
      for (let parent = clause.parentId; parent !== null;) {
        clause.scopeIds.unshift(parent);
        clause.extraTerms.unshift(expanded[parent - 1].head);
        parent = expanded[parent - 1].parentId ?? null;
      }
      this.clauses.push(clause);
      this.byId.set(ordinal, clause);
      if (forward) {
        this.forward.push(clause);
        for (const head of clause.plainHeads) {
          if (head !== 'true' && head !== 'false') this.derivedKeys.add(keys.of(head));
        }
      } else {
        // A backward clause or fact has the one head whose key was just made.
        const group = this.groups.get(headKey);
        if (group === undefined) this.groups.set(headKey, [clause]);
        else group.push(clause);
      }
    }
    // A group's argument index is made the first time a goal asks for its
    // clauses: many groups of a large program are never asked for, and a
    // program made to leave one clause out is often run only briefly.
    this.indexes = new Map();
    this.inspectionEnabled = this.clauses.some((clause) => clause.body.some(hasInspection));
    this.inspectionCatalogue = null;
    // The checker looks for source facts only when a rule also concludes
    // their relation. Keep identity keys for those facts alone.
    this.groundFactKeys = new Set();
    for (const fact of this.sourceFactsForDerived()) this.groundFactKeys.add(identity(fact));
    this.strata = stratify(this.clauses, stratifying);
    // Chain strata run layer by layer, a lower layer again after each change.
    this.layered = this.strata.layered === true;
  }

  *sourceFactsForDerived() {
    for (const goalKey of this.derivedKeys) {
      for (const clause of this.groups.get(goalKey) || []) {
        if (!clause.body.length && isGround(clause.head)) yield clause.head;
      }
    }
  }

  // This program with more ground facts after its clauses, sharing its
  // rules and strata: a fact changes no stratum. Programs specialized for
  // RDF Messages (specialize.js) get each message's facts this way.
  withFacts(facts) {
    const program = Object.assign(Object.create(Program.prototype), this);
    program.sources = [...this.sources];
    program.clauses = [...this.clauses];
    program.byId = new Map(this.byId);
    program.groups = new Map(this.groups);
    program.indexes = new Map(this.indexes);
    program.groundFactKeys = new Set(this.groundFactKeys);
    for (const fact of facts) {
      if (!isGroundFact(fact)) throw new EyemindError(`${write(fact)} is not a ground fact`);
      const source = new Source('fact', fact, []);
      const clause = new Clause(++program.maxClauseId, fact, null, [], false, null);
      clause.originalHead = fact;
      clause.plainHeads = [fact];
      program.sources.push(source);
      program.clauses.push(clause);
      program.byId.set(clause.id, clause);
      const factKey = key(fact);
      // Copy a shared group once, even when a whole message consists of
      // facts of that relation. Its old index belongs to the base program.
      let group = program.groups.get(factKey);
      if (group === this.groups.get(factKey)) {
        group = group ? group.slice() : [];
        program.groups.set(factKey, group);
        program.indexes.delete(factKey);
      }
      group.push(clause);
      if (program.derivedKeys.has(factKey)) program.groundFactKeys.add(identity(fact));
    }
    return program;
  }

  // Restricted rules in the order they run: one whose heads can satisfy
  // another's, its witnesses free, before that one, and otherwise, as on a
  // cycle of such rules, in clause order (LS-SPEC Section 8.2).
  restraining(rules) {
    if (rules.length < 2) return rules;
    const before = new Map(rules.map((rule) => [rule.id, new Set()]));
    for (const first of rules) {
      for (const second of rules) {
        if (first !== second && restrains(first, second)) before.get(second.id).add(first.id);
      }
    }
    const order = [];
    const placed = new Set();
    while (order.length < rules.length) {
      const ready = rules.find((rule) => !placed.has(rule.id) && [...before.get(rule.id)].every((id) => placed.has(id)))
        ?? rules.find((rule) => !placed.has(rule.id));
      order.push(ready);
      placed.add(ready.id);
    }
    return order;
  }

  prepareInspections() {
    if (this.inspectionCatalogue !== null) return;
    this.inspectionCatalogue = new Map([['implies/2', []], ['implied_by/2', []]]);
    this.inspectionSources = new Map();
    for (const clause of this.clauses) {
      const source = this.sources[clause.id - 1];
      if (!source || !['forward', 'backward'].includes(source.kind) ||
          containsTemplate(source.head) || source.body.some(hasInspection)) continue;
      const term = inspectionTerm(clause);
      const entry = { id: clause.id, term };
      this.inspectionCatalogue.get(key(term)).push(entry);
      this.inspectionSources.set(clause.id, entry);
    }
  }

  get inspections() {
    this.prepareInspections();
    return this.inspectionCatalogue;
  }

  get inspectedById() {
    this.prepareInspections();
    return this.inspectionSources;
  }

  candidates(goal, env, goalKey) {
    const clauses = this.groups.get(goalKey);
    if (clauses === undefined) return [];
    let positions = this.indexes.get(goalKey);
    if (positions === undefined) {
      positions = positionIndexes(clauses, (clause) => clause.head, keyArity(goalKey));
      this.indexes.set(goalKey, positions);
    }
    if (!positions.length) return clauses;
    let chosen = null;
    let matches = null;
    let count = clauses.length;
    const args = goal.args;
    for (let position = 0; position < positions.length; position++) {
      const index = positions[position];
      if (index === null) continue;
      const argument = indexKey(args[position], env);
      if (argument === undefined) continue;
      const bucket = bucketEntries(index[0].get(argument));
      const size = bucket.length + index[1].length;
      if (size < count) {
        chosen = index;
        matches = bucket;
        count = size;
      }
    }
    if (chosen === null) return clauses;
    if (!chosen[1].length) return matches;
    // Both buckets retain source order. Merge them without sorting on every
    // call, including clauses with variable or structured heads.
    const other = chosen[1];
    const merged = [];
    let i = 0;
    let j = 0;
    while (i < matches.length && j < other.length) {
      merged.push(matches[i].id < other[j].id ? matches[i++] : other[j++]);
    }
    while (i < matches.length) merged.push(matches[i++]);
    while (j < other.length) merged.push(other[j++]);
    return merged;
  }
}

// An index per argument position where enough entries carry an index key:
// an atom, a number or a small ground compound (indexKey). Each index is
// [keyed, other]: a map from key to the entries with that key there, and the
// entries with anything else there. Map keys keep integers and floats
// distinct while equating signed zeros, just as unification does. A value with one entry maps to the entry itself, and one
// with more to a Bucket of them: most values of a large program head a single
// clause, and an array for each would only be more for memory to keep.
export function positionIndexes(entries, headOf, arity) {
  const counts = new Array(arity).fill(0);
  if (arity) {
    for (let i = 0; i < entries.length; i++) {
      const args = headOf(entries[i]).args;
      for (let position = 0; position < arity; position++) if (indexKey(args[position]) !== undefined) counts[position]++;
    }
  }
  const positions = counts.map((count) => (count * 2 < entries.length ? null : [new Map(), []]));
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const args = headOf(entry).args;
    for (let position = 0; position < arity; position++) {
      const index = positions[position];
      if (index === null) continue;
      const argument = indexKey(args[position]);
      if (argument === undefined) {
        index[1].push(entry);
        continue;
      }
      const found = index[0].get(argument);
      if (found === undefined) index[0].set(argument, entry);
      else if (found instanceof Bucket) found.entries.push(entry);
      else index[0].set(argument, new Bucket([found, entry]));
    }
  }
  return positions;
}

class Bucket {
  constructor(entries) {
    this.entries = entries;
  }
}

const NO_ENTRIES = Object.freeze([]);

// The entries a positionIndexes map gives for a value, as a list.
export function bucketEntries(found) {
  if (found === undefined) return NO_ENTRIES;
  return found instanceof Bucket ? found.entries : [found];
}

// Closed dependencies arise from absence and collection.
function dependencies(goal, closed = false, out = []) {
  const inner = subgoals(goal);
  if (inner !== null) {
    const inside = closed || isTerm(goal, 'not', 1) || isCollection(goal);
    for (const part of inner) dependencies(part, inside, out);
  } else if (goal instanceof Var || (isCallable(goal) && !PRIMITIVE_KEYS.has(key(goal)))) {
    out.push([goal, closed]);
  }
  return out;
}

// The guard of a restricted rule with witnesses, or null:
// not([Heads', not_unify(Witnesses', Skolems)]), where Heads' are its heads
// with each witness an anonymous variable of the guard and Skolems the terms
// a firing gives them (LS-SPEC Section 8.2). It holds when nothing but the
// firing's own witnesses satisfies the heads: before the firing, when no
// known values do; after it, when the witnesses are needed.
function restriction(ordinal, head, heads, body) {
  const inBody = new Set();
  for (const goal of body) for (const name of variables(goal).keys()) inBody.add(name);
  const all = variables(head);
  const witnesses = [...all.values()].filter((variable) => !inBody.has(variable.name));
  if (!witnesses.length) return null;
  const used = new Set(all.keys());
  for (const name of inBody) used.add(name);
  let next = 0;
  const anonymous = new Map(witnesses.map((variable) => {
    while (used.has(`_${next}`)) next++;
    used.add(`_${next}`);
    return [variable.name, new Var(`_${next}`)];
  }));
  const rename = (term) => (term instanceof Var ? anonymous.get(term.name) ?? term
    : term instanceof Struct ? new Struct(term.name, term.args.map(rename)) : term);
  const frontier = listFromItems([...all.values()].filter((variable) => !anonymous.has(variable.name)));
  const skolems = witnesses.map((variable) => new Struct('skolem', [BigInt(ordinal), variable.name, frontier]));
  const other = new Struct('not_unify', [listFromItems([...anonymous.values()]), listFromItems(skolems)]);
  return new Struct('not', [conjunction([...heads.map(rename), other])]);
}

// Whether firing a restricted rule can satisfy another's heads: a head of
// the first matches a head of the second that holds a witness, and the
// first's heads also match every other head of the second sharing that
// witness.
function restrains(first, second) {
  const witnesses = new Set(second.witnessNames.map((name) => `${name}#restrained`));
  const targets = flattenConjunction(freshTerm(conjunction(second.plainHeads), 'restrained'));
  const own = flattenConjunction(freshTerm(conjunction(first.plainHeads), 'restraining'));
  const witnessesOf = (term) => [...variables(term).keys()].filter((name) => witnesses.has(name));
  const matchAll = (goals, env) => {
    if (!goals.length) return true;
    for (const head of own) {
      const mark = env.mark();
      if (unify(head, goals[0], env) && matchAll(goals.slice(1), env)) return true;
      env.undo(mark);
    }
    return false;
  };
  for (const target of targets) {
    const shared = witnessesOf(target);
    if (!shared.length) continue;
    const piece = targets.filter((other) => witnessesOf(other).some((name) => shared.includes(name)));
    if (matchAll(piece, new Env())) return true;
  }
  return false;
}

// Whether a goal could contribute a closed dependency or a dynamic call.
function mayNeedStratifying(goal) {
  if (goal instanceof Var || isTerm(goal, 'not', 1) || isCollection(goal)) return true;
  const inner = subgoals(goal);
  return inner !== null && inner.some(mayNeedStratifying);
}

function headIndex(clauses) {
  const index = new Map();
  for (const clause of clauses) {
    for (const head of clause.plainHeads) {
      const headKey = key(head);
      let entry = index.get(headKey);
      if (entry === undefined) {
        entry = { pairs: [], arity: keyArity(headKey), positions: null };
        index.set(headKey, entry);
      }
      entry.pairs.push([clause, head]);
    }
  }
  for (const entry of index.values()) entry.positions = positionIndexes(entry.pairs, (pair) => pair[1], entry.arity);
  return index;
}

function headCandidates(entry, goal) {
  if (entry === undefined) return [];
  let chosen = entry.pairs;
  entry.positions.forEach((bucket, position) => {
    const argument = goal instanceof Struct ? indexKey(goal.args[position]) : undefined;
    if (bucket === null || argument === undefined) return;
    const matched = bucketEntries(bucket[0].get(argument));
    if (matched.length + bucket[1].length < chosen.length) chosen = [...matched, ...bucket[1]];
  });
  return chosen;
}

// Ranks per clause id; an absent rank is stratum 0. Stratification matches
// whole terms, not just predicate names, so two relations sharing a name can
// sit in different strata. Closed dependency cycles are rejected, as are
// dynamic calls reachable from forward rules.
function stratify(clauses, stratifying) {
  if (!stratifying) return new Map();
  const ranks = new Map(clauses.map((clause) => [clause.id, 0]));
  const edges = [];
  const outgoing = new Map();
  const dynamic = new Set();
  const index = headIndex(clauses);
  const everyHead = [];
  for (const clause of clauses) for (const head of clause.plainHeads) everyHead.push([clause, head]);
  // Each head renamed once, however many goals it is compared with.
  const renamed = new Map();
  const env = new Env();
  for (const clause of clauses) {
    if (clause.parentId !== null && ranks.has(clause.parentId)) {
      const edge = [clause.id, clause.parentId, false];
      edges.push(edge);
      outgoing.set(clause.id, [edge]);
    }
    for (const goal of clause.localBody) {
      // A restricted rule's guard reads its heads once the rules deriving
      // them have run: it depends on them as on a premise.
      for (const [depGoal, inside] of dependencies(goal)) {
        const closed = inside && goal !== clause.guard;
        const named = !(depGoal instanceof Var);
        if (!named) dynamic.add(clause.id);
        const candidates = named ? headCandidates(index.get(key(depGoal)), depGoal) : everyHead;
        // A source fact depends on nothing, so its rank stays 0: one matching
        // fact ranks the goal as all of them would.
        let factMatched = false;
        const wanted = candidates.length ? freshTerm(depGoal, 'dependency') : null;
        for (const [candidateClause, head] of candidates) {
          const fact = !candidateClause.forward && !candidateClause.body.length && candidateClause.parentId === null;
          if (fact && factMatched) continue;
          let fresh = renamed.get(head);
          if (fresh === undefined) renamed.set(head, (fresh = freshTerm(head, 'head')));
          const mark = env.mark();
          const matches = unify(wanted, fresh, env);
          env.undo(mark);
          if (matches) {
            if (fact) factMatched = true;
            const edge = [clause.id, candidateClause.id, closed];
            edges.push(edge);
            if (!outgoing.has(clause.id)) outgoing.set(clause.id, []);
            outgoing.get(clause.id).push(edge);
          }
        }
      }
    }
  }
  const reachable = new Set();
  const pending = clauses.filter((clause) => clause.forward).map((clause) => clause.id);
  while (pending.length) {
    const clauseId = pending.pop();
    if (reachable.has(clauseId)) continue;
    reachable.add(clauseId);
    if (dynamic.has(clauseId)) throw new EyemindError('forward dependencies require statically named calls');
    for (const edge of outgoing.get(clauseId) || []) pending.push(edge[1]);
  }
  for (let round = 0; round <= ranks.size; round++) {
    let changed = false;
    for (const [headId, targetId, closed] of edges) {
      const rank = (ranks.get(targetId) || 0) + (closed ? 1 : 0);
      if (rank > ranks.get(headId)) {
        ranks.set(headId, rank);
        changed = true;
      }
    }
    if (!changed) return ranks;
  }
  // A program classic stratification rejects may still be chain-stratified.
  const chained = chainStrata(clauses);
  if (chained === null) throw new EyemindError('unstratified negation or collection dependency');
  chained.layered = true;
  return chained;
}
