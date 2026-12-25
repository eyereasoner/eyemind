import { checkProof, compileLe, run } from '../src/index.js';
import { assert, cli, program, rejected, throwsMatching } from './helpers.js';

// Tabled calls (LS-SPEC Section 8.1): each call's answers are those of the least
// model, once each, in the standard order, so a left-recursive rule ends on a
// cyclic graph; their proofs check the tables by closure and each answer by
// the replay of a derivation that does not rest on itself.

const PATHS = program([
  "tabled('path', 2)",
  "fact(edge('a', 'b'), edge('b', 'c'), edge('c', 'a'), edge('c', 'd'))",
  'implied_by(path(X, Y), [path(X, Z), edge(Z, Y)])',
  'implied_by(path(X, Y), edge(X, Y))',
  "query(path('a', Y))",
].join('\n'));

const proof = (source) => run(source, { proof: true }).proof;

// A forged document fails, and a failure says why.
const invalid = (source, document, pattern) => rejected(source, document, { pattern });

export const tests = {
  'a tabled left-recursive rule ends on a cyclic graph, its answers in the standard order'() {
    assert.deepEqual(run(PATHS).answers, ["path('a', 'a')", "path('a', 'b')", "path('a', 'c')", "path('a', 'd')"]);
  },

  'without tabled() the same left-recursive rule exceeds a bound'() {
    throwsMatching(() => run(program([
      "fact(edge('a', 'b'), edge('b', 'a'))",
      'implied_by(path(X, Y), [path(X, Z), edge(Z, Y)])',
      "query(path('a', Y))",
    ].join('\n')), { maxInferences: 100000 }), /exceeded max_inferences/);
  },

  'a tabled statement takes no clause number'() {
    const source = program("tabled('p', 1)\nfact(q(1))\nimplied_by(p(X), q(X))\nquery(p(X))");
    assert.match(proof(source), /step\(p\(1\), clause\(2\), \{X: 1\}, \[q\(1\)\]\)/);
    assert.deepEqual([...source.tabled], ['p/1']);
  },

  'a tabled statement names a relation that may be tabled'() {
    throwsMatching(() => program("tabled('p')"), /tabled\(\) names a relation by its name and arity/);
    throwsMatching(() => program("tabled('p', -1)"), /tabled\(\) names a relation by its name and arity/);
    throwsMatching(() => program("tabled('findall', 3)"), /findall\/3 is a primitive, a control or a reserved relation/);
  },

  'a tabled call that depends only on itself has no answer'() {
    const source = program("tabled('p', 1)\nimplied_by(p(X), p(X))\nquery(p('a'))");
    assert.deepEqual(run(source).answers, []);
    assert.ok(checkProof(source, proof(source)).valid);
  },

  'a tabled answer that is not ground is an error that names the call'() {
    throwsMatching(() => run(program("tabled('p', 1)\nimplied_by(p(X), 'true')\nquery(p(X))")),
      /the tabled call p\(A\) has an answer that is not ground: p\(B\)/);
  },

  'negations, collections and once/1 take a tabled call’s answers in order'() {
    const source = program([
      "tabled('path', 2)",
      "fact(edge('a', 'b'), edge('b', 'a'), edge('b', 'c'), node('a'), node('c'))",
      'implied_by(path(X, Y), [path(X, Z), edge(Z, Y)])',
      'implied_by(path(X, Y), edge(X, Y))',
      'implies([node(X), not(path(X, X))], acyclic(X))',
      'implies([node(X), findall(Y, path(X, Y), L)], reach(X, L))',
      'implies([node(X), once(path(X, Y))], first(X, Y))',
    ].join('\n'));
    const result = run(source, { proof: true });
    assert.deepEqual(result.answers, ["first('a', 'a')", "acyclic('c')", "reach('a', ['a', 'b', 'c'])", "reach('c', [])"]);
    assert.ok(result.proofReport.valid);
  },

  'a tabled call answers from the facts derived so far, through forward recursion'() {
    const source = program([
      "tabled('reach', 2)",
      "fact(e('a', 'b'), e('b', 'c'), e('c', 'd'))",
      'implies(e(X, Y), link(X, Y))',
      'implied_by(reach(X, Y), link(X, Y))',
      'implied_by(reach(X, Y), [reach(X, Z), link(Z, Y)])',
      'implies([reach(X, Y), reach(Y, Z)], link(X, Z))',
      "query(reach('a', Y))",
    ].join('\n'));
    const result = run(source, { proof: true });
    assert.deepEqual(result.answers, ["reach('a', 'b')", "reach('a', 'c')", "reach('a', 'd')"]);
    assert.ok(result.proofReport.valid);
  },

  'a proof of tabled calls holds a step for every answer and checks'() {
    const document = proof(PATHS);
    for (const goal of ['a', 'b', 'c', 'd']) assert.match(document, new RegExp(`^step\\(path\\('a', '${goal}'\\), clause`, 'm'));
    assert.match(document, /^called\(path\('a', A\), \[path\('a', 'a'\), path\('a', 'b'\), path\('a', 'c'\), path\('a', 'd'\)\]\)$/m);
    assert.ok(checkProof(PATHS, document).valid);
  },

  'a tabled answer that rests only on itself does not replay'() {
    const source = program([
      "tabled('path', 2)",
      "fact(edge('a', 'b'), edge('b', 'a'), edge('c', 'c'))",
      'implied_by(path(X, Y), [path(X, Z), edge(Z, Y)])',
      'implied_by(path(X, Y), edge(X, Y))',
      "query(path('a', Y))",
    ].join('\n'));
    const forged = proof(source)
      .replace("path('a', 'b')\n\n", "path('a', 'b')\npath('a', 'c')\n\n")
      .replace("called(path('a', A), [path('a', 'a'), path('a', 'b')])",
        "step(path('a', 'c'), clause(4), {X: 'a', Y: 'c', Z: 'c'}, [path('a', 'c'), edge('c', 'c')])\n" +
        "called(path('a', A), [path('a', 'a'), path('a', 'b'), path('a', 'c')])");
    invalid(source, forged, /the answer of a tabled call does not replay a recorded step: path\('a', 'c'\)/);
  },

  'an answer with several derivations is proved by one that does not rest on itself'() {
    // t('b', 'd') is a road, and in another table also t('b', 'd') with t('d', 'd').
    for (const conclusion of ["way('b', 'b')", "path('b', 'b')"]) {
      const source = program([
        "tabled('t', 2)",
        "fact(road('a', 'b'), road('a', 'c'), road('b', 'd'), road('c', 'd'))",
        'implied_by(t(X, Y), [path(X, Z), path(Z, Y)])',
        'implied_by(t(X, Y), road(X, Y))',
        'implied_by(t(X, Y), road(Y, X))',
        'implied_by(path(X, Y), t(X, Y))',
        `implies(path('b', 'b'), ${conclusion})`,
      ].join('\n'));
      assert.deepEqual(run(source).answers, [conclusion]);
      assert.ok(checkProof(source, proof(source)).valid);
    }
  },

  'a fact proved by a backward rule must also be concluded by a forward rule'() {
    const source = program([
      "fact(q('a'), q('b'))",
      'implied_by(p(X), q(X))',
      "implies(p('a'), p('a'))",
    ].join('\n'));
    const honest = proof(source);
    assert.ok(checkProof(source, honest).valid);
    assert.match(honest, /^step\(p\('a'\), clause\(3\), \{X: 'a'\}, \[q\('a'\)\]\)$/m);
    // p('b') holds too, but no forward rule concludes it.
    invalid(source, honest.replace(/^p\('a'\)$/m, "p('a')\np('b')")
      .replace("step(p('a')", "step(p('b'), clause(3), {X: 'b'}, [q('b')])\nstep(q('b'), clause(2), {}, [])\nstep(p('a')")
      .replace("derived(p(A), [p('a')])", "derived(p(A), [p('a'), p('b')])"), /the derived fact does not replay a recorded firing: p\('b'\)/);
    // A fact that only its own firing gives does not hold.
    const circular = program(["fact(q('b'))", 'implied_by(p(X), q(X))', "implies(p('a'), p('a'))"].join('\n'));
    assert.deepEqual(run(circular).answers, []);
    for (const by of ["clause(3), {}, [p('a')]", "clause(2), {X: 'a'}, [q('a')]"]) {
      invalid(circular, ["p('a')", '', `step(p('a'), ${by})`, "derived(p(A), [p('a')])", "called(p('a'), [p('a')])"].join('\n'), /./);
    }
  },

  'tabled answers that support each other only in a cycle do not replay'() {
    const source = program([
      "tabled('p', 1)",
      "fact(link('a', 'b'), link('b', 'a'), q('c'))",
      'implied_by(p(X), [link(X, Y), p(Y)])',
      'implied_by(p(X), q(X))',
      'query(p(X))',
    ].join('\n'));
    assert.deepEqual(run(source).answers, ["p('c')"]);
    invalid(source, [
      "p('a')", "p('b')", "p('c')",
      "step(p('a'), clause(4), {X: 'a', Y: 'b'}, [link('a', 'b'), p('b')])",
      "step(p('b'), clause(4), {X: 'b', Y: 'a'}, [link('b', 'a'), p('a')])",
      "step(p('c'), clause(5), {X: 'c'}, [q('c')])",
      "called(p(A), [p('a'), p('b'), p('c')])",
      "called(p('a'), [p('a')])",
      "called(p('b'), [p('b')])",
    ].join('\n'), /the answer of a tabled call does not replay a recorded step: p\('a'\)/);
  },

  'a tabled call table must hold its answers once each, in the standard order'() {
    const document = proof(PATHS);
    const table = "[path('a', 'a'), path('a', 'b'), path('a', 'c'), path('a', 'd')]";
    invalid(PATHS, document.replace(table, "[path('a', 'b'), path('a', 'a'), path('a', 'c'), path('a', 'd')]"),
      /answers path\('a', 'a'\) where its table lists path\('a', 'b'\)/);
    invalid(PATHS, document.replace(table, "[path('a', 'a'), path('a', 'a'), path('a', 'b'), path('a', 'c'), path('a', 'd')]"),
      /answers path\('a', 'b'\) where its table lists path\('a', 'a'\)/);
    invalid(PATHS, document.replace(table, "[path('a', 'a'), path('a', 'b'), path('a', 'c')]"),
      /leaves out the answer path\('a', 'd'\)/);
  },

  'a cycle of tables that passes no tabled call is still circular'() {
    const source = program("fact(q('a'))\nimplied_by(p(X), p(X))\nimplied_by(p(X), q(X))\nquery(p(X))");
    invalid(source, [
      "p('a')",
      "called(p(A), [p('a')])",
    ].join('\n'), /circular|cannot establish|does not answer/);
  },

  'LE --tabling tables the recursive groups that stay backward'() {
    const document = [
      'the templates are:',
      '  *a place* connects to *an other place* at *a cost*.',
      '  *a place* reaches *an other place* at *a cost*.',
      'the knowledge base routes includes:',
      '  amsterdam connects to brussels at 2.',
      '  brussels connects to amsterdam at 2.',
      '  brussels connects to paris at 3.',
      '  a place reaches an other place at a cost',
      '    if the place connects to the other place at the cost.',
      '  a place reaches an other place at a cost',
      '    if the place reaches a third place at an earlier cost',
      '    and the third place connects to the other place at a step cost',
      '    and the cost = the earlier cost + the step cost',
      '    and the cost =< 12.',
      'query paris is:',
      '  amsterdam reaches paris at which cost.',
    ].join('\n');
    const tabled = compileLe([[document, 'routes.le']], null, { tabling: true });
    assert.match(tabled.text, /^tabled\("reaches_at", 3\)$/m);
    assert.deepEqual([...tabled.program.tabled], ['reaches_at/3']);
    assert.equal(compileLe([[document, 'routes.le']]).program.tabled.size, 0);
    const result = run(tabled.program, { proof: true });
    assert.equal(result.answers.length, 2);
    assert.ok(result.proofReport.valid);
  },

  'a group of tables is complete only when none of them gains an answer'() {
    // The first evaluation of s(X) gains nothing, while t(X), which it
    // starts, still gains answers; s(3) follows only from a later one.
    const source = program([
      "tabled('s', 1)",
      "tabled('t', 1)",
      'fact(base(1), next(1, 2), next(2, 3))',
      'implied_by(s(X), [t(X), gt(X, 2)])',
      'implied_by(t(X), base(X))',
      'implied_by(t(X), [t(Y), next(Y, X)])',
      'implied_by(t(X), s(X))',
      'query(s(X))',
    ].join('\n'));
    const result = run(source, { proof: true });
    assert.deepEqual(result.answers, ['s(3)']);
    assert.ok(result.proofReport.valid);
  },

  'a ground tabled call ends once answered, though a table it consults is infinite'() {
    const source = program("tabled('r', 1)\nfact(r(0))\nimplied_by(r(N), [r(M), is(N, add(M, 1))])\nquery(r(3))");
    const result = run(source, { proof: true });
    assert.deepEqual(result.answers, ['r(3)']);
    assert.ok(result.proofReport.valid);
    // Its table is established by the replay of its one answer, not expanded.
    assert.match(result.proof, /^called\(r\(3\), \[r\(3\)\]\)$/m);
    assert.doesNotMatch(result.proof, /^called\(r\(A\)/m);
    // Making the proof tries the open table r(A) for no more extra inferences
    // than the run made, at least 10,000, not for 500,000.
    assert.ok(result.stats.inferences <= 10100, JSON.stringify(result.stats));
    // An open question has every natural number as an answer, and does not end.
    throwsMatching(() => run(program("tabled('r', 1)\nfact(r(0))\nimplied_by(r(N), [r(M), is(N, add(M, 1))])\nquery(r(X))"),
      { maxInferences: 100000 }), /exceeded max_inferences/);
  },

  'a negation decides on tables it completes itself'() {
    const source = program([
      "tabled('r', 1)",
      'fact(r(0), limit(3))',
      'implied_by(r(N), [r(M), lt(M, 3), is(N, add(M, 1))])',
      'implies([limit(L), not(r(L))], open(L))',
      'implies([limit(L), r(L)], reached(L))',
    ].join('\n'));
    const result = run(source, { proof: true });
    assert.deepEqual(result.answers, ['reached(3)']);
    assert.ok(result.proofReport.valid);
  },

  'the table of a ground tabled call that lists only the call needs a step that does not rest on itself'() {
    const source = program("tabled('p', 1)\nimplied_by(p(X), p(X))\nquery(p('a'))");
    invalid(source, "p('a')\nstep(p('a'), clause(1), {X: 'a'}, [p('a')])\ncalled(p('a'), [p('a')])",
      /the answer of a tabled call does not replay a recorded step: p\('a'\)/);
    invalid(source, "p('a')\ncalled(p('a'), [p('a')])", /the answer of a tabled call does not replay a recorded step: p\('a'\)/);
  },

  'LE --tabling answers a ground question whose rule asks an open one, and explains it'() {
    const outcome = cli(['--tabling', 'examples/reachable-number-en.le']);
    assert.equal(outcome.code, 0, outcome.stderr);
    assert.equal(outcome.stdout, '% query three\n3 is reachable.\n');
    assert.match(cli(['--max-inferences', '1000', 'examples/reachable-number-en.le']).stderr, /exceeded max_inferences/);
    const explained = cli(['--tabling', '--explain', '--stats', 'examples/reachable-number-en.le']);
    assert.equal(explained.code, 0, explained.stderr);
    assert.ok(JSON.parse(explained.stderr).inferences < 1000000, explained.stderr);
    assert.equal(explained.stdout, [
      '% query three',
      '3 is reachable',
      '    because 2 is reachable',
      '        because 1 is reachable',
      '            because 0 is reachable',
      '            and 1 = 0 + 1',
      '        and 2 = 1 + 1',
      '    and 3 = 2 + 1.',
      '',
    ].join('\n'));
  },

  '--tabling is for Logical English and Logisch Nederlands inputs'() {
    const outcome = cli(['--tabling', 'test/programs/socrates.jsonld']);
    assert.equal(outcome.code, 1);
    assert.match(outcome.stderr, /--tabling tables the recursive rules of Logical English \(\.le\) inputs/);
  },
};
