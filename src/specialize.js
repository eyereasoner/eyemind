// Specializing a program for facts that arrive again and again, such as RDF
// Messages: the program's own facts are closed once, and each shape of
// arriving facts gets only the rule instances that can use one of them.
//
// The closure of the program's own facts are the old facts; facts not among
// them are new. A rule instance whose premises are all old concludes an old
// fact, so for each forward rule every choice of which data premises are
// new, at least one, is a variant. An old premise is unfolded into the old
// facts it matches when they are few and bind a property or class that makes
// another premise or a conclusion specific; otherwise it is kept, bound to
// what all those facts share, and reads old_NAME, a copy of the old facts it
// needs. A new premise reads NAME, the arriving and the derived new facts,
// and is specialized to each pattern new facts can have: the arriving facts
// with their values made variables, and the conclusions of the variants,
// generalized per relation, property and class until no variant adds one. A
// conclusion that is one of its premises or an old fact is never new and is
// dropped. The variants, the backward clauses and the old facts they read
// form an ordinary program, cached per shape of arriving facts, and the
// arriving facts complete it.
//
// Negation and collection are not monotone: more facts can retract an old
// conclusion. A rule that negates or collects what can be new, as SHACL
// validation does, is deferred, with the rules that share or read its
// conclusions: they stay whole, over old and new facts together, a stratum
// above the variants. A program where such a conclusion is itself a fact
// that messages have, or that has restricted rules, rule templates or
// inspection, is not specialized.
import { PRIMITIVE_KEYS } from './builtins.js';
import { CONTROL_KEYS, Program, Source } from './program.js';
import { run } from './engine.js';
import { Env, EyemindError, Struct, Var, conjunction, copyResolved, deref, freshTerm, flattenConjunction, identical, identity, isGround, isTerm, key, listFromItems, unify, variables } from './terms.js';
import { Lettering, write } from './writer.js';

const RDF_TYPE = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type';
const COLLECTING = new Set(['findall/3', 'findall_sorted/3']);
const NEGATING = new Set(['not/1', ...COLLECTING]);
// Unfold an old premise into at most this many facts.
const UNFOLD = 256;
// Generalize, or guard a conclusion against, at most this many old facts.
const MANY = 4096;
// How deep to look into backward clauses for a goal that cannot hold.
const DEPTH = 4;
// Give up on specializing a rule that unfolds into more instances than this,
// or on a shape of messages that takes more search steps than STEPS.
const LEAVES = 100000;
const STEPS = 60000;
// Or that needs more rules than this: each is compared with the others.
const RULES = 4000;
// Keep at most this many patterns of one property and kind of terms apart.
const APART = 16;
// Learn from the answers of a goal when at most this many clauses give them.
const ANSWERS = 8;
// Remember the old facts of at most this many patterns.
const PATTERNS = 10000;

class Unsupported extends Error {}
// A rule new facts can overturn.
class Overturned extends Unsupported {}

let fresh = 0;
const variable = () => new Var(`G#${++fresh}`);
// An integer is a bare term, so a variable in its place would also stand for
// an IRI, and an equality of two integers for one of two properties: a
// variable whose name starts with INT stands for integers only.
const INT = '\u0001int#';
export const integer = () => new Var(`${INT}${++fresh}`);
const isInteger = (term) => typeof term === 'bigint' || (term instanceof Var && term.name.startsWith(INT));
// Likewise a variable that stands for one of a few names, such as the
// datatypes in a table: its name starts with ONE and the number of the set.
const ONE = '\u0001one';
const NAMES = 64;
const nameSets = [];
const setNumbers = new Map();
const oneOf = (names) => {
  const id = JSON.stringify([...names].sort());
  let number = setNumbers.get(id);
  if (number === undefined) setNumbers.set(id, (number = nameSets.push(new Set(names)) - 1));
  return new Var(`${ONE}${number}#${++fresh}`);
};
const setOf = (name) => (name.startsWith(ONE) ? nameSets[parseInt(name.slice(ONE.length), 10)] : null);
// The names a term can be, or null for one that is no such variable or name.
const namesOf = (term) => (typeof term === 'string' ? new Set([term]) : term instanceof Var ? setOf(term.name) : null);
// The start of a variable's name that says what it stands for.
const kindOf = (name) => (name.startsWith(INT) ? INT : name.startsWith(ONE) ? name.slice(0, name.indexOf('#') + 1) : '');
// A variable standing for itself in instance(): FROZEN and its name.
const FROZEN = '\u0000';

// Whether a variable can have this value, which is no variable.
function admits(name, value) {
  if (name.startsWith(INT)) return typeof value === 'bigint';
  const names = setOf(name);
  if (names === null) return true;
  if (typeof value !== 'string') return false;
  if (!value.startsWith(FROZEN)) return names.has(value);
  const own = setOf(value.slice(FROZEN.length));
  return own !== null && [...own].every((item) => names.has(item));
}

// Bindings that keep what variables stand for: of two, the one that says
// more stays, and binding one to a term it cannot be is noted for unifyTyped
// to refuse.
class TypedEnv extends Env {
  bind(variable, value) {
    const kind = kindOf(variable.name);
    if (kind === '') return super.bind(variable, value);
    if (!(value instanceof Var)) {
      if (!admits(variable.name, value)) this.mistyped = true;
      return super.bind(variable, value);
    }
    const other = kindOf(value.name);
    if (other === '') return super.bind(value, variable);
    if (other !== kind) {
      const [mine, yours] = [setOf(variable.name), setOf(value.name)];
      const both = mine && yours ? [...mine].filter((item) => yours.has(item)) : [];
      if (!both.length) {
        this.mistyped = true;
      } else if (both.length < yours.size) {
        const narrowed = oneOf(both);
        super.bind(value, narrowed);
        return super.bind(variable, narrowed);
      }
    }
    return super.bind(variable, value);
  }
}
function unifyTyped(left, right, env) {
  env.mistyped = false;
  return unify(left, right, env) && !env.mistyped;
}
const renamed = (term) => freshTerm(term, `p${++fresh}`);
const isType = (term) => term instanceof Struct && term.name === 'iri' && term.args[0] === RDF_TYPE;
// Type tests a pattern can decide once its argument is bound.
const TYPE_TESTS = new Map([
  ['is_atom/1', (t) => typeof t === 'string'], ['is_int/1', isInteger],
  ['is_float/1', (t) => typeof t === 'number'], ['is_number/1', (t) => isInteger(t) || typeof t === 'number' || t instanceof Struct],
]);
const old = (goal) => new Struct(`old_${goal.name}`, goal.args);

