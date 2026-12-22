// The certificate of a run: the call tables and listings of derived facts that
// let a proof be checked without the engine (LS-SPEC.md Sections 10 and 11).
// engine.js makes it from a finished run's solver.

import { Reliance, Settler, Unsettled, markUsed } from './closure.js';
import { Spellings, text, variant } from './common.js';
import { replayTables, replayer } from './fidelity.js';
import { Env, EyemindError, copyResolved, freshTerm, key } from './terms.js';

// The empty list of nodes, shared and never written to.
const NO_NODES = Object.freeze([]);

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
  const spellings = new Spellings();
  const stepOf = (goal) => {
    if (recorded === null) {
      recorded = new Map();
      const pending = [...[...listed.values()].flat(), ...firings, ...tabled];
      while (pending.length) {
        const node = pending.pop();
        const goalText = spellings.spell(node.goal);
        if (recorded.has(goalText)) continue;
        recorded.set(goalText, { by: node.by, bindings: node.bindings, uses: node.children.map((child) => child.goal) });
        pending.push(...node.children);
      }
    }
    const goalText = spellings.spell(goal);
    const step = recorded.get(goalText);
    if (step) followed.add(goalText);
    return step;
  };
  const used = { tables: new Set(), listings: new Set() };
  const replays = replayer(program, settler, stepOf, used, spellings);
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
  replayTables(program, settler, used, spellings, (answer) => attempt(() => replays.answer(answer)));
  return {
    // Tables in the order their calls were first met.
    tables: [...settler.tables].filter(([callKey]) => used.tables.has(callKey))
      .sort(([a], [b]) => met.get(a) - met.get(b)).map(([, entry]) => [entry.call, entry.answers]),
    listings: [...settler.listings.keys()].filter((goalKey) => used.listings.has(goalKey)).map((goalKey) => [goalKey, listed.get(goalKey)]),
    tabled,
    followed,
    spellings,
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

export { certify };
