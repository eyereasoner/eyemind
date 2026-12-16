// LS-SPEC 3. Program Syntax. Statements, and clause constraints and numbering.

// 3.4 Statements.

conformance('a forward rule may conclude several heads joined with &', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "b", "args": [{"@id": "var:X"}]}]}',
    ']}',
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
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "r", "args": [2]}},',
    '  {"@type": "Rule", "and": [{"call": "r", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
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
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "r", "args": [{"@id": "var:X"}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "and", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'and(p(2), q(2))',
  ]),
])

conformance('contradiction stops with exit code 65', [
  spec('LS-SPEC.3.4, LS-SPEC.8.5'),
  args('--to eyemind program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "account", "args": ["bob", -5]}},',
    '  {"@type": "Contradiction", "and": [{"call": "account", "args": [{"@id": "var:Owner"}, {"@id": "var:Balance"}]}, {"call": "lt", "args": [{"@id": "var:Balance"}, 0]}]}',
    ']}',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "'false'",
  ]),
])

conformance('FactsFrom states every expression of a document as a fact', [
  spec('LS-SPEC.3.4, LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "edge", "args": ["a", {"@id": "var:X"}]}], "then": {"call": "edge", "args": ["a", {"@id": "var:X"}]}}',
    ']}',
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

conformance('a head of step/4 is reserved', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "step", "args": [1, 2, 3, 4]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a head of derived/2 is reserved', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "derived", "args": [1, 2]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a head of called/2 is reserved', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "called", "args": [1, 2]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a primitive cannot be a head', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "unify", "args": [1, 1]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a control cannot be a head', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": ["true"], "then": {"call": "call", "args": ["a"]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('true and false are not the conclusion of a backward rule', [
  spec('LS-SPEC.3.4'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [1]}], "then": {"call": "true"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('implies cannot conclude true or false: query and contradiction do', [
  spec('LS-SPEC.3.4'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix("eyemind: line 2: implies() cannot conclude 'true' or 'false'")),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": [{"call": "q", "args": [{"@id": "var:X"}]}, {"call": "false"}]}',
    ']}',
  ]),
  stdout([]),
])

conformance('an empty array is not a goal', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"list": []}], "then": {"call": "p"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a number is not a goal', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [1], "then": {"call": "p"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('contradiction accepts an array as one conjunction', [
  spec('LS-SPEC.3.4, LS-SPEC.8.5'),
  args('--to eyemind program.jsonld'),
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
  ]),
])

conformance('implies rejects an empty array of premises', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"list": []}], "then": {"call": "p"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('implies rejects an empty array of heads', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": ["p"], "then": {"list": []}}',
    ']}',
  ]),
  stdout([]),
])

conformance('implies cannot conclude \'true\'', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": ["p"], "then": {"call": "true"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('FactsFrom reads bare names as variables', [
  spec('LS-SPEC.3.4, LS-SPEC.9.1'),
  args('--to eyemind program.jsonld --goal "likes(X, Y)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "document.js"}',
    ']}',
  ]),
  file('document.js', [
    'likes(alice, bob)',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'likes(A, B)',
  ]),
])

conformance('FactsFrom rejects an operator rather than evaluating it', [
  spec('LS-SPEC.3.4, LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "document.js"}',
    ']}',
  ]),
  file('document.js', [
    'p(1 + 2)',
  ]),
  stdout([]),
])

conformance('FactsFrom with empty text states nothing', [
  spec('LS-SPEC.3.4'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "document.js"}',
    ']}',
  ]),
  file('document.js', []),
  stdout([
    '// No conclusions: the program derives no facts.',
  ]),
])

conformance('FactsFrom of a missing file is an error', [
  spec('LS-SPEC.3.4'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "missing.js"}',
    ']}',
  ]),
  stdout([]),
])

conformance('FactsFrom reads an object literal as a list of pairs', [
  spec('LS-SPEC.3.4, LS-SPEC.9.1'),
  args('--to eyemind program.jsonld --goal "p(L)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "document.js"}',
    ']}',
  ]),
  file('document.js', [
    'p({a: 1, "b c": [2]})',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "p([struct('=', 'a', 1), struct('=', 'b c', [2])])",
  ]),
])

conformance('facts read by FactsFrom are numbered where the call stands', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "FactsFrom", "document": "document.js"},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "w", "args": [{"@id": "var:X"}, {"@id": "var:V"}]}}',
    ']}',
  ]),
  file('document.js', [
    'b(1)',
    'b(2)',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "w(1, skolem(4, 'V', [1]))",
  ]),
])

