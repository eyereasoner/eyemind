// LS-SPEC 3. Program Syntax. Scripts, names, term construction, statements, and clause constraints and numbering.

// 3.1 Scripts.
conformance('several program files form one program, numbered in order', [
  spec('LS-SPEC.3.1'),
  args('--proof a.js b.js'),
  file('a.js', [
    'fact(p(1))',
  ]),
  file('b.js', [
    'implies(p(X), q(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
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

conformance("an error in a program's own JavaScript code is reported at its line", [
  spec('LS-SPEC.3.1, README.command-line'),
  exit(1),
  stderr(prefix('eyemind: line 2:')),
  file('program.js', [
    'fact(p(1))',
    "JSON.parse('{')",
  ]),
  stdout([]),
])

conformance('clauses are numbered in the order their statement calls run', [
  spec('LS-SPEC.3.1, LS-SPEC.3.5, LS-SPEC.8.2'),
  file('program.js', [
    'function later() { implies(p(X), w(X, V)) }',
    'fact(p(1))',
    'later()',
    'fact(p(3))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "w(1, skolem(2, 'V', [1]))",
    "w(3, skolem(2, 'V', [3]))",
  ]),
])

conformance('scripts are processed in command-line order, not by name', [
  spec('LS-SPEC.3.1, LS-SPEC.3.5, LS-SPEC.8.2'),
  args('b.js a.js'),
  file('a.js', [
    'fact(q(1))',
  ]),
  file('b.js', [
    'implies(q(X), w(X, V))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "w(1, skolem(1, 'V', [1]))",
  ]),
])

conformance('a program is a non-strict script', [
  spec('LS-SPEC.3.1, LS-SPEC.3.2'),
  args("program.js --goal 'p(X, Y)'"),
  file('program.js', [
    'count = 2',
    'fact(p(count, 010))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(2, 8)',
  ]),
])

conformance('the supplied name fail is the atom fail', [
  spec('LS-SPEC.3.1'),
  file('program.js', [
    'fact(p(1))',
    'query(or(fail, p(X)))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "or('fail', p(1))",
  ]),
])

conformance('scripts share no declarations', [
  spec('LS-SPEC.3.1'),
  args('a.js b.js'),
  file('a.js', [
    'const K = 3',
  ]),
  file('b.js', [
    'fact(p(K))',
    'query(p(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(A)',
  ]),
])

conformance("several files are numbered as one program in input order", [
  spec("LS-SPEC.3.1, LS-SPEC.3.5, README.command-line"),
  args("-p a.js b.js"),
  file('a.js', [
    "fact(p(1))",
  ]),
  file('b.js', [
    "implies(p(X), q(X))",
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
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

// 3.2 Names.
conformance('undefined lowercase names are predicates', [
  spec('LS-SPEC.3.2'),
  file('program.js', [
    "fact(type('socrates', 'human'))",
    "fact(sum(1, 2), id(7), max('x'))",
    'query(type(X, Y), sum(1, Z), id(I), max(M))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "and(type('socrates', 'human'), sum(1, 2), id(7), max('x'))",
  ]),
])

conformance('undefined names starting with a capital or _ are variables', [
  spec('LS-SPEC.3.2'),
  file('program.js', [
    'fact(pair(1, 2))',
    'query(pair(First, _Second))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'pair(1, 2)',
  ]),
])

conformance('kept globals keep their JavaScript meaning', [
  spec('LS-SPEC.3.2'),
  file('program.js', [
    'for (let i = 0; i < 3; i++) {',
    '  fact(n(i, JSON.stringify(i * 10).length))',
    '}',
    'query(n(I, L))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'n(0, 1)',
    'n(1, 2)',
    'n(2, 2)',
  ]),
])

conformance('other JavaScript globals are predicates and variables', [
  spec('LS-SPEC.3.2'),
  file('program.js', [
    "fact(eval(1), name('x'), born(1990))",
    'query(eval(E))',
    'query(name(N))',
    'query(born(Date))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'eval(1)',
    "name('x')",
    'born(1990)',
  ]),
])

conformance('a program may name a kept global as a predicate', [
  spec('LS-SPEC.3.2'),
  file('program.js', [
    "const isFinite = preds('isFinite')",
    "fact(isFinite('parent_of', 'person'))",
    'query(isFinite(P, C))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "isFinite('parent_of', 'person')",
  ]),
])

conformance('preds and vars name predicates and variables explicitly', [
  spec('LS-SPEC.3.2'),
  file('program.js', [
    "const [p, q] = preds('p q')",
    "const A = vars('A')",
    'fact(p(1))',
    'implies(p(A), q(A))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
  ]),
])

conformance('helper functions see the names a program leaves undefined', [
  spec('LS-SPEC.3.2'),
  file('program.js', [
    'function chain(n) {',
    '  for (let i = 0; i < n; i++) fact(edge(i, i + 1))',
    '}',
    '',
    'chain(3)',
    'implies(edge(X, Y), path(X, Y))',
    'implies([path(X, Y), edge(Y, Z)], path(X, Z))',
    'query(path(0, W))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'path(0, 1)',
    'path(0, 2)',
    'path(0, 3)',
  ]),
])

conformance('a predicate called on its own states nothing and is an error', [
  spec('LS-SPEC.3.2'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'fact(p(1))',
    'fcat(p(2))',
  ]),
  stdout([]),
])

conformance('a predicate name used uncalled is its atom', [
  spec('LS-SPEC.3.2'),
  file('program.js', [
    'fact(ready)',
    'query(ready, not(blocked))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "and('ready', not('blocked'))",
  ]),
])

conformance("explicit predicate names reject the reserved name step", [
  spec("LS-SPEC.3.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('step')",
  ]),
  stdout([
  ]),
])

conformance("explicit predicate names reject the reserved name derived", [
  spec("LS-SPEC.3.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('derived')",
  ]),
  stdout([
  ]),
])

conformance("explicit predicate names reject the reserved name called", [
  spec("LS-SPEC.3.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('called')",
  ]),
  stdout([
  ]),
])

conformance("explicit predicate names reject the reserved name activated", [
  spec("LS-SPEC.3.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('activated')",
  ]),
  stdout([
  ]),
])

conformance("explicit predicate names reject the reserved name forward", [
  spec("LS-SPEC.3.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('forward')",
  ]),
  stdout([
  ]),
])

conformance("explicit predicate names reject the reserved name backward", [
  spec("LS-SPEC.3.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('backward')",
  ]),
  stdout([
  ]),
])

conformance("explicit predicate names reject the reserved name struct", [
  spec("LS-SPEC.3.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('struct')",
  ]),
  stdout([
  ]),
])

