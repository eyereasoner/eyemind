// LS-SPEC 8. Evaluation and Conclusions. Goal search, forward evaluation and witnesses, resource bounds, external goals, contradictions, reported conclusions and proof generation.

// 8.1 Goal search.
conformance('derived facts are tried before program clauses', [
  spec('LS-SPEC.8.1'),
  args('--to eyemind program.jsonld --goal "p(X)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["source"]}},',
    '  {"@type": "Fact", "then": {"call": "q"}},',
    '  {"@type": "Rule", "and": ["q"], "then": {"call": "p", "args": ["derived"]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p('derived')",
    "p('source')",
  ]),
])

conformance('program clauses are tried in clause order', [
  spec('LS-SPEC.8.1'),
  args('--to eyemind program.jsonld --goal "p(X)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [3]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}}',
    ']}',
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
  args('--to eyemind --goal "p(Z)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "q", "args": [{"@id": "var:Y"}]}], "then": {"call": "p", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(1)',
    'p(A)',
  ]),
])

conformance('an arithmetic goal waits until a later goal of its body binds its expression', [
  spec('LS-SPEC.8.1, LS-SPEC.5.1'),
  args('--to eyemind --goal "total(T)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "price", "args": [3]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "is", "args": [{"@id": "var:T"}, {"call": "add", "args": [{"@id": "var:P"}, 1]}]}, {"call": "price", "args": [{"@id": "var:P"}]}], "then": {"call": "total", "args": [{"@id": "var:T"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'total(4)',
  ]),
])

conformance('goals set aside are tried again in written order before each next goal', [
  spec('LS-SPEC.8.1'),
  args('--to eyemind --goal "r(A)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "is", "args": [{"@id": "var:A"}, {"call": "add", "args": [{"@id": "var:B"}, 1]}]}, {"call": "is", "args": [{"@id": "var:B"}, {"call": "add", "args": [{"@id": "var:C"}, 1]}]}, {"call": "unify", "args": [{"@id": "var:C"}, 1]}], "then": {"call": "r", "args": [{"@id": "var:A"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'r(3)',
  ]),
])

conformance('a goal set aside runs as soon as it can, before the next written goal', [
  spec('LS-SPEC.8.1, LS-SPEC.7.5'),
  args('--to eyemind --goal "o(A)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "is", "args": [{"@id": "var:A"}, {"call": "add", "args": [{"@id": "var:B"}, 1]}]}, {"call": "unify", "args": [{"@id": "var:B"}, 1]}, {"call": "is_nonvar", "args": [{"@id": "var:A"}]}], "then": {"call": "o", "args": [{"@id": "var:A"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'o(2)',
  ]),
])

conformance('a called variable waits until a later goal binds it', [
  spec('LS-SPEC.8.1, LS-SPEC.4.1'),
  args('--to eyemind --goal "r(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"@id": "var:G"}, {"call": "unify", "args": [{"@id": "var:G"}, {"call": "p", "args": [{"@id": "var:X"}]}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'r(1)',
  ]),
])

conformance('a goal that still waits when its body ends raises its error', [
  spec('LS-SPEC.8.1, LS-SPEC.5.1'),
  args('--goal "stuck(T)" program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "is", "args": [{"@id": "var:T"}, {"call": "add", "args": [{"@id": "var:P"}, 1]}]}, {"call": "unify", "args": [{"@id": "var:T"}, 5]}], "then": {"call": "stuck", "args": [{"@id": "var:T"}]}}',
    ']}',
  ]),
])

conformance('a goal set aside in an inner body does not wait for the body around it', [
  spec('LS-SPEC.8.1, LS-SPEC.4.2'),
  args('--goal "inner(T)" program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "price", "args": [3]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "call", "args": [{"call": "is", "args": [{"@id": "var:T"}, {"call": "add", "args": [{"@id": "var:P"}, 1]}]}]}, {"call": "price", "args": [{"@id": "var:P"}]}], "then": {"call": "inner", "args": [{"@id": "var:T"}]}}',
    ']}',
  ]),
])

conformance('a forward rule body waits as a backward one does', [
  spec('LS-SPEC.8.1, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "price", "args": [3]}},',
    '  {"@type": "Rule", "and": [{"call": "is", "args": [{"@id": "var:T"}, {"call": "add", "args": [{"@id": "var:P"}, 1]}]}, {"call": "price", "args": [{"@id": "var:P"}]}], "then": {"call": "total", "args": [{"@id": "var:T"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'total(4)',
  ]),
])

conformance('a proof of a body whose goal waited checks', [
  spec('LS-SPEC.8.1, LS-SPEC.10.2, LS-SPEC.11.4'),
  args('--prove-and-check program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "price", "args": [3]}},',
    '  {"@type": "Rule", "and": [{"call": "is", "args": [{"@id": "var:T"}, {"call": "add", "args": [{"@id": "var:P"}, 1]}]}, {"call": "not", "args": [{"call": "cheap", "args": [{"@id": "var:T"}]}]}, {"call": "price", "args": [{"@id": "var:P"}]}], "then": {"call": "total", "args": [{"@id": "var:T"}]}},',
    '  {"@type": "Query", "and": [{"call": "total", "args": [{"@id": "var:T"}]}], "then": {"call": "total", "args": [{"@id": "var:T"}]}}',
    ']}',
  ]),
])

