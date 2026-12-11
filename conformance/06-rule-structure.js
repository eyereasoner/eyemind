// LS-SPEC 6. Rule Structure. Dependencies and stratification, inline rule templates, source rule inspection and chain stratification.

// 6.1 Dependencies and stratification.
conformance('negation and collection wait for an enabled template to finish', [
  spec('LS-SPEC.6.1, LS-SPEC.6.2, LS-SPEC.8.2'),
  file('program.js', [
    "fact(seed('a'))",
    'implies(findall(X, item(X), L), items(L))',
    "implies(not(item('a')), missing('a'))",
    "implies(enabled('yes'), implies(seed(X), item(X)))",
    "implies('true', enabled('yes'))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "enabled('yes')",
    "item('a')",
    "items(['a'])",
  ]),
])

conformance('a closed cycle through a forward template is rejected', [
  spec('LS-SPEC.6.1, LS-SPEC.6.2'),
  exit(1),
  file('program.js', ["implies(not(p('a')), implies('true', p('a')))"]),
  stdout([]),
  stderr(prefix('eyemind: unstratified negation or collection dependency')),
])

conformance('a closed cycle through a backward template is rejected', [
  spec('LS-SPEC.6.1, LS-SPEC.6.2'),
  exit(1),
  file('program.js', ["implies(findall(X, p(X), L), implied_by(p('a'), 'true'))"]),
  stdout([]),
  stderr(prefix('eyemind: unstratified negation or collection dependency')),
])

conformance('a forward rule with a variable body goal is rejected', [
  spec('LS-SPEC.6.1'),
  exit(1),
  file('program.js', [
    "fact(p(q('a')), q('a'))",
    'implies([p(G), G], holds(G))',
  ]),
  stdout([]),
  stderr(prefix('eyemind: forward dependencies require statically named calls')),
])

conformance('a forward rule reaching a variable goal through a backward rule is rejected', [
  spec('LS-SPEC.6.1'),
  exit(1),
  file('program.js', [
    "fact(p(q('a')), q('a'))",
    'implied_by(holds(G), [p(G), G])',
    'implies(holds(G), seen(G))',
  ]),
  stdout([]),
  stderr(prefix('eyemind: forward dependencies require statically named calls')),
])

conformance('a variable goal no forward rule reaches is allowed', [
  spec('LS-SPEC.6.1'),
  args("--goal 'holds(G)' program.js"),
  file('program.js', [
    "fact(p(q('a')), p(r('b')), q('a'))",
    'implied_by(holds(G), [p(G), G])',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "holds(q('a'))",
  ]),
])

conformance('negation through a cycle is unstratified', [
  spec('LS-SPEC.6.1'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'implies(not(q), p)',
    'implies(p, q)',
  ]),
  stdout([]),
])

conformance('collection through a cycle is unstratified', [
  spec('LS-SPEC.6.1'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'implies(findall(Y, p(Y), L), p(L))',
  ]),
  stdout([]),
])

conformance('a forward rule cannot reach a call of a variable', [
  spec('LS-SPEC.6.1'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "fact(p('a'))",
    'implied_by(apply(G), call(G))',
    "implies(apply(p('a')), q)",
  ]),
  stdout([]),
])

conformance('a backward rule may call a variable goal when asked from outside', [
  spec('LS-SPEC.6.1'),
  args('program.js --goal \'apply(p(\'"\'"\'a\'"\'"\'))\''),
  file('program.js', [
    "fact(p('a'))",
    'implied_by(apply(G), call(G))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "apply(p('a'))",
  ]),
])

conformance('negation runs after the closure it inspects', [
  spec('LS-SPEC.6.1, LS-SPEC.8.2'),
  file('program.js', [
    "fact(seed('a'), seed('b'))",
    'implies([seed(X), not(blocked(X))], clear(X))',
    'implies([seed(X), danger(X)], blocked(X))',
    "fact(danger('b'))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "blocked('b')",
    "clear('a')",
  ]),
])