conformance("explicit predicate names reject the reserved name implies", [
  spec("LS-SPEC.3.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('implies')",
  ]),
  stdout([
  ]),
])

conformance("explicit predicate names reject the reserved name implied_by", [
  spec("LS-SPEC.3.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('implied_by')",
  ]),
  stdout([
  ]),
])

conformance("explicit predicate names reject the reserved name unify", [
  spec("LS-SPEC.3.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('unify')",
  ]),
  stdout([
  ]),
])

conformance("explicit predicate names reject the reserved name not", [
  spec("LS-SPEC.3.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('not')",
  ]),
  stdout([
  ]),
])

conformance("explicit names reject preds('a-b')", [
  spec("LS-SPEC.3.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('a-b')",
  ]),
  stdout([
  ]),
])

conformance("explicit names reject vars('1X')", [
  spec("LS-SPEC.3.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "vars('1X')",
  ]),
  stdout([
  ]),
])

conformance("explicit names reject vars('class')", [
  spec("LS-SPEC.3.2"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "vars('class')",
  ]),
  stdout([
  ]),
])

conformance('Math keeps its JavaScript meaning', [
  spec('LS-SPEC.3.2, LS-SPEC.3.3'),
  args("program.js --goal 'p(X, Y)'"),
  file('program.js', [
    'fact(p(Math.max(2, 5), Math.sqrt(2)))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(5, 1.4142135623730951)',
  ]),
])

conformance('BigInt keeps its JavaScript meaning', [
  spec('LS-SPEC.3.2, LS-SPEC.3.3'),
  args("program.js --goal 'p(X)'"),
  file('program.js', [
    "fact(p(BigInt('123456789012345678901234567890')))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(123456789012345678901234567890)',
  ]),
])

conformance('parseInt and parseFloat keep their JavaScript meaning', [
  spec('LS-SPEC.3.2, LS-SPEC.3.3'),
  args("program.js --goal 'p(X, Y)'"),
  file('program.js', [
    "fact(p(parseInt('42', 10), parseFloat('2.5')))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(42, 2.5)',
  ]),
])

conformance('globalThis reaches a global whose bare name is a variable', [
  spec('LS-SPEC.3.2'),
  args("program.js --goal 'p(T, 1)'"),
  file('program.js', [
    'fact(p(typeof globalThis.Date, Date))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p('function', 1)",
  ]),
])

conformance('Map and Object are logic variables', [
  spec('LS-SPEC.3.2'),
  file('program.js', [
    'query(unify(Map, 1), unify(Object, Map))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'and(unify(1, 1), unify(1, 1))',
  ]),
])

conformance('an underscore followed by a lowercase letter names a variable', [
  spec('LS-SPEC.3.2'),
  args("program.js --goal 'pair(1, 2)' --goal 'pair(3, 3)'"),
  file('program.js', [
    'fact(pair(_x, _x))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'pair(3, 3)',
  ]),
])

conformance('a name starting with a non-ASCII capital is a predicate', [
  spec('LS-SPEC.3.2'),
  args("program.js --goal \"struct('Été', X)\""),
  file('program.js', [
    'fact(Été(1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "struct('Été', 1)",
  ]),
])

conformance('vars names a variable that starts with a lowercase letter', [
  spec('LS-SPEC.3.2'),
  args("program.js --goal 'pair(1, 2)' --goal 'pair(3, 3)'"),
  file('program.js', [
    "const x = vars('x')",
    'fact(pair(x, x))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'pair(3, 3)',
  ]),
])

