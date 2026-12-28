// Finite-tree terms, substitutions, unification and the standard order.
//
// A term is one of
//   - a string: an atom ('socrates'; '[]' is the empty list),
//   - a bigint: an integer, of unbounded size,
//   - a number: a float, an IEEE-754 double,
//   - a Var: a logical variable, identified by its name,
//   - a Struct: a compound term, a name with an array of argument terms.
// A list is built from Struct('.', [Head, Tail]) cells ending in '[]'.
// Terms never change once built.

export const EMPTY = '[]';

export class EyemindError extends Error {
  constructor(message) {
    super(message);
    this.name = 'EyemindError';
  }
}

// A variable is known by its name: two Var objects with one name are one
// variable. A variable the engine makes in renaming a clause apart is fresh:
// its name carries a serial no other variable of the run has, so it is the
// only object with that name, and the first Env to bind it keeps its binding
// on the object itself (owner and value) rather than in a map by name.
// owner is undefined for a variable that is not fresh, null for a fresh one
// not bound yet.
export class Var {
  constructor(name, fresh = false) {
    this.name = name;
    this.owner = fresh ? null : undefined;
    this.value = undefined;
  }

  // Lets [H, ...T] write an open list: spreading a variable yields its tail.
  *[Symbol.iterator]() {
    yield new Tail(this);
  }
}

const UNKNOWN = -1, GROUND = -2;
// The most subterms a search remembers in order to mark them.
const MARKED = 1 << 22;

export class Struct {
  constructor(name, args) {
    this.name = name;
    this.args = args;
    // The number the TermIds numbering gave this term, which never changes.
    // Without one, GROUND says the term is known to hold no variable. Either
    // way it need not be searched for one again: only UNKNOWN terms are.
    this.numbering = null;
    this.number = UNKNOWN;
  }

  *[Symbol.iterator]() {
    yield new Tail(this);
  }
}

// The rest of an open list: [H, ...T] spreads T, which yields one Tail.
export class Tail {
  constructor(term) {
    this.term = term;
  }
}

export const isInt = (term) => typeof term === 'bigint';
export const isCallable = (term) => typeof term === 'string' || term instanceof Struct;

// 0, 1, 2 or 3: the rank of a term's kind in the standard order.
function kindRank(term) {
  if (term instanceof Var) return 0;
  const type = typeof term;
  if (type === 'bigint' || type === 'number') return 1;
  if (type === 'string') return 2;
  return 3;
}

export function nonfinite(value, where = '') {
  return new EyemindError(`${where}a float term must be finite, not ${value}`);
}

export function listFromItems(items, tail = EMPTY) {
  let result = tail;
  for (let i = items.length - 1; i >= 0; i--) result = new Struct('.', [items[i], result]);
  return result;
}

// The items of a proper list, or null for any other term.
export function properListItems(term, env = UNBOUND) {
  const items = [];
  let cursor = deref(term, env);
  while (cursor instanceof Struct && cursor.name === '.' && cursor.args.length === 2) {
    items.push(cursor.args[0]);
    cursor = deref(cursor.args[1], env);
  }
  return cursor === EMPTY ? items : null;
}

// The keys made so far, by arity and name. One string per relation keeps its
// hash, so the maps keyed by it need not hash a new string at every lookup.
const KEYS = [];
const MAX_KEYS = 10000;

// The name/arity of a callable term, as a string usable as a map key.
export function key(term) {
  if (typeof term === 'string') return `${term}/0`;
  const arity = term.args.length;
  const names = KEYS[arity] ??= new Map();
  let known = names.get(term.name);
  if (known === undefined) {
    known = `${term.name}/${arity}`;
    if (names.size < MAX_KEYS) names.set(term.name, known);
  }
  return known;
}

export function keyName(goalKey) {
  return goalKey.slice(0, goalKey.lastIndexOf('/'));
}

export function keyArity(goalKey) {
  return Number(goalKey.slice(goalKey.lastIndexOf('/') + 1));
}

