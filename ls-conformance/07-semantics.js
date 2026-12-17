// LS-SPEC 7. Semantics. Herbrand interpretation, variables and witnesses, least models, negation, collection and termination.

// 7.1 Herbrand interpretation.
conformance('an asserted relation does not identify its arguments', [
  spec('LS-SPEC.7.1, LS-SPEC.2.3'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "same", "args": ["a", "b"]}},',
    '  {"@type": "Query", "and": [{"call": "identical", "args": ["a", "b"]}], "then": {"call": "identical", "args": ["a", "b"]}}',
    ']}',
  ]),
  stdout([
    "// No answers: no query() instance holds.",
  ]),
])

conformance('a predicate of arity zero is an atom of the model', [
  spec('LS-SPEC.7.1, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "rain"}},',
    '  {"@type": "Rule", "and": ["rain"], "then": {"call": "wet"}},',
    '  {"@type": "Rule", "and": ["wet"], "then": {"call": "slippery", "args": ["road"]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "'wet'",
    "slippery('road')",
  ]),
])

conformance('an integer and a float of equal value derive distinct facts', [
  spec('LS-SPEC.7.1, LS-SPEC.2.1, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "n", "args": [{"@value": "1.0", "@type": "Float"}]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}], "then": {"call": "m", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'm(1)',
    'm(1.0)',
  ]),
])

conformance('signed zeros derive distinct facts', [
  spec('LS-SPEC.7.1, LS-SPEC.2.3, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "z", "args": [{"@value": "0.0", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "z", "args": [{"@value": "-0.0", "@type": "Float"}]}},',
    '  {"@type": "Rule", "and": [{"call": "z", "args": [{"@id": "var:X"}]}], "then": {"call": "w", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'w(0.0)',
    'w(-0.0)',
  ]),
])

conformance('a goal with the other signed zero matches a stated fact', [
  spec('LS-SPEC.7.1, LS-SPEC.2.3'),
  args('--to eyemind --goal "z(-0.0)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "z", "args": [{"@value": "0.0", "@type": "Float"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'z(-0.0)',
  ]),
])

conformance('matching a fact does not evaluate an arithmetic term', [
  spec('LS-SPEC.7.1, LS-SPEC.5.1'),
  args('--to eyemind --goal "known(add(2, 2))" --goal "known(4)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "known", "args": [4]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'known(4)',
  ]),
])

conformance('an atom and a compound of the same name are different predicates', [
  spec('LS-SPEC.7.1, LS-SPEC.2.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p"}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": ["p"], "then": {"call": "q"}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "'q'",
    'r(1)',
  ]),
])

conformance('a witness is an ordinary term for later rules and goals', [
  spec('LS-SPEC.7.1, LS-SPEC.7.2, LS-SPEC.8.2'),
  args('--to eyemind --goal "token(skolem(2, \'T\', [\'ann\']))" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "person", "args": ["ann"]}},',
    '  {"@type": "Rule", "and": [{"call": "person", "args": [{"@id": "var:X"}]}], "then": {"call": "has", "args": [{"@id": "var:X"}, {"@id": "var:T"}]}},',
    '  {"@type": "Rule", "and": [{"call": "has", "args": [{"@id": "var:X"}, {"@id": "var:T"}]}], "then": {"call": "token", "args": [{"@id": "var:T"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "token(skolem(2, 'T', ['ann']))",
  ]),
])

conformance('a value an arithmetic primitive constructs matches a stated fact', [
  spec('LS-SPEC.7.1, LS-SPEC.7.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "known", "args": [4]}},',
    '  {"@type": "Rule", "and": [{"call": "is", "args": [{"@id": "var:Y"}, {"call": "mul", "args": [2, 2]}]}, {"call": "known", "args": [{"@id": "var:Y"}]}], "then": {"call": "ok", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'ok(4)',
  ]),
])

// 7.2 Variables and witnesses.

