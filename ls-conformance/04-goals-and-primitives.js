// LS-SPEC 4. Goals and Primitives. Goal syntax, every control and every primitive, with their binding requirements and errors.

// 4.1 Goal syntax.
conformance('an external goal rejects []', [
  spec('LS-SPEC.4.1, LS-SPEC.8.4'),
  args('--to eyemind --goal "[]"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('an external goal rejects [p(1), ...T]', [
  spec('LS-SPEC.4.1, LS-SPEC.8.4'),
  args('--to eyemind --goal "[p(1), ...T]"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('an external goal rejects [p(1), ...7]', [
  spec('LS-SPEC.4.1, LS-SPEC.8.4'),
  args('--to eyemind --goal "[p(1), ...7]"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('an external goal rejects 7', [
  spec('LS-SPEC.4.1, LS-SPEC.8.4'),
  args('--to eyemind --goal 7'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('a nested array goal is a nested conjunction', [
  spec('LS-SPEC.4.1, LS-SPEC.9.3'),
  args('--to eyemind program.jsonld --goal "[[p(X), q(X)], r(X)]"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "r", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(p(2), q(2), r(2))',
  ]),
])

conformance('an array argument of not is a conjunction', [
  spec('LS-SPEC.4.1'),
  args('--to eyemind program.jsonld --goal "s()" --goal "t()"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "not", "args": [{"list": [{"call": "p", "args": [1]}, {"call": "q", "args": [1]}]}]}], "then": {"call": "s"}},',
    '  {"@type": "BackwardRule", "and": [{"call": "not", "args": [{"list": [{"call": "p", "args": [1]}]}]}], "then": {"call": "t"}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "'s'",
  ]),
])

conformance('each array argument of or is a conjunction', [
  spec('LS-SPEC.4.1'),
  args('--to eyemind program.jsonld --goal "s(X)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "r", "args": [2]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "or", "args": [{"list": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}, {"list": [{"call": "r", "args": [{"@id": "var:X"}]}]}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    's(1)',
    's(2)',
  ]),
])

conformance('an array argument of call or once is a conjunction', [
  spec('LS-SPEC.4.1'),
  args('--to eyemind program.jsonld --goal "c(X)" --goal "o(X)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "call", "args": [{"list": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "once", "args": [{"list": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "gt", "args": [{"@id": "var:X"}, 0]}]}]}], "then": {"call": "o", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'c(2)',
    'o(1)',
  ]),
])

conformance('an array as the second argument of findall is a conjunction', [
  spec('LS-SPEC.4.1'),
  args('--to eyemind program.jsonld --goal "big(L)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [3]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"list": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "gt", "args": [{"@id": "var:X"}, 1]}]}, {"@id": "var:L"}]}], "then": {"call": "big", "args": [{"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'big([2, 3])',
  ]),
])

conformance('in goal text an array as the goal of findall is a conjunction', [
  spec('LS-SPEC.4.1, README.command-line'),
  args('--to eyemind program.jsonld --goal "findall(X, [p(X), gt(X, 1)], L)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [3]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, and(p(A), gt(A, 1)), [2, 3])',
  ]),
])

conformance('an array inside an ordinary argument is list data', [
  spec('LS-SPEC.4.1'),
  args('--to eyemind program.jsonld --goal "p(L)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"list": [{"call": "q", "args": [1]}, {"call": "r", "args": [2]}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p([q(1), r(2)])',
  ]),
])

conformance('error: a number as a rule body is not a goal', [
  spec('LS-SPEC.4.1, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [5], "then": {"call": "s"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('error: an empty array as a rule body is not a goal', [
  spec('LS-SPEC.4.1, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"list": []}], "then": {"call": "s"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('error: an open list as a rule body is not a goal', [
  spec('LS-SPEC.4.1, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"list": [{"call": "p", "args": [1]}], "tail": {"@id": "var:T"}}], "then": {"call": "s"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('error: an improper list as a rule body is not a goal', [
  spec('LS-SPEC.4.1, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"list": [{"call": "p", "args": [1]}], "tail": 7}], "then": {"call": "s"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('error: a number as a query is not a goal', [
  spec('LS-SPEC.4.1, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [1], "then": 1}',
    ']}',
  ]),
  stdout([]),
])

conformance('a variable goal is solved as the term bound to it', [
  spec('LS-SPEC.4.1'),
  args('--to eyemind program.jsonld --goal "[unify(G, p(X)), G]"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(unify(p(1), p(1)), p(1))',
  ]),
])

conformance('a variable body of a backward rule calls what its head binds', [
  spec('LS-SPEC.4.1, LS-SPEC.6.1'),
  args('--to eyemind program.jsonld --goal "run(p(X))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "BackwardRule", "and": [{"@id": "var:G"}], "then": {"call": "run", "args": [{"@id": "var:G"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'run(p(1))',
    'run(p(2))',
  ]),
])

conformance('a goal with a defined name but another arity has no solution', [
  spec('LS-SPEC.4.1'),
  args('--to eyemind program.jsonld --goal "p(X, Y)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('and as an arithmetic term inside is is bitwise, as a goal a conjunction', [
  spec('LS-SPEC.4.1, LS-SPEC.5.2'),
  args('--to eyemind --goal "and(is(X, and(6, 3)), gt(X, 1))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(is(2, and(6, 3)), gt(2, 1))',
  ]),
])

conformance('not as an arithmetic term is bitwise inversion inside a negation', [
  spec('LS-SPEC.4.1, LS-SPEC.4.2, LS-SPEC.5.2'),
  args('--to eyemind --goal "not(is(0, not(0)))" --goal "not(is(-1, not(0)))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(is(0, not(0)))',
  ]),
])

conformance('in goal text not with two arguments is an ordinary compound', [
  spec('LS-SPEC.4.1, LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "not(p(2), p(3))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('in goal text call with two arguments is an ordinary compound', [
  spec('LS-SPEC.4.1, LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "call(p(X), p(X))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a primitive name used with another arity has no solution', [
  spec('LS-SPEC.4.1, LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_length(\'abc\')" --goal "unify(1)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a one-element goal array is its goal', [
  spec('LS-SPEC.4.1'),
  args('--to eyemind --goal "[unify(X, 1)]"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(1, 1)',
  ]),
])

conformance('an array in a control argument of goal text is answered as an and chain', [
  spec('LS-SPEC.4.1'),
  args('--to eyemind --goal "once([p(X), p(Y)])" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'once(and(p(1), p(1)))',
  ]),
])

conformance('a goal variable bound to a number is an error', [
  spec('LS-SPEC.4.1'),
  args('--to eyemind --goal "[unify(G, 1), call(G)]"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('an unbound goal variable is an error', [
  spec('LS-SPEC.4.1'),
  args('--to eyemind --goal "call(G)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('a list bound to a goal variable at run time is not a conjunction', [
  spec('LS-SPEC.4.1'),
  args('--to eyemind --goal "[unify(G, [p(X)]), call(G)]" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a variable used as a goal has the call table of the goal it is bound to', [
  spec('LS-SPEC.4.1, LS-SPEC.10.3'),
  args('--to eyemind --proof --goal "run(p(X))" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"@id": "var:G"}], "then": {"call": "run", "args": [{"@id": "var:G"}]}}',
    ']}',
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
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a"}},',
    '  {"@type": "Rule", "and": ["a"], "then": {"call": "b"}},',
    '  {"@type": "BackwardRule", "and": [{"call": "and", "args": ["a", "b"]}], "then": {"call": "r"}},',
    '  {"@type": "Rule", "and": ["r"], "then": {"call": "s"}}',
    ']}',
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

conformance('an array goal asks a conjunction', [
  spec('LS-SPEC.4.1, README.command-line'),
  args('--to eyemind program.jsonld --goal "[p(X), q(X)]"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "and(p(2), q(2))",
  ]),
])

// 4.2 Controls.
conformance('conjunction solves left to right', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "[p(X), q(X)]"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(p(2), q(2))',
  ]),
])

conformance('disjunction gives the solutions of the left side first', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "or(b(X), a(X))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "b", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'or(b(2), a(2))',
    'or(b(1), a(1))',
  ]),
])

conformance('negation succeeds when its goal has no solution', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "not(p(2))" --goal "not(p(1))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(p(2))',
  ]),
])

