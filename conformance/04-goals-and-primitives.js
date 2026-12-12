// LS-SPEC 4. Goals and Primitives. Goal syntax, every control and every primitive, with their binding requirements and errors.

// 4.1 Goal syntax.
conformance("an external goal rejects []", [
  spec("LS-SPEC.4.1, LS-SPEC.8.4"),
  args("--goal '[]'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("an external goal rejects [p(1), ...T]", [
  spec("LS-SPEC.4.1, LS-SPEC.8.4"),
  args("--goal '[p(1), ...T]'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("an external goal rejects [p(1), ...7]", [
  spec("LS-SPEC.4.1, LS-SPEC.8.4"),
  args("--goal '[p(1), ...7]'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("an external goal rejects 7", [
  spec("LS-SPEC.4.1, LS-SPEC.8.4"),
  args("--goal 7"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance('a nested array goal is a nested conjunction', [
  spec('LS-SPEC.4.1, LS-SPEC.9.3'),
  args('program.js --goal "[[p(X), q(X)], r(X)]"'),
  file('program.js', [
    'fact(p(1), p(2), q(1), q(2), r(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(p(2), q(2), r(2))',
  ]),
])

conformance('an array argument of not is a conjunction', [
  spec('LS-SPEC.4.1'),
  args('program.js --goal "s()" --goal "t()"'),
  file('program.js', [
    'fact(p(1))',
    'implied_by(s, not([p(1), q(1)]))',
    'implied_by(t, not([p(1)]))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "'s'",
  ]),
])

conformance('each array argument of or is a conjunction', [
  spec('LS-SPEC.4.1'),
  args('program.js --goal "s(X)"'),
  file('program.js', [
    'fact(p(1), q(1), p(2), r(2))',
    'implied_by(s(X), or([p(X), q(X)], [r(X)]))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    's(1)',
    's(2)',
  ]),
])

conformance('an array argument of call or once is a conjunction', [
  spec('LS-SPEC.4.1'),
  args('program.js --goal "c(X)" --goal "o(X)"'),
  file('program.js', [
    'fact(p(1), p(2), q(2))',
    'implied_by(c(X), call([p(X), q(X)]))',
    'implied_by(o(X), once([p(X), gt(X, 0)]))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'c(2)',
    'o(1)',
  ]),
])

conformance('an array as the second argument of findall is a conjunction', [
  spec('LS-SPEC.4.1'),
  args('program.js --goal "big(L)"'),
  file('program.js', [
    'fact(p(1), p(2), p(3))',
    'implied_by(big(L), findall(X, [p(X), gt(X, 1)], L))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'big([2, 3])',
  ]),
])

conformance('in goal text an array as the goal of findall is a conjunction', [
  spec('LS-SPEC.4.1, README.command-line'),
  args('program.js --goal "findall(X, [p(X), gt(X, 1)], L)"'),
  file('program.js', [
    'fact(p(1), p(2), p(3))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, and(p(A), gt(A, 1)), [2, 3])',
  ]),
])

conformance('an array inside an ordinary argument is list data', [
  spec('LS-SPEC.4.1'),
  args('program.js --goal "p(L)"'),
  file('program.js', [
    'fact(p([q(1), r(2)]))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p([q(1), r(2)])',
  ]),
])

conformance('an array forward head states its conclusions in order', [
  spec('LS-SPEC.4.1, LS-SPEC.3.5'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), [r(X), q(X)])',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'r(1)',
    'q(1)',
  ]),
])

conformance('error: a number as a rule body is not a goal', [
  spec('LS-SPEC.4.1, LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implied_by(s, 5)',
  ]),
  stdout([]),
])

conformance('error: an empty array as a rule body is not a goal', [
  spec('LS-SPEC.4.1, LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implied_by(s, [])',
  ]),
  stdout([]),
])

conformance('error: an open list as a rule body is not a goal', [
  spec('LS-SPEC.4.1, LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implied_by(s, [p(1), ...T])',
  ]),
  stdout([]),
])

conformance('error: an improper list as a rule body is not a goal', [
  spec('LS-SPEC.4.1, LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implied_by(s, struct('.', p(1), 7))",
  ]),
  stdout([]),
])

conformance('error: a number as a query is not a goal', [
  spec('LS-SPEC.4.1, LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'query(1)',
  ]),
  stdout([]),
])

conformance('a variable goal is solved as the term bound to it', [
  spec('LS-SPEC.4.1'),
  args('program.js --goal "[unify(G, p(X)), G]"'),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(unify(p(1), p(1)), p(1))',
  ]),
])

conformance('a variable body of a backward rule calls what its head binds', [
  spec('LS-SPEC.4.1, LS-SPEC.6.1'),
  args('program.js --goal "run(p(X))"'),
  file('program.js', [
    'fact(p(1), p(2))',
    'implied_by(run(G), G)',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'run(p(1))',
    'run(p(2))',
  ]),
])

conformance('a goal with a defined name but another arity has no solution', [
  spec('LS-SPEC.4.1'),
  args('program.js --goal "p(X, Y)"'),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('and as an arithmetic term inside is is bitwise, as a goal a conjunction', [
  spec('LS-SPEC.4.1, LS-SPEC.5.2'),
  args('--goal "and(is(X, and(6, 3)), gt(X, 1))"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(is(2, and(6, 3)), gt(2, 1))',
  ]),
])

conformance('not as an arithmetic term is bitwise inversion inside a negation', [
  spec('LS-SPEC.4.1, LS-SPEC.4.2, LS-SPEC.5.2'),
  args('--goal "not(is(0, not(0)))" --goal "not(is(-1, not(0)))"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(is(0, not(0)))',
  ]),
])

conformance('in goal text not with two arguments is an ordinary compound', [
  spec('LS-SPEC.4.1, LS-SPEC.4.2'),
  args('program.js --goal "not(p(2), p(3))"'),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('in goal text call with two arguments is an ordinary compound', [
  spec('LS-SPEC.4.1, LS-SPEC.4.2'),
  args('program.js --goal "call(p(X), p(X))"'),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('an array argument of a program or becomes a conjunction', [
  spec('LS-SPEC.4.1, LS-SPEC.4.2'),
  file('program.js', [
    'fact(p(1), q(1), r(2))',
    'query(or([p(X), q(X)], r(X)))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'or(and(p(1), q(1)), r(1))',
    'or(and(p(2), q(2)), r(2))',
  ]),
])

conformance('a primitive name used with another arity has no solution', [
  spec('LS-SPEC.4.1, LS-SPEC.4.3'),
  args('--goal "atom_length(\'abc\')" --goal "unify(1)"'),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a one-element goal array is its goal', [
  spec('LS-SPEC.4.1'),
  args('--goal "[unify(X, 1)]"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(1, 1)',
  ]),
])

conformance('an array in a control argument of goal text is answered as an and chain', [
  spec('LS-SPEC.4.1'),
  args('--goal "once([p(X), p(Y)])" program.js'),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'once(and(p(1), p(1)))',
  ]),
])

conformance('a goal variable bound to a number is an error', [
  spec('LS-SPEC.4.1'),
  args('--goal "[unify(G, 1), call(G)]"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([
  ]),
])

conformance('an unbound goal variable is an error', [
  spec('LS-SPEC.4.1'),
  args('--goal "call(G)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([
  ]),
])

conformance('a list bound to a goal variable at run time is not a conjunction', [
  spec('LS-SPEC.4.1'),
  args('--goal "[unify(G, [p(X)]), call(G)]" program.js'),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a variable used as a goal has the call table of the goal it is bound to', [
  spec('LS-SPEC.4.1, LS-SPEC.10.3'),
  args("--proof --goal 'run(p(X))' program.js"),
  file('program.js', [
    'fact(a(1))',
    'implies(a(X), p(X))',
    'implied_by(run(G), G)',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'run(p(1))',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(p(1), clause(2), {X: 1}, [a(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(p(A), [p(1)])',
    'called(run(p(A)), [run(p(1))])',
    'called(p(B), [p(1)])',
  ]),
])

conformance('an and in a body is used as its goals', [
  spec('LS-SPEC.4.1, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    'fact(a)',
    'implies(a, b)',
    'implied_by(r, and(a, b))',
    'implies(r, s)',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "'b'",
    "'s'",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step('b', clause(2), {}, ['a'])",
    "step('s', clause(4), {}, ['r'])",
    "step('r', clause(3), {}, ['a', 'b'])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived('b', ['b'])",
    "derived('s', ['s'])",
    "called('b', ['b'])",
    "called('s', ['s'])",
    "called('r', ['r'])",
  ]),
])

conformance("an array goal asks a conjunction", [
  spec("LS-SPEC.4.1, README.command-line"),
  args("program.js --goal '[p(X), q(X)]'"),
  file("program.js", [
    "fact(p(1), p(2), q(2))",
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "and(p(2), q(2))",
  ]),
])

// 4.2 Controls.
conformance('conjunction solves left to right', [
  spec('LS-SPEC.4.2'),
  args("program.js --goal '[p(X), q(X)]'"),
  file('program.js', [
    'fact(p(1), p(2), q(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(p(2), q(2))',
  ]),
])

conformance('disjunction gives the solutions of the left side first', [
  spec('LS-SPEC.4.2'),
  args("program.js --goal 'or(b(X), a(X))'"),
  file('program.js', [
    'fact(a(1), b(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'or(b(2), a(2))',
    'or(b(1), a(1))',
  ]),
])

conformance('negation succeeds when its goal has no solution', [
  spec('LS-SPEC.4.2'),
  args("program.js --goal 'not(p(2))' --goal 'not(p(1))'"),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(p(2))',
  ]),
])

