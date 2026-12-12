// LS-SPEC 7. Semantics. Herbrand interpretation, variables and witnesses, least models, negation, collection and termination.

// 7.1 Herbrand interpretation.
conformance("an asserted relation does not identify its arguments", [
  spec("LS-SPEC.7.1, LS-SPEC.2.3"),
  stderr('empty'),
  file('program.js', [
    "fact(same('a', 'b'))",
    "query(identical('a', 'b'))",
  ]),
  stdout([
    "// No answers: no query() instance holds.",
  ]),
])

conformance('a predicate of arity zero is an atom of the model', [
  spec('LS-SPEC.7.1, LS-SPEC.8.2'),
  file('program.js', [
    'fact(rain)',
    'implies(rain, wet)',
    "implies(wet, slippery('road'))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "'wet'",
    "slippery('road')",
  ]),
])

conformance('an integer and a float of equal value derive distinct facts', [
  spec('LS-SPEC.7.1, LS-SPEC.2.1, LS-SPEC.8.2'),
  file('program.js', [
    'fact(n(1), n(float(1)))',
    'implies(n(X), m(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'm(1)',
    'm(1.0)',
  ]),
])

conformance('signed zeros derive distinct facts', [
  spec('LS-SPEC.7.1, LS-SPEC.2.3, LS-SPEC.8.2'),
  file('program.js', [
    'fact(z(float(0)), z(float(-0)))',
    'implies(z(X), w(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'w(0.0)',
    'w(-0.0)',
  ]),
])

conformance('a goal with the other signed zero matches a stated fact', [
  spec('LS-SPEC.7.1, LS-SPEC.2.3'),
  args("--goal 'z(-0.0)' program.js"),
  file('program.js', [
    'fact(z(float(0)))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'z(-0.0)',
  ]),
])

conformance('matching a fact does not evaluate an arithmetic term', [
  spec('LS-SPEC.7.1, LS-SPEC.5.1'),
  args("--goal 'known(add(2, 2))' --goal 'known(4)' program.js"),
  file('program.js', [
    'fact(known(4))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'known(4)',
  ]),
])

conformance('an atom and a compound of the same name are different predicates', [
  spec('LS-SPEC.7.1, LS-SPEC.2.1'),
  file('program.js', [
    'fact(p, p(1))',
    'implies(p, q)',
    'implies(p(X), r(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "'q'",
    'r(1)',
  ]),
])

conformance('a witness is an ordinary term for later rules and goals', [
  spec('LS-SPEC.7.1, LS-SPEC.7.2, LS-SPEC.8.2'),
  args('--goal "token(skolem(2, \'T\', [\'ann\']))" program.js'),
  file('program.js', [
    "fact(person('ann'))",
    'implies(person(X), has(X, T))',
    'implies(has(X, T), token(T))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "token(skolem(2, 'T', ['ann']))",
  ]),
])

conformance('a value an arithmetic primitive constructs matches a stated fact', [
  spec('LS-SPEC.7.1, LS-SPEC.7.3'),
  file('program.js', [
    'fact(known(4))',
    'implies([is(Y, mul(2, 2)), known(Y)], ok(Y))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'ok(4)',
  ]),
])

// 7.2 Variables and witnesses.
conformance('a restricted rule nested in another statement is rejected', [
  spec('LS-SPEC.7.2'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), restricted(q(X), r(X, W)))',
  ]),
  stdout([]),
])

conformance("universal fact variables are fresh and shared independently at every call", [
  spec("LS-SPEC.7.2, LS-SPEC.8.1"),
  stderr('empty'),
  file('program.js', [
    "fact(pair(X, X))",
    "query(pair('a', 'a'))",
    "query(pair('b', 'b'))",
    "query(pair('a', 'b'))",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "pair('a', 'a')",
    "pair('b', 'b')",
  ]),
])

conformance('a fact with a variable answers an open goal with a universal answer', [
  spec('LS-SPEC.7.2, LS-SPEC.8.4'),
  args("--goal 'p(Y)' program.js"),
  file('program.js', [
    'fact(p(X))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(A)',
  ]),
])

conformance('a fact with a variable holds for each of its ground instances', [
  spec('LS-SPEC.7.2'),
  args('--goal "likes(\'ann\', \'tea\')" --goal "likes(\'ann\', \'coffee\')" program.js'),
  file('program.js', [
    "fact(likes(X, 'tea'))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "likes('ann', 'tea')",
  ]),
])

conformance('a universal fact satisfies a ground premise of a forward rule', [
  spec('LS-SPEC.7.2, LS-SPEC.8.2'),
  file('program.js', [
    'fact(p(X))',
    "implies(p('a'), q)",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "'q'",
  ]),
])