// A variable for one of the names two terms can be, when they are few.
function together(a, b) {
  const [mine, yours] = [namesOf(a), namesOf(b)];
  if (mine === null || yours === null) return null;
  const names = new Set([...mine, ...yours]);
  return names.size > NAMES ? null : oneOf(names);
}
// The terms whose names are values, many and of no use to a rule.
const VALUES = new Set(['iri', 'literal', 'bnode', 'lang', 'skolem']);

// The most specific term every one of these terms is an instance of: where
// two differ, a variable, the same one for the same pair of subterms.
export function generalize(terms) {
  let general = terms[0];
  for (const term of terms.slice(1)) {
    const pairs = new Map();
    const walk = (a, b, named = false) => {
      if (a instanceof Struct && b instanceof Struct && a.name === b.name && a.args.length === b.args.length) {
        return new Struct(a.name, a.args.map((arg, i) => walk(arg, b.args[i], !VALUES.has(a.name))));
      }
      if (!(a instanceof Var) && !(a instanceof Struct) && typeof a === typeof b && a === b) return a;
      const pair = `${identity(a)}\u0001${identity(b)}`;
      let found = pairs.get(pair);
      if (found === undefined) pairs.set(pair, found = isInteger(a) && isInteger(b) ? integer() : (named && together(a, b)) || variable());
      return found;
    };
    general = walk(general, term);
  }
  return general;
}

// Whether term is an instance of pattern.
function instance(pattern, term) {
  const env = new TypedEnv();
  const frozen = new Map();
  // An integer variable is frozen to an integer no program has.
  for (const [name] of variables(term)) frozen.set(name, name.startsWith(INT) ? -(10n ** 40n) - BigInt(frozen.size) : `${FROZEN}${name}`);
  const freeze = (t) => t instanceof Var ? frozen.get(t.name) : t instanceof Struct ? new Struct(t.name, t.args.map(freeze)) : t;
  return unifyTyped(renamed(pattern), freeze(term), env);
}

// Whether a goal can be this fact, leaving no bindings.
function agrees(goal, fact, env) {
  const mark = env.mark();
  const same = unifyTyped(goal, fact, env);
  env.undo(mark);
  return same;
}

// A rule with the variables its premises do not bind written as the Skolem
// terms the engine makes of them: the number of the rule, the variable and
// the values of the other variables in the conclusions. Every variant then
// gives a firing the witnesses the whole rule gives it.
function withWitnesses(rule) {
  if (!rule.witnessNames.length) return rule;
  const found = variables(rule.head);
  const values = listFromItems([...found].filter(([name]) => !rule.witnessNames.includes(name)).map(([, value]) => value));
  const env = new TypedEnv();
  for (const name of rule.witnessNames) env.bind(found.get(name), new Struct('skolem', [BigInt(rule.id), name.split('#')[0], values]));
  return { id: rule.id, heads: rule.heads.map((head) => copyResolved(head, env)), body: rule.body, joined: true };
}

// Whether two terms differ in a constant or functor near their roots, so
// they cannot unify; false is no promise that they do.
function clashes(a, b, env, depth = 2) {
  a = deref(a, env);
  if (a instanceof Var) return !(b instanceof Var) && !admits(a.name, b);
  if (b instanceof Var) return !admits(b.name, a);
  if (!(a instanceof Struct) || !(b instanceof Struct)) return a !== b || typeof a !== typeof b;
  if (a.name !== b.name || a.args.length !== b.args.length) return true;
  return depth > 1 && a.args.some((arg, i) => clashes(arg, b.args[i], env, depth - 1));
}

// The identity of a pattern with its variables named in order.
function canonical(pattern) {
  const names = new Map();
  const walk = (t) => {
    if (t instanceof Var) {
      if (!names.has(t.name)) names.set(t.name, new Var(`${kindOf(t.name)}V${names.size}`));
      return names.get(t.name);
    }
    return t instanceof Struct ? new Struct(t.name, t.args.map(walk)) : t;
  };
  return identity(walk(pattern));
}

// A term with its atoms and numbers made variables: the shape of a value.
// A literal keeps its datatype, and an integer stays one.
export const shape = (term) => term instanceof Var ? term : !(term instanceof Struct) ? (isInteger(term) ? integer() : variable())
  : term.name === 'datatype' && term.args.length === 1 ? term : new Struct(term.name, term.args.map(shape));
// The functors of a term to a depth, and the known datatypes of its
// literals: patterns with the same skeleton are generalized into one.
const skeleton = (term, depth) => isInteger(term) && depth ? 'bigint' : term instanceof Var || !depth ? '*' : !(term instanceof Struct) ? typeof term
  : term.name === 'datatype' && term.args.length === 1 ? (isGround(term) ? identity(term) : '*')
    : `${term.name}(${term.args.map((arg) => skeleton(arg, depth - 1)).join(',')})`;

// Sources as Logic Script statements.
export function programText(sources) {
  return sources.map((source) => {
    const body = listFromItems(source.body);
    const statement = source.kind === 'fact' ? new Struct('fact', [source.head])
      : source.kind === 'tabled' ? source.head
        : source.kind === 'backward' ? new Struct('implied_by', [source.head, body])
          : source.kind === 'contradiction' ? new Struct('contradiction', [body])
            : new Struct('implies', [body, isTerm(source.head, 'and', 2) ? listFromItems(flattenConjunction(source.head)) : source.head]);
    return `${write(statement, null, new Lettering())};\n`;
  }).join('');
}