conformance('universal fact variables are fresh and shared independently at every call', [
  spec('LS-SPEC.7.2, LS-SPEC.8.1'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "pair", "args": [{"@id": "var:X"}, {"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "pair", "args": ["a", "a"]}], "then": {"call": "pair", "args": ["a", "a"]}},',
    '  {"@type": "Query", "and": [{"call": "pair", "args": ["b", "b"]}], "then": {"call": "pair", "args": ["b", "b"]}},',
    '  {"@type": "Query", "and": [{"call": "pair", "args": ["a", "b"]}], "then": {"call": "pair", "args": ["a", "b"]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "pair('a', 'a')",
    "pair('b', 'b')",
  ]),
])

conformance('a fact with a variable answers an open goal with a universal answer', [
  spec('LS-SPEC.7.2, LS-SPEC.8.4'),
  args('--to eyemind --goal "p(Y)" program.jsonld'),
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

conformance('a fact with a variable holds for each of its ground instances', [
  spec('LS-SPEC.7.2'),
  args('--to eyemind --goal "likes(\'ann\', \'tea\')" --goal "likes(\'ann\', \'coffee\')" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "likes", "args": [{"@id": "var:X"}, "tea"]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "likes('ann', 'tea')",
  ]),
])

conformance('a universal fact satisfies a ground premise of a forward rule', [
  spec('LS-SPEC.7.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": ["a"]}], "then": {"call": "q"}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "'q'",
  ]),
])

conformance('a query can report a universal answer', [
  spec('LS-SPEC.7.2, LS-SPEC.8.6'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}, {"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:Y"}, {"@id": "var:Z"}]}], "then": {"call": "p", "args": [{"@id": "var:Y"}, {"@id": "var:Z"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(A, A)',
  ]),
])

conformance('the other witnesses of a firing are not arguments of a witness', [
  spec('LS-SPEC.7.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:A"}, {"@id": "var:B"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(1, skolem(2, 'A', [1]), skolem(2, 'B', [1]))",
  ]),
])

conformance('two firings from one premise fact get different witnesses', [
  spec('LS-SPEC.7.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "or", "args": [{"call": "unify", "args": [{"@id": "var:Y"}, "a"]}, {"call": "unify", "args": [{"@id": "var:Y"}, "b"]}]}], "then": {"call": "q", "args": [{"@id": "var:Y"}, {"@id": "var:W"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q('a', skolem(2, 'W', ['a']))",
    "q('b', skolem(2, 'W', ['b']))",
  ]),
])

conformance('a restricted rule does not fire where known values satisfy its heads', [
  spec('LS-SPEC.7.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "human", "args": ["jo"]}},',
    '  {"@type": "Fact", "then": {"call": "father", "args": ["jo", "bob"]}},',
    '  {"@type": "RestrictedRule", "and": [{"call": "human", "args": [{"@id": "var:X"}]}], "then": [{"call": "father", "args": [{"@id": "var:X"}, {"@id": "var:F"}]}, {"call": "man", "args": [{"@id": "var:F"}]}]},',
    '  {"@type": "Rule", "and": [{"call": "father", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "man", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "man('bob')",
  ]),
])

conformance('a restricted rule fires where nothing satisfies its heads', [
  spec('LS-SPEC.7.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "human", "args": ["ann"]}},',
    '  {"@type": "RestrictedRule", "and": [{"call": "human", "args": [{"@id": "var:X"}]}], "then": [{"call": "father", "args": [{"@id": "var:X"}, {"@id": "var:F"}]}, {"call": "man", "args": [{"@id": "var:F"}]}]},',
    '  {"@type": "Rule", "and": [{"call": "father", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "man", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "father('ann', skolem(2, 'F', ['ann']))",
    "man(skolem(2, 'F', ['ann']))",
  ]),
])

conformance('a restricted rule without head-only variables behaves as implies', [
  spec('LS-SPEC.7.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "RestrictedRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
  ]),
])

