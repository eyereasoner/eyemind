import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Program, Struct, checkProof, readTerm, run } from '../src/index.js';
import { Node, Solver, clausesBehindBoundaries, clausesUsed } from '../src/engine.js';
import { Facts } from '../src/facts.js';
import { Env, Var } from '../src/terms.js';
import { Lettering, SourceNaming, write } from '../src/writer.js';
import { nodeIO } from '../src/node.js';
import { loadInputs } from '../src/formats.js';
import { ROOT, assert, program, proven, random, throwsMatching } from './helpers.js';

// An example program, or a test program of the same name in test/programs.
function example(name) {
  const fixture = join(ROOT, 'test', 'programs', `${name}.jsonld`);
  const path = existsSync(fixture) ? fixture : join(ROOT, 'examples', `${name}.jsonld`);
  return loadInputs([[readFileSync(path, 'utf8'), path]], nodeIO).program;
}

export const tests = {
  'goal lists must be nonempty and proper in text, terms and nested controls'() {
    const source = program('fact(p([1, 2]), q(3))');
    for (const goal of ['[]', '[p(1), ...T]', '[p(1), ...7]', 'call([])', 'once([q(3), ...T])', 'findall(X, [], L)']) {
      throwsMatching(() => run(source, { goal }), /empty array|open list|improper list/);
      throwsMatching(() => run(source, { goal: readTerm(goal) }), /empty array|open list|improper list/);
    }
    assert.deepEqual(run(source, { goal: readTerm('[p([1, 2]), q(3)]') }).answers, ['and(p([1, 2]), q(3))']);
    throwsMatching(() => program('query(call([]))'), /empty array/);
  },

  'proof bookkeeping visits shared derivations once'() {
    const source = program('fact(base)\nimplied_by(hidden, base)');
    let node = new Node(readTerm('not(hidden())'), 'absent');
    let reads = 0;
    const roots = [node];
    for (let i = 1; i <= 256; i++) {
      const children = [node, node];
      node = new Node(`p${i}`, new Struct('clause', [BigInt(i)]));
      Object.defineProperty(node, 'children', { get() {
        assert.ok(++reads <= 512, 'shared proof was expanded repeatedly');
        return children;
      } });
      roots.push(node);
    }
    assert.equal(clausesUsed(roots).size, 256);
    assert.deepEqual([...clausesBehindBoundaries(source, roots)].sort(), [1, 2]);
    assert.equal(reads, 512);
    const chain = program('fact(p0)\n' + Array.from({ length: 64 }, (_, i) =>
      `implies([p${i}, p${i}], p${i + 1})`).join('\n'));
    assert.equal(proven(chain).proofReport.steps, 64);
  },

  'deep branching taxonomy answers proves and checks'() {
    const source = program(`
fact(type('a', 'n0'), type('b', 'n0'))
for (let level = 1; level < 2049; level++) {
  implied_by(type(X, \`n\${level}\`), type(X, \`n\${level - 1}\`))
  implied_by(type(X, \`i\${level}\`), type(X, \`n\${level - 1}\`))
  implied_by(type(X, \`j\${level}\`), type(X, \`n\${level - 1}\`))
}
query(type(X, 'n2048'))
`);
    const plain = run(source);
    const certified = proven(source);
    assert.deepEqual(plain.answers, ["type('a', 'n2048')", "type('b', 'n2048')"]);
    assert.deepEqual(plain.answers, certified.answers);
    assert.deepEqual(plain.stats, certified.stats);
  },

  'tail calls preserve alternatives and once cuts'() {
    const source = program("fact(p('a'), p('b'))\nimplied_by(inner(X), p(X))\nimplied_by(outer(X), inner(X))");
    for (const [goal, count] of [['outer(X)', 2], ['[once(outer(X)), p(Y)]', 2], ['[outer(X), once(p(Y))]', 2],
      ["once([outer(X), unify(X, 'b')])", 1], ['or(once(outer(X)), outer(X))', 2]]) {
      const plain = run(source, { goal });
      const certified = proven(source, { goal });
      assert.deepEqual(plain.answers, certified.answers);
      assert.equal(plain.answers.length, count, goal);
    }
  },

  'standalone forward inference and proof'() {
    assert.deepEqual(proven(example('socrates')).answers, ["type('socrates', 'mortal')", "type('socrates', 'human')"]);
  },

  'mixed forward and backward reasoning'() {
    const source = example('backward');
    assert.deepEqual(proven(source).answers, ['indeed_more_interesting(5, 3)']);
    assert.deepEqual(proven(source, { goal: 'more_interesting(9, 2)' }).answers, ['more_interesting(9, 2)']);
  },

  'recursive closure terminates on cycles and suppresses duplicates'() {
    const source = program(`
fact(edge('a', 'b'), edge('b', 'a'))
implies(edge(X, Y), path(X, Y))
implies([path(X, Y), edge(Y, Z)], path(X, Z))
`);
    assert.deepEqual(new Set(proven(source).answers),
      new Set(["path('a', 'b')", "path('b', 'a')", "path('a', 'a')", "path('b', 'b')"]));
  },

  'lists quoted formulas triples and existential sharing'() {
    const result = proven(example('terms'));
    assert.equal(result.answers.length, 2);
    assert.ok(result.answers[0].startsWith('found(triple'));
    assert.ok(result.answers[1].includes("skolem(6, 'W', [graph("));
    const sk = "skolem(2, 'Y', ['a'])";
    assert.deepEqual(proven("fact(in_('a'))\nimplies(in_(X), pair(X, Y, Y))").answers, [`pair('a', ${sk}, ${sk})`]);
  },

  'each activation gets skolem terms of its own'() {
    const source = program(`
fact(person('a'), person('b'))
implies(person(X), has_parent(X, P))
implies([has_parent(X, P), has_parent(Y, P), not_identical(X, Y)], siblings(X, Y))
implies(has_parent(X, P), known(X))
`);
    const result = run(source, { proof: true });
    assert.ok(result.proofReport.valid);
    assert.deepEqual(result.answers, ["has_parent('a', skolem(3, 'P', ['a']))",
      "has_parent('b', skolem(3, 'P', ['b']))", "known('a')", "known('b')"]);
    // A Skolem term is a function of the activation, the same in every run.
    assert.deepEqual(run(source).answers, result.answers);
  },

  'derived fact indexes catch up after rounds that never use them'() {
    const facts = new Facts(program('fact(seed)'));
    const add = (fact) => facts.add(new Node(readTerm(fact), null));
    const lookup = (goal) => facts.order(readTerm(goal), null, 't/3');
    add("t(1, 'p', 0)");
    add("t(2, 'p', 1)");
    add("t(1, 'q', 2)");
    assert.equal(facts.indexes.size, 0);
    assert.deepEqual(lookup("t(1, 'p', X)"), [0]);
    add("t(1, 'p', 3)");
    assert.deepEqual(lookup('t(X, Y, 3)'), [3]);
    add("t(2, 'q', 4)");
    add("t(1, 'p', 5)");
    assert.deepEqual(lookup("t(1, 'p', X)"), [0, 3, 5]);
    assert.deepEqual(lookup('t(1, Y, X)'), [0, 2, 3, 5]);
    assert.deepEqual(lookup("t(2, 'q', X)"), [4]);
  },

  'derived fact indexes give the answers and proof of a full scan'() {
    const { below: next } = random(5);
    const saved = Facts.prototype.order;
    for (let trial = 0; trial < 8; trial++) {
      const facts = Array.from({ length: 40 }, () => `fact(t(${next(4)}, ${['p', 'q', 'r'][next(3)]}, ${next(6)}))\n`).join('');
      const source = program(`${facts}
implies(t(S, P, O), u(S, P, O))
implies([u(S, P, M), u(M, P, O)], u(S, P, O))
implies([u(S, 'p', O), not(u(O, 'q', S))], only(S, O))
`);
      const indexed = run(source, { proof: true });
      Facts.prototype.order = () => null;
      try {
        const scan = run(source, { proof: true });
        assert.ok(indexed.proofReport.valid);
        assert.deepEqual(indexed.answers, scan.answers);
        assert.equal(indexed.proof, scan.proof);
      } finally {
        Facts.prototype.order = saved;
      }
    }
  },

  'ground lookups distinguish source and derived positions and respect both window bounds'() {
    const facts = new Facts(program("fact(t('a', 1))\nimplies(seed(X), t(X, 1))"));
    const add = (text) => facts.add(new Node(readTerm(text), null));
    const lookup = (text, window) => {
      const { order, start, stop, facts: nodes } = facts.range(readTerm(text), new Env(), 't/2', window);
      const matches = [];
      for (let i = start; i < stop; i++) matches.push(write(nodes[order === null ? i : order[i]].goal));
      return matches;
    };
    assert.equal(add("t('a', 1)"), false);
    for (const value of ["t('a', 2)", "t(iri('a'), 2)", "t('b', 2)"]) assert.ok(add(value));
    assert.deepEqual(lookup("t('a', 1)"), []);
    assert.deepEqual(lookup("t('a', 2)"), ["t('a', 2)"]);
    assert.deepEqual(lookup("t(iri('a'), 2)", [1, 2]), ["t(iri('a'), 2)"]);
    assert.deepEqual(lookup("t(iri('a'), 2)", [0, 1]), []);
    assert.deepEqual(lookup("t(iri('a'), 2)", [2, 3]), []);
    assert.equal(facts.indexes.size, 0);
    // Both signs are possible matches, including inside a compound.
    add("t('z', f(-0.0))");
    add("t('z', f(0.0))");
    assert.deepEqual(lookup("t('z', f(0.0))"), ["t('z', f(-0.0))", "t('z', f(0.0))"]);
  },

  'dense joins keep the first successful support per head in each group'() {
    const values = ['float(-0)', 'float(0)', '0', '1', '2', '3', '4', '5', '6', '7'];
    const edges = [1, 2, 3].flatMap((via) => values.map((value, i) =>
      `${i % 2 ? 'edge' : 'seed'}(${via}, ${value}, ${via === 1 && i === 2 ? 'bad' : 'ok'})`));
    const source = program(`
fact(start(a, 1, g), start(a, 2, g), start(a, 3, h), start(b, 1, g), start(b, 2, g))
fact(${edges.join(', ')})
implies(seed(Y, Z, K), edge(Y, Z, K))
implies([start(X, Y, G), edge(Y, Z, ok)], [path(X, Z, G), reach(X, G)])
query(path(X, Z, G))
`);
    const joined = proven(source);
    assert.equal(joined.answers.length, 3 * values.length);
    // Count the firings before publication would discard duplicates.
    const solver = new Solver(source, { proof: true });
    solver.round([source.forward[0]], true);
    assert.equal(solver.firings(source.forward[1]).length, joined.answers.length);
    assert.deepEqual(run(source).answers, joined.answers);
    const saved = Solver.prototype.joinable;
    Solver.prototype.joinable = () => false;
    try {
      const searched = proven(source);
      assert.deepEqual(joined.stats, searched.stats);
      assert.equal(joined.proof, searched.proof);
    } finally {
      Solver.prototype.joinable = saved;
    }
    throwsMatching(() => run(source, { maxInferences: joined.stats.inferences - 1 }), /max_inferences/);
  },

  'a nested first binding determines the sign of a projected zero'() {
    const edges = Array.from({ length: 8 }, (_, i) =>
      `edge(1, f(float(${i % 2 ? '-0' : '0'})), float(0), ${i})`);
    const source = program(`
fact(start(a, 1), ${edges.join(', ')})
implies([start(X, Y), edge(Y, f(Z), Z, _)], path(X, Z))
`);
    assert.deepEqual(proven(source).answers, ["path('a', 0.0)", "path('a', -0.0)"]);
  },

  'a run without a proof keeps one firing per new fact, in the order a proof run publishes them'() {
    // Transitive closures of dense graphs derive most facts many times over;
    // the run without a proof drops known and duplicate firings early.
    const { below: next } = random(11);
    for (let trial = 0; trial < 12; trial++) {
      const nodes = 4 + next(8);
      const edges = new Set();
      for (let i = 0; i < 3 * nodes; i++) edges.add(`${next(nodes)}, ${next(nodes)}`);
      const source = program(`${[...edges].sort().map((edge) => `fact(edge(${edge}))\n`).join('')}
implies(edge(X, Y), path(X, Y))
implies([path(X, Y), path(Y, Z)], [path(X, Z), reach(X)])
implies([path(X, Y), edge(Y, Z), lt(X, Z)], ahead(X, Z))
`);
      const plain = run(source), proved = run(source, { proof: true });
      assert.ok(proved.proofReport.valid);
      assert.deepEqual(plain.answers, proved.answers);
      assert.equal(plain.stats.derived, proved.stats.derived);
    }
  },

  'semi-naive forward reasoning concludes and proves as a full search does'() {
    const { below: next } = random(7);
    const saved = { directKeys: Solver.prototype.directKeys, consulted: Solver.prototype.consulted };
    for (let trial = 0; trial < 12; trial++) {
      const nodes = 3 + next(6);
      const edges = new Set();
      const count = 2 + next(11);
      for (let i = 0; i < count; i++) edges.add(`${next(nodes)} ${next(nodes)}`);
      const facts = [...edges].sort().map((edge) => `fact(edge(${edge.replace(' ', ', ')}))\n`).join('');
      const source = program(`${facts}
fact(node(0))
implies([node(X), edge(X, Y)], node(Y))
implies(edge(X, Y), path(X, Y))
implies([path(X, Y), path(Y, Z)], path(X, Z))
implies([path(X, X), is(M, mul(X, 2))], [loop(X), mark(X, M)])
implies([node(X), gt(X, 1)], witness(X, W))
implies(witness(X, W), tagged(W, X))
implies([node(X), findall(Y, edge(X, Y), L)], hub(X, L))
implies([node(X), not(edge(X, _))], isolated(X))
`);
      const semi = run(source, { proof: true });
      Solver.prototype.directKeys = () => null;
      Solver.prototype.consulted = () => null;
      let naive;
      try {
        naive = run(source, { proof: true });
      } finally {
        Object.assign(Solver.prototype, saved);
      }
      assert.deepEqual([semi.stdout, semi.proof], [naive.stdout, naive.proof]);
      assert.ok(semi.stats.inferences <= naive.stats.inferences);
    }
  },

  'a match that makes a rule conclude its own premise is left, and changes no result'() {
    // The search machine, without the join, follows every match to its end.
    const both = (source) => {
      const saved = Solver.prototype.joinable;
      // A proof whose facts match either zero can be refused, in both alike.
      const outcomes = () => [{}, { proof: true }].map((options) => {
        try {
          return run(source, options);
        } catch (error) {
          assert.match(error.message, /^cannot certify this result/);
          return { answers: error.message };
        }
      });
      const joined = outcomes();
      Solver.prototype.joinable = () => false;
      try {
        const machine = outcomes();
        joined.forEach((result, i) => assert.deepEqual([result.answers, result.proof], [machine[i].answers, machine[i].proof]));
        if (joined[1].stats) assert.equal(joined[0].stats.inferences, joined[1].stats.inferences);
        return [joined[0].stats.inferences, machine[0].stats.inferences];
      } finally {
        Solver.prototype.joinable = saved;
      }
    };
    const { below } = random(31);
    // Integers, and floats of either zero: those match each other, but a
    // conclusion about one is no fact about the other.
    for (const values of [['1', '2', '3', '4'], ['float(0)', 'float(-0)', '1', 'float(1)']]) {
      for (let trial = 0; trial < 25; trial++) {
        const pick = () => values[below(values.length)];
        const facts = Array.from({ length: 3 + below(8) }, () => `t(${pick()}, ${['same', 'p', 'q'][below(3)]}, ${pick()})`);
        both(program(`fact(${facts.join(', ')})
implies(t(X, _, Y), [t(X, same, X), t(Y, same, Y)])
implies([t(X, same, Y), t(X, P, Z)], t(Y, P, Z))
implies([t(X, same, Y), t(Z, P, X)], t(Z, P, Y))
implies([t(X, P, Y), t(Y, P, Z), t(Z, q, X)], t(X, P, Z))
implies([t(X, p, Y), t(Z, q, Y), t(X, p, Z)], t(X, p, Y))`));
      }
    }
    const [joined, machine] = both(program(`fact(${Array.from({ length: 200 }, (_, i) => `t(${i}, p, ${i + 1})`).join(', ')})
implies(t(X, p, _), t(X, same, X))
implies([t(X, same, Y), t(X, P, Z)], t(Y, P, Z))`));
    assert.ok(joined + 150 < machine, `${joined} ${machine}`);
  },

  'a rule searched again only after what it reads changed, and calls no answer can fit, change no result'() {
    const { below, pick } = random(23);
    const saved = { consulted: Solver.prototype.consulted, mayAnswer: Solver.prototype.mayAnswer };
    const outcome = (source, options) => {
      try {
        const { answers, proof, stats } = run(source, options);
        return { result: [answers, proof], inferences: stats.inferences };
      } catch (error) {
        return { result: error.message, inferences: Infinity };
      }
    };
    // Backward rules over values of every kind, limited by their heads, by
    // tests or by each other, some raising errors, and forward rules that
    // read them and derived facts, inside controls too.
    const values = ['1', '2', 'float(1)', 'a', "'b'", 'box(1)', 'box(a)', 'box(box(2))', 'pair(1, a)', '[]', '[1]'];
    const tests = ['is_int(X)', 'is_atom(X)', 'is_compound(X)', 'is_number(X)', 'is_var(X)', 'gt(X, 1)', 'not_identical(X, a)', 'is(_, add(X, 1))'];
    const heads = ['X', 'box(X)', 'pair(X, _)', '1', 'a', '[X, ..._]'];
    let shorter = 0, errors = 0;
    for (let trial = 0; trial < 150; trial++) {
      const lines = [`fact(${values.map((value) => `value(${value})`).join(', ')})`, 'fact(seed(0))'];
      const names = ['k0', 'k1', 'k2', 'k3'];
      for (const name of names) {
        for (let i = 0; i < 1 + below(3); i++) {
          const head = pick(heads);
          const goals = Array.from({ length: below(3) }, () => pick([...tests, `${pick(names)}(X)`, 'value(X)', 'late(X)']));
          if (name !== 'k3') goals.splice(0, goals.length, ...goals.filter((goal) => !/^k[0-2]/.test(goal)));
          lines.push(goals.length ? `implied_by(${name}(${head}), [${goals.join(', ')}])` : `fact(${name}(${head.replace('X', '_')}))`);
        }
      }
      const kind = pick(names);
      lines.push('implies([seed(N), lt(N, 4), is(M, add(N, 1))], seed(M))', 'implies([seed(2), value(X)], late(X))',
        `implies([value(X), ${kind}(X)], found(X))`, `implies([value(X), not(${kind}(X))], missing(X))`,
        `implies([findall(X, and(value(X), ${pick(names)}(X)), L)], all(L))`,
        `implies([seed(N), or(late(N), once(${pick(names)}(N)))], called(N))`);
      let source;
      try {
        source = program(lines.join('\n'));
      } catch {
        continue;
      }
      for (const options of [{ maxInferences: 20000, maxDepth: 200 }, { maxInferences: 20000, maxDepth: 200, proof: true }]) {
        const quick = outcome(source, options);
        Solver.prototype.consulted = () => null;
        Solver.prototype.mayAnswer = () => true;
        let full;
        try {
          full = outcome(source, options);
        } finally {
          Object.assign(Solver.prototype, saved);
        }
        // A search that never ends can be cut short where nothing fits.
        if (typeof full.result === 'string' && /exceeded/.test(full.result)) continue;
        assert.deepEqual(quick.result, full.result, lines.join('\n'));
        if (typeof full.result === 'string') errors++;
        else {
          assert.ok(quick.inferences <= full.inferences);
          if (quick.inferences < full.inferences) shorter++;
        }
      }
    }
    assert.ok(shorter > 50 && errors > 10, `${shorter} shorter, ${errors} errors`);
  },

  'a semi-naive join starts from the goal with new facts and concludes as the written order does'() {
    // Each new r/1 fact is the second goal's; the join looks up its edge
    // through the index rather than trying every edge in every round.
    const edges = Array.from({ length: 400 }, (_, i) => `edge(${i}, ${i + 1})`).join(', ');
    const source = program(`fact(${edges}, r(0))
implies([edge(X, Y), r(X)], r(Y))
implies([edge(X, Y), r(Y), r(X)], both(X, Y))`);
    const saved = Solver.prototype.joinable;
    const join = run(source);
    Solver.prototype.joinable = () => false;
    let machine;
    try {
      machine = run(source);
    } finally {
      Solver.prototype.joinable = saved;
    }
    assert.equal(join.stdout, machine.stdout);
    assert.equal(join.answers.length, 800);
    assert.ok(join.stats.inferences * 20 < machine.stats.inferences, `${join.stats.inferences} ${machine.stats.inferences}`);
    assert.ok(run(source, { proof: true }).proofReport.valid);
  },

  'rules with fixed backward goals search semi-naively and join as the search machine does'() {
    const { below: next } = random(11);
    const saved = { directKeys: Solver.prototype.directKeys, consulted: Solver.prototype.consulted, joinable: Solver.prototype.joinable };
    for (let trial = 0; trial < 12; trial++) {
      const nodes = 3 + next(6);
      const edges = new Set();
      const count = 2 + next(11);
      for (let i = 0; i < count; i++) edges.add(`${next(nodes)} ${next(nodes)}`);
      const facts = [...edges].sort().map((edge) => `fact(edge(${edge.replace(' ', ', ')}))\n`).join('');
      const source = program(`${facts}
fact(blocked(${next(nodes)}))
implied_by(small(X), [is_int(X), lt(X, ${2 + next(4)})])
implied_by(open(X), [is_int(X), not(blocked(X))])
implied_by(step(X, Y), or(edge(X, Y), edge(Y, X)))
implies(edge(X, Y), path(X, Y))
implies([path(X, Y), edge(Y, Z), open(Z)], path(X, Z))
implies([path(X, Y), small(Y), step(Y, Z), not(blocked(Z))], near(X, Z))
implies([near(X, Y), near(Y, Z), not_identical(X, Z)], pair(X, Z))
implied_by(reach(X, Y), path(X, Y))
implies([reach(X, Y), edge(Y, Z)], via(X, Z))
implies([reach(X, Y), small(Y), edge(Y, Z)], path(Y, Z))
`);
      const runs = {};
      for (const mode of ['join', 'machine', 'naive']) {
        if (mode !== 'join') Solver.prototype.joinable = () => false;
        if (mode === 'naive') Solver.prototype.directKeys = Solver.prototype.consulted = () => null;
        try {
          runs[mode] = [run(source), run(source, { proof: true })];
        } finally {
          Object.assign(Solver.prototype, saved);
        }
      }
      const [[join, proof], [machine, machineProof], [naive, naiveProof]] = [runs.join, runs.machine, runs.naive];
      assert.equal(join.stdout, machine.stdout);
      assert.equal(join.stats.derived, machine.stats.derived);
      assert.equal(join.stats.rounds, machine.stats.rounds);
      // Starting with the new near/2 facts can save calls in the pair/2 rule.
      assert.ok(join.stats.inferences <= machine.stats.inferences);
      assert.deepEqual([proof.stdout, proof.proof], [machineProof.stdout, machineProof.proof]);
      assert.deepEqual([join.stdout, proof.proof], [naive.stdout, naiveProof.proof]);
      assert.ok(proof.proofReport.valid);
      assert.ok(join.stats.inferences <= naive.stats.inferences);
    }
    // reach/2 rests on the path/2 facts the same rule derives, so that rule is
    // not semi-naive over edge/2 alone, and it follows paths of every length.
    const chain = run(program(`fact(edge(1, 2), edge(2, 3), edge(3, 4), edge(4, 5))
implies(edge(X, Y), path(X, Y))
implied_by(reach(X, Y), path(X, Y))
implies([reach(X, Y), edge(Y, Z)], path(X, Z))
query(path(1, Z))`));
    assert.deepEqual(chain.answers, ['path(1, 2)', 'path(1, 3)', 'path(1, 4)', 'path(1, 5)']);
    // open/1 only tests its argument, so the recursive rule needs no full search each round.
    const open = program(`fact(edge(1, 2), edge(2, 3), edge(3, 4), edge(4, 5), edge(5, 6))
implied_by(open(X), [is_int(X), gt(X, 1)])
implies(edge(X, Y), path(X, Y))
implies([path(X, Y), edge(Y, Z), open(Z)], path(X, Z))
`);
    const semi = run(open);
    const fixed = Solver.prototype.fixed;
    Solver.prototype.fixed = () => false;
    let full;
    try {
      full = run(open);
    } finally {
      Solver.prototype.fixed = fixed;
    }
    assert.equal(semi.stdout, full.stdout);
    assert.ok(semi.stats.inferences < full.stats.inferences, JSON.stringify([semi.stats, full.stats]));
  },

  'answers name their variables as their bindings do'() {
    const result = run(program('implied_by(r(Y, Z), unify(Y, f(_, Z)))'), { goal: 'r(P, Q)' });
    assert.deepEqual(result.bindings, [{ P: 'f(A, B)', Q: 'B' }]);
    assert.deepEqual(result.answers, ['r(f(A, B), B)']);
    const naming = new Lettering();
    assert.deepEqual(result.conclusions.map((term) => write(term, null, naming)), result.answers);
  },

  'direct ground firings preserve search order, rounds, bounds and proof answers'() {
    const saved = Solver.prototype.directFirings;
    for (const extra of ['', 'query(q(X))', 'contradiction(s(f(2)))']) {
      const loaded = program(`
fact(p(f(1), f(1)), p(f(1), f(2)), p(f(2), f(2)), p(f(1), f(1)))
implies(r(X), s(X))
implies(p(X, X), [q(X), r(X)])
implies(q(X), r(X))
implies(q(X), t(X, W))
implies(t(X, W), u(W))
${extra}
`);
      const direct = run(loaded);
      const proof = proven(loaded);
      Solver.prototype.directFirings = () => null;
      try {
        const searched = run(loaded);
        assert.deepEqual([direct.stdout, direct.stats, direct.haltCode], [searched.stdout, searched.stats, searched.haltCode]);
        assert.deepEqual([direct.answers, direct.stats], [proof.answers, proof.stats]);
        throwsMatching(() => run(loaded, { maxInferences: 1 }), /max_inferences/);
      } finally {
        Solver.prototype.directFirings = saved;
      }
      throwsMatching(() => run(loaded, { maxInferences: 1 }), /max_inferences/);
    }
  },

  'IRI and atom index collisions still require unification'() {
    const loaded = program("fact(p('u', 'atom'), p(iri('u'), 'iri'))\nimplies(p(iri('u'), X), q(X))");
    assert.deepEqual(run(loaded).answers, ["q('iri')"]);
    for (const [goal, answer] of [["p('u', X)", "p('u', 'atom')"], ["p(iri('u'), X)", "p(iri('u'), 'iri')"]]) {
      assert.deepEqual(proven(loaded, { goal }).answers, [answer]);
    }
  },

  'a query without answers concludes nothing'() {
    assert.deepEqual(run(program('fact(p(1))\nimplies(p(X), q(X))\nquery(r(X))')).answers, []);
  },

  'recursive arithmetic and goal'() {
    assert.deepEqual(proven(example('fibonacci'), { goal: 'fib(10, F)' }).answers, ['fib(10, 55)']);
  },

  'large fibonacci indices are exact within small budgets'() {
    const fibonacci = example('fibonacci');
    let [current, following] = [0n, 1n];
    const indices = new Set([0, 1, 2, 3, 10, 100, 1000, 10000]);
    for (let n = 0; n <= 10000; n++) {
      if (indices.has(n)) {
        const result = proven(fibonacci, { goal: `fib(${n}, F)`, maxDepth: 32, maxInferences: 1000 });
        assert.deepEqual(result.answers, [`fib(${n}, ${current})`]);
      }
      [current, following] = [following, current + following];
    }
    assert.deepEqual(run(fibonacci, { goal: 'fib(-1, F)' }).answers, []);
  },

  'graph isolation stratified absence and completed collection'() {
    const graphs = example('graphs');
    const result = proven(graphs);
    assert.ok(result.answers.includes("allowed('carol')"));
    assert.ok(!result.answers.includes("allowed('bob')"));
    assert.ok(result.answers.some((answer) => answer.startsWith("children('alice',")));
    assert.deepEqual(run(graphs, { goal: "base('bob', 'child_of', 'alice')" }).answers, []);
    // Its call tables decide the absence and, since findall_sorted does not
    // depend on the order of derived facts, the collection.
    assert.ok(checkProof(graphs, result.proof).valid);
  },

  'negative dependencies through backward definitions run after closure'() {
    const source = program(`
fact(seed('a'))
implies(not(blocked('a')), clear('a'))
implied_by(blocked(X), derived(X))
implies(seed(X), derived(X))
`);
    assert.deepEqual(proven(source).answers, ["derived('a')"]);
  },

  'a negation cycle that every chain breaks is chain-stratified, and ranked'() {
    const rules = `
implies(rdf(C, 'participant', P), rdf(P, 'type', 'Student'))
implies([rdf(C, 'teacher', P), not(rdf(P, 'type', 'Student'))], rdf(C, 'examiner', P))
implies([rdf(P, 'spo', Q), rdf(Q, 'spo', R)], rdf(P, 'spo', R))
implies([rdf(P, 'spo', Q), rdf(X, P, Y)], rdf(X, Q, Y))`;
    const constraints = ['participant', 'spo', 'type'].map((name) => `contradiction(rdf('examiner', 'spo', '${name}'))`);
    const source = program(`fact(rdf('c1', 'participant', 'ann'), rdf('c1', 'teacher', 'ann'), rdf('c1', 'teacher', 'tim'))
${rules}
${constraints.join('\n')}`);
    assert.equal(source.layered, true);
    assert.deepEqual([4, 5, 6, 7].map((id) => source.strata.get(id)), [0, 1, 0, 0]);
    const result = run(source, { proof: true });
    assert.deepEqual(result.answers, ["rdf('ann', 'type', 'Student')", "rdf('c1', 'examiner', 'tim')"]);
    assert.equal(checkProof(source, result.proof).valid, true);
    // Ann is a student, so a proof that she examines fails.
    const forged = result.proof.replaceAll("'tim'", "'ann'");
    assert.notEqual(forged, result.proof);
    assert.equal(checkProof(source, forged).valid, false);
    // Each constraint is needed; without all of them, a chain makes a
    // teacher a student.
    for (const left of constraints) {
      throwsMatching(() => program(`${rules}\n${constraints.filter((item) => item !== left).join('\n')}`), /unstratified/);
    }
  },

  'a relation fixed before any rule fires is a test that chain stratification reads as a primitive'() {
    // Checks on a head's terms, as Logic Script make, by backward rules
    // with a disjunction over facts: they hold or fail before any rule fires.
    const checks = `fact(name('ann'), name('tim'))
implied_by(term(X), or(name(X), unify(X, 'Student')))`;
    const rules = `
implies([rdf(C, 'participant', P), term(P)], rdf(P, 'type', 'Student'))
implies([rdf(C, 'teacher', P), not(rdf(P, 'type', 'Student')), term(C)], rdf(C, 'examiner', P))
implies([rdf(P, 'spo', Q), rdf(Q, 'spo', R)], rdf(P, 'spo', R))
implies([rdf(P, 'spo', Q), rdf(X, P, Y)], rdf(X, Q, Y))
${['participant', 'spo', 'type'].map((name) => `contradiction(rdf('examiner', 'spo', '${name}'))`).join('\n')}`;
    const source = program(`fact(rdf('c1', 'participant', 'ann'), rdf('c1', 'teacher', 'ann'), rdf('c1', 'teacher', 'tim'), name('c1'))
${checks}${rules}`);
    assert.equal(source.layered, true);
    const result = run(source, { proof: true });
    assert.deepEqual(result.answers, ["rdf('ann', 'type', 'Student')", "rdf('c1', 'examiner', 'tim')"]);
    assert.equal(checkProof(source, result.proof).valid, true);
    // A relation that rests on derived facts is no test: its backward rule
    // is a rule, whose or the analysis does not read.
    throwsMatching(() => program(`${checks.replace("unify(X, 'Student')", "rdf(X, 'type', 'Student')")}${rules}`), /unstratified/);
  },

  'closed dependency cycles are rejected'() {
    throwsMatching(() => program('implies(not(q), p)\nimplies(p, q)'), /unstratified/);
    throwsMatching(() => program('implies(findall(Y, p(Y), X), p(X))'), /unstratified/);
  },

  'predicate positions distinguish open and closed dependencies'() {
    const source = program(`
fact(t('a', 'seed', 'true'))
implies([t(X, 'seed', 'true'), not(t(X, 'blocked', 'true'))], t(X, 'allowed', 'true'))
implies(t(X, 'seed', 'true'), t(X, 'blocked', 'true'))
`);
    assert.deepEqual(proven(source).answers, ["t('a', 'blocked', 'true')"]);
  },

  'conjunction disjunction call and once preserve proof uses'() {
    const facts = "fact(p('a'), p('b'))\n";
    proven(program(`${facts}implied_by(q(X), [p(X), unify(X, 'a')])`), { goal: 'q(X)' });
    proven(program(facts), { goal: "or(p('a'), p('b'))" });
    proven(program(facts), { goal: "call([p('a'), p('b')])" });
    assert.equal(proven(program(facts), { goal: 'once(p(X))' }).answers.length, 1);
    proven(program(facts), { goal: "[p('a'), p('b')]" });
  },

  'query selects output and contradiction trips the fuse'() {
    const source = program("fact(p('a'))\nimplies(p(X), q(X))\nquery(q(X))");
    assert.deepEqual(proven(source).answers, ["q('a')"]);
    const result = proven(program("fact(p('a'))\ncontradiction(p('a'))"));
    assert.equal(result.haltCode, 65);
    assert.deepEqual(result.answers, ["'false'"]);
  },

  'nonground answers retain shared variables'() {
    const result = proven(program('fact(same(X, X))'), { goal: 'same(A, B)' });
    assert.equal(result.answers.length, 1);
    assert.equal(result.bindings[0].A, result.bindings[0].B);
  },

  'unsupported constructs and resource exhaustion fail explicitly'() {
    throwsMatching(() => run(program('implied_by(p, p)'), { goal: 'p()', maxDepth: 10 }), /max_depth/);
    throwsMatching(() => run(program('fact(p(0))\nimplies([p(M), is(N, add(M, 1))], p(N))'), { maxIterations: 3 }),
      /max_iterations/);
    throwsMatching(() => run(program("fact(p('a'))\nimplies([p(X), p(X)], q(X))"), { maxInferences: 1 }), /max_inferences/);
    throwsMatching(() => run(program(''), { goal: 'not(p(X))' }), /negation requires a goal whose variables are bound/);
    throwsMatching(() => run(program('implied_by(r(G), G)'), { goal: 'r(G)' }), /^the called variable G must be bound$/);
    throwsMatching(() => program("fact(struct('step', 1, 2, 3, 4))"), /reserved/);
    throwsMatching(() => program('implied_by(p, [])'), /an empty array is not a goal/);
    // A program built from clause records directly is checked as a statement is.
    for (const goal of [5n, 1.5]) {
      throwsMatching(() => new Program([{ kind: 'fact', head: 'p', body: [], line: 1 }, { kind: 'forward', head: 'r', body: [goal], line: 2 }]),
        /^line 2: a goal must be an atom, a compound term or a variable, not a number$/);
    }
  },

  'an unbound negation names its variables as the program wrote them'() {
    const message = (source) => {
      try {
        run(program(source));
      } catch (error) {
        return error.message;
      }
      assert.fail('expected an error');
    };
    assert.match(message("fact(p('a'))\nquery(not(p(X)))"), /: X is unbound in not\(p\(X\)\)$/);
    assert.match(message("fact(p('a'))\nimplies([p(X), not(r(X, Y, _))], q(X))"),
      /: Y is unbound in not\(r\('a', Y, _\)\)$/);
    assert.match(message("implied_by(u(Z), not(v(Z, X)))\nquery(u(X))"), /: Z, X are unbound in not\(v\(Z, X\)\)$/);
    // Variables of different clauses that share a name stay distinct.
    const term = new Struct('v', [new Var('X#1'), new Var('X#2'), new Var('X_2'), new Var('_0#1'), new Var('X#1')]);
    assert.equal(write(term, null, new SourceNaming()), 'v(X, X_2, X_2_2, _, X)');
  },

  'a restricted rule distinguishes an unbound guard from an unbound premise negation'() {
    throwsMatching(() => run(program('fact(p(X))\nrestricted(p(X), q(X, W))')),
      /^restricted rule 2 needs its premise to bind the variables of its conclusion other than its new values$/);
    throwsMatching(() => run(program("fact(p('a'))\nrestricted([p(X), not(not_unify([Y], ['b']))], q(X, W))")),
      /^negation requires a goal whose variables are bound.*Y is unbound in not\(not_unify/);
  },

  'library reasoning bounds reject values that cannot bound work reliably'() {
    const source = program('fact(p)');
    for (const name of ['maxDepth', 'maxIterations', 'maxInferences']) {
      for (const value of [0, -1, 0.5, NaN, Infinity, -Infinity, '10', 1n, Number.MAX_SAFE_INTEGER + 1]) {
        throwsMatching(() => run(source, { [name]: value }), new RegExp(`${name} needs a positive safe integer`));
      }
      assert.deepEqual(run(source, { goal: 'p()', [name]: 1 }).answers, ["'p'"]);
    }
  },

  'pure term and text operations'() {
    const source = program(`
implied_by(out(C, N), [atom_concat('ab', 'cd', C), atom_length(C, N)])
implied_by(term(T), [univ(T, ['pair', 'a', 'b']), functor(T, 'pair', 2), arg(2, T, 'b')])
implied_by(chars(C), atom_chars('\\u{1F600}a', C))
implied_by(codes(C), atom_codes('\\u{1F600}a', C))
implied_by(num(N, M), [atom_chars('0042', C), number_chars(N, C), number_chars(M, ['4', '2', '.', '0'])])
`);
    assert.deepEqual(proven(source, { goal: 'out(C, N)' }).answers, ["out('abcd', 4)"]);
    assert.deepEqual(proven(source, { goal: 'term(T)' }).answers, ["term(pair('a', 'b'))"]);
    assert.deepEqual(proven(source, { goal: 'chars(C)' }).answers, ["chars(['\u{1F600}', 'a'])"]);
    assert.deepEqual(proven(source, { goal: 'codes(C)' }).answers, ['codes([128512, 97])']);
    assert.deepEqual(proven(source, { goal: 'num(N, M)' }).answers, ['num(42, 42.0)']);
  },

  'arithmetic preserves unbounded integers and numeric types'() {
    const source = program('implied_by(out(N), [unify(M, 9007199254740993n), is(N, add(M, 1))])');
    assert.deepEqual(proven(source, { goal: 'out(N)' }).answers, ['out(9007199254740994)']);
    assert.deepEqual(run(program('fact(p(1))'), { goal: 'p(1.0)' }).answers, []);
  },

  'finite tree unification and nested identity'() {
    assert.deepEqual(run(program(''), { goal: 'unify(X, f(X))' }).answers, []);
    proven(program("implied_by(p, [unify(X, 'a'), identical(struct('f', X), struct('f', 'a'))])"), { goal: 'p()' });
    proven(program("implied_by(p(T), [unify(X, 'pair'), univ(T, [X, 'a', 'b'])])"), { goal: 'p(T)' });
    proven(program("implied_by(p(C), [unify(C, 'a'), atom_chars(A, [C]), unify(A, 'a')])"), { goal: 'p(C)' });
  },

  'computed calls work backward and forward analysis rejects hidden calls'() {
    const source = "fact(p('a'))\nimplied_by(apply(G), call(G))\n";
    assert.deepEqual(proven(program(source), { goal: "apply(p('a'))" }).answers, ["apply(p('a'))"]);
    throwsMatching(() => program(`${source}implies(apply(p('a')), q)`), /statically named/);
  },

  'programs can be reused without sharing derived state'() {
    const source = program("fact(p('a'))\nimplies(p(X), q(X))");
    assert.deepEqual(run(source).answers, ["q('a')"]);
    assert.deepEqual(run(source).answers, ["q('a')"]);
  },

  'leaving a clause out keeps the numbers and skolem terms of the others'() {
    const source = program("fact(p('a'))\nfact(blocked('b'))\nimplies([p(X), not(blocked(X))], ok(X))\nimplies(p(X), has(X, Y))");
    const without = new Program(source.sources, 2);
    assert.deepEqual(without.clauses.map((clause) => clause.id), [1, 3, 4]);
    assert.deepEqual(run(without).answers.sort(), run(source).answers.sort());
    assert.ok(run(without).answers.includes("has('a', skolem(4, 'Y', ['a']))"));
    proven(without);
  },

  'matching a head as a pattern answers as renaming and unifying it does'() {
    // A clause is matched as a pattern once it has been used a few times, so
    // each goal is asked several times and every answer must stay the same.
    const source = program(`
implied_by(same(X, X), 'true')
implied_by(wrap(X, f(X, g(Y)), Y), 'true')
implied_by(pair(f(X), f(X)), 'true')
implied_by(loop(X, f(X)), 'true')
implied_by(swap(p(A, B), p(B, A)), 'true')
`);
    const cases = [
      ['same(A, B)', ['same(A, A)']],
      ['same(1, B)', ['same(1, 1)']],
      ['same(f(A), f(1))', ['same(f(1), f(1))']],
      ['same(1, 2)', []],
      ['same(1, float(1))', []],
      ["wrap('a', Z, 'b')", ["wrap('a', f('a', g('b')), 'b')"]],
      ["wrap('a', f('a', W), V)", ["wrap('a', f('a', g(A)), A)"]],
      ["wrap('a', f('b', W), V)", []],
      ['pair(A, B)', ['pair(f(A), f(A))']],
      ['pair(f(1), B)', ['pair(f(1), f(1))']],
      ['pair(f(1), f(2))', []],
      // The occurs check: X would have to contain itself.
      ['loop(Y, Y)', []],
      ['swap(p(1, B), Q)', ['swap(p(1, A), p(A, 1))']],
    ];
    for (let round = 0; round < 4; round++) {
      for (const [goal, expected] of cases) {
        assert.deepEqual(proven(source, { goal }).answers, expected, `${goal}, round ${round}`);
      }
    }
  },

  'clause indexing preserves source order and generic clauses'() {
    const source = program(`
fact(p('a', 'first'), p(X, 'generic_before'), p('b', 'other'))
fact(p('a', 'second'), p(X, 'generic_after'), p(f('a'), 'structured'), p(1, 'numeric'))
`);
    assert.deepEqual(proven(source, { goal: "p('a', Y)" }).answers, [
      "p('a', 'first')", "p('a', 'generic_before')", "p('a', 'second')", "p('a', 'generic_after')"]);
    assert.deepEqual(proven(source, { goal: "p('missing', Y)" }).answers, [
      "p('missing', 'generic_before')", "p('missing', 'generic_after')"]);
    assert.equal(proven(source, { goal: 'p(X, Y)' }).answers.length, 7);
    assert.equal(proven(source, { goal: "p(f('a'), Y)" }).answers.length, 3);
    assert.equal(proven(source, { goal: 'p(1, Y)' }).answers.length, 3);
    assert.deepEqual(proven(source, { goal: "p(X, 'structured')" }).answers, ["p(f('a'), 'structured')"]);
    assert.equal(proven(source, { goal: "[unify(X, 'a'), p(X, Y)]" }).answers.length, 4);
  },

  'numeric clause indexes preserve types zeros generic clauses and source order'() {
    const source = program(`
fact(p(1, 'integer'), p(X, 'generic_before'), p(float(1), 'float'), p(float(-0), 'negative_zero'))
fact(p(float(0), 'positive_zero'), p(9007199254740993n, 'large'), p(f(1), 'structured'), p(X, 'generic_after'))
`);
    for (const [number, labels] of [
      ['1', ['integer', 'generic_before', 'generic_after']],
      ['1.0', ['generic_before', 'float', 'generic_after']],
      ['0.0', ['generic_before', 'negative_zero', 'positive_zero', 'generic_after']],
      ['-0.0', ['generic_before', 'negative_zero', 'positive_zero', 'generic_after']],
      ['9007199254740993', ['generic_before', 'large', 'generic_after']],
      ['2', ['generic_before', 'generic_after']],
    ]) {
      const goal = readTerm(`p(${number}, Y)`);
      assert.ok(source.candidates(goal, new Env(), 'p/2').length < source.clauses.length);
      const indexed = run(source, { goal });
      assert.deepEqual(indexed.bindings.map((binding) => binding.Y), labels.map((label) => `'${label}'`));
      const indexes = source.indexes;
      source.indexes = new Map([['p/2', []]]); // an absent entry would rebuild the index
      try {
        assert.deepEqual(run(source, { goal }).answers, indexed.answers);
      } finally {
        source.indexes = indexes;
      }
    }
    proven(source, { goal: 'p(1, Y)' });
    proven(source, { goal: 'p(1.0, Y)' });
    proven(source, { goal: 'p(9007199254740993, Y)' });
    assert.deepEqual(run(source, { goal: 'p(X, Y)' }).answers.length, 8);
    throwsMatching(() => program('implies(not(p(1)), p(float(1)))\nimplies(p(float(1)), p(1))'), /unstratified/);
    assert.deepEqual(proven('implies(not(p(1)), p(float(1)))').answers, ['p(1.0)']);
  },

  'state tests run with the bindings the original call had'() {
    const source = program("implied_by(p(X), [is_var(X), not_identical(X, 'b'), unify(X, 'a')])");
    const result = run(source, { goal: 'p(X)', proof: true });
    assert.deepEqual(result.answers, ["p('a')"]);
    assert.equal(checkProof(source, result.proof, { goals: ['p(X)'] }).valid, true);
    // The specialized call p('a') fails is_var, but the original call answers it.
    assert.deepEqual(run(source, { goal: "p('a')" }).answers, []);
    assert.equal(checkProof(source, result.proof.replace("[p('a')]", '[]'), { goals: ['p(X)'] }).valid, false);
    // A comparison of an unbound variable depends on its name, which a table
    // need not keep, so it cannot be certified.
    const compared = program("implied_by(q(X), [compare(O, X, 'b'), unify(X, 'a')])");
    assert.deepEqual(run(compared, { goal: 'q(X)' }).answers, ["q('a')"]);
    throwsMatching(() => run(compared, { goal: 'q(X)', proof: true }), /cannot certify/);
  },

  'ground compound arguments are indexed without losing a match'() {
    const source = program([
      "fact(p(iri('a'), 1), p(X, 2), p(iri(Y), 3), p(iri('b'), 4), p(iri('a'), 5), p(g(float(-0)), 6), p(g(0), 7))",
      "implies([p(iri('a'), N), p(iri('a'), M), lt(N, M)], pair(N, M))",
    ].join('\n'));
    assert.deepEqual(run(source, { goal: "p(iri('a'), N)" }).answers,
      ["p(iri('a'), 1)", "p(iri('a'), 2)", "p(iri('a'), 3)", "p(iri('a'), 5)"]);
    // Signed zeros unify, so they share a key; an integer and a float do not.
    assert.deepEqual(run(source, { goal: 'p(g(0.0), N)' }).answers, ['p(g(0.0), 2)', 'p(g(0.0), 6)']);
    assert.deepEqual(run(source, { goal: 'p(iri(Z), 4)' }).answers, ["p(iri('b'), 4)"]);
    // Derived facts are indexed the same way.
    const derived = program([
      "fact(e(iri('a'), iri('b')), e(iri('b'), iri('c')), e(iri('c'), iri('a')))",
      'implies(e(X, Y), path(X, Y))',
      'implies([path(X, Y), e(Y, Z)], path(X, Z))',
    ].join('\n'));
    assert.deepEqual(run(derived, { goal: "path(iri('c'), Z)" }).answers,
      ["path(iri('c'), iri('a'))", "path(iri('c'), iri('b'))", "path(iri('c'), iri('c'))"]);
  },

  'regular expressions match, find and replace by code point'() {
    const source = program([
      "fact(t('a1 b22 \\u{1F600}'))",
      "implies([t(T), regex_match('\\\\d', T), findall(G, regex_find('([a-z])(\\\\d+)', T, G), L),",
      "  regex_replace('\\\\d+', T, '<$&>', R), findall(C, regex_find('.', '\\u{1F600}', C), Cs)], r(L, R, Cs))",
    ].join('\n'));
    const result = run(source, { proof: true });
    assert.deepEqual(result.answers, ["r([['a1', 'a', '1'], ['b22', 'b', '22']], 'a<1> b<22> \u{1F600}', [['\u{1F600}']])"]);
    assert.equal(checkProof(source, result.proof).valid, true);
    throwsMatching(() => run(program("query(regex_match('[', 'a'))")), /regex_match\/2 needs a valid regular expression/);
    throwsMatching(() => run(program("query(regex_replace('a', 'a', R, X))")), /regex_replace\/4 needs an atom replacement/);
  },

  'digest agrees with Node on every algorithm and block boundary'() {
    const texts = ['', 'abc', 'é 😀', '\uD800', ...[55, 56, 63, 64, 111, 112, 127, 128, 1000].map((n) => 'a'.repeat(n))];
    for (const algorithm of ['md5', 'sha1', 'sha256', 'sha512']) {
      for (const text of texts) {
        // A lone surrogate is hashed as U+FFFD, as TextEncoder encodes it.
        const want = createHash(algorithm).update(Buffer.from(new TextEncoder().encode(text))).digest('hex');
        const goal = new Struct('digest', [algorithm, text, new Var('D')]);
        assert.deepEqual(run(program(''), { goal }).answers, [write(new Struct('digest', [algorithm, text, want]))],
          `${algorithm} of ${JSON.stringify(text)}`);
      }
    }
  },

  'case conversion and term text'() {
    const source = program([
      "implies(atom_upper('straße', U), up(U))",
      "implies(atom_lower('ΟΔΟΣ', L), low(L))",
      "implies(term_text(f('a', [1, float(2)]), T), text(T))",
    ].join('\n'));
    assert.deepEqual(run(source).answers, ["up('STRASSE')", "low('οδος')", "text('f(\\'a\\', [1, 2.0])')"]);
    throwsMatching(() => run(program("query(term_text(f(X), A))")), /term_text\/2 needs a ground term/);
    throwsMatching(() => run(program("query(digest('sha3', 'a', D))")), /digest\/3 needs md5, sha1, sha256, sha384 or sha512/);
  },

  'a halted run whose unfinished listings cannot decide a negation is not certified'() {
    // The contradiction halts before the later stratum that would add
    // r(1, n([1])), so the listing of r/2 cannot decide not(r(1, 'b')).
    const source = program([
      'fact(p(1))',
      "implies([p(X), not(r(X, 'b'))], t(X))",
      'implies([p(X), findall(Y, t(Y), L)], r(X, n(L)))',
      'contradiction(t(1))',
    ].join('\n'));
    assert.equal(run(source).haltCode, 65);
    throwsMatching(() => run(source, { proof: true }), /cannot certify/);
  },

  'program from sources'() {
    const prog = program("fact(p('a'))");
    assert.ok(prog instanceof Program);
    assert.deepEqual(run(new Program(prog.sources), { goal: 'p(X)' }).answers, ["p('a')"]);
  },

  'atom_concat splits off a known operand between characters only'() {
    const answers = (goal) => run(program(''), { goal }).answers;
    assert.deepEqual(answers("atom_concat('ab', X, 'abc')"), ["atom_concat('ab', 'c', 'abc')"]);
    assert.deepEqual(answers("atom_concat(X, 'bc', 'abc')"), ["atom_concat('a', 'bc', 'abc')"]);
    assert.deepEqual(answers("atom_concat('', X, 'a')"), ["atom_concat('', 'a', 'a')"]);
    assert.deepEqual(answers("atom_concat(X, '', 'a')"), ["atom_concat('a', '', 'a')"]);
    assert.deepEqual(answers("atom_concat('abc', X, 'ab')"), []);
    assert.deepEqual(answers("atom_concat(X, X, 'abab')"), ["atom_concat('ab', 'ab', 'abab')"]);
    // Half of a character outside the basic plane is no prefix or suffix.
    assert.deepEqual(answers("atom_concat('\\ud83d', X, '\\ud83d\\ude00')"), []);
    assert.deepEqual(answers("atom_concat(X, '\\ude00', '\\ud83d\\ude00')"), []);
  },
};
