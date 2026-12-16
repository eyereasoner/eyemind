// LS-SPEC 2. Terms. Kinds of terms, lists, identity and unification with the occurs check, and the standard order.

// The chapter as a whole.
conformance('goal text rejects overflowing float literals', [
  spec('LS-SPEC.2, LS-SPEC.9.1'),
  args('--to eyemind --goal "eq(1e999, 2e999)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('documents reject overflowing float literals', [
  spec('LS-SPEC.2, LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"}',
    ']}',
  ]),
  file('data.js', [
    'p(1e+999)',
  ]),
  stdout([]),
])

// 2.1 Kinds of terms.
conformance('integers and floats do not unify', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind program.jsonld --goal "p(1.0)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('equal integers unify', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind program.jsonld --goal "p(1)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(1)',
  ]),
])

conformance('equal floats unify', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind program.jsonld --goal "p(0.5)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@value": "0.5", "@type": "Float"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(0.5)',
  ]),
])

conformance('the occurs check rejects a cyclic binding', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(X, f(X))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('the occurs check looks through bindings', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind --goal "[unify(X, Y), unify(Y, f(X))]"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('compound terms unify argument by argument', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(f(X, \'b\'), f(\'a\', Y))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "unify(f('a', 'b'), f('a', 'b'))",
  ]),
])

conformance('compound terms of different arity do not unify', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(f(X), f(X, Y))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('compound terms of different name do not unify', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(f(X), g(X))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('atoms unify by their text', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(\'a b\', \'a b\')" --goal "unify(\'a\', \'A\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "unify('a b', 'a b')",
  ]),
])

conformance('an atom does not unify with a number', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(\'1\', 1)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('integers are unbounded', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind program.jsonld --goal "p(N)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@value": "123456789012345678901234567890123456789", "@type": "xsd:integer"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(123456789012345678901234567890123456789)',
  ]),
])

conformance('zero and negative zero are equal floats', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(-0.0, 0.0)" --goal "compare(O, -0.0, 0.0)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "unify(-0.0, 0.0)",
    "compare('=', -0.0, 0.0)",
  ]),
])

conformance('an atom and a compound of the same name are different terms', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(\'f\', f(1))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a call without arguments is the atom of that name', [
  spec('LS-SPEC.2.1'),
  args('--to eyemind --goal "identical(f(), \'f\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "identical('f', 'f')",
  ]),
])

conformance('an atom has arity 0 and is its own name', [
  spec('LS-SPEC.2.1'),
  args('--to eyemind --goal "functor(\'socrates\', N, A)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor('socrates', 'socrates', 0)",
  ]),
])

conformance('negative integers are exact at any size', [
  spec('LS-SPEC.2.1'),
  args('--to eyemind program.jsonld --goal "p(N)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@value": "-123456789012345678901234567890", "@type": "xsd:integer"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(-123456789012345678901234567890)',
  ]),
])

conformance('integers beyond the double range keep every digit when unified', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(9007199254740993, 9007199254740992)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('integers and floats are distinct kinds', [
  spec('LS-SPEC.2.1'),
  args('--to eyemind --goal "is_int(1)" --goal "is_float(1.0)" --goal "is_int(1.0)" --goal "is_float(1)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is_int(1)',
    'is_float(1.0)',
  ]),
])

conformance('integer zero unifies with neither signed float zero', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(0, 0.0)" --goal "unify(0, -0.0)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('nested compounds and lists unify through every level', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind program.jsonld --goal "t(f(g(X), [h(Y)]))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "t", "args": [{"call": "f", "args": [{"call": "g", "args": [1]}, {"list": [{"call": "h", "args": [2]}]}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    't(f(g(1), [h(2)]))',
  ]),
])

conformance('floats unify by their binary64 value', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(0.1, 0.10000000000000001)" --goal "unify(1.50, 1.5)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(0.1, 0.1)',
    'unify(1.5, 1.5)',
  ]),
])

conformance('functor constructs an atom at arity zero', [
  spec('LS-SPEC.2.1, LS-SPEC.4.3'),
  args('--to eyemind --goal "functor(T, \'atom\', 0)"'),
  stderr('empty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "functor('atom', 'atom', 0)",
  ]),
])

conformance('is_int holds for integers beyond the float range', [
  spec('LS-SPEC.2.1, LS-SPEC.4.3'),
  args('--to eyemind --goal "is_int(123456789012345678901234567890)" --goal "is_float(1e+300)" --goal "is_int(1e+300)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is_int(123456789012345678901234567890)',
    'is_float(1e+300)',
  ]),
])

