// LS-SPEC 8. Evaluation and Conclusions. Goal search, forward evaluation and witnesses, resource bounds, external goals, contradictions, reported conclusions and proof generation.

// 8.1 Goal search.
conformance('derived facts are tried before program clauses', [
  spec('LS-SPEC.8.1'),
  args("program.js --goal 'p(X)'"),
  file('program.js', [
    "fact(p('source'))",
    'fact(q)',
    "implies(q, p('derived'))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p('derived')",
    "p('source')",
  ]),
])

conformance('program clauses are tried in clause order', [
  spec('LS-SPEC.8.1'),
  args("program.js --goal 'p(X)'"),
  file('program.js', [
    'fact(p(1))',
    'implied_by(p(X), q(X))',
    'fact(p(3))',
    'fact(q(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(1)',
    'p(2)',
    'p(3)',
  ]),
])

conformance('a goal meets the derived instance before the universal program fact', [
  spec('LS-SPEC.8.1, LS-SPEC.8.4'),
  args("--goal 'p(Z)' program.js"),
  file('program.js', [
    'fact(p(X))',
    'fact(q(1))',
    'implies(q(Y), p(Y))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(1)',
    'p(A)',
  ]),
])

conformance('an arithmetic goal waits until a later goal of its body binds its expression', [
  spec('LS-SPEC.8.1, LS-SPEC.5.1'),
  args("--goal 'total(T)' program.js"),
  file('program.js', [
    'fact(price(3))',
    'implied_by(total(T), [is(T, add(P, 1)), price(P)])',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'total(4)',
  ]),
])

conformance('goals set aside are tried again in written order before each next goal', [
  spec('LS-SPEC.8.1'),
  args("--goal 'r(A)' program.js"),
  file('program.js', [
    'implied_by(r(A), [is(A, add(B, 1)), is(B, add(C, 1)), unify(C, 1)])',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'r(3)',
  ]),
])

conformance('a goal set aside runs as soon as it can, before the next written goal', [
  spec('LS-SPEC.8.1, LS-SPEC.7.5'),
  args("--goal 'o(A)' program.js"),
  file('program.js', [
    'implied_by(o(A), [is(A, add(B, 1)), unify(B, 1), is_nonvar(A)])',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'o(2)',
  ]),
])

conformance('a called variable waits until a later goal binds it', [
  spec('LS-SPEC.8.1, LS-SPEC.4.1'),
  args("--goal 'r(X)' program.js"),
  file('program.js', [
    'fact(p(1))',
    'implied_by(r(X), [G, unify(G, p(X))])',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'r(1)',
  ]),
])

conformance('a goal that still waits when its body ends raises its error', [
  spec('LS-SPEC.8.1, LS-SPEC.5.1'),
  args("--goal 'stuck(T)' program.js"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implied_by(stuck(T), [is(T, add(P, 1)), unify(T, 5)])',
  ]),
])

conformance('a goal set aside in an inner body does not wait for the body around it', [
  spec('LS-SPEC.8.1, LS-SPEC.4.2'),
  args("--goal 'inner(T)' program.js"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(price(3))',
    'implied_by(inner(T), [call(is(T, add(P, 1))), price(P)])',
  ]),
])

conformance('a forward rule body waits as a backward one does', [
  spec('LS-SPEC.8.1, LS-SPEC.8.2'),
  args("program.js"),
  file('program.js', [
    'fact(price(3))',
    'implies([is(T, add(P, 1)), price(P)], total(T))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'total(4)',
  ]),
])

conformance('a proof of a body whose goal waited checks', [
  spec('LS-SPEC.8.1, LS-SPEC.10.2, LS-SPEC.11.4'),
  args("--prove-and-check program.js"),
  file('program.js', [
    'fact(price(3))',
    'implies([is(T, add(P, 1)), not(cheap(T)), price(P)], total(T))',
    'query(total(T))',
  ]),
])

conformance('derived facts are tried in the order they were derived', [
  spec('LS-SPEC.8.1, LS-SPEC.8.2'),
  args("--goal 'p(X)' program.js"),
  file('program.js', [
    'fact(s(1))',
    "implies(q, p('late'))",
    "implies(s(X), [p('early'), q])",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p('early')",
    "p('late')",
  ]),
])

conformance('a backward rule body meets derived facts before program facts', [
  spec('LS-SPEC.8.1'),
  args("--goal 'a(X)' program.js"),
  file('program.js', [
    'fact(b(1))',
    'fact(s)',
    'implies(s, b(2))',
    'implied_by(a(X), b(X))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'a(2)',
    'a(1)',
  ]),
])

conformance('a conjunction is searched depth-first, left to right', [
  spec('LS-SPEC.8.1'),
  args("--goal '[a(X), b(Y)]' program.js"),
  file('program.js', [
    "fact(a(1), a(2), b('x'), b('y'))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "and(a(1), b('x'))",
    "and(a(1), b('y'))",
    "and(a(2), b('x'))",
    "and(a(2), b('y'))",
  ]),
])

conformance('each use of a clause renames its variables apart', [
  spec('LS-SPEC.8.1'),
  args("--goal 'two(P, Q)' program.js"),
  file('program.js', [
    'fact(same(X, X))',
    'implied_by(two(A, B), [same(A, 1), same(B, 2)])',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'two(1, 2)',
  ]),
])

conformance('an appended backward clause answers in its clause position, by instance creation order', [
  spec('LS-SPEC.8.1, LS-SPEC.6.2'),
  args("--goal 'v(Y)' program.js"),
  file('program.js', [
    "fact(k('b'), k('a'))",
    "implies(k(X), implied_by(v(X), 'true'))",
    "fact(v('z'))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "v('z')",
    "v('b')",
    "v('a')",
  ]),
])