export function isTerm(term, name, arity) {
  if (typeof term === 'string') return arity === 0 && term === name;
  return term instanceof Struct && term.name === name && term.args.length === arity;
}

export function flattenConjunction(goal) {
  const out = [];
  const stack = [goal];
  while (stack.length) {
    const current = stack.pop();
    if (current instanceof Struct && current.name === 'and' && current.args.length === 2) {
      stack.push(current.args[1]);
      stack.push(current.args[0]);
    } else {
      out.push(current);
    }
  }
  return out;
}

// Goals joined left to right: [g1, g2, g3] is and(and(g1, g2), g3).
export function conjunction(items) {
  if (!items.length) return 'true';
  let result = items[0];
  for (let i = 1; i < items.length; i++) result = new Struct('and', [result, items[i]]);
  return result;
}

// One substitution per search, with an undo trail. Backtracking restores the
// bindings a failed branch made instead of copying the whole map for every
// alternative. A fresh variable this Env owns keeps its binding on the object;
// every other variable is bound by name in the map. The trail records each
// variable object or name with the value it had, so rebinding, which path
// compression in deref does, undoes correctly.
export class Env {
  constructor() {
    this.bindings = new Map();
    this.trail = [];
  }

  mark() {
    return this.trail.length;
  }

  isEmpty() {
    return this.trail.length === 0;
  }

  undo(mark) {
    const { trail, bindings } = this;
    while (trail.length > mark) {
      const previous = trail.pop();
      const target = trail.pop();
      if (typeof target !== 'string') {
        target.value = previous;
      } else if (previous === undefined) {
        bindings.delete(target);
      } else {
        bindings.set(target, previous);
      }
    }
  }

  // The value bound to a variable, or undefined. A fresh variable no Env
  // has bound yet is unbound everywhere: binding it would have claimed it.
  lookup(variable) {
    const owner = variable.owner;
    if (owner === this) return variable.value;
    return owner === null ? undefined : this.bindings.get(variable.name);
  }

  bind(variable, value) {
    const owner = variable.owner;
    if (owner === this || owner === null) {
      variable.owner = this;
      this.trail.push(variable, variable.value);
      variable.value = value;
    } else {
      // Not fresh, or fresh but owned by another Env: its name is its key.
      const name = variable.name;
      this.trail.push(name, this.bindings.get(name));
      this.bindings.set(name, value);
    }
  }
}

// No bindings, for reading terms as they stand.
const UNBOUND = new Env();

export function deref(term, env) {
  if (!(term instanceof Var)) return term;
  let value = env.lookup(term);
  if (value === undefined) return term;
  if (!(value instanceof Var)) return value;
  // Resolving a chain of variable-to-variable bindings records where the
  // whole chain ended, so a variable threaded through N resolution steps is
  // not re-walked on every dereference.
  // The last variable walked is already bound to the end of the chain, so
  // only the ones before it are rebound; a variable bound to an unbound one
  // needs no rebinding, and leaves nothing on the trail.
  const chain = [term];
  while (value instanceof Var) {
    const following = env.lookup(value);
    if (following === undefined) break;
    chain.push(value);
    value = following;
  }
  for (let i = 0; i < chain.length - 1; i++) env.bind(chain[i], value);
  return value;
}

function occurs(name, term, env) {
  if (term.number !== UNKNOWN) return false;
  const pending = [term];
  // The compounds met, until a variable shows that the term is not ground.
  let met = [];
  while (pending.length) {
    let item = pending.pop();
    if (item instanceof Var) {
      met = null;
      item = deref(item, env);
      if (item instanceof Var) {
        if (item.name === name) return true;
        continue;
      }
    }
    if (item instanceof Struct && item.number === UNKNOWN) {
      if (met !== null && met.push(item) > MARKED) met = null;
      const args = item.args;
      for (let i = 0; i < args.length; i++) pending.push(args[i]);
    }
  }
  if (met !== null) for (const item of met) item.number = GROUND;
  return false;
}