conformance('strata compare whole terms, not just names', [
  spec('LS-SPEC.6.1'),
  file('program.js', [
    "fact(t('a', 'seed', 'true'))",
    "implies([t(X, 'seed', 'true'), not(t(X, 'blocked', 'true'))], t(X, 'allowed', 'true'))",
    "implies(t(X, 'seed', 'true'), t(X, 'blocked', 'true'))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "t('a', 'blocked', 'true')",
  ]),
])

conformance("an inactive nested generator cannot hide a collection dependency cycle", [
  spec("LS-SPEC.6.1, LS-SPEC.6.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implies(enabled('off'), implies(findall(X, p(X), L), implied_by(p('a'), 'true')))",
  ]),
  stdout([
  ]),
])

conformance('a positive forward cycle may sit below a negation', [
  spec('LS-SPEC.6.1, LS-SPEC.7.4'),
  file('program.js', [
    'fact(a(1), n(1), n(2))',
    'implies(a(X), b(X))',
    'implies(b(X), a(X))',
    'implies([n(X), not(b(X))], c(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'b(1)',
    'c(2)',
  ]),
])

conformance('a negation cycle through backward rules is rejected', [
  spec('LS-SPEC.6.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(q(1))',
    'implied_by(p(X), [q(X), not(r(X))])',
    'implied_by(r(X), p(X))',
  ]),
  stdout([]),
])

conformance('a collection cycle through backward rules is rejected', [
  spec('LS-SPEC.6.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implied_by(items(L), findall(X, item(X), L))',
    'implied_by(item(X), items(X))',
  ]),
  stdout([]),
])

conformance('relations of different arity do not form a negation cycle', [
  spec('LS-SPEC.6.1'),
  file('program.js', [
    'fact(n(1))',
    'implies([n(X), not(p(X))], p(X, X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'p(1, 1)',
  ]),
])

conformance('a restricted rule runs after the other rules of its stratum', [
  spec('LS-SPEC.6.1, LS-SPEC.8.2'),
  file('program.js', [
    "fact(human('jo'), parent('jo', 'bob'))",
    "restricted(human(X), [father(X, F), man(F)])",
    "implies(parent(X, Y), father(X, Y))",
    "implies(father(X, Y), man(Y))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "father('jo', 'bob')",
    "man('bob')",
  ]),
])

// 6.2 Inline rule templates.
conformance('an inline forward template has local universal variables and direct generator evidence', [
  spec('LS-SPEC.6.2, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    "fact(cat('minka'))",
    "fact(dog('charly'))",
    "implies(cat(X), implies(dog(Y), test('yes')))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "test('yes')",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(test('yes'), clause(4), {X: 'minka', Y: 'charly'}, [cat('minka'), dog('charly')])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived(test(A), [test('yes')])",
    "called(test('yes'), [test('yes')])",
  ]),
])

conformance('a backward template captures inverse names and keeps endpoints local', [
  spec('LS-SPEC.6.2'),
  file('program.js', [
    "fact(inverse('parent', 'child'))",
    "fact(t('alice', 'parent', 'bob'))",
    'implies(inverse(P, Q), implied_by(t(X, Q, Y), t(Y, P, X)))',
    "implies(t(X, 'child', Y), parent(X, Y))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "parent('bob', 'alice')",
  ]),
])

conformance('template bodies heads and generators support conjunctions', [
  spec('LS-SPEC.6.2'),
  file('program.js', [
    "fact(p('a'), p('b'), q('a'))",
    "implies('true', [ready('yes'), implies([p(X), q(X)], [r(X), s(X)]), implied_by([u(X), v(X)], [r(X), s(X)])])",
    'query([u(X), v(X)])',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "and(u('a'), v('a'))",
  ]),
])

conformance('a variable shared only by sibling templates is local to each', [
  spec('LS-SPEC.6.2'),
  file('program.js', [
    "fact(p('a'), q('b'))",
    "implies('true', [implies(p(X), r(X)), implied_by(s(X), q(X))])",
    'query([r(X), s(Y)])',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "and(r('a'), s('b'))",
  ]),
])