conformance('number_chars reads an integer of any size exactly', [
  spec('LS-SPEC.2.1, LS-SPEC.4.3'),
  args('--to eyemind --goal "number_chars(N, [\'1\', \'2\', \'3\', \'4\', \'5\', \'6\', \'7\', \'8\', \'9\', \'0\', \'1\', \'2\', \'3\', \'4\', \'5\', \'6\', \'7\', \'8\', \'9\', \'0\'])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "number_chars(12345678901234567890, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0'])",
  ]),
])

conformance('goal text rejects NaN', [
  spec('LS-SPEC.2.1, LS-SPEC.9.1'),
  args('--to eyemind --goal "p(NaN)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a negative Infinity', [
  spec('LS-SPEC.2.1, LS-SPEC.9.1'),
  args('--to eyemind --goal "p(-Infinity)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

// 2.2 Lists.
conformance('the atom [] is the empty list', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args('--to eyemind program.jsonld --goal "p([])"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"list": []}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p([])',
  ]),
])

conformance('a list unifies with an open list', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args('--to eyemind program.jsonld --goal "p([H, ...T])"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"list": [1, 2, 3]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p([1, 2, 3])',
  ]),
])

conformance('a list is a chain of \'.\' cells', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args('--to eyemind program.jsonld --goal "p([H, ...T])"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"list": ["a", "b"]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p(['a', 'b'])",
  ]),
])

conformance('the occurs check rejects a list containing its own tail', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(T, [1, ...T])"'),
  stderr('empty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    "// No answers: no instance of a goal holds.",
  ]),
])

conformance('a spread of a list literal denotes the same list', [
  spec('LS-SPEC.2.2'),
  args('--to eyemind --goal "identical([1, ...[2]], [1, 2])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'identical([1, 2], [1, 2])',
  ]),
])

conformance('several elements may precede a spread tail', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify([1, 2, ...T], [1, 2, 3, 4])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify([1, 2, 3, 4], [1, 2, 3, 4])',
  ]),
])

conformance('a lone spread in a document is its tail itself', [
  spec('LS-SPEC.2.2'),
  args('--to eyemind --goal "unify([...T], \'a\')" --goal "identical([...[1]], [1])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "unify('a', 'a')",
    'identical([1], [1])',
  ]),
])

conformance('the quoted atom \'[]\' is the empty list', [
  spec('LS-SPEC.2.2'),
  args('--to eyemind --goal "identical(\'[]\', [])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'identical([], [])',
  ]),
])

conformance('functor sees a non-empty list as \'.\' of arity 2', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args('--to eyemind --goal "functor([1, 2], N, A)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor([1, 2], '.', 2)",
  ]),
])

conformance('univ splits a list into its head and tail', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args('--to eyemind --goal "univ([\'a\', \'b\'], L)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "univ(['a', 'b'], ['.', 'a', ['b']])",
  ]),
])

conformance('the second argument of a list cell is its tail', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args('--to eyemind --goal "arg(2, [1, 2, 3], T)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'arg(2, [1, 2, 3], [2, 3])',
  ]),
])

conformance('a \'.\' compound written with struct is a list', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(struct(\'.\', 1, []), [X])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify([1], [1])',
  ]),
])

conformance('a list and its nested struct spelling are identical', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args('--to eyemind --goal "identical([1, 2], struct(\'.\', 1, struct(\'.\', 2, [])))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'identical([1, 2], [1, 2])',
  ]),
])

conformance('the empty list is an atom and a non-empty list is a compound', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args('--to eyemind --goal "is_atom([])" --goal "is_compound([1])" --goal "is_compound([])" --goal "is_atom([1])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is_atom([])',
    'is_compound([1])',
  ]),
])

conformance('an open list keeps its tail variable', [
  spec('LS-SPEC.2.2'),
  args('--to eyemind program.jsonld --goal "p(L)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"list": [1], "tail": {"@id": "var:T"}}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p([1, ...A])',
  ]),
])

conformance('an improper list keeps its non-list tail', [
  spec('LS-SPEC.2.2'),
  args('--to eyemind program.jsonld --goal "p(L)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"list": [1], "tail": "x"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p([1, ...'x'])",
  ]),
])