// Atoms, integers and floats are equal when they are of the same kind and
// value: 7n and 7 stay distinct.
function sameConstant(a, b) {
  return typeof a === typeof b && a === b;
}

// Unify on finite trees: the occurs check always applies.
export function unify(left, right, env) {
  const pending = [left, right];
  while (pending.length) {
    let b = pending.pop();
    let a = pending.pop();
    if (b instanceof Var) b = deref(b, env);
    if (a instanceof Var) a = deref(a, env);
    if (a === b) continue;
    if (a instanceof Var) {
      if (b instanceof Var && a.name === b.name) continue;
      if (b instanceof Struct && occurs(a.name, b, env)) return false;
      env.bind(a, b);
    } else if (b instanceof Var) {
      if (a instanceof Struct && occurs(b.name, a, env)) return false;
      env.bind(b, a);
    } else if (a instanceof Struct) {
      if (!(b instanceof Struct) || a.name !== b.name || a.args.length !== b.args.length) return false;
      const argsA = a.args;
      const argsB = b.args;
      for (let i = argsA.length - 1; i >= 0; i--) {
        const argA = argsA[i];
        const argB = argsB[i];
        if (argA === argB) continue;
        if (!(argA instanceof Var) && !(argA instanceof Struct) && !(argB instanceof Var)) {
          if (!sameConstant(argA, argB)) return false;
          continue;
        }
        pending.push(argA, argB);
      }
    } else if (b instanceof Struct || !sameConstant(a, b)) {
      return false;
    }
  }
  return true;
}

// Unify a term with a ground one, such as a fact. No variable can occur in a
// ground term, so this skips the occurs check, and every binding it makes
// is to a part of the ground term.
export function match(term, ground, env) {
  const pending = [term, ground];
  while (pending.length) {
    const b = pending.pop();
    let a = pending.pop();
    if (a instanceof Var) a = deref(a, env);
    if (a === b) continue;
    if (a instanceof Var) {
      env.bind(a, b);
    } else if (a instanceof Struct) {
      if (!(b instanceof Struct) || a.name !== b.name || a.args.length !== b.args.length) return false;
      const argsA = a.args;
      const argsB = b.args;
      for (let i = argsA.length - 1; i >= 0; i--) {
        const argA = argsA[i];
        const argB = argsB[i];
        if (argA === argB) continue;
        if (!(argA instanceof Var) && !(argA instanceof Struct)) {
          if (!sameConstant(argA, argB)) return false;
          continue;
        }
        pending.push(argA, argB);
      }
    } else if (b instanceof Struct || !sameConstant(a, b)) {
      return false;
    }
  }
  return true;
}

// Rename a term's variables apart. A subterm without variables is shared.
// unique says no other variable of the run gets this suffix (see Var).
export function freshTerm(term, suffix, names = new Map(), unique = false) {
  return rename(term, suffix, names, unique, 0);
}

function freshVariable(term, suffix, names, unique) {
  let fresh = names.get(term.name);
  if (fresh === undefined) {
    fresh = new Var(`${term.name}#${suffix}`, unique);
    names.set(term.name, fresh);
  }
  return fresh;
}

function rename(term, suffix, names, unique, depth) {
  if (term instanceof Var) return freshVariable(term, suffix, names, unique);
  if (!(term instanceof Struct) || term.number !== UNKNOWN) return term;
  if (depth >= COPY_DEPTH) {
    return copyIteratively(term, null, (variable) => freshVariable(variable, suffix, names, unique));
  }
  const args = term.args;
  let copied = null;
  for (let index = 0; index < args.length; index++) {
    const arg = args[index];
    const copy = arg instanceof Var ? freshVariable(arg, suffix, names, unique)
      : arg instanceof Struct ? rename(arg, suffix, names, unique, depth + 1) : arg;
    if (copied === null) {
      if (copy === arg) continue;
      copied = args.slice(0, index);
    }
    copied.push(copy);
  }
  if (copied !== null) return new Struct(term.name, copied);
  // A sibling may have supplied names already. A caller can also map a
  // variable to itself, so an unchanged term alone does not prove groundness.
  if (!names.size || args.every(knownGround)) term.number = GROUND;
  return term;
}

