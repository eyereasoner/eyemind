// Explanations of LE and LN answers, in their own language, read from a checked
// proof. An answer is explained by the derivation its proof records: a call
// table's answer by expanding the table's call one level against the program,
// as the checker does, and taking the first solution that gives the answer;
// a derived fact by the firing its step records. Each condition of that
// solution is written through the document's templates, and each relation it
// used is explained in turn, below it. Nothing is searched for: inner calls
// are answered by the proof's own tables and listings.
import { caseStatements } from './cases.js';
import { Reliance, Settler, Unsettled } from './closure.js';
import { freshClause, variant } from './common.js';
import { callQuestions } from './fidelity.js';
import { answerHeading, leCase, leValue, sentence } from './le-answers.js';
import { subordinate } from './le-words.js';
import { checkProof, readProof } from './proof.js';
import { Env, EyemindError, Struct, Var, copyResolved, deref, freshTerm, isAnonymous, isGround, key, properListItems, unify, variables } from './terms.js';
import { write } from './writer.js';

const ANSWER = 'le:answer';
// Goals that test or thread, and say nothing a reader needs.
// Questions about cases, explained by the statements the cases rest on.
const ASKED = new Set(['certain/1', 'open_case/2']);
const SILENT = new Set(['le:scenario/1', 'is_var/1', 'is_nonvar/1', 'true/0']);
const AGGREGATE_WORDS = { 'le:sum': 'sum', 'le:count': 'count', 'le:average': 'average', 'le:min': 'min', 'le:max': 'max' };
const LN_AGGREGATE_WORDS = { 'le:sum': 'de som', 'le:count': 'het aantal', 'le:average': 'het gemiddelde', 'le:min': 'het minimum', 'le:max': 'het maximum' };
const OPERATORS = { add: '+', sub: '-', mul: '*', div: '/', floordiv: '//', mod: 'mod' };
const PRECEDENCE = { add: 1, sub: 1, mul: 2, div: 2, floordiv: 2, mod: 2 };
const COMPARISONS = { lt: '<', gt: '>', le: '=<', ge: '>=', eq: '=', ne: '!=' };

// The explanations of every answer of a Logical English run, as LE text: under
// each query's heading, each answer as a sentence followed by "because" and
// the conditions it rests on, each indented under the condition it explains.
// The proof is checked first; an explanation is only given for a checked one.
export function explainLe(loaded, document) {
  const { compiled, program } = loaded;
  const { dutch, locale } = compiled;
  if (compiled.abductive) throw new EyemindError('--explain does not explain answers that rest on assumptions; ask for the answers or a proof instead');
  if (compiled.queries.some((query) => query.flip)) throw new EyemindError('--explain does not explain flip queries; ask for the answers or a proof instead');
  const report = checkProof(program, document);
  if (!report.valid) throw new EyemindError(`the proof does not check, so it explains nothing: ${report.failures[0]?.detail ?? 'it is not valid'}`);
  const { claims, certificate, stepOf } = readProof(document);
  const settler = new Settler(program, {
    answers: (call) => certificate.calls.get(variant(call, true)) ?? null,
    facts: (goalKey) => certificate.listings.get(goalKey) ?? null,
  });
  for (const question of callQuestions(program, null, claims)) settler.answers(question);
  // Each answer of a checked table, with the table that lists it.
  const tableOf = new Map();
  for (const entry of settler.tables.values()) {
    for (const answer of entry.answers || []) {
      const id = variant(answer);
      if (!tableOf.has(id)) tableOf.set(id, entry);
    }
  }
  const explainer = new Explainer(program, compiled, settler, tableOf, stepOf, dutch, certificate);
  const { templates, scenarios, threaded, queries } = compiled;
  const found = new Map();
  for (const claim of claims) {
    if (!(claim instanceof Struct) || claim.name !== ANSWER) continue;
    const [name, ...rest] = claim.args;
    const scenario = threaded ? rest.shift() : null;
    const query = queries.find((q) => q.name === name);
    if (!query) continue;
    const id = `${scenario}\u0000${name}`;
    if (!found.has(id)) found.set(id, new Map());
    const text = sentence(query, rest, templates);
    if (!found.get(id).has(text)) found.get(id).set(text, explainer.answer(claim, text));
  }
  const blocks = [];
  for (const scenario of threaded ? scenarios : [null]) {
    for (const query of queries) {
      const answers = found.get(`${scenario}\u0000${query.name}`) ?? new Map();
      const lines = [answerHeading(query.name, scenario, dutch, locale)];
      [...answers.values()].forEach((explained, i) => lines.push(...(i ? ['', ...explained] : explained)));
      if (!answers.size) lines.push(`% ${locale?.phrases.noAnswers[0] ?? (dutch ? 'geen antwoorden' : 'no answers')}`);
      blocks.push(lines.join('\n'));
    }
  }
  return blocks.length ? blocks.join('\n\n') + '\n' : `% ${locale?.phrases.noQueries[0] ?? (dutch ? 'geen vragen' : 'no queries')}\n`;
}