conformance('a generated backward rule searches its own body with its capture bound', [
  spec('LS-SPEC.8.1, LS-SPEC.6.2'),
  args("--goal 'v(A, B)' program.js"),
  file('program.js', [
    'fact(k(1))',
    'implies(k(X), implied_by(v(X, Y), w(Y)))',
    "fact(w('a'), w('b'))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "v(1, 'a')",
    "v(1, 'b')",
  ]),
])

conformance('the occurs check applies when a goal meets a fact', [
  spec('LS-SPEC.8.1, LS-SPEC.2.3'),
  args("--goal 'loop(Y, f(Y))' program.js"),
  file('program.js', [
    'fact(loop(X, X))',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a tabled left-recursive rule ends on a cyclic graph', [
  spec('LS-SPEC.8.1'),
  args("program.js --goal \"path('a', Y)\""),
  file('program.js', [
    "tabled('path', 2)",
    "fact(edge('a', 'b'), edge('b', 'a'))",
    'implied_by(path(X, Y), [path(X, Z), edge(Z, Y)])',
    'implied_by(path(X, Y), edge(X, Y))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "path('a', 'a')",
    "path('a', 'b')",
  ]),
])

conformance('a tabled call gives each answer once, in the standard order', [
  spec('LS-SPEC.8.1'),
  file('program.js', [
    "tabled('p', 1)",
    'fact(p(3), p(1), p(1), p(2))',
    'implies(findall(X, p(X), L), all(L))',
    'implies(once(p(X)), first(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'first(1)',
    'all([1, 2, 3])',
  ]),
])

conformance('a tabled call answers from the facts derived so far', [
  spec('LS-SPEC.8.1, LS-SPEC.8.2'),
  file('program.js', [
    "tabled('reach', 2)",
    "fact(e('a', 'b'), e('b', 'c'), e('c', 'd'))",
    'implies(e(X, Y), link(X, Y))',
    'implied_by(reach(X, Y), link(X, Y))',
    'implied_by(reach(X, Y), [reach(X, Z), link(Z, Y)])',
    'implies([reach(X, Y), reach(Y, Z)], link(X, Z))',
    "query(reach('a', Y))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "reach('a', 'b')",
    "reach('a', 'c')",
    "reach('a', 'd')",
  ]),
])

conformance('an answer of a tabled call that is not ground is an error', [
  spec('LS-SPEC.8.1'),
  exit(1),
  file('program.js', [
    "tabled('p', 1)",
    "implied_by(p(X), 'true')",
    'query(p(X))',
  ]),
  stdout([]),
  stderr('nonempty'),
])

conformance('a group of tabled calls is complete only when none of them gains an answer', [
  spec('LS-SPEC.8.1'),
  file('program.js', [
    "tabled('s', 1)",
    "tabled('t', 1)",
    'fact(base(1), next(1, 2), next(2, 3))',
    'implied_by(s(X), [t(X), gt(X, 2)])',
    'implied_by(t(X), base(X))',
    'implied_by(t(X), [t(Y), next(Y, X)])',
    'implied_by(t(X), s(X))',
    'query(s(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    's(3)',
  ]),
])

conformance('a call table keeps repeated answers', [
  spec('LS-SPEC.8.1, LS-SPEC.10.3'),
  args("--proof --goal 'q(1)' program.js"),
  file('program.js', [
    'fact(p(1), r(1))',
    'implied_by(q(X), p(X))',
    'implied_by(q(X), r(X))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'q(1)',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'called(q(1), [q(1), q(1)])',
  ]),
])

conformance('a goal answered by a derived fact cites the forward rule', [
  spec('LS-SPEC.8.1, LS-SPEC.10.2'),
  args("--proof --goal 'q(X)' program.js"),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'q(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

// 8.2 Forward evaluation and witnesses.
conformance('embedded control characters do not merge distinct derived facts', [
  spec('LS-SPEC.8.2, LS-SPEC.9.2'),
  file('program.js', [
    'fact(seed)',
    "implies(seed, [p('a\\u0001\\u0000a\\u0001b', 'c'), p('a', 'b\\u0001\\u0000a\\u0001c')])",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "p('a\\u0001\\u0000a\\u0001b', 'c')",
    "p('a', 'b\\u0001\\u0000a\\u0001c')",
  ]),
])

conformance("a forward rule's conclusions feed rules in later rounds", [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    'fact(a(1))',
    'implies(b(X), c(X))',
    'implies(a(X), b(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'b(1)',
    'c(1)',
  ]),
])

conformance('forward rules close over cycles', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    "fact(edge('a', 'b'), edge('b', 'a'))",
    'implies(edge(X, Y), path(X, Y))',
    'implies([path(X, Y), edge(Y, Z)], path(X, Z))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "path('a', 'b')",
    "path('b', 'a')",
    "path('a', 'a')",
    "path('b', 'b')",
  ]),
])

conformance('a conclusion identical to a program fact is not derived again', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), p(X))',
  ]),
  stdout([
    '// No conclusions: the program derives no facts.',
  ]),
])

conformance('an unbound head variable becomes a Skolem term of its own per activation', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    "fact(person('ann'), person('bob'))",
    'implies(person(X), has_parent(X, Y))',
    'implies([has_parent(X, P), has_parent(Y, P), not_identical(X, Y)], siblings(X, Y))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "has_parent('ann', skolem(3, 'Y', ['ann']))",
    "has_parent('bob', skolem(3, 'Y', ['bob']))",
  ]),
])

conformance('activations giving the same head instance share their Skolem terms', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    "fact(p('a', 1), p('a', 2))",
    'implies(p(X, Y), q(X, B))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q('a', skolem(3, 'B', ['a']))",
  ]),
])