conformance('negation needs its named variables bound', [
  spec('LS-SPEC.4.2'),
  args("program.js --goal 'not(p(X))'"),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([]),
])

conformance("a variable a negation's clause binds nowhere else must still be anonymous", [
  spec('LS-SPEC.4.2'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "fact(p('a'), q('a', 1))",
    'implies([p(X), not(q(X, Y))], s(X))',
  ]),
  stdout([]),
])

conformance('in goal text, _ in a negation stands for any value', [
  spec('LS-SPEC.4.2, LS-SPEC.9.1'),
  args('program.js --goal \'not(q(\'"\'"\'b\'"\'"\', VAR____23_0))\' --goal \'not(q(\'"\'"\'a\'"\'"\', VAR____23_0))\''),
  file('program.js', [
    "fact(q('a', 1))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "not(q('b', A))",
  ]),
])

conformance('a negation with anonymous variables is a use that keeps them', [
  spec('LS-SPEC.4.2, LS-SPEC.10.2'),
  args('--proof'),
  stdin([
    "fact(p('a'), p('b'), q('a', 1))",
    'implies([p(X), not(q(X, _))], s(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "s('b')",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(s('b'), clause(4), {X: 'b', _0: A}, [p('b'), not(q('b', A))])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived(s(B), [s('b')])",
    "called(s(A), [s('b')])",
  ]),
])

conformance('not_ in a program negates the conjunction of its goals', [
  spec('LS-SPEC.4.2'),
  file('program.js', [
    'fact(p(1))',
    'query(not(p(1), q(1)))',
    'query(not(p(1)))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'not(and(p(1), q(1)))',
  ]),
])

conformance('call and once in a program join several goals into one', [
  spec('LS-SPEC.4.2'),
  file('program.js', [
    'fact(p(1), p(2), q(2))',
    'query(call(p(X), q(X)))',
    'query(once(p(Y), gt(Y, 0)))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'call(and(p(2), q(2)))',
    'once(and(p(1), gt(1, 0)))',
  ]),
])

conformance('in goal text not_ is an ordinary compound', [
  spec('LS-SPEC.4.2, LS-SPEC.9.1'),
  args("program.js --goal 'not_(p(2))'"),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('negation of an undefined predicate succeeds', [
  spec('LS-SPEC.4.2, LS-SPEC.4.3'),
  args("--goal 'not(missing(1))'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(missing(1))',
  ]),
])

conformance('call solves its goal', [
  spec('LS-SPEC.4.2'),
  args("program.js --goal 'call(p(X))'"),
  file('program.js', [
    'fact(p(1), p(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'call(p(1))',
    'call(p(2))',
  ]),
])

conformance('call solves a variable bound to a goal', [
  spec('LS-SPEC.4.2'),
  args("program.js --goal '[unify(G, p(X)), call(G)]'"),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(unify(p(1), p(1)), call(p(1)))',
  ]),
])

conformance('once keeps the first solution only', [
  spec('LS-SPEC.4.2'),
  args("program.js --goal 'once(p(X))'"),
  file('program.js', [
    'fact(p(1), p(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'once(p(1))',
  ]),
])

conformance('once commits inside a rule', [
  spec('LS-SPEC.4.2'),
  args("program.js --goal 'first(X)'"),
  file('program.js', [
    'fact(p(1), p(2))',
    'implied_by(first(X), once(p(X)))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'first(1)',
  ]),
])

conformance('findall collects every solution in order', [
  spec('LS-SPEC.4.2'),
  args("program.js --goal 'findall(X, p(X), L)'"),
  file('program.js', [
    'fact(p(3), p(1), p(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, p(A), [3, 1, 2])',
  ]),
])

conformance('findall_sorted keeps the search order of items equal up to variables', [
  spec('LS-SPEC.4.2'),
  args("program.js --goal 'findall_sorted(T, s(T, _), L)'"),
  file('program.js', [
    "fact(s(f(A), 'x'), s(f(B, 'z'), 'y'), s(f(C), 'w'))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "findall_sorted(A, s(A, B), [f(C), f(D), f(E, 'z')])",
  ]),
])

conformance('findall collects the empty list when nothing holds', [
  spec('LS-SPEC.4.2'),
  args("--goal 'findall(X, missing(X), L)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, missing(A), [])',
  ]),
])

conformance('findall renames each collected instance apart', [
  spec('LS-SPEC.4.2'),
  args('program.js --goal \'\'"\'"\'distinct\'"\'"\'\''),
  file('program.js', [
    'fact(item(f(_)), item(f(_)))',
    'implied_by(distinct, [findall(T, item(T), [A, B]), not_identical(A, B)])',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "'distinct'",
  ]),
])

conformance('findall fails when its result does not unify', [
  spec('LS-SPEC.4.2'),
  args("program.js --goal 'findall(X, p(X), [1])'"),
  file('program.js', [
    'fact(p(1), p(2))',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance("zero goal control constructors use true and fail as specified", [
  spec("LS-SPEC.4.2"),
  stderr('empty'),
  file('program.js', [
    "query(and())",
    "query(or())",
    "query(not())",
    "query(call())",
    "query(once())",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "'true'",
    "call('true')",
    "once('true')",
  ]),
])

conformance("single goal conjunction and disjunction constructors preserve their goals", [
  spec("LS-SPEC.4.2"),
  stderr('empty'),
  file('program.js', [
    "fact(p(1), p(2))",
    "query(and(p(1)))",
    "query(or(p(2)))",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "p(1)",
    "p(2)",
  ]),
])

conformance("once preserves the alternatives of its caller", [
  spec("LS-SPEC.4.2, LS-SPEC.7.5"),
  stderr('empty'),
  file('program.js', [
    "fact(p(1), p(2), q(3), q(4))",
    "query([p(X), once(q(Y))])",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "and(p(1), once(q(3)))",
    "and(p(2), once(q(3)))",
  ]),
])

conformance("findall preserves repeated derivations", [
  spec("LS-SPEC.4.2, LS-SPEC.7.4"),
  args("--goal 'findall(X, p(X), L)' program.js"),
  stderr('empty'),
  file('program.js', [
    "fact(p(1), p(1))",
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "findall(A, p(A), [1, 1])",
  ]),
])

conformance("findall does not bind a collection-local variable outside the collection", [
  spec("LS-SPEC.4.2, LS-SPEC.7.2"),
  args("--goal '[findall(X, p(X), L), is_var(X)]' program.js"),
  stderr('empty'),
  file('program.js', [
    "fact(p(1), p(2))",
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "and(findall(A, p(A), [1, 2]), is_var(A))",
  ]),
])

conformance('in goal text and with three arguments is a left-associated conjunction', [
  spec('LS-SPEC.4.2, LS-SPEC.9.1'),
  args('program.js --goal "and(p(X), q(X), r(X))"'),
  file('program.js', [
    'fact(p(1), p(2), q(2), r(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(p(2), q(2), r(2))',
  ]),
])

conformance('in goal text or with three arguments is a left-associated disjunction', [
  spec('LS-SPEC.4.2, LS-SPEC.9.1'),
  args('program.js --goal "or(r(X), q(X), p(X))"'),
  file('program.js', [
    'fact(p(1), q(2), r(3))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'or(r(3), q(3), p(3))',
    'or(r(2), q(2), p(2))',
    'or(r(1), q(1), p(1))',
  ]),
])

conformance('a program and of three goals is written as one call', [
  spec('LS-SPEC.4.2, LS-SPEC.9.3'),
  file('program.js', [
    'fact(p(1), q(1), r(1))',
    'query(and(p(X), q(X), r(X)))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'and(p(1), q(1), r(1))',
  ]),
])

conformance('a program or of three goals gives the solutions of each in turn', [
  spec('LS-SPEC.4.2, LS-SPEC.9.3'),
  file('program.js', [
    'fact(p(1), q(2), r(3))',
    'query(or(p(X), q(X), r(X)))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'or(p(1), q(1), r(1))',
    'or(p(2), q(2), r(2))',
    'or(p(3), q(3), r(3))',
  ]),
])

conformance('a double negation succeeds when its goal holds', [
  spec('LS-SPEC.4.2'),
  args('program.js --goal "not(not(p(1)))" --goal "not(not(p(2)))"'),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(not(p(1)))',
  ]),
])

conformance('a negation sees the bindings of earlier conjuncts', [
  spec('LS-SPEC.4.2'),
  args('program.js --goal "[q(X), not(p(X))]"'),
  file('program.js', [
    'fact(q(1), q(2), p(1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(q(2), not(p(2)))',
  ]),
])

conformance('a backward negation is decided once its caller binds the variable', [
  spec('LS-SPEC.4.2'),
  args('program.js --goal "s(1)" --goal "s(2)"'),
  file('program.js', [
    'fact(p(1))',
    'implied_by(s(X), not(p(X)))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    's(2)',
  ]),
])

conformance('error: a backward negation reached with an unbound named variable', [
  spec('LS-SPEC.4.2'),
  args('program.js --goal "s(Y)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(1))',
    'implied_by(s(X), not(p(X)))',
  ]),
  stdout([]),
])

conformance('a negation of a disjunction fails when either side holds', [
  spec('LS-SPEC.4.2'),
  args('program.js --goal "not(or(p(1), p(2)))" --goal "not(or(p(1), p(3)))"'),
  file('program.js', [
    'fact(p(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(or(p(1), p(3)))',
  ]),
])

conformance('a negation of a primitive', [
  spec('LS-SPEC.4.2, LS-SPEC.4.3'),
  args('--goal "not(eq(1, 2))" --goal "not(lt(1, 2))"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(eq(1, 2))',
  ]),
])