conformance('preds accepts names separated by commas', [
  spec('LS-SPEC.3.2'),
  args("program.js --goal 'alpha(X)' --goal 'beta(Y)'"),
  file('program.js', [
    "const [p1, p2] = preds('alpha,beta')",
    'fact(p1(1), p2(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'alpha(1)',
    'beta(2)',
  ]),
])

conformance('preds may name a predicate after a supplied statement', [
  spec('LS-SPEC.3.2'),
  args("program.js --goal 'query(X)'"),
  file('program.js', [
    "const asked = preds('query')",
    "fact(asked('x'))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "query('x')",
  ]),
])

conformance('explicit predicate names reject the primitive fail', [
  spec('LS-SPEC.3.2'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('fail')",
  ]),
  stdout([]),
])

conformance('explicit predicate names reject a reserved JavaScript word', [
  spec('LS-SPEC.3.2'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('delete')",
  ]),
  stdout([]),
])

conformance('explicit predicate names must be ASCII identifiers', [
  spec('LS-SPEC.3.2'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "preds('été')",
  ]),
  stdout([]),
])

conformance('a misspelled statement without arguments is an error', [
  spec('LS-SPEC.3.2'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(1))',
    'fcat()',
  ]),
  stdout([]),
])

conformance('in a program the bare names pi, e and tau are the constant atoms', [
  spec('LS-SPEC.3.2, LS-SPEC.5.1'),
  file('program.js', [
    'query(is(X, pi), is(Y, e), is(Z, tau))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "and(is(3.141592653589793, 'pi'), is(2.718281828459045, 'e'), is(6.283185307179586, 'tau'))",
  ]),
])

conformance("a misspelled statement is an error, not an empty program", [
  spec("LS-SPEC.3.2, README.command-line"),
  exit(1),
  stderr(prefix('eyemind:')),
  file("program.js", [
    "fcat(p(1))",
  ]),
  stdout([
]),
])

// 3.3 Term construction.
conformance('every _ in a clause is a variable of its own', [
  spec('LS-SPEC.3.3'),
  args("program.js --goal 'pair(1, 2)'"),
  file('program.js', [
    'fact(pair(_, _))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'pair(1, 2)',
  ]),
])

conformance('struct builds a compound with any name', [
  spec('LS-SPEC.3.3'),
  args('program.js --goal \'struct(\'"\'"\'hello world\'"\'"\', X)\' --goal \'from(Y)\''),
  file('program.js', [
    "fact(struct('hello world', 1))",
    "fact(struct('from', 'here'))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "struct('hello world', 1)",
    "from('here')",
  ]),
])

conformance('struct with only a name is the atom', [
  spec('LS-SPEC.3.3'),
  args("program.js --goal 'p(X)'"),
  file('program.js', [
    "fact(p(struct('lonely')))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p('lonely')",
  ]),
])

conformance('arithmetic terms are built by calls', [
  spec('LS-SPEC.3.3'),
  file('program.js', [
    'query(unify(T, add(mul(X, 2), 1)), unify(X, 3))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'and(unify(add(mul(3, 2), 1), add(mul(3, 2), 1)), unify(3, 3))',
  ]),
])

conformance('[H, *T] is a list with head H and tail T', [
  spec('LS-SPEC.3.3'),
  args("program.js --goal 'split([1, 2, 3], H, T)'"),
  file('program.js', [
    'fact(split([H, ...T], H, T))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'split([1, 2, 3], 1, [2, 3])',
  ]),
])

conformance('a term used as a truth value is an error', [
  spec('LS-SPEC.3.3'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'implies([q(X), X > 1], p(X))',
  ]),
  stdout([]),
])

conformance('anonymous variables of nested rules do not capture the generator', [
  spec('LS-SPEC.3.3, LS-SPEC.6.2'),
  file('program.js', [
    "fact(p('a'), q('b'))",
    'implies(p(_), implied_by(r(_), q(_)))',
    "query(r('z'))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "r('z')",
  ]),
])

conformance("struct requires an atom name", [
  spec("LS-SPEC.3.3"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "fact(struct(1, 2))",
  ]),
  stdout([
  ]),
])

conformance('JavaScript arithmetic can lose integer precision before a term exists', [
  spec('LS-SPEC.3.3'),
  args("program.js --goal 'p(X)'"),
  file('program.js', [
    'fact(p(2 ** 60 + 1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(1152921504606846976)',
  ]),
])

conformance('the program number 2.0 is the integer 2', [
  spec('LS-SPEC.3.3'),
  args("program.js --goal 'p(2)' --goal 'p(2.0)'"),
  file('program.js', [
    'fact(p(2.0))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(2)',
  ]),
])

conformance('a large integral JavaScript number is an integer', [
  spec('LS-SPEC.3.3'),
  args("program.js --goal 'p(X)'"),
  file('program.js', [
    'fact(p(1e22))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(10000000000000000000000)',
  ]),
])