export class Specializer {
  // quads: the keys whose arguments are subject, property, object and graph.
  // wanted: patterns of the new facts asked for, or null for all; rules that
  // cannot contribute to one are left out. limits bound closing the
  // program's own facts, as run() takes them.
  constructor(program, { quads = [], wanted = null, limits = {} } = {}) {
    this.quads = new Set(quads);
    this.wanted = wanted;
    this.limits = limits;
    this.cache = new Map();
    this.relationsOf = new Map();
    this.matched = new Map();
    this.generalized = new WeakMap();
    this.reason = null;
    try {
      this.prepare(program);
    } catch (error) {
      if (!(error instanceof Unsupported)) throw error;
      this.reason = error.message;
    }
  }

  prepare(program) {
    if (program.inspectionEnabled) throw new Unsupported('it inspects rules');
    const bodied = new Set(program.clauses.filter((c) => !c.forward && c.body.length).map((c) => key(c.head)));
    this.data = new Set();
    for (const clause of program.clauses) {
      if (clause.restricted || clause.templates.length || clause.parentId !== null || clause.captures !== null) {
        throw new Unsupported('it has restricted rules or rule templates');
      }
      if (clause.forward) {
        for (const head of clause.heads) if (head !== 'true' && head !== 'false') this.data.add(key(head));
        if (clause.body.some((goal) => goal instanceof Var)) throw new Unsupported('a forward rule calls a variable');
      }
    }
    // A relation of facts alone is data, but with variables in one it is
    // called like a backward rule.
    const open = new Set(program.clauses.filter((c) => !c.forward && !c.body.length && !isGround(c.head)).map((c) => key(c.head)));
    for (const clause of program.clauses) {
      const k = clause.forward ? null : key(clause.head);
      if (k !== null && !clause.body.length && !bodied.has(k) && !open.has(k)) this.data.add(k);
    }
    for (const k of this.data) {
      if (bodied.has(k)) throw new Unsupported(`${k} has forward and backward clauses`);
      if (program.groups.has(`old_${k}`) || this.data.has(`old_${k}`)) throw new Unsupported(`it names old_${k}`);
    }
    // Backward clauses and the facts of backward relations stay as they are.
    this.backward = program.clauses.filter((c) => !c.forward && !this.data.has(key(c.head)));
    this.backwardKeys = new Set(this.backward.map((c) => key(c.head)));
    this.clausesOf = new Map();
    for (const clause of this.backward) {
      const k = key(clause.head);
      if (!this.clausesOf.has(k)) this.clausesOf.set(k, []);
      this.clausesOf.get(k).push(clause);
    }
    this.rules = program.clauses.filter((c) => c.forward && !c.heads.every((head) => head === 'true')).map(withWitnesses);
    let result;
    try {
      result = run(program, this.limits);
    } catch (error) {
      if (error instanceof EyemindError) error.message = `closing the background: ${error.message}`;
      throw error;
    }
    if (result.haltCode !== null) throw new Unsupported('its own facts are contradictory');
    const facts = program.clauses.filter((c) => !c.forward && !c.body.length && this.data.has(key(c.head))).map((c) => c.head);
    for (const node of result.derived) if (this.data.has(key(node.goal))) facts.push(node.goal);
    if (!facts.every((fact) => isGround(fact))) throw new Unsupported('it has facts with variables');
    this.oldIds = new Set(facts.map(identity));
    this.index = new Map();
    for (const fact of facts) {
      for (const at of this.indexKeys(fact)) {
        let list = this.index.get(at);
        if (list === undefined) this.index.set(at, list = []);
        list.push(fact);
      }
    }
    // The properties of the old facts, few however many facts there are.
    this.properties = new Map([...this.quads].map((k) => [k, new Map()]));
    for (const fact of facts) if (this.quads.has(key(fact))) this.properties.get(key(fact)).set(identity(fact.args[1]), fact.args[1]);
  }

  // The index keys of a term from least to most specific: its key, and for
  // a quad its property, and the class of an rdf:type statement.
  indexKeys(goal, env = null) {
    const k = key(goal);
    const keys = [k];
    if (!this.quads.has(k)) return keys;
    const p = env === null ? goal.args[1] : copyResolved(goal.args[1], env);
    if (!isGround(p)) return keys;
    keys.push(`${k}|${identity(p)}`);
    if (!isType(p)) return keys;
    const o = env === null ? goal.args[2] : copyResolved(goal.args[2], env);
    if (isGround(o)) keys.push(`${k}|${identity(p)}|${identity(o)}`);
    return keys;
  }

  // The old facts a goal matches, or null for a goal with more than limit
  // facts to try, unless its property is none of theirs, such as a literal.
  matches(goal, env, limit = Infinity) {
    if (this.quads.has(key(goal))) {
      const p = copyResolved(goal.args[1], env);
      if ((!(p instanceof Var) || isInteger(p)) && ![...this.properties.get(key(goal)).values()].some((q) => unifyTyped(p, q, new TypedEnv()))) return [];
    }
    const bucket = this.index.get(this.indexKeys(goal, env).at(-1)) ?? [];
    if (bucket.length > limit) return null;
    if (bucket.length < 8) return bucket.filter((fact) => agrees(goal, fact, env));
    // The old facts never change, and many variants, also of other shapes of
    // messages, ask for those of the same pattern.
    const resolved = copyResolved(goal, env);
    const id = canonical(resolved);
    let found = this.matched.get(id);
    if (found === undefined) {
      if (this.matched.size >= PATTERNS) this.matched.clear();
      const free = new TypedEnv();
      this.matched.set(id, found = bucket.filter((fact) => agrees(resolved, fact, free)));
    }
    return found;
  }