export function knownGround(term) {
  return term instanceof Struct ? term.number !== UNKNOWN : !(term instanceof Var);
}

// Terms nested deeper than this are copied iteratively instead.
const COPY_DEPTH = 200;

// The term with every bound variable replaced by its value. A subterm that
// resolves to itself is not copied, and a value bound to a variable is copied
// once however often it is used, so shared subterms stay shared.
export function copyResolved(term, env) {
  if (term instanceof Struct && term.number !== UNKNOWN) return term;
  return copy(term, env, new Map(), 0);
}

function copy(term, env, memo, depth) {
  if (term instanceof Var) {
    const value = deref(term, env);
    if (!(value instanceof Struct)) return value;
    let copied = memo.get(value);
    if (copied === undefined) {
      copied = copy(value, env, memo, depth);
      memo.set(value, copied);
    }
    return copied;
  }
  if (!(term instanceof Struct)) return term;
  if (term.number !== UNKNOWN) return term;
  if (depth >= COPY_DEPTH) return copyIteratively(term, env, null, memo);
  const args = term.args;
  let copied = null;
  for (let position = 0; position < args.length; position++) {
    const arg = args[position];
    const value = arg instanceof Var || arg instanceof Struct ? copy(arg, env, memo, depth + 1) : arg;
    if (copied === null) {
      if (value === arg) continue;
      copied = args.slice(0, position);
    }
    copied.push(value);
  }
  return copied === null ? term : new Struct(term.name, copied);
}

// Visit children left to right, as the order of first appearances determines
// the order of the renaming. A binding can itself need substitution, whereas
// a replacement supplied by a renaming is already the final value.
function copyIteratively(root, env, replace, done = new Map()) {
  const stack = [{ node: root, index: 0, copied: null }];
  while (stack.length) {
    const frame = stack[stack.length - 1];
    const { node, index } = frame;
    if (index === node.args.length) {
      if (!frame.copied && node.args.every(knownGround)) node.number = GROUND;
      done.set(node, frame.copied ? new Struct(node.name, frame.copied) : node);
      stack.pop();
      continue;
    }
    const arg = node.args[index];
    let value = env ? deref(arg, env) : arg;
    if (value instanceof Struct && value.number === UNKNOWN) {
      if (!done.has(value)) {
        stack.push({ node: value, index: 0, copied: null });
        continue;
      }
      value = done.get(value);
    } else if (replace && value instanceof Var) {
      value = replace(value);
    }
    if (!frame.copied && value !== arg) frame.copied = node.args.slice(0, index);
    if (frame.copied) frame.copied.push(value);
    frame.index++;
  }
  return done.get(root);
}

// Whether a variable stands for a _ of a program or a document: _0, _1, ...
// in a clause, renamed apart or not, or one a reader made.
export function isAnonymous(variable) {
  const hash = variable.name.indexOf('#');
  const base = hash < 0 ? variable.name : variable.name.slice(0, hash);
  return base === '_' || (base.length > 1 && base[0] === '_' && /^[0-9]+$/.test(base.slice(1)));
}

// Whether every variable left in term, read through env, is anonymous.
export function isGroundButAnonymous(term, env) {
  return ground(term, env, true);
}

export function isGround(term, env = null) {
  return ground(term, env, false);
}

// Tracking shared nodes costs more than revisiting a few small compounds.
// Strict groundness needs the complete set to mark every ground subterm.
const TRACK_AFTER = 8;