conformance('each rule has Skolem terms of its own', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    "fact(p('a', 1))",
    'implies(p(X, Y), q(X, B))',
    'implies(p(X, Y), q2(X, B))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q('a', skolem(2, 'B', ['a']))",
    "q2('a', skolem(3, 'B', ['a']))",
  ]),
])

conformance('a Skolem term a head variable stands for is named after it in any order', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    'fact(p(Y))',
    'implies(p(X), q(X, Y))',
    'implies(p(X), r(Y, X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(skolem(2, 'X', []), skolem(2, 'Y', []))",
    "r(skolem(3, 'Y', []), skolem(3, 'X', []))",
  ]),
])

conformance('head variables sharing a Skolem term are named by the first', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    'fact(same(Z, Z))',
    'implies(same(A, B), r(B, A, _))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "r(skolem(2, 'B', []), skolem(2, 'B', []), skolem(2, '_0', []))",
  ]),
])

conformance('a brought-in variable keeps its name when free and is numbered otherwise', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    'fact(p(f(Y, Y1)))',
    'implies(p(X), q(X, Y))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(f(skolem(2, 'Y2', []), skolem(2, 'Y1', [])), skolem(2, 'Y', []))",
  ]),
])

conformance('a rule that keeps meeting new activations exceeds the bound', [
  spec('LS-SPEC.8.2, LS-SPEC.8.3'),
  args('--max-iterations 10 program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "fact(person('ann'))",
    'implies(person(X), [has_parent(X, P), person(P)])',
  ]),
  stdout([]),
])

conformance('the same activation in a later round gets the same Skolem terms', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    "fact(person('ann'))",
    'implies(person(X), has_parent(X, Y))',
    'implies(has_parent(X, P), known(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "has_parent('ann', skolem(2, 'Y', ['ann']))",
    "known('ann')",
  ]),
])

conformance('Skolem terms are shared across the heads of one activation', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    "fact(person('ann'))",
    'implies(person(X), [r(X, Y, Z, Y), s(Z)])',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "r('ann', skolem(2, 'Y', ['ann']), skolem(2, 'Z', ['ann']), skolem(2, 'Y', ['ann']))",
    "s(skolem(2, 'Z', ['ann']))",
  ]),
])

conformance('query reports each instance once', [
  spec('LS-SPEC.8.2, LS-SPEC.8.6'),
  file('program.js', [
    'fact(p(1), p(1), p(2))',
    'query(p(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(1)',
    'p(2)',
  ]),
])

conformance("goals replace the program's own queries", [
  spec('LS-SPEC.8.2, LS-SPEC.8.6'),
  args("program.js --goal 'q(Y)'"),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'query(p(X))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'q(1)',
  ]),
])

conformance('a contradiction stops reasoning and prints what was derived', [
  spec('LS-SPEC.8.2, LS-SPEC.8.5, LS-SPEC.8.6'),
  exit(65),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'contradiction(q(X))',
    'query(p(X))',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    'q(1)',
    "'false'",
  ]),
])

conformance('a contradiction stops the rules after it', [
  spec('LS-SPEC.8.2'),
  exit(65),
  file('program.js', [
    'fact(p(1))',
    'contradiction(p(1))',
    'implies(p(X), q(X))',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "'false'",
  ]),
])

conformance('witness arguments follow the first occurrence of head variables across heads', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    'fact(p(1, 2))',
    'implies(p(X, Y), [q(Y, W), r(X, W)])',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(2, skolem(2, 'W', [2, 1]))",
    "r(1, skolem(2, 'W', [2, 1]))",
  ]),
])

conformance('a witness argument may be a compound holding a list', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    'fact(p(f(1, [2, 3])))',
    'implies(p(X), q(X, W))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(f(1, [2, 3]), skolem(2, 'W', [f(1, [2, 3])]))",
  ]),
])

conformance('a universal program fact does not suppress a ground derived instance', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    'fact(p(X))',
    'fact(q(1))',
    'implies(q(Y), p(Y))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'p(1)',
  ]),
])

conformance("a later clause in the same round sees an earlier clause's conclusions", [
  spec('LS-SPEC.8.2'),
  exit(65),
  file('program.js', [
    'fact(a(1))',
    'implies(a(X), b(X))',
    'contradiction(b(X))',
    'implies(a(X), c(X))',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    'b(1)',
    "'false'",
  ]),
])

conformance("an earlier clause sees a later clause's conclusions in the next round", [
  spec('LS-SPEC.8.2'),
  exit(65),
  file('program.js', [
    'fact(a(1))',
    'contradiction(b(X))',
    'implies(a(X), b(X))',
    'implies(a(X), c(X))',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    'b(1)',
    'c(1)',
    "'false'",
  ]),
])

conformance("a clause's conclusions are published after all its solutions are found", [
  spec('LS-SPEC.8.2, LS-SPEC.8.1'),
  exit(65),
  file('program.js', [
    'fact(n(1))',
    'implies([n(X), lt(X, 3), is(Y, add(X, 1))], n(Y))',
    'implies(n(X), seen(X))',
    'contradiction(n(3))',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    'n(2)',
    'seen(2)',
    'seen(1)',
    'n(3)',
    'seen(3)',
    "'false'",
  ]),
])

conformance('a query stated before the rules still reports their conclusions', [
  spec('LS-SPEC.8.2, LS-SPEC.8.6'),
  file('program.js', [
    'query(q(X))',
    'fact(p(1))',
    'implies(p(X), q(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'q(1)',
  ]),
])

conformance('a query of three goals reports one flat conjunction', [
  spec('LS-SPEC.8.2, LS-SPEC.9.3'),
  file('program.js', [
    'fact(p(1), q(1), r(1))',
    'query(p(X), q(X), r(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'and(p(1), q(1), r(1))',
  ]),
])