conformance('negation needs its named variables bound', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "not(p(X))"'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a variable a negation\'s clause binds nowhere else must still be anonymous', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": ["a", 1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('in goal text, _ in a negation stands for any value', [
  spec('LS-SPEC.4.2, LS-SPEC.9.1'),
  args('--to eyemind program.jsonld --goal "not(q(\'b\', VAR____23_0))" --goal "not(q(\'a\', VAR____23_0))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "q", "args": ["a", 1]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "not(q('b', A))",
  ]),
])

conformance('a negation with anonymous variables is a use that keeps them', [
  spec('LS-SPEC.4.2, LS-SPEC.10.2'),
  args('--to eyemind --proof'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["b"]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": ["a", 1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:_"}]}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}}',
    ']}',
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

conformance('in goal text not_ is an ordinary compound', [
  spec('LS-SPEC.4.2, LS-SPEC.9.1'),
  args('--to eyemind program.jsonld --goal "not_(p(2))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('negation of an undefined predicate succeeds', [
  spec('LS-SPEC.4.2, LS-SPEC.4.3'),
  args('--to eyemind --goal "not(missing(1))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(missing(1))',
  ]),
])

conformance('call solves its goal', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "call(p(X))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'call(p(1))',
    'call(p(2))',
  ]),
])

conformance('call solves a variable bound to a goal', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "[unify(G, p(X)), call(G)]"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(unify(p(1), p(1)), call(p(1)))',
  ]),
])

conformance('once keeps the first solution only', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "once(p(X))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'once(p(1))',
  ]),
])

conformance('once commits inside a rule', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "first(X)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "once", "args": [{"call": "p", "args": [{"@id": "var:X"}]}]}], "then": {"call": "first", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'first(1)',
  ]),
])

conformance('findall collects every solution in order', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "findall(X, p(X), L)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [3]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, p(A), [3, 1, 2])',
  ]),
])

conformance('findall_sorted keeps the search order of items equal up to variables', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "findall_sorted(T, s(T, _), L)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "s", "args": [{"call": "f", "args": [{"@id": "var:A"}]}, "x"]}},',
    '  {"@type": "Fact", "then": {"call": "s", "args": [{"call": "f", "args": [{"@id": "var:B"}, "z"]}, "y"]}},',
    '  {"@type": "Fact", "then": {"call": "s", "args": [{"call": "f", "args": [{"@id": "var:C"}]}, "w"]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "findall_sorted(A, s(A, B), [f(C), f(D), f(E, 'z')])",
  ]),
])

conformance('findall collects the empty list when nothing holds', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind --goal "findall(X, missing(X), L)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, missing(A), [])',
  ]),
])

conformance('findall renames each collected instance apart', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "\'distinct\'"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "item", "args": [{"call": "f", "args": [{"@id": "var:_"}]}]}},',
    '  {"@type": "Fact", "then": {"call": "item", "args": [{"call": "f", "args": [{"@id": "var:_"}]}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "findall", "args": [{"@id": "var:T"}, {"call": "item", "args": [{"@id": "var:T"}]}, {"list": [{"@id": "var:A"}, {"@id": "var:B"}]}]}, {"call": "not_identical", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}], "then": {"call": "distinct"}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "'distinct'",
  ]),
])

conformance('findall fails when its result does not unify', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "findall(X, p(X), [1])"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('once preserves the alternatives of its caller', [
  spec('LS-SPEC.4.2, LS-SPEC.7.5'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [3]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [4]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "once", "args": [{"call": "q", "args": [{"@id": "var:Y"}]}]}], "then": {"call": "and", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "once", "args": [{"call": "q", "args": [{"@id": "var:Y"}]}]}]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "and(p(1), once(q(3)))",
    "and(p(2), once(q(3)))",
  ]),
])

conformance('findall preserves repeated derivations', [
  spec('LS-SPEC.4.2, LS-SPEC.7.4'),
  args('--to eyemind --goal "findall(X, p(X), L)" program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "findall(A, p(A), [1, 1])",
  ]),
])

conformance('findall does not bind a collection-local variable outside the collection', [
  spec('LS-SPEC.4.2, LS-SPEC.7.2'),
  args('--to eyemind --goal "[findall(X, p(X), L), is_var(X)]" program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "and(findall(A, p(A), [1, 2]), is_var(A))",
  ]),
])

conformance('in goal text and with three arguments is a left-associated conjunction', [
  spec('LS-SPEC.4.2, LS-SPEC.9.1'),
  args('--to eyemind program.jsonld --goal "and(p(X), q(X), r(X))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "r", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(p(2), q(2), r(2))',
  ]),
])

conformance('in goal text or with three arguments is a left-associated disjunction', [
  spec('LS-SPEC.4.2, LS-SPEC.9.1'),
  args('--to eyemind program.jsonld --goal "or(r(X), q(X), p(X))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "r", "args": [3]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'or(r(3), q(3), p(3))',
    'or(r(2), q(2), p(2))',
    'or(r(1), q(1), p(1))',
  ]),
])

conformance('a double negation succeeds when its goal holds', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "not(not(p(1)))" --goal "not(not(p(2)))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(not(p(1)))',
  ]),
])

conformance('a negation sees the bindings of earlier conjuncts', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "[q(X), not(p(X))]"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(q(2), not(p(2)))',
  ]),
])

conformance('a backward negation is decided once its caller binds the variable', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "s(1)" --goal "s(2)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "not", "args": [{"call": "p", "args": [{"@id": "var:X"}]}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    's(2)',
  ]),
])

conformance('error: a backward negation reached with an unbound named variable', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "s(Y)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "not", "args": [{"call": "p", "args": [{"@id": "var:X"}]}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a negation of a disjunction fails when either side holds', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "not(or(p(1), p(2)))" --goal "not(or(p(1), p(3)))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(or(p(1), p(3)))',
  ]),
])

conformance('a negation of a primitive', [
  spec('LS-SPEC.4.2, LS-SPEC.4.3'),
  args('--to eyemind --goal "not(eq(1, 2))" --goal "not(lt(1, 2))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(eq(1, 2))',
  ]),
])

conformance('once of a goal without solutions fails', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "once(p(2))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('once of a disjunction keeps the first solution of its left side', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "once(or(q(X), p(X)))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [3]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'once(or(q(2), p(2)))',
  ]),
])

conformance('a disjunction whose left side fails gives the solutions of its right side', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "or(missing(X), p(X))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'or(missing(1), p(1))',
  ]),
])

conformance('findall collects instances of a compound template', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "findall(f(Y, X), e(X, Y), L)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "e", "args": [1, "a"]}},',
    '  {"@type": "Fact", "then": {"call": "e", "args": [2, "b"]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "findall(f(A, B), e(B, A), [f('a', 1), f('b', 2)])",
  ]),
])

conformance('findall renames apart a template variable its goal leaves unbound', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "findall(Z, p(X), L)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, p(B), [C, D])',
  ]),
])

conformance('findall unifies a partly bound result list', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "findall(X, p(X), [1, Y])"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, p(A), [1, 2])',
  ]),
])

conformance('findall of a findall collects one list', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "findall(L, findall(X, p(X), L), M)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, findall(B, p(B), A), [[1, 2]])',
  ]),
])

conformance('findall in a forward rule collects the facts of a lower stratum', [
  spec('LS-SPEC.4.2, LS-SPEC.6.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Rule", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "p", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}], "then": {"call": "all", "args": [{"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'all([1, 2])',
  ]),
])

conformance('in goal text and and or with three arguments chain as bitwise operations', [
  spec('LS-SPEC.4.2, LS-SPEC.5.2, LS-SPEC.9.3'),
  args('--to eyemind --goal "is(X, and(7, 6, 4))" --goal "is(Y, or(1, 2, 4))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is(4, and(7, 6, 4))',
    'is(7, or(1, 2, 4))',
  ]),
])

