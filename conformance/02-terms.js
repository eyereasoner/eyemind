// LS-SPEC 2. Terms. Kinds of terms, lists, identity and unification with the occurs check, and the standard order.

// The chapter as a whole.
conformance('goal text rejects overflowing float literals', [
  spec('LS-SPEC.2, LS-SPEC.9.1'),
  args("--goal 'eq(1e999, 2e999)'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('documents reject overflowing float literals', [
  spec('LS-SPEC.2, LS-SPEC.9.1'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "facts_from('data.js')",
  ]),
  file('data.js', [
    'p(1e+999)',
  ]),
  stdout([]),
])

// 2.1 Kinds of terms.
conformance('integers and floats do not unify', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args("program.js --goal 'p(1.0)'"),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('equal integers unify', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args("program.js --goal 'p(1)'"),
  file('program.js', [
    'fact(p(1))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(1)',
  ]),
])

conformance('equal floats unify', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args("program.js --goal 'p(0.5)'"),
  file('program.js', [
    'fact(p(0.5))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(0.5)',
  ]),
])

conformance('the occurs check rejects a cyclic binding', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args("--goal 'unify(X, f(X))'"),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('the occurs check looks through bindings', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args("--goal '[unify(X, Y), unify(Y, f(X))]'"),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('compound terms unify argument by argument', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--goal \'unify(f(X, \'"\'"\'b\'"\'"\'), f(\'"\'"\'a\'"\'"\', Y))\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "unify(f('a', 'b'), f('a', 'b'))",
  ]),
])

conformance('compound terms of different arity do not unify', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args("--goal 'unify(f(X), f(X, Y))'"),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('compound terms of different name do not unify', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args("--goal 'unify(f(X), g(X))'"),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('atoms unify by their text', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--goal \'unify(\'"\'"\'a b\'"\'"\', \'"\'"\'a b\'"\'"\')\' --goal \'unify(\'"\'"\'a\'"\'"\', \'"\'"\'A\'"\'"\')\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "unify('a b', 'a b')",
  ]),
])

conformance('an atom does not unify with a number', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args('--goal \'unify(\'"\'"\'1\'"\'"\', 1)\''),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('integers are unbounded', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args("program.js --goal 'p(N)'"),
  file('program.js', [
    'fact(p(123456789012345678901234567890123456789n))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(123456789012345678901234567890123456789)',
  ]),
])

conformance('an overflowing float literal is not a term', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'fact(p(1e999))',
  ]),
  stdout([]),
])

conformance('NaN is not a term', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    'fact(p(NaN))',
  ]),
  stdout([]),
])

conformance('zero and negative zero are equal floats', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args("--goal 'unify(-0.0, 0.0)' --goal 'compare(O, -0.0, 0.0)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "unify(-0.0, 0.0)",
    "compare('=', -0.0, 0.0)",
  ]),
])

conformance("a host comparison result is a boolean rather than a term", [
  spec("LS-SPEC.2.1, LS-SPEC.3.3"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "fact(p(1 < 2))",
  ]),
  stdout([
  ]),
])

conformance("a null host value is not a term", [
  spec("LS-SPEC.2.1"),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "fact(p(null))",
  ]),
  stdout([
  ]),
])

conformance('an atom and a compound of the same name are different terms', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args("--goal \"unify('f', f(1))\""),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a call without arguments is the atom of that name', [
  spec('LS-SPEC.2.1'),
  args("--goal \"identical(f(), 'f')\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "identical('f', 'f')",
  ]),
])

conformance('an atom has arity 0 and is its own name', [
  spec('LS-SPEC.2.1'),
  args("--goal \"functor('socrates', N, A)\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor('socrates', 'socrates', 0)",
  ]),
])

conformance('negative integers are exact at any size', [
  spec('LS-SPEC.2.1'),
  args("program.js --goal 'p(N)'"),
  file('program.js', [
    'fact(p(-123456789012345678901234567890n))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(-123456789012345678901234567890)',
  ]),
])

conformance('integers beyond the double range keep every digit when unified', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args("--goal 'unify(9007199254740993, 9007199254740992)'"),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('Infinity is not a term', [
  spec('LS-SPEC.2.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(Infinity))',
  ]),
  stdout([]),
])