conformance('JavaScript negative zero is the integer 0', [
  spec('LS-SPEC.3.3'),
  args("program.js --goal 'p(X)'"),
  file('program.js', [
    'fact(p(-0))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(0)',
  ]),
])

conformance('float makes integral values and signed zero floats', [
  spec('LS-SPEC.3.3, LS-SPEC.9.2'),
  args("program.js --goal 'p(A, B, C, D)'"),
  file('program.js', [
    'fact(p(float(2), float(-0), float(1e22), float(0.00001)))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(2.0, -0.0, 1e+22, 1e-05)',
  ]),
])

conformance('the sum of two halves is the integer 1', [
  spec('LS-SPEC.3.3'),
  file('program.js', [
    'query(is_int(0.5 + 0.5))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'is_int(1)',
  ]),
])

conformance('operators on plain JavaScript values are evaluated first', [
  spec('LS-SPEC.3.3'),
  args("program.js --goal 'p(X, Y)'"),
  file('program.js', [
    "fact(p(3 + 4, 'a' + 'b'))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p(7, 'ab')",
  ]),
])

conformance('adding to a variable is an error', [
  spec('LS-SPEC.3.3'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implies(q(X), p(X + 1))',
  ]),
  stdout([]),
])

conformance('multiplying a compound is an error', [
  spec('LS-SPEC.3.3'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(f(1) * 2))',
  ]),
  stdout([]),
])

conformance('an operator on a predicate constructor is an error', [
  spec('LS-SPEC.3.3'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(q + 1))',
  ]),
  stdout([]),
])

conformance('negating a variable with a minus sign is an error', [
  spec('LS-SPEC.3.3'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implies(q(X), p(-X))',
  ]),
  stdout([]),
])

conformance('concatenating a string with a variable is an error', [
  spec('LS-SPEC.3.3'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implies(q(X), p('id-' + X))",
  ]),
  stdout([]),
])

conformance('struct rejects a predicate constructor as its name', [
  spec('LS-SPEC.3.3'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(struct(q, 1))',
  ]),
  stdout([]),
])

conformance('a spread JavaScript array supplies its elements', [
  spec('LS-SPEC.3.3'),
  args("program.js --goal 'p(L)'"),
  file('program.js', [
    'fact(p([...[1, 2], 3, ...[4]]))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p([1, 2, 3, 4])',
  ]),
])

conformance('a spread string supplies its characters', [
  spec('LS-SPEC.3.3'),
  args("program.js --goal 'p(L)'"),
  file('program.js', [
    "fact(p(['a', ...'b𐀀']))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p(['a', 'b', '𐀀'])",
  ]),
])

conformance('anonymous variable names restart in every clause', [
  spec('LS-SPEC.3.3, LS-SPEC.8.2, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    "fact(p(_, 'x'))",
    'implies(p(_, _), q(_))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(skolem(2, '_2', []))",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(q(skolem(2, '_2', [])), clause(2), {_0: A, _1: 'x', _2: skolem(2, '_2', [])}, [p(A, 'x')])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived(q(B), [q(skolem(2, '_2', []))])",
    "called(q(_0), [q(skolem(2, '_2', []))])",
  ]),
])

conformance('a predicate called with no arguments is its atom', [
  spec('LS-SPEC.3.3'),
  args('program.js --goal "\'done\'"'),
  file('program.js', [
    'fact(done())',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "'done'",
  ]),
])

conformance('facts_from reads 2.0 as a float, unlike a program', [
  spec('LS-SPEC.3.3, LS-SPEC.3.4, LS-SPEC.9.1'),
  file('program.js', [
    "facts_from({text: 'p(2.0)\\np(2)'})",
    'query(p(X), is_float(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'and(p(2.0), is_float(2.0))',
  ]),
])

conformance('float of a BigInt is the arithmetic function float/1', [
  spec('LS-SPEC.3.3'),
  file('program.js', [
    'fact(p(float(2n)))',
    'query(p(X))',
    'query(is(Y, float(2n)))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(float(2))',
    'is(2.0, float(2))',
  ]),
])

conformance('the anonymous variables of a negation stand for any value', [
  spec('LS-SPEC.3.3, LS-SPEC.4.2'),
  file('program.js', [
    "fact(p('a'), p('b'), q('a', 1))",
    'implies([p(X), not(q(X, _))], s(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "s('b')",
  ]),
])

conformance('a source variable named _ and digits is anonymous in a negation', [
  spec('LS-SPEC.3.3, LS-SPEC.4.2'),
  file('program.js', [
    "fact(p('a'), p('b'), q('a', 1))",
    'implies([p(X), not(q(X, _5))], s(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "s('b')",
  ]),
])

conformance('in a program, arithmetic on numbers alone is computed by JavaScript', [
  spec('LS-SPEC.3.3, LS-SPEC.5'),
  file('program.js', [
    'query(unify(Y, 3 + 4), is(X, mul(Y, 2)))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'and(unify(7, 7), is(14, mul(7, 2)))',
  ]),
])