conformance('error: an arithmetic error inside a negation is not a failure', [
  spec('LS-SPEC.4.2, LS-SPEC.5.4'),
  args('--to eyemind --goal "not(eq(div(1, 0), 1))"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('once in a generator chooses before a backward caller supplies bindings', [
  spec('LS-SPEC.4.2, LS-SPEC.6.2, LS-SPEC.7.5'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "once", "args": [{"call": "seed", "args": [{"@id": "var:X"}]}]}], "then": {"call": "implied_by", "args": [{"call": "selected", "args": [{"@id": "var:X"}]}, "true"]}},',
    '  {"@type": "Query", "and": [{"call": "selected", "args": ["b"]}], "then": {"call": "selected", "args": ["b"]}}',
    ']}',
  ]),
  stdout([
    "// No answers: no query() instance holds.",
  ]),
])

conformance('collection and absence observe every instance derived by an earlier once choice', [
  spec('LS-SPEC.4.2, LS-SPEC.6.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "once", "args": [{"call": "seed", "args": [{"@id": "var:X"}]}]}], "then": {"call": "implied_by", "args": [{"call": "selected", "args": [{"@id": "var:X"}]}, "true"]}},',
    '  {"@type": "Rule", "and": ["true"], "then": {"call": "seed", "args": ["c"]}},',
    '  {"@type": "Query", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "selected", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}], "then": {"call": "findall", "args": [{"@id": "var:X"}, {"call": "selected", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}},',
    '  {"@type": "Query", "and": [{"call": "not", "args": [{"call": "selected", "args": ["b"]}]}], "then": {"call": "not", "args": [{"call": "selected", "args": ["b"]}]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "findall(A, selected(A), ['a', 'c'])",
    "not(selected('b'))",
  ]),
])

conformance('collection suppresses duplicate forward conclusions from distinct captures', [
  spec('LS-SPEC.4.2, LS-SPEC.6.2, LS-SPEC.8.1'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "seed", "args": [{"@id": "var:X"}]}], "then": {"call": "implies", "args": [{"call": "seed", "args": [{"@id": "var:X"}]}, {"call": "item", "args": ["yes"]}]}},',
    '  {"@type": "Query", "and": [{"call": "findall", "args": [{"@id": "var:Y"}, {"call": "item", "args": [{"@id": "var:Y"}]}, {"@id": "var:L"}]}], "then": {"call": "findall", "args": [{"@id": "var:Y"}, {"call": "item", "args": [{"@id": "var:Y"}]}, {"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "findall(A, item(A), ['yes'])",
  ]),
])

conformance('collection preserves backward derivations from distinct captures', [
  spec('LS-SPEC.4.2, LS-SPEC.6.2, LS-SPEC.8.1'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "seed", "args": [{"@id": "var:X"}]}], "then": {"call": "implied_by", "args": [{"call": "item", "args": ["yes"]}, {"call": "seed", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Query", "and": [{"call": "findall", "args": [{"@id": "var:Y"}, {"call": "item", "args": [{"@id": "var:Y"}]}, {"@id": "var:L"}]}], "then": {"call": "findall", "args": [{"@id": "var:Y"}, {"call": "item", "args": [{"@id": "var:Y"}]}, {"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "findall(A, item(A), ['yes', 'yes'])",
  ]),
])

conformance('a collection keeps existential witnesses of different captured contexts distinct', [
  spec('LS-SPEC.4.2, LS-SPEC.6.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "implies", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "witness", "args": [{"@id": "var:Y"}]}]}},',
    '  {"@type": "Query", "and": [{"call": "findall", "args": [{"@id": "var:Y"}, {"call": "witness", "args": [{"@id": "var:Y"}]}, {"@id": "var:L"}]}], "then": {"call": "findall", "args": [{"@id": "var:Y"}, {"call": "witness", "args": [{"@id": "var:Y"}]}, {"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "findall(A, witness(A), [skolem(5, 'Y', [['a']]), skolem(5, 'Y', [['b']])])",
  ]),
])

conformance('an outer witness stays shared through a collection over forward instances', [
  spec('LS-SPEC.4.2, LS-SPEC.6.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "item", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "item", "args": [2]}},',
    '  {"@type": "Rule", "and": [{"call": "seed", "args": [{"@id": "var:X"}]}], "then": [{"call": "created", "args": [{"@id": "var:X"}, {"@id": "var:W"}]}, {"call": "implies", "args": [{"call": "item", "args": [{"@id": "var:Y"}]}, {"call": "linked", "args": [{"@id": "var:W"}, {"@id": "var:Y"}]}]}]},',
    '  {"@type": "Query", "and": [{"call": "created", "args": ["a", {"@id": "var:W"}]}, {"call": "findall", "args": [{"@id": "var:Y"}, {"call": "linked", "args": [{"@id": "var:W"}, {"@id": "var:Y"}]}, {"@id": "var:L"}]}], "then": {"call": "and", "args": [{"call": "created", "args": ["a", {"@id": "var:W"}]}, {"call": "findall", "args": [{"@id": "var:Y"}, {"call": "linked", "args": [{"@id": "var:W"}, {"@id": "var:Y"}]}, {"@id": "var:L"}]}]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "and(created('a', skolem(4, 'W', ['a'])), findall(A, linked(skolem(4, 'W', ['a']), A), [1, 2]))",
  ]),
])

conformance('an outer witness stays shared through a collection over backward instances', [
  spec('LS-SPEC.4.2, LS-SPEC.6.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "item", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "item", "args": [2]}},',
    '  {"@type": "Rule", "and": [{"call": "seed", "args": [{"@id": "var:X"}]}], "then": [{"call": "created", "args": [{"@id": "var:X"}, {"@id": "var:W"}]}, {"call": "implied_by", "args": [{"call": "linked", "args": [{"@id": "var:W"}, {"@id": "var:Y"}]}, {"call": "item", "args": [{"@id": "var:Y"}]}]}]},',
    '  {"@type": "Query", "and": [{"call": "created", "args": ["a", {"@id": "var:W"}]}, {"call": "findall", "args": [{"@id": "var:Y"}, {"call": "linked", "args": [{"@id": "var:W"}, {"@id": "var:Y"}]}, {"@id": "var:L"}]}], "then": {"call": "and", "args": [{"call": "created", "args": ["a", {"@id": "var:W"}]}, {"call": "findall", "args": [{"@id": "var:Y"}, {"call": "linked", "args": [{"@id": "var:W"}, {"@id": "var:Y"}]}, {"@id": "var:L"}]}]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "and(created('a', skolem(4, 'W', ['a'])), findall(A, linked(skolem(4, 'W', ['a']), A), [1, 2]))",
  ]),
])

conformance('inactive forward and backward generators supply no collection members', [
  spec('LS-SPEC.4.2, LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "enabled", "args": ["off"]}], "then": [{"call": "implies", "args": [{"call": "seed", "args": [{"@id": "var:X"}]}, {"call": "f", "args": [{"@id": "var:X"}]}]}, {"call": "implied_by", "args": [{"call": "b", "args": [{"@id": "var:X"}]}, {"call": "seed", "args": [{"@id": "var:X"}]}]}]},',
    '  {"@type": "Query", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "f", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}, {"call": "findall", "args": [{"@id": "var:Y"}, {"call": "b", "args": [{"@id": "var:Y"}]}, {"@id": "var:M"}]}, {"call": "not", "args": [{"call": "f", "args": ["a"]}]}, {"call": "not", "args": [{"call": "b", "args": ["a"]}]}], "then": {"call": "and", "args": [{"call": "and", "args": [{"call": "and", "args": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "f", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}, {"call": "findall", "args": [{"@id": "var:Y"}, {"call": "b", "args": [{"@id": "var:Y"}]}, {"@id": "var:M"}]}]}, {"call": "not", "args": [{"call": "f", "args": ["a"]}]}]}, {"call": "not", "args": [{"call": "b", "args": ["a"]}]}]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "and(findall(A, f(A), []), findall(B, b(B), []), not(f('a')), not(b('a')))",
  ]),
])

conformance('a nested collection generator finishes before its backward instances are queried', [
  spec('LS-SPEC.4.2, LS-SPEC.6.1, LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["b"]}},',
    '  {"@type": "Rule", "and": ["true"], "then": {"call": "implies", "args": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "seed", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}, {"call": "implied_by", "args": [{"call": "batch", "args": [{"@id": "var:L"}]}, "true"]}]}},',
    '  {"@type": "Query", "and": [{"call": "batch", "args": [{"@id": "var:L"}]}], "then": {"call": "batch", "args": [{"@id": "var:L"}]}},',
    '  {"@type": "Query", "and": [{"call": "not", "args": [{"call": "batch", "args": [{"list": []}]}]}], "then": {"call": "not", "args": [{"call": "batch", "args": [{"list": []}]}]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "batch(['a', 'b'])",
    "not(batch([]))",
  ]),
])