conformance('negative infinity is not a term', [
  spec('LS-SPEC.2.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(-Infinity))',
  ]),
  stdout([]),
])

conformance('a nonfinite value given to float is rejected', [
  spec('LS-SPEC.2.1, LS-SPEC.3.3'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(float(Infinity)))',
  ]),
  stdout([]),
])

conformance('a boolean is not a term', [
  spec('LS-SPEC.2.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(true))',
  ]),
  stdout([]),
])

conformance('undefined is not a term', [
  spec('LS-SPEC.2.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p(undefined))',
  ]),
  stdout([]),
])

conformance('a variable named with a leading underscore is one variable throughout its clause', [
  spec('LS-SPEC.2.1, LS-SPEC.3.3'),
  args("program.js --goal 'pair(1, 2)' --goal 'pair(3, 3)'"),
  file('program.js', [
    'fact(pair(_Rest, _Rest))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'pair(3, 3)',
  ]),
])

conformance('integers and floats are distinct kinds', [
  spec('LS-SPEC.2.1'),
  args("--goal 'is_int(1)' --goal 'is_float(1.0)' --goal 'is_int(1.0)' --goal 'is_float(1)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is_int(1)',
    'is_float(1.0)',
  ]),
])

conformance('integer zero unifies with neither signed float zero', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args("--goal 'unify(0, 0.0)' --goal 'unify(0, -0.0)'"),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('nested compounds and lists unify through every level', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args("program.js --goal 't(f(g(X), [h(Y)]))'"),
  file('program.js', [
    'fact(t(f(g(1), [h(2)])))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    't(f(g(1), [h(2)]))',
  ]),
])

conformance('floats unify by their binary64 value', [
  spec('LS-SPEC.2.1, LS-SPEC.2.3'),
  args("--goal 'unify(0.1, 0.10000000000000001)' --goal 'unify(1.50, 1.5)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(0.1, 0.1)',
    'unify(1.5, 1.5)',
  ]),
])

conformance("functor constructs an atom at arity zero", [
  spec("LS-SPEC.2.1, LS-SPEC.4.3"),
  args("--goal 'functor(T, '\"'\"'atom'\"'\"', 0)'"),
  stderr('empty'),
  stdin([
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "functor('atom', 'atom', 0)",
  ]),
])

conformance('is_int holds for integers beyond the float range', [
  spec('LS-SPEC.2.1, LS-SPEC.4.3'),
  args('--goal "is_int(123456789012345678901234567890)" --goal "is_float(1e+300)" --goal "is_int(1e+300)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is_int(123456789012345678901234567890)',
    'is_float(1e+300)',
  ]),
])

conformance('number_chars reads an integer of any size exactly', [
  spec('LS-SPEC.2.1, LS-SPEC.4.3'),
  args('--goal "number_chars(N, [\'1\', \'2\', \'3\', \'4\', \'5\', \'6\', \'7\', \'8\', \'9\', \'0\', \'1\', \'2\', \'3\', \'4\', \'5\', \'6\', \'7\', \'8\', \'9\', \'0\'])"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "number_chars(12345678901234567890, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0'])",
  ]),
])

conformance('goal text rejects NaN', [
  spec('LS-SPEC.2.1, LS-SPEC.9.1'),
  args("--goal 'p(NaN)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a negative Infinity', [
  spec('LS-SPEC.2.1, LS-SPEC.9.1'),
  args("--goal 'p(-Infinity)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

// 2.2 Lists.
conformance('the atom [] is the empty list', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args("program.js --goal 'p([])'"),
  file('program.js', [
    'fact(p([]))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p([])',
  ]),
])

conformance('a list unifies with an open list', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args("program.js --goal 'p([H, ...T])'"),
  file('program.js', [
    'fact(p([1, 2, 3]))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p([1, 2, 3])',
  ]),
])

conformance("a list is a chain of '.' cells", [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args("program.js --goal 'p([H, ...T])'"),
  file('program.js', [
    "fact(p(['a', 'b']))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p(['a', 'b'])",
  ]),
])

conformance("the occurs check rejects a list containing its own tail", [
  spec("LS-SPEC.2.2, LS-SPEC.2.3"),
  args("--goal 'unify(T, [1, ...T])'"),
  stderr('empty'),
  stdin([
  ]),
  stdout([
    "// No answers: no instance of a goal holds.",
  ]),
])

conformance('a spread of a list literal denotes the same list', [
  spec('LS-SPEC.2.2'),
  args("--goal 'identical([1, ...[2]], [1, 2])'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'identical([1, 2], [1, 2])',
  ]),
])

conformance('several elements may precede a spread tail', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args("--goal 'unify([1, 2, ...T], [1, 2, 3, 4])'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify([1, 2, 3, 4], [1, 2, 3, 4])',
  ]),
])