conformance('derived facts are tried in the order they were derived', [
  spec('LS-SPEC.8.1, LS-SPEC.8.2'),
  args('--to eyemind --goal "p(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "s", "args": [1]}},',
    '  {"@type": "Rule", "and": ["q"], "then": {"call": "p", "args": ["late"]}},',
    '  {"@type": "Rule", "and": [{"call": "s", "args": [{"@id": "var:X"}]}], "then": [{"call": "p", "args": ["early"]}, {"call": "q"}]}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p('early')",
    "p('late')",
  ]),
])

conformance('a backward rule body meets derived facts before program facts', [
  spec('LS-SPEC.8.1'),
  args('--to eyemind --goal "a(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "b", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "s"}},',
    '  {"@type": "Rule", "and": ["s"], "then": {"call": "b", "args": [2]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "b", "args": [{"@id": "var:X"}]}], "then": {"call": "a", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'a(2)',
    'a(1)',
  ]),
])

conformance('a conjunction is searched depth-first, left to right', [
  spec('LS-SPEC.8.1'),
  args('--to eyemind --goal "[a(X), b(Y)]" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "a", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "b", "args": ["x"]}},',
    '  {"@type": "Fact", "then": {"call": "b", "args": ["y"]}}',
    ']}',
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
  args('--to eyemind --goal "two(P, Q)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "same", "args": [{"@id": "var:X"}, {"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "same", "args": [{"@id": "var:A"}, 1]}, {"call": "same", "args": [{"@id": "var:B"}, 2]}], "then": {"call": "two", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'two(1, 2)',
  ]),
])

conformance('an appended backward clause answers in its clause position, by instance creation order', [
  spec('LS-SPEC.8.1, LS-SPEC.6.2'),
  args('--to eyemind --goal "v(Y)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "k", "args": ["b"]}},',
    '  {"@type": "Fact", "then": {"call": "k", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "k", "args": [{"@id": "var:X"}]}], "then": {"call": "implied_by", "args": [{"call": "v", "args": [{"@id": "var:X"}]}, "true"]}},',
    '  {"@type": "Fact", "then": {"call": "v", "args": ["z"]}}',
    ']}',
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
  args('--to eyemind --goal "v(A, B)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "k", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "k", "args": [{"@id": "var:X"}]}], "then": {"call": "implied_by", "args": [{"call": "v", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}, {"call": "w", "args": [{"@id": "var:Y"}]}]}},',
    '  {"@type": "Fact", "then": {"call": "w", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "w", "args": ["b"]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "v(1, 'a')",
    "v(1, 'b')",
  ]),
])

conformance('the occurs check applies when a goal meets a fact', [
  spec('LS-SPEC.8.1, LS-SPEC.2.3'),
  args('--to eyemind --goal "loop(Y, f(Y))" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "loop", "args": [{"@id": "var:X"}, {"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a tabled left-recursive rule ends on a cyclic graph', [
  spec('LS-SPEC.8.1'),
  args('--to eyemind program.jsonld --goal "path(\'a\', Y)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Tabled", "call": "path", "arity": 2},',
    '  {"@type": "Fact", "then": {"call": "edge", "args": ["a", "b"]}},',
    '  {"@type": "Fact", "then": {"call": "edge", "args": ["b", "a"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "path", "args": [{"@id": "var:X"}, {"@id": "var:Z"}]}, {"call": "edge", "args": [{"@id": "var:Z"}, {"@id": "var:Y"}]}], "then": {"call": "path", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "edge", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "path", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "path('a', 'a')",
    "path('a', 'b')",
  ]),
])

conformance('a tabled call gives each answer once, in the standard order', [
  spec('LS-SPEC.8.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Tabled", "call": "p", "arity": 1},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [3]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Rule", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "p", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}], "then": {"call": "all", "args": [{"@id": "var:L"}]}},',
    '  {"@type": "Rule", "and": [{"call": "once", "args": [{"call": "p", "args": [{"@id": "var:X"}]}]}], "then": {"call": "first", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'first(1)',
    'all([1, 2, 3])',
  ]),
])

conformance('a tabled call answers from the facts derived so far', [
  spec('LS-SPEC.8.1, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Tabled", "call": "reach", "arity": 2},',
    '  {"@type": "Fact", "then": {"call": "e", "args": ["a", "b"]}},',
    '  {"@type": "Fact", "then": {"call": "e", "args": ["b", "c"]}},',
    '  {"@type": "Fact", "then": {"call": "e", "args": ["c", "d"]}},',
    '  {"@type": "Rule", "and": [{"call": "e", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "link", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "link", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "reach", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "reach", "args": [{"@id": "var:X"}, {"@id": "var:Z"}]}, {"call": "link", "args": [{"@id": "var:Z"}, {"@id": "var:Y"}]}], "then": {"call": "reach", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Rule", "and": [{"call": "reach", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}, {"call": "reach", "args": [{"@id": "var:Y"}, {"@id": "var:Z"}]}], "then": {"call": "link", "args": [{"@id": "var:X"}, {"@id": "var:Z"}]}},',
    '  {"@type": "Query", "and": [{"call": "reach", "args": ["a", {"@id": "var:Y"}]}], "then": {"call": "reach", "args": ["a", {"@id": "var:Y"}]}}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Tabled", "call": "p", "arity": 1},',
    '  {"@type": "BackwardRule", "and": ["true"], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([]),
  stderr('nonempty'),
])

conformance('a group of tabled calls is complete only when none of them gains an answer', [
  spec('LS-SPEC.8.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Tabled", "call": "s", "arity": 1},',
    '  {"@type": "Tabled", "call": "t", "arity": 1},',
    '  {"@type": "Fact", "then": {"call": "base", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "next", "args": [1, 2]}},',
    '  {"@type": "Fact", "then": {"call": "next", "args": [2, 3]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "t", "args": [{"@id": "var:X"}]}, {"call": "gt", "args": [{"@id": "var:X"}, 2]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "base", "args": [{"@id": "var:X"}]}], "then": {"call": "t", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "t", "args": [{"@id": "var:Y"}]}, {"call": "next", "args": [{"@id": "var:Y"}, {"@id": "var:X"}]}], "then": {"call": "t", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "s", "args": [{"@id": "var:X"}]}], "then": {"call": "t", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "s", "args": [{"@id": "var:X"}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    's(3)',
  ]),
])