conformance('once of a goal without solutions fails', [
  spec('LS-SPEC.4.2'),
  args('program.js --goal "once(p(2))"'),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('once of a disjunction keeps the first solution of its left side', [
  spec('LS-SPEC.4.2'),
  args('program.js --goal "once(or(q(X), p(X)))"'),
  file('program.js', [
    'fact(p(1), q(2), q(3))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'once(or(q(2), p(2)))',
  ]),
])

conformance('a disjunction whose left side fails gives the solutions of its right side', [
  spec('LS-SPEC.4.2'),
  args('program.js --goal "or(missing(X), p(X))"'),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'or(missing(1), p(1))',
  ]),
])

conformance('findall collects instances of a compound template', [
  spec('LS-SPEC.4.2'),
  args('program.js --goal "findall(f(Y, X), e(X, Y), L)"'),
  file('program.js', [
    "fact(e(1, 'a'), e(2, 'b'))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "findall(f(A, B), e(B, A), [f('a', 1), f('b', 2)])",
  ]),
])

conformance('findall renames apart a template variable its goal leaves unbound', [
  spec('LS-SPEC.4.2'),
  args('program.js --goal "findall(Z, p(X), L)"'),
  file('program.js', [
    'fact(p(1), p(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, p(B), [C, D])',
  ]),
])

conformance('findall unifies a partly bound result list', [
  spec('LS-SPEC.4.2'),
  args('program.js --goal "findall(X, p(X), [1, Y])"'),
  file('program.js', [
    'fact(p(1), p(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, p(A), [1, 2])',
  ]),
])

conformance('findall of a findall collects one list', [
  spec('LS-SPEC.4.2'),
  args('program.js --goal "findall(L, findall(X, p(X), L), M)"'),
  file('program.js', [
    'fact(p(1), p(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, findall(B, p(B), A), [[1, 2]])',
  ]),
])

conformance('findall in a forward rule collects the facts of a lower stratum', [
  spec('LS-SPEC.4.2, LS-SPEC.6.1'),
  file('program.js', [
    'fact(p(1), p(2))',
    'implies(findall(X, p(X), L), all(L))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'all([1, 2])',
  ]),
])

conformance('in goal text and and or with three arguments chain as bitwise operations', [
  spec('LS-SPEC.4.2, LS-SPEC.5.2, LS-SPEC.9.3'),
  args('--goal "is(X, and(7, 6, 4))" --goal "is(Y, or(1, 2, 4))"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is(4, and(7, 6, 4))',
    'is(7, or(1, 2, 4))',
  ]),
])

conformance('error: an arithmetic error inside a negation is not a failure', [
  spec('LS-SPEC.4.2, LS-SPEC.5.4'),
  args('--goal "not(eq(div(1, 0), 1))"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance("once in a generator chooses before a backward caller supplies bindings", [
  spec("LS-SPEC.4.2, LS-SPEC.6.2, LS-SPEC.7.5"),
  stderr('empty'),
  file('program.js', [
    "fact(seed('a'), seed('b'))",
    "implies(once(seed(X)), implied_by(selected(X), 'true'))",
    "query(selected('b'))",
  ]),
  stdout([
    "// No answers: no query() instance holds.",
  ]),
])

conformance("collection and absence observe every instance derived by an earlier once choice", [
  spec("LS-SPEC.4.2, LS-SPEC.6.2, LS-SPEC.8.2"),
  stderr('empty'),
  file('program.js', [
    "fact(seed('a'), seed('b'))",
    "implies(once(seed(X)), implied_by(selected(X), 'true'))",
    "implies('true', seed('c'))",
    "query(findall(X, selected(X), L))",
    "query(not(selected('b')))",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "findall(A, selected(A), ['a', 'c'])",
    "not(selected('b'))",
  ]),
])

conformance("collection suppresses duplicate forward conclusions from distinct captures", [
  spec("LS-SPEC.4.2, LS-SPEC.6.2, LS-SPEC.8.1"),
  stderr('empty'),
  file('program.js', [
    "fact(seed('a'), seed('b'))",
    "implies(seed(X), implies(seed(X), item('yes')))",
    "query(findall(Y, item(Y), L))",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "findall(A, item(A), ['yes'])",
  ]),
])

conformance("collection preserves backward derivations from distinct captures", [
  spec("LS-SPEC.4.2, LS-SPEC.6.2, LS-SPEC.8.1"),
  stderr('empty'),
  file('program.js', [
    "fact(seed('a'), seed('b'))",
    "implies(seed(X), implied_by(item('yes'), seed(X)))",
    "query(findall(Y, item(Y), L))",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "findall(A, item(A), ['yes', 'yes'])",
  ]),
])

conformance("a collection keeps existential witnesses of different captured contexts distinct", [
  spec("LS-SPEC.4.2, LS-SPEC.6.2, LS-SPEC.8.2"),
  stderr('empty'),
  file('program.js', [
    "fact(p('a'), p('b'))",
    "implies(p(X), implies(p(X), witness(Y)))",
    "query(findall(Y, witness(Y), L))",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "findall(A, witness(A), [skolem(5, 'Y', [['a']]), skolem(5, 'Y', [['b']])])",
  ]),
])

conformance("an outer witness stays shared through a collection over forward instances", [
  spec("LS-SPEC.4.2, LS-SPEC.6.2, LS-SPEC.8.2"),
  stderr('empty'),
  file('program.js', [
    "fact(seed('a'), item(1), item(2))",
    "implies(seed(X), [created(X, W), implies(item(Y), linked(W, Y))])",
    "query([created('a', W), findall(Y, linked(W, Y), L)])",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "and(created('a', skolem(4, 'W', ['a'])), findall(A, linked(skolem(4, 'W', ['a']), A), [1, 2]))",
  ]),
])

conformance("an outer witness stays shared through a collection over backward instances", [
  spec("LS-SPEC.4.2, LS-SPEC.6.2, LS-SPEC.8.2"),
  stderr('empty'),
  file('program.js', [
    "fact(seed('a'), item(1), item(2))",
    "implies(seed(X), [created(X, W), implied_by(linked(W, Y), item(Y))])",
    "query([created('a', W), findall(Y, linked(W, Y), L)])",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "and(created('a', skolem(4, 'W', ['a'])), findall(A, linked(skolem(4, 'W', ['a']), A), [1, 2]))",
  ]),
])

conformance("inactive forward and backward generators supply no collection members", [
  spec("LS-SPEC.4.2, LS-SPEC.6.2"),
  stderr('empty'),
  file('program.js', [
    "fact(seed('a'), seed('b'))",
    "implies(enabled('off'), [implies(seed(X), f(X)), implied_by(b(X), seed(X))])",
    "query([findall(X, f(X), L), findall(Y, b(Y), M), not(f('a')), not(b('a'))])",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "and(findall(A, f(A), []), findall(B, b(B), []), not(f('a')), not(b('a')))",
  ]),
])

conformance("a nested collection generator finishes before its backward instances are queried", [
  spec("LS-SPEC.4.2, LS-SPEC.6.1, LS-SPEC.6.2"),
  stderr('empty'),
  file('program.js', [
    "fact(seed('a'), seed('b'))",
    "implies('true', implies(findall(X, seed(X), L), implied_by(batch(L), 'true')))",
    "query(batch(L))",
    "query(not(batch([])))",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "batch(['a', 'b'])",
    "not(batch([]))",
  ]),
])

conformance("a negated generator waits for its own lower dependencies before collecting its inner rules", [
  spec("LS-SPEC.4.2, LS-SPEC.6.1, LS-SPEC.6.2"),
  stderr('empty'),
  file('program.js', [
    "fact(seed('a'), seed('b'))",
    "implies(not(present('a')), implied_by(item(X), seed(X)))",
    "implies(seed(X), present(X))",
    "query(findall(X, item(X), L))",
    "query(not(item('a')))",
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "findall(A, item(A), [])",
    "not(item('a'))",
  ]),
])

conformance('a named unbound variable in a negation is an error during forward reasoning', [
  spec('LS-SPEC.4.2, LS-SPEC.7.4'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(n(1))',
    'implies([n(X), not(m(Y))], r(X))',
  ]),
  stdout([]),
])