conformance('an inactive generator supplies neither forward nor backward conclusions', [
  spec('LS-SPEC.6.2'),
  file('program.js', [
    "fact(p('a'))",
    "implies(enabled('yes'), [implies(p(X), q(X)), implied_by(r(X), p(X))])",
    'query(or(q(X), r(X)))',
  ]),
  stdout([
    '// No answers: no query() instance holds.',
  ]),
])

conformance('a variable call in a generated backward body is rejected', [
  spec('LS-SPEC.6.2'),
  exit(1),
  file('program.js', ["implies('true', implied_by(p(X), call(G)))"]),
  stdout([]),
  stderr(prefix('eyemind: line 1: generated rule bodies require statically named calls')),
])

conformance('a rule value inside an ordinary body goal is rejected', [
  spec('LS-SPEC.6.2'),
  exit(1),
  file('program.js', [
    "fact(p('a'))",
    'query(p(box(implies(a(X), b(X)))))',
  ]),
  stdout([]),
  stderr(prefix('eyemind: line 2: ')),
])

conformance('a rule value as the template of findall is rejected', [
  spec('LS-SPEC.6.2'),
  exit(1),
  file('program.js', [
    "fact(p('a'))",
    'query(findall(implies(a(X), b(X)), p(Y), L))',
  ]),
  stdout([]),
  stderr(prefix('eyemind: line 2: ')),
])

conformance('a source program cannot state the reserved enabling predicate', [
  spec('LS-SPEC.6.2'),
  exit(1),
  file('program.js', ['fact(activated(2, []))']),
  stdout([]),
  stderr(prefix('eyemind: line 1: activated/2 is reserved')),
])

conformance('pure template constructors have the same guarded behavior', [
  spec('LS-SPEC.6.2'),
  file('program.js', [
    "fact(p('a'))",
    "implies('true', [forward(p(X), q(X)), backward(r(X), q(X))])",
    'query(r(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "r('a')",
  ]),
])

conformance("a backward outer rule cannot generate a forward template", [
  spec("LS-SPEC.6.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implied_by(implies(p(X), q(X)), enabled)",
  ]),
  stdout([
  ]),
])

conformance("a backward outer rule cannot generate a backward template", [
  spec("LS-SPEC.6.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implied_by(implied_by(q(X), p(X)), enabled)",
  ]),
  stdout([
  ]),
])

conformance('generated witnesses distinguish captures omitted from the head', [
  spec('LS-SPEC.6.2, LS-SPEC.8.2'),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implies(p(X), implies(p(X), witness(Y)))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "witness(skolem(4, 'Y', [['a']]))",
    "witness(skolem(4, 'Y', [['b']]))",
  ]),
])

conformance("a backward caller cannot bind a generator before its binding-sensitive test", [
  spec("LS-SPEC.6.2, LS-SPEC.7.5"),
  stderr('empty'),
  file('program.js', [
    "fact(seed('b'))",
    "implies(not_unify(X, 'a'), implied_by(q(X), seed(X)))",
    "query(q('b'))",
  ]),
  stdout([
    "// No answers: no query() instance holds.",
  ]),
])

conformance("inspected universal captures are fresh across uses of forward instances", [
  spec('LS-SPEC.6.2, LS-SPEC.6.3, LS-SPEC.8.2'),
  stderr('empty'),
  file('program.js', [
    "implies(p(X), q(X))",
    "implies(implies(A, B), implies('true', pair(A, B)))",
    "query(pair(p('a'), q('a')))",
    "query(pair(p('b'), q('b')))",
    "query(pair(p('a'), q('b')))",
    "query(not(pair(p('a'), q('b'))))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "pair(p('a'), q('a'))",
    "pair(p('b'), q('b'))",
    "not(pair(p('a'), q('b')))",
  ]),
])

conformance("inspected universal captures are fresh across uses of backward instances", [
  spec('LS-SPEC.6.2, LS-SPEC.6.3, LS-SPEC.8.2'),
  stderr('empty'),
  file('program.js', [
    "implies(p(X), q(X))",
    "implies(implies(A, B), implied_by(pair(A, B), 'true'))",
    "query(pair(p('a'), q('a')))",
    "query(pair(p('b'), q('b')))",
    "query(pair(p('a'), q('b')))",
    "query(not(pair(p('a'), q('b'))))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "pair(p('a'), q('a'))",
    "pair(p('b'), q('b'))",
    "not(pair(p('a'), q('b')))",
  ]),
])