conformance('a call table keeps repeated answers', [
  spec('LS-SPEC.8.1, LS-SPEC.10.3'),
  args('--to eyemind --proof --goal "q(1)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "r", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "r", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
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
  args('--to eyemind --proof --goal "q(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "seed"}},',
    '  {"@type": "Rule", "and": ["seed"], "then": [{"call": "p", "args": ["a\\u0001\\u0000a\\u0001b", "c"]}, {"call": "p", "args": ["a", "b\\u0001\\u0000a\\u0001c"]}]}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "p('a', 'b\\u0001\\u0000a\\u0001c')",
    "p('a\\u0001\\u0000a\\u0001b', 'c')",
  ]),
])

conformance('a forward rule\'s conclusions feed rules in later rounds', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "b", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'b(1)',
    'c(1)',
  ]),
])

conformance('forward rules close over cycles', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "edge", "args": ["a", "b"]}},',
    '  {"@type": "Fact", "then": {"call": "edge", "args": ["b", "a"]}},',
    '  {"@type": "Rule", "and": [{"call": "edge", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "path", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Rule", "and": [{"call": "path", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}, {"call": "edge", "args": [{"@id": "var:Y"}, {"@id": "var:Z"}]}], "then": {"call": "path", "args": [{"@id": "var:X"}, {"@id": "var:Z"}]}}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// No conclusions: the program derives no facts.',
  ]),
])

conformance('an unbound head variable becomes a Skolem term of its own per activation', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "person", "args": ["ann"]}},',
    '  {"@type": "Fact", "then": {"call": "person", "args": ["bob"]}},',
    '  {"@type": "Rule", "and": [{"call": "person", "args": [{"@id": "var:X"}]}], "then": {"call": "has_parent", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Rule", "and": [{"call": "has_parent", "args": [{"@id": "var:X"}, {"@id": "var:P"}]}, {"call": "has_parent", "args": [{"@id": "var:Y"}, {"@id": "var:P"}]}, {"call": "not_identical", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "siblings", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "has_parent('ann', skolem(3, 'Y', ['ann']))",
    "has_parent('bob', skolem(3, 'Y', ['bob']))",
  ]),
])

conformance('activations giving the same head instance share their Skolem terms', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a", 1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a", 2]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:B"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q('a', skolem(3, 'B', ['a']))",
  ]),
])

conformance('each rule has Skolem terms of its own', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a", 1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:B"}]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "q2", "args": [{"@id": "var:X"}, {"@id": "var:B"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q('a', skolem(2, 'B', ['a']))",
    "q2('a', skolem(3, 'B', ['a']))",
  ]),
])

conformance('a Skolem term a head variable stands for is named after it in any order', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:Y"}]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:Y"}, {"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(skolem(2, 'X', []), skolem(2, 'Y', []))",
    "r(skolem(3, 'Y', []), skolem(3, 'X', []))",
  ]),
])

conformance('head variables sharing a Skolem term are named by the first', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "same", "args": [{"@id": "var:Z"}, {"@id": "var:Z"}]}},',
    '  {"@type": "Rule", "and": [{"call": "same", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}], "then": {"call": "r", "args": [{"@id": "var:B"}, {"@id": "var:A"}, {"@id": "var:_"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "r(skolem(2, 'B', []), skolem(2, 'B', []), skolem(2, '_0', []))",
  ]),
])

conformance('a brought-in variable keeps its name when free and is numbered otherwise', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"call": "f", "args": [{"@id": "var:Y"}, {"@id": "var:Y1"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(f(skolem(2, 'Y2', []), skolem(2, 'Y1', [])), skolem(2, 'Y', []))",
  ]),
])

conformance('a rule that keeps meeting new activations exceeds the bound', [
  spec('LS-SPEC.8.2, LS-SPEC.8.3'),
  args('--to eyemind --max-iterations 10 program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "person", "args": ["ann"]}},',
    '  {"@type": "Rule", "and": [{"call": "person", "args": [{"@id": "var:X"}]}], "then": [{"call": "has_parent", "args": [{"@id": "var:X"}, {"@id": "var:P"}]}, {"call": "person", "args": [{"@id": "var:P"}]}]}',
    ']}',
  ]),
  stdout([]),
])