conformance('a negated generator waits for its own lower dependencies before collecting its inner rules', [
  spec('LS-SPEC.4.2, LS-SPEC.6.1, LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "not", "args": [{"call": "present", "args": ["a"]}]}], "then": {"call": "implied_by", "args": [{"call": "item", "args": [{"@id": "var:X"}]}, {"call": "seed", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "seed", "args": [{"@id": "var:X"}]}], "then": {"call": "present", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "item", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}], "then": {"call": "findall", "args": [{"@id": "var:X"}, {"call": "item", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}},',
    '  {"@type": "Query", "and": [{"call": "not", "args": [{"call": "item", "args": ["a"]}]}], "then": {"call": "not", "args": [{"call": "item", "args": ["a"]}]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "findall(A, item(A), [])",
    "not(item('a'))",
  ]),
])

conformance('a named unbound variable in a negation is an error during forward reasoning', [
  spec('LS-SPEC.4.2, LS-SPEC.7.4'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "m", "args": [{"@id": "var:Y"}]}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('and with more than two arguments reads as a left chain of and/2', [
  spec('LS-SPEC.4.2, LS-SPEC.9.1'),
  args('--to eyemind --goal "functor(and(\'a\', \'b\', \'c\'), N, A)" --goal "arg(1, or(1, 2, 3, 4), X)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor(and('a', 'b', 'c'), 'and', 2)",
    'arg(1, or(1, 2, 3, 4), or(1, 2, 3))',
  ]),
])

conformance('not with two arguments in a document is a compound not/2', [
  spec('LS-SPEC.4.2, LS-SPEC.9.1'),
  args('--to eyemind --goal "functor(not(\'a\', \'b\'), N, A)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor(not('a', 'b'), 'not', 2)",
  ]),
])

conformance('a chain of disjunctions solved by its last side uses that side directly', [
  spec('LS-SPEC.4.2, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "or", "args": [{"call": "or", "args": [{"call": "q", "args": [{"@id": "var:X"}]}, {"call": "r", "args": [{"@id": "var:X"}]}]}, {"call": "b", "args": [{"@id": "var:X"}]}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
    ']}',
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
  args('--to eyemind --proof --goal "once(and(p(X), q(X)))" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [3]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [3]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'once(and(p(2), q(2)))',
  ]),
])

conformance('a negation with an anonymous variable keeps it in its claim', [
  spec('LS-SPEC.4.2, LS-SPEC.9.4, LS-SPEC.10.1'),
  args('--to eyemind --proof --goal "not(q(1, _))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(q(1, A))',
  ]),
])

conformance('a disjunction chain solved on its left has a step for each level', [
  spec('LS-SPEC.4.2, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "or", "args": [{"call": "or", "args": [{"call": "b", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}, {"call": "r", "args": [{"@id": "var:X"}]}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
    ']}',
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
  args('--to eyemind --goal "q(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "not", "args": [{"call": "p", "args": [{"@id": "var:X"}]}]}, {"call": "unify", "args": [{"@id": "var:X"}, "b"]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'q(\'b\')',
  ]),
])

conformance('when_ground waits until one of its terms is ground', [
  spec('LS-SPEC.4.2, LS-SPEC.8.1'),
  args('--to eyemind --goal "cost(I, T)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "price", "args": ["tea", 3]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "when_ground", "args": [{"list": [{"@id": "var:P"}]}, {"call": "is", "args": [{"@id": "var:T"}, {"call": "add", "args": [{"@id": "var:P"}, 1]}]}]}, {"call": "price", "args": [{"@id": "var:I"}, {"@id": "var:P"}]}], "then": {"call": "cost", "args": [{"@id": "var:I"}, {"@id": "var:T"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'cost(\'tea\', 4)',
  ]),
])

conformance('when_ground with a ground term runs where it is written', [
  spec('LS-SPEC.4.2, LS-SPEC.8.1'),
  args('--to eyemind --goal "w(X, Y)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "when_ground", "args": [{"list": [{"@id": "var:X"}, 1]}, {"call": "is_var", "args": [{"@id": "var:Y"}]}]}, {"call": "unify", "args": [{"@id": "var:Y"}, 2]}, {"call": "unify", "args": [{"@id": "var:X"}, 3]}], "then": {"call": "w", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'w(3, 2)',
  ]),
])

conformance('when_ground runs when nothing else in its body can run', [
  spec('LS-SPEC.4.2, LS-SPEC.8.1'),
  args('--to eyemind --goal "late(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "when_ground", "args": [{"list": [{"@id": "var:Y"}]}, {"list": [{"call": "is_var", "args": [{"@id": "var:Y"}]}, {"call": "unify", "args": [{"@id": "var:X"}, "ran"]}]}]}], "then": {"call": "late", "args": [{"@id": "var:X"}]}}',
    ']}',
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
  args('--check-proof proof.js --goal "q(X)" program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "not", "args": [{"call": "p", "args": [{"@id": "var:X"}]}]}, {"call": "unify", "args": [{"@id": "var:Y"}, "b"]}], "then": {"call": "q", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  file('proof.js', [
    "q('b')",
    "called(q(A), [q('b')])",
  ]),
])

conformance('a negation with an anonymous variable is answered from the facts', [
  spec('LS-SPEC.4.2, LS-SPEC.11.3'),
  args('--to eyemind --check-proof proof.js --goal "q(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "r", "args": ["a", 1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["b"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "r", "args": [{"@id": "var:X"}, {"@id": "var:_"}]}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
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

conformance('the anonymous variables of a negation stand for any value', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["b"]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": ["a", 1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:_"}]}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "s('b')",
  ]),
])

conformance('a variable named var:_ and digits is anonymous in a negation', [
  spec('LS-SPEC.4.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["b"]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": ["a", 1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:_5"}]}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "s('b')",
  ]),
])

// 4.3 Primitives.
conformance('xml_content checks self-contained XML fragments', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "sample", "args": ["empty", ""]}},',
    '  {"@type": "Fact", "then": {"call": "sample", "args": ["fragment", "a<!--c--><p:x xmlns:p=\\"urn:p\\"><![CDATA[&]]>&#x1F600;</p:x>"]}},',
    '  {"@type": "Fact", "then": {"call": "sample", "args": ["bad_entity", "<a>&x;</a>"]}},',
    '  {"@type": "Fact", "then": {"call": "sample", "args": ["bad_attribute", "<a x=1/>"]}},',
    '  {"@type": "Fact", "then": {"call": "sample", "args": ["unbound_prefix", "<p:x/>"]}},',
    '  {"@type": "Fact", "then": {"call": "sample", "args": ["dtd", "<!DOCTYPE a><a/>"]}},',
    '  {"@type": "Fact", "then": {"call": "sample", "args": ["bad_reference", "&#0;"]}},',
    '  {"@type": "Fact", "then": {"call": "sample", "args": ["unbalanced", "<a><b></a></b>"]}},',
    '  {"@type": "Rule", "and": [{"call": "sample", "args": [{"@id": "var:Name"}, {"@id": "var:T"}]}, {"call": "xml_content", "args": [{"@id": "var:T"}]}], "then": {"call": "valid", "args": [{"@id": "var:Name"}]}},',
    '  {"@type": "Query", "and": [{"call": "valid", "args": [{"@id": "var:Name"}]}], "then": {"call": "valid", "args": [{"@id": "var:Name"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "valid('empty')",
    "valid('fragment')",
  ]),
])

conformance('a goal of an undefined predicate fails', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "nothing(1)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('true succeeds, fail and false fail', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "\'true\'" --goal "\'fail\'" --goal "\'false\'"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "'true'",
  ]),
])

conformance('unify binds both sides', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "unify(f(X, \'b\'), f(\'a\', Y))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "unify(f('a', 'b'), f('a', 'b'))",
  ]),
])