conformance('and with more than two arguments reads as a left chain of and/2', [
  spec('LS-SPEC.4.2, LS-SPEC.9.1'),
  args('--goal "functor(and(\'a\', \'b\', \'c\'), N, A)" --goal "arg(1, or(1, 2, 3, 4), X)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor(and('a', 'b', 'c'), 'and', 2)",
    'arg(1, or(1, 2, 3, 4), or(1, 2, 3))',
  ]),
])

conformance('not with two arguments in a document is a compound not/2', [
  spec('LS-SPEC.4.2, LS-SPEC.9.1'),
  args('--goal "functor(not(\'a\', \'b\'), N, A)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor(not('a', 'b'), 'not', 2)",
  ]),
])

conformance('a chain of disjunctions solved by its last side uses that side directly', [
  spec('LS-SPEC.4.2, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    'fact(a(1))',
    'implies(a(X), b(X))',
    'implies([a(X), or(or(q(X), r(X)), b(X))], c(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'b(1)',
    'c(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(b(1), clause(2), {X: 1}, [a(1)])',
    'step(c(1), clause(3), {X: 1}, [a(1), or(q(1), r(1), b(1))])',
    "step(or(q(1), r(1), b(1)), 'control', {}, [b(1)])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(b(A), [b(1)])',
    'derived(c(A), [c(1)])',
    'called(b(A), [b(1)])',
    'called(c(B), [c(1)])',
    'called(b(1), [b(1)])',
  ]),
])

conformance('once of a conjunction claims its first solution', [
  spec('LS-SPEC.4.2, LS-SPEC.10.1'),
  args("--proof --goal 'once(and(p(X), q(X)))' program.js"),
  file('program.js', [
    'fact(p(1), p(2), q(2), p(3), q(3))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'once(and(p(2), q(2)))',
  ]),
])

conformance('a negation with an anonymous variable keeps it in its claim', [
  spec('LS-SPEC.4.2, LS-SPEC.9.4, LS-SPEC.10.1'),
  args("--proof --goal 'not(q(1, _))'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(q(1, A))',
  ]),
])

conformance('a disjunction chain solved on its left has a step for each level', [
  spec('LS-SPEC.4.2, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    'fact(a(1))',
    'implies(a(X), b(X))',
    'implies([a(X), or(or(b(X), q(X)), r(X))], c(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'b(1)',
    'c(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(b(1), clause(2), {X: 1}, [a(1)])',
    'step(c(1), clause(3), {X: 1}, [a(1), or(b(1), q(1), r(1))])',
    "step(or(b(1), q(1), r(1)), 'control', {}, [or(b(1), q(1))])",
    "step(or(b(1), q(1)), 'control', {}, [b(1)])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(b(A), [b(1)])',
    'derived(c(A), [c(1)])',
    'called(b(A), [b(1)])',
    'called(c(B), [c(1)])',
    'called(b(1), [b(1)])',
  ]),
])

conformance('a negation waits until a later goal binds its variable', [
  spec('LS-SPEC.4.2, LS-SPEC.8.1'),
  args("--goal 'q(X)' program.js"),
  file('program.js', [
    'fact(p(\'a\'))',
    'implied_by(q(X), [not(p(X)), unify(X, \'b\')])',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'q(\'b\')',
  ]),
])

conformance('when_ground waits until one of its terms is ground', [
  spec('LS-SPEC.4.2, LS-SPEC.8.1'),
  args("--goal 'cost(I, T)' program.js"),
  file('program.js', [
    'fact(price(\'tea\', 3))',
    'implied_by(cost(I, T), [when_ground([P], is(T, add(P, 1))), price(I, P)])',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'cost(\'tea\', 4)',
  ]),
])

conformance('when_ground with a ground term runs where it is written', [
  spec('LS-SPEC.4.2, LS-SPEC.8.1'),
  args("--goal 'w(X, Y)' program.js"),
  file('program.js', [
    'implied_by(w(X, Y), [when_ground([X, 1], is_var(Y)), unify(Y, 2), unify(X, 3)])',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'w(3, 2)',
  ]),
])

conformance('when_ground runs when nothing else in its body can run', [
  spec('LS-SPEC.4.2, LS-SPEC.8.1'),
  args("--goal 'late(X)' program.js"),
  file('program.js', [
    'implied_by(late(X), [when_ground([Y], [is_var(Y), unify(X, \'ran\')])])',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'late(\'ran\')',
  ]),
])

conformance('when_ground needs a proper list of terms', [
  spec('LS-SPEC.4.2'),
  args("--goal 'when_ground(a, true)'"),
  exit(1),
  stderr(prefix('eyemind:')),
])