conformance('a lone spread in a document is its tail itself', [
  spec('LS-SPEC.2.2'),
  args("--goal \"unify([...T], 'a')\" --goal 'identical([...[1]], [1])'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "unify('a', 'a')",
    'identical([1], [1])',
  ]),
])

conformance("the quoted atom '[]' is the empty list", [
  spec('LS-SPEC.2.2'),
  args("--goal \"identical('[]', [])\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'identical([], [])',
  ]),
])

conformance("functor sees a non-empty list as '.' of arity 2", [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args("--goal 'functor([1, 2], N, A)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor([1, 2], '.', 2)",
  ]),
])

conformance('univ splits a list into its head and tail', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args("--goal \"univ(['a', 'b'], L)\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "univ(['a', 'b'], ['.', 'a', ['b']])",
  ]),
])

conformance('the second argument of a list cell is its tail', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args("--goal 'arg(2, [1, 2, 3], T)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'arg(2, [1, 2, 3], [2, 3])',
  ]),
])

conformance("a '.' compound written with struct is a list", [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args("--goal \"unify(struct('.', 1, []), [X])\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify([1], [1])',
  ]),
])

conformance('a list and its nested struct spelling are identical', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args("--goal \"identical([1, 2], struct('.', 1, struct('.', 2, [])))\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'identical([1, 2], [1, 2])',
  ]),
])

conformance('the empty list is an atom and a non-empty list is a compound', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args("--goal 'is_atom([])' --goal 'is_compound([1])' --goal 'is_compound([])' --goal 'is_atom([1])'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is_atom([])',
    'is_compound([1])',
  ]),
])

conformance('an open list keeps its tail variable', [
  spec('LS-SPEC.2.2'),
  args("program.js --goal 'p(L)'"),
  file('program.js', [
    'fact(p([1, ...T]))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p([1, ...A])',
  ]),
])

conformance('an improper list keeps its non-list tail', [
  spec('LS-SPEC.2.2, LS-SPEC.3.3'),
  args("program.js --goal 'p(L)'"),
  file('program.js', [
    "fact(p(struct('.', 1, 'x')))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p([1, ...'x'])",
  ]),
])

conformance('lists of different lengths do not unify', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args("--goal 'unify([1, 2], [1, 2, 3])' --goal 'unify([1], [])'"),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a list does not unify with a compound of another name', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args("--goal 'unify([1], f(1, []))'"),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('nested lists are elements, not tails', [
  spec('LS-SPEC.2.2, LS-SPEC.2.3'),
  args("--goal 'unify([X, Y], [[1, 2], 3])'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify([[1, 2], 3], [[1, 2], 3])',
  ]),
])

conformance('a character list holds one atom per code point', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args("--goal \"atom_chars('a𐀀', L)\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_chars('a𐀀', ['a', '𐀀'])",
  ]),
])

conformance('a list of goals in an ordinary argument stays data', [
  spec('LS-SPEC.2.2, LS-SPEC.4.1'),
  file('program.js', [
    'fact(item([fail, missing(1)]))',
    'query(item(L))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "item(['fail', missing(1)])",
  ]),
])

conformance('standard order: lists compare head first, then tail', [
  spec('LS-SPEC.2.2, LS-SPEC.2.4'),
  args("--goal 'compare(O, [1], [1, 2])' --goal 'compare(O, [2], [1, 2])'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', [1], [1, 2])",
    "compare('>', [2], [1, 2])",
  ]),
])

conformance("standard order: a list sorts among arity-2 compounds by the name '.'", [
  spec('LS-SPEC.2.2, LS-SPEC.2.4'),
  args("--goal 'compare(O, [1], a(1, 2))' --goal \"compare(O, [1], struct('-', 1, 2))\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', [1], a(1, 2))",
    "compare('>', [1], struct('-', 1, 2))",
  ]),
])