// What a clause without a body gives as the conditions of its answer.
const FACT = Symbol('fact');

class Explainer {
  constructor(program, compiled, settler, tableOf, stepOf, dutch, certificate) {
    this.certificate = certificate;
    this.program = program;
    this.compiled = compiled;
    this.settler = settler;
    this.tableOf = tableOf;
    this.stepOf = stepOf;
    this.dutch = dutch;
    this.serial = 0;
    this.passes = new Map();
  }

  // An answer's lines: its sentence, then what it rests on. A query of one
  // condition is that condition, explained directly.
  answer(claim, text) {
    this.explained = new Set();
    const conditions = this.derivation(claim) ?? [];
    const relations = conditions.filter((c) => c.goal);
    const only = conditions.length === 1 && relations.length === 1 ? relations[0] : null;
    const lines = [text];
    const below = only ? this.because(only.goal) : conditions;
    this.lines(below, 1, lines);
    lines[lines.length - 1] += '.';
    return lines;
  }

  // The conditions a goal rests on, each { text, goal } where goal is a
  // relation to explain in turn, or null for a fact or a goal without a
  // derivation in the proof.
  because(goal) {
    const id = variant(goal);
    if (this.explained.has(id)) return null;
    this.explained.add(id);
    return this.unfolded(goal, this.derivation(goal));
  }

  // A relation unfolded into levels (NAME#k), or concluded through the base
  // relation of an "only if" rule (NAME:if), says the same as the goal it
  // explains: its own conditions stand in its place.
  unfolded(goal, conditions) {
    if (conditions === null) return null;
    const same = (other) => other && level(other) === level(goal) && (other.args ?? []).every((arg, i) => variant(arg) === variant(goal.args[i]));
    const flat = conditions.flatMap((condition) => same(condition.goal) ? this.unfolded(condition.goal, this.derivation(condition.goal)) ?? [] : [condition]);
    return flat.length ? flat : null;
  }

  lines(conditions, depth, out) {
    (conditions ?? []).forEach((condition, i) => {
      const connective = this.compiled.locale?.phrases[i ? 'and' : 'because'][0] ?? (this.dutch ? (i ? 'en' : 'omdat') : (i ? 'and' : 'because'));
      out.push(`${'    '.repeat(depth)}${connective} ${condition.text}`);
      const below = condition.goal ? this.because(condition.goal) : condition.conditions;
      if (below) this.lines(below, depth + 1, out);
    });
  }

  derivation(goal) {
    if (ASKED.has(key(goal))) return this.cases(goal.args[0]);
    const goalKey = key(goal);
    // A derived fact, or an answer of a tabled call, rests on its step.
    const step = this.settler.derivedKeys.has(goalKey) || this.program.tabled.has(goalKey) ? this.stepOf(goal) : undefined;
    if (step) return this.fired(goal, step);
    const id = variant(goal);
    const entry = this.tableOf.get(id);
    if (!entry) return null;
    for (const clause of this.program.groups.get(goalKey) || []) {
      if (clause.forward) continue;
      const found = this.solution(entry, clause, id);
      // A fact of the program, or of a scenario, rests on nothing.
      if (found === FACT) return null;
      if (found) return found;
    }
    return null;
  }

  // What a case analysis rests on: each statement it splits, with the
  // conditions of the rule or fact that states it. A sentence no case decides
  // rests on what derives it.
  cases(asked) {
    const about = asked.name === 'never' ? asked.args[0] : asked;
    const statements = caseStatements(this.certificate, about);
    if (!statements) return this.derivation(asked);
    const writer = new Writer(this.compiled, new Env(), new Map(), this.dutch, { head: 'true', body: [] });
    return statements.map((statement) => {
      const uses = (this.stepOf(statement)?.uses ?? []).filter((use) => typeof use === 'string' || (!use.name.includes(':') && !PRIMITIVE_WORDS.has(use.name)));
      return { text: writer.statement(properListItems(statement.args[1])),
        conditions: uses.filter((use) => writer.template(use)).map((use) => ({ text: writer.condition(use), goal: use })) };
    });
  }