// A binding or an anonymous variable can satisfy this check for one call.
// Only a term with no variables of its own stays ground after backtracking.
function ground(term, env, allowAnonymous) {
  const pending = [term];
  let seen = null, permanent = !allowAnonymous;
  let visited = 0;
  while (pending.length) {
    let item = pending.pop();
    if (item instanceof Var) {
      permanent = false;
      if (env !== null) item = deref(item, env);
      if (item instanceof Var) {
        if (allowAnonymous && isAnonymous(item)) continue;
        return false;
      }
    }
    if (item instanceof Struct && item.number === UNKNOWN) {
      if (!allowAnonymous || ++visited > TRACK_AFTER) {
        if (seen === null) seen = new Set();
        if (seen.has(item)) continue;
        seen.add(item);
      }
      for (const arg of item.args) pending.push(arg);
    }
  }
  if (permanent && seen !== null) for (const item of seen) item.number = GROUND;
  return true;
}

// Whether two terms are identical: what identity() keys alike, decided by
// walking both at once, so it allocates nothing and stops at the first
// difference. Bindings in env are followed. Integers and floats stay apart,
// and so do 0.0 and -0.0, as their texts do.
export function identical(left, right, env = null) {
  const pending = [left, right];
  while (pending.length) {
    let b = pending.pop();
    let a = pending.pop();
    if (env !== null) {
      if (a instanceof Var) a = deref(a, env);
      if (b instanceof Var) b = deref(b, env);
    }
    if (a === b && (typeof a !== 'number' || Object.is(a, b))) continue;
    if (a instanceof Struct) {
      if (!(b instanceof Struct) || a.name !== b.name || a.args.length !== b.args.length) return false;
      for (let i = 0; i < a.args.length; i++) pending.push(a.args[i], b.args[i]);
    } else if (a instanceof Var) {
      if (!(b instanceof Var) || a.name !== b.name) return false;
    } else {
      return false;
    }
  }
  return true;
}

// A key that two terms share exactly when their canonical texts are equal,
// cheaper to make than the text: the term's nodes in prefix order, each with
// a tag. Names and atoms carry their lengths so embedded separators cannot
// collide. Floats keep 0.0 and -0.0 apart as their texts do.
export function identity(term) {
  let out = '';
  const pending = [term];
  while (pending.length) {
    const item = pending.pop();
    if (item instanceof Struct) {
      out += `c${item.name.length}:${item.name}${item.args.length};`;
      for (let i = item.args.length - 1; i >= 0; i--) pending.push(item.args[i]);
    } else if (item instanceof Var) {
      out += `v${item.name.length}:${item.name}`;
    } else {
      out += constantKey(item);
    }
  }
  return out;
}

// An atom, integer or float within identity() and variant() keys.
export function constantKey(term) {
  if (typeof term === 'string') return `a${term.length}:${term}`;
  if (typeof term === 'bigint') return `i${term};`;
  return Object.is(term, -0) ? 'f-0;' : `f${term};`;
}

// Small integers for ground terms, so that two terms get one number exactly
// when identity() keys them alike: hash-consing. Atoms and numbers are kept
// in maps; a compound is a row of name, arity and argument numbers in typed
// arrays, found again through an open-addressing table of row numbers, so
// keying a fact builds no string and no object. Integers, floats, 0.0 and
// -0.0 stay apart. A term holding a variable has no number: -1.
export class TermIds {
  constructor() {
    this.count = 0;
    this.atoms = new Map();
    this.ints = new Map();
    this.floats = new Map();
    this.negativeZero = -1;
    // Rows of compounds, by number: name, arity and where their arguments
    // start in args. Atoms and numbers have rows too, left unused.
    this.names = new Int32Array(1024);
    this.arities = new Int32Array(1024);
    this.starts = new Int32Array(1024);
    this.args = new Int32Array(4096);
    this.used = 0;
    // The table holds number + 1 of each compound, 0 marking a free slot.
    this.table = new Int32Array(2048);
    this.filled = 0;
    this.stack = [];
    this.ids = [];
  }

  // Only floating-point zero can unify with a different ground term.
  get hasFloatZero() {
    return this.negativeZero >= 0 || this.floats.has(0);
  }

  next() {
    const id = this.count++;
    if (id === this.names.length) {
      this.names = grown(this.names);
      this.arities = grown(this.arities);
      this.starts = grown(this.starts);
    }
    this.arities[id] = -1;
    return id;
  }