conformance("a Skolem term has the values of the head's other variables as arguments", [
  spec('LS-SPEC.3.3, LS-SPEC.8.2'),
  file('program.js', [
    "fact(edge('a', 'b', 3))",
    'implies(edge(X, Y, W), via(Y, _, X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "via('b', skolem(2, '_0', ['b', 'a']), 'a')",
  ]),
])

conformance('anonymous head variables receive witnesses named in textual order', [
  spec('LS-SPEC.3.3, LS-SPEC.8.2'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(_, X, _))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(skolem(2, '_0', [1]), 1, skolem(2, '_1', [1]))",
  ]),
])

conformance('each _ of a clause is a variable named _0, _1, ... skipping names the clause uses', [
  spec('LS-SPEC.3.3'),
  args('--proof'),
  stdin([
    'fact(p(1))',
    'implies([p(X), unify(_0, _)], q(X, _, [X, ..._]))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(1, skolem(2, '_2', [1]), [1, ...skolem(2, '_3', [1])])",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(q(1, skolem(2, '_2', [1]), [1, ...skolem(2, '_3', [1])]), clause(2), {X: 1, _0: A, _1: A, _2: skolem(2, '_2', [1]), _3: skolem(2, '_3', [1])}, [p(1), unify(A, A)])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived(q(B, C, D), [q(1, skolem(2, '_2', [1]), [1, ...skolem(2, '_3', [1])])])",
    "called(q(A, _1, [A, ..._2]), [q(1, skolem(2, '_2', [1]), [1, ...skolem(2, '_3', [1])])])",
  ]),
])

conformance('the integer zero is written without a sign', [
  spec('LS-SPEC.3.3, LS-SPEC.9.2'),
  file('program.js', [
    'fact(d(-0), d(0n), d(-0n), d(-0.0))',
    'query(d(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(0)',
  ]),
])

conformance('an integral program number is an integer whatever its spelling', [
  spec('LS-SPEC.3.3, LS-SPEC.9.2'),
  file('program.js', [
    'fact(d(2.0), d(-3.0), d(1e21), d(2 ** 60), d(5e2))',
    'query(d(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(2)',
    'd(-3)',
    'd(1000000000000000000000)',
    'd(1152921504606846976)',
    'd(500)',
  ]),
])

conformance("an unused clause shows its anonymous variables as _0, _1", [
  spec("LS-SPEC.3.3, README.unused-clauses"),
  args("--unused program.js"),
  file("program.js", [
    "fact(p(1))",
    "query(p(X))",
    "implied_by(r(_), z(_))",
  ]),
  stdout([
    "unused(line(3), implied_by(r(_0), z(_1)))",
  ]),
])

// 3.4 Statements.
conformance('fact states one fact per argument, numbered in order', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--proof program.js'),
  file('program.js', [
    'fact(p(1), p(2))',
    'implies(p(X), q(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
    'q(2)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(q(1), clause(3), {X: 1}, [p(1)])',
    'step(q(2), clause(3), {X: 2}, [p(2)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(q(A), [q(1), q(2)])',
    'called(q(A), [q(1), q(2)])',
  ]),
])

conformance('a forward rule may conclude several heads joined with &', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--proof program.js'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), [a(X), b(X)])',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'a(1)',
    'b(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(a(1), clause(2), {X: 1}, [p(1)])',
    'step(b(1), clause(2), {X: 1}, [p(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(a(A), [a(1)])',
    'derived(b(A), [b(1)])',
    'called(a(A), [a(1)])',
    'called(b(B), [b(1)])',
  ]),
])

conformance('a fact is a clause without a body', [
  spec('LS-SPEC.3.4, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    'fact(p(1), r(2))',
    'implies(r(X), p(X))',
    'implies(p(X), q(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'p(2)',
    'q(2)',
    'q(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(p(2), clause(3), {X: 2}, [r(2)])',
    'step(q(2), clause(4), {X: 2}, [p(2)])',
    'step(q(1), clause(4), {X: 1}, [p(1)])',
    'step(p(1), clause(1), {}, [])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(p(A), [p(2)])',
    'derived(q(A), [q(2), q(1)])',
    'called(p(A), [p(2), p(1)])',
    'called(q(B), [q(2), q(1)])',
  ]),
])

conformance('a body conjunction is split into its goals', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'implied_by(r(X), [p(X), q(X)])',
    'implies(r(X), s(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
    's(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'step(s(1), clause(4), {X: 1}, [r(1)])',
    'step(r(1), clause(3), {X: 1}, [p(1), q(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(q(A), [q(1)])',
    'derived(s(A), [s(1)])',
    'called(q(A), [q(1)])',
    'called(s(B), [s(1)])',
    'called(r(C), [r(1)])',
    'called(q(1), [q(1)])',
  ]),
])

conformance('query publishes each instance of its body', [
  spec('LS-SPEC.3.4'),
  file('program.js', [
    'fact(p(1), p(2), q(2))',
    'query(p(X), q(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'and(p(2), q(2))',
  ]),
])