conformance('a negation with an unbound named variable fails the search', [
  spec('LS-SPEC.4.2, LS-SPEC.11, LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'q(X)' program.js"),
  exit(2),
  file('program.js', [
    "fact(p('a'))",
    "implied_by(q(Y), [not(p(X)), unify(Y, 'b')])",
  ]),
  file('proof.js', [
    "q('b')",
    "called(q(A), [q('b')])",
  ]),
])

conformance('a negation with an anonymous variable is answered from the facts', [
  spec('LS-SPEC.4.2, LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'q(X)' program.js"),
  file('program.js', [
    "fact(p('a'), r('a', 1), p('b'))",
    'implied_by(q(X), [p(X), not(r(X, _))])',
  ]),
  file('proof.js', [
    "q('b')",
    "called(q(A), [q('b')])",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    "q('b')",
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

// 4.3 Primitives.
conformance('xml_content checks self-contained XML fragments', [
  spec('LS-SPEC.4.3'),
  args('program.js'),
  file('program.js', [
    "fact(sample('empty', ''), sample('fragment', 'a<!--c--><p:x xmlns:p=\"urn:p\"><![CDATA[&]]>&#x1F600;</p:x>'))",
    "fact(sample('bad_entity', '<a>&x;</a>'), sample('bad_attribute', '<a x=1/>'), sample('unbound_prefix', '<p:x/>'))",
    "fact(sample('dtd', '<!DOCTYPE a><a/>'), sample('bad_reference', '&#0;'), sample('unbalanced', '<a><b></a></b>'))",
    'implies([sample(Name, T), xml_content(T)], valid(Name))',
    'query(valid(Name))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "valid('empty')",
    "valid('fragment')",
  ]),
])

conformance('a goal of an undefined predicate fails', [
  spec('LS-SPEC.4.3'),
  args("--goal 'nothing(1)'"),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('true succeeds, fail and false fail', [
  spec('LS-SPEC.4.3'),
  args('--goal \'\'"\'"\'true\'"\'"\'\' --goal \'\'"\'"\'fail\'"\'"\'\' --goal \'\'"\'"\'false\'"\'"\'\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "'true'",
  ]),
])

conformance('unify binds both sides', [
  spec('LS-SPEC.4.3'),
  args('--goal \'unify(f(X, \'"\'"\'b\'"\'"\'), f(\'"\'"\'a\'"\'"\', Y))\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "unify(f('a', 'b'), f('a', 'b'))",
  ]),
])

conformance('not_unify succeeds without binding', [
  spec('LS-SPEC.4.3'),
  args('--goal \'not_unify(f(X, \'"\'"\'b\'"\'"\'), f(\'"\'"\'a\'"\'"\', \'"\'"\'c\'"\'"\'))\' --goal \'not_unify(X, \'"\'"\'a\'"\'"\')\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "not_unify(f(A, 'b'), f('a', 'c'))",
  ]),
])

conformance('identical compares without binding', [
  spec('LS-SPEC.4.3'),
  args("--goal 'identical(f(X), f(X))' --goal 'identical(f(X), f(Y))' --goal 'not_identical(X, Y)' --goal 'identical(1, 1.0)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'identical(f(A), f(A))',
    'not_identical(A, B)',
  ]),
])

conformance('is_ evaluates and unifies', [
  spec('LS-SPEC.4.3'),
  args("--goal 'is(X, add(2, 3))' --goal 'is(6, add(2, 3))' --goal 'is(Y, floordiv(7, 2))'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is(5, add(2, 3))',
    'is(3, floordiv(7, 2))',
  ]),
])

conformance('eq and ne compare values', [
  spec('LS-SPEC.4.3'),
  args("--goal 'eq(1, 1.0)' --goal 'ne(1, 1.0)' --goal 'eq(mul(2, 3), 6)' --goal 'ne(1, 2)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'eq(1, 1.0)',
    'eq(mul(2, 3), 6)',
    'ne(1, 2)',
  ]),
])

conformance('comparisons compare values', [
  spec('LS-SPEC.4.3'),
  args("--goal 'lt(1, 2)' --goal 'le(2, 2)' --goal 'gt(3, 2)' --goal 'ge(2, 3)' --goal 'gt(add(1, 1), 1.5)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'lt(1, 2)',
    'le(2, 2)',
    'gt(3, 2)',
    'gt(add(1, 1), 1.5)',
  ]),
])

conformance('a comparison of an unbound variable is an error', [
  spec('LS-SPEC.4.3, LS-SPEC.5'),
  args("--goal 'lt(X, 1)'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('type tests', [
  spec('LS-SPEC.4.3'),
  args('--goal \'is_var(X)\' --goal \'is_var(1)\' --goal \'is_nonvar(\'"\'"\'a\'"\'"\')\' --goal \'is_nonvar(X)\' --goal \'is_ground(f(1))\' --goal \'is_ground(f(X))\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is_var(A)',
    "is_nonvar('a')",
    'is_ground(f(1))',
  ]),
])

conformance('atom, number, integer, float and compound tests', [
  spec('LS-SPEC.4.3'),
  args('--goal \'is_atom(\'"\'"\'a\'"\'"\')\' --goal \'is_atom([])\' --goal \'is_atom(1)\' --goal \'is_number(1.5)\' --goal \'is_number(\'"\'"\'1\'"\'"\')\' --goal \'is_int(1)\' --goal \'is_int(1.0)\' --goal \'is_float(1.0)\' --goal \'is_float(1)\' --goal \'is_compound([1])\' --goal \'is_compound(\'"\'"\'a\'"\'"\')\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "is_atom('a')",
    'is_atom([])',
    'is_number(1.5)',
    'is_int(1)',
    'is_float(1.0)',
    'is_compound([1])',
  ]),
])

conformance('functor takes a term apart', [
  spec('LS-SPEC.4.3'),
  args('--goal \'functor(f(\'"\'"\'a\'"\'"\', \'"\'"\'b\'"\'"\'), N, A)\' --goal \'functor(\'"\'"\'a\'"\'"\', N, A)\' --goal \'functor(3, N, A)\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor(f('a', 'b'), 'f', 2)",
    "functor('a', 'a', 0)",
    'functor(3, 3, 0)',
  ]),
])

conformance('functor builds a term with fresh arguments', [
  spec('LS-SPEC.4.3'),
  args('--goal \'[functor(T, \'"\'"\'g\'"\'"\', 2), arg(1, T, \'"\'"\'x\'"\'"\'), arg(2, T, \'"\'"\'y\'"\'"\')]\' --goal \'functor(T, \'"\'"\'g\'"\'"\', 0)\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "and(functor(g('x', 'y'), 'g', 2), arg(1, g('x', 'y'), 'x'), arg(2, g('x', 'y'), 'y'))",
    "functor('g', 'g', 0)",
  ]),
])