conformance('a query is not run when goals are given', [
  spec('LS-SPEC.8.2, LS-SPEC.8.4'),
  args("--goal 'p(X)' program.js"),
  file('program.js', [
    'fact(p(1))',
    'query(is(X, Y))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(1)',
  ]),
])

conformance('an error in a query fails the run', [
  spec('LS-SPEC.8.2, LS-SPEC.8.6'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(1))',
    'query(is(X, Y))',
  ]),
  stdout([]),
])

conformance('a rule publishes its conclusions solution by solution, heads in order', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    'fact(p(1))',
    'fact(p(2))',
    'implies(p(X), [a(X), b(X)])',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'a(1)',
    'b(1)',
    'a(2)',
    'b(2)',
  ]),
])

conformance('a restricted rule runs before one whose heads it can satisfy', [
  spec('LS-SPEC.8.2'),
  file('program.js', [
    "fact(f('a'), f('b'), e('b', 'a'))",
    'restricted(f(X), h(W))',
    'restricted(f(Y), [g(Y, W), h(W)])',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "g('a', skolem(5, 'W', ['a']))",
    "h(skolem(5, 'W', ['a']))",
    "g('b', skolem(5, 'W', ['b']))",
    "h(skolem(5, 'W', ['b']))",
  ]),
])

conformance('a restricted witness that later facts make unneeded is an error', [
  spec('LS-SPEC.8.2'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "fact(f('a'))",
    'restricted(f(X), h(W))',
    'implies(g(X, Y), h(Y))',
    'restricted(f(X), g(X, W))',
  ]),
  stdout([]),
])

conformance('a witness is the value of its head variable in the bindings', [
  spec('LS-SPEC.8.2, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    "fact(person('ann'))",
    'implies(person(X), has(X, T))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "has('ann', skolem(2, 'T', ['ann']))",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(has('ann', skolem(2, 'T', ['ann'])), clause(2), {X: 'ann', T: skolem(2, 'T', ['ann'])}, [person('ann')])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived(has(A, B), [has('ann', skolem(2, 'T', ['ann']))])",
    "called(has(A, B), [has('ann', skolem(2, 'T', ['ann']))])",
  ]),
])

conformance('heads sharing a witness have a step each with the same bindings', [
  spec('LS-SPEC.8.2, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    "fact(person('ann'))",
    'implies(person(X), [has(X, T), owns(T, X)])',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "has('ann', skolem(2, 'T', ['ann']))",
    "owns(skolem(2, 'T', ['ann']), 'ann')",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(has('ann', skolem(2, 'T', ['ann'])), clause(2), {X: 'ann', T: skolem(2, 'T', ['ann'])}, [person('ann')])",
    "step(owns(skolem(2, 'T', ['ann']), 'ann'), clause(2), {X: 'ann', T: skolem(2, 'T', ['ann'])}, [person('ann')])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived(has(A, B), [has('ann', skolem(2, 'T', ['ann']))])",
    "derived(owns(A, B), [owns(skolem(2, 'T', ['ann']), 'ann')])",
    "called(has(A, B), [has('ann', skolem(2, 'T', ['ann']))])",
    "called(owns(C, D), [owns(skolem(2, 'T', ['ann']), 'ann')])",
  ]),
])

conformance('a forged witness fails', [
  spec('LS-SPEC.8.2, LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "fact(person('ann'))",
    'implies(person(X), has(X, T))',
  ]),
  file('proof.js', [
    "has('ann', skolem(2, 'T', ['ann']))",
    "step(has('ann', skolem(2, 'T', ['ann'])), clause(2), {X: 'ann', T: skolem(2, 'T', ['ann'])}, [person('ann')])",
    "derived(has(A, B), [has('ann', skolem(2, 'T', ['ann'])), has('ann', skolem(2, 'T', ['bob']))])",
    "called(has(A, B), [has('ann', skolem(2, 'T', ['ann'])), has('ann', skolem(2, 'T', ['bob']))])",
    "has('ann', skolem(2, 'T', ['bob']))",
    "step(has('ann', skolem(2, 'T', ['bob'])), clause(2), {X: 'ann', T: skolem(2, 'T', ['bob'])}, [person('ann')])",
  ]),
])

conformance('a witness replaced by a constant fails', [
  spec('LS-SPEC.8.2, LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "fact(person('ann'))",
    'implies(person(X), has(X, T))',
  ]),
  file('proof.js', [
    "has('ann', skolem(2, 'T', ['ann']))",
    "step(has('ann', skolem(2, 'T', ['ann'])), clause(2), {X: 'ann', T: skolem(2, 'T', ['ann'])}, [person('ann')])",
    "derived(has(A, B), [has('ann', skolem(2, 'T', ['ann'])), has('ann', 't1')])",
    "called(has(A, B), [has('ann', skolem(2, 'T', ['ann'])), has('ann', 't1')])",
    "has('ann', 't1')",
    "step(has('ann', 't1'), clause(2), {X: 'ann', T: 't1'}, [person('ann')])",
  ]),
])

// 8.3 Resource bounds.
conformance('exceeding max-depth is an error', [
  spec('LS-SPEC.8.3'),
  args('program.js --goal \'\'"\'"\'p\'"\'"\'\' --max-depth 10'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'implied_by(p, p)',
  ]),
  stdout([]),
])

conformance('exceeding max-iterations is an error', [
  spec('LS-SPEC.8.3'),
  args('program.js --max-iterations 3'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'fact(n(0))',
    'implies([n(N), is(M, add(N, 1))], n(M))',
  ]),
  stdout([]),
])

conformance('exceeding max-inferences is an error', [
  spec('LS-SPEC.8.3'),
  args('program.js --max-inferences 1'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'fact(p(1))',
    'implies([p(X), p(X)], q(X))',
  ]),
  stdout([]),
])