conformance('contradiction stops with exit code 65', [
  spec('LS-SPEC.3.4, LS-SPEC.8.5'),
  exit(65),
  file('program.js', [
    "fact(account('bob', -5))",
    'contradiction(account(Owner, Balance), lt(Balance, 0))',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "'false'",
  ]),
])

conformance('facts_from states every expression of a document as a fact', [
  spec('LS-SPEC.3.4, LS-SPEC.9.1'),
  file('program.js', [
    "facts_from('data.js')",
    "query(edge('a', X))",
  ]),
  file('data.js', [
    "edge('a', 'b')",
    "edge('b', 'c')",
    '',
    "edge('a', [1, 2.5, -3])",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "edge('a', 'b')",
    "edge('a', [1, 2.5, -3])",
  ]),
])

conformance('facts_from reads text too', [
  spec('LS-SPEC.3.4'),
  file('program.js', [
    "facts_from({text: 'score(\\'ann\\', 3)\\nscore(\\'bob\\', 5)\\n'})",
    'query(score(Who, S), gt(S, 4))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "and(score('bob', 5), gt(5, 4))",
  ]),
])

conformance('a head of step/4 is reserved', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "fact(struct('step', 1, 2, 3, 4))",
  ]),
  stdout([]),
])

conformance('a head of derived/2 is reserved', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "fact(struct('derived', 1, 2))",
  ]),
  stdout([]),
])

conformance('a head of called/2 is reserved', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "fact(struct('called', 1, 2))",
  ]),
  stdout([]),
])

conformance('a primitive cannot be a head', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'fact(unify(1, 1))',
  ]),
  stdout([]),
])

conformance('a control cannot be a head', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "implied_by(call('a'), 'true')",
  ]),
  stdout([]),
])

conformance('true and false are not the conclusion of a backward rule', [
  spec('LS-SPEC.3.4'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "implied_by('true', p(1))",
  ]),
  stdout([]),
])

conformance('implies cannot conclude true or false: query and contradiction do', [
  spec('LS-SPEC.3.4'),
  exit(1),
  stderr(prefix("eyemind: line 2: implies() cannot conclude 'true' or 'false'")),
  file('program.js', [
    'fact(p(1))',
    "implies(p(X), [q(X), 'false'])",
  ]),
  stdout([]),
])

conformance('query and contradiction need a goal', [
  spec('LS-SPEC.3.4'),
  exit(1),
  stderr(prefix('eyemind: line 1: query() needs at least one goal')),
  file('program.js', [
    'query()',
  ]),
  stdout([]),
])

conformance('a number cannot be a head', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'clause(42)',
  ]),
  stdout([]),
])

conformance('an empty array is not a goal', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'implied_by(p, [])',
  ]),
  stdout([]),
])

conformance('a number is not a goal', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'implied_by(p, 1)',
  ]),
  stdout([]),
])

conformance('a forward rule needs a premise', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'implies(p(1))',
  ]),
  stdout([]),
])

conformance('a helper-returned rule value can be reused without a standalone rule', [
  spec('LS-SPEC.3.4, LS-SPEC.6.2'),
  file('program.js', [
    "fact(dog('a'))",
    'function rule() { return implies(dog(Y), tagged(Y)) }',
    'const template = rule()',
    'implies(cat(X), template)',
    'implies(tame(X), template)',
    'query(tagged(Y))',
  ]),
  stdout([
    '// No answers: no query() instance holds.',
  ]),
])

conformance('an unembedded rule return value still states its clause', [
  spec('LS-SPEC.3.4, LS-SPEC.6.2'),
  file('program.js', [
    "fact(p('a'))",
    'const direct = implies(p(X), q(X))',
    'const backward = implied_by(r(X), q(X))',
    'query(r(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "r('a')",
  ]),
])

conformance("implies rejects 1 statement arguments", [
  spec("LS-SPEC.3.4"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implies(p)",
  ]),
  stdout([
  ]),
])

conformance("implies rejects 3 statement arguments", [
  spec("LS-SPEC.3.4"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implies(p, q, r)",
  ]),
  stdout([
  ]),
])

conformance("implied_by rejects 1 statement arguments", [
  spec("LS-SPEC.3.4"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implied_by(p)",
  ]),
  stdout([
  ]),
])

conformance("implied_by rejects 3 statement arguments", [
  spec("LS-SPEC.3.4"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implied_by(p, q, r)",
  ]),
  stdout([
  ]),
])

conformance("fact with no arguments states no clauses", [
  spec("LS-SPEC.3.4, LS-SPEC.3.5"),
  stderr('empty'),
  file('program.js', [
    "fact()",
  ]),
  stdout([
    "// No conclusions: the program derives no facts.",
  ]),
])

conformance('contradiction needs a goal', [
  spec('LS-SPEC.3.4'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'contradiction()',
  ]),
  stdout([]),
])