  // What these old facts, as matches found them, have in common.
  common(facts) {
    let general = this.generalized.get(facts);
    if (general === undefined) this.generalized.set(facts, general = generalize(facts));
    return renamed(general);
  }

  // Declare the patterns every arriving fact is expected to be an instance
  // of, as message shapes give them, and specialize the program to them at
  // once: arriving facts that conform use it, whatever subset of the
  // patterns they have, and others get a program of their own shape.
  expect(patterns) {
    if (this.reason !== null) return;
    this.expected = patterns;
    this.declared = this.compiled(patterns);
    if (!this.declared.reason) this.declared.program = new Program(this.declared.sources);
  }

  // A program for these arriving facts, or null when this program cannot be
  // specialized; old holds the identities of the old facts, and conforms
  // whether they are instances of the expected patterns, if any.
  specialize(facts) {
    if (this.reason !== null) return null;
    const arriving = facts.filter((fact) => !this.oldIds.has(identity(fact)));
    const patterns = [];
    for (const fact of arriving) {
      const k = key(fact);
      // A relation without facts or forward rules of its own may be read
      // anywhere, under negation too: the whole program runs.
      if (!this.data.has(k)) return null;
      patterns.push(this.quads.has(k)
        ? new Struct(fact.name, [shape(fact.args[0]), fact.args[1], isType(fact.args[1]) ? fact.args[2] : shape(fact.args[2]), fact.args[3]])
        : shape(fact));
    }
    const conforms = this.expected === undefined ? null
      : patterns.every((pattern) => this.expected.some((expected) => key(expected) === key(pattern) && instance(expected, pattern)));
    // Without a program for the expected patterns, a conforming message gets
    // one of its own shape too.
    const compiled = conforms && !this.declared.reason ? this.declared : this.compiled(patterns);
    if (compiled.reason) return null;
    const fresh = !compiled.used;
    compiled.program ??= new Program(compiled.sources);
    compiled.used = true;
    return { program: compiled.program.withFacts(arriving), sources: compiled.sources, old: this.oldIds, fresh, conforms };
  }

  // The specialized program for these patterns of arriving facts, cached.
  compiled(patterns) {
    this.patterns = new Map();
    try {
      for (const pattern of patterns) this.addPattern(pattern);
    } catch (error) {
      if (!(error instanceof Unsupported)) throw error;
      return { reason: error.message };
    }
    const id = [...this.patterns.values()].flatMap((group) => [...group.values()].flat().map(canonical)).sort().join('\n');
    let compiled = this.cache.get(id);
    if (compiled === undefined) {
      try {
        compiled = this.compile();
      } catch (error) {
        if (!(error instanceof Unsupported)) throw error;
        compiled = { reason: error.message };
      }
      this.cache.set(id, compiled);
    }
    return compiled;
  }

  // Add a pattern of new facts, generalizing the one of its relation,
  // property and class; true when that changes what can be new.
  addPattern(pattern) {
    const k = key(pattern);
    // With new facts of any property, as owl:sameAs between individuals
    // makes, nearly every rule is a variant: the whole program runs instead.
    if (this.quads.has(k) && !isGround(pattern.args[1])) throw new Unsupported('new facts can have any property');
    let group = this.patterns.get(k);
    if (group === undefined) this.patterns.set(k, group = new Map());
    const at = `${this.indexKeys(pattern).at(-1)}|${skeleton(pattern, 4)}`;
    const known = group.get(at) ?? [];
    if (known.some((item) => instance(item, pattern))) return false;
    // A few patterns about particular terms stay apart, such as the
    // superclasses a new class has by itself: one general pattern would make
    // it a subclass of any class.
    const apart = known.filter((item) => !instance(pattern, item));
    apart.push(pattern);
    group.set(at, apart.length > APART ? [generalize(apart)] : apart);
    return true;
  }

  // The patterns of new facts a goal can match.
  newPatterns(goal, env) {
    const found = [];
    const args = goal.args.map((arg) => deref(arg, env));
    for (const pattern of [...this.patterns.get(key(goal))?.values() ?? []].flat()) {
      if (pattern.args.some((arg, i) => clashes(args[i], arg, env))) continue;
      const copy = renamed(pattern);
      const mark = env.mark();
      if (unifyTyped(goal, copy, env)) found.push(copy);
      env.undo(mark);
    }
    return found;
  }

  mayBeNew(goal, env = new TypedEnv()) {
    return this.newPatterns(goal, env).length > 0;
  }

  // Leave a rule, the rules that conclude the same relations and those that
  // read them out of the variants.
  defer(rule, error) {
    const pending = [rule];
    while (pending.length) {
      const next = pending.pop();
      if (this.deferred.has(next)) continue;
      this.deferred.add(next);
      for (const head of next.heads) {
        const k = key(head);
        if (head === 'true' || head === 'false' || this.above.has(k)) continue;
        if (this.quads.has(k)) throw new Unsupported(error.message);
        this.above.add(k);
        for (const other of this.rules) {
          if (other.heads.some((item) => key(item) === k) || this.relations(other).has(k)) pending.push(other);
        }
      }
    }
  }

  // The data relations a rule reads, also inside control goals and through
  // the backward clauses it calls.
  relations(rule) {
    let found = this.relationsOf.get(rule);
    if (found !== undefined) return found;
    found = new Set();
    const seen = new Set();
    const walk = (goal) => {
      if (!(goal instanceof Struct || typeof goal === 'string')) return;
      const k = key(goal);
      if (this.data.has(k)) found.add(k);
      else if (CONTROL_KEYS.has(k)) goal.args.forEach(walk);
      else if (this.backwardKeys.has(k) && !seen.has(k)) {
        seen.add(k);
        for (const clause of this.clausesOf.get(k)) clause.body.forEach(walk);
      }
    };
    rule.body.forEach(walk);
    this.relationsOf.set(rule, found);
    return found;
  }

