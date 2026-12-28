// The check of a proof: the answers of the original questions, from call
// tables checked against the source program, are exactly the claims, and
// every derived fact those answers rest on replays the firing its steps
// record. These searches start from the original calls, before any final
// substitution, so they see the bindings a run saw.
import { PRIMITIVE_KEYS, isWhenGround, primitive, waits } from './builtins.js';
import { isCaseWork } from './cases.js';
import { Settler, markUsed, plainGenerators } from './closure.js';
import { freshClause, isInstance, sameVariant, text, variant } from './common.js';
import { goalTerm } from './goals.js';
import {
  Env, EyemindError, Struct, conjunction, copyResolved, deref, flattenConjunction, freshTerm, isCallable,
  isGround, isTerm, key, listFromItems, unify, variables,
} from './terms.js';
import { Lettering, write } from './writer.js';

const instance = (goal, pattern) => isInstance(goal, pattern, 'callQuestion');
const GROUND_SUPPORT = Symbol('ground support');

// The original questions of Section 8.6, without specializing them to claims.
// A halted run answers none of them.
export function callQuestions(program, goals, claims) {
  if (claims.includes('false')) return [];
  let questions = (goals || []).map(goalTerm);
  if (!questions.length) {
    questions = program.forward.filter((clause) => clause.heads.includes('true'))
      .map((clause) => conjunction(clause.body));
    if (!questions.length) questions = program.forward.flatMap((clause) => clause.plainHeads)
      .filter((head) => head !== 'true' && head !== 'false' && !(program.hasCases && isCaseWork(head)));
  }
  const seen = new Set();
  return questions.filter((question) => {
    const id = variant(question, true);
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

// A function telling whether a derived fact is the conclusion of a firing
// that a search makes, replaying in source order the firing its step
// records. Each goal runs with the bindings of that point of the search, so
// a test of whether a variable is bound sees what the search saw. Primitives
// run; other goals are answered by the call tables, through Settler.answers,
// which refuses an order resting on a listing. A call whose search consults
// derived facts follows its use's step instead, never in a cycle, so derived
// facts support each other only through steps. A use is compared with what
// its goal can still become, since steps show goals after the whole
// solution's bindings. A goal of a tabled relation always follows its step,
// and so does a call whose search consults the table of one: tables may
// depend on themselves through a tabled call, and only steps show that an
// answer does not support itself. stepOf(goal) gives the recorded
// justification and uses of a goal, or nothing; used collects the tables and
// listings the replays consult. The function returned replays a listed fact;
// its answer property, an answer of a tabled call.
export function replayer(program, settler, stepOf, used, spellings) {
  const confirmed = new Map();
  const active = new Set();
  const settledCalls = new Map();
  // The steps a firing's replay followed, each as [replayed, recorded]: once
  // the whole firing has replayed, each must be its step up to renaming.
  let followed = [];
  const exactly = ([replayed, recorded], env) => sameVariant(copyResolved(replayed, env), recorded);
  let serial = 0;
  const fresh = (term) => (isGround(term) ? term : freshTerm(term, `replay${++serial}`, undefined, true));
  // An answer's variables are pattern variables only when its search read
  // the inspected rules or a derived pattern.
  const answer = (outcome, item) => (isGround(item) ? item : freshTerm(item, `${outcome.inspected ? 'inspect' : 'replay'}${++serial}`));
  // A rule appended by a template replays as its full body, generator first.
  // Witnesses that depend on a captured context are not recomputed here.
  const supportedRule = (clause) => clause &&
    clause.scopeIds.every((id) => program.byId.has(id)) && plainGenerators(program, clause) &&
    (clause.parentId !== null || clause.captures === null) &&
    !((clause.parentId !== null || clause.templates.length) && clause.witnessNames.length);
  function compatible(goal, use, env) {
    // Trial unification must not undo compression of existing bindings.
    goal = copyResolved(goal, env);
    const mark = env.mark();
    const agrees = unify(goal, fresh(use), env);
    env.undo(mark);
    return agrees;
  }
  // Keep deep recorded derivations off the host stack.
  function finish(start) {
    const pending = [start];
    let value;
    while (pending.length) {
      const next = pending[pending.length - 1].next(value);
      if (next.done) {
        value = next.value;
        pending.pop();
      } else {
        pending.push(next.value);
        value = undefined;
      }
    }
    return value;
  }
  // A step's bindings name distinct variables of its clause, each with a
  // value that agrees with what the replay gave it; they bind nothing.
  function bound(step, names, env) {
    const pairs = step.bindings.map((pair) => (pair instanceof Struct ? pair.args : pair));
    if (new Set(pairs.map(([name]) => name)).size !== pairs.length) return false;
    const values = fresh(new Struct('bindings', pairs.map(([, value]) => value))).args;
    const mark = env.mark();
    const agrees = pairs.every(([name], i) => typeof name === 'string' && names.has(name) && unify(names.get(name), values[i], env));
    env.undo(mark);
    return agrees;
  }
  // A goal answered by the call tables with the bindings it has: true when
  // an answer agrees with the use; null when its search consults derived
  // facts, whose support only steps show.
  function answered(goal, use, env) {
    const call = copyResolved(goal, env);
    const id = variant(call, true);
    let outcome = settledCalls.get(id);
    if (outcome === undefined) {
      const checked = settler.answers(call);
      if (checked.status === 'unsettled') return null;
      if (checked.listings.length || (checked.status === 'settled' && checked.tabled)) {
        // A replay of a positive goal follows its step when its search reads
        // derived facts, even if a halt left their listing unfinished.
        // The calls of controls that need closure still require settled tables.
        settledCalls.set(id, null);
        return null;
      }
      if (checked.status === 'settled') markUsed(used, checked);
      else for (const item of checked.tables) used.tables.add(item);
      if (checked.status !== 'settled') return false;
      // Dependencies have already been checked and marked used for this call.
      outcome = { answers: checked.answers, inspected: checked.inspected };
      settledCalls.set(id, outcome);
    }
    if (outcome === null) return null;
    // The answer that is the use, up to renaming, is the one the firing
    // took; failing that, the first that can still become it.
    for (const exact of [true, false]) {
      for (const item of outcome.answers) {
        const mark = env.mark();
        if (unify(goal, answer(outcome, item), env) && compatible(goal, use, env) &&
            (!exact || sameVariant(copyResolved(goal, env), use))) return true;
        env.undo(mark);
      }
    }
    return false;
  }
  // A body's goals, each against its use at the same written position, in
  // the order of goal search (LS-SPEC Section 8.1): a goal that waits is set
  // aside, the goals set aside are tried again before each next goal, and
  // when no written goal is left, a when_ground set aside runs. Any other
  // goal still set aside would have raised an error, which no proof records.
  function* all(goals, uses, env, replayed) {
    if (goals.length !== uses.length) return false;
    let next = 0;
    let waiting = [];
    while (true) {
      let position = waiting.find((p) => !waits(goals[p], env));
      if (position === undefined && next < goals.length) {
        position = next++;
        if (waits(goals[position], env)) {
          waiting = [...waiting, position];
          continue;
        }
      } else if (position === undefined) {
        if (!waiting.length) return true;
        position = waiting.find((p) => isWhenGround(goals[p], env));
        if (position === undefined) return false;
      }
      waiting = waiting.filter((p) => p !== position);
      const solved = yield one(goals[position], uses[position], env);
      if (!solved) return false;
      // These uses name the fact or tabled answer itself. A bound argument
      // of the call can have the other sign of zero and still match it.
      replayed[position] = solved === GROUND_SUPPORT ? uses[position] : goals[position];
    }
  }
  function* one(goal, use, env, direct = false) {
    goal = deref(goal, env);
    if (!isCallable(goal) || !isCallable(use)) return false;
    const goalKey = key(goal);
    if (goalKey !== key(use)) return false;
    if (PRIMITIVE_KEYS.has(goalKey)) {
      // A comparison of variables orders them by name, which renaming changes.
      if (goalKey === 'compare/3' && (!isGround(goal.args[1], env) || !isGround(goal.args[2], env))) return false;
      try {
        for (const _ of primitive(goal, env)) { // eslint-disable-line no-unused-vars
          if (compatible(goal, use, env)) return true;
        }
      } catch (error) {
        if (!(error instanceof EyemindError)) throw error;
      }
      return false;
    }
    if (['once/1', 'not/1', 'findall/3', 'findall_sorted/3'].includes(goalKey)) {
      const outcome = settler.answers(copyResolved(goal, env));
      markUsed(used, outcome);
      if (outcome.status !== 'settled' || !outcome.answers.length) return false;
      return unify(goal, answer(outcome, outcome.answers[0]), env) && compatible(goal, use, env);
    }
    // An answer of a tabled relation is ground and replays once, whatever
    // its caller.
    if (!direct && program.tabled.has(goalKey)) {
      if (!isGround(use) || !(yield tabledAnswer(use)) || !unify(goal, fresh(use), env)) return false;
      return GROUND_SUPPORT;
    }
    const decided = answered(goal, use, env);
    if (decided !== null) return decided;
    if (goalKey === 'call/1' || goalKey === 'when_ground/2' || goalKey === 'or/2') {
      const step = stepOf(use);
      if (!step || step.by !== 'control' || step.bindings.length) return false;
      const used = step.uses.map((item) => spellings.spell(item));
      const sides = goalKey === 'call/1' ? [0] : goalKey === 'when_ground/2' ? [1] : [0, 1];
      const side = sides.find((i) => {
        const parts = flattenConjunction(use.args[i]);
        return parts.length === used.length && parts.every((part, j) => text(part) === used[j]);
      }) ?? sides.find((i) => {
        const parts = flattenConjunction(use.args[i]);
        return parts.length === used.length && parts.every((part, j) => text(part) === used[j] ||
          (isGround(part) && isGround(step.uses[j]) && unify(part, step.uses[j], env)));
      });
      if (side === undefined) return false;
      const parts = flattenConjunction(goal.args[side]);
      const replayed = [];
      if (!(yield all(parts, step.uses, env, replayed))) return false;
      followed.push([new Struct('step', [goal, ...replayed]), new Struct('step', [use, ...step.uses])]);
      return true;
    }
    const step = stepOf(use);
    if (!step || !isTerm(step.by, 'clause', 1)) return false;
    const clause = program.byId.get(Number(step.by.args[0]));
    if (!supportedRule(clause)) return false;
    if (clause.forward) {
      if (!(yield fact(use)) || !unify(goal, freshTerm(use, `pattern${++serial}`), env)) return false;
      return isGround(use) ? GROUND_SUPPORT : true;
    }
    const [head, body, names] = freshClause(clause, `replay${++serial}`, true);
    if (!body.length) return unify(goal, head, env) && bound(step, names, env) && compatible(goal, use, env);
    const id = spellings.spell(use);
    if (active.has(id)) return false;
    active.add(id);
    // A generator ran before any caller: its premises replay before the head
    // meets the call.
    const prefix = clause.prefixLength;
    const generator = [], replayed = [];
    const solved = step.uses.length === body.length && (yield all(body.slice(0, prefix), step.uses.slice(0, prefix), env, generator)) &&
      unify(goal, head, env) && (yield all(body.slice(prefix), step.uses.slice(prefix), env, replayed)) &&
      bound(step, names, env) && compatible(goal, use, env);
    if (solved) followed.push([new Struct('step', [head, ...generator, ...replayed]), new Struct('step', [use, ...step.uses])]);
    active.delete(id);
    return solved;
  }
  // A listed fact: a firing of the forward rule its step cites.
  function* fact(goal) {
    const id = spellings.spell(goal);
    if (confirmed.has(id)) return confirmed.get(id);
    if (active.has(id)) return false;
    const step = stepOf(goal);
    const clause = step && isTerm(step.by, 'clause', 1) ? program.byId.get(Number(step.by.args[0])) : null;
    let holds = false;
    // A fact that backward rules also derive, as when a question concludes
    // the very goal it asks, can have that derivation as its step.
    if (clause && !clause.forward) {
      holds = (yield tabledAnswer(goal)) && concluded(goal);
      confirmed.set(id, holds);
      return holds;
    }
    // A restricted firing rests on what was known when it fired, which the
    // certified order of its listing shows.
    if (supportedRule(clause) && clause.forward && (clause.guard === null || settler.orderedListing(key(goal)).ordered)) {
      active.add(id);
      const outer = followed;
      followed = [];
      const [head, body, names] = freshClause(clause, `replay${++serial}`, true);
      const env = new Env();
      const replayed = [];
      holds = yield all(body, step.uses, env, replayed);
      if (holds && clause.witnessNames.length) {
        // Each witness is the Skolem term of this firing (Section 8.2).
        const witnesses = new Set(clause.witnessNames.map((name) => names.get(name).name));
        const values = [];
        for (const variable of variables(head).values()) {
          if (witnesses.has(variable.name)) continue;
          const value = copyResolved(variable, env);
          if (!isGround(value)) holds = false;
          values.push(value);
        }
        for (const name of clause.witnessNames) {
          unify(names.get(name), new Struct('skolem', [BigInt(clause.id), name, listFromItems(values)]), env);
        }
      }
      holds = holds && bound(step, names, env);
      // The firing is its step up to renaming: the fact is an instance of one
      // of the rule's heads and the uses its body, variables shared as they
      // are. A derived pattern keeps only variables an inspection supplied:
      // the run binds any other head variable a firing leaves unbound to a
      // Skolem term.
      const recorded = new Struct('step', [goal, ...step.uses]);
      holds = holds && flattenConjunction(head).some((item) => {
        if (!isCallable(item)) return false;
        const conclusion = copyResolved(item, env);
        return [...variables(conclusion).keys()].every((name) => /#(?:inspect|pattern)\d+(?:#|$)/.test(name)) &&
          exactly([new Struct('step', [item, ...replayed]), recorded], env);
      }) && followed.every((pair) => exactly(pair, env));
      followed = outer;
      active.delete(id);
    }
    confirmed.set(id, holds);
    return holds;
  }
  // Whether an unrestricted forward rule concludes a fact, by the call tables
  // of its body. A step by a backward rule shows that the fact holds, not that
  // it is among the facts that forward rules derive.
  function concluded(goal) {
    return program.forward.some((rule) => {
      if (rule.guard !== null || rule.witnessNames.length || rule.parentId !== null || !supportedRule(rule)) return false;
      const [head, body] = freshClause(rule, `replay${++serial}`);
      return flattenConjunction(head).some((item) => {
        const env = new Env();
        if (!isCallable(item) || !unify(item, goal, env)) return false;
        const outcome = settler.answers(copyResolved(conjunction(body), env));
        if (outcome.status !== 'settled' || !outcome.answers.length) return false;
        markUsed(used, outcome);
        return true;
      });
    });
  }
  // An answer of a tabled call: the backward rule, source fact or forward
  // firing its step records, replayed from the answer itself.
  function* tabledAnswer(goal) {
    const id = `answer ${spellings.spell(goal)}`;
    if (confirmed.has(id)) return confirmed.get(id);
    const outer = followed;
    followed = [];
    const env = new Env();
    const holds = (yield one(fresh(goal), goal, env, true)) && followed.every((pair) => exactly(pair, env));
    followed = outer;
    confirmed.set(id, holds);
    return holds;
  }
  const replays = (goal) => finish(fact(goal));
  replays.answer = (goal) => finish(tabledAnswer(goal));
  return replays;
}

// Replay every answer of every table of a tabled call that the check
// consulted, until the replays consult no further table; failed(answer) is
// told of each answer that does not replay.
export function replayTables(program, settler, used, spellings, replay, failed = () => {}) {
  const done = new Set();
  const replayed = new Set();
  for (let more = true; more;) {
    more = false;
    for (const callKey of [...used.tables]) {
      if (done.has(callKey)) continue;
      done.add(callKey);
      more = true;
      const entry = settler.tables.get(callKey);
      if (!entry || !program.tabled.has(key(entry.call))) continue;
      for (const answer of entry.answers) {
        // An answer of several tables replays once.
        const answerId = spellings.spell(answer);
        if (replayed.has(answerId)) continue;
        replayed.add(answerId);
        if (!replay(answer)) failed(answer);
      }
    }
  }
}

// Check the claims against the original questions, adding failures to fail.
// Each question's answers come from its certificate; every derived fact they
// rest on must replay, and every answer of a tabled call they consult; each
// claim must be an answer and each answer claimed.
// A halted run stopped before its fixpoint, so its claims are each replayed
// instead, which shows that they follow but not that they are every answer.
// Returns the tables and listings the check consulted.
export function checkAnswers(program, claims, goals, certificate, stepOf, fail, spellings) {
  const settler = new Settler(program, {
    answers: (call, callKey) => certificate.calls.get(callKey) ?? null,
    facts: (goalKey) => certificate.listings.get(goalKey) ?? null,
  });
  const used = { tables: new Set(), listings: new Set() };
  const replays = replayer(program, settler, stepOf, used, spellings);
  if (claims.includes('false')) {
    for (const claim of claims) {
      if (!replays(claim)) fail.add(`the claim does not replay a recorded firing: ${text(claim)}`, claim);
    }
    return used;
  }
  const outcomes = callQuestions(program, goals, claims).map((question) => {
    const outcome = settler.answers(question);
    markUsed(used, outcome);
    for (const [detail, term] of outcome.failures) fail.add(detail, term);
    if (outcome.status === 'unsettled') {
      fail.add(`the certificate cannot establish the answers of ${text(question)}`, question);
    } else if (outcome.status === 'settled') {
      for (const goalKey of outcome.listings) {
        for (const fact of settler.listings.get(goalKey)?.facts || []) {
          if (!replays(fact)) {
            fail.add(`the derived fact does not replay a recorded firing: ${text(fact)}`, fact);
            outcome.status = 'failed';
          }
        }
      }
    }
    return { question, ...outcome };
  });
  replayTables(program, settler, used, spellings, replays.answer,
    (answer) => fail.add(`the answer of a tabled call does not replay a recorded step: ${text(answer)}`, answer));
  // By their variant keys: as many claims as answers are compared.
  for (const outcome of outcomes) outcome.answerKeys = new Set((outcome.answers ?? []).map((answer) => variant(answer)));
  for (const claim of claims) {
    const matching = outcomes.filter(({ question }) => instance(claim, question));
    if (!matching.length) fail.add(`the claim answers no question: ${text(claim)}`, claim);
    else if (matching.every(({ status }) => status === 'settled') &&
             !matching.some(({ answerKeys }) => answerKeys.has(variant(claim)))) {
      fail.add(`the question does not return this answer: ${text(claim)}`, claim);
    }
  }
  // When the conclusions are the derived facts, a question's answers that are
  // not derived (source facts, backward answers) are no conclusions, so only
  // its listed facts are.
  const derivedOnly = !(goals || []).length && !program.forward.some((clause) => clause.heads.includes('true'));
  const claimed = new Set(claims.map((claim) => variant(claim)));
  for (const { question, status, answers } of outcomes) {
    if (status !== 'settled') continue;
    const required = derivedOnly
      ? (settler.listings.get(key(question))?.facts || []).filter((fact) => instance(fact, question))
      : answers;
    for (const answer of required) {
      if (!claimed.has(variant(answer))) {
        fail.add(`the proof omits an answer of ${text(question)}: ${write(answer, null, new Lettering())}`, answer);
      }
    }
  }
  return used;
}