  leaf(term) {
    let map;
    if (typeof term === 'string') map = this.atoms;
    else if (typeof term === 'bigint') map = this.ints;
    else if (Object.is(term, -0)) return this.negativeZero < 0 ? (this.negativeZero = this.next()) : this.negativeZero;
    else map = this.floats;
    let id = map.get(term);
    if (id === undefined) map.set(term, id = this.next());
    return id;
  }

  // The table slot of a compound with this name number and these argument
  // numbers, the last arity entries of ids: the slot holding it, or the free
  // slot it would take.
  slot(nameId, arity, ids) {
    const base = ids.length - arity;
    let hash = Math.imul(nameId ^ 0x9e3779b9, 0x85ebca6b) ^ arity;
    for (let i = base; i < ids.length; i++) hash = Math.imul(hash ^ ids[i], 0x01000193);
    const mask = this.table.length - 1;
    let slot = (hash ^ (hash >>> 15)) & mask;
    for (let entry; (entry = this.table[slot]) !== 0; slot = (slot + 1) & mask) {
      const id = entry - 1;
      if (this.names[id] !== nameId || this.arities[id] !== arity) continue;
      const start = this.starts[id];
      let same = true;
      for (let i = 0; i < arity && same; i++) same = this.args[start + i] === ids[base + i];
      if (same) return slot;
    }
    return slot;
  }

  // The number of a compound with this name and these argument numbers,
  // the last arity entries of ids, which it takes off.
  compound(name, arity, ids) {
    const nameId = this.leaf(name);
    const base = ids.length - arity;
    const slot = this.slot(nameId, arity, ids);
    if (this.table[slot] !== 0) {
      ids.length = base;
      return this.table[slot] - 1;
    }
    const id = this.next();
    this.names[id] = nameId;
    this.arities[id] = arity;
    while (this.used + arity > this.args.length) this.args = grown(this.args);
    this.starts[id] = this.used;
    for (let i = base; i < ids.length; i++) this.args[this.used++] = ids[i];
    ids.length = base;
    this.table[slot] = id + 1;
    if (++this.filled * 2 > this.table.length) this.rehash();
    return id;
  }

  rehash() {
    const table = new Int32Array(this.table.length * 2);
    const mask = table.length - 1;
    for (const entry of this.table) {
      if (entry === 0) continue;
      const id = entry - 1;
      const start = this.starts[id];
      let hash = Math.imul(this.names[id] ^ 0x9e3779b9, 0x85ebca6b) ^ this.arities[id];
      for (let i = 0; i < this.arities[id]; i++) hash = Math.imul(hash ^ this.args[start + i], 0x01000193);
      let slot = (hash ^ (hash >>> 15)) & mask;
      while (table[slot] !== 0) slot = (slot + 1) & mask;
      table[slot] = entry;
    }
    this.table = table;
  }

  // The number a term has, read through env, without numbering anything: -1
  // when it holds an unbound variable, -2 when it has no number yet.
  find(term, env) {
    const { stack, ids } = this;
    stack.length = 0;
    ids.length = 0;
    stack.push(term, false);
    while (stack.length) {
      const done = stack.pop();
      let item = stack.pop();
      if (done) {
        const nameId = this.atoms.get(item.name);
        const arity = item.args.length;
        const slot = nameId === undefined ? -1 : this.slot(nameId, arity, ids);
        if (slot < 0 || this.table[slot] === 0) {
          stack.length = 0;
          return -2;
        }
        ids.length -= arity;
        ids.push(this.table[slot] - 1);
        continue;
      }
      if (item instanceof Var) {
        item = deref(item, env);
        if (item instanceof Var) {
          stack.length = 0;
          return -1;
        }
      }
      if (item instanceof Struct) {
        if (item.numbering === this) {
          ids.push(item.number);
          continue;
        }
        stack.push(item, true);
        for (let i = item.args.length - 1; i >= 0; i--) stack.push(item.args[i], false);
        continue;
      }
      let id;
      if (typeof item === 'string') id = this.atoms.get(item);
      else if (typeof item === 'bigint') id = this.ints.get(item);
      else if (Object.is(item, -0)) id = this.negativeZero < 0 ? undefined : this.negativeZero;
      else id = this.floats.get(item);
      if (id === undefined) {
        stack.length = 0;
        return -2;
      }
      ids.push(id);
    }
    return ids.pop();
  }