  // The variants of the rules that are not deferred, deferring those that
  // turn out to negate or collect what can be new.
  eachVariant(emit) {
    let deferring = false;
    for (const rule of this.rules) {
      if (this.deferred.has(rule)) continue;
      try {
        this.variants(rule, emit);
      } catch (error) {
        if (!(error instanceof Overturned)) throw error;
        this.defer(rule, error);
        deferring = true;
      }
    }
    return deferring;
  }

  compile() {
    this.readsMemo = new Map();
    this.settledMemo = new Set();
    this.deferred = new Set();
    this.above = new Set();
    this.steps = 0;
    // The patterns of new facts, to a fixpoint.
    for (let changed = true; changed;) {
      changed = false;
      const deferring = this.eachVariant((heads) => {
        for (const head of heads) if (head !== 'false' && this.addPattern(head)) changed = true;
      });
      if (deferring) changed = true;
      if (changed) {
        this.readsMemo = new Map();
        this.settledMemo = new Set();
      }
    }
    const variants = [];
    this.eachVariant((...variant) => variants.push(variant));
    if (variants.length > RULES) throw new Unsupported('its messages need too many specialized rules');
    const sources = [];
    const needed = new Map();
    const need = (goal) => {
      for (const fact of this.matches(goal, new TypedEnv())) needed.set(identity(fact), fact);
    };
    for (const [heads, body, newIndex, , joined] of this.relevant(variants)) {
      const goals = body.map(([goal, mode]) => {
        if (mode === 'old') {
          need(goal);
          return old(goal);
        }
        return mode === 'new' ? goal : this.rewrite(goal, need);
      });
      // A new premise first: it has the fewest facts to try.
      const ordered = newIndex < 0 ? goals : [goals[newIndex], ...goals.filter((_, i) => i !== newIndex)];
      // The conclusions about one witness come from one firing.
      if (joined) {
        sources.push(new Source('forward', conjunction(heads), ordered));
        continue;
      }
      for (const head of heads) {
        if (head === 'false') {
          sources.push(new Source('contradiction', 'false', ordered));
          continue;
        }
        // An old conclusion is not new: say so when the old facts it
        // could be are few enough to copy.
        const could = this.matches(head, new TypedEnv(), MANY);
        if (could !== null && could.length) {
          need(head);
          sources.push(new Source('forward', head, [...ordered, new Struct('not', [old(head)])]));
        } else {
          sources.push(new Source('forward', head, ordered));
        }
      }
    }
    for (const rule of this.deferred) {
      const body = rule.body.map((goal) => this.rewrite(goal, need));
      sources.push(rule.heads.includes('false') ? new Source('contradiction', 'false', body) : new Source('forward', conjunction(rule.heads), body));
    }
    for (const clause of this.backward) {
      sources.push(clause.body.length
        ? new Source('backward', clause.head, clause.body.map((goal) => this.rewrite(goal, need)))
        : new Source('fact', clause.head, []));
    }
    for (const fact of needed.values()) sources.push(new Source('fact', old(fact), []));
    return { sources };
  }

  // The variants that can contribute to a wanted fact: one with a wanted
  // conclusion, or a contradiction, and then those concluding what its new
  // premises and the goals it calls read, to a fixpoint. Each wanted fact
  // says which of its positions matter to its reader: a value matters when
  // it reaches a position some reader uses, or joins goals. A conclusion
  // does not serve a reader when the variant reading it would conclude only
  // its own premises, as reflexive owl:sameAs does in replacement rules, or
  // when one of its own premises already agrees with it wherever the reader
  // looks, as a triple owl:sameAs copies to an equal object has the subject
  // its original has. All variants without wanted patterns.
  relevant(variants) {
    if (this.wanted === null) return variants;
    const wanted = this.wanted.map((pattern) => ({ goal: renamed(pattern), heads: null, premises: null, positions: pattern.args.map(() => true) }));
    const want = (goal, heads, premises, positions, free = null) => {
      const names = new Map();
      const suffix = `r${++fresh}`;
      const copy = freshTerm(goal, suffix, names);
      // The premise open where the rule has a variable whose value does
      // not matter: any value there serves alike.
      const open = free === null ? copy : new Struct(copy.name, copy.args.map((arg, i) => free[i] && !positions[i] ? variable() : arg));
      wanted.push({ goal: copy, open, heads: heads && heads.map((head) => freshTerm(head, suffix, names)),
        premises: premises && premises.map((premise) => freshTerm(premise, suffix, names)), positions });
    };
    // A deferred rule reads new facts of any of its relations.
    for (const rule of this.deferred) for (const goal of rule.body) for (const read of this.reads(goal)) want(read, null, null, read.args.map(() => true));
    const env = new TypedEnv();
    const serves = (head, own, { goal, open, heads, premises, positions }) => {
      const mark = env.mark();
      try {
        if (!unifyTyped(head, goal, env)) return false;
        if (heads === null) return true;
        // Every firing whose conclusion is read here has such a premise when
        // the premise, as the firing binds it, is an instance of the read one.
        if (own.some((premise) => {
          const bound = copyResolved(premise, env);
          return bound instanceof Struct && instance(open, bound) &&
            positions.every((matters, i) => !matters || identical(bound.args[i], head.args[i], env));
        })) return false;
        return heads.some((item) => item === 'false' || !premises.some((premise) => identical(premise, item, env)));
      } finally {
        env.undo(mark);
      }
    };
    // For each kept variant, the positions of each conclusion some reader uses.
    const usage = new Map();
    const checked = new Map();
    for (let changed = true; changed;) {
      changed = false;
      for (const variant of variants) {
        const [heads, body, , free] = variant;
        const own = body.filter(([, mode]) => mode === 'new' || mode === 'old').map(([goal]) => goal);
        let use = usage.get(variant);
        let grew = false;
        const from = checked.get(variant) ?? 0;
        checked.set(variant, wanted.length);
        heads.forEach((head, h) => {
          if (head === 'false') {
            if (use === undefined) usage.set(variant, use = heads.map((item) => item instanceof Struct ? item.args.map(() => false) : []));
            if (from === 0) grew = true;
            return;
          }
          for (let w = from; w < wanted.length; w++) {
            if (!serves(head, own, wanted[w])) continue;
            if (use === undefined) usage.set(variant, use = heads.map((item) => item instanceof Struct ? item.args.map(() => false) : []));
            wanted[w].positions.forEach((matters, i) => {
              if (matters && !use[h][i]) use[h][i] = grew = true;
            });
            if (!use[h].length) grew = true;
          }
        });
        if (!grew) continue;
        changed = true;
        // The values that matter: those at used positions of the
        // conclusions, and those shared with another goal of the body.
        const values = (except) => {
          const names = new Set();
          heads.forEach((head, h) => {
            if (head instanceof Struct) head.args.forEach((arg, i) => { if (use[h][i]) for (const name of variables(arg).keys()) names.add(name); });
          });
          for (const [goal] of body) if (goal !== except) for (const name of variables(goal).keys()) names.add(name);
          return names;
        };
        for (const [at, [goal, mode]] of body.entries()) {
          if (mode === 'new') {
            const names = values(goal);
            const counts = new Map();
            for (const arg of goal.args) for (const name of variables(arg).keys()) counts.set(name, (counts.get(name) ?? 0) + 1);
            want(goal, heads, own, goal.args.map((arg) => [...variables(arg).keys()].some((name) => names.has(name) || counts.get(name) > 1)), free[at]);
          } else if (mode === null) {
            for (const read of this.reads(goal)) want(read, null, null, read.args.map(() => true));
          }
        }
      }
    }
    return variants.filter((variant) => usage.has(variant));
  }