conformance('bounds large enough change nothing', [
  spec('LS-SPEC.8.3'),
  args('program.js --max-depth 5 --max-iterations 5 --max-inferences 100'),
  file('program.js', [
    'fact(n(0))',
    'implies([n(N), lt(N, 3), is(M, add(N, 1))], n(M))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'n(1)',
    'n(2)',
    'n(3)',
  ]),
])

conformance('exceeding max-depth inside a forward rule body is an error', [
  spec('LS-SPEC.8.3'),
  args('--max-depth 20 program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(s(1))',
    'implied_by(loop(X), loop(X))',
    'implies([s(X), loop(X)], t(X))',
  ]),
  stdout([]),
])

conformance('max-inferences bounds the search of a goal', [
  spec('LS-SPEC.8.3, LS-SPEC.8.4'),
  args("--max-inferences 2 --goal '[p(X), p(Y), p(Z)]' program.js"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([]),
])

conformance('max-inferences bounds an endless backward search', [
  spec('LS-SPEC.8.3'),
  args("--max-inferences 100 --goal 'p()' program.js"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implied_by(p, p)',
  ]),
  stdout([]),
])

conformance('the largest safe bounds are accepted', [
  spec('LS-SPEC.8.3'),
  args('--max-depth 9007199254740991 --max-iterations 9007199254740991 --max-inferences 9007199254740991 program.js'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
  ]),
])

conformance('a fractional round bound is rejected', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--max-iterations 2.5 program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([]),
])

conformance('a zero round bound is rejected', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--max-iterations 0 program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([]),
])

conformance('max_iterations counts the final round that adds nothing', [
  spec('LS-SPEC.8.3'),
  args('--max-iterations 1 program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(n(0))',
    'implies(n(0), n(1))',
  ]),
  stdout([
  ]),
])

conformance('two rounds suffice for one productive round', [
  spec('LS-SPEC.8.3'),
  args('--max-iterations 2 program.js'),
  file('program.js', [
    'fact(n(0))',
    'implies(n(0), n(1))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'n(1)',
  ]),
])

conformance('max_depth counts the rule bodies a goal is nested in', [
  spec('LS-SPEC.8.3'),
  args('--max-depth 1 --goal "q(X)" program.js'),
  file('program.js', [
    'fact(p(1))',
    'implied_by(q(X), p(X))',
    'implied_by(r(X), q(X))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'q(1)',
  ]),
])

conformance('max_depth stops a goal nested one rule body too deep', [
  spec('LS-SPEC.8.3'),
  args('--max-depth 1 --goal "r(X)" program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(1))',
    'implied_by(q(X), p(X))',
    'implied_by(r(X), q(X))',
  ]),
  stdout([
  ]),
])

conformance('max_inferences counts a conjunction as a goal started', [
  spec('LS-SPEC.8.3'),
  args('--max-inferences 2 --goal "[p(X), p(Y)]" program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
  ]),
])

conformance('three inferences answer a conjunction of two goals', [
  spec('LS-SPEC.8.3'),
  args('--max-inferences 3 --goal "[p(X), p(Y)]" program.js'),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(p(1), p(1))',
  ]),
])

conformance('a bound error writes no conclusions, not even earlier answers', [
  spec('LS-SPEC.8.3'),
  args('--max-depth 50 --goal "n(X)" --goal "loop(1)" program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(n(0))',
    'implies([n(X), lt(X, 2), is(Y, add(X, 1))], n(Y))',
    'implied_by(loop(X), loop(X))',
  ]),
  stdout([
  ]),
])

conformance('a bound must be a positive integer', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('program.js --max-depth 0'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', []),
  stdout([]),
])

conformance('a bound must be an integer', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('program.js --max-inferences many'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', []),
  stdout([]),
])

conformance('a bound must be exactly representable as a safe integer', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('program.js --max-inferences 9007199254740992'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', []),
  stdout([]),
])

conformance('an overflowing bound is rejected instead of disabling the limit', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('program.js --max-depth 9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', []),
  stdout([]),
])

conformance("--max-depth stops runaway recursion with an error", [
  spec("LS-SPEC.8.3, README.command-line"),
  args("program.js --goal 'p(1)' --max-depth 10"),
  exit(1),
  stderr(prefix('eyemind:')),
  file("program.js", [
    "implied_by(p(X), p(X))",
  ]),
  stdout([
]),
])

conformance("--max-iterations bounds the forward rounds", [
  spec("LS-SPEC.8.3, README.command-line"),
  args("program.js --max-iterations 5"),
  exit(1),
  stderr(prefix('eyemind:')),
  file("program.js", [
    "fact(n(0))",
    "implies([n(X), is(Y, add(X, 1))], n(Y))",
  ]),
  stdout([
]),
])

conformance("--max-inferences bounds the goals started", [
  spec("LS-SPEC.8.3, README.command-line"),
  args("program.js --max-inferences 50"),
  exit(1),
  stderr(prefix('eyemind:')),
  file("program.js", [
    "fact(n(0))",
    "implies([n(X), is(Y, add(X, 1))], n(Y))",
  ]),
  stdout([
]),
])

conformance("-c applies reasoning bounds to proof generation", [
  spec("LS-SPEC.8.3, README.command-line"),
  args("-c --max-iterations 5 program.js"),
  exit(1),
  stderr(prefix('eyemind:')),
  file("program.js", [
    "fact(n(0))",
    "implies([n(X), is(Y, add(X, 1))], n(Y))",
  ]),
  stdout([
]),
])