conformance('not_unify succeeds without binding', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "not_unify(f(X, \'b\'), f(\'a\', \'c\'))" --goal "not_unify(X, \'a\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "not_unify(f(A, 'b'), f('a', 'c'))",
  ]),
])

conformance('identical compares without binding', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "identical(f(X), f(X))" --goal "identical(f(X), f(Y))" --goal "not_identical(X, Y)" --goal "identical(1, 1.0)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'identical(f(A), f(A))',
    'not_identical(A, B)',
  ]),
])

conformance('is_ evaluates and unifies', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "is(X, add(2, 3))" --goal "is(6, add(2, 3))" --goal "is(Y, floordiv(7, 2))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is(5, add(2, 3))',
    'is(3, floordiv(7, 2))',
  ]),
])

conformance('eq and ne compare values', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "eq(1, 1.0)" --goal "ne(1, 1.0)" --goal "eq(mul(2, 3), 6)" --goal "ne(1, 2)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'eq(1, 1.0)',
    'eq(mul(2, 3), 6)',
    'ne(1, 2)',
  ]),
])

conformance('comparisons compare values', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "lt(1, 2)" --goal "le(2, 2)" --goal "gt(3, 2)" --goal "ge(2, 3)" --goal "gt(add(1, 1), 1.5)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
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
  args('--to eyemind --goal "lt(X, 1)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('type tests', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "is_var(X)" --goal "is_var(1)" --goal "is_nonvar(\'a\')" --goal "is_nonvar(X)" --goal "is_ground(f(1))" --goal "is_ground(f(X))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is_var(A)',
    "is_nonvar('a')",
    'is_ground(f(1))',
  ]),
])

conformance('atom, number, integer, float and compound tests', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "is_atom(\'a\')" --goal "is_atom([])" --goal "is_atom(1)" --goal "is_number(1.5)" --goal "is_number(\'1\')" --goal "is_int(1)" --goal "is_int(1.0)" --goal "is_float(1.0)" --goal "is_float(1)" --goal "is_compound([1])" --goal "is_compound(\'a\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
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
  args('--to eyemind --goal "functor(f(\'a\', \'b\'), N, A)" --goal "functor(\'a\', N, A)" --goal "functor(3, N, A)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor(f('a', 'b'), 'f', 2)",
    "functor('a', 'a', 0)",
    'functor(3, 3, 0)',
  ]),
])

conformance('functor builds a term with fresh arguments', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "[functor(T, \'g\', 2), arg(1, T, \'x\'), arg(2, T, \'y\')]" --goal "functor(T, \'g\', 0)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "and(functor(g('x', 'y'), 'g', 2), arg(1, g('x', 'y'), 'x'), arg(2, g('x', 'y'), 'y'))",
    "functor('g', 'g', 0)",
  ]),
])

conformance('functor needs a bound name to build a term', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "functor(T, N, 2)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('functor arities are bounded', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "functor(T, \'g\', 1025)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('arg selects an argument, counting from 1', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "arg(2, f(\'a\', \'b\', \'c\'), X)" --goal "arg(4, f(\'a\'), X)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "arg(2, f('a', 'b', 'c'), 'b')",
  ]),
])

conformance('arg needs a positive position', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "arg(0, f(\'a\'), X)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('univ converts between a term and a list', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "univ(f(\'a\', 1), L)" --goal "univ(\'a\', L)" --goal "univ(T, [\'g\', 1])" --goal "univ(T, [5])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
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
  args('--to eyemind --goal "univ(T, [1, 2])"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('atom_chars in both directions', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_chars(\'héllo\', L)" --goal "atom_chars(A, [\'a\', \'b\'])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_chars('héllo', ['h', 'é', 'l', 'l', 'o'])",
    "atom_chars('ab', ['a', 'b'])",
  ]),
])

conformance('atom_codes in both directions', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_codes(\'ab\', L)" --goal "atom_codes(A, [104, 105])" --goal "atom_codes(\'😀\', L)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_codes('ab', [97, 98])",
    "atom_codes('hi', [104, 105])",
    "atom_codes('😀', [128512])",
  ]),
])

conformance('atom_length counts characters', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_length(\'😀a\', N)" --goal "atom_length(\'\', N)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_length('😀a', 2)",
    "atom_length('', 0)",
  ]),
])

conformance('atom_length needs a bound atom', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_length(X, N)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('number_chars reads and spells numbers', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "number_chars(N, [\'0\', \'0\', \'7\'])" --goal "number_chars(N, [\'-\', \'2\', \'1\', \'.\', \'5\'])" --goal "number_chars(N, [\'+\', \'1\', \'E\', \'3\'])" --goal "number_chars(7, [\'0\', \'7\'])" --goal "number_chars(42, L)" --goal "number_chars(0.5, L)" --goal "number_chars(N, [\'4\', \'a\'])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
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
  args('--to eyemind --goal "atom_chars(A, [\'a\', \'bc\'])"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('error: number_chars given a first argument that is not a number', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "number_chars(\'x\', L)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('error: number_chars given list items that are not characters', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "number_chars(N, [1, 2])"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('number_chars needs a number or a bound list', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "number_chars(N, [\'4\', X])"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('atom_concat joins two atoms', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_concat(\'ab\', \'cd\', X)" --goal "atom_concat(\'ab\', \'cd\', \'abc\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_concat('ab', 'cd', 'abcd')",
  ]),
])

conformance('atom_concat enumerates every split, shortest first', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_concat(A, B, \'ab\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_concat('', 'ab', 'ab')",
    "atom_concat('a', 'b', 'ab')",
    "atom_concat('ab', '', 'ab')",
  ]),
])

conformance('atom_concat needs the result or both operands', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_concat(A, \'b\', C)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('arg sees a list as its head and tail', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "arg(1, [\'a\', \'b\'], X)" --goal "arg(2, [\'a\', \'b\'], X)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "arg(1, ['a', 'b'], 'a')",
    "arg(2, ['a', 'b'], ['b'])",
  ]),
])

conformance('functor of a list', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "functor([1], N, A)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor([1], '.', 2)",
  ]),
])

conformance('univ of a list', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "univ([1, 2], L)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "univ([1, 2], ['.', 1, [2]])",
  ]),
])

conformance('functor rejects construction arity -1', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "functor(T, \'p\', -1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('functor rejects construction arity 1.0', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "functor(T, \'p\', 1.0)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('functor rejects construction arity 1025', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "functor(T, \'p\', 1025)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('an argument beyond a compounds arity fails without an error', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "arg(3, f(1, 2), X)"'),
  stderr('empty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    "// No answers: no instance of a goal holds.",
  ]),
])

conformance('Unicode character primitives count and construct code points', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_length(\'😀\', N)" --goal "atom_codes(A, [0, 128512, 1114111])" --goal "atom_chars(\'😀a\', L)"'),
  stderr('empty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "atom_length('\ud83d\ude00', 1)",
    "atom_codes('\\u0000\ud83d\ude00\udbff\udfff', [0, 128512, 1114111])",
    "atom_chars('\ud83d\ude00a', ['\ud83d\ude00', 'a'])",
  ]),
])

conformance('number_chars rejects nonnumeric text by failure', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "number_chars(N, [\'n\', \'o\'])"'),
  stderr('empty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    "// No answers: no instance of a goal holds.",
  ]),
])

conformance('atom_concat solves bound prefixes and suffixes', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_concat(\'a\', B, \'ab\')" --goal "atom_concat(A, \'b\', \'ab\')"'),
  stderr('empty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "atom_concat('a', 'b', 'ab')",
  ]),
])

conformance('compare with a bound order checks it', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "compare(\'<\', 1, 2)" --goal "compare(\'=\', 1, 2)" --goal "compare(\'=\', X, X)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', 1, 2)",
    "compare('=', A, A)",
  ]),
])

conformance('is unifies the value with its kind, so an integer result does not match a float', [
  spec('LS-SPEC.4.3, LS-SPEC.5.3'),
  args('--to eyemind --goal "is(6.0, add(2, 4))" --goal "is(6.0, add(2.0, 4))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is(6.0, add(2.0, 4))',
  ]),
])