  // The data goals that a goal which is no premise reads and that can be
  // new: inside control goals, and in the backward clauses it calls.
  reads(goal, seen = new Set()) {
    if (!(goal instanceof Struct)) return [];
    const goalKey = key(goal);
    if (this.data.has(goalKey)) return this.mayBeNew(goal) ? [goal] : [];
    if (CONTROL_KEYS.has(goalKey)) return goal.args.flatMap((arg) => this.reads(arg, seen));
    if (!this.backwardKeys.has(goalKey) || seen.has(goalKey)) return [];
    seen.add(goalKey);
    return this.clausesOf.get(goalKey).flatMap((clause) => clause.body.flatMap((item) => this.reads(item, seen)));
  }

  // Whether a goal that is no premise may hold: false when no clause can
  // answer it within depth steps, or a type test fails. What its possible
  // answers have in common is bound in env, so the goals after it see it.
  holds(goal, depth, env) {
    const resolved = copyResolved(goal, env);
    if (!(resolved instanceof Struct)) return true;
    const goalKey = key(resolved);
    if (TYPE_TESTS.has(goalKey)) return (resolved.args[0] instanceof Var && !isInteger(resolved.args[0])) || TYPE_TESTS.get(goalKey)(resolved.args[0]);
    if (goalKey === 'not_identical/2') return !identical(...resolved.args);
    if (goalKey === 'atom_concat/3') {
      const [start, , all] = resolved.args;
      return typeof start !== 'string' || typeof all !== 'string' || all.startsWith(start);
    }
    if (goalKey === 'and/2') return resolved.args.every((arg) => this.holds(arg, depth, env));
    if (goalKey === 'or/2') return resolved.args.some((arg) => this.holds(arg, depth, new TypedEnv()));
    // Facts that cannot be new are the old ones: one of them must match.
    if (this.data.has(goalKey) && !this.mayBeNew(resolved)) {
      const facts = this.matches(resolved, new TypedEnv(), MANY);
      if (facts === null) return true;
      return facts.length > 0 && unifyTyped(resolved, this.common(facts), env);
    }
    // A relation that nothing states or concludes never holds.
    if (!this.backwardKeys.has(goalKey)) return this.data.has(goalKey) || CONTROL_KEYS.has(goalKey) || PRIMITIVE_KEYS.has(goalKey);
    const answers = [];
    for (const clause of this.clausesOf.get(goalKey)) {
      const names = new Map();
      const suffix = `h${++fresh}`;
      const head = freshTerm(clause.head, suffix, names);
      const local = new TypedEnv();
      if (!unifyTyped(resolved, head, local)) continue;
      if (depth && !clause.body.every((item) => this.holds(freshTerm(item, suffix, names), depth - 1, local))) continue;
      if (answers.push(copyResolved(head, local)) > ANSWERS) return true;
    }
    // Every answer is an instance of the head of a clause that applies, and
    // so of what those heads have in common.
    return answers.length > 0 && unifyTyped(resolved, generalize(answers), env);
  }

  // Whether a goal that is no premise reads facts that can be new: a data
  // goal inside a control goal, or a backward relation that reads them.
  readsNew(goal) {
    if (!(goal instanceof Struct || typeof goal === 'string')) return goal instanceof Var;
    const goalKey = key(goal);
    if (this.data.has(goalKey)) return this.mayBeNew(goal);
    if (CONTROL_KEYS.has(goalKey)) return goal.args.some((arg) => this.readsNew(arg));
    if (!this.backwardKeys.has(goalKey)) return false;
    let reads = this.readsMemo.get(goalKey);
    if (reads !== undefined) return reads;
    const seen = new Set([goalKey]);
    const walk = (item) => {
      if (!(item instanceof Struct || typeof item === 'string')) return item instanceof Var;
      const itemKey = key(item);
      if (this.data.has(itemKey)) return this.mayBeNew(item);
      if (CONTROL_KEYS.has(itemKey)) return item.args.some(walk);
      if (!this.backwardKeys.has(itemKey) || seen.has(itemKey)) return false;
      seen.add(itemKey);
      return this.clausesOf.get(itemKey).some(readsIn);
    };
    // A new fact with which the rest of the clause cannot hold is not read,
    // such as the equality of two literals where a unit is wanted.
    const readsIn = (clause) => clause.body.some((item) => {
      if (!(item instanceof Struct) || !this.data.has(key(item))) return walk(item);
      const env = new TypedEnv();
      return this.newPatterns(item, env).some((pattern) => {
        const mark = env.mark();
        const usable = unifyTyped(item, pattern, env) && clause.body.every((other) => other === item || this.holds(other, DEPTH, env));
        env.undo(mark);
        return usable;
      });
    });
    reads = this.clausesOf.get(goalKey).some(readsIn);
    this.readsMemo.set(goalKey, reads);
    return reads;
  }