conformance("the largest safe integer is an accepted bound", [
  spec("LS-SPEC.8.3, README.command-line"),
  args("program.js --max-iterations 9007199254740991"),
  file("program.js", [
    "fact(p(1))",
    "implies(p(X), q(X))",
  ]),
  stdout([
    "// Conclusions: the facts the program derives, in the order derived.",
    "q(1)",
  ]),
])

conformance("a negative bound is rejected", [
  spec("LS-SPEC.8.3, README.command-line"),
  args("program.js --max-iterations -5"),
  exit(1),
  stderr(prefix('eyemind:')),
  file("program.js", [
]),
  stdout([
]),
])

conformance("a fractional bound is rejected", [
  spec("LS-SPEC.8.3, README.command-line"),
  args("program.js --max-depth 2.5"),
  exit(1),
  stderr(prefix('eyemind:')),
  file("program.js", [
]),
  stdout([
]),
])

// 8.4 External goals.
conformance('an answer is reported once across all goals of a run', [
  spec('LS-SPEC.8.4'),
  args("--goal 'is(X, add(2, 3))' --goal 'is(5, add(2, 3))' --goal 'is(Y, add(2, 3))'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is(5, add(2, 3))',
  ]),
])

conformance('several goals are answered in turn', [
  spec('LS-SPEC.8.4'),
  args("program.js --goal 'q(X)' --goal 'p(X)'"),
  file('program.js', [
    'fact(p(1), q(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'q(2)',
    'p(1)',
  ]),
])

conformance('a goal with no solution has no conclusion', [
  spec('LS-SPEC.8.4, LS-SPEC.8.6'),
  args("program.js --goal 'p(2)'"),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('goal answers suppress a repeated derivation', [
  spec('LS-SPEC.8.4, LS-SPEC.7.5'),
  args("--goal 'b(X)' program.js"),
  file('program.js', [
    'fact(a(1))',
    'implied_by(b(X), a(X))',
    'implied_by(b(X), a(X))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'b(1)',
  ]),
])

conformance("an answer identical up to renaming to an earlier goal's answer is not repeated", [
  spec('LS-SPEC.8.4'),
  args("--goal 'p(A)' --goal 'p(B)' program.js"),
  file('program.js', [
    'fact(p(X))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(A)',
  ]),
])

conformance('answers that are not renamings of each other are all reported', [
  spec('LS-SPEC.8.4, LS-SPEC.9.4'),
  args("--goal 'p(A, A)' --goal 'p(A, B)' program.js"),
  file('program.js', [
    'fact(p(X, Y))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(A, A)',
    'p(B, C)',
  ]),
])

conformance('a disjunctive goal reports each instance of the whole disjunction', [
  spec('LS-SPEC.8.4'),
  args("--goal 'or(p(X), q(X))' program.js"),
  file('program.js', [
    'fact(p(1), q(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'or(p(1), q(1))',
    'or(p(2), q(2))',
  ]),
])

conformance('a collection goal reports its list', [
  spec('LS-SPEC.8.4'),
  args("--goal 'findall(X, p(X), L)' program.js"),
  file('program.js', [
    'fact(p(1), p(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, p(A), [1, 2])',
  ]),
])

conformance('a negation goal is reported when its goal has no solution', [
  spec('LS-SPEC.8.4'),
  args("--goal 'not(p(3))' --goal 'not(p(1))' program.js"),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(p(3))',
  ]),
])

conformance('an external goal may call a goal an earlier conjunct binds', [
  spec('LS-SPEC.8.4, LS-SPEC.4.2'),
  args("--goal '[unify(G, p(X)), call(G)]' program.js"),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(unify(p(1), p(1)), call(p(1)))',
  ]),
])

conformance('an error in an external goal fails the run', [
  spec('LS-SPEC.8.4'),
  args("--goal 'is(X, Y)' program.js"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([]),
])

conformance('goals are asked after the forward closure is complete', [
  spec('LS-SPEC.8.4, LS-SPEC.8.1'),
  args("--goal 'findall(X, n(X), L)' program.js"),
  file('program.js', [
    'fact(n(0))',
    'implies([n(X), lt(X, 3), is(Y, add(X, 1))], n(Y))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, n(A), [1, 2, 3, 0])',
  ]),
])

conformance('separate goals share no variables', [
  spec('LS-SPEC.8.4'),
  args('--goal "p(X)" --goal "q(X)" program.js'),
  file('program.js', [
    'fact(p(1))',
    'fact(q(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(1)',
    'q(2)',
  ]),
])

conformance("a duplicate backward rule is unused when its answer was already reported", [
  spec("LS-SPEC.8.4, README.unused-clauses"),
  args("--unused --goal 'q(X)' program.js"),
  file("program.js", [
    "fact(p(1))",
    "implied_by(q(X), p(X))",
    "implied_by(q(X), p(X))",
  ]),
  stdout([
    "unused(line(3), implied_by(q(X), p(X)))",
  ]),
])

// 8.5 Contradictions.
conformance('a contradiction overrides goals', [
  spec('LS-SPEC.8.5, LS-SPEC.8.6'),
  args("program.js --goal 'p(X)'"),
  exit(65),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'contradiction(q(X))',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    'q(1)',
    "'false'",
  ]),
])

conformance('a contradiction that never holds changes nothing', [
  spec('LS-SPEC.8.5'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'contradiction(q(2))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
  ]),
])

conformance('a contradiction in a higher stratum halts after the lower strata', [
  spec('LS-SPEC.8.5, LS-SPEC.6.1, LS-SPEC.8.6'),
  exit(65),
  file('program.js', [
    'fact(a(1))',
    'contradiction(not(c(2)))',
    'implies(a(X), c(X))',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    'c(1)',
    "'false'",
  ]),
])