  // The conditions of the first solution a clause gives for one answer of a
  // table, FACT for a clause without a body, or undefined. The solutions met
  // on the way to it are kept, and the search goes on from there for the next
  // answer: a table's answers are found in one pass over them.
  solution(entry, clause, id) {
    if (!this.passes.has(entry)) this.passes.set(entry, new Map());
    const passes = this.passes.get(entry);
    if (!passes.has(clause)) passes.set(clause, { met: new Map(), rest: this.solutions(entry, clause) });
    const { met, rest } = passes.get(clause);
    while (!met.has(id)) {
      const { done, value } = rest.next();
      if (done) return undefined;
      if (!met.has(value[0])) met.set(...value);
    }
    return met.get(id);
  }

  // Each solution of a clause for a table's call: its answer and conditions.
  * solutions(entry, clause) {
    const env = new Env();
    const [head, body, names] = freshClause(clause, `explain${++this.serial}`);
    const call = freshTerm(entry.call, `call${this.serial}`);
    if (!unify(call, head, env)) return;
    const answer = () => variant(copyResolved(call, env));
    if (!body.length) yield [answer(), FACT];
    else yield* this.described(clause, body, env, names, (conditions) => [answer(), conditions]);
  }

  // A derived fact rests on the firing its step records: the rule, with the
  // step's bindings, solved again over the proof's tables and listings.
  fired(goal, step) {
    const id = step.by instanceof Struct && step.by.name === 'clause' ? Number(step.by.args[0]) : null;
    const clause = id === null ? null : this.program.byId.get(id) ?? this.program.byId.get(BigInt(id));
    if (!clause) return null;
    const env = new Env();
    const [head, body, names] = freshClause(clause, `explain${++this.serial}`);
    if (!unify(head, goal, env)) return null;
    for (const pair of step.bindings) {
      const [name, value] = pair instanceof Struct ? pair.args : pair;
      if (names.has(name) && !unify(names.get(name), freshTerm(value, `bound${this.serial}`), env)) return null;
    }
    for (const conditions of this.described(clause, body, env, names, (found) => found)) return conditions;
    return null;
  }

  // What take makes of the conditions of each solution of a body, written
  // while its bindings hold.
  * described(clause, body, env, names, take) {
    const path = [];
    try {
      for (const _ of this.all(body, 0, env, path)) yield take(this.describe(clause, path, env, names)); // eslint-disable-line no-unused-vars
    } catch (error) {
      // A goal the proof's tables cannot settle leaves the goal unexplained.
      if (!(error instanceof EyemindError) && !(error instanceof Unsettled)) throw error;
    }
  }

  * all(goals, index, env, path) {
    if (index === goals.length) {
      yield;
      return;
    }
    for (const _ of this.walk(goals[index], env, path)) yield* this.all(goals, index + 1, env, path); // eslint-disable-line no-unused-vars
  }

  // A goal solved as the checker solves it, with each solved condition kept
  // on the path while its solution holds; "and" and "or" are walked here, so
  // the path shows which alternative held.
  * walk(goal, env, path) {
    goal = deref(goal, env);
    const goalKey = goal instanceof Struct ? key(goal) : null;
    if (goalKey === 'and/2') {
      for (const _ of this.walk(goal.args[0], env, path)) yield* this.walk(goal.args[1], env, path); // eslint-disable-line no-unused-vars
      return;
    }
    if (goalKey === 'or/2') {
      yield* this.walk(goal.args[0], env, path);
      yield* this.walk(goal.args[1], env, path);
      return;
    }
    // An answer of a tabled call holds by its step, as a replay reads it.
    if (goalKey !== null && this.program.tabled.has(goalKey)) {
      const instance = copyResolved(goal, env);
      if (isGround(instance) && this.stepOf(instance)) {
        path.push(goal);
        try {
          yield;
        } finally {
          path.pop();
        }
        return;
      }
    }
    // A relation forward rules derive is read from the proof's listing, as a
    // replay reads it; other calls come from the proof's tables.
    const derived = goalKey !== null && this.settler.derivedKeys.has(goalKey);
    const solutions = derived ? this.settler.expand(goal, env, new Reliance()) : this.settler.solve(goal, env, new Reliance());
    for (const _ of solutions) { // eslint-disable-line no-unused-vars
      path.push(goal);
      try {
        yield;
      } finally {
        path.pop();
      }
    }
  }