conformance('standard order: a list follows every compound of arity 1', [
  spec('LS-SPEC.2.2, LS-SPEC.2.4'),
  args("--goal 'compare(O, [1], z(9))'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('>', [1], z(9))",
  ]),
])

conformance("struct('[]') is the empty list", [
  spec('LS-SPEC.2.2, LS-SPEC.3.3'),
  file('program.js', [
    "query(identical(struct('[]'), []))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'identical([], [])',
  ]),
])

conformance("struct('.', H, T) builds a list cell", [
  spec('LS-SPEC.2.2, LS-SPEC.3.3'),
  file('program.js', [
    "query(identical(struct('.', 1, [2]), [1, 2]))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'identical([1, 2], [1, 2])',
  ]),
])

conformance('a spread compound supplies the tail', [
  spec('LS-SPEC.2.2, LS-SPEC.3.3'),
  args("program.js --goal 'p(L)'"),
  file('program.js', [
    'fact(p([1, ...f(2)]))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p([1, ...f(2)])',
  ]),
])

conformance('spreading a variable before the last item is an error', [
  spec('LS-SPEC.2.2, LS-SPEC.3.3'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'fact(p([...T, 1]))',
  ]),
  stdout([
  ]),
])

conformance('identical sees two spellings of one list as the same term', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args('--goal "identical([1, 2], [1, ...[2]])" --goal "identical(\'[]\', [])"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'identical([1, 2], [1, 2])',
    'identical([], [])',
  ]),
])

conformance('type tests on lists, empty atoms and signed zero', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args('--goal "is_compound([])" --goal "is_ground([1, X])" --goal "is_ground([1, [2]])" --goal "is_nonvar(f(X))" --goal "is_atom(\'\')" --goal "is_atom(\'1\')" --goal "is_number(-0.0)"'),
  stdin([]),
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
  args('--goal "functor(1.5, N, A)" --goal "functor([], N, A)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'functor(1.5, 1.5, 0)',
    'functor([], [], 0)',
  ]),
])

conformance('functor builds an open list from the list constructor', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3, LS-SPEC.9.2'),
  args('--goal "functor(T, \'.\', 2)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "functor([A, ...B], '.', 2)",
  ]),
])

conformance('univ builds a list from the list constructor', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args('--goal "univ(T, [\'.\', 1, []])"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "univ([1], ['.', 1, []])",
  ]),
])

conformance('the empty list is an atom of two characters', [
  spec('LS-SPEC.2.2, LS-SPEC.4.3'),
  args('--goal "atom_length([], N)" --goal "atom_chars([], L)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'atom_length([], 2)',
    "atom_chars([], ['[', ']'])",
  ]),
])

conformance('a list whose tail is a list is written as one list', [
  spec('LS-SPEC.2.2, LS-SPEC.9.2'),
  file('program.js', [
    "fact(d([1, ...[2, ...[3]]]), d(struct('.', 1, struct('.', 2, []))), d(struct('.', 1, '[]')))",
    'query(d(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd([1, 2, 3])',
    'd([1, 2])',
    'd([1])',
  ]),
])

conformance("a '.' compound of arity 2 is written as a list, other arities with struct", [
  spec('LS-SPEC.2.2, LS-SPEC.9.2, LS-SPEC.9.3'),
  file('program.js', [
    "fact(d(struct('.', 1, 2)), d(struct('.', 1, 2.5)), d(struct('.', 1, -3)), d(struct('.', 'a', f('x'))))",
    "fact(d(struct('.', 1, struct('.', 2))), d(struct('.', 1, 2, 3)))",
    'query(d(X))',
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
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X))',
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
  args("--goal 'identical(-0.0, 0.0)' --goal 'not_identical(-0.0, 0.0)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not_identical(-0.0, 0.0)',
  ]),
])

conformance('signed zeros inside compounds unify but are not identical', [
  spec('LS-SPEC.2.3'),
  args("--goal 'unify(f(-0.0), f(0.0))' --goal 'identical(f(-0.0), f(0.0))'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(f(-0.0), f(0.0))',
  ]),
])

conformance('signed zeros inside lists unify but are not identical', [
  spec('LS-SPEC.2.3'),
  args("--goal 'unify([0.0], [-0.0])' --goal 'identical([0.0], [-0.0])'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify([0.0], [-0.0])',
  ]),
])