conformance('a contradiction with several solutions concludes false once', [
  spec('LS-SPEC.8.5, LS-SPEC.8.6'),
  exit(65),
  file('program.js', [
    'fact(p(1), p(2))',
    'contradiction(p(X))',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "'false'",
  ]),
])

conformance("a contradiction's step uses each goal of its array body", [
  spec('LS-SPEC.8.5, LS-SPEC.10.2'),
  args('--proof program.js'),
  exit(65),
  file('program.js', [
    'fact(p(1), q(1))',
    'contradiction([p(X), q(X)])',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "'false'",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step('false', clause(3), {X: 1}, [p(1), q(1)])",
  ]),
])

conformance("a halted proof's step keeps a negation as a use", [
  spec('LS-SPEC.8.5, LS-SPEC.10.2'),
  args('--proof program.js'),
  exit(65),
  file('program.js', [
    "fact(order('o1'))",
    'contradiction(order(O), not(paid(O)))',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "'false'",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step('false', clause(2), {O: 'o1'}, [order('o1'), not(paid('o1'))])",
  ]),
])

conformance('the exit code is 65 when the run halted', [
  spec('LS-SPEC.8.5, README.command-line'),
  exit(65),
  file('program.js', [
    'fact(p)',
    'contradiction(p)',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "'false'",
  ]),
])

conformance("-c keeps the halt code 65 when its proof checks", [
  spec("LS-SPEC.8.5, LS-SPEC.12, README.command-line"),
  args("-c program.js"),
  exit(65),
  file('program.js', [
    "fact(account('bob', -5))",
    "contradiction(account(O, B), lt(B, 0))",
  ]),
  stdout([
    '// Checked claims: these follow from the input program, which halted.',
    "'false'",
    '',
    "// Proof check (LS-SPEC 11.2-11.6):",
    "// Halted proof: every claim, including 'false', replays its recorded firing.",
    "// Answer completeness is not established for a halted proof.",
    "// Call tables: every consulted table matches its one-level expansion against the program.",
    "// Derived listings: every consulted listing is closed under the forward rules.",
    "// Replay: every required firing replays from no bindings; primitives, controls and",
    "// Skolem witnesses are checked at the bindings where they run.",
    "// Evidence: every recorded step, call table and listing is used by the check.",
    '',
    "verdict('checked')",
  ]),
])

// 8.6 Reported conclusions.
conformance('query reports in order of first report', [
  spec('LS-SPEC.8.6'),
  file('program.js', [
    'fact(p(1), q(2))',
    'query(q(X))',
    'query(p(Y))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'q(2)',
    'p(1)',
  ]),
])

conformance('a query without answers concludes nothing', [
  spec('LS-SPEC.8.6'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'query(r(X))',
  ]),
  stdout([
    '// No answers: no query() instance holds.',
  ]),
])

conformance('query output replaces the derived facts', [
  spec('LS-SPEC.8.6'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'query(p(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(1)',
  ]),
])

conformance('query answers appear in order of first report across rounds', [
  spec('LS-SPEC.8.6, LS-SPEC.8.2'),
  file('program.js', [
    'fact(s(1))',
    'fact(p(9))',
    'query(p(X))',
    'implies(s(X), p(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(9)',
    'p(1)',
  ]),
])

conformance('a program without forward rules derives nothing', [
  spec('LS-SPEC.8.6'),
  file('program.js', [
    'fact(p(1))',
    'implied_by(q(X), p(X))',
  ]),
  stdout([
    '// No conclusions: the program derives no facts.',
  ]),
])

conformance('rule instances cannot be queried as enabling facts', [
  spec('LS-SPEC.8.6, LS-SPEC.6.2'),
  args("--goal 'activated(X, Y)' program.js"),
  file('program.js', [
    'fact(k(1))',
    "implies(k(X), implied_by(v(X), 'true'))",
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a run with no questions has a proof of only its comment', [
  spec('LS-SPEC.8.6, LS-SPEC.10.1'),
  args('--proof program.js'),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// No conclusions: the program derives no facts.',
  ]),
])

conformance("a halted run's proof claims the facts derived before 'false'", [
  spec('LS-SPEC.8.6, LS-SPEC.10.1, LS-SPEC.10.2'),
  args('--proof program.js'),
  exit(65),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'contradiction(q(X))',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    'q(1)',
    "'false'",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    "step('false', clause(3), {X: 1}, [q(1)])",
  ]),
])

conformance("a query without answers is unused, with the facts nothing cites", [
  spec("LS-SPEC.8.6, README.unused-clauses"),
  args("--unused program.js"),
  file("program.js", [
    "fact(p(1))",
    "query(q(X))",
  ]),
  stdout([
    "unused(line(1), fact(p(1)))",
    "unused(line(2), query(q(X)))",
  ]),
])

conformance("with goals, a forward rule off the derivation of the answers is unused", [
  spec("LS-SPEC.8.6, README.unused-clauses"),
  args("--unused --goal 'q(X)' program.js"),
  file("program.js", [
    "fact(p(1))",
    "implies(p(X), r(X))",
    "implied_by(q(X), p(X))",
  ]),
  stdout([
    "unused(line(2), implies(p(X), r(X)))",
  ]),
])

conformance('a run without conclusions has a proof without claims', [
  spec('LS-SPEC.8.6, LS-SPEC.8.7, LS-SPEC.10.1, README.command-line'),
  args('--proof program.js'),
  file('program.js', [
    'fact(p(1))',
    'query(q(X))',
  ]),
  stdout([
    '// No answers: no query() instance holds.',
  ]),
])

conformance("an empty program has no conclusions", [
  spec("LS-SPEC.8.6, README.command-line"),
  args(""),
  stdin([
]),
  stdout([
    "// No conclusions: the program derives no facts.",
  ]),
])