  // A goal that is not a premise of a variant, with its data goals reading
  // old facts, or old and new ones. A deferred conclusion has no old facts.
  rewrite(goal, need) {
    if (goal instanceof Var) throw new Unsupported('a goal is a variable');
    if (!(goal instanceof Struct || typeof goal === 'string')) return goal;
    const goalKey = key(goal);
    if (this.above.has(goalKey)) return goal;
    if (this.data.has(goalKey)) {
      need(goal);
      return this.mayBeNew(goal) ? new Struct('or', [old(goal), goal]) : old(goal);
    }
    if (COLLECTING.has(goalKey)) return new Struct(goal.name, [goal.args[0], this.rewrite(goal.args[1], need), goal.args[2]]);
    if (CONTROL_KEYS.has(goalKey)) return new Struct(goal.name, goal.args.map((arg) => this.rewrite(arg, need)));
    return goal;
  }

  // Refuse a goal new facts can overturn: one that negates or collects what
  // can be new, itself or in the backward clauses it calls.
  settled(goal) {
    const called = new Set();
    const walk = (item) => {
      if (item instanceof Var) throw new Unsupported('a goal is a variable');
      if (!(item instanceof Struct || typeof item === 'string')) return;
      const k = key(item);
      if (this.data.has(k)) return;
      if (NEGATING.has(k)) {
        const inner = item.args[k === 'not/1' ? 0 : 1];
        if (this.readsNew(inner)) throw new Overturned(`it negates or collects ${key(inner)}, which can be new or reads facts that can be new`);
        walk(inner);
      } else if (CONTROL_KEYS.has(k)) {
        item.args.forEach(walk);
      } else if (this.backwardKeys.has(k) && !called.has(k) && !this.settledMemo.has(k)) {
        called.add(k);
        for (const clause of this.clausesOf.get(k)) clause.body.forEach(walk);
      }
    };
    walk(goal);
    // None of the relations it calls can be overturned.
    for (const k of called) this.settledMemo.add(k);
  }