conformance('a restricted rule whose premise leaves a head variable unbound is an error', [
  spec('LS-SPEC.7.2'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "RestrictedRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:W"}]}}',
    ']}',
  ]),
  stdout([]),
])

// 7.3 Positive least model.
conformance('a positive cyclic closure reaches its finite least model', [
  spec('LS-SPEC.7.3, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "edge", "args": ["a", "b"]}},',
    '  {"@type": "Fact", "then": {"call": "edge", "args": ["b", "a"]}},',
    '  {"@type": "Fact", "then": {"call": "edge", "args": ["b", "c"]}},',
    '  {"@type": "Rule", "and": [{"call": "edge", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "path", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Rule", "and": [{"call": "path", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}, {"call": "edge", "args": [{"@id": "var:Y"}, {"@id": "var:Z"}]}], "then": {"call": "path", "args": [{"@id": "var:X"}, {"@id": "var:Z"}]}},',
    '  {"@type": "Query", "and": [{"call": "path", "args": ["a", {"@id": "var:Z"}]}], "then": {"call": "path", "args": ["a", {"@id": "var:Z"}]}}',
    ']}',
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
  args('--to eyemind --goal "anc(X, Y)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "parent", "args": ["a", "b"]}},',
    '  {"@type": "Fact", "then": {"call": "parent", "args": ["b", "c"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "parent", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "anc", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "parent", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}, {"call": "anc", "args": [{"@id": "var:Y"}, {"@id": "var:Z"}]}], "then": {"call": "anc", "args": [{"@id": "var:X"}, {"@id": "var:Z"}]}}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "edge", "args": ["a", "b"]}},',
    '  {"@type": "Fact", "then": {"call": "edge", "args": ["b", "c"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "edge", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "link", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "edge", "args": [{"@id": "var:Y"}, {"@id": "var:X"}]}], "then": {"call": "link", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Rule", "and": [{"call": "link", "args": ["b", {"@id": "var:Y"}]}], "then": {"call": "near", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "near('c')",
    "near('a')",
  ]),
])

conformance('a disjunctive body derives the union of its sides, each fact once', [
  spec('LS-SPEC.7.3, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "b", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "b", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "or", "args": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "b", "args": [{"@id": "var:X"}]}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'c(1)',
    'c(2)',
  ]),
])

conformance('a primitive is solved once a backward caller supplies its input', [
  spec('LS-SPEC.7.3'),
  args('--to eyemind --goal "succ(3, Y)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "is", "args": [{"@id": "var:Y"}, {"call": "add", "args": [{"@id": "var:X"}, 1]}]}], "then": {"call": "succ", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'succ(3, 4)',
  ]),
])

conformance('a primitive whose input no goal of its body binds is an error', [
  spec('LS-SPEC.7.3, LS-SPEC.5.1, LS-SPEC.8.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "is", "args": [{"@id": "var:Y"}, {"call": "add", "args": [{"@id": "var:X"}, 1]}]}, {"call": "n", "args": [{"@id": "var:Z"}]}], "then": {"call": "m", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([]),
])

// 7.4 Negation and collection.
conformance('stratified negation is absence relative to the program', [
  spec('LS-SPEC.7.4, LS-SPEC.6.1'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "person", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "person", "args": ["b"]}},',
    '  {"@type": "Fact", "then": {"call": "blocked", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "person", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "blocked", "args": [{"@id": "var:X"}]}]}], "then": {"call": "allowed", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "allowed", "args": [{"@id": "var:X"}]}], "then": {"call": "allowed", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "allowed('a')",
  ]),
])