conformance('generator variables a template omits do not split its instances', [
  spec('LS-SPEC.6.2, LS-SPEC.7.5'),
  file('program.js', [
    "fact(k(1, 'a'), k(1, 'b'))",
    "implies(k(X, Z), implied_by(v(X), 'true'))",
    'query(findall(Y, v(Y), L))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'findall(A, v(A), [1])',
  ]),
])

conformance("a generator's witness takes the captures of its scope projection", [
  spec('LS-SPEC.6.2, LS-SPEC.8.2'),
  file('program.js', [
    'fact(k(1))',
    'implies(k(X), [implies(u(Z), w(Z, X)), m(W)])',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "m(skolem(2, 'W', [1]))",
  ]),
])

conformance("a derived forward rule's witness takes its capture list first", [
  spec('LS-SPEC.6.2, LS-SPEC.8.2'),
  file('program.js', [
    'fact(k(1))',
    "fact(u('a'))",
    'implies(k(X), implies([u(Z), lt(X, 5)], w(Z, Y)))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "w('a', skolem(4, 'Y', [[1], 'a']))",
  ]),
])

conformance("an empty capture list is still an argument of a derived rule's witness", [
  spec('LS-SPEC.6.2, LS-SPEC.8.2'),
  file('program.js', [
    'fact(go)',
    'implies(go, implies(go, w(Y)))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "w(skolem(3, 'Y', [[]]))",
  ]),
])

conformance('derived forward rule instances run in the order they were created', [
  spec('LS-SPEC.6.2, LS-SPEC.8.2'),
  file('program.js', [
    'fact(k(2), k(1), go)',
    'implies(k(X), implies(go, out(X)))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'out(2)',
    'out(1)',
  ]),
])