conformance('the same activation in a later round gets the same Skolem terms', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "person", "args": ["ann"]}},',
    '  {"@type": "Rule", "and": [{"call": "person", "args": [{"@id": "var:X"}]}], "then": {"call": "has_parent", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Rule", "and": [{"call": "has_parent", "args": [{"@id": "var:X"}, {"@id": "var:P"}]}], "then": {"call": "known", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "has_parent('ann', skolem(2, 'Y', ['ann']))",
    "known('ann')",
  ]),
])

conformance('Skolem terms are shared across the heads of one activation', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "person", "args": ["ann"]}},',
    '  {"@type": "Rule", "and": [{"call": "person", "args": [{"@id": "var:X"}]}], "then": [{"call": "r", "args": [{"@id": "var:X"}, {"@id": "var:Y"}, {"@id": "var:Z"}, {"@id": "var:Y"}]}, {"call": "s", "args": [{"@id": "var:Z"}]}]}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "r('ann', skolem(2, 'Y', ['ann']), skolem(2, 'Z', ['ann']), skolem(2, 'Y', ['ann']))",
    "s(skolem(2, 'Z', ['ann']))",
  ]),
])

conformance('query reports each instance once', [
  spec('LS-SPEC.8.2, LS-SPEC.8.6'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(1)',
    'p(2)',
  ]),
])

conformance('goals replace the program\'s own queries', [
  spec('LS-SPEC.8.2, LS-SPEC.8.6'),
  args('--to eyemind program.jsonld --goal "q(Y)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'q(1)',
  ]),
])

conformance('a contradiction stops reasoning and prints what was derived', [
  spec('LS-SPEC.8.2, LS-SPEC.8.5, LS-SPEC.8.6'),
  args('--to eyemind program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "q", "args": [{"@id": "var:X"}]}]},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    'q(1)',
    "'false'",
  ]),
])

conformance('a contradiction stops the rules after it', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Contradiction", "and": [{"call": "p", "args": [1]}]},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "'false'",
  ]),
])

conformance('witness arguments follow the first occurrence of head variables across heads', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1, 2]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": [{"call": "q", "args": [{"@id": "var:Y"}, {"@id": "var:W"}]}, {"call": "r", "args": [{"@id": "var:X"}, {"@id": "var:W"}]}]}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(2, skolem(2, 'W', [2, 1]))",
    "r(1, skolem(2, 'W', [2, 1]))",
  ]),
])

conformance('a witness argument may be a compound holding a list', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"call": "f", "args": [1, {"list": [2, 3]}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:W"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(f(1, [2, 3]), skolem(2, 'W', [f(1, [2, 3])]))",
  ]),
])

conformance('a universal program fact does not suppress a ground derived instance', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "q", "args": [{"@id": "var:Y"}]}], "then": {"call": "p", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'p(1)',
  ]),
])

conformance('a later clause in the same round sees an earlier clause\'s conclusions', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "b", "args": [{"@id": "var:X"}]}]},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    'b(1)',
    "'false'",
  ]),
])

conformance('an earlier clause sees a later clause\'s conclusions in the next round', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Contradiction", "and": [{"call": "b", "args": [{"@id": "var:X"}]}]},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    'b(1)',
    'c(1)',
    "'false'",
  ]),
])

conformance('a clause\'s conclusions are published after all its solutions are found', [
  spec('LS-SPEC.8.2, LS-SPEC.8.1'),
  args('--to eyemind program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "lt", "args": [{"@id": "var:X"}, 3]}, {"call": "is", "args": [{"@id": "var:Y"}, {"call": "add", "args": [{"@id": "var:X"}, 1]}]}], "then": {"call": "n", "args": [{"@id": "var:Y"}]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}], "then": {"call": "seen", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "n", "args": [3]}]}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'q(1)',
  ]),
])

conformance('a query of three goals reports one flat conjunction', [
  spec('LS-SPEC.8.2, LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "r", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}, {"call": "r", "args": [{"@id": "var:X"}]}], "then": {"call": "and", "args": [{"call": "and", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}, {"call": "r", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'and(p(1), q(1), r(1))',
  ]),
])

conformance('a query is not run when goals are given', [
  spec('LS-SPEC.8.2, LS-SPEC.8.4'),
  args('--to eyemind --goal "p(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "is", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "is", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(1)',
  ]),
])