conformance('negation through a backward rule waits for the forward facts it reads', [
  spec('LS-SPEC.7.4, LS-SPEC.6.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "user", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "blocked", "args": [{"@id": "var:X"}]}]}], "then": {"call": "ok", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "banned", "args": [{"@id": "var:X"}]}], "then": {"call": "blocked", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "flag", "args": [{"@id": "var:X"}]}], "then": {"call": "banned", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Fact", "then": {"call": "user", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "user", "args": ["b"]}},',
    '  {"@type": "Fact", "then": {"call": "flag", "args": ["b"]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "banned('b')",
    "ok('a')",
  ]),
])

conformance('collection waits for the forward facts it collects', [
  spec('LS-SPEC.7.4, LS-SPEC.6.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "m", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}], "then": {"call": "all", "args": [{"@id": "var:L"}]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}], "then": {"call": "m", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Fact", "then": {"call": "n", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "n", "args": [2]}}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "m", "args": [9]}},',
    '  {"@type": "Fact", "then": {"call": "n", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}], "then": {"call": "m", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "m", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}], "then": {"call": "findall", "args": [{"@id": "var:X"}, {"call": "m", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'findall(A, m(A), [1, 9])',
  ]),
])

conformance('collection keeps nonground instances', [
  spec('LS-SPEC.7.4'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "findall", "args": [{"@id": "var:Y"}, {"call": "p", "args": [{"@id": "var:Y"}]}, {"@id": "var:L"}]}], "then": {"call": "findall", "args": [{"@id": "var:Y"}, {"call": "p", "args": [{"@id": "var:Y"}]}, {"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'findall(A, p(A), [B, 1])',
  ]),
])

conformance('collection order follows clause order and keeps duplicate source facts', [
  spec('LS-SPEC.7.4'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Query", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "p", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}], "then": {"call": "findall", "args": [{"@id": "var:X"}, {"call": "p", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'findall(A, p(A), [2, 1, 2])',
  ]),
])

conformance('a negation fails when a universal fact covers its goal', [
  spec('LS-SPEC.7.4, LS-SPEC.7.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "not", "args": [{"call": "p", "args": ["a"]}]}], "then": {"call": "not", "args": [{"call": "p", "args": ["a"]}]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no query() instance holds.',
  ]),
])

conformance('three strata of negation are evaluated in rank order', [
  spec('LS-SPEC.7.4, LS-SPEC.6.1, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "n", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "n", "args": [3]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "big", "args": [{"@id": "var:X"}]}]}], "then": {"call": "tiny", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "mid", "args": [{"@id": "var:X"}]}]}], "then": {"call": "big", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "lt", "args": [{"@id": "var:X"}, 2]}], "then": {"call": "mid", "args": [{"@id": "var:X"}]}}',
    ']}',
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
conformance('mode-sensitive disequality can distinguish an open and a bound call', [
  spec('LS-SPEC.7.5'),
  args('--to eyemind --goal "p(X)" --goal "p(\'b\')" program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "q", "args": ["b"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "not_unify", "args": [{"@id": "var:X"}, "a"]}, {"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "p('b')",
  ]),
])

conformance('once in a forward rule keeps the first solution', [
  spec('LS-SPEC.7.5, LS-SPEC.4.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "c", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "c", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "once", "args": [{"call": "c", "args": [{"@id": "var:X"}]}]}], "then": {"call": "first", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'first(2)',
  ]),
])

conformance('a forward rule inherits the bindings it calls a mode-sensitive rule with', [
  spec('LS-SPEC.7.5'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "q", "args": ["b"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "not_unify", "args": [{"@id": "var:X"}, "a"]}, {"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Fact", "then": {"call": "t", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "t", "args": [{"@id": "var:X"}]}, {"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "r('b')",
  ]),
])

conformance('is_var observes whether a caller bound the argument', [
  spec('LS-SPEC.7.5'),
  args('--to eyemind --goal "open(Y)" --goal "open(\'a\')" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "is_var", "args": [{"@id": "var:X"}]}], "then": {"call": "open", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'open(A)',
  ]),
])

conformance('identical tells one unbound variable from two', [
  spec('LS-SPEC.7.5'),
  args('--to eyemind --goal "same(P, Q)" --goal "same(R, R)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "identical", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "same", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'same(A, A)',
  ]),
])