conformance('is fails when its first argument is not a number', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "is(\'a\', 1)" --goal "is(f(X), 1)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('eq and ne compare integers, floats and signed zeros by value', [
  spec('LS-SPEC.4.3, LS-SPEC.5.3'),
  args('--to eyemind --goal "eq(0, -0.0)" --goal "ne(0.0, -0.0)" --goal "eq(1, 1.0000000000000002)" --goal "ne(1, 1.0000000000000002)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'eq(0, -0.0)',
    'ne(1, 1.0000000000000002)',
  ]),
])

conformance('order comparisons are exact between integers and floats', [
  spec('LS-SPEC.4.3, LS-SPEC.5.3'),
  args('--to eyemind --goal "lt(1, 1.0)" --goal "le(1, 1.0)" --goal "ge(1.0, 1)" --goal "lt(1.7976931348623157e+308, pow(2, 1024))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'le(1, 1.0)',
    'ge(1.0, 1)',
    'lt(1.7976931348623157e+308, pow(2, 1024))',
  ]),
])

conformance('error: eq given an atom that is not an arithmetic constant', [
  spec('LS-SPEC.4.3, LS-SPEC.5.1'),
  args('--to eyemind --goal "eq(\'a\', 1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('raise_error reports the given text even under negation', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "not(raise_error(\'dependency cycle\'))"'),
  exit(1),
  stderr(prefix('eyemind: dependency cycle')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('error: ne given an unbound variable', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "ne(X, 1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('a bare lowercase name in goal text is a variable', [
  spec('LS-SPEC.4.3, LS-SPEC.9.1'),
  args('--to eyemind --goal "is_var(alice)" --goal "is_atom(alice)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is_var(A)',
  ]),
])

conformance('a type test sees a binding made earlier in the conjunction', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "[unify(X, 1), is_var(X)]" --goal "[unify(X, 1), is_int(X)]"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(unify(1, 1), is_int(1))',
  ]),
])

conformance('functor builds a compound of distinct fresh variables', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "functor(T, \'f\', 3)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor(f(A, B, C), 'f', 3)",
  ]),
])

conformance('functor fails when a bound term has another name or arity', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "functor(f(1), \'g\', N)" --goal "functor(f(1), N, 2)" --goal "functor(f(1), \'f\', 1)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor(f(1), 'f', 1)",
  ]),
])

conformance('functor constructs a term of the largest allowed arity', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld --goal "ok(A)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "functor", "args": [{"@id": "var:T"}, "f", 1024]}, {"call": "functor", "args": [{"@id": "var:T"}, {"@id": "var:F"}, {"@id": "var:A"}]}], "then": {"call": "ok", "args": [{"@id": "var:A"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'ok(1024)',
  ]),
])

conformance('error: functor needs a bound arity to build a term', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "functor(T, \'f\', N)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('error: functor given an arity that is an atom', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "functor(T, \'f\', \'two\')"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('arg unifies the selected argument with a bound value', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "arg(1, f(X), 2)" --goal "arg(1, f(1), 2)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'arg(1, f(2), 2)',
  ]),
])

conformance('error: arg needs a bound position', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "arg(N, f(1), A)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('error: arg needs a bound term', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "arg(1, T, A)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('univ builds an atom from a list of one name', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "univ(T, [\'f\'])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "univ('f', ['f'])",
  ]),
])

conformance('univ of a float and of a compound with variables', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "univ(1.5, L)" --goal "univ(f(X, Y), L)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'univ(1.5, [1.5])',
    "univ(f(A, B), ['f', A, B])",
  ]),
])

conformance('univ fails when the list does not match a bound term', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "univ(f(1), [\'g\', 1])" --goal "univ(f(1), [\'f\', 1, 2])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('error: univ needs the term or the list', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "univ(T, L)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('atom_chars and atom_codes of the empty atom', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_chars(\'\', L)" --goal "atom_codes(\'\', L)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_chars('', [])",
    "atom_codes('', [])",
  ]),
])

conformance('atom_chars and atom_codes build the empty atom from the empty list', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_codes(A, [])" --goal "atom_chars(A, [])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_codes('', [])",
    "atom_chars('', [])",
  ]),
])

conformance('atom_chars checks a partly bound list', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_chars(\'ab\', [\'a\', X])" --goal "atom_chars(\'ab\', [\'b\', \'a\'])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_chars('ab', ['a', 'b'])",
  ]),
])

conformance('atom_chars spells a line feed with its escape', [
  spec('LS-SPEC.4.3, LS-SPEC.9.2'),
  args('--to eyemind --goal "atom_chars(\'a\\\\nb\', L)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_chars('a\\nb', ['a', '\\n', 'b'])",
  ]),
])

conformance('atom_codes builds atoms whose characters are written as escapes', [
  spec('LS-SPEC.4.3, LS-SPEC.9.2'),
  args('--to eyemind --goal "atom_codes(A, [9, 127, 8232])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_codes('\\t\\u007f\\u2028', [9, 127, 8232])",
  ]),
])

conformance('error: atom_chars given a number', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_chars(123, L)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('error: atom_codes needs the atom or the list', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_codes(A, L)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('error: atom_codes given a float code', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_codes(A, [97.0])"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('atom_length checks a bound length', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_length(\'abc\', 3)" --goal "atom_length(\'abc\', 4)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_length('abc', 3)",
  ]),
])

conformance('error: atom_length given a compound', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_length(f(1), N)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('number_chars reads a leading point and a lowercase exponent', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "number_chars(N, [\'.\', \'5\'])" --goal "number_chars(N, [\'1\', \'e\', \'3\'])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "number_chars(0.5, ['.', '5'])",
    "number_chars(1000.0, ['1', 'e', '3'])",
  ]),
])

conformance('number_chars reads a signed zero as the integer zero or the float -0.0', [
  spec('LS-SPEC.4.3, LS-SPEC.5.3'),
  args('--to eyemind --goal "number_chars(N, [\'-\', \'0\'])" --goal "number_chars(N, [\'-\', \'0\', \'.\', \'0\'])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "number_chars(0, ['-', '0'])",
    "number_chars(-0.0, ['-', '0', '.', '0'])",
  ]),
])

conformance('number_chars spells floats in their canonical text', [
  spec('LS-SPEC.4.3, LS-SPEC.9.2'),
  args('--to eyemind --goal "number_chars(1e+22, L)" --goal "number_chars(0.00001, L)" --goal "number_chars(-0.0, L)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "number_chars(1e+22, ['1', 'e', '+', '2', '2'])",
    "number_chars(1e-05, ['1', 'e', '-', '0', '5'])",
    "number_chars(-0.0, ['-', '0', '.', '0'])",
  ]),
])

conformance('number_chars fails on text outside its number syntax', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "number_chars(N, [])" --goal "number_chars(N, [\' \', \'1\'])" --goal "number_chars(N, [\'0\', \'x\', \'1\', \'f\'])" --goal "number_chars(N, [\'1\', \'_\', \'0\'])" --goal "number_chars(N, [\'I\', \'n\', \'f\', \'i\', \'n\', \'i\', \'t\', \'y\'])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('number_chars keeps integers and floats apart when both arguments are bound', [
  spec('LS-SPEC.4.3, LS-SPEC.5.3'),
  args('--to eyemind --goal "number_chars(12, [\'1\', \'2\', \'.\', \'0\'])" --goal "number_chars(12.0, [\'1\', \'2\'])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('atom_concat splits the empty atom once', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_concat(A, B, \'\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_concat('', '', '')",
  ]),
])

conformance('atom_concat splits between code points', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_concat(A, B, \'😀a\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_concat('', '😀a', '😀a')",
    "atom_concat('😀', 'a', '😀a')",
    "atom_concat('😀a', '', '😀a')",
  ]),
])

conformance('atom_concat fails when a bound prefix does not match', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_concat(\'a\', B, \'xyz\')" --goal "atom_concat(A, \'x\', \'xyz\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('error: atom_concat given a number', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_concat(1, \'a\', X)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('arg of an atom fails', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "arg(1, \'a\', A)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('arg position above 1024 is an error', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "arg(1025, f(1), A)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('a float arg position is an error', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "arg(1.0, f(1), A)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('functor with arity 0 and a number name gives the number', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "functor(T, 3, 0)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'functor(3, 3, 0)',
  ]),
])