conformance('contradiction with several goals is one conjunction', [
  spec('LS-SPEC.3.4'),
  file('program.js', [
    'fact(p(1), q(2))',
    'contradiction(p(X), q(X))',
  ]),
  stdout([
    '// No conclusions: the program derives no facts.',
  ]),
])

conformance('contradiction accepts an array as one conjunction', [
  spec('LS-SPEC.3.4, LS-SPEC.8.5'),
  exit(65),
  file('program.js', [
    'fact(p(1), q(1))',
    'contradiction([p(X), q(X)])',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "'false'",
  ]),
])

conformance('implies rejects an empty array of premises', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implies([], p)',
  ]),
  stdout([]),
])

conformance('implies rejects an empty array of heads', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implies(p, [])',
  ]),
  stdout([]),
])

conformance("implies cannot conclude 'true'", [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implies(p, 'true')",
  ]),
  stdout([]),
])

conformance('facts_from reads bare names as variables', [
  spec('LS-SPEC.3.4, LS-SPEC.9.1'),
  args("program.js --goal 'likes(X, Y)'"),
  file('program.js', [
    "facts_from({text: 'likes(alice, bob)'})",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'likes(A, B)',
  ]),
])

conformance('facts_from rejects an operator rather than evaluating it', [
  spec('LS-SPEC.3.4, LS-SPEC.9.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "facts_from({text: 'p(1 + 2)'})",
  ]),
  stdout([]),
])

conformance('facts_from with empty text states nothing', [
  spec('LS-SPEC.3.4'),
  file('program.js', [
    "facts_from({text: ''})",
  ]),
  stdout([
    '// No conclusions: the program derives no facts.',
  ]),
])

conformance('facts_from of a missing file is an error', [
  spec('LS-SPEC.3.4'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "facts_from('missing.js')",
  ]),
  stdout([]),
])

conformance('facts_from reads an object literal as a list of pairs', [
  spec('LS-SPEC.3.4, LS-SPEC.9.1'),
  args("program.js --goal 'p(L)'"),
  file('program.js', [
    "facts_from({text: 'p({a: 1, \"b c\": [2]})'})",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p([struct('=', 'a', 1), struct('=', 'b c', [2])])",
  ]),
])

conformance('facts read by facts_from are numbered where the call stands', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5, LS-SPEC.8.2'),
  file('program.js', [
    'fact(a(1))',
    "facts_from({text: 'b(1)\\nb(2)'})",
    'implies(a(X), w(X, V))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "w(1, skolem(4, 'V', [1]))",
  ]),
])

conformance('a tabled statement states no clause and takes no number', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--proof program.js'),
  file('program.js', [
    "tabled('p', 1)",
    'fact(q(1))',
    'implied_by(p(X), q(X))',
    'query(p(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(p(1), clause(2), {X: 1}, [q(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'called(p(A), [p(1)])',
  ]),
])

conformance('a tabled statement without an arity is rejected', [
  spec('LS-SPEC.3.4'),
  exit(1),
  file('program.js', ["tabled('p')"]),
  stdout([]),
  stderr('nonempty'),
])

conformance('a tabled statement with a negative arity is rejected', [
  spec('LS-SPEC.3.4'),
  exit(1),
  file('program.js', ["tabled('p', -1)"]),
  stdout([]),
  stderr('nonempty'),
])

conformance('a control cannot be tabled', [
  spec('LS-SPEC.3.4'),
  exit(1),
  file('program.js', ["tabled('not', 1)"]),
  stdout([]),
  stderr('nonempty'),
])

conformance('a restricted rule cannot conclude true', [
  spec('LS-SPEC.3.4'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'fact(p(1))',
    "restricted(p(X), 'true')",
  ]),
])

conformance('facts stated by facts_from record the line of the call', [
  spec('LS-SPEC.3.4, README.unused-clauses'),
  args('--unused program.js'),
  file('program.js', [
    'fact(p(1))',
    "facts_from({text: 'q(1)\\nq(2)\\n'})",
    'implies(p(X), r(X))',
  ]),
  stdout([
    'unused(line(2), fact(q(1)))',
    'unused(line(2), fact(q(2)))',
  ]),
])

// 3.5 Clause constraints and numbering.
conformance('clause/2 is an ordinary relation', [
  spec('LS-SPEC.3.5'),
  file('program.js', [
    'fact(clause(1, 2))',
    'query(clause(X, Y))',
  ]),
  stdout([
    '// …',
    'clause(1, 2)',
  ]),
])

conformance("an open body list is not a conjunction", [
  spec("LS-SPEC.3.5, LS-SPEC.4.1"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implied_by(p, [q, ...T])",
  ]),
  stdout([
  ]),
])

conformance('a query takes a clause number', [
  spec('LS-SPEC.3.5, LS-SPEC.8.2'),
  file('program.js', [
    'fact(p(1))',
    'query(w(X, Y))',
    'implies(p(X), w(X, V))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "w(1, skolem(3, 'V', [1]))",
  ]),
])