  // Each variant of a forward rule: emit(heads, body, newIndex), the body a
  // list of [goal, mode], mode 'new', 'old' or null for a goal that is no
  // premise, and newIndex the position of the first new premise.
  variants(rule, emit) {
    const names = new Map();
    const suffix = `s${++fresh}`;
    const heads = rule.heads.filter((head) => head !== 'true').map((head) => freshTerm(head, suffix, names));
    const body = rule.body.map((goal) => freshTerm(goal, suffix, names));
    const data = body.map((goal, i) => this.data.has(key(goal)) ? i : -1).filter((i) => i >= 0);
    // A negation or collection of what can be new is refused whether or not
    // a variant survives: more facts could retract an old conclusion.
    for (const goal of body) this.settled(goal);
    // A goal that is no premise but reads new facts makes a variant new.
    const reading = body.some((goal) => !this.data.has(key(goal)) && this.readsNew(goal));
    const modes = new Array(body.length).fill(null);
    const env = new TypedEnv();
    let leaves = 0;
    const leaf = (count) => {
      if (!count && !reading) return;
      const mark = env.mark();
      try {
        for (const [i, goal] of body.entries()) if (modes[i] === null && !this.holds(goal, DEPTH, env)) return;
        if (byProperty(count) || byKind(count)) return;
        // An old premise kept before later premises bound it reads only the
        // old facts it still matches, and none ends the variant.
        for (const [i, goal] of body.entries()) {
          if (modes[i] !== 'old') continue;
          const facts = this.matches(goal, env, MANY);
          if (facts === null) continue;
          const left = novel(goal, facts);
          if (!left.length || !unifyTyped(goal, this.common(left), env)) return;
        }
        settled(count);
      } finally {
        env.undo(mark);
      }
    };
    // The old facts an old premise can match without making a new premise an
    // old fact too, as x = x is when x is a resource of the background: a new
    // fact is never an old one, and the variant whose premise is old has the
    // firing.
    const novel = (goal, facts) => {
      const own = variables(copyResolved(goal, env));
      const others = body.filter((_, i) => modes[i] === 'new').map((item) => copyResolved(item, env))
        .filter((item) => [...variables(item).keys()].every((name) => own.has(name)));
      if (!others.length) return facts;
      const left = facts.filter((fact) => {
        const mark = env.mark();
        try {
          return unifyTyped(goal, fact, env) && !others.some((item) => this.oldIds.has(identity(copyResolved(item, env))));
        } finally {
          env.undo(mark);
        }
      });
      return left.length === facts.length ? facts : left;
    };
    // A conclusion that copies the property of an old premise, as replacing a
    // literal by an equal one does, could have any property: a variant for
    // each property of the old facts that premise matches keeps it specific.
    // The same holds for the class of a type.
    const byProperty = (count) => {
      const keyedAt = (goal, at) => goal instanceof Struct && this.quads.has(key(goal)) && (at === 1 || isType(copyResolved(goal.args[1], env)))
        ? [...variables(copyResolved(goal.args[at], env)).keys()] : [];
      for (const at of [1, 2]) {
        const open = new Set(heads.flatMap((head) => keyedAt(head, at)));
        if (!open.size) continue;
        const i = body.findIndex((goal, k) => modes[k] === 'old' && keyedAt(goal, at).some((name) => open.has(name)));
        if (i < 0) continue;
        const goal = body[i];
        const found = new Map(this.matches(goal, env).map((fact) => [identity(fact.args[at]), fact.args[at]]));
        if (found.size > UNFOLD) continue;
        for (const term of found.values()) {
          const mark = env.mark();
          if (unifyTyped(goal.args[at], term, env)) leaf(count);
          env.undo(mark);
        }
        return true;
      }
      return false;
    };
    // Likewise a conclusion about any value of an old premise, such as a
    // literal of the background: a variant for each kind of value, so that
    // an integer is never taken for the equal of a string, nor an IRI for a
    // blank node.
    const byKind = (count) => {
      const loose = new Set();
      const resources = new Set();
      for (const head of heads) {
        if (!(head instanceof Struct)) continue;
        const quad = this.quads.has(key(head));
        for (const arg of quad ? [head.args[0], head.args[2]] : head.args) {
          const value = deref(arg, env);
          if (!(value instanceof Var) || isInteger(value)) continue;
          resources.add(value.name);
          if (quad) loose.add(value.name);
        }
      }
      if (!resources.size) return false;
      for (const [i, goal] of body.entries()) {
        if (modes[i] !== 'old') continue;
        const at = this.quads.has(key(goal)) ? [0, 2].find((k) => resources.has(deref(goal.args[k], env).name)) ?? -1
          : goal.args.findIndex((arg) => loose.has(deref(arg, env).name));
        if (at < 0) continue;
        const kinds = new Map();
        for (const fact of this.matches(goal, env)) {
          const kind = skeleton(fact.args[at], 4);
          kinds.set(kind, kinds.has(kind) ? generalize([kinds.get(kind), fact.args[at]]) : fact.args[at]);
        }
        if (kinds.size > UNFOLD) return false;
        for (const value of kinds.values()) {
          const mark = env.mark();
          if (unifyTyped(goal.args[at], value, env)) leaf(count);
          env.undo(mark);
        }
        return true;
      }
      return false;
    };
    const settled = () => {
      const resolved = body.map((goal) => copyResolved(goal, env));
      const premises = resolved.filter((_, i) => modes[i] === 'new' || modes[i] === 'old');
      const kept = heads.map((head) => copyResolved(head, env)).filter((head) => head === 'false' ||
        (!premises.some((goal) => identical(goal, head)) && !(isGround(head) && this.oldIds.has(identity(head)))));
      if (!kept.length) return;
      const list = [];
      let newIndex = -1;
      resolved.forEach((goal, i) => {
        if (modes[i] === 'fact') return;
        if (modes[i] === 'new' && newIndex < 0) newIndex = list.length;
        list.push([goal, modes[i], body[i]]);
      });
      emit(kept, list, newIndex, list.map(([, , original]) => original instanceof Struct ? original.args.map((arg) => arg instanceof Var) : []), rule.joined);
    };
    // The variables in the property, or rdf:type class, of the conclusions
    // and the other premises: unfolding an old premise that binds one makes
    // a pattern specific.
    const keyed = (i) => {
      const found = new Set();
      for (const term of [...heads, ...data.filter((j) => j !== i).map((j) => body[j])]) {
        if (!(term instanceof Struct) || !this.quads.has(key(term))) continue;
        const [, p, o] = term.args.map((arg) => copyResolved(arg, env));
        for (const name of variables(p).keys()) found.add(name);
        if (p instanceof Var || isType(p)) for (const name of variables(o).keys()) found.add(name);
      }
      return found;
    };
    const visit = (pending, count) => {
      if (++this.steps > STEPS) throw new Unsupported('its messages need too many specialized rules');
      if (!pending.length) return leaf(count);
      if (!count && !reading && !pending.some((i) => this.mayBeNew(body[i], env))) return;
      // The premise with the fewest alternatives first; none ends the search.
      let choice = null;
      for (const [at, i] of pending.entries()) {
        const goal = body[i];
        const patterns = this.newPatterns(goal, env);
        const facts = this.matches(goal, env, MANY);
        const any = facts === null || facts.length > 0;
        let unfold = facts !== null && facts.length > 0 && facts.length <= UNFOLD;
        if (unfold) {
          const names = keyed(i);
          unfold = [...variables(copyResolved(goal, env)).keys()].some((name) => names.has(name));
        }
        const branches = patterns.length + (unfold ? facts.length : any ? 1 : 0);
        if (!branches) return;
        if (choice === null || branches < choice.branches) choice = { at, i, patterns, facts, any, unfold, branches };
      }
      const { at, i, patterns, facts, any, unfold } = choice;
      const rest = pending.filter((_, k) => k !== at);
      const goal = body[i];
      for (const pattern of patterns) {
        const mark = env.mark();
        if (unifyTyped(goal, pattern, env)) {
          modes[i] = 'new';
          visit(rest, count + 1);
        }
        env.undo(mark);
      }
      // Old: possible only if a later premise can still be new.
      if (any && (count || reading || rest.some((j) => this.mayBeNew(body[j], env)))) {
        if (unfold) {
          for (const fact of facts) {
            const mark = env.mark();
            if (unifyTyped(goal, fact, env)) {
              modes[i] = 'fact';
              if (++leaves > LEAVES) throw new Unsupported(`rule ${rule.id} has too many specialized instances`);
              visit(rest, count);
            }
            env.undo(mark);
          }
        } else {
          // What all the old facts it matches share, such as the same
          // subject and object, still binds the premise.
          const mark = env.mark();
          if (facts !== null) unifyTyped(goal, this.common(facts), env);
          modes[i] = 'old';
          visit(rest, count);
          env.undo(mark);
        }
      }
      modes[i] = null;
    };
    visit(data, 0);
  }
}