conformance('lists of different lengths do not unify', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify([1, 2], [1, 2, 3])" --goal "unify([1], [])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a list does not unify with a compound of another name', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify([1], f(1, []))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('nested lists are elements, not tails', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args('--to eyemind --goal "unify([X, Y], [[1, 2], 3])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify([[1, 2], 3], [[1, 2], 3])',
  ]),
])

conformance('a character list holds one atom per code point', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_chars(\'a𐀀\', L)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_chars('a𐀀', ['a', '𐀀'])",
  ]),
])

conformance('a list of goals in an ordinary argument stays data', [
  spec('LS-SPEC.2.2, LS-SPEC.4.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "item", "args": [{"list": ["fail", {"call": "missing", "args": [1]}]}]}},',
    '  {"@type": "Query", "and": [{"call": "item", "args": [{"@id": "var:L"}]}], "then": {"call": "item", "args": [{"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "item(['fail', missing(1)])",
  ]),
])

conformance('standard order: lists compare head first, then tail', [
  spec('LS-SPEC.2.2, LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, [1], [1, 2])" --goal "compare(O, [2], [1, 2])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', [1], [1, 2])",
    "compare('>', [2], [1, 2])",
  ]),
])

conformance('standard order: a list sorts among arity-2 compounds by the name \'.\'', [
  spec('LS-SPEC.2.2, LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, [1], a(1, 2))" --goal "compare(O, [1], struct(\'-\', 1, 2))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', [1], a(1, 2))",
    "compare('>', [1], struct('-', 1, 2))",
  ]),
])

conformance('standard order: a list follows every compound of arity 1', [
  spec('LS-SPEC.2.2, LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, [1], z(9))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('>', [1], z(9))",
  ]),
])

conformance('identical sees two spellings of one list as the same term', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args('--to eyemind --goal "identical([1, 2], [1, ...[2]])" --goal "identical(\'[]\', [])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'identical([1, 2], [1, 2])',
    'identical([], [])',
  ]),
])

conformance('type tests on lists, empty atoms and signed zero', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args('--to eyemind --goal "is_compound([])" --goal "is_ground([1, X])" --goal "is_ground([1, [2]])" --goal "is_nonvar(f(X))" --goal "is_atom(\'\')" --goal "is_atom(\'1\')" --goal "is_number(-0.0)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is_ground([1, [2]])',
    'is_nonvar(f(A))',
    "is_atom('')",
    "is_atom('1')",
    'is_number(-0.0)',
  ]),
])

conformance('functor of a float or the empty list names the term itself', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args('--to eyemind --goal "functor(1.5, N, A)" --goal "functor([], N, A)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'functor(1.5, 1.5, 0)',
    'functor([], [], 0)',
  ]),
])

conformance('functor builds an open list from the list constructor', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3, LS-SPEC.9.2'),
  args('--to eyemind --goal "functor(T, \'.\', 2)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor([A, ...B], '.', 2)",
  ]),
])

conformance('univ builds a list from the list constructor', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args('--to eyemind --goal "univ(T, [\'.\', 1, []])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "univ([1], ['.', 1, []])",
  ]),
])

conformance('the empty list is an atom of two characters', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args('--to eyemind --goal "atom_length([], N)" --goal "atom_chars([], L)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'atom_length([], 2)',
    "atom_chars([], ['[', ']'])",
  ]),
])

conformance('a list whose tail is a list is written as one list', [
  spec('LS-SPEC.2.2, LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": [1, 2, 3]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": [1, 2]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": [1]}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd([1, 2, 3])',
    'd([1, 2])',
    'd([1])',
  ]),
])

conformance('a \'.\' compound of arity 2 is written as a list, other arities with struct', [
  spec('LS-SPEC.2.2, LS-SPEC.9.2, LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": [1], "tail": 2}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": [1], "tail": {"@value": "2.5", "@type": "Float"}}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": [1], "tail": -3}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": ["a"], "tail": {"call": "f", "args": ["x"]}}]}},',
    '  {"@type": "FactsFrom", "document": "document.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('document.js', [
    'd([1, ...struct(\'.\', 2)])',
    'd(struct(\'.\', 1, 2, 3))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd([1, ...2])',
    'd([1, ...2.5])',
    'd([1, ...-3])',
    "d(['a', ...f('x')])",
    "d([1, ...struct('.', 2)])",
    "d(struct('.', 1, 2, 3))",
  ]),
])