conformance('search keeps the alternative derivations that derived facts suppress', [
  spec('LS-SPEC.7.5, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "b", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}, {"call": "findall", "args": [{"@id": "var:Y"}, {"call": "c", "args": [{"@id": "var:Y"}]}, {"@id": "var:M"}]}], "then": {"call": "and", "args": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "b", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}, {"call": "findall", "args": [{"@id": "var:Y"}, {"call": "c", "args": [{"@id": "var:Y"}]}, {"@id": "var:M"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'and(findall(A, b(A), [1, 1]), findall(B, c(B), [1]))',
  ]),
])

conformance('once in a backward rule depends on the bindings of its call', [
  spec('LS-SPEC.7.5'),
  args('--to eyemind --goal "pick(X)" --goal "pick(2)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "c", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "c", "args": [2]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "once", "args": [{"call": "c", "args": [{"@id": "var:X"}]}]}], "then": {"call": "pick", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'pick(1)',
    'pick(2)',
  ]),
])

conformance('a state test replays with the bindings of its call', [
  spec('LS-SPEC.7.5, LS-SPEC.11.4'),
  args('--to eyemind --check-proof proof.js program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "r", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "r", "args": [{"@id": "var:N"}]}, {"call": "is_var", "args": [{"@id": "var:X"}]}, {"call": "unify", "args": [{"@id": "var:X"}, "a"]}], "then": {"call": "q", "args": [{"@id": "var:N"}, {"@id": "var:X"}]}}',
    ']}',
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
  args('--check-proof proof.js program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "r", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "r", "args": [{"@id": "var:N"}]}, {"call": "is_atom", "args": [{"@id": "var:X"}]}, {"call": "unify", "args": [{"@id": "var:X"}, "a"]}], "then": {"call": "q", "args": [{"@id": "var:N"}, {"@id": "var:X"}]}}',
    ']}',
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
  args('--to eyemind --max-depth 50 --goal "p(\'a\')" program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('term construction gives an infinite closure that exceeds the round bound', [
  spec('LS-SPEC.7.6, LS-SPEC.8.3'),
  args('--to eyemind --max-iterations 5 program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": ["z"]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}], "then": {"call": "n", "args": [{"call": "s", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a contradiction halts an otherwise infinite closure', [
  spec('LS-SPEC.7.6, LS-SPEC.8.5'),
  args('--to eyemind program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [0]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "is", "args": [{"@id": "var:Y"}, {"call": "add", "args": [{"@id": "var:X"}, 1]}]}], "then": {"call": "n", "args": [{"@id": "var:Y"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "n", "args": [3]}]}',
    ']}',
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
  args('--max-depth 50 --goal "p(\'b\')" program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["b"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
])

conformance('a tabled call that depends only on itself has no answer', [
  spec('LS-SPEC.7.6, LS-SPEC.8.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Tabled", "call": "p", "arity": 1},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": ["a"]}], "then": {"call": "p", "args": ["a"]}}',
    ']}',
  ]),
  stdout(['// No answers: no query() instance holds.']),
])

conformance('a ground tabled call ends once it has its answer', [
  spec('LS-SPEC.7.6, LS-SPEC.8.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Tabled", "call": "r", "arity": 1},',
    '  {"@type": "Fact", "then": {"call": "r", "args": [0]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "r", "args": [{"@id": "var:M"}]}, {"call": "is", "args": [{"@id": "var:N"}, {"call": "add", "args": [{"@id": "var:M"}, 1]}]}], "then": {"call": "r", "args": [{"@id": "var:N"}]}},',
    '  {"@type": "Query", "and": [{"call": "r", "args": [3]}], "then": {"call": "r", "args": [3]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'r(3)',
  ]),
])