  // The solved conditions in English. A helper that computes a value for a
  // later condition, such as a collection for its sum, is written there.
  describe(clause, path, env, names) {
    const writer = new Writer(this.compiled, env, names, this.dutch, clause);
    const conditions = [];
    for (const goal of path) {
      const goalKey = key(goal);
      if (SILENT.has(goalKey)) continue;
      const text = writer.condition(goal);
      if (text === null) continue;
      const relation = typeof goal === 'string' || !goal.name.startsWith('le:') && !PRIMITIVE_WORDS.has(goal.name) &&
        (this.program.groups.has(goalKey) || this.settler.derivedKeys.has(goalKey));
      conditions.push({ text, goal: relation ? copyResolved(goal, env) : null });
    }
    return conditions;
  }
}

// The relation of a goal, without the level an unfolding gives it.
const level = (goal) => typeof goal === 'string' ? `${goal}/0` : `${goal.name.replace(/#\d+$/, '').replace(/:if$/, '')}/${goal.args.length}`;
const ID = /^[A-Z][A-Z0-9]{0,5}$/;
const PRIMITIVE_WORDS = new Set(['not', 'findall', 'findall_sorted', 'is', 'compare', 'unify', 'not_unify', 'not_identical', ...Object.keys(COMPARISONS)]);

// Terms and conditions in English, with the bindings of one solution. A
// variable that is still open is written as the phrase it was named by: "a
// charge" the first time, "the charge" after; an anonymous one as the noun of
// its template's place.
class Writer {
  constructor(compiled, env, names, dutch, clause) {
    this.compiled = compiled;
    this.env = env;
    this.dutch = dutch;
    this.locale = compiled.locale;
    this.and = this.locale?.phrases.and[0] ?? (dutch ? 'en' : 'and');
    this.or = this.locale?.phrases.or[0] ?? (dutch ? 'of' : 'or');
    this.names = new Map([...names].map(([name, variable]) => [variable, name]));
    this.wording = new Map();
    if (compiled.variableWording && [...names.values()].some(isAnonymous)) {
      // The proof uses the anonymous LS names. Recover the wording from
      // this clause's source variables, by the names used to rename it apart.
      const original = variables(clause.head);
      for (const goal of clause.body) variables(goal, original);
      for (const [name, variable] of original) {
        const wording = isAnonymous(variable) && compiled.variableWording.get(variable);
        if (wording) this.wording.set(name, wording);
      }
    }
    this.pending = new Map();
    this.seen = new Set();
  }

  phrase(variable, noun = null) {
    const name = this.names.get(variable);
    const wording = this.wording.get(name);
    // A variable named by an id, such as T, is written as its id.
    if (wording?.id) return wording.id;
    // A pronoun is written as the source writes it, each time: alguém.
    if (wording?.pronoun) return wording.noun;
    if (name && ID.test(name)) return name;
    const words = wording?.noun ?? (name && !name.startsWith('_') && !name.endsWith('_')
      ? name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase() : noun ?? (this.dutch ? 'zaak' : 'something'));
    if (this.locale) {
      if (!wording?.noun && !noun && (!name || name.startsWith('_') || name.endsWith('_'))) return this.locale.phrases.nominal[0];
      const article = this.seen.has(variable) ? wording?.definite ?? this.locale.definite[0] : wording?.article ?? this.locale.articles[0];
      this.seen.add(variable);
      return article.endsWith("'") ? article + words : `${article} ${words}`;
    }
    if (this.seen.has(variable)) return `${wording?.definite ?? (this.dutch ? 'de' : 'the')} ${words}`;
    this.seen.add(variable);
    if (this.dutch) return `een ${words}`;
    if (wording?.article === 'a' || wording?.article === 'an') return `${wording.article} ${words}`;
    return /^[aeiou]/.test(words) ? `an ${words}` : `a ${words}`;
  }