conformance('captured variables are listed in order of first occurrence in the template', [
  spec('LS-SPEC.6.2, LS-SPEC.8.2'),
  file('program.js', [
    'fact(s(1, 2))',
    'fact(t(9))',
    'implies(s(X, Y), implies([t(Z), gt(Y, X)], u(Z, W)))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'u(9, skolem(4, \'W\', [[2, 1], 9]))',
  ]),
])

conformance('captured variables follow the template, not the generator', [
  spec('LS-SPEC.6.2, LS-SPEC.8.2'),
  file('program.js', [
    'fact(s(1, 2))',
    'fact(t(9))',
    'implies(s(X, Y), implies(t(Z), u(Y, X, Z, W)))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'u(2, 1, 9, skolem(4, \'W\', [[2, 1], 2, 1, 9]))',
  ]),
])

conformance('a forward template answers through the listing of its appended rule', [
  spec('LS-SPEC.6.2, LS-SPEC.11.3, LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    "fact(cat('minka'))",
    "fact(dog('charly'))",
    "implies(cat(X), implies(dog(Y), test('yes')))",
  ]),
  file('proof.js', [
    "test('yes')",
    "step(test('yes'), clause(4), {X: 'minka', Y: 'charly'}, [cat('minka'), dog('charly')])",
    "derived(test(A), [test('yes')])",
    "called(test('yes'), [test('yes')])",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    "test('yes')",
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

conformance('a backward template answers through its instances', [
  spec('LS-SPEC.6.2, LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'pet(Y)' program.js"),
  file('program.js', [
    "fact(cat('minka'))",
    "implies(cat(X), implied_by(pet(X), 'true'))",
  ]),
  file('proof.js', [
    "pet('minka')",
    "called(pet(A), [pet('minka')])",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    "pet('minka')",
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

conformance('a backward template whose instance is forged fails', [
  spec('LS-SPEC.6.2, LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'pet(Y)' program.js"),
  exit(2),
  file('program.js', [
    "fact(cat('minka'))",
    "implies(cat(X), implied_by(pet(X), 'true'))",
  ]),
  file('proof.js', [
    "pet('tom')",
    "called(pet(A), [pet('tom')])",
  ]),
])

conformance('a generated rule that never fires is unused and keeps its generator line', [
  spec('LS-SPEC.6.2, README.unused-clauses'),
  args('--unused program.js'),
  file('program.js', [
    "fact(enabled('x'), p('a'))",
    'implies(enabled(N), [',
    '  implies(p(X), r(N, X)),',
    '  implies(missing(X), s(X)),',
    '])',
  ]),
  stdout([
    'unused(line(2), implies([enabled(N), missing(X)], s(X)))',
  ]),
])

// 6.3 Source rule inspection.
conformance('source rule inspection excludes its own inspecting rule', [
  spec('LS-SPEC.6.3'),
  file('program.js', [
    "fact(a('b'))",
    'implies(a(X), c(X))',
    'implies(implies(X, Y), test(X, Y))',
    'query(test(X, Y))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'test(a(A), c(A))',
  ]),
])

conformance('backward rule inspection preserves a conjunction and shared variables', [
  spec('LS-SPEC.6.3'),
  file('program.js', [
    'implied_by(c(X), [a(X), b(X)])',
    'implies(implied_by(H, B), inspected(H, B))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'inspected(c(A), and(a(A), b(A)))',
  ]),
])

conformance('a derived inspection pattern can be instantiated independently twice', [
  spec('LS-SPEC.6.3, LS-SPEC.8.2'),
  file('program.js', [
    'implies(a(X), c(X))',
    'implies(implies(X, Y), test(X, Y))',
    'implies(test(a(X), c(X)), seen(X))',
    "query([seen('one'), seen('two')])",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "and(seen('one'), seen('two'))",
  ]),
])

conformance('bound inspection values can supply an existential firing', [
  spec('LS-SPEC.6.3, LS-SPEC.8.2'),
  file('program.js', [
    'implies(a(X), c(X))',
    "implies(implies(a('b'), Y), found(Y, W))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "found(c('b'), skolem(2, 'W', [c('b')]))",
  ]),
])

conformance('open inspection variables cannot share an existential witness', [
  spec('LS-SPEC.6.3, LS-SPEC.8.2'),
  file('program.js', [
    'implies(a(X), c(X))',
    'implies(implies(X, Y), found(X, Y, W))',
  ]),
  exit(1),
  stderr(prefix('eyemind: bind inspected rule variables before deriving existential witnesses')),
  stdout([]),
])

conformance('derived rule instances are not in the inspection catalogue', [
  spec('LS-SPEC.6.3, LS-SPEC.8.6'),
  args("--goal 'implied_by(H, B)' program.js"),
  file('program.js', [
    'fact(k(1))',
    "implies(k(X), implied_by(v(X), 'true'))",
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('inspection evidence cites the source rule without solving its premise', [
  spec('LS-SPEC.6.3, LS-SPEC.10.2, LS-SPEC.11.4'),
  args('--proof program.js'),
  file('program.js', [
    "fact(a('b'))",
    'implies(a(X), c(X))',
    'implies(implies(X, Y), test(X, Y))',
    'query(test(X, Y))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'test(a(A), c(A))',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(test(a(B), c(B)), clause(3), {X: a(B), Y: c(B)}, [implies(a(B), c(B))])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(test(C, D), [test(a(B), c(B))])',
    'called(test(A, B), [test(a(C), c(C))])',
  ]),
])

conformance('inspecting a backward rule gives a derived pattern', [
  spec('LS-SPEC.6.3, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    'implied_by(r(X), s(X))',
    'implies(implied_by(H, B), rule(H, B))',
    'query(rule(H, B))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'rule(r(A), s(A))',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(rule(r(B), s(B)), clause(2), {H: r(B), B: s(B)}, [implied_by(r(B), s(B))])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(rule(C, D), [rule(r(B), s(B))])',
    'called(rule(A, B), [rule(r(C), s(C))])',
  ]),
])

conformance("a source rule an inspection cites is used", [
  spec("LS-SPEC.6.3, README.unused-clauses"),
  args("--unused program.js"),
  file("program.js", [
    "implies(a(X), c(X))",
    "query(implies(X, Y))",
  ]),
  stdout([
]),
])

// 6.4 Chain stratification.
conformance('a program whose negation cycle every chain breaks is chain-stratified', [
  spec('LS-SPEC.6.4'),
  file('program.js', [
    "implies(rdf(C, 'participant', P), rdf(P, 'type', 'Student'))",
    "implies([rdf(C, 'teacher', P), not(rdf(P, 'type', 'Student'))], rdf(C, 'examiner', P))",
    "implies([rdf(P, 'spo', Q), rdf(Q, 'spo', R)], rdf(P, 'spo', R))",
    "implies([rdf(P, 'spo', Q), rdf(X, P, Y)], rdf(X, Q, Y))",
    "contradiction(rdf('examiner', 'spo', 'participant'))",
    "contradiction(rdf('examiner', 'spo', 'spo'))",
    "contradiction(rdf('examiner', 'spo', 'type'))",
  ]),
  stdout([
    '// No conclusions: the program derives no facts.',
  ]),
])

conformance('a test, a relation fixed before any rule fires, counts as a primitive in chains', [
  spec('LS-SPEC.6.4'),
  file('program.js', [
    "fact(rdf('c1', 'participant', 'ann'), rdf('c1', 'teacher', 'ann'), rdf('c1', 'teacher', 'tim'))",
    "fact(name('ann'), name('tim'), name('c1'))",
    "implied_by(term(X), or(name(X), unify(X, 'Student')))",
    "implies([rdf(C, 'participant', P), term(P)], rdf(P, 'type', 'Student'))",
    "implies([rdf(C, 'teacher', P), not(rdf(P, 'type', 'Student')), term(C)], rdf(C, 'examiner', P))",
    "implies([rdf(P, 'spo', Q), rdf(Q, 'spo', R)], rdf(P, 'spo', R))",
    "implies([rdf(P, 'spo', Q), rdf(X, P, Y)], rdf(X, Q, Y))",
    "contradiction(rdf('examiner', 'spo', 'participant'))",
    "contradiction(rdf('examiner', 'spo', 'spo'))",
    "contradiction(rdf('examiner', 'spo', 'type'))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "rdf('ann', 'type', 'Student')",
    "rdf('c1', 'examiner', 'tim')",
  ]),
])

conformance('a relation that rests on a derived fact is no test: its rule with or is not chain-stratified', [
  spec('LS-SPEC.6.4'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "fact(name('ann'), name('tim'), name('c1'))",
    "implied_by(term(X), or(name(X), rdf(X, 'type', 'Student')))",
    "implies([rdf(C, 'participant', P), term(P)], rdf(P, 'type', 'Student'))",
    "implies([rdf(C, 'teacher', P), not(rdf(P, 'type', 'Student')), term(C)], rdf(C, 'examiner', P))",
    "implies([rdf(P, 'spo', Q), rdf(Q, 'spo', R)], rdf(P, 'spo', R))",
    "implies([rdf(P, 'spo', Q), rdf(X, P, Y)], rdf(X, Q, Y))",
    "contradiction(rdf('examiner', 'spo', 'participant'))",
    "contradiction(rdf('examiner', 'spo', 'spo'))",
    "contradiction(rdf('examiner', 'spo', 'type'))",
  ]),
  stdout([]),
])

conformance('without the contradiction on participant, a chain makes the negation fail', [
  spec('LS-SPEC.6.4'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implies(rdf(C, 'participant', P), rdf(P, 'type', 'Student'))",
    "implies([rdf(C, 'teacher', P), not(rdf(P, 'type', 'Student'))], rdf(C, 'examiner', P))",
    "implies([rdf(P, 'spo', Q), rdf(Q, 'spo', R)], rdf(P, 'spo', R))",
    "implies([rdf(P, 'spo', Q), rdf(X, P, Y)], rdf(X, Q, Y))",
    "contradiction(rdf('examiner', 'spo', 'spo'))",
    "contradiction(rdf('examiner', 'spo', 'type'))",
  ]),
  stdout([]),
])

conformance('without the contradiction on spo, a chain makes the negation fail', [
  spec('LS-SPEC.6.4'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implies(rdf(C, 'participant', P), rdf(P, 'type', 'Student'))",
    "implies([rdf(C, 'teacher', P), not(rdf(P, 'type', 'Student'))], rdf(C, 'examiner', P))",
    "implies([rdf(P, 'spo', Q), rdf(Q, 'spo', R)], rdf(P, 'spo', R))",
    "implies([rdf(P, 'spo', Q), rdf(X, P, Y)], rdf(X, Q, Y))",
    "contradiction(rdf('examiner', 'spo', 'participant'))",
    "contradiction(rdf('examiner', 'spo', 'type'))",
  ]),
  stdout([]),
])

conformance('without the contradiction on type, a chain makes the negation fail', [
  spec('LS-SPEC.6.4'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implies(rdf(C, 'participant', P), rdf(P, 'type', 'Student'))",
    "implies([rdf(C, 'teacher', P), not(rdf(P, 'type', 'Student'))], rdf(C, 'examiner', P))",
    "implies([rdf(P, 'spo', Q), rdf(Q, 'spo', R)], rdf(P, 'spo', R))",
    "implies([rdf(P, 'spo', Q), rdf(X, P, Y)], rdf(X, Q, Y))",
    "contradiction(rdf('examiner', 'spo', 'participant'))",
    "contradiction(rdf('examiner', 'spo', 'spo'))",
  ]),
  stdout([]),
])

conformance('chain strata run a higher rank only when every lower rank adds nothing', [
  spec('LS-SPEC.6.4, LS-SPEC.8.2'),
  file('program.js', [
    "fact(rdf('c1', 'participant', 'ann'), rdf('c1', 'teacher', 'ann'), rdf('c1', 'teacher', 'tim'), rdf('teacher', 'spo', 'staff'))",
    "implies(rdf(C, 'participant', P), rdf(P, 'type', 'Student'))",
    "implies([rdf(C, 'teacher', P), not(rdf(P, 'type', 'Student'))], rdf(C, 'examiner', P))",
    "implies([rdf(P, 'spo', Q), rdf(Q, 'spo', R)], rdf(P, 'spo', R))",
    "implies([rdf(P, 'spo', Q), rdf(X, P, Y)], rdf(X, Q, Y))",
    "contradiction(rdf('examiner', 'spo', 'participant'))",
    "contradiction(rdf('examiner', 'spo', 'spo'))",
    "contradiction(rdf('examiner', 'spo', 'type'))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "rdf('ann', 'type', 'Student')",
    "rdf('c1', 'staff', 'ann')",
    "rdf('c1', 'staff', 'tim')",
    "rdf('c1', 'examiner', 'tim')",
  ]),
])

conformance('a contradiction a chain-stratified program relies on still halts it', [
  spec('LS-SPEC.6.4, LS-SPEC.8.5'),
  exit(65),
  file('program.js', [
    "fact(rdf('c1', 'participant', 'ann'), rdf('c1', 'teacher', 'ann'), rdf('c1', 'teacher', 'tim'), rdf('teacher', 'spo', 'staff'), rdf('examiner', 'spo', 'participant'))",
    "implies(rdf(C, 'participant', P), rdf(P, 'type', 'Student'))",
    "implies([rdf(C, 'teacher', P), not(rdf(P, 'type', 'Student'))], rdf(C, 'examiner', P))",
    "implies([rdf(P, 'spo', Q), rdf(Q, 'spo', R)], rdf(P, 'spo', R))",
    "implies([rdf(P, 'spo', Q), rdf(X, P, Y)], rdf(X, Q, Y))",
    "contradiction(rdf('examiner', 'spo', 'participant'))",
    "contradiction(rdf('examiner', 'spo', 'spo'))",
    "contradiction(rdf('examiner', 'spo', 'type'))",
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "rdf('ann', 'type', 'Student')",
    "rdf('c1', 'staff', 'ann')",
    "rdf('c1', 'staff', 'tim')",
    "'false'",
  ]),
])