conformance('a spread that is the only item is the tail itself', [
  spec('LS-SPEC.2.2, LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    "d([...'a'])",
    'd([...[1, 2]])',
    'd([...[]])',
    'd([...f(1),])',
    'd([1, ...T,])',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('a')",
    'd([1, 2])',
    'd([])',
    'd(f(1))',
    'd([1, ...A])',
  ]),
])

// 2.3 Identity and unification.
conformance('negative zero is not identical to zero', [
  spec('LS-SPEC.2.3'),
  args('--to eyemind --goal "identical(-0.0, 0.0)" --goal "not_identical(-0.0, 0.0)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not_identical(-0.0, 0.0)',
  ]),
])

conformance('signed zeros inside compounds unify but are not identical', [
  spec('LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(f(-0.0), f(0.0))" --goal "identical(f(-0.0), f(0.0))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(f(-0.0), f(0.0))',
  ]),
])

conformance('signed zeros inside lists unify but are not identical', [
  spec('LS-SPEC.2.3'),
  args('--to eyemind --goal "unify([0.0], [-0.0])" --goal "identical([0.0], [-0.0])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify([0.0], [-0.0])',
  ]),
])

conformance('a variable bound to negative zero keeps the sign', [
  spec('LS-SPEC.2.3, LS-SPEC.9.2'),
  args('--to eyemind --goal "unify(X, -0.0)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(-0.0, -0.0)',
  ]),
])

conformance('a repeated variable needs unifiable arguments', [
  spec('LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(f(X, X), f(1, 2))" --goal "unify(f(X, X), f(1, Y))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(f(1, 1), f(1, 1))',
  ]),
])

conformance('bindings made by one argument apply to the next', [
  spec('LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(f(X, Y, 3), f(Y, Z, Z))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(f(3, 3, 3), f(3, 3, 3))',
  ]),
])

conformance('the occurs check applies across arguments', [
  spec('LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(f(X, Y), f(Y, g(X)))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a variable unifies with itself', [
  spec('LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(X, X)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(A, A)',
  ]),
])

conformance('a variable unifies with a compound containing another variable', [
  spec('LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(X, f(Y))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(f(A), f(A))',
  ]),
])

conformance('atoms unify by code points, not by normalized text', [
  spec('LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(\'é\', \'e\\\\u0301\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('an escaped atom unifies with the same text written literally', [
  spec('LS-SPEC.2.3'),
  args('--to eyemind --goal "unify(\'\\\\u00e9\', \'é\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "unify('é', 'é')",
  ]),
])

conformance('a stated relation does not make its arguments identical', [
  spec('LS-SPEC.2.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "same", "args": ["a", "b"]}},',
    '  {"@type": "Query", "and": [{"call": "same", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}, {"call": "identical", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "and", "args": [{"call": "same", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}, {"call": "identical", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no query() instance holds.',
  ]),
])

conformance('not_unify holds only for terms that cannot unify', [
  spec('LS-SPEC.2.3, LS-SPEC.4.3'),
  args('--to eyemind --goal "not_unify(f(X), f(1))" --goal "not_unify(f(1), f(2))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not_unify(f(1), f(2))',
  ]),
])

conformance('distinct unbound variables are not identical', [
  spec('LS-SPEC.2.3'),
  args('--to eyemind --goal "identical(X, Y)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('unify applies the occurs check', [
  spec('LS-SPEC.2.3, LS-SPEC.4.3'),
  args('--to eyemind --goal "unify(X, f(X))" --goal "unify([X], X)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('unify keeps integers and floats apart, also inside compounds', [
  spec('LS-SPEC.2.3, LS-SPEC.4.3'),
  args('--to eyemind --goal "unify(1, 1.0)" --goal "unify(f(2), f(2.0))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('unify matches the two signed zeros', [
  spec('LS-SPEC.2.3, LS-SPEC.4.3'),
  args('--to eyemind --goal "unify(0.0, -0.0)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(0.0, -0.0)',
  ]),
])

conformance('not_unify holds for numbers of different kinds and under the occurs check', [
  spec('LS-SPEC.2.3, LS-SPEC.4.3'),
  args('--to eyemind --goal "not_unify(1, 1.0)" --goal "not_unify(X, f(X))" --goal "not_unify(0.0, -0.0)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not_unify(1, 1.0)',
    'not_unify(A, f(A))',
  ]),
])

conformance('identical tells signed zeros apart while eq does not', [
  spec('LS-SPEC.2.3, LS-SPEC.4.3'),
  args('--to eyemind --goal "identical(0.0, -0.0)" --goal "eq(0.0, -0.0)" --goal "not_identical(0.0, -0.0)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'eq(0.0, -0.0)',
    'not_identical(0.0, -0.0)',
  ]),
])