  value(term, noun = null, minPrecedence = 0) {
    // A value a helper computed is written as the formula it came from.
    const pending = term instanceof Var ? this.pending.get(term) : null;
    term = pending instanceof Struct ? pending : deref(term, this.env);
    if (term instanceof Var) return this.phrase(term, noun);
    if (term instanceof Struct && OPERATORS[term.name] && term.args.length === 2) {
      // LE reads operators of equal precedence from left to right. Keep a
      // grouped right operand even for + and *, since floats can round.
      const precedence = PRECEDENCE[term.name];
      const left = this.value(term.args[0], null, precedence);
      const right = this.value(term.args[1], null, precedence + 1);
      const text = `${left} ${OPERATORS[term.name]} ${right}`;
      return precedence < minPrecedence ? `(${text})` : text;
    }
    if (term instanceof Struct && (term.name === 'min' || term.name === 'max') && term.args.length === 2) {
      if (this.locale) return `${term.name}(${term.args.map((arg) => this.value(arg)).join(', ')})`;
      const bound = term.name === 'min' ? 'minimum' : 'maximum';
      return `${this.dutch ? `het ${bound} van` : `the ${bound} of`} ${this.value(term.args[0])} ${this.and} ${this.value(term.args[1])}`;
    }
    if (term instanceof Struct && term.name === 'neg' && term.args.length === 1) return `-${this.value(term.args[0], null, 4)}`;
    if (term instanceof Struct && term.name === 'round') return `round(${term.args.map((arg) => this.value(arg)).join(', ')})`;
    if (term instanceof Struct && this.template(term)) return this.relation(term);
    return leValue(copyResolved(term, this.env), this.compiled.templates);
  }