conformance('functor needs a bound name to build a term', [
  spec('LS-SPEC.4.3'),
  args("--goal 'functor(T, N, 2)'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('functor arities are bounded', [
  spec('LS-SPEC.4.3'),
  args('--goal \'functor(T, \'"\'"\'g\'"\'"\', 1025)\''),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('arg selects an argument, counting from 1', [
  spec('LS-SPEC.4.3'),
  args('--goal \'arg(2, f(\'"\'"\'a\'"\'"\', \'"\'"\'b\'"\'"\', \'"\'"\'c\'"\'"\'), X)\' --goal \'arg(4, f(\'"\'"\'a\'"\'"\'), X)\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "arg(2, f('a', 'b', 'c'), 'b')",
  ]),
])

conformance('arg needs a positive position', [
  spec('LS-SPEC.4.3'),
  args('--goal \'arg(0, f(\'"\'"\'a\'"\'"\'), X)\''),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('univ converts between a term and a list', [
  spec('LS-SPEC.4.3'),
  args('--goal \'univ(f(\'"\'"\'a\'"\'"\', 1), L)\' --goal \'univ(\'"\'"\'a\'"\'"\', L)\' --goal \'univ(T, [\'"\'"\'g\'"\'"\', 1])\' --goal \'univ(T, [5])\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "univ(f('a', 1), ['f', 'a', 1])",
    "univ('a', ['a'])",
    "univ(g(1), ['g', 1])",
    'univ(5, [5])',
  ]),
])

conformance('univ needs an atom name to build a compound', [
  spec('LS-SPEC.4.3'),
  args("--goal 'univ(T, [1, 2])'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('atom_chars in both directions', [
  spec('LS-SPEC.4.3'),
  args('--goal \'atom_chars(\'"\'"\'héllo\'"\'"\', L)\' --goal \'atom_chars(A, [\'"\'"\'a\'"\'"\', \'"\'"\'b\'"\'"\'])\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_chars('héllo', ['h', 'é', 'l', 'l', 'o'])",
    "atom_chars('ab', ['a', 'b'])",
  ]),
])

conformance('atom_codes in both directions', [
  spec('LS-SPEC.4.3'),
  args('--goal \'atom_codes(\'"\'"\'ab\'"\'"\', L)\' --goal \'atom_codes(A, [104, 105])\' --goal \'atom_codes(\'"\'"\'😀\'"\'"\', L)\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_codes('ab', [97, 98])",
    "atom_codes('hi', [104, 105])",
    "atom_codes('😀', [128512])",
  ]),
])

conformance('atom_length counts characters', [
  spec('LS-SPEC.4.3'),
  args('--goal \'atom_length(\'"\'"\'😀a\'"\'"\', N)\' --goal \'atom_length(\'"\'"\'\'"\'"\', N)\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_length('😀a', 2)",
    "atom_length('', 0)",
  ]),
])

conformance('atom_length needs a bound atom', [
  spec('LS-SPEC.4.3'),
  args("--goal 'atom_length(X, N)'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('number_chars reads and spells numbers', [
  spec('LS-SPEC.4.3'),
  args("--goal \"number_chars(N, ['0', '0', '7'])\" --goal \"number_chars(N, ['-', '2', '1', '.', '5'])\" --goal \"number_chars(N, ['+', '1', 'E', '3'])\" --goal \"number_chars(7, ['0', '7'])\" --goal 'number_chars(42, L)' --goal 'number_chars(0.5, L)' --goal \"number_chars(N, ['4', 'a'])\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "number_chars(7, ['0', '0', '7'])",
    "number_chars(-21.5, ['-', '2', '1', '.', '5'])",
    "number_chars(1000.0, ['+', '1', 'E', '3'])",
    "number_chars(7, ['0', '7'])",
    "number_chars(42, ['4', '2'])",
    "number_chars(0.5, ['0', '.', '5'])",
  ]),
])

conformance('error: atom_chars given an item that is not one character', [
  spec('LS-SPEC.4.3'),
  args("--goal \"atom_chars(A, ['a', 'bc'])\""),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('error: number_chars given a first argument that is not a number', [
  spec('LS-SPEC.4.3'),
  args("--goal \"number_chars('x', L)\""),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('error: number_chars given list items that are not characters', [
  spec('LS-SPEC.4.3'),
  args("--goal 'number_chars(N, [1, 2])'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('number_chars needs a number or a bound list', [
  spec('LS-SPEC.4.3'),
  args("--goal \"number_chars(N, ['4', X])\""),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('atom_concat joins two atoms', [
  spec('LS-SPEC.4.3'),
  args('--goal \'atom_concat(\'"\'"\'ab\'"\'"\', \'"\'"\'cd\'"\'"\', X)\' --goal \'atom_concat(\'"\'"\'ab\'"\'"\', \'"\'"\'cd\'"\'"\', \'"\'"\'abc\'"\'"\')\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_concat('ab', 'cd', 'abcd')",
  ]),
])

conformance('atom_concat enumerates every split, shortest first', [
  spec('LS-SPEC.4.3'),
  args('--goal \'atom_concat(A, B, \'"\'"\'ab\'"\'"\')\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_concat('', 'ab', 'ab')",
    "atom_concat('a', 'b', 'ab')",
    "atom_concat('ab', '', 'ab')",
  ]),
])

conformance('atom_concat needs the result or both operands', [
  spec('LS-SPEC.4.3'),
  args('--goal \'atom_concat(A, \'"\'"\'b\'"\'"\', C)\''),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('arg sees a list as its head and tail', [
  spec('LS-SPEC.4.3'),
  args("--goal \"arg(1, ['a', 'b'], X)\" --goal \"arg(2, ['a', 'b'], X)\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "arg(1, ['a', 'b'], 'a')",
    "arg(2, ['a', 'b'], ['b'])",
  ]),
])

conformance('functor of a list', [
  spec('LS-SPEC.4.3'),
  args("--goal 'functor([1], N, A)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor([1], '.', 2)",
  ]),
])

conformance('univ of a list', [
  spec('LS-SPEC.4.3'),
  args("--goal 'univ([1, 2], L)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "univ([1, 2], ['.', 1, [2]])",
  ]),
])

conformance("functor rejects construction arity -1", [
  spec("LS-SPEC.4.3"),
  args("--goal 'functor(T, '\"'\"'p'\"'\"', -1)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("functor rejects construction arity 1.0", [
  spec("LS-SPEC.4.3"),
  args("--goal 'functor(T, '\"'\"'p'\"'\"', 1.0)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("functor rejects construction arity 1025", [
  spec("LS-SPEC.4.3"),
  args("--goal 'functor(T, '\"'\"'p'\"'\"', 1025)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("an argument beyond a compounds arity fails without an error", [
  spec("LS-SPEC.4.3"),
  args("--goal 'arg(3, f(1, 2), X)'"),
  stderr('empty'),
  stdin([
  ]),
  stdout([
    "// No answers: no instance of a goal holds.",
  ]),
])

conformance("Unicode character primitives count and construct code points", [
  spec("LS-SPEC.4.3"),
  args("--goal 'atom_length('\"'\"'\ud83d\ude00'\"'\"', N)' --goal 'atom_codes(A, [0, 128512, 1114111])' --goal 'atom_chars('\"'\"'\ud83d\ude00a'\"'\"', L)'"),
  stderr('empty'),
  stdin([
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "atom_length('\ud83d\ude00', 1)",
    "atom_codes('\\u0000\ud83d\ude00\udbff\udfff', [0, 128512, 1114111])",
    "atom_chars('\ud83d\ude00a', ['\ud83d\ude00', 'a'])",
  ]),
])

conformance("number_chars rejects nonnumeric text by failure", [
  spec("LS-SPEC.4.3"),
  args("--goal 'number_chars(N, ['\"'\"'n'\"'\"', '\"'\"'o'\"'\"'])'"),
  stderr('empty'),
  stdin([
  ]),
  stdout([
    "// No answers: no instance of a goal holds.",
  ]),
])

conformance("atom_concat solves bound prefixes and suffixes", [
  spec("LS-SPEC.4.3"),
  args("--goal 'atom_concat('\"'\"'a'\"'\"', B, '\"'\"'ab'\"'\"')' --goal 'atom_concat(A, '\"'\"'b'\"'\"', '\"'\"'ab'\"'\"')'"),
  stderr('empty'),
  stdin([
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "atom_concat('a', 'b', 'ab')",
  ]),
])

conformance('compare with a bound order checks it', [
  spec('LS-SPEC.4.3'),
  args('--goal "compare(\'<\', 1, 2)" --goal "compare(\'=\', 1, 2)" --goal "compare(\'=\', X, X)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', 1, 2)",
    "compare('=', A, A)",
  ]),
])

conformance('is unifies the value with its kind, so an integer result does not match a float', [
  spec('LS-SPEC.4.3, LS-SPEC.5.3'),
  args('--goal "is(6.0, add(2, 4))" --goal "is(6.0, add(2.0, 4))"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is(6.0, add(2.0, 4))',
  ]),
])

conformance('is fails when its first argument is not a number', [
  spec('LS-SPEC.4.3'),
  args('--goal "is(\'a\', 1)" --goal "is(f(X), 1)"'),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('eq and ne compare integers, floats and signed zeros by value', [
  spec('LS-SPEC.4.3, LS-SPEC.5.3'),
  args('--goal "eq(0, -0.0)" --goal "ne(0.0, -0.0)" --goal "eq(1, 1.0000000000000002)" --goal "ne(1, 1.0000000000000002)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'eq(0, -0.0)',
    'ne(1, 1.0000000000000002)',
  ]),
])

conformance('order comparisons are exact between integers and floats', [
  spec('LS-SPEC.4.3, LS-SPEC.5.3'),
  args('--goal "lt(1, 1.0)" --goal "le(1, 1.0)" --goal "ge(1.0, 1)" --goal "lt(1.7976931348623157e+308, pow(2, 1024))"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'le(1, 1.0)',
    'ge(1.0, 1)',
    'lt(1.7976931348623157e+308, pow(2, 1024))',
  ]),
])

conformance('error: eq given an atom that is not an arithmetic constant', [
  spec('LS-SPEC.4.3, LS-SPEC.5.1'),
  args('--goal "eq(\'a\', 1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('raise_error reports the given text even under negation', [
  spec('LS-SPEC.4.3'),
  args('--goal "not(raise_error(\'dependency cycle\'))"'),
  exit(1),
  stderr(prefix('eyemind: dependency cycle')),
  stdin([]),
  stdout([]),
])

conformance('error: ne given an unbound variable', [
  spec('LS-SPEC.4.3'),
  args('--goal "ne(X, 1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('a bare lowercase name in goal text is a variable', [
  spec('LS-SPEC.4.3, LS-SPEC.9.1'),
  args('--goal "is_var(alice)" --goal "is_atom(alice)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is_var(A)',
  ]),
])

conformance('a type test sees a binding made earlier in the conjunction', [
  spec('LS-SPEC.4.3'),
  args('--goal "[unify(X, 1), is_var(X)]" --goal "[unify(X, 1), is_int(X)]"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(unify(1, 1), is_int(1))',
  ]),
])

conformance('functor builds a compound of distinct fresh variables', [
  spec('LS-SPEC.4.3'),
  args('--goal "functor(T, \'f\', 3)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor(f(A, B, C), 'f', 3)",
  ]),
])

conformance('functor fails when a bound term has another name or arity', [
  spec('LS-SPEC.4.3'),
  args('--goal "functor(f(1), \'g\', N)" --goal "functor(f(1), N, 2)" --goal "functor(f(1), \'f\', 1)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor(f(1), 'f', 1)",
  ]),
])

conformance('functor constructs a term of the largest allowed arity', [
  spec('LS-SPEC.4.3'),
  args('program.js --goal "ok(A)"'),
  file('program.js', [
    "implied_by(ok(A), [functor(T, 'f', 1024), functor(T, F, A)])",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'ok(1024)',
  ]),
])

conformance('error: functor needs a bound arity to build a term', [
  spec('LS-SPEC.4.3'),
  args('--goal "functor(T, \'f\', N)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('error: functor given an arity that is an atom', [
  spec('LS-SPEC.4.3'),
  args('--goal "functor(T, \'f\', \'two\')"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('arg unifies the selected argument with a bound value', [
  spec('LS-SPEC.4.3'),
  args('--goal "arg(1, f(X), 2)" --goal "arg(1, f(1), 2)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'arg(1, f(2), 2)',
  ]),
])

conformance('error: arg needs a bound position', [
  spec('LS-SPEC.4.3'),
  args('--goal "arg(N, f(1), A)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('error: arg needs a bound term', [
  spec('LS-SPEC.4.3'),
  args('--goal "arg(1, T, A)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('univ builds an atom from a list of one name', [
  spec('LS-SPEC.4.3'),
  args('--goal "univ(T, [\'f\'])"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "univ('f', ['f'])",
  ]),
])

conformance('univ of a float and of a compound with variables', [
  spec('LS-SPEC.4.3'),
  args('--goal "univ(1.5, L)" --goal "univ(f(X, Y), L)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'univ(1.5, [1.5])',
    "univ(f(A, B), ['f', A, B])",
  ]),
])

conformance('univ fails when the list does not match a bound term', [
  spec('LS-SPEC.4.3'),
  args('--goal "univ(f(1), [\'g\', 1])" --goal "univ(f(1), [\'f\', 1, 2])"'),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('error: univ needs the term or the list', [
  spec('LS-SPEC.4.3'),
  args('--goal "univ(T, L)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('atom_chars and atom_codes of the empty atom', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_chars(\'\', L)" --goal "atom_codes(\'\', L)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_chars('', [])",
    "atom_codes('', [])",
  ]),
])

conformance('atom_chars and atom_codes build the empty atom from the empty list', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_codes(A, [])" --goal "atom_chars(A, [])"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_codes('', [])",
    "atom_chars('', [])",
  ]),
])

conformance('atom_chars checks a partly bound list', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_chars(\'ab\', [\'a\', X])" --goal "atom_chars(\'ab\', [\'b\', \'a\'])"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_chars('ab', ['a', 'b'])",
  ]),
])