conformance('a variable bound to negative zero keeps the sign', [
  spec('LS-SPEC.2.3, LS-SPEC.9.2'),
  args("--goal 'unify(X, -0.0)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(-0.0, -0.0)',
  ]),
])

conformance('a repeated variable needs unifiable arguments', [
  spec('LS-SPEC.2.3'),
  args("--goal 'unify(f(X, X), f(1, 2))' --goal 'unify(f(X, X), f(1, Y))'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(f(1, 1), f(1, 1))',
  ]),
])

conformance('bindings made by one argument apply to the next', [
  spec('LS-SPEC.2.3'),
  args("--goal 'unify(f(X, Y, 3), f(Y, Z, Z))'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(f(3, 3, 3), f(3, 3, 3))',
  ]),
])

conformance('the occurs check applies across arguments', [
  spec('LS-SPEC.2.3'),
  args("--goal 'unify(f(X, Y), f(Y, g(X)))'"),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a variable unifies with itself', [
  spec('LS-SPEC.2.3'),
  args("--goal 'unify(X, X)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(A, A)',
  ]),
])

conformance('a variable unifies with a compound containing another variable', [
  spec('LS-SPEC.2.3'),
  args("--goal 'unify(X, f(Y))'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(f(A), f(A))',
  ]),
])

conformance('atoms unify by code points, not by normalized text', [
  spec('LS-SPEC.2.3'),
  args("--goal \"unify('é', 'e\\u0301')\""),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('an escaped atom unifies with the same text written literally', [
  spec('LS-SPEC.2.3'),
  args("--goal \"unify('\\u00e9', 'é')\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "unify('é', 'é')",
  ]),
])

conformance('a stated relation does not make its arguments identical', [
  spec('LS-SPEC.2.3'),
  file('program.js', [
    "fact(same('a', 'b'))",
    'query(same(X, Y), identical(X, Y))',
  ]),
  stdout([
    '// No answers: no query() instance holds.',
  ]),
])

conformance('not_unify holds only for terms that cannot unify', [
  spec('LS-SPEC.2.3, LS-SPEC.4.3'),
  args("--goal 'not_unify(f(X), f(1))' --goal 'not_unify(f(1), f(2))'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not_unify(f(1), f(2))',
  ]),
])