// 8.7 Proof generation.
conformance('a run without a proof may use a mode test', [
  spec('LS-SPEC.8.7'),
  args("program.js --goal 'p(X)'"),
  file('program.js', [
    "implied_by(p(X), [is_var(X), unify(X, 'a')])",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p('a')",
  ]),
])

conformance('a step shows a state test after the whole solution', [
  spec('LS-SPEC.8.7, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    'fact(r(1))',
    "implies([r(N), is_var(X), unify(X, 'a')], q(N, X))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(1, 'a')",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(q(1, 'a'), clause(2), {N: 1, X: 'a'}, [r(1), is_var('a'), unify('a', 'a')])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived(q(A, B), [q(1, 'a')])",
    "called(q(A, B), [q(1, 'a')])",
  ]),
])

conformance('a proof records the first derivation, from a derived fact', [
  spec('LS-SPEC.8.7, LS-SPEC.8.1'),
  args("--proof --goal 'p(X)' program.js"),
  file('program.js', [
    'fact(s)',
    'implies(s, p(1))',
    'implied_by(p(X), q(X))',
    'fact(q(1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(p(1), clause(2), {}, ['s'])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(p(A), [p(1)])',
    'called(p(A), [p(1), p(1)])',
  ]),
])

conformance('a proof of an answer only a primitive justifies has no steps', [
  spec('LS-SPEC.8.7, LS-SPEC.10.1, LS-SPEC.10.2'),
  args("--proof --goal 'is(X, add(1, 2))'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is(3, add(1, 2))',
  ]),
])

conformance('a proof follows a forward rule into the backward rule it calls', [
  spec('LS-SPEC.8.7, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    'fact(d(1))',
    'implies(d(X), e(X))',
    'implied_by(r(X), e(X))',
    'implies(r(X), s(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'e(1)',
    's(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(e(1), clause(2), {X: 1}, [d(1)])',
    'step(s(1), clause(4), {X: 1}, [r(1)])',
    'step(r(1), clause(3), {X: 1}, [e(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(e(A), [e(1)])',
    'derived(s(A), [s(1)])',
    'called(e(A), [e(1)])',
    'called(s(B), [s(1)])',
    'called(r(C), [r(1)])',
  ]),
])

conformance('a proof binds a head-only variable to its Skolem term', [
  spec('LS-SPEC.8.7, LS-SPEC.8.2'),
  args('--proof program.js'),
  file('program.js', [
    "fact(person('ann'))",
    'implies(person(X), has(X, T))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "has('ann', skolem(2, 'T', ['ann']))",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(has('ann', skolem(2, 'T', ['ann'])), clause(2), {X: 'ann', T: skolem(2, 'T', ['ann'])}, [person('ann')])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived(has(A, B), [has('ann', skolem(2, 'T', ['ann']))])",
    "called(has(A, B), [has('ann', skolem(2, 'T', ['ann']))])",
  ]),
])

conformance('a proof for goals without answers has no claims', [
  spec('LS-SPEC.8.7, LS-SPEC.10.1'),
  args("--proof --goal 'p(2)' program.js"),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a proof for queries without answers has no claims', [
  spec('LS-SPEC.8.7, LS-SPEC.10.1'),
  args('--proof program.js'),
  file('program.js', [
    'fact(p(1))',
    'query(p(2))',
  ]),
  stdout([
    '// No answers: no query() instance holds.',
  ]),
])

conformance('a proof without claims holds the call tables of its questions', [
  spec('LS-SPEC.8.7, LS-SPEC.10.1, LS-SPEC.10.3'),
  args('--proof program.js'),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
    "query(r('c'))",
  ]),
  stdout([
    '// No answers: no query() instance holds.',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "called(r('c'), [])",
  ]),
])

conformance('only the first of two forward rules deriving a fact is cited', [
  spec('LS-SPEC.8.7, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    'fact(p(1), r(1))',
    'implies(p(X), q(X))',
    'implies(r(X), q(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(q(1), clause(3), {X: 1}, [p(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance('a proof is refused when a findall order rests on derived facts', [
  spec('LS-SPEC.8.7, LS-SPEC.11.1, LS-SPEC.11.3'),
  args("--proof --goal 'all(L)' program.js"),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'fact(s(1), s(2))',
    'implies(s(X), p(X))',
    'implied_by(all(L), findall(X, p(X), L))',
  ]),
  stdout([]),
])

conformance('a state test in a backward rule is answered through its call table', [
  spec('LS-SPEC.8.7, LS-SPEC.10.3'),
  args("--proof --goal 'p(X)' program.js"),
  file('program.js', [
    'fact(q(1))',
    'implied_by(p(X), [is_var(X), q(X)])',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(1)',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'called(p(A), [p(1)])',
  ]),
])

conformance('compare/3 of terms that are not ground cannot be established', [
  spec('LS-SPEC.8.7, LS-SPEC.11.1, LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'c(O)' program.js"),
  exit(2),
  file('program.js', [
    'implied_by(c(O), compare(O, X, Y))',
  ]),
  file('proof.js', [
    "c('<')",
    "called(c(A), [c('<')])",
  ]),
])

conformance('once over a derived relation with several answers cannot be established', [
  spec('LS-SPEC.8.7, LS-SPEC.11.1, LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'first(X)' program.js"),
  exit(2),
  file('program.js', [
    'fact(p(1), p(2))',
    'implies(p(X), q(X))',
    'implied_by(first(X), once(q(X)))',
  ]),
  file('proof.js', [
    'first(1)',
    'step(q(1), clause(3), {X: 1}, [p(1)])',
    'step(q(2), clause(3), {X: 2}, [p(2)])',
    'derived(q(A), [q(1), q(2)])',
    'called(first(A), [first(1)])',
    'called(q(B), [q(1), q(2)])',
  ]),
])