conformance('atom_chars spells a line feed with its escape', [
  spec('LS-SPEC.4.3, LS-SPEC.9.2'),
  args('--goal "atom_chars(\'a\\nb\', L)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_chars('a\\nb', ['a', '\\n', 'b'])",
  ]),
])

conformance('atom_codes builds atoms whose characters are written as escapes', [
  spec('LS-SPEC.4.3, LS-SPEC.9.2'),
  args('--goal "atom_codes(A, [9, 127, 8232])"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_codes('\\t\\u007f\\u2028', [9, 127, 8232])",
  ]),
])

conformance('error: atom_chars given a number', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_chars(123, L)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('error: atom_codes needs the atom or the list', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_codes(A, L)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('error: atom_codes given a float code', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_codes(A, [97.0])"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('atom_length checks a bound length', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_length(\'abc\', 3)" --goal "atom_length(\'abc\', 4)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_length('abc', 3)",
  ]),
])

conformance('error: atom_length given a compound', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_length(f(1), N)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('number_chars reads a leading point and a lowercase exponent', [
  spec('LS-SPEC.4.3'),
  args('--goal "number_chars(N, [\'.\', \'5\'])" --goal "number_chars(N, [\'1\', \'e\', \'3\'])"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "number_chars(0.5, ['.', '5'])",
    "number_chars(1000.0, ['1', 'e', '3'])",
  ]),
])

conformance('number_chars reads a signed zero as the integer zero or the float -0.0', [
  spec('LS-SPEC.4.3, LS-SPEC.5.3'),
  args('--goal "number_chars(N, [\'-\', \'0\'])" --goal "number_chars(N, [\'-\', \'0\', \'.\', \'0\'])"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "number_chars(0, ['-', '0'])",
    "number_chars(-0.0, ['-', '0', '.', '0'])",
  ]),
])

conformance('number_chars spells floats in their canonical text', [
  spec('LS-SPEC.4.3, LS-SPEC.9.2'),
  args('--goal "number_chars(1e+22, L)" --goal "number_chars(0.00001, L)" --goal "number_chars(-0.0, L)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "number_chars(1e+22, ['1', 'e', '+', '2', '2'])",
    "number_chars(1e-05, ['1', 'e', '-', '0', '5'])",
    "number_chars(-0.0, ['-', '0', '.', '0'])",
  ]),
])

conformance('number_chars fails on text outside its number syntax', [
  spec('LS-SPEC.4.3'),
  args('--goal "number_chars(N, [])" --goal "number_chars(N, [\' \', \'1\'])" --goal "number_chars(N, [\'0\', \'x\', \'1\', \'f\'])" --goal "number_chars(N, [\'1\', \'_\', \'0\'])" --goal "number_chars(N, [\'I\', \'n\', \'f\', \'i\', \'n\', \'i\', \'t\', \'y\'])"'),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('number_chars keeps integers and floats apart when both arguments are bound', [
  spec('LS-SPEC.4.3, LS-SPEC.5.3'),
  args('--goal "number_chars(12, [\'1\', \'2\', \'.\', \'0\'])" --goal "number_chars(12.0, [\'1\', \'2\'])"'),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('atom_concat splits the empty atom once', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_concat(A, B, \'\')"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_concat('', '', '')",
  ]),
])

conformance('atom_concat splits between code points', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_concat(A, B, \'😀a\')"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_concat('', '😀a', '😀a')",
    "atom_concat('😀', 'a', '😀a')",
    "atom_concat('😀a', '', '😀a')",
  ]),
])

conformance('atom_concat fails when a bound prefix does not match', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_concat(\'a\', B, \'xyz\')" --goal "atom_concat(A, \'x\', \'xyz\')"'),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('error: atom_concat given a number', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_concat(1, \'a\', X)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('arg of an atom fails', [
  spec('LS-SPEC.4.3'),
  args('--goal "arg(1, \'a\', A)"'),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('arg position above 1024 is an error', [
  spec('LS-SPEC.4.3'),
  args('--goal "arg(1025, f(1), A)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([
  ]),
])

conformance('a float arg position is an error', [
  spec('LS-SPEC.4.3'),
  args('--goal "arg(1.0, f(1), A)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([
  ]),
])

conformance('functor with arity 0 and a number name gives the number', [
  spec('LS-SPEC.4.3'),
  args('--goal "functor(T, 3, 0)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'functor(3, 3, 0)',
  ]),
])

conformance('functor with a compound name is an error', [
  spec('LS-SPEC.4.3'),
  args('--goal "functor(T, f(1), 0)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([
  ]),
])

conformance('univ of a one-number list gives the number', [
  spec('LS-SPEC.4.3'),
  args('--goal "univ(T, [3])"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'univ(3, [3])',
  ]),
])

conformance('univ with a partial list is an error', [
  spec('LS-SPEC.4.3'),
  args('--goal "univ(T, [\'f\', ...R])"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([
  ]),
])

conformance('univ with the empty list is an error', [
  spec('LS-SPEC.4.3'),
  args('--goal "univ(T, [])"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([
  ]),
])

conformance('univ with a number first and arguments is an error', [
  spec('LS-SPEC.4.3'),
  args('--goal "univ(T, [3, 1])"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([
  ]),
])

conformance('atom_codes rejects a code above 0x10FFFF', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_codes(A, [1114112])"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([
  ]),
])

conformance('atom_codes rejects a negative code', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_codes(A, [-1])"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([
  ]),
])

conformance('atom_codes gives a lone surrogate for its code', [
  spec('LS-SPEC.4.3'),
  args('--goal "atom_codes(A, [55296])"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'atom_codes(\'\\ud800\', [55296])',
  ]),
])