  // The number of a ground term, or -1 when it holds a variable. Compounds
  // are numbered after their arguments, without recursion, so a long list
  // cannot overflow the stack.
  of(term) {
    if (!(term instanceof Struct)) return term instanceof Var ? -1 : this.leaf(term);
    if (term.numbering === this) return term.number;
    const { stack, ids } = this;
    stack.length = 0;
    ids.length = 0;
    stack.push(term, false);
    while (stack.length) {
      const done = stack.pop();
      const item = stack.pop();
      if (done) {
        const id = this.compound(item.name, item.args.length, ids);
        item.numbering = this;
        item.number = id;
        ids.push(id);
      } else if (item instanceof Struct) {
        if (item.numbering === this) {
          ids.push(item.number);
          continue;
        }
        stack.push(item, true);
        for (let i = item.args.length - 1; i >= 0; i--) stack.push(item.args[i], false);
      } else if (item instanceof Var) {
        stack.length = 0;
        return -1;
      } else {
        ids.push(this.leaf(item));
      }
    }
    return ids.pop();
  }
}

function grown(array) {
  const larger = new Int32Array(array.length * 2);
  larger.set(array);
  return larger;
}

// The key an argument index files a term under: an atom or a number is its
// own key, an IRI uses its string, and another small ground compound the text
// of its structure. Signed zeros share a key, as they unify. A variable, a
// compound holding one, or one of more than INDEX_NODES nodes has none and
// constrains nothing. A key is only a filter, so an atom whose text happens
// to equal a compound's key could at most add candidates, never lose one.
const INDEX_NODES = 64;
// Only variable-free terms have a key independent of later bindings.
const indexKeys = new WeakMap();

export function indexKey(term, env = null) {
  if (term instanceof Var) {
    if (env === null) return undefined;
    term = deref(term, env);
    if (term instanceof Var) return undefined;
  }
  if (!(term instanceof Struct)) return term;
  if (term.name === 'iri' && term.args.length === 1) {
    const value = env === null ? term.args[0] : deref(term.args[0], env);
    if (typeof value === 'string') return value;
  }
  const known = indexKeys.get(term);
  if (known !== undefined) return known;
  const out = ['\u0000k'];
  const pending = [term];
  let nodes = 0;
  let ground = true;
  while (pending.length) {
    let item = pending.pop();
    if (item instanceof Var) {
      ground = false;
      if (env === null) return undefined;
      item = deref(item, env);
      if (item instanceof Var) return undefined;
    }
    if (++nodes > INDEX_NODES) return undefined;
    if (item instanceof Struct) {
      out.push('c', String(item.name.length), item.name, String(item.args.length));
      for (let i = item.args.length - 1; i >= 0; i--) pending.push(item.args[i]);
    } else if (typeof item === 'string') {
      out.push('a', String(item.length), item);
    } else if (typeof item === 'bigint') {
      // In base 32, as decimal digits take quadratic time on a large integer.
      out.push('i', item.toString(32));
    } else {
      out.push('f', String(item));
    }
  }
  const result = out.join('\u0001');
  if (ground) indexKeys.set(term, result);
  return result;
}

// The variables of a term by name, in order of first appearance.
export function variables(term, result = new Map()) {
  const pending = [term];
  let seen = null, visited = 0;
  while (pending.length) {
    const item = pending.pop();
    if (item instanceof Var) {
      if (!result.has(item.name)) result.set(item.name, item);
    } else if (item instanceof Struct && item.number === UNKNOWN) {
      // Only a first visit can contribute a new name.
      if (++visited > TRACK_AFTER) {
        if (seen === null) seen = new Set();
        if (seen.has(item)) continue;
        seen.add(item);
      }
      for (let i = item.args.length - 1; i >= 0; i--) pending.push(item.args[i]);
    }
  }
  return result;
}