conformance('a tabled statement states no clause and takes no number', [
  spec('LS-SPEC.3.4, LS-SPEC.3.5'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Tabled", "call": "p", "arity": 1},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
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

conformance('a tabled statement with a negative arity is rejected', [
  spec('LS-SPEC.3.4'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Tabled", "call": "p", "arity": -1}',
    ']}',
  ]),
  stdout([]),
  stderr('nonempty'),
])

conformance('a control cannot be tabled', [
  spec('LS-SPEC.3.4'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Tabled", "call": "not", "arity": 1}',
    ']}',
  ]),
  stdout([]),
  stderr('nonempty'),
])

conformance('a restricted rule cannot conclude true', [
  spec('LS-SPEC.3.4'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "RestrictedRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "true"}}',
    ']}',
  ]),
])

conformance('facts stated by FactsFrom record the number of the statement', [
  spec('LS-SPEC.3.4, README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "FactsFrom", "document": "document.js"},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('document.js', [
    'q(1)',
    'q(2)',
  ]),
  stdout([
    'unused(line(2), fact(q(1)))',
    'unused(line(2), fact(q(2)))',
  ]),
])

// 3.5 Clause constraints and numbering.
conformance('clause/2 is an ordinary relation', [
  spec('LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "clause", "args": [1, 2]}},',
    '  {"@type": "Query", "and": [{"call": "clause", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "clause", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// …',
    'clause(1, 2)',
  ]),
])

conformance('an open body list is not a conjunction', [
  spec('LS-SPEC.3.5, LS-SPEC.4.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"list": ["q"], "tail": {"@id": "var:T"}}], "then": {"call": "p"}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('a query takes a clause number', [
  spec('LS-SPEC.3.5, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "w", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "w", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "w", "args": [{"@id": "var:X"}, {"@id": "var:V"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "w(1, skolem(3, 'V', [1]))",
  ]),
])

conformance('an embedded rule call takes no clause number', [
  spec('LS-SPEC.3.5, LS-SPEC.6.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "implies", "args": [{"call": "q", "args": [{"@id": "var:Y"}]}, {"call": "r", "args": [{"@id": "var:Y"}]}]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}},',
    '  {"@type": "Rule", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "w", "args": [{"@id": "var:X"}, {"@id": "var:V"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "w(2, skolem(3, 'V', [2]))",
  ]),
])

conformance('a variable cannot be a head', [
  spec('LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"@id": "var:X"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('the primitive fail cannot be a head', [
  spec('LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "fail"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('the control or cannot be a head', [
  spec('LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": ["r"], "then": {"call": "or", "args": ["p", "q"]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('implies cannot conclude a primitive', [
  spec('LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "unify", "args": [{"@id": "var:X"}, 1]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('step and clause of other arities are ordinary predicates', [
  spec('LS-SPEC.3.5'),
  args('--to eyemind program.jsonld --goal "step(A, B, C)" --goal "clause(X)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "step", "args": [1, 2, 3]}},',
    '  {"@type": "Fact", "then": {"call": "clause", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'step(1, 2, 3)',
    'clause(1)',
  ]),
])

conformance('activated of another arity is an ordinary predicate', [
  spec('LS-SPEC.3.5'),
  args('--to eyemind program.jsonld --goal "activated(X)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "activated", "args": [1]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'activated(1)',
  ]),
])

conformance('an improper list is not a goal', [
  spec('LS-SPEC.3.5, LS-SPEC.4.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"list": ["q"], "tail": "r"}], "then": {"call": "p"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('an empty array inside not is not a goal', [
  spec('LS-SPEC.3.5, LS-SPEC.4.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "not", "args": [{"list": []}]}], "then": {"call": "not", "args": [{"list": []}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('nested conjunction arrays in a body are flattened', [
  spec('LS-SPEC.3.5, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "s", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"list": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}, {"call": "s", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}}',
    ']}',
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
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": ["r"], "then": {"list": ["p", "q"]}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('a list cannot be a fact', [
  spec('LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"list": [1]}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('the empty list cannot be a fact', [
  spec('LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"list": []}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('a list cannot be a forward head conjunct', [
  spec('LS-SPEC.3.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a"}},',
    '  {"@type": "Rule", "and": ["a"], "then": [{"call": "b"}, {"list": [1]}]}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('unused clauses are displayed in normalized statement form', [
  spec('LS-SPEC.3.5, README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "z", "args": [{"@id": "var:X"}]}, {"call": "w", "args": [{"@id": "var:X"}]}], "then": {"call": "and", "args": [{"call": "z", "args": [{"@id": "var:X"}]}, {"call": "w", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "z", "args": [{"@id": "var:X"}]}], "then": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "b", "args": [{"@id": "var:X"}]}]},',
    '  {"@type": "BackwardRule", "and": [{"call": "z", "args": [{"@id": "var:X"}]}, {"call": "z", "args": [{"@id": "var:X"}]}], "then": {"call": "w", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "unused(line(3), query(z(X), w(X)))",
    "unused(line(4), implies(z(X), [a(X), b(X)]))",
    "unused(line(5), implied_by(w(X), [z(X), z(X)]))",
  ]),
])