conformance('distinct unbound variables are not identical', [
  spec('LS-SPEC.2.3'),
  args("--goal 'identical(X, Y)'"),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('unify applies the occurs check', [
  spec('LS-SPEC.2.3, LS-SPEC.4.3'),
  args('--goal "unify(X, f(X))" --goal "unify([X], X)"'),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('unify keeps integers and floats apart, also inside compounds', [
  spec('LS-SPEC.2.3, LS-SPEC.4.3'),
  args('--goal "unify(1, 1.0)" --goal "unify(f(2), f(2.0))"'),
  stdin([]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('unify matches the two signed zeros', [
  spec('LS-SPEC.2.3, LS-SPEC.4.3'),
  args('--goal "unify(0.0, -0.0)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(0.0, -0.0)',
  ]),
])

conformance('not_unify holds for numbers of different kinds and under the occurs check', [
  spec('LS-SPEC.2.3, LS-SPEC.4.3'),
  args('--goal "not_unify(1, 1.0)" --goal "not_unify(X, f(X))" --goal "not_unify(0.0, -0.0)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not_unify(1, 1.0)',
    'not_unify(A, f(A))',
  ]),
])

conformance('identical tells signed zeros apart while eq does not', [
  spec('LS-SPEC.2.3, LS-SPEC.4.3'),
  args('--goal "identical(0.0, -0.0)" --goal "eq(0.0, -0.0)" --goal "not_identical(0.0, -0.0)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'eq(0.0, -0.0)',
    'not_identical(0.0, -0.0)',
  ]),
])

conformance('compare finds the signed zeros equal', [
  spec('LS-SPEC.2.3, LS-SPEC.2.4, LS-SPEC.4.3'),
  args('--goal "compare(O, -0.0, 0.0)"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('=', -0.0, 0.0)",
  ]),
])

conformance('the floats zero and negative zero are written apart', [
  spec('LS-SPEC.2.3, LS-SPEC.9.2'),
  file('program.js', [
    'fact(d(float(0)), d(float(-0)), d(float(0)))',
    'query(d(X))',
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
  file('program.js', [
    "query(compare(O, '\uffff', '\u{10000}'))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "compare('<', '￿', '𐀀')",
  ]),
])

conformance('standard order treats lone surrogates as their own code points', [
  spec('LS-SPEC.2.4'),
  file('program.js', [
    "query(compare(O, '\\ud800', '\\ue000'))",
    "query(compare(O, '\\ud800', '\\ud800\\udc00'))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "compare('<', '\\ud800', '')",
    "compare('<', '\\ud800', '𐀀')",
  ]),
])

conformance('standard order: a float precedes an integer of equal value', [
  spec('LS-SPEC.2.4'),
  args("--goal 'compare(O, 1.0, 1)' --goal 'compare(O, 1, 1.0)' --goal 'compare(O, 1, 1)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', 1.0, 1)",
    "compare('>', 1, 1.0)",
    "compare('=', 1, 1)",
  ]),
])

conformance('standard order: numbers by value, exactly', [
  spec('LS-SPEC.2.4'),
  args("--goal 'compare(O, 2, 1.5)' --goal 'compare(O, -1.5, -2)' --goal 'compare(O, 9007199254740993, 9007199254740992.0)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('>', 2, 1.5)",
    "compare('>', -1.5, -2)",
    "compare('>', 9007199254740993, 9007199254740992.0)",
  ]),
])

conformance('standard order: variables, numbers, atoms, compounds', [
  spec('LS-SPEC.2.4'),
  args('--goal \'compare(O, X, 1)\' --goal \'compare(O, 99, \'"\'"\'a\'"\'"\')\' --goal \'compare(O, \'"\'"\'zzz\'"\'"\', f(\'"\'"\'a\'"\'"\'))\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', A, 1)",
    "compare('<', 99, 'a')",
    "compare('<', 'zzz', f('a'))",
  ]),
])

conformance('standard order: atoms by code point', [
  spec('LS-SPEC.2.4'),
  args('--goal \'compare(O, \'"\'"\'B\'"\'"\', \'"\'"\'a\'"\'"\')\' --goal \'compare(O, \'"\'"\'ab\'"\'"\', \'"\'"\'b\'"\'"\')\' --goal \'compare(O, \'"\'"\'a\'"\'"\', \'"\'"\'ab\'"\'"\')\' --goal \'compare(O, \'"\'"\'é\'"\'"\', \'"\'"\'z\'"\'"\')\''),
  stdin([]),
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
  args('--goal \'compare(O, g(\'"\'"\'a\'"\'"\', \'"\'"\'b\'"\'"\'), f(\'"\'"\'a\'"\'"\'))\' --goal \'compare(O, f(\'"\'"\'b\'"\'"\'), g(\'"\'"\'a\'"\'"\'))\' --goal \'compare(O, f(\'"\'"\'a\'"\'"\', \'"\'"\'b\'"\'"\'), f(\'"\'"\'a\'"\'"\', \'"\'"\'c\'"\'"\'))\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('>', g('a', 'b'), f('a'))",
    "compare('<', f('b'), g('a'))",
    "compare('<', f('a', 'b'), f('a', 'c'))",
  ]),
])

conformance('standard order: distinct variables by name', [
  spec('LS-SPEC.2.4'),
  args("--goal 'compare(O, f(X), f(Y))' --goal 'compare(O, f(Y), f(X))' --goal 'compare(O, X, X)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', f(A), f(B))",
    "compare('>', f(B), f(A))",
    "compare('=', A, A)",
  ]),
])

conformance('standard order: a list is a compound of arity 2 named by a dot', [
  spec('LS-SPEC.2.4'),
  args("--goal \"compare(O, f('x', 'y'), [1])\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('>', f('x', 'y'), [1])",
  ]),
])

conformance('standard order: the empty list is an atom', [
  spec('LS-SPEC.2.4'),
  args("--goal \"compare(O, [], 'a')\" --goal \"compare(O, [], f(1))\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', [], 'a')",
    "compare('<', [], f(1))",
  ]),
])