conformance('number_chars fails on text too large for a finite float', [
  spec('LS-SPEC.4.3'),
  args('--goal "number_chars(N, [\'1\', \'e\', \'4\', \'0\', \'0\'])"'),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('number_chars reads a trailing point and a signed exponent', [
  spec('LS-SPEC.4.3'),
  args('--goal "number_chars(N, [\'1\', \'.\'])" --goal "number_chars(M, [\'2\', \'E\', \'-\', \'2\'])"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'number_chars(1.0, [\'1\', \'.\'])',
    'number_chars(0.02, [\'2\', \'E\', \'-\', \'2\'])',
  ]),
])

conformance('regex_match finds a match anywhere in the text', [
  spec('LS-SPEC.4.3'),
  file('program.js', [
    "fact(t('order 42 shipped'))",
    "implies([t(T), regex_match('[0-9]+', T)], digits(T))",
    "implies([t(T), regex_match('^[0-9]', T)], starts_with_digit(T))",
    "implies([t(T), regex_match('^ORDER', T)], upper(T))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "digits('order 42 shipped')",
  ]),
])

conformance('regex_find gives every match with its groups, from left to right', [
  spec('LS-SPEC.4.3'),
  file('program.js', [
    "query(regex_find('([a-z])([0-9])(x)?', 'a1 b2x c3', G))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "regex_find('([a-z])([0-9])(x)?', 'a1 b2x c3', ['a1', 'a', '1', ''])",
    "regex_find('([a-z])([0-9])(x)?', 'a1 b2x c3', ['b2x', 'b', '2', 'x'])",
    "regex_find('([a-z])([0-9])(x)?', 'a1 b2x c3', ['c3', 'c', '3', ''])",
  ]),
])

conformance('a whole regular expression can enable inline modifiers', [
  spec('LS-SPEC.4.3'),
  file('program.js', [
    "query(regex_find('(?ims:^(a.b)$)', 'skip\\nA\\nB\\nend', G))",
    "query(regex_replace('(?i:(a))', 'AbA', '<$1>', R))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "regex_find('(?ims:^(a.b)$)', 'skip\\nA\\nB\\nend', ['A\\nB', 'A\\nB'])",
    "regex_replace('(?i:(a))', 'AbA', '<$1>', '<A>b<A>')",
  ]),
])

conformance('regex_find steps past an empty match', [
  spec('LS-SPEC.4.3'),
  file('program.js', [
    "query(findall(G, regex_find('a*', 'baa', G), L))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "findall(A, regex_find('a*', 'baa', A), [[''], ['aa'], ['']])",
  ]),
])

conformance('regex_find reads the text by code point', [
  spec('LS-SPEC.4.3'),
  file('program.js', [
    "query(regex_find('.', '\\u{1F600}a', G))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "regex_find('.', '😀a', ['😀'])",
    "regex_find('.', '😀a', ['a'])",
  ]),
])

conformance('regex_replace replaces every match, with groups in the replacement', [
  spec('LS-SPEC.4.3'),
  file('program.js', [
    "query(regex_replace('([0-9]{4})-([0-9]{2})', 'from 2026-11 to 2027-01', '$2/$1', R))",
    "query(regex_replace('o', 'foo', '[$&]$$', R))",
    "query(regex_replace('x', 'foo', 'y', R))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "regex_replace('([0-9]{4})-([0-9]{2})', 'from 2026-11 to 2027-01', '$2/$1', 'from 11/2026 to 01/2027')",
    "regex_replace('o', 'foo', '[$&]$$', 'f[o]$[o]$')",
    "regex_replace('x', 'foo', 'y', 'foo')",
  ]),
])

conformance('regex_replace checks a bound result', [
  spec('LS-SPEC.4.3'),
  file('program.js', [
    "fact(t('a-b'))",
    "implies([t(T), regex_replace('-', T, '+', 'a+b')], plus(T))",
    "implies([t(T), regex_replace('-', T, '+', 'a-b')], same(T))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "plus('a-b')",
  ]),
])

conformance('an invalid regular expression is an error', [
  spec('LS-SPEC.4.3'),
  exit(1),
  file('program.js', [
    "query(regex_match('(', 'a'))",
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('a regular expression needs atoms', [
  spec('LS-SPEC.4.3'),
  exit(1),
  file('program.js', [
    "query(regex_match('1', 1))",
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('regex_find needs a bound pattern', [
  spec('LS-SPEC.4.3'),
  exit(1),
  file('program.js', [
    "query(regex_find(P, 'a', G))",
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('atom_lower and atom_upper convert case by Unicode default mappings', [
  spec('LS-SPEC.4.3'),
  file('program.js', [
    "query(atom_lower('ÉLAN Σ ΟΔΟΣ', L))",
    "query(atom_upper('straße', U))",
    "query(atom_upper('abc', 'ABC'))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "atom_lower('ÉLAN Σ ΟΔΟΣ', 'élan σ οδος')",
    "atom_upper('straße', 'STRASSE')",
    "atom_upper('abc', 'ABC')",
  ]),
])

conformance('digest hashes the UTF-8 bytes of an atom', [
  spec('LS-SPEC.4.3'),
  file('program.js', [
    "query(digest('md5', '', D))",
    "query(digest('sha1', 'abc', D))",
    "query(digest('sha256', 'abc', D))",
    "query(digest('sha384', 'abc', D))",
    "query(digest('sha512', 'abc', D))",
    "query(digest('sha256', 'é', D))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "digest('md5', '', 'd41d8cd98f00b204e9800998ecf8427e')",
    "digest('sha1', 'abc', 'a9993e364706816aba3e25717850c26c9cd0d89d')",
    "digest('sha256', 'abc', 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')",
    "digest('sha384', 'abc', 'cb00753f45a35e8bb5a03d699ac65007272c32ab0eded1631a8b605a43ff5bed8086072ba1e7cc2358baeca134c825a7')",
    "digest('sha512', 'abc', 'ddaf35a193617abacc417349ae20413112e6fa4e89a97ea20a9eeee64b55d39a2192992a274fc1a836ba3c23a3feebbd454d4423643ce80e2a9ac94fa54ca49f')",
    "digest('sha256', 'é', '4a99557e4033c3539de2eb65472017cad5f9557f7a0625a09f1c3f6e2ba69c4c')",
  ]),
])

conformance('digest checks a bound digest', [
  spec('LS-SPEC.4.3'),
  file('program.js', [
    "fact(t('abc'))",
    "implies([t(A), digest('sha1', A, 'a9993e364706816aba3e25717850c26c9cd0d89d')], sha1_ok(A))",
    "implies([t(A), digest('sha1', A, '0000')], sha1_wrong(A))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "sha1_ok('abc')",
  ]),
])

conformance('term_text writes the canonical text of a ground term', [
  spec('LS-SPEC.4.3, LS-SPEC.9.2'),
  file('program.js', [
    "query(term_text(f('a b', [1, float(2)], float(-0), struct('x y', 'it\\'s')), A))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "term_text(f('a b', [1, 2.0], -0.0, struct('x y', 'it\\'s')), 'f(\\'a b\\', [1, 2.0], -0.0, struct(\\'x y\\', \\'it\\\\\\'s\\'))')",
  ]),
])

conformance('digest needs a known hash function', [
  spec('LS-SPEC.4.3'),
  exit(1),
  file('program.js', [
    "query(digest('sha3', 'abc', D))",
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('digest needs an atom', [
  spec('LS-SPEC.4.3'),
  exit(1),
  file('program.js', [
    "query(digest('md5', 42, D))",
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('atom_upper needs an atom', [
  spec('LS-SPEC.4.3'),
  exit(1),
  file('program.js', [
    'query(atom_upper(X, U))',
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('term_text needs a ground term', [
  spec('LS-SPEC.4.3'),
  exit(1),
  file('program.js', [
    'query(term_text(f(X), A))',
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('float64 retains exceptional values and explicit binary64 rounding', [
  spec('LS-SPEC.4.3'),
  file('program.js', [
    "query(float64('add', float(0.1), float(0.2), R))",
    "query(float64('div', float(1), float(-0), R))",
    "query(float64('mul', float(1e300), float(1e300), R))",
    "query(float64('div', float(0), float(0), R))",
    "query(float64('compare', 'NaN', float(1), R))",
    "query(float64('parse', '1e400', 0, R))",
    "query(float64('convert', 9007199254740993n, 0, R))",
    "query(float64('round', float(-0.5), 0, R))",
    "query(float64('trunc', float(-2.5), 0, R))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "float64('add', 0.1, 0.2, 0.30000000000000004)",
    "float64('div', 1.0, -0.0, '-INF')",
    "float64('mul', 1e+300, 1e+300, 'INF')",
    "float64('div', 0.0, 0.0, 'NaN')",
    "float64('compare', 'NaN', 1.0, 'unordered')",
    "float64('parse', '1e400', 0, 'INF')",
    "float64('convert', 9007199254740993, 0, 9007199254740992.0)",
    "float64('round', -0.5, 0, -0.0)",
    "float64('trunc', -2.5, 0, -2)",
  ]),
])

conformance('float64 rejects invalid inputs and nonfinite integer conversion', [
  spec('LS-SPEC.4.3'),
  file('program.js', [
    "query(float64('parse', '1.2oops', 0, R))",
    "query(float64('convert', 'toString', 0, R))",
    "query(float64('trunc', 'INF', 0, R))",
    "query(float64('add', float(1), float(2), float(4)))",
  ]),
  stdout(['// No answers: no query() instance holds.']),
])

conformance('float64 needs a known operation', [
  spec('LS-SPEC.4.3'),
  exit(1),
  file('program.js', ["query(float64('unknown', float(1), float(2), R))"]),
  stderr('nonempty'),
  stdout([]),
])

conformance("the goal 'true' needs no evidence", [
  spec('LS-SPEC.4.3, LS-SPEC.10.1'),
  args("--proof --goal \"'true'\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "'true'",
  ]),
])

conformance('each solution of atom_concat is a claim', [
  spec('LS-SPEC.4.3, LS-SPEC.10.1'),
  args("--proof --goal \"atom_concat(A, B, 'ab')\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_concat('', 'ab', 'ab')",
    "atom_concat('a', 'b', 'ab')",
    "atom_concat('ab', '', 'ab')",
  ]),
])