// The code points of a string, in order.
export function codePoints(text) {
  return Array.from(text, (ch) => ch.codePointAt(0));
}

// Strings ordered by the code points of their characters, as the standard
// order requires; JavaScript's < compares UTF-16 code units instead.
export function compareText(a, b) {
  if (a === b) return 0;
  // Equal code units are equal code points, so skip the common prefix unit
  // by unit and decode code points only where the texts differ.
  const length = Math.min(a.length, b.length);
  let i = 0;
  while (i < length && a.charCodeAt(i) === b.charCodeAt(i)) i++;
  if (i === length) return a.length < b.length ? -1 : a.length > b.length ? 1 : 0;
  const x = a.charCodeAt(i);
  const y = b.charCodeAt(i);
  // Outside the surrogates a code unit is its code point.
  if ((x < 0xd800 || x > 0xdfff) && (y < 0xd800 || y > 0xdfff)) return x < y ? -1 : 1;
  // A differing low surrogate completes the pair begun one unit back; the
  // code points there then differ, since their low halves do.
  if (i > 0 && ((x >= 0xdc00 && x <= 0xdfff) || (y >= 0xdc00 && y <= 0xdfff))) {
    const high = a.charCodeAt(i - 1);
    if (high >= 0xd800 && high <= 0xdbff) i--;
  }
  return a.codePointAt(i) < b.codePointAt(i) ? -1 : 1;
}

// -1, 0 or 1: integers and floats compared exactly by value.
export function compareNumbers(a, b) {
  if (typeof a === typeof b) return a < b ? -1 : a > b ? 1 : 0;
  // One is a bigint, the other a finite float.
  const float = typeof a === 'number' ? a : b;
  const integer = typeof a === 'bigint' ? a : b;
  let order;
  if (Number.isInteger(float)) {
    const exact = BigInt(float);
    order = exact < integer ? -1 : exact > integer ? 1 : 0;
  } else {
    const floor = BigInt(Math.floor(float));
    order = floor < integer ? -1 : 1;
  }
  return typeof a === 'number' ? order : -order;
}

// Standard order: variables < numbers < atoms < compound terms. Numbers are
// ordered by value, and a float precedes an integer of equal value. Distinct
// variables are ordered by name, so the order is the same in every comparison;
// with variablesEqual, any two variables compare equal instead.
export function compareTerms(left, right, variablesEqual = false) {
  const pending = [left, right];
  while (pending.length) {
    const r = pending.pop();
    const l = pending.pop();
    if (l === r) continue;
    const lr = kindRank(l);
    const rr = kindRank(r);
    if (lr !== rr) return lr < rr ? -1 : 1;
    if (lr === 1) {
      const order = compareNumbers(l, r);
      if (order) return order;
      if (typeof l !== typeof r) return typeof l === 'bigint' ? 1 : -1;
    } else if (lr === 0) {
      const order = variablesEqual ? 0 : compareText(l.name, r.name);
      if (order) return order;
    } else if (lr === 2) {
      const order = compareText(l, r);
      if (order) return order;
    } else {
      if (l.args.length !== r.args.length) return l.args.length < r.args.length ? -1 : 1;
      const order = compareText(l.name, r.name);
      if (order) return order;
      for (let i = l.args.length - 1; i >= 0; i--) pending.push(l.args[i], r.args[i]);
    }
  }
  return 0;
}

// findall/3 and findall_sorted/3: the collections.
export function isCollection(goal) {
  return isTerm(goal, 'findall', 3) || isTerm(goal, 'findall_sorted', 3);
}

// The items of findall_sorted/3 in the standard order, any two variables
// comparing equal: collected items have fresh variables, whose names say
// nothing. Items that compare equal keep their search order.
export function sortCollected(items) {
  return [...items].sort((a, b) => compareTerms(a, b, true));
}
