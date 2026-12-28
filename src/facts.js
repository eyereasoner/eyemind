// A run's derived facts in publication order and the indexes for looking
// them up. Source facts are tried separately, in clause order.
import { variant } from './common.js';
import { TermIds, identity, indexKey, key } from './terms.js';

const NO_NODES = Object.freeze([]);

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

// Add a fact number to an index bucket: a single number, then an array of them.
function addToBucket(index, key, number) {
  const bucket = index.get(key);
  if (bucket === undefined) index.set(key, number);
  else if (typeof bucket === 'number') index.set(key, [bucket, number]);
  else bucket.push(number);
}

// Each index covers a prefix of the facts in derivation order. A lookup
// extends just the index it needs, by the facts added since its last use.
// A pair index groups by the first argument and then by its neighbour.
function factBucket(indexes, facts, position, first, second) {
  const index = indexes[position] ??= { buckets: new Map(), length: 0 };
  const { buckets } = index;
  for (let i = index.length; i < facts.length; i++) {
    const args = facts[i].goal.args;
    const value = indexKey(args[position]);
    if (value === undefined) continue;
    if (second === undefined) {
      addToBucket(buckets, value, i);
    } else {
      const next = indexKey(args[position + 1]);
      if (next === undefined) continue;
      let inner = buckets.get(value);
      if (inner === undefined) buckets.set(value, inner = new Map());
      addToBucket(inner, next, i);
    }
  }
  index.length = facts.length;
  const found = buckets.get(first);
  const bucket = second === undefined ? found : found?.get(second);
  return typeof bucket === 'number' ? [bucket] : bucket ?? NO_NODES;
}

export class Facts {
  constructor(program) {
    this.groups = new Map();
    this.indexes = new Map();
    this.ids = new TermIds();
    // Each ground fact's position within its relation, by its number: 0 for
    // a term that is no fact, 1 for a source fact, which prevents a duplicate
    // but has no derived position, and otherwise the position plus 2.
    this.positions = new Int32Array(1024);
    // The identities of facts that have no number.
    this.unnumbered = new Set();
    for (const fact of program.sourceFactsForDerived()) this.place(this.id(fact), -1);
    this.genericKeys = new Set();
    this.genericPredicates = new Set();
  }

  get(goalKey) {
    return this.groups.get(goalKey) ?? NO_NODES;
  }

  has(id) {
    return typeof id === 'number' ? this.positions[id] > 0 : this.unnumbered.has(id);
  }

  place(id, position) {
    if (typeof id !== 'number') {
      this.unnumbered.add(id);
      return;
    }
    if (id >= this.positions.length) {
      const larger = new Int32Array(Math.max(this.positions.length * 2, this.ids.count));
      larger.set(this.positions);
      this.positions = larger;
    }
    this.positions[id] = position + 2;
  }

  id(term) {
    const number = this.ids.of(term);
    return number < 0 ? identity(term) : number;
  }

  // Inspection patterns are distinct up to renaming. A relation with
  // even one such pattern must try it alongside its ground facts.
  add(node) {
    const goalKey = key(node.goal);
    let facts = this.groups.get(goalKey);
    if (node.generic) {
      const pattern = variant(node.goal);
      if (this.genericKeys.has(pattern)) return false;
      this.genericKeys.add(pattern);
      this.genericPredicates.add(goalKey);
    } else {
      const id = this.id(node.goal);
      if (this.has(id)) return false;
      this.place(id, facts?.length ?? 0);
    }
    if (facts === undefined) this.groups.set(goalKey, facts = []);
    facts.push(node);
    return true;
  }

  // A window counts all derived facts. An index counts just the candidates
  // in that order. Convert both bounds together for every kind of search.
  range(goal, env, goalKey, window = null) {
    const facts = this.get(goalKey);
    const order = this.order(goal, env, goalKey);
    let start = window?.[0] ?? 0;
    let stop = window?.[1] ?? facts.length;
    if (order !== null) {
      start = start === 0 ? 0 : bisectLeft(order, start);
      stop = stop === facts.length ? order.length : bisectLeft(order, stop);
    }
    return { facts, order, start, stop };
  }

  // The indexes of the derived facts a goal could match, in order, when an
  // argument of the goal narrows them down; null to try them all.
  order(goal, env, goalKey) {
    const facts = this.groups.get(goalKey);
    if (!facts || !goal.args || this.genericPredicates.has(goalKey)) return null;
    const keys = goal.args.map((arg) => indexKey(arg, env));
    // When every argument has a key, the call is ground. Its term number
    // identifies the one possible derived fact, except when signed zeros
    // could unify. Keep the usual filters for the rule's unbound window
    // probe (env === null), which decides when to count a search.
    if (env !== null && keys.every((value) => value !== undefined) && !this.ids.hasFloatZero) {
      const position = this.positions[this.ids.find(goal, env)];
      return position > 1 ? [position - 2] : NO_NODES;
    }
    let indexes = this.indexes.get(goalKey);
    if (indexes === undefined) {
      indexes = { singles: [], pairs: [] };
      this.indexes.set(goalKey, indexes);
    }
    let best = null;
    let size = facts.length;
    const consider = (bucket) => {
      if (bucket.length < size) {
        best = bucket;
        size = bucket.length;
      }
    };
    for (let position = 0; position < keys.length && size; position++) {
      if (keys[position] !== undefined) consider(factBucket(indexes.singles, facts, position, keys[position]));
    }
    // A common subject and a common property can still make a rare pair.
    for (let position = 0; position + 1 < keys.length && size; position++) {
      const first = keys[position], second = keys[position + 1];
      if (first !== undefined && second !== undefined) consider(factBucket(indexes.pairs, facts, position, first, second));
    }
    return best;
  }
}