conformance('compare finds the signed zeros equal', [
  spec('LS-SPEC.2.3, LS-SPEC.2.4, LS-SPEC.4.3'),
  args('--to eyemind --goal "compare(O, -0.0, 0.0)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('=', -0.0, 0.0)",
  ]),
])

conformance('the floats zero and negative zero are written apart', [
  spec('LS-SPEC.2.3, LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "0.0", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "-0.0", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "0.0", "@type": "Float"}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(0.0)',
    'd(-0.0)',
  ]),
])

// 2.4 Standard order.
conformance('standard order compares supplementary characters after BMP characters', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "compare", "args": [{"@id": "var:O"}, "￿", "𐀀"]}], "then": {"call": "compare", "args": [{"@id": "var:O"}, "￿", "𐀀"]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "compare('<', '￿', '𐀀')",
  ]),
])

conformance('standard order treats lone surrogates as their own code points', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "compare", "args": [{"@id": "var:O"}, "\\ud800", ""]}], "then": {"call": "compare", "args": [{"@id": "var:O"}, "\\ud800", ""]}},',
    '  {"@type": "Query", "and": [{"call": "compare", "args": [{"@id": "var:O"}, "\\ud800", "𐀀"]}], "then": {"call": "compare", "args": [{"@id": "var:O"}, "\\ud800", "𐀀"]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "compare('<', '\\ud800', '')",
    "compare('<', '\\ud800', '𐀀')",
  ]),
])

conformance('standard order: a float precedes an integer of equal value', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, 1.0, 1)" --goal "compare(O, 1, 1.0)" --goal "compare(O, 1, 1)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', 1.0, 1)",
    "compare('>', 1, 1.0)",
    "compare('=', 1, 1)",
  ]),
])

conformance('standard order: numbers by value, exactly', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, 2, 1.5)" --goal "compare(O, -1.5, -2)" --goal "compare(O, 9007199254740993, 9007199254740992.0)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('>', 2, 1.5)",
    "compare('>', -1.5, -2)",
    "compare('>', 9007199254740993, 9007199254740992.0)",
  ]),
])

conformance('standard order: variables, numbers, atoms, compounds', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, X, 1)" --goal "compare(O, 99, \'a\')" --goal "compare(O, \'zzz\', f(\'a\'))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', A, 1)",
    "compare('<', 99, 'a')",
    "compare('<', 'zzz', f('a'))",
  ]),
])

conformance('standard order: atoms by code point', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, \'B\', \'a\')" --goal "compare(O, \'ab\', \'b\')" --goal "compare(O, \'a\', \'ab\')" --goal "compare(O, \'é\', \'z\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', 'B', 'a')",
    "compare('<', 'ab', 'b')",
    "compare('<', 'a', 'ab')",
    "compare('>', 'é', 'z')",
  ]),
])

conformance('standard order: compounds by arity, then name, then arguments', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, g(\'a\', \'b\'), f(\'a\'))" --goal "compare(O, f(\'b\'), g(\'a\'))" --goal "compare(O, f(\'a\', \'b\'), f(\'a\', \'c\'))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('>', g('a', 'b'), f('a'))",
    "compare('<', f('b'), g('a'))",
    "compare('<', f('a', 'b'), f('a', 'c'))",
  ]),
])

conformance('standard order: distinct variables by name', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, f(X), f(Y))" --goal "compare(O, f(Y), f(X))" --goal "compare(O, X, X)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', f(A), f(B))",
    "compare('>', f(B), f(A))",
    "compare('=', A, A)",
  ]),
])

conformance('standard order: a list is a compound of arity 2 named by a dot', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, f(\'x\', \'y\'), [1])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('>', f('x', 'y'), [1])",
  ]),
])

conformance('standard order: the empty list is an atom', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, [], \'a\')" --goal "compare(O, [], f(1))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', [], 'a')",
    "compare('<', [], f(1))",
  ]),
])

conformance('standard order: signed float zeros precede integer zero', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, -0.0, 0)" --goal "compare(O, 0.0, 0)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', -0.0, 0)",
    "compare('<', 0.0, 0)",
  ]),
])

conformance('standard order: a large float is compared with an integer by its exact value', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, 1e+300, 1000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('>', 1e+300, 1000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000)",
  ]),
])