conformance('an embedded rule call takes no clause number', [
  spec('LS-SPEC.3.5, LS-SPEC.6.2, LS-SPEC.8.2'),
  file('program.js', [
    'implies(p(X), implies(q(Y), r(Y)))',
    'fact(q(2))',
    'implies(q(X), w(X, V))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "w(2, skolem(3, 'V', [2]))",
  ]),
])

conformance('a clause records the line where its statement call begins', [
  spec('LS-SPEC.3.5, README.unused-clauses'),
  args('--unused program.js'),
  file('program.js', [
    'fact(p(1))',
    '',
    'fact(',
    '  q(2),',
    '  r(3)',
    ')',
  ]),
  stdout([
    'unused(line(1), fact(p(1)))',
    'unused(line(3), fact(q(2)))',
    'unused(line(3), fact(r(3)))',
  ]),
])

conformance('facts read by facts_from record the line of the call', [
  spec('LS-SPEC.3.5, README.unused-clauses'),
  args('--unused program.js'),
  file('program.js', [
    '// data',
    "facts_from({text: 'p(1)\\n\\np(2)'})",
  ]),
  stdout([
    'unused(line(2), fact(p(1)))',
    'unused(line(2), fact(p(2)))',
  ]),
])

conformance('a variable cannot be a head', [
  spec('LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implied_by(X, p(X))',
  ]),
  stdout([]),
])

conformance('the primitive fail cannot be a head', [
  spec('LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(fail)',
  ]),
  stdout([]),
])

conformance('the control or cannot be a head', [
  spec('LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implied_by(or(p, q), r)',
  ]),
  stdout([]),
])

conformance('implies cannot conclude a primitive', [
  spec('LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), unify(X, 1))',
  ]),
  stdout([]),
])

conformance('step and clause of other arities are ordinary predicates', [
  spec('LS-SPEC.3.5'),
  args("program.js --goal 'step(A, B, C)' --goal 'clause(X)'"),
  file('program.js', [
    "fact(struct('step', 1, 2, 3), struct('clause', 1))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'step(1, 2, 3)',
    'clause(1)',
  ]),
])

conformance('activated of another arity is an ordinary predicate', [
  spec('LS-SPEC.3.5'),
  args("program.js --goal 'activated(X)'"),
  file('program.js', [
    'fact(activated(1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'activated(1)',
  ]),
])

conformance('an improper list is not a goal', [
  spec('LS-SPEC.3.5, LS-SPEC.4.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "implied_by(p, struct('.', q, 'r'))",
  ]),
  stdout([]),
])

conformance('an empty array inside not is not a goal', [
  spec('LS-SPEC.3.5, LS-SPEC.4.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'query(not([]))',
  ]),
  stdout([]),
])

conformance('nested conjunction arrays in a body are flattened', [
  spec('LS-SPEC.3.5, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    'fact(p(1), q(1), s(1))',
    'implies([[p(X), q(X)], s(X)], r(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'r(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(r(1), clause(4), {X: 1}, [p(1), q(1), s(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(r(A), [r(1)])',
    'called(r(A), [r(1)])',
  ]),
])

conformance('a list cannot be the head of a backward rule', [
  spec('LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implied_by([p, q], r)',
  ]),
  stdout([
  ]),
])

conformance('a list cannot be a fact', [
  spec('LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact([1])',
  ]),
  stdout([
  ]),
])

conformance('the empty list cannot be a fact', [
  spec('LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact([])',
  ]),
  stdout([
  ]),
])

conformance('a list cannot be a forward head conjunct', [
  spec('LS-SPEC.3.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(a)',
    'implies(a, [b, [1]])',
  ]),
  stdout([
  ]),
])

conformance("each unused argument of a multi-argument fact is reported on its line", [
  spec("LS-SPEC.3.5, README.unused-clauses"),
  args("--unused program.js"),
  file("program.js", [
    "fact(p(1), p(2), p(3))",
    "query(p(1))",
  ]),
  stdout([
    "unused(line(1), fact(p(2)))",
    "unused(line(1), fact(p(3)))",
  ]),
])

conformance("a clause stated over several lines is reported with the line its call begins on", [
  spec("LS-SPEC.3.5, README.unused-clauses"),
  args("--unused program.js"),
  file("program.js", [
    "fact(p(1))",
    "implied_by(",
    "  never(X),",
    "  q(X),",
    ")",
    "query(p(X))",
  ]),
  stdout([
    "unused(line(2), implied_by(never(X), q(X)))",
  ]),
])

conformance("unused clauses are displayed in normalized statement form", [
  spec("LS-SPEC.3.5, README.unused-clauses"),
  args("--unused program.js"),
  file("program.js", [
    "fact(p(1))",
    "query(p(X))",
    "query(z(X), w(X))",
    "implies(z(X), [a(X), b(X)])",
    "implied_by(w(X), [z(X), z(X)])",
  ]),
  stdout([
    "unused(line(3), query(z(X), w(X)))",
    "unused(line(4), implies(z(X), [a(X), b(X)]))",
    "unused(line(5), implied_by(w(X), [z(X), z(X)]))",
  ]),
])