conformance('functor with a compound name is an error', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "functor(T, f(1), 0)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('univ of a one-number list gives the number', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "univ(T, [3])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'univ(3, [3])',
  ]),
])

conformance('univ with a partial list is an error', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "univ(T, [\'f\', ...R])"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('univ with the empty list is an error', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "univ(T, [])"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('univ with a number first and arguments is an error', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "univ(T, [3, 1])"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('atom_codes rejects a code above 0x10FFFF', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_codes(A, [1114112])"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('atom_codes rejects a negative code', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_codes(A, [-1])"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('atom_codes gives a lone surrogate for its code', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_codes(A, [55296])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'atom_codes(\'\\ud800\', [55296])',
  ]),
])

conformance('number_chars fails on text too large for a finite float', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "number_chars(N, [\'1\', \'e\', \'4\', \'0\', \'0\'])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('number_chars reads a trailing point and a signed exponent', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind --goal "number_chars(N, [\'1\', \'.\'])" --goal "number_chars(M, [\'2\', \'E\', \'-\', \'2\'])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'number_chars(1.0, [\'1\', \'.\'])',
    'number_chars(0.02, [\'2\', \'E\', \'-\', \'2\'])',
  ]),
])

conformance('regex_match finds a match anywhere in the text', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "t", "args": ["order 42 shipped"]}},',
    '  {"@type": "Rule", "and": [{"call": "t", "args": [{"@id": "var:T"}]}, {"call": "regex_match", "args": ["[0-9]+", {"@id": "var:T"}]}], "then": {"call": "digits", "args": [{"@id": "var:T"}]}},',
    '  {"@type": "Rule", "and": [{"call": "t", "args": [{"@id": "var:T"}]}, {"call": "regex_match", "args": ["^[0-9]", {"@id": "var:T"}]}], "then": {"call": "starts_with_digit", "args": [{"@id": "var:T"}]}},',
    '  {"@type": "Rule", "and": [{"call": "t", "args": [{"@id": "var:T"}]}, {"call": "regex_match", "args": ["^ORDER", {"@id": "var:T"}]}], "then": {"call": "upper", "args": [{"@id": "var:T"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "digits('order 42 shipped')",
  ]),
])

conformance('regex_find gives every match with its groups, from left to right', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "regex_find", "args": ["([a-z])([0-9])(x)?", "a1 b2x c3", {"@id": "var:G"}]}], "then": {"call": "regex_find", "args": ["([a-z])([0-9])(x)?", "a1 b2x c3", {"@id": "var:G"}]}}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "regex_find", "args": ["(?ims:^(a.b)$)", "skip\\nA\\nB\\nend", {"@id": "var:G"}]}], "then": {"call": "regex_find", "args": ["(?ims:^(a.b)$)", "skip\\nA\\nB\\nend", {"@id": "var:G"}]}},',
    '  {"@type": "Query", "and": [{"call": "regex_replace", "args": ["(?i:(a))", "AbA", "<$1>", {"@id": "var:R"}]}], "then": {"call": "regex_replace", "args": ["(?i:(a))", "AbA", "<$1>", {"@id": "var:R"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "regex_find('(?ims:^(a.b)$)', 'skip\\nA\\nB\\nend', ['A\\nB', 'A\\nB'])",
    "regex_replace('(?i:(a))', 'AbA', '<$1>', '<A>b<A>')",
  ]),
])

conformance('regex_find steps past an empty match', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "findall", "args": [{"@id": "var:G"}, {"call": "regex_find", "args": ["a*", "baa", {"@id": "var:G"}]}, {"@id": "var:L"}]}], "then": {"call": "findall", "args": [{"@id": "var:G"}, {"call": "regex_find", "args": ["a*", "baa", {"@id": "var:G"}]}, {"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "findall(A, regex_find('a*', 'baa', A), [[''], ['aa'], ['']])",
  ]),
])

conformance('regex_find reads the text by code point', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "regex_find", "args": [".", "😀a", {"@id": "var:G"}]}], "then": {"call": "regex_find", "args": [".", "😀a", {"@id": "var:G"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "regex_find('.', '😀a', ['😀'])",
    "regex_find('.', '😀a', ['a'])",
  ]),
])

conformance('regex_replace replaces every match, with groups in the replacement', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "regex_replace", "args": ["([0-9]{4})-([0-9]{2})", "from 2026-11 to 2027-01", "$2/$1", {"@id": "var:R"}]}], "then": {"call": "regex_replace", "args": ["([0-9]{4})-([0-9]{2})", "from 2026-11 to 2027-01", "$2/$1", {"@id": "var:R"}]}},',
    '  {"@type": "Query", "and": [{"call": "regex_replace", "args": ["o", "foo", "[$&]$$", {"@id": "var:R"}]}], "then": {"call": "regex_replace", "args": ["o", "foo", "[$&]$$", {"@id": "var:R"}]}},',
    '  {"@type": "Query", "and": [{"call": "regex_replace", "args": ["x", "foo", "y", {"@id": "var:R"}]}], "then": {"call": "regex_replace", "args": ["x", "foo", "y", {"@id": "var:R"}]}}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "t", "args": ["a-b"]}},',
    '  {"@type": "Rule", "and": [{"call": "t", "args": [{"@id": "var:T"}]}, {"call": "regex_replace", "args": ["-", {"@id": "var:T"}, "+", "a+b"]}], "then": {"call": "plus", "args": [{"@id": "var:T"}]}},',
    '  {"@type": "Rule", "and": [{"call": "t", "args": [{"@id": "var:T"}]}, {"call": "regex_replace", "args": ["-", {"@id": "var:T"}, "+", "a-b"]}], "then": {"call": "same", "args": [{"@id": "var:T"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "plus('a-b')",
  ]),
])

conformance('an invalid regular expression is an error', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "regex_match", "args": ["(", "a"]}], "then": {"call": "regex_match", "args": ["(", "a"]}}',
    ']}',
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('a regular expression needs atoms', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "regex_match", "args": ["1", 1]}], "then": {"call": "regex_match", "args": ["1", 1]}}',
    ']}',
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('regex_find needs a bound pattern', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "regex_find", "args": [{"@id": "var:P"}, "a", {"@id": "var:G"}]}], "then": {"call": "regex_find", "args": [{"@id": "var:P"}, "a", {"@id": "var:G"}]}}',
    ']}',
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('atom_lower and atom_upper convert case by Unicode default mappings', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "atom_lower", "args": ["ÉLAN Σ ΟΔΟΣ", {"@id": "var:L"}]}], "then": {"call": "atom_lower", "args": ["ÉLAN Σ ΟΔΟΣ", {"@id": "var:L"}]}},',
    '  {"@type": "Query", "and": [{"call": "atom_upper", "args": ["straße", {"@id": "var:U"}]}], "then": {"call": "atom_upper", "args": ["straße", {"@id": "var:U"}]}},',
    '  {"@type": "Query", "and": [{"call": "atom_upper", "args": ["abc", "ABC"]}], "then": {"call": "atom_upper", "args": ["abc", "ABC"]}}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "digest", "args": ["md5", "", {"@id": "var:D"}]}], "then": {"call": "digest", "args": ["md5", "", {"@id": "var:D"}]}},',
    '  {"@type": "Query", "and": [{"call": "digest", "args": ["sha1", "abc", {"@id": "var:D"}]}], "then": {"call": "digest", "args": ["sha1", "abc", {"@id": "var:D"}]}},',
    '  {"@type": "Query", "and": [{"call": "digest", "args": ["sha256", "abc", {"@id": "var:D"}]}], "then": {"call": "digest", "args": ["sha256", "abc", {"@id": "var:D"}]}},',
    '  {"@type": "Query", "and": [{"call": "digest", "args": ["sha384", "abc", {"@id": "var:D"}]}], "then": {"call": "digest", "args": ["sha384", "abc", {"@id": "var:D"}]}},',
    '  {"@type": "Query", "and": [{"call": "digest", "args": ["sha512", "abc", {"@id": "var:D"}]}], "then": {"call": "digest", "args": ["sha512", "abc", {"@id": "var:D"}]}},',
    '  {"@type": "Query", "and": [{"call": "digest", "args": ["sha256", "é", {"@id": "var:D"}]}], "then": {"call": "digest", "args": ["sha256", "é", {"@id": "var:D"}]}}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "t", "args": ["abc"]}},',
    '  {"@type": "Rule", "and": [{"call": "t", "args": [{"@id": "var:A"}]}, {"call": "digest", "args": ["sha1", {"@id": "var:A"}, "a9993e364706816aba3e25717850c26c9cd0d89d"]}], "then": {"call": "sha1_ok", "args": [{"@id": "var:A"}]}},',
    '  {"@type": "Rule", "and": [{"call": "t", "args": [{"@id": "var:A"}]}, {"call": "digest", "args": ["sha1", {"@id": "var:A"}, "0000"]}], "then": {"call": "sha1_wrong", "args": [{"@id": "var:A"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "sha1_ok('abc')",
  ]),
])