conformance('an error in a query fails the run', [
  spec('LS-SPEC.8.2, LS-SPEC.8.6'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "is", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "is", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a rule publishes its conclusions solution by solution, heads in order', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "b", "args": [{"@id": "var:X"}]}]}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "f", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "f", "args": ["b"]}},',
    '  {"@type": "Fact", "then": {"call": "e", "args": ["b", "a"]}},',
    '  {"@type": "RestrictedRule", "and": [{"call": "f", "args": [{"@id": "var:X"}]}], "then": {"call": "h", "args": [{"@id": "var:W"}]}},',
    '  {"@type": "RestrictedRule", "and": [{"call": "f", "args": [{"@id": "var:Y"}]}], "then": [{"call": "g", "args": [{"@id": "var:Y"}, {"@id": "var:W"}]}, {"call": "h", "args": [{"@id": "var:W"}]}]}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "f", "args": ["a"]}},',
    '  {"@type": "RestrictedRule", "and": [{"call": "f", "args": [{"@id": "var:X"}]}], "then": {"call": "h", "args": [{"@id": "var:W"}]}},',
    '  {"@type": "Rule", "and": [{"call": "g", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "h", "args": [{"@id": "var:Y"}]}},',
    '  {"@type": "RestrictedRule", "and": [{"call": "f", "args": [{"@id": "var:X"}]}], "then": {"call": "g", "args": [{"@id": "var:X"}, {"@id": "var:W"}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a witness is the value of its head variable in the bindings', [
  spec('LS-SPEC.8.2, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "person", "args": ["ann"]}},',
    '  {"@type": "Rule", "and": [{"call": "person", "args": [{"@id": "var:X"}]}], "then": {"call": "has", "args": [{"@id": "var:X"}, {"@id": "var:T"}]}}',
    ']}',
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
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "person", "args": ["ann"]}},',
    '  {"@type": "Rule", "and": [{"call": "person", "args": [{"@id": "var:X"}]}], "then": [{"call": "has", "args": [{"@id": "var:X"}, {"@id": "var:T"}]}, {"call": "owns", "args": [{"@id": "var:T"}, {"@id": "var:X"}]}]}',
    ']}',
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
  args('--check-proof proof.js program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "person", "args": ["ann"]}},',
    '  {"@type": "Rule", "and": [{"call": "person", "args": [{"@id": "var:X"}]}], "then": {"call": "has", "args": [{"@id": "var:X"}, {"@id": "var:T"}]}}',
    ']}',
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
  args('--check-proof proof.js program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "person", "args": ["ann"]}},',
    '  {"@type": "Rule", "and": [{"call": "person", "args": [{"@id": "var:X"}]}], "then": {"call": "has", "args": [{"@id": "var:X"}, {"@id": "var:T"}]}}',
    ']}',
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

conformance('a Skolem term has the values of the head\'s other variables as arguments', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "edge", "args": ["a", "b", 3]}},',
    '  {"@type": "Rule", "and": [{"call": "edge", "args": [{"@id": "var:X"}, {"@id": "var:Y"}, {"@id": "var:W"}]}], "then": {"call": "via", "args": [{"@id": "var:Y"}, {"@id": "var:_"}, {"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "via('b', skolem(2, '_0', ['b', 'a']), 'a')",
  ]),
])

conformance('anonymous head variables receive witnesses named in textual order', [
  spec('LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:_"}, {"@id": "var:X"}, {"@id": "var:_"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(skolem(2, '_0', [1]), 1, skolem(2, '_1', [1]))",
  ]),
])

