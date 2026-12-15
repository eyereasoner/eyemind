import { assert, cli, errorOf } from './helpers.js';
import { checkProof, compilePl, loadText, run, writePl } from '../src/index.js';
import { loadInputs } from '../src/formats.js';

// The output of a Prolog program, and its proof checked.
function output(text) {
  const loaded = compilePl([[text, 'test.pl']]);
  const result = run(loaded.program, { proof: true, maxIterations: 100000 });
  assert.equal(checkProof(loaded.program, result.proof).valid, true);
  return writePl(result, loaded);
}

const failure = (text) => errorOf(() => output(text));

export const tests = {
  'a Prolog program compiles to a checked LS program and writes its answers as Prolog'() {
    const text = 'human(socrates).\nmortal(Person) :- human(Person).\n?- mortal(Who).\n?- why.\n?- check(mortal(socrates)).\n?- check(mortal(zeus)).\n';
    const loaded = compilePl([[text, 'socrates.pl']]);
    assert.equal(loaded.kind, 'pl');
    assert.equal(output(text), '% Answer 1\nmortal(socrates).\n\n% Goal check 2\ncheck_result(2, true).\n\n% Goal check 3\ncheck_result(3, false).\n');
    assert.deepEqual(run(loadText(loaded.text)).answers, run(loaded.program).answers);
    assert.equal(output('p(1).\nq(X) :- p(X).\n'), 'q(1).\n');
  },

  'answers with built-ins or anonymous variables are bindings, one per line'() {
    assert.equal(output('score(ada, 7).\nscore(bea, 4).\n?- score(P, S), S > 5.\n?- score(_, 9).\n'),
      '% Answer 1\nanswer(1, [\n    binding("P", ada),\n    binding("S", 7)\n]).\n\n% Answer 2\nno_answer(2).\n');
    assert.equal(output('p(a, b).\n?- p(X, _Hidden), X = a.\n'), '% Answer 1\nanswer(1, [\n    binding("X", a)\n]).\n');
    assert.equal(output('p(a, b).\n?- p(X, _Hidden).\n'), '% Answer 1\np(a, b).\n');
  },

  'operators follow the ISO priorities and a minus makes a negative number'() {
    const values = output('?- A is -2^2, B is 2 ** -2, C is 2 ^ 3 ^ 2, D is 7 - 2 - 1, E is - 3 + 1.\n');
    assert.match(values, /binding\("A", -4\)/);
    assert.match(values, /binding\("B", 0\.25\)/);
    assert.match(values, /binding\("C", 512\)/);
    assert.match(values, /binding\("D", 4\)/);
    assert.match(values, /binding\("E", -2\)/);
    assert.match(failure('?- X is 2 ** 3 ** 2.\n'), /\*\* needs parentheses/);
    assert.match(failure('p(X = Y).\n'), /= is a goal, not a term/);
  },

  'arithmetic keeps integers exact and checks the types ISO checks'() {
    const values = output('?- A is 7 // -2, B is 7 rem -2, C is -7 div 2, D is -7 mod 2, E is round(-2.5), F is 1 / 4, G is 2 ^ 100, H is sign(-2.5).\n');
    for (const [name, value] of [['A', '-3'], ['B', '1'], ['C', '-4'], ['D', '1'], ['E', '-2'], ['F', '0.25'], ['G', '1267650600228229401496703205376'], ['H', '-1.0']]) {
      assert.match(values, new RegExp(`binding\\("${name}", ${value.replace('.', '\\.')}\\)`), name);
    }
    assert.match(output('?- X = 1 + 2, Y is X * 3.\n'), /binding\("Y", 9\)/);
    assert.match(output('?- X is 1.0, 1 =:= X.\n?- 1 is 1.0.\n'), /binding\("X", 1\.0\)[\s\S]*no_answer\(2\)/);
    assert.match(failure('?- X is round(3).\n'), /requires a real/);
    assert.match(failure('?- X is 3.0 // 2.\n'), /requires integers/);
    assert.match(failure('?- X is 2 ^ -1.\n'), /needs a real base/);
    assert.match(failure('?- X is foo + 1.\n'), /foo\/0 is not an evaluable function/);
    assert.match(failure('?- X is Y + 1.\n'), /unbound variable/);
  },

  'aggregates count distinct tuples and group only by the goals before them'() {
    const text = 'p(a, 1).\np(a, 1).\np(b, 1).\nq(a).\nq(b).\ncount(X, N) :- q(X), aggregate_all(count, p(X, _), N).\n' +
      'total(N) :- aggregate_all(sum(V), p(_, V), N).\nall(L) :- aggregate_all(list(X), p(X, _), L).\n' +
      'least(M) :- aggregate_all(min(V), p(_, V), M).\nnone(M) :- aggregate_all(max(V), p(zed, V), M).\n' +
      '?- count(X, N).\n?- total(N).\n?- all(L).\n?- least(M).\n?- none(M).\n';
    assert.equal(output(text), '% Answer 1\ncount(a, 1).\ncount(b, 1).\n\n% Answer 2\ntotal(2).\n\n% Answer 3\nall([a, b]).\n\n% Answer 4\nleast(1).\n\n% Answer 5\nno_answer(5).\n');
    assert.match(failure('?- aggregate_all(list(Y), p(X), L).\n'), /must bind every variable of its template/);
  },

  'negation is decided once its goal is complete'() {
    assert.equal(output('bird(tweety).\nbird(pingu).\npenguin(pingu).\nflies(X) :- bird(X), \\+ penguin(X).\n?- flies(X).\n'),
      '% Answer 1\nflies(tweety).\n');
    assert.equal(output('q(a).\nq(b).\nr(a).\nr(b).\ns(b).\np(X) :- q(X), \\+ (r(X), s(X)).\n?- p(X).\n'), '% Answer 1\np(a).\n');
  },

  'disjunction, forall, findall, bagof, setof and DCGs are lowered to the subset'() {
    const family = 'parent(tom, bob).\nparent(tom, liz).\nparent(bob, ann).\nmale(tom).\nmale(bob).\n';
    assert.equal(output(`${family}person(X) :- (parent(X, _) ; parent(_, X)).\n?- person(X).\n`),
      '% Answer 1\nperson(tom).\nperson(bob).\nperson(liz).\nperson(ann).\n');
    assert.equal(output(`${family}daughters(X) :- parent(X, _), forall(parent(X, C), \\+ male(C)).\n?- daughters(X).\n`), '% Answer 1\ndaughters(bob).\n');
    assert.equal(output(`${family}?- findall(C, parent(tom, C), L).\n?- findall(C, parent(liz, C), L).\n`),
      '% Answer 1\nanswer(1, [\n    binding("L", [bob, liz])\n]).\n\n% Answer 2\nanswer(2, [\n    binding("L", [])\n]).\n');
    // bagof/3 and setof/3 group by their free variables, fail when nothing is found, and ^ hides a variable.
    assert.equal(output(`${family}?- setof(C, parent(P, C), L).\n?- bagof(C, P^parent(P, C), L).\n?- bagof(C, parent(ann, C), L).\n`),
      '% Answer 1\nanswer(1, [\n    binding("P", tom),\n    binding("L", [bob, liz])\n]).\nanswer(1, [\n    binding("P", bob),\n    binding("L", [ann])\n]).\n\n' +
      '% Answer 2\nanswer(2, [\n    binding("L", [ann, bob, liz])\n]).\n\n% Answer 3\nno_answer(3).\n');
    const dcg = 'greeting --> [hello], name.\nname --> [world].\nname --> [prolog], { true }.\n';
    assert.equal(output(`${dcg}?- phrase(greeting, [hello, prolog]).\n?- phrase(greeting, [hello, there]).\n?- phrase(name, [world, x], R).\n`),
      '% Answer 1\nanswer(1, []).\n\n% Answer 2\nno_answer(2).\n\n% Answer 3\nanswer(3, [\n    binding("R", [x])\n]).\n');
    const loaded = compilePl([[`${family}person(X) :- (parent(X, _) ; parent(_, X)).\n?- person(X).\n?- setof(C, parent(P, C), L).\n`, 'family.pl']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(checkProof(loadText(loaded.text), result.proof).valid, true);
    assert.match(failure('p :- (q -> r ; s).\n'), /if-then-else is not supported/);
    assert.match(failure('p --> "ab".\n'), /a DCG terminal is a list/);
    // A grammar rule whose body binds its head still reads only the list its call gives it.
    assert.equal(output('pair(X, Y) --> item(X), item(Y).\nitem(X) --> [X].\n?- phrase(pair(A, B), [a, b]).\n'),
      '% Answer 1\nanswer(1, [\n    binding("A", a),\n    binding("B", b)\n]).\n');
    assert.match(failure('findall(a, b, c).\n'), /findall\/3 is built in/);
  },

  'the library adds the pure list and atom predicates a program uses and does not define'() {
    assert.equal(output('?- append(X, [c], [a, b, c]).\n?- between(1, 3, B).\n'),
      '% Answer 1\nappend([a, b], [c], [a, b, c]).\n\n% Answer 2\nbetween(1, 3, 1).\nbetween(1, 3, 2).\nbetween(1, 3, 3).\n');
    assert.match(output('?- length([a, b], N), reverse([a, b, c], R), nth0(1, [a, b], E), last([a, b], L), sum_list([1, 2], S), max_list([3, 7], M).\n'),
      /"N", 2\),\n    binding\("R", \[c, b, a\]\),\n    binding\("E", b\),\n    binding\("L", b\),\n    binding\("S", 3\),\n    binding\("M", 7\)/);
    assert.match(output('?- msort([b, a, b], M), sort([b, a, b], S), keysort([b-1, a-2, b-0], K).\n'),
      /"M", \[a, b, b\]\),\n    binding\("S", \[a, b\]\),\n    binding\("K", \['-'\(a, 2\), '-'\(b, 1\), '-'\(b, 0\)\]\)/);
    assert.match(output("?- sub_atom(hello, 1, 3, A, S), atom_number('42', N), upcase_atom(hi, U), char_code(C, 97), succ(P, 4).\n"),
      /"A", 1\),\n    binding\("S", ell\),\n    binding\("N", 42\),\n    binding\("U", 'HI'\),\n    binding\("C", a\),\n    binding\("P", 3\)/);
    // A program's own definition replaces the library's.
    assert.equal(output('member(x, _).\n?- member(x, [a]).\n'), '% Answer 1\nmember(x, [a]).\n');
    assert.equal(output('length(_, seven).\n?- length([a], N).\n'), '% Answer 1\nlength([a], seven).\n');
    assert.match(failure('?- sort([X, a], S).\n'), /sorting needs a ground list/);
    // A rule that calls numlist/3 needs its bounds, so it answers only the calls that give them.
    assert.equal(output('count_up(N, L) :- numlist(1, N, L).\n?- count_up(3, L).\n'), '% Answer 1\ncount_up(3, [1, 2, 3]).\n');
    // Each program gets its own copy of the library: compiling one changes its clauses.
    for (let i = 0; i < 2; i++) assert.equal(output('?- subtract([1, 2, 3], [2], D).\n'), '% Answer 1\nsubtract([1, 2, 3], [2], [1, 3]).\n');
    const loaded = compilePl([['?- permutation([1, 2, 3], P), sum_list(P, 6).\n', 'perm.pl']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(checkProof(loadText(loaded.text), result.proof).valid, true);
  },

  'recursive demand-driven predicates are answered once per call'() {
    const fibonacci = ':- table fib/2.\nfib(0, 0).\nfib(1, 1).\nfib(N, F) :- N > 1, A is N - 1, fib(A, X), B is N - 2, fib(B, Y), F is X + Y.\n?- fib(90, F).\n';
    assert.equal(output(fibonacci), '% Answer 1\nfib(90, 2880067194370816120).\n');
    assert.match(compilePl([[fibonacci, 'fib.pl']]).text, /\$pl:call:fib\/2:bf/);
    const lists = 'append([], L, L).\nappend([H | T], L, [H | R]) :- append(T, L, R).\n?- append(X, Y, [a, b]).\n';
    assert.equal(output(lists).split('\n').slice(1).filter(Boolean).sort().join('\n'), 'append([], [a, b], [a, b]).\nappend([a, b], [], [a, b]).\nappend([a], [b], [a, b]).');
    assert.match(failure('p(X, Y) :- q(X).\nq(1).\n?- p(1, Y).\n'), /not ground/);
  },

  'a long chain of demands costs each new fact one lookup'() {
    const chain = (n) => run(compilePl([[`:- table fib/2.\nfib(0, 0).\nfib(1, 1).\nfib(N, F) :- N > 1, A is N - 1, fib(A, X), B is N - 2, fib(B, Y), F is X + Y.\n?- fib(${n}, F).\n`, 'fib.pl']]).program,
      { maxIterations: 100000 }).stats.inferences;
    const [short, long] = [chain(500), chain(2000)];
    assert.ok(long < 5 * short, `${short} ${long}`);
  },

  'a proof of a long chain of demands is made and checked in time near linear in its length'() {
    // Each call's check once walked every table below it, and recording
    // searched every older demand in each round: four times the chain took
    // sixteen times as long.
    const time = (n) => {
      const loaded = compilePl([[`:- table fib/2.\nfib(0, 0).\nfib(1, 1).\nfib(N, F) :- N > 1, A is N - 1, fib(A, X), B is N - 2, fib(B, Y), F is X + Y.\n?- fib(${n}, F).\n`, 'fib.pl']]);
      const start = performance.now();
      const result = run(loaded.program, { proof: true, maxIterations: 100000 });
      assert.equal(checkProof(loaded.program, result.proof).valid, true);
      return performance.now() - start;
    };
    time(100);
    const [short, long] = [Math.min(time(300), time(300)), Math.min(time(1200), time(1200))];
    assert.ok(long < 10 * short, `${Math.round(short)} ms ${Math.round(long)} ms`);
  },

  'a negation over a predicate another rule demands gets its own demands'() {
    // works/2 is recursive over a cycle of dependencies, which a search
    // would follow forever; broken/1 negates it, and fixed/1 demands it
    // after broken/1.
    const text = ':- table works/2.\nmember(X, [X | _]).\nmember(X, [_ | T]) :- member(X, T).\nroot(c).\nnode(a).\nnode(b).\nnode(c).\nnode(d).\n' +
      'dep(a, b).\ndep(b, a).\ndep(b, c).\ndep(d, e).\nrepair([e]).\nworks(X, _Plan) :- root(X).\nworks(X, Plan) :- member(X, Plan).\n' +
      'works(X, Plan) :- dep(X, Y), works(Y, Plan).\nbroken(X) :- node(X), \\+ works(X, []).\nfixed(X) :- repair(P), broken(X), works(X, P).\n?- broken(X).\n?- fixed(X).\n';
    assert.equal(output(text), '% Answer 1\nbroken(d).\n\n% Answer 2\nfixed(d).\n');
    assert.match(compilePl([[text, 'works.pl']]).text, /\$pl:ctx1:works/);
  },

  'a negation over a demand its caller derives is searched instead'() {
    const text = 'member(X, [X | _]).\nmember(X, [_ | T]) :- member(X, T).\nedge(a, b).\nedge(b, c).\nedge(c, a).\n' +
      'path(X, X, _, [X]).\npath(X, Y, Seen, [X | P]) :- edge(X, Z), \\+ member(Z, Seen), path(Z, Y, [Z | Seen], P).\n?- path(a, c, [a], P).\n';
    assert.equal(output(text), '% Answer 1\npath(a, c, [a], [a, b, c]).\n');
    assert.doesNotMatch(compilePl([[text, 'path.pl']]).text, /\$pl:call:member/);
  },

  'fresh/1 makes one witness per binding of the head, which a proof certifies'() {
    assert.equal(output('registered(ada).\nregistered(bea).\nticket(P, T) :- registered(P), fresh(T).\n?- ticket(P, T).\n'),
      "% Answer 1\nticket(ada, skolem(3, 'T', [ada])).\nticket(bea, skolem(3, 'T', [bea])).\n");
    assert.match(failure('p(X, W) :- q(X), fresh(W), r(X).\n'), /fresh\/1 must be the last goal/);
    assert.equal(output(':- table ticket/1.\nticket(T) :- fresh(T).\n?- ticket(T).\n'),
      "% Answer 1\nticket(skolem(1, 'T', [])).\n");
  },

  // atom_length/2 is not built in here: like call/1, an ordinary predicate.
  'strings, atoms and LS names keep apart'() {
    const values = output('call(ada).\nrule(implies(a, b)).\n?- call(X).\n?- rule(R).\n?- X = "café", string_length(X, N), string_concat(X, "!", Y).\n?- atom_length(\'café\', M).\n?- \'[]\' = [].\n?- ada @< bea.\n');
    assert.match(values, /^call\(ada\)\.$/m);
    assert.match(values, /^rule\(implies\(a, b\)\)\.$/m);
    assert.match(values, /binding\("X", "café"\),\n    binding\("N", 4\),\n    binding\("Y", "café!"\)/);
    assert.match(values, /% Answer 4\nanswer\(4, \[\n    binding\("M", 4\)\n\]\)\./);
    assert.match(values, /% Answer 5\nanswer\(5, \[\]\)\./);
    assert.match(values, /% Answer 6\nanswer\(6, \[\]\)\./);
    assert.match(failure('?- "a" @< b.\n'), /two atoms or two strings/);
    assert.equal(output(':- table implies/2.\nbase(a, b).\nimplies(X, Y) :- base(X, Y).\n'), '');
  },

  'syntax outside the subset is rejected with its reason'() {
    assert.match(failure('p :- q, !.\n'), /cut is not supported/);
    assert.match(failure('p :- (q -> r ; s).\n'), /if-then-else is not supported/);
    assert.match(failure(':- dynamic p/1.\n'), /only table directives/);
    assert.match(failure('p :- X.\n'), /a variable is not a goal/);
    assert.match(failure('p([a | b]).\n'), /must end with \[\] or a variable/);
    assert.match(failure('is(1, 2).\n'), /is\/2 is built in/);
    assert.match(failure('"text".\n'), /a string or a list is not a predicate/);
    assert.match(failure('p(0x1F).\n'), /only decimal numbers/);
    assert.match(failure('?- why.\n'), /needs an ordinary query before it/);
  },

  'the command line runs .pl files, with RDF data as rdf/4 facts, and writes Prolog only for them'() {
    const loaded = loadInputs([['name(S, N) :- rdf(S, iri(\'http://e/name\'), literal(N, _), default_graph).\n?- name(S, N).\n', 'names.pl'],
      ['<http://e/a> <http://e/name> "Ada" .\n', 'names.ttl']]);
    assert.equal(writePl(run(loaded.program), loaded), "% Answer 1\nname(iri('http://e/a'), 'Ada').\n");
    assert.match(errorOf(() => loadInputs([['p.', 'x.pl'], ['fact(p)', 'x.js']])), /JSON-LD document of type Program/);
    assert.match(cli(['--to', 'pl', 'test/programs/socrates.jsonld']).stderr, /answers of a Prolog run/);
  },

  'a Prolog witness rule reuses a matching fact from companion RDF data'() {
    const loaded = loadInputs([["rdf(iri('http://e/a'), iri('http://e/p'), O, default_graph) :- fresh(O).\n" +
      "?- rdf(iri('http://e/a'), iri('http://e/p'), O, default_graph).\n", 'x.pl'],
    ['<http://e/a> <http://e/p> <http://e/o> .\n', 'x.ttl']]);
    assert.equal(writePl(run(loaded.program), loaded),
      "% Answer 1\nrdf(iri('http://e/a'), iri('http://e/p'), iri('http://e/o'), default_graph).\n");
  },
};