conformance('standard order: negative numbers by value', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, -2, -1.5)" --goal "compare(O, -10, 3)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', -2, -1.5)",
    "compare('<', -10, 3)",
  ]),
])

conformance('standard order: unbounded integers by value', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, 100000000000000000000000000000, 99999999999999999999999999999)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('>', 100000000000000000000000000000, 99999999999999999999999999999)",
  ]),
])

conformance('standard order: a numeric atom follows every number', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, \'0\', 99999999999999999999)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('>', '0', 99999999999999999999)",
  ]),
])

conformance('standard order: the empty atom precedes other atoms', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, \'\', \'a\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', '', 'a')",
  ]),
])

conformance('standard order: compound names by code point', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, struct(\'B\', 1), b(1))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', B(1), b(1))",
  ]),
])

conformance('standard order: the first differing argument decides', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, f(1, \'z\'), f(2, \'a\'))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', f(1, 'z'), f(2, 'a'))",
  ]),
])

conformance('standard order: a variable argument precedes a bound one', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, f(X, 2), f(1, 1))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', f(A, 2), f(1, 1))",
  ]),
])

conformance('standard order: structurally equal terms compare equal', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, f([1, 2.5], \'a\'), f([1, 2.5], \'a\'))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('=', f([1, 2.5], 'a'), f([1, 2.5], 'a'))",
  ]),
])

conformance('standard order: variable names by code point, capitals first', [
  spec('LS-SPEC.2.4'),
  args('--to eyemind --goal "compare(O, Z, a)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', A, B)",
  ]),
])

conformance('findall_sorted collects every solution in the standard order', [
  spec('LS-SPEC.2.4, LS-SPEC.4.2'),
  args('--to eyemind program.jsonld --goal "findall_sorted(X, p(X), L)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["b"]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"call": "f", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@value": "1.0", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "findall_sorted(A, p(A), [1.0, 1, 2, 2, 'a', 'b', f(1)])",
  ]),
])

conformance('compare orders variables, numbers, atoms, then compounds', [
  spec('LS-SPEC.2.4, LS-SPEC.4.3'),
  args('--to eyemind --goal "compare(O, X, 1)" --goal "compare(O, 2, \'a\')" --goal "compare(O, \'z\', f(1))" --goal "compare(O, f(1), \'z\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', A, 1)",
    "compare('<', 2, 'a')",
    "compare('<', 'z', f(1))",
    "compare('>', f(1), 'z')",
  ]),
])

conformance('compare orders numbers by exact value, a float before an equal integer', [
  spec('LS-SPEC.2.4, LS-SPEC.4.3'),
  args('--to eyemind --goal "compare(O, 1.0, 1)" --goal "compare(O, 1, 1.0)" --goal "compare(O, 2, 1.5)" --goal "compare(O, 9007199254740993, 9007199254740992.0)" --goal "compare(O, 1, 1)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', 1.0, 1)",
    "compare('>', 1, 1.0)",
    "compare('>', 2, 1.5)",
    "compare('>', 9007199254740993, 9007199254740992.0)",
    "compare('=', 1, 1)",
  ]),
])

conformance('compare orders atoms by code point', [
  spec('LS-SPEC.2.4, LS-SPEC.4.3'),
  args('--to eyemind --goal "compare(O, \'B\', \'a\')" --goal "compare(O, \'ab\', \'b\')" --goal "compare(O, \'Z\', [])" --goal "compare(O, \'é\', \'z\')"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', 'B', 'a')",
    "compare('<', 'ab', 'b')",
    "compare('<', 'Z', [])",
    "compare('>', 'é', 'z')",
  ]),
])

conformance('compare orders compounds by arity, then name, then arguments', [
  spec('LS-SPEC.2.4, LS-SPEC.4.3'),
  args('--to eyemind --goal "compare(O, g(1), f(1, 1))" --goal "compare(O, g(1), f(2))" --goal "compare(O, f(1, 2), f(1, 3))" --goal "compare(O, [1], f(1, 2))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', g(1), f(1, 1))",
    "compare('>', g(1), f(2))",
    "compare('<', f(1, 2), f(1, 3))",
    "compare('<', [1], f(1, 2))",
  ]),
])

conformance('atom_codes keeps a lone surrogate code point', [
  spec('LS-SPEC.2.4, LS-SPEC.4.3, LS-SPEC.9.2'),
  args('--to eyemind --goal "atom_codes(A, [55357])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_codes('\\ud83d', [55357])",
  ]),
])