// 8.3 Resource bounds.
conformance('exceeding max-depth is an error', [
  spec('LS-SPEC.8.3'),
  args('--to eyemind program.jsonld --goal "\'p\'" --max-depth 10'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": ["p"], "then": {"call": "p"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('exceeding max-iterations is an error', [
  spec('LS-SPEC.8.3'),
  args('--to eyemind program.jsonld --max-iterations 3'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [0]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:N"}]}, {"call": "is", "args": [{"@id": "var:M"}, {"call": "add", "args": [{"@id": "var:N"}, 1]}]}], "then": {"call": "n", "args": [{"@id": "var:M"}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('exceeding max-inferences is an error', [
  spec('LS-SPEC.8.3'),
  args('--to eyemind program.jsonld --max-inferences 1'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('bounds large enough change nothing', [
  spec('LS-SPEC.8.3'),
  args('--to eyemind program.jsonld --max-depth 5 --max-iterations 5 --max-inferences 100'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [0]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:N"}]}, {"call": "lt", "args": [{"@id": "var:N"}, 3]}, {"call": "is", "args": [{"@id": "var:M"}, {"call": "add", "args": [{"@id": "var:N"}, 1]}]}], "then": {"call": "n", "args": [{"@id": "var:M"}]}}',
    ']}',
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
  args('--to eyemind --max-depth 20 program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "s", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "loop", "args": [{"@id": "var:X"}]}], "then": {"call": "loop", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "s", "args": [{"@id": "var:X"}]}, {"call": "loop", "args": [{"@id": "var:X"}]}], "then": {"call": "t", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('max-inferences bounds the search of a goal', [
  spec('LS-SPEC.8.3, LS-SPEC.8.4'),
  args('--to eyemind --max-inferences 2 --goal "[p(X), p(Y), p(Z)]" program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('max-inferences bounds an endless backward search', [
  spec('LS-SPEC.8.3'),
  args('--to eyemind --max-inferences 100 --goal "p()" program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": ["p"], "then": {"call": "p"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('the largest safe bounds are accepted', [
  spec('LS-SPEC.8.3'),
  args('--to eyemind --max-depth 9007199254740991 --max-iterations 9007199254740991 --max-inferences 9007199254740991 program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
  ]),
])

conformance('a fractional round bound is rejected', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--to eyemind --max-iterations 2.5 program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a zero round bound is rejected', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--to eyemind --max-iterations 0 program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('max_iterations counts the final round that adds nothing', [
  spec('LS-SPEC.8.3'),
  args('--to eyemind --max-iterations 1 program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [0]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [0]}], "then": {"call": "n", "args": [1]}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('two rounds suffice for one productive round', [
  spec('LS-SPEC.8.3'),
  args('--to eyemind --max-iterations 2 program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [0]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [0]}], "then": {"call": "n", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'n(1)',
  ]),
])

conformance('max_depth counts the rule bodies a goal is nested in', [
  spec('LS-SPEC.8.3'),
  args('--to eyemind --max-depth 1 --goal "q(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'q(1)',
  ]),
])

conformance('max_depth stops a goal nested one rule body too deep', [
  spec('LS-SPEC.8.3'),
  args('--to eyemind --max-depth 1 --goal "r(X)" program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('max_inferences counts a conjunction as a goal started', [
  spec('LS-SPEC.8.3'),
  args('--to eyemind --max-inferences 2 --goal "[p(X), p(Y)]" program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('three inferences answer a conjunction of two goals', [
  spec('LS-SPEC.8.3'),
  args('--to eyemind --max-inferences 3 --goal "[p(X), p(Y)]" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(p(1), p(1))',
  ]),
])

conformance('a bound error writes no conclusions, not even earlier answers', [
  spec('LS-SPEC.8.3'),
  args('--to eyemind --max-depth 50 --goal "n(X)" --goal "loop(1)" program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [0]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "lt", "args": [{"@id": "var:X"}, 2]}, {"call": "is", "args": [{"@id": "var:Y"}, {"call": "add", "args": [{"@id": "var:X"}, 1]}]}], "then": {"call": "n", "args": [{"@id": "var:Y"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "loop", "args": [{"@id": "var:X"}]}], "then": {"call": "loop", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('a bound must be a positive integer', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--to eyemind program.jsonld --max-depth 0'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('a bound must be an integer', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--to eyemind program.jsonld --max-inferences many'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('a bound must be exactly representable as a safe integer', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--to eyemind program.jsonld --max-inferences 9007199254740992'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('an overflowing bound is rejected instead of disabling the limit', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--to eyemind program.jsonld --max-depth 9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('--max-depth stops runaway recursion with an error', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--to eyemind program.jsonld --goal "p(1)" --max-depth 10'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
]),
])

conformance('--max-iterations bounds the forward rounds', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--to eyemind program.jsonld --max-iterations 5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [0]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "is", "args": [{"@id": "var:Y"}, {"call": "add", "args": [{"@id": "var:X"}, 1]}]}], "then": {"call": "n", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
]),
])

conformance('--max-inferences bounds the goals started', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--to eyemind program.jsonld --max-inferences 50'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [0]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "is", "args": [{"@id": "var:Y"}, {"call": "add", "args": [{"@id": "var:X"}, 1]}]}], "then": {"call": "n", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
]),
])

conformance('-c applies reasoning bounds to proof generation', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--to eyemind -c --max-iterations 5 program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [0]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "is", "args": [{"@id": "var:Y"}, {"call": "add", "args": [{"@id": "var:X"}, 1]}]}], "then": {"call": "n", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
]),
])

conformance('the largest safe integer is an accepted bound', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--to eyemind program.jsonld --max-iterations 9007199254740991'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "// Conclusions: the facts the program derives, in the order derived.",
    "q(1)",
  ]),
])

conformance('a negative bound is rejected', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--to eyemind program.jsonld --max-iterations -5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
]),
])

conformance('a fractional bound is rejected', [
  spec('LS-SPEC.8.3, README.command-line'),
  args('--to eyemind program.jsonld --max-depth 2.5'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
]),
])

// 8.4 External goals.
conformance('an answer is reported once across all goals of a run', [
  spec('LS-SPEC.8.4'),
  args('--to eyemind --goal "is(X, add(2, 3))" --goal "is(5, add(2, 3))" --goal "is(Y, add(2, 3))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is(5, add(2, 3))',
  ]),
])

conformance('several goals are answered in turn', [
  spec('LS-SPEC.8.4'),
  args('--to eyemind program.jsonld --goal "q(X)" --goal "p(X)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'q(2)',
    'p(1)',
  ]),
])

conformance('a goal with no solution has no conclusion', [
  spec('LS-SPEC.8.4, LS-SPEC.8.6'),
  args('--to eyemind program.jsonld --goal "p(2)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('goal answers suppress a repeated derivation', [
  spec('LS-SPEC.8.4, LS-SPEC.7.5'),
  args('--to eyemind --goal "b(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'b(1)',
  ]),
])

conformance('an answer identical up to renaming to an earlier goal\'s answer is not repeated', [
  spec('LS-SPEC.8.4'),
  args('--to eyemind --goal "p(A)" --goal "p(B)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(A)',
  ]),
])

conformance('answers that are not renamings of each other are all reported', [
  spec('LS-SPEC.8.4, LS-SPEC.9.4'),
  args('--to eyemind --goal "p(A, A)" --goal "p(A, B)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(A, A)',
    'p(B, C)',
  ]),
])

conformance('a disjunctive goal reports each instance of the whole disjunction', [
  spec('LS-SPEC.8.4'),
  args('--to eyemind --goal "or(p(X), q(X))" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'or(p(1), q(1))',
    'or(p(2), q(2))',
  ]),
])