  // The template of a relation, and the arguments of its places. A relation
  // compiled for a level (NAME#k), an "only if" rule (NAME:if), a source scope
  // (NAME:sc) or assumptions (NAME:ab) reads as NAME; the last two take one
  // more argument, which no place shows.
  template(term) {
    if (typeof term === 'string') term = new Struct(term, []);
    const name = term.name.replace(/#\d+$/, '').replace(/:(if|sc|ab|w)$/, '');
    let args = this.compiled.threaded ? term.args.slice(1) : term.args;
    if (/:(sc|ab|w)$/.test(term.name)) args = args.slice(0, -1);
    const template = this.compiled.templates.find((t) => t.name === name && t.arity === args.length);
    return template ? { template, args } : null;
  }

  relation(term, embedded = false) {
    const { template, args } = this.template(term) ?? { template: null, args: this.compiled.threaded ? term.args.slice(1) : term.args };
    if (!template) {
      if (term.name === 'is_a' && args.length === 2) return `${this.value(args[0])} ${this.locale?.phrases.isA[0] ?? (this.dutch ? 'is een' : 'is a')} ${this.value(args[1])}`;
      if (term.name === 'is_admissible_under' && args.length === 2) return this.localized('admissible', args)
        ?? `${this.value(args[0])} ${this.dutch ? 'is toelaatbaar onder' : 'is admissible under'} ${this.value(args[1])}`;
      return write(copyResolved(term, this.env));
    }
    let n = 0;
    const words = template.parts.map((p) => p.place ? { ...p, text: this.value(args[n++], p.name) } : p);
    return (embedded ? subordinate(words, this.compiled.templates.code) : words).map((p) => p.text).join(' ');
  }

  // A sentence after "that", with the word order it has there.
  sentence(goal) {
    goal = deref(goal, this.env);
    if (goal.name === 'never') return `${this.compiled.templates.caseWords.neverNested} ${this.sentence(goal.args[0])}`;
    return this.template(goal) ? this.relation(goal, true) : this.conjunction(goal);
  }

  // A statement a case splits: of its sentences, at least one holds.
  statement(literals) {
    const heads = literals.filter((literal) => literal.name !== 'never'), denied = literals.filter((literal) => literal.name === 'never').map(({ args }) => args[0]);
    const says = (list, word, embedded = false) => list.map((atom) => (embedded ? this.sentence(atom) : this.conjunction(atom))).join(` ${word} `);
    const never = this.compiled.templates.caseWords.never;
    if (!heads.length) return `${never} ${says(denied, this.and, true)}`;
    const when = this.locale?.phrases.if[0] ?? (this.dutch ? 'als' : 'if');
    return says(heads, this.or) + (denied.length ? ` ${when} ${says(denied, this.and, true)}` : '');
  }

  localized(op, args) {
    const form = this.locale?.builtins.find(([name]) => name === op)?.[1];
    if (!form) return null;
    let i = 0;
    return form.replaceAll('*x*', () => this.value(args[i++]));
  }

  // A condition as a sentence, or null when it only computes a value that a
  // later condition writes.
  condition(goal) {
    if (typeof goal === 'string') return this.template(goal) ? this.relation(goal) : null;
    let { name, args } = goal;
    if (name === 'le:is') name = 'is';
    if (name === 'le:numeric_compare') [name, ...args] = args;
    if (name === 'not' && args.length === 1) {
      const inner = this.conjunction(args[0]);
      return inner === null ? null : `${this.locale?.phrases.not[0] ?? (this.dutch ? 'het is niet zo dat' : 'it is not the case that')} ${inner}`;
    }
    const { caseWords } = this.compiled.templates;
    if ((name === 'never' || name === 'certain') && args.length === 1) return `${caseWords[name]} ${this.sentence(args[0])}`;
    if (name === 'open_case' && args.length === 2) {
      const found = deref(args[1], this.env);
      return `${caseWords.openWhether} ${this.sentence(args[0])}` + (found instanceof Var ? '' : `, ${caseWords.asIn} ${leCase(copyResolved(found, this.env), this.compiled.templates)}`);
    }
    if (name === 'le:member' && args.length === 2) return this.localized('member', args)
      ?? `${this.value(args[0])} ${this.dutch ? 'zit in' : 'is in'} ${this.value(args[1])}`;
    if (name === 'le:graph_contains' && args.length === 4) {
      const [graph, subject, predicate, object] = args.map((arg) => this.value(arg));
      return `${graph} ${this.dutch ? 'bevat de triple' : 'contains the triple'} (${subject}, ${predicate}, ${object})`;
    }
    if (name === 'le:reverse' && args.length === 2) return `${this.value(args[1])} ${this.dutch ? 'is de omkering van' : 'is the reverse of'} ${this.value(args[0])}`;
    if (name === 'le:append' && args.length === 3) return this.dutch
      ? `${this.value(args[0])} gevolgd door ${this.value(args[1])} geeft ${this.value(args[2])}`
      : `appending ${this.value(args[0])} then ${this.value(args[1])} gives ${this.value(args[2])}`;
    if ((name === 'findall' || name === 'findall_sorted') && args.length === 3) {
      const list = deref(args[2], this.env);
      const item = deref(args[0], this.env);
      const named = item instanceof Var ? this.names.get(item) : undefined;
      const wording = this.wording.get(named);
      const each = wording?.id ?? wording?.noun ??
        (named === undefined ? null : ID.test(named) ? named : named.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase());
      if (item instanceof Var) this.seen.add(item);
      const eachWord = this.locale?.words.ofEach[0].at(-1) ?? (this.dutch ? 'elke' : 'each');
      const delimiter = this.locale?.phrases.suchThat[0] ?? (this.dutch ? 'waarvoor' : 'such that');
      const such = `${eachWord} ${each ?? this.value(item)} ${delimiter} ${this.conjunction(args[1])}`;
      this.pending.set(args[2] instanceof Var ? args[2] : list, { such });
      return null;
    }
    if (AGGREGATE_WORDS[name] && args.length === 2) {
      const collected = this.collected(args[0]);
      const total = this.value(args[1]);
      if (this.locale) {
        const words = this.locale.phrases, op = AGGREGATE_WORDS[name], of = this.locale.words.ofEach[0].slice(0, -1).join(' ');
        return collected ? `${total} ${words.isThe[0]} ${words[op][0]} ${of} ${collected.such} [${collected.items}]`
          : `${total} = ${op}(${this.value(args[0])})`;
      }
      if (this.dutch) {
        if (collected) return `${total} is ${LN_AGGREGATE_WORDS[name]} van ${collected.such}, namelijk ${collected.items}`;
        return name === 'le:count' ? `de lengte van ${this.value(args[0])} is ${total}` : `${total} is ${LN_AGGREGATE_WORDS[name]} van ${this.value(args[0])}`;
      }
      if (collected) return `${total} is the ${AGGREGATE_WORDS[name]} of ${collected.such}, namely ${collected.items}`;
      return name === 'le:count' ? `the length of ${this.value(args[0])} is ${total}` : `${total} is the ${AGGREGATE_WORDS[name]} of ${this.value(args[0])}`;
    }
    if (name === 'le:divide' && args.length === 3) {
      // The quotient is written where the formula that divides uses it.
      const formula = new Struct('div', args.slice(0, 2));
      if (args[2] instanceof Var) {
        this.pending.set(args[2], formula);
        return null;
      }
      return `${this.value(args[2])} = ${this.value(formula)}`;
    }
    if (name === 'le:days_after' && args.length === 3) return this.localized('daysAfter', args) ?? (this.dutch
      ? `${this.value(args[0])} valt ${this.value(args[1])} dagen na ${this.value(args[2])}`
      : `${this.value(args[0])} is ${this.value(args[1])} days after ${this.value(args[2])}`);
    if (name === 'is' && args.length === 2) {
      // The minimum and maximum read as their built-in templates do.
      const formula = deref(args[1], this.env);
      if (formula instanceof Struct && (formula.name === 'min' || formula.name === 'max') && formula.args.length === 2) {
        return this.localized(formula.name === 'min' ? 'minimum' : 'maximum', [...formula.args, args[0]])
          ?? `${this.value(formula)} is ${this.value(args[0])}`;
      }
      const right = this.value(args[1]);
      const left = this.value(args[0]);
      return left === right ? null : `${left} = ${right}`;
    }
    if (name === 'compare' && args.length === 3) {
      const op = deref(args[0], this.env);
      const [a, b] = [this.value(args[1]), this.value(args[2])];
      const date = (t) => { t = deref(t, this.env); return t instanceof Struct && t.name === 'date'; };
      const days = this.dutch ? { '<': 'valt voor', '>': 'valt na', '=': 'valt op dezelfde dag als' }
        : { '<': 'is before', '>': 'is after', '=': 'is the same day as' };
      const symbols = { '<': '<', '>': '>', '=': '=' };
      const words = !this.locale && (date(args[1]) || date(args[2])) ? days : symbols;
      return `${a} ${words[op] ?? op} ${b}`;
    }
    if (COMPARISONS[name] && args.length === 2) return `${this.value(args[0])} ${COMPARISONS[name]} ${this.value(args[1])}`;
    if (name === 'unify' && args.length === 2) {
      // Equating a term with itself, as a rule does to build or take apart a
      // list, says nothing once both sides are known.
      const [left, right] = [this.value(args[0]), this.value(args[1])];
      return left === right ? null : `${left} = ${right}`;
    }
    if ((name === 'not_unify' || name === 'not_identical') && args.length === 2) return this.localized('different', args)
      ?? `${this.value(args[0])} ${this.dutch ? 'verschilt van' : 'is different from'} ${this.value(args[1])}`;
    if (name.startsWith('le:') && !this.template(goal)) return null;
    return this.relation(goal);
  }

  // The items a collection gathered, for the aggregate that takes them.
  collected(list) {
    const pending = this.pending.get(list instanceof Var ? list : deref(list, this.env));
    if (!pending || pending instanceof Struct) return null;
    const items = copyResolved(list, this.env);
    const values = [];
    let rest = items;
    while (rest instanceof Struct && rest.name === '.' && rest.args.length === 2) {
      values.push(leValue(rest.args[0], this.compiled.templates));
      rest = rest.args[1];
    }
    const namely = !values.length ? (this.locale ? '' : this.dutch ? 'geen' : 'none')
      : values.length === 1 ? values[0] : `${values.slice(0, -1).join(', ')} ${this.and} ${values.at(-1)}`;
    return { such: pending.such, items: namely };
  }

  // A goal under a negation or a collection, its parts joined by "and" and "or".
  conjunction(goal) {
    goal = deref(goal, this.env);
    if (goal instanceof Struct && (goal.name === 'and' || goal.name === 'or') && goal.args.length === 2) {
      const parts = goal.args.map((arg) => this.conjunction(arg)).filter((part) => part !== null);
      return parts.join(` ${goal.name === 'and' ? this.and : this.or} `) || null;
    }
    if (goal instanceof Struct && SILENT.has(key(goal))) return null;
    if (Array.isArray(goal)) return goal.map((g) => this.conjunction(g)).filter((p) => p !== null).join(` ${this.and} `);
    return goal instanceof Struct || (typeof goal === 'string' && this.template(goal)) ? this.condition(goal) : this.value(goal);
  }
}