conformance('standard order: signed float zeros precede integer zero', [
  spec('LS-SPEC.2.4'),
  args("--goal 'compare(O, -0.0, 0)' --goal 'compare(O, 0.0, 0)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', -0.0, 0)",
    "compare('<', 0.0, 0)",
  ]),
])

conformance('standard order: a large float is compared with an integer by its exact value', [
  spec('LS-SPEC.2.4'),
  args("--goal 'compare(O, 1e+300, 1000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('>', 1e+300, 1000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000)",
  ]),
])

conformance('standard order: negative numbers by value', [
  spec('LS-SPEC.2.4'),
  args("--goal 'compare(O, -2, -1.5)' --goal 'compare(O, -10, 3)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', -2, -1.5)",
    "compare('<', -10, 3)",
  ]),
])

conformance('standard order: unbounded integers by value', [
  spec('LS-SPEC.2.4'),
  args("--goal 'compare(O, 100000000000000000000000000000, 99999999999999999999999999999)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('>', 100000000000000000000000000000, 99999999999999999999999999999)",
  ]),
])

conformance('standard order: a numeric atom follows every number', [
  spec('LS-SPEC.2.4'),
  args("--goal \"compare(O, '0', 99999999999999999999)\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('>', '0', 99999999999999999999)",
  ]),
])

conformance('standard order: the empty atom precedes other atoms', [
  spec('LS-SPEC.2.4'),
  args("--goal \"compare(O, '', 'a')\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', '', 'a')",
  ]),
])

conformance('standard order: compound names by code point', [
  spec('LS-SPEC.2.4'),
  args("--goal \"compare(O, struct('B', 1), b(1))\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', B(1), b(1))",
  ]),
])

conformance('standard order: the first differing argument decides', [
  spec('LS-SPEC.2.4'),
  args("--goal \"compare(O, f(1, 'z'), f(2, 'a'))\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', f(1, 'z'), f(2, 'a'))",
  ]),
])

conformance('standard order: a variable argument precedes a bound one', [
  spec('LS-SPEC.2.4'),
  args("--goal 'compare(O, f(X, 2), f(1, 1))'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', f(A, 2), f(1, 1))",
  ]),
])

conformance('standard order: structurally equal terms compare equal', [
  spec('LS-SPEC.2.4'),
  args("--goal \"compare(O, f([1, 2.5], 'a'), f([1, 2.5], 'a'))\""),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('=', f([1, 2.5], 'a'), f([1, 2.5], 'a'))",
  ]),
])

conformance('standard order: variable names by code point, capitals first', [
  spec('LS-SPEC.2.4'),
  args("--goal 'compare(O, Z, a)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "compare('<', A, B)",
  ]),
])

conformance('findall_sorted collects every solution in the standard order', [
  spec('LS-SPEC.2.4, LS-SPEC.4.2'),
  args("program.js --goal 'findall_sorted(X, p(X), L)'"),
  file('program.js', [
    "fact(p('b'), p(2), p(f(1)), p('a'), p(float(1)), p(1), p(2))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "findall_sorted(A, p(A), [1.0, 1, 2, 2, 'a', 'b', f(1)])",
  ]),
])

conformance('compare orders variables, numbers, atoms, then compounds', [
  spec('LS-SPEC.2.4, LS-SPEC.4.3'),
  args('--goal "compare(O, X, 1)" --goal "compare(O, 2, \'a\')" --goal "compare(O, \'z\', f(1))" --goal "compare(O, f(1), \'z\')"'),
  stdin([]),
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
  args('--goal "compare(O, 1.0, 1)" --goal "compare(O, 1, 1.0)" --goal "compare(O, 2, 1.5)" --goal "compare(O, 9007199254740993, 9007199254740992.0)" --goal "compare(O, 1, 1)"'),
  stdin([]),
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
  args('--goal "compare(O, \'B\', \'a\')" --goal "compare(O, \'ab\', \'b\')" --goal "compare(O, \'Z\', [])" --goal "compare(O, \'é\', \'z\')"'),
  stdin([]),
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
  args('--goal "compare(O, g(1), f(1, 1))" --goal "compare(O, g(1), f(2))" --goal "compare(O, f(1, 2), f(1, 3))" --goal "compare(O, [1], f(1, 2))"'),
  stdin([]),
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
  args('--goal "atom_codes(A, [55357])"'),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_codes('\\ud83d', [55357])",
  ]),
])