conformance('a collection goal reports its list', [
  spec('LS-SPEC.8.4'),
  args('--to eyemind --goal "findall(X, p(X), L)" program.jsonld'),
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

conformance('a negation goal is reported when its goal has no solution', [
  spec('LS-SPEC.8.4'),
  args('--to eyemind --goal "not(p(3))" --goal "not(p(1))" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(p(3))',
  ]),
])

conformance('an external goal may call a goal an earlier conjunct binds', [
  spec('LS-SPEC.8.4, LS-SPEC.4.2'),
  args('--to eyemind --goal "[unify(G, p(X)), call(G)]" program.jsonld'),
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

conformance('an error in an external goal fails the run', [
  spec('LS-SPEC.8.4'),
  args('--to eyemind --goal "is(X, Y)" program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('goals are asked after the forward closure is complete', [
  spec('LS-SPEC.8.4, LS-SPEC.8.1'),
  args('--to eyemind --goal "findall(X, n(X), L)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [0]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "lt", "args": [{"@id": "var:X"}, 3]}, {"call": "is", "args": [{"@id": "var:Y"}, {"call": "add", "args": [{"@id": "var:X"}, 1]}]}], "then": {"call": "n", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, n(A), [1, 2, 3, 0])',
  ]),
])

conformance('separate goals share no variables', [
  spec('LS-SPEC.8.4'),
  args('--to eyemind --goal "p(X)" --goal "q(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(1)',
    'q(2)',
  ]),
])

conformance('a duplicate backward rule is unused when its answer was already reported', [
  spec('LS-SPEC.8.4, README.unused-clauses'),
  args('--unused --goal "q(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "unused(line(3), implied_by(q(X), p(X)))",
  ]),
])

// 8.5 Contradictions.
conformance('a contradiction overrides goals', [
  spec('LS-SPEC.8.5, LS-SPEC.8.6'),
  args('--to eyemind program.jsonld --goal "p(X)"'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "q", "args": [{"@id": "var:X"}]}]}',
    ']}',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    'q(1)',
    "'false'",
  ]),
])

conformance('a contradiction that never holds changes nothing', [
  spec('LS-SPEC.8.5'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "q", "args": [2]}]}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
  ]),
])

conformance('a contradiction in a higher stratum halts after the lower strata', [
  spec('LS-SPEC.8.5, LS-SPEC.6.1, LS-SPEC.8.6'),
  args('--to eyemind program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Contradiction", "and": [{"call": "not", "args": [{"call": "c", "args": [2]}]}]},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    'c(1)',
    "'false'",
  ]),
])

conformance('a contradiction with several solutions concludes false once', [
  spec('LS-SPEC.8.5, LS-SPEC.8.6'),
  args('--to eyemind program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Contradiction", "and": [{"call": "p", "args": [{"@id": "var:X"}]}]}',
    ']}',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "'false'",
  ]),
])

conformance('a contradiction\'s step uses each goal of its array body', [
  spec('LS-SPEC.8.5, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}},',
    '  {"@type": "Contradiction", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}',
    ']}',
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

conformance('a halted proof\'s step keeps a negation as a use', [
  spec('LS-SPEC.8.5, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "order", "args": ["o1"]}},',
    '  {"@type": "Contradiction", "and": [{"call": "order", "args": [{"@id": "var:O"}]}, {"call": "not", "args": [{"call": "paid", "args": [{"@id": "var:O"}]}]}]}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p"}},',
    '  {"@type": "Contradiction", "and": ["p"]}',
    ']}',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "'false'",
  ]),
])

conformance('-c keeps the halt code 65 when its proof checks', [
  spec('LS-SPEC.8.5, LS-SPEC.12, README.command-line'),
  args('--to eyemind -c program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "account", "args": ["bob", -5]}},',
    '  {"@type": "Contradiction", "and": [{"call": "account", "args": [{"@id": "var:O"}, {"@id": "var:B"}]}, {"call": "lt", "args": [{"@id": "var:B"}, 0]}]}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}},',
    '  {"@type": "Query", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:Y"}]}], "then": {"call": "p", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'q(2)',
    'p(1)',
  ]),
])

conformance('a query without answers concludes nothing', [
  spec('LS-SPEC.8.6'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "r", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no query() instance holds.',
  ]),
])

conformance('query output replaces the derived facts', [
  spec('LS-SPEC.8.6'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(1)',
  ]),
])

conformance('query answers appear in order of first report across rounds', [
  spec('LS-SPEC.8.6, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "s", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [9]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "s", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(9)',
    'p(1)',
  ]),
])

conformance('a program without forward rules derives nothing', [
  spec('LS-SPEC.8.6'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// No conclusions: the program derives no facts.',
  ]),
])