conformance('term_text writes the canonical text of a ground term', [
  spec('LS-SPEC.4.3, LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "term_text", "args": [{"call": "f", "args": ["a b", {"list": [1, {"@value": "2.0", "@type": "Float"}]}, {"@value": "-0.0", "@type": "Float"}, {"call": "x y", "args": ["it\'s"]}]}, {"@id": "var:A"}]}], "then": {"call": "term_text", "args": [{"call": "f", "args": ["a b", {"list": [1, {"@value": "2.0", "@type": "Float"}]}, {"@value": "-0.0", "@type": "Float"}, {"call": "x y", "args": ["it\'s"]}]}, {"@id": "var:A"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "term_text(f('a b', [1, 2.0], -0.0, struct('x y', 'it\\'s')), 'f(\\'a b\\', [1, 2.0], -0.0, struct(\\'x y\\', \\'it\\\\\\'s\\'))')",
  ]),
])

conformance('digest needs a known hash function', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "digest", "args": ["sha3", "abc", {"@id": "var:D"}]}], "then": {"call": "digest", "args": ["sha3", "abc", {"@id": "var:D"}]}}',
    ']}',
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('digest needs an atom', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "digest", "args": ["md5", 42, {"@id": "var:D"}]}], "then": {"call": "digest", "args": ["md5", 42, {"@id": "var:D"}]}}',
    ']}',
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('atom_upper needs an atom', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "atom_upper", "args": [{"@id": "var:X"}, {"@id": "var:U"}]}], "then": {"call": "atom_upper", "args": [{"@id": "var:X"}, {"@id": "var:U"}]}}',
    ']}',
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('term_text needs a ground term', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "term_text", "args": [{"call": "f", "args": [{"@id": "var:X"}]}, {"@id": "var:A"}]}], "then": {"call": "term_text", "args": [{"call": "f", "args": [{"@id": "var:X"}]}, {"@id": "var:A"}]}}',
    ']}',
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('float64 retains exceptional values and explicit binary64 rounding', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "float64", "args": ["add", {"@value": "0.1", "@type": "Float"}, {"@value": "0.2", "@type": "Float"}, {"@id": "var:R"}]}], "then": {"call": "float64", "args": ["add", {"@value": "0.1", "@type": "Float"}, {"@value": "0.2", "@type": "Float"}, {"@id": "var:R"}]}},',
    '  {"@type": "Query", "and": [{"call": "float64", "args": ["div", {"@value": "1.0", "@type": "Float"}, {"@value": "-0.0", "@type": "Float"}, {"@id": "var:R"}]}], "then": {"call": "float64", "args": ["div", {"@value": "1.0", "@type": "Float"}, {"@value": "-0.0", "@type": "Float"}, {"@id": "var:R"}]}},',
    '  {"@type": "Query", "and": [{"call": "float64", "args": ["mul", {"@value": "1e+300", "@type": "Float"}, {"@value": "1e+300", "@type": "Float"}, {"@id": "var:R"}]}], "then": {"call": "float64", "args": ["mul", {"@value": "1e+300", "@type": "Float"}, {"@value": "1e+300", "@type": "Float"}, {"@id": "var:R"}]}},',
    '  {"@type": "Query", "and": [{"call": "float64", "args": ["div", {"@value": "0.0", "@type": "Float"}, {"@value": "0.0", "@type": "Float"}, {"@id": "var:R"}]}], "then": {"call": "float64", "args": ["div", {"@value": "0.0", "@type": "Float"}, {"@value": "0.0", "@type": "Float"}, {"@id": "var:R"}]}},',
    '  {"@type": "Query", "and": [{"call": "float64", "args": ["compare", "NaN", {"@value": "1.0", "@type": "Float"}, {"@id": "var:R"}]}], "then": {"call": "float64", "args": ["compare", "NaN", {"@value": "1.0", "@type": "Float"}, {"@id": "var:R"}]}},',
    '  {"@type": "Query", "and": [{"call": "float64", "args": ["parse", "1e400", 0, {"@id": "var:R"}]}], "then": {"call": "float64", "args": ["parse", "1e400", 0, {"@id": "var:R"}]}},',
    '  {"@type": "Query", "and": [{"call": "float64", "args": ["convert", {"@value": "9007199254740993", "@type": "xsd:integer"}, 0, {"@id": "var:R"}]}], "then": {"call": "float64", "args": ["convert", {"@value": "9007199254740993", "@type": "xsd:integer"}, 0, {"@id": "var:R"}]}},',
    '  {"@type": "Query", "and": [{"call": "float64", "args": ["round", {"@value": "-0.5", "@type": "Float"}, 0, {"@id": "var:R"}]}], "then": {"call": "float64", "args": ["round", {"@value": "-0.5", "@type": "Float"}, 0, {"@id": "var:R"}]}},',
    '  {"@type": "Query", "and": [{"call": "float64", "args": ["trunc", {"@value": "-2.5", "@type": "Float"}, 0, {"@id": "var:R"}]}], "then": {"call": "float64", "args": ["trunc", {"@value": "-2.5", "@type": "Float"}, 0, {"@id": "var:R"}]}}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "float64", "args": ["parse", "1.2oops", 0, {"@id": "var:R"}]}], "then": {"call": "float64", "args": ["parse", "1.2oops", 0, {"@id": "var:R"}]}},',
    '  {"@type": "Query", "and": [{"call": "float64", "args": ["convert", "toString", 0, {"@id": "var:R"}]}], "then": {"call": "float64", "args": ["convert", "toString", 0, {"@id": "var:R"}]}},',
    '  {"@type": "Query", "and": [{"call": "float64", "args": ["trunc", "INF", 0, {"@id": "var:R"}]}], "then": {"call": "float64", "args": ["trunc", "INF", 0, {"@id": "var:R"}]}},',
    '  {"@type": "Query", "and": [{"call": "float64", "args": ["add", {"@value": "1.0", "@type": "Float"}, {"@value": "2.0", "@type": "Float"}, {"@value": "4.0", "@type": "Float"}]}], "then": {"call": "float64", "args": ["add", {"@value": "1.0", "@type": "Float"}, {"@value": "2.0", "@type": "Float"}, {"@value": "4.0", "@type": "Float"}]}}',
    ']}',
  ]),
  stdout(['// No answers: no query() instance holds.']),
])

conformance('float64 needs a known operation', [
  spec('LS-SPEC.4.3'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "float64", "args": ["unknown", {"@value": "1.0", "@type": "Float"}, {"@value": "2.0", "@type": "Float"}, {"@id": "var:R"}]}], "then": {"call": "float64", "args": ["unknown", {"@value": "1.0", "@type": "Float"}, {"@value": "2.0", "@type": "Float"}, {"@id": "var:R"}]}}',
    ']}',
  ]),
  stderr('nonempty'),
  stdout([]),
])

conformance('the goal \'true\' needs no evidence', [
  spec('LS-SPEC.4.3, LS-SPEC.10.1'),
  args('--to eyemind --proof --goal "\'true\'"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "'true'",
  ]),
])

conformance('each solution of atom_concat is a claim', [
  spec('LS-SPEC.4.3, LS-SPEC.10.1'),
  args('--to eyemind --proof --goal "atom_concat(A, B, \'ab\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_concat('', 'ab', 'ab')",
    "atom_concat('a', 'b', 'ab')",
    "atom_concat('ab', '', 'ab')",
  ]),
])