conformance('a query can report a universal answer', [
  spec('LS-SPEC.7.2, LS-SPEC.8.6'),
  file('program.js', [
    'fact(p(X, X))',
    'query(p(Y, Z))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(A, A)',
  ]),
])

conformance('the other witnesses of a firing are not arguments of a witness', [
  spec('LS-SPEC.7.2, LS-SPEC.8.2'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X, A, B))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(1, skolem(2, 'A', [1]), skolem(2, 'B', [1]))",
  ]),
])

conformance('two firings from one premise fact get different witnesses', [
  spec('LS-SPEC.7.2, LS-SPEC.8.2'),
  file('program.js', [
    'fact(p(1))',
    "implies([p(X), or(unify(Y, 'a'), unify(Y, 'b'))], q(Y, W))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q('a', skolem(2, 'W', ['a']))",
    "q('b', skolem(2, 'W', ['b']))",
  ]),
])

conformance('a restricted rule does not fire where known values satisfy its heads', [
  spec('LS-SPEC.7.2, LS-SPEC.8.2'),
  file('program.js', [
    "fact(human('jo'), father('jo', 'bob'))",
    'restricted(human(X), [father(X, F), man(F)])',
    'implies(father(X, Y), man(Y))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "man('bob')",
  ]),
])

conformance('a restricted rule fires where nothing satisfies its heads', [
  spec('LS-SPEC.7.2, LS-SPEC.8.2'),
  file('program.js', [
    "fact(human('ann'))",
    'restricted(human(X), [father(X, F), man(F)])',
    'implies(father(X, Y), man(Y))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "father('ann', skolem(2, 'F', ['ann']))",
    "man(skolem(2, 'F', ['ann']))",
  ]),
])

conformance('a restricted rule without head-only variables behaves as implies', [
  spec('LS-SPEC.7.2'),
  file('program.js', [
    'fact(p(1))',
    'restricted(p(X), q(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
  ]),
])

conformance('a restricted rule whose premise leaves a head variable unbound is an error', [
  spec('LS-SPEC.7.2'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(X))',
    'restricted(p(X), q(X, W))',
  ]),
  stdout([]),
])

// 7.3 Positive least model.
conformance("a positive cyclic closure reaches its finite least model", [
  spec("LS-SPEC.7.3, LS-SPEC.8.2"),
  stderr('empty'),
  file('program.js', [
    "fact(edge('a', 'b'), edge('b', 'a'), edge('b', 'c'))",
    "implies(edge(X, Y), path(X, Y))",
    "implies([path(X, Y), edge(Y, Z)], path(X, Z))",
    "query(path('a', Z))",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "path('a', 'b')",
    "path('a', 'a')",
    "path('a', 'c')",
  ]),
])

conformance('a goal returns the least-model instances of recursive backward rules', [
  spec('LS-SPEC.7.3, LS-SPEC.8.1'),
  args("--goal 'anc(X, Y)' program.js"),
  file('program.js', [
    "fact(parent('a', 'b'), parent('b', 'c'))",
    'implied_by(anc(X, Y), parent(X, Y))',
    'implied_by(anc(X, Z), [parent(X, Y), anc(Y, Z)])',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "anc('a', 'b')",
    "anc('b', 'c')",
    "anc('a', 'c')",
  ]),
])

conformance('a forward rule uses the answers of backward rules in their order', [
  spec('LS-SPEC.7.3, LS-SPEC.8.1'),
  file('program.js', [
    "fact(edge('a', 'b'), edge('b', 'c'))",
    'implied_by(link(X, Y), edge(X, Y))',
    'implied_by(link(X, Y), edge(Y, X))',
    "implies(link('b', Y), near(Y))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "near('c')",
    "near('a')",
  ]),
])

conformance('a disjunctive body derives the union of its sides, each fact once', [
  spec('LS-SPEC.7.3, LS-SPEC.8.2'),
  file('program.js', [
    'fact(a(1), b(2), b(1))',
    'implies(or(a(X), b(X)), c(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'c(1)',
    'c(2)',
  ]),
])

conformance('a primitive is solved once a backward caller supplies its input', [
  spec('LS-SPEC.7.3'),
  args("--goal 'succ(3, Y)' program.js"),
  file('program.js', [
    'implied_by(succ(X, Y), is(Y, add(X, 1)))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'succ(3, 4)',
  ]),
])

conformance('a primitive whose input no goal of its body binds is an error', [
  spec('LS-SPEC.7.3, LS-SPEC.5.1, LS-SPEC.8.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(n(1))',
    'implies([is(Y, add(X, 1)), n(Z)], m(Y))',
  ]),
  stdout([]),
])