conformance('rule instances cannot be queried as enabling facts', [
  spec('LS-SPEC.8.6, LS-SPEC.6.2'),
  args('--to eyemind --goal "activated(X, Y)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "k", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "k", "args": [{"@id": "var:X"}]}], "then": {"call": "implied_by", "args": [{"call": "v", "args": [{"@id": "var:X"}]}, "true"]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a run with no questions has a proof of only its comment', [
  spec('LS-SPEC.8.6, LS-SPEC.10.1'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// No conclusions: the program derives no facts.',
  ]),
])

conformance('a halted run\'s proof claims the facts derived before \'false\'', [
  spec('LS-SPEC.8.6, LS-SPEC.10.1, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "q", "args": [{"@id": "var:X"}]}]}',
    ']}',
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

conformance('a query without answers is unused, with the facts nothing cites', [
  spec('LS-SPEC.8.6, README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "unused(line(1), fact(p(1)))",
    "unused(line(2), query(q(X)))",
  ]),
])

conformance('with goals, a forward rule off the derivation of the answers is unused', [
  spec('LS-SPEC.8.6, README.unused-clauses'),
  args('--unused --goal "q(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "unused(line(2), implies(p(X), r(X)))",
  ]),
])

conformance('a run without conclusions has a proof without claims', [
  spec('LS-SPEC.8.6, LS-SPEC.8.7, LS-SPEC.10.1, README.command-line'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no query() instance holds.',
  ]),
])

conformance('an empty program has no conclusions', [
  spec('LS-SPEC.8.6, README.command-line'),
  args('--to eyemind'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    "// No conclusions: the program derives no facts.",
  ]),
])

// 8.7 Proof generation.
conformance('a run without a proof may use a mode test', [
  spec('LS-SPEC.8.7'),
  args('--to eyemind program.jsonld --goal "p(X)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "is_var", "args": [{"@id": "var:X"}]}, {"call": "unify", "args": [{"@id": "var:X"}, "a"]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p('a')",
  ]),
])

conformance('a step shows a state test after the whole solution', [
  spec('LS-SPEC.8.7, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "r", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "r", "args": [{"@id": "var:N"}]}, {"call": "is_var", "args": [{"@id": "var:X"}]}, {"call": "unify", "args": [{"@id": "var:X"}, "a"]}], "then": {"call": "q", "args": [{"@id": "var:N"}, {"@id": "var:X"}]}}',
    ']}',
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
  args('--to eyemind --proof --goal "p(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "s"}},',
    '  {"@type": "Rule", "and": ["s"], "then": {"call": "p", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}}',
    ']}',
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
  args('--to eyemind --proof --goal "is(X, add(1, 2))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'is(3, add(1, 2))',
  ]),
])

conformance('a proof follows a forward rule into the backward rule it calls', [
  spec('LS-SPEC.8.7, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "e", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "e", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "r", "args": [{"@id": "var:X"}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}}',
    ']}',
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
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "person", "args": ["ann"]}},',
    '  {"@type": "Rule", "and": [{"call": "person", "args": [{"@id": "var:X"}]}], "then": {"call": "has", "args": [{"@id": "var:X"}, {"@id": "var:T"}]}}',
    ']}',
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
  args('--to eyemind --proof --goal "p(2)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('a proof for queries without answers has no claims', [
  spec('LS-SPEC.8.7, LS-SPEC.10.1'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [2]}], "then": {"call": "p", "args": [2]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no query() instance holds.',
  ]),
])

conformance('a proof without claims holds the call tables of its questions', [
  spec('LS-SPEC.8.7, LS-SPEC.10.1, LS-SPEC.10.3'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["b"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "r", "args": ["c"]}], "then": {"call": "r", "args": ["c"]}}',
    ']}',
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
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "r", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "r", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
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

conformance('a proof certifies a findall order resting on derived facts', [
  spec('LS-SPEC.8.7, LS-SPEC.11.3'),
  args('--to eyemind --proof --goal "all(L)" program.jsonld'),
  exit(0),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "s", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "s", "args": [2]}},',
    '  {"@type": "Rule", "and": [{"call": "s", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "p", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}], "then": {"call": "all", "args": [{"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'all([1, 2])',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(p(1), clause(3), {X: 1}, [s(1)])',
    'step(p(2), clause(3), {X: 2}, [s(2)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(p(A), [p(1), p(2)])',
    'called(all(A), [all([1, 2])])',
    'called(p(B), [p(1), p(2)])',
  ]),
])

conformance('a state test in a backward rule is answered through its call table', [
  spec('LS-SPEC.8.7, LS-SPEC.10.3'),
  args('--to eyemind --proof --goal "p(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "is_var", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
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
  args('--check-proof proof.js --goal "c(O)" program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "compare", "args": [{"@id": "var:O"}, {"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "c", "args": [{"@id": "var:O"}]}}',
    ']}',
  ]),
  file('proof.js', [
    "c('<')",
    "called(c(A), [c('<')])",
  ]),
])

conformance('once over a derived relation takes the first fact derived, which a recomputed round certifies', [
  spec('LS-SPEC.8.7, LS-SPEC.11.3'),
  args('--check-proof proof.js --goal "first(X)" program.jsonld'),
  exit(0),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "once", "args": [{"call": "q", "args": [{"@id": "var:X"}]}]}], "then": {"call": "first", "args": [{"@id": "var:X"}]}}',
    ']}',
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

conformance('a proof that lists derived facts out of the order derived fails, though its tables agree', [
  spec('LS-SPEC.11.3'),
  args('--check-proof proof.js --goal "first(X)" program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "once", "args": [{"call": "q", "args": [{"@id": "var:X"}]}]}], "then": {"call": "first", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'first(2)',
    'step(q(2), clause(3), {X: 2}, [p(2)])',
    'step(q(1), clause(3), {X: 1}, [p(1)])',
    'derived(q(A), [q(2), q(1)])',
    'called(first(A), [first(2)])',
    'called(q(B), [q(2), q(1)])',
  ]),
])