// 7.4 Negation and collection.
conformance("stratified negation is absence relative to the program", [
  spec("LS-SPEC.7.4, LS-SPEC.6.1"),
  stderr('empty'),
  file('program.js', [
    "fact(person('a'), person('b'))",
    "fact(blocked('b'))",
    "implies([person(X), not(blocked(X))], allowed(X))",
    "query(allowed(X))",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "allowed('a')",
  ]),
])

conformance('negation through a backward rule waits for the forward facts it reads', [
  spec('LS-SPEC.7.4, LS-SPEC.6.1'),
  file('program.js', [
    'implies([user(X), not(blocked(X))], ok(X))',
    'implied_by(blocked(X), banned(X))',
    'implies(flag(X), banned(X))',
    "fact(user('a'), user('b'), flag('b'))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "banned('b')",
    "ok('a')",
  ]),
])

conformance('collection waits for the forward facts it collects', [
  spec('LS-SPEC.7.4, LS-SPEC.6.1'),
  file('program.js', [
    'implies(findall(X, m(X), L), all(L))',
    'implies(n(X), m(X))',
    'fact(n(1), n(2))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'm(1)',
    'm(2)',
    'all([1, 2])',
  ]),
])

conformance('collection lists derived facts before program facts', [
  spec('LS-SPEC.7.4, LS-SPEC.8.1'),
  file('program.js', [
    'fact(m(9))',
    'fact(n(1))',
    'implies(n(X), m(X))',
    'query(findall(X, m(X), L))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'findall(A, m(A), [1, 9])',
  ]),
])

conformance('collection keeps nonground instances', [
  spec('LS-SPEC.7.4'),
  file('program.js', [
    'fact(p(X))',
    'fact(p(1))',
    'query(findall(Y, p(Y), L))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'findall(A, p(A), [B, 1])',
  ]),
])

conformance('collection order follows clause order and keeps duplicate source facts', [
  spec('LS-SPEC.7.4'),
  file('program.js', [
    'fact(p(2), p(1), p(2))',
    'query(findall(X, p(X), L))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'findall(A, p(A), [2, 1, 2])',
  ]),
])

conformance('a negation fails when a universal fact covers its goal', [
  spec('LS-SPEC.7.4, LS-SPEC.7.2'),
  file('program.js', [
    'fact(p(X))',
    "query(not(p('a')))",
  ]),
  stdout([
    '// No answers: no query() instance holds.',
  ]),
])

conformance('three strata of negation are evaluated in rank order', [
  spec('LS-SPEC.7.4, LS-SPEC.6.1, LS-SPEC.8.2'),
  file('program.js', [
    'fact(n(1), n(2), n(3))',
    'implies([n(X), not(big(X))], tiny(X))',
    'implies([n(X), not(mid(X))], big(X))',
    'implies([n(X), lt(X, 2)], mid(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'mid(1)',
    'big(2)',
    'big(3)',
    'tiny(1)',
  ]),
])

// 7.5 Sets and operational behavior.
conformance("mode-sensitive disequality can distinguish an open and a bound call", [
  spec("LS-SPEC.7.5"),
  args("--goal 'p(X)' --goal 'p('\"'\"'b'\"'\"')' program.js"),
  stderr('empty'),
  file('program.js', [
    "fact(q('b'))",
    "implied_by(p(X), [not_unify(X, 'a'), q(X)])",
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "p('b')",
  ]),
])

conformance('once in a forward rule keeps the first solution', [
  spec('LS-SPEC.7.5, LS-SPEC.4.2'),
  file('program.js', [
    'fact(c(2), c(1))',
    'implies(once(c(X)), first(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'first(2)',
  ]),
])

conformance('a forward rule inherits the bindings it calls a mode-sensitive rule with', [
  spec('LS-SPEC.7.5'),
  file('program.js', [
    "fact(q('b'))",
    "implied_by(p(X), [not_unify(X, 'a'), q(X)])",
    "fact(t('b'))",
    'implies(p(X), s(X))',
    'implies([t(X), p(X)], r(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "r('b')",
  ]),
])

conformance('is_var observes whether a caller bound the argument', [
  spec('LS-SPEC.7.5'),
  args('--goal "open(Y)" --goal "open(\'a\')" program.js'),
  file('program.js', [
    'implied_by(open(X), is_var(X))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'open(A)',
  ]),
])

conformance('identical tells one unbound variable from two', [
  spec('LS-SPEC.7.5'),
  args("--goal 'same(P, Q)' --goal 'same(R, R)' program.js"),
  file('program.js', [
    'implied_by(same(X, Y), identical(X, Y))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'same(A, A)',
  ]),
])

conformance('search keeps the alternative derivations that derived facts suppress', [
  spec('LS-SPEC.7.5, LS-SPEC.8.2'),
  file('program.js', [
    'fact(a(1))',
    'implied_by(b(X), a(X))',
    'implied_by(b(X), a(X))',
    'implies(a(X), c(X))',
    'implies(a(X), c(X))',
    'query(findall(X, b(X), L), findall(Y, c(Y), M))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'and(findall(A, b(A), [1, 1]), findall(B, c(B), [1]))',
  ]),
])

conformance('once in a backward rule depends on the bindings of its call', [
  spec('LS-SPEC.7.5'),
  args("--goal 'pick(X)' --goal 'pick(2)' program.js"),
  file('program.js', [
    'fact(c(1), c(2))',
    'implied_by(pick(X), once(c(X)))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'pick(1)',
    'pick(2)',
  ]),
])

conformance('a state test replays with the bindings of its call', [
  spec('LS-SPEC.7.5, LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(r(1))',
    "implies([r(N), is_var(X), unify(X, 'a')], q(N, X))",
  ]),
  file('proof.js', [
    "q(1, 'a')",
    "step(q(1, 'a'), clause(2), {N: 1, X: 'a'}, [r(1), is_var('a'), unify('a', 'a')])",
    "derived(q(A, B), [q(1, 'a')])",
    "called(q(A, B), [q(1, 'a')])",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    "q(1, 'a')",
    '',
    "// Proof check (LS-SPEC 11.2-11.6):",
    "// Questions: every claim is an answer, and every required answer is claimed.",
    "// Call tables: every consulted table matches its one-level expansion against the program.",
    "// Derived listings: every consulted listing is closed under the forward rules.",
    "// Replay: every required firing replays from no bindings; primitives, controls and",
    "// Skolem witnesses are checked at the bindings where they run.",
    "// Evidence: every recorded step, call table and listing is used by the check.",
    '',
    "verdict('checked')",
  ]),
])

conformance('a state test that held only for the final instance fails', [
  spec('LS-SPEC.7.5, LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(r(1))',
    "implies([r(N), is_atom(X), unify(X, 'a')], q(N, X))",
  ]),
  file('proof.js', [
    "q(1, 'a')",
    "step(q(1, 'a'), clause(2), {N: 1, X: 'a'}, [r(1), is_atom('a'), unify('a', 'a')])",
    "derived(q(A, B), [q(1, 'a')])",
    "called(q(A, B), [q(1, 'a')])",
  ]),
])

// 7.6 Termination and proof claims.
conformance('a recursive rule with an empty least model still recurs on a ground goal', [
  spec('LS-SPEC.7.6, LS-SPEC.8.3'),
  args('--max-depth 50 --goal "p(\'a\')" program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implied_by(p(X), p(X))',
  ]),
  stdout([]),
])

conformance('term construction gives an infinite closure that exceeds the round bound', [
  spec('LS-SPEC.7.6, LS-SPEC.8.3'),
  args('--max-iterations 5 program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(n(z))',
    'implies(n(X), n(s(X)))',
  ]),
  stdout([]),
])

conformance('a contradiction halts an otherwise infinite closure', [
  spec('LS-SPEC.7.6, LS-SPEC.8.5'),
  exit(65),
  file('program.js', [
    'fact(n(0))',
    'implies([n(X), is(Y, add(X, 1))], n(Y))',
    'contradiction(n(3))',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    'n(1)',
    'n(2)',
    'n(3)',
    "'false'",
  ]),
])

conformance('search that recurs after a first answer still exceeds the bound', [
  spec('LS-SPEC.7.6, LS-SPEC.8.3'),
  args('--max-depth 50 --goal "p(\'b\')" program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "fact(p('b'))",
    'implied_by(p(X), p(X))',
  ]),
])

conformance('a tabled call that depends only on itself has no answer', [
  spec('LS-SPEC.7.6, LS-SPEC.8.1'),
  file('program.js', [
    "tabled('p', 1)",
    'implied_by(p(X), p(X))',
    "query(p('a'))",
  ]),
  stdout(['// No answers: no query() instance holds.']),
])

conformance('a ground tabled call ends once it has its answer', [
  spec('LS-SPEC.7.6, LS-SPEC.8.1'),
  file('program.js', [
    "tabled('r', 1)",
    'fact(r(0))',
    'implied_by(r(N), [r(M), is(N, add(M, 1))])',
    'query(r(3))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'r(3)',
  ]),
])
