// LS-SPEC 10. Proof Documents. Proof document structure, steps and certificates.

// 10.1 Structure.
conformance('fact and rule steps, with bindings in the clause\'s variable order', [
  spec('LS-SPEC.10.1, LS-SPEC.10.2, LS-SPEC.10.3'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "type", "args": ["socrates", "human"]}},',
    '  {"@type": "Fact", "then": {"call": "subclass_of", "args": ["human", "mortal"]}},',
    '  {"@type": "Rule", "and": [{"call": "type", "args": [{"@id": "var:S"}, {"@id": "var:A"}]}, {"call": "subclass_of", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}], "then": {"call": "type", "args": [{"@id": "var:S"}, {"@id": "var:B"}]}},',
    '  {"@type": "Query", "and": [{"call": "type", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "type", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "type('socrates', 'mortal')",
    "type('socrates', 'human')",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(type('socrates', 'mortal'), clause(3), {S: 'socrates', A: 'human', B: 'mortal'}, [type('socrates', 'human'), subclass_of('human', 'mortal')])",
    "step(type('socrates', 'human'), clause(1), {}, [])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived(type(A, B), [type('socrates', 'mortal')])",
    "called(type(A, B), [type('socrates', 'mortal'), type('socrates', 'human')])",
  ]),
])

conformance('a proof of a goal claims the goal\'s answers', [
  spec('LS-SPEC.10.1'),
  args('--to eyemind --proof --goal "p(X)" program.jsonld'),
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

conformance('a query\'s claims are the instances of its body', [
  spec('LS-SPEC.10.1'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "and", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'and(p(1), q(1))',
  ]),
])

conformance('a halted run\'s proof claims what it derived and false', [
  spec('LS-SPEC.10.1, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "account", "args": ["bob", -5]}},',
    '  {"@type": "Contradiction", "and": [{"call": "account", "args": [{"@id": "var:O"}, {"@id": "var:B"}]}, {"call": "lt", "args": [{"@id": "var:B"}, 0]}]}',
    ']}',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "'false'",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step('false', clause(2), {O: 'bob', B: -5}, [account('bob', -5), lt(-5, 0)])",
  ]),
])

conformance('a proof without steps or certificate is the output of the run', [
  spec('LS-SPEC.10.1'),
  args('--to eyemind --proof --goal "atom_length(\'abc\', N)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "atom_length('abc', 3)",
  ]),
])

conformance('a conjunctive goal claims its instance and has no step of its own', [
  spec('LS-SPEC.10.1, LS-SPEC.10.2'),
  args('--to eyemind --proof --goal "[p(X), q(X)]" program.jsonld'),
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

conformance('a query\'s claim with a primitive in its body', [
  spec('LS-SPEC.10.1'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [-1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "gt", "args": [{"@id": "var:X"}, 0]}], "then": {"call": "and", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "gt", "args": [{"@id": "var:X"}, 0]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'and(p(1), gt(1, 0))',
  ]),
])

conformance('a query of one disjunction claims it', [
  spec('LS-SPEC.10.1'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "or", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}], "then": {"call": "or", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'or(p(1), q(1))',
  ]),
])

conformance('a negation asked as a goal is claimed without steps', [
  spec('LS-SPEC.10.1'),
  args('--to eyemind --proof --goal "not(q(1))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'not(q(1))',
  ]),
])

conformance('a findall asked as a goal claims its collection', [
  spec('LS-SPEC.10.1'),
  args('--to eyemind --proof --goal "findall(X, p(X), L)" program.jsonld'),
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

conformance('a findall collecting nothing claims the empty list', [
  spec('LS-SPEC.10.1'),
  args('--to eyemind --proof --goal "findall(X, q(X), L)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'findall(A, q(A), [])',
  ]),
])

conformance('comments of a proof are ignored, however they are worded', [
  spec('LS-SPEC.10.1, LS-SPEC.11'),
  args('--to eyemind --check-proof proof.js program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('proof.js', [
    '// my own words',
    'q(1) // the claim',
    '/* steps */',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'q(1)',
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

conformance('-p prints the proof document, also after the files', [
  spec('LS-SPEC.10.1, README.command-line'),
  args('--to eyemind program.jsonld -p'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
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

// 10.2 Steps.
conformance('a backward answer resting on source facts has a call table but no step', [
  spec('LS-SPEC.10.2, LS-SPEC.10.3'),
  args('--to eyemind --proof --goal "big(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "n", "args": [3]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "gt", "args": [{"@id": "var:X"}, 2]}], "then": {"call": "big", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'big(3)',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'called(big(A), [big(3)])',
  ]),
])

conformance('call in a firing over a derived fact is a control step, once is not', [
  spec('LS-SPEC.10.2, LS-SPEC.10.3'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "call", "args": [{"call": "b", "args": [{"@id": "var:X"}]}]}, {"call": "once", "args": [{"call": "b", "args": [{"@id": "var:X"}]}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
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
    'step(c(1), clause(3), {X: 1}, [a(1), call(b(1)), once(b(1))])',
    "step(call(b(1)), 'control', {}, [b(1)])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(b(A), [b(1)])',
    'derived(c(A), [c(1)])',
    'called(b(A), [b(1)])',
    'called(c(B), [c(1)])',
    'called(b(1), [b(1)])',
  ]),
])

conformance('a disjunction is a control step with the side that held', [
  spec('LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "or", "args": [{"call": "q", "args": [{"@id": "var:X"}]}, {"call": "b", "args": [{"@id": "var:X"}]}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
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
    'step(c(1), clause(3), {X: 1}, [a(1), or(q(1), b(1))])',
    "step(or(q(1), b(1)), 'control', {}, [b(1)])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(b(A), [b(1)])',
    'derived(c(A), [c(1)])',
    'called(b(A), [b(1)])',
    'called(c(B), [c(1)])',
    'called(b(1), [b(1)])',
  ]),
])

conformance('a conjunction inside a control step is split into uses', [
  spec('LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "call", "args": [{"call": "and", "args": [{"call": "b", "args": [{"@id": "var:X"}]}, {"call": "a", "args": [{"@id": "var:X"}]}]}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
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
    'step(c(1), clause(3), {X: 1}, [a(1), call(and(b(1), a(1)))])',
    "step(call(and(b(1), a(1))), 'control', {}, [b(1), a(1)])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(b(A), [b(1)])',
    'derived(c(A), [c(1)])',
    'called(b(A), [b(1)])',
    'called(c(B), [c(1)])',
    'called(b(1), [b(1)])',
  ]),
])

conformance('a negation in a firing is a use without a step', [
  spec('LS-SPEC.10.2, LS-SPEC.10.3'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "q", "args": [{"@id": "var:X"}]}]}], "then": {"call": "ok", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'ok(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(ok(1), clause(2), {X: 1}, [p(1), not(q(1))])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(ok(A), [ok(1)])',
    'called(ok(A), [ok(1)])',
  ]),
])

conformance('a findall in a firing is a use without a step', [
  spec('LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Rule", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "p", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}], "then": {"call": "all_of", "args": [{"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'all_of([1, 2])',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(all_of([1, 2]), clause(3), {X: A, L: [1, 2]}, [findall(A, p(A), [1, 2])])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(all_of(B), [all_of([1, 2])])',
    'called(all_of(A), [all_of([1, 2])])',
  ]),
])

conformance('a goal used twice has one step', [
  spec('LS-SPEC.10.2, LS-SPEC.10.3'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "s", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "s", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [1]}], "then": {"call": "a"}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [1]}], "then": {"call": "b"}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'p(1)',
    "'a'",
    "'b'",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(p(1), clause(2), {X: 1}, [s(1)])',
    "step('a', clause(3), {}, [p(1)])",
    "step('b', clause(4), {}, [p(1)])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(p(A), [p(1)])',
    "derived('a', ['a'])",
    "derived('b', ['b'])",
    'called(p(A), [p(1)])',
    "called('a', ['a'])",
    'called(p(1), [p(1)])',
    "called('b', ['b'])",
  ]),
])

conformance('steps follow a depth-first walk from the listed facts', [
  spec('LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "b", "args": [{"@id": "var:X"}]}, {"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "c", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'c(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(c(1), clause(3), {X: 1}, [b(1), a(1)])',
    'step(b(1), clause(2), {X: 1}, [a(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(c(A), [c(1)])',
    'derived(b(A), [b(1)])',
    'called(c(A), [c(1)])',
    'called(b(B), [b(1)])',
  ]),
])

conformance('a derived fact used by a backward rule cites its forward rule', [
  spec('LS-SPEC.10.2'),
  args('--to eyemind --proof --goal "r(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'r(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(q(A), [q(1)])',
    'called(r(A), [r(1)])',
    'called(q(B), [q(1)])',
  ]),
])

conformance('arithmetic in a step is the instance of the clause', [
  spec('LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [4]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "is", "args": [{"@id": "var:Y"}, {"call": "mul", "args": [{"@id": "var:X"}, 2]}]}], "then": {"call": "double", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'double(4, 8)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(double(4, 8), clause(2), {X: 4, Y: 8}, [n(4), is(8, mul(4, 2))])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(double(A, B), [double(4, 8)])',
    'called(double(A, B), [double(4, 8)])',
  ]),
])

conformance('a backward rule binds its variables in order of first occurrence, the head first', [
  spec('LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "e", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "e", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}, 2]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "d", "args": [{"@id": "var:X"}, {"@id": "var:Z"}]}], "then": {"call": "b", "args": [{"@id": "var:Z"}, {"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "b", "args": [{"@id": "var:Z"}, {"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'd(1, 2)',
    'c(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(d(1, 2), clause(2), {X: 1}, [e(1)])',
    'step(c(1), clause(4), {Z: 2, X: 1}, [b(2, 1)])',
    'step(b(2, 1), clause(3), {Z: 2, X: 1}, [d(1, 2)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(d(A, B), [d(1, 2)])',
    'derived(c(A), [c(1)])',
    'called(d(A, 2), [d(1, 2)])',
    'called(c(B), [c(1)])',
    'called(b(C, D), [b(2, 1)])',
    'called(d(E, F), [d(1, 2)])',
  ]),
])

conformance('a forward rule binds its variables in order of first occurrence, the body first', [
  spec('LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2, 1]}},',
    '  {"@type": "Rule", "and": [{"call": "q", "args": [{"@id": "var:Y"}, {"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'p(1, 2)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(p(1, 2), clause(2), {Y: 2, X: 1}, [q(2, 1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(p(A, B), [p(1, 2)])',
    'called(p(A, B), [p(1, 2)])',
  ]),
])

conformance('a forward rule over a backward rule on source facts has one step', [
  spec('LS-SPEC.10.2, LS-SPEC.10.3'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "b", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'c(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(c(1), clause(3), {X: 1}, [b(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(c(A), [c(1)])',
    'called(c(A), [c(1)])',
    'called(b(B), [b(1)])',
  ]),
])

conformance('primitives in a firing are uses without steps', [
  spec('LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "go", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "go", "args": [{"@id": "var:N"}]}, {"call": "compare", "args": [{"@id": "var:O"}, 1, {"@value": "2.0", "@type": "Float"}]}, {"call": "atom_length", "args": ["abc", {"@id": "var:L"}]}, {"call": "is_atom", "args": ["abc"]}], "then": {"call": "t", "args": [{"@id": "var:O"}, {"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "t('<', 3)",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(t('<', 3), clause(2), {N: 1, O: '<', L: 3}, [go(1), compare('<', 1, 2.0), atom_length('abc', 3), is_atom('abc')])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived(t(A, B), [t('<', 3)])",
    "called(t(A, B), [t('<', 3)])",
  ]),
])

conformance('a call of a call is two control steps', [
  spec('LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "call", "args": [{"call": "call", "args": [{"call": "b", "args": [{"@id": "var:X"}]}]}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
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
    'step(c(1), clause(3), {X: 1}, [a(1), call(call(b(1)))])',
    "step(call(call(b(1))), 'control', {}, [call(b(1))])",
    "step(call(b(1)), 'control', {}, [b(1)])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(b(A), [b(1)])',
    'derived(c(A), [c(1)])',
    'called(b(A), [b(1)])',
    'called(c(B), [c(1)])',
    'called(b(1), [b(1)])',
  ]),
])

conformance('a disjunction whose left side holds uses that side', [
  spec('LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "or", "args": [{"call": "b", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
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
    'step(c(1), clause(3), {X: 1}, [a(1), or(b(1), q(1))])',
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

conformance('a disjunction solved by a conjunction uses its goals', [
  spec('LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "or", "args": [{"call": "and", "args": [{"call": "b", "args": [{"@id": "var:X"}]}, {"call": "a", "args": [{"@id": "var:X"}]}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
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
    'step(c(1), clause(3), {X: 1}, [a(1), or(and(b(1), a(1)), q(1))])',
    "step(or(and(b(1), a(1)), q(1)), 'control', {}, [b(1), a(1)])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(b(A), [b(1)])',
    'derived(c(A), [c(1)])',
    'called(b(A), [b(1)])',
    'called(c(B), [c(1)])',
    'called(b(1), [b(1)])',
  ]),
])

conformance('a disjunction over source facts in a firing needs no control step', [
  spec('LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "r", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "or", "args": [{"call": "q", "args": [{"@id": "var:X"}]}, {"call": "r", "args": [{"@id": "var:X"}]}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    's(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(s(1), clause(3), {X: 1}, [p(1), or(q(1), r(1))])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(s(A), [s(1)])',
    'called(s(A), [s(1)])',
  ]),
])

conformance('a tabled call table lists each answer once in the standard order, with a step for each', [
  spec('LS-SPEC.10.2, LS-SPEC.10.3'),
  args('--to eyemind --proof program.jsonld --goal "path(\'a\', Y)"'),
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
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(path('a', 'a'), clause(3), {X: 'a', Y: 'a', Z: 'b'}, [path('a', 'b'), edge('b', 'a')])",
    "step(path('a', 'b'), clause(4), {X: 'a', Y: 'b'}, [edge('a', 'b')])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "called(path('a', A), [path('a', 'a'), path('a', 'b')])",
  ]),
])

conformance('two steps with identical goals fail', [
  spec('LS-SPEC.10.2, LS-SPEC.11'),
  args('--check-proof proof.js program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
  ]),
])

conformance('a step citing no clause of the program fails', [
  spec('LS-SPEC.10.2, LS-SPEC.11.4'),
  args('--check-proof proof.js program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(7), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance('a step justified by something other than a clause or \'control\' fails', [
  spec('LS-SPEC.10.2, LS-SPEC.11.4'),
  args('--check-proof proof.js program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'q(1)',
    "step(q(1), 'builtin', {X: 1}, [p(1)])",
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance('a step may leave out its bindings', [
  spec('LS-SPEC.10.2, LS-SPEC.11.4'),
  args('--to eyemind --check-proof proof.js program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), {}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'q(1)',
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

// 10.3 Certificate.
conformance('a goal answered by source facts alone needs no call table', [
  spec('LS-SPEC.10.3'),
  args('--to eyemind --proof --goal "same(1, 1)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "same", "args": [{"@id": "var:X"}, {"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'same(1, 1)',
  ]),
])

conformance('a relation of arity 0 is listed by its name alone', [
  spec('LS-SPEC.10.3'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "ready"}},',
    '  {"@type": "Query", "and": ["ready"], "then": {"call": "ready"}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "'ready'",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step('ready', clause(2), {X: 1}, [p(1)])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived('ready', ['ready'])",
    "called('ready', ['ready'])",
  ]),
])

conformance('identical calls share one call table', [
  spec('LS-SPEC.10.3'),
  args('--to eyemind --proof --goal "q(1)" --goal "[p(1), q(1)]" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'q(1)',
    'and(p(1), q(1))',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'called(q(1), [q(1)])',
  ]),
])

conformance('a recursive backward rule has a call table for each call it makes', [
  spec('LS-SPEC.10.3'),
  args('--to eyemind --proof --goal "anc(\'a\', \'c\')" program.jsonld'),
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
    "anc('a', 'c')",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "called(anc('a', 'c'), [anc('a', 'c')])",
    "called(anc('b', 'c'), [anc('b', 'c')])",
    "called(anc('c', 'c'), [])",
  ]),
])

conformance('a call table shows its call before later bindings', [
  spec('LS-SPEC.10.3'),
  args('--to eyemind --proof --goal "p(Y)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "unify", "args": [{"@id": "var:Y"}, 6]}], "then": {"call": "p", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(6)',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'called(p(A), [p(6)])',
  ]),
])

conformance('a sorted collection over derived facts has its call table and listing', [
  spec('LS-SPEC.10.3, LS-SPEC.11.3'),
  args('--to eyemind --proof --goal "all(L)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "s", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "s", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "s", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "findall_sorted", "args": [{"@id": "var:X"}, {"call": "p", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}], "then": {"call": "all", "args": [{"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'all([1, 2])',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(p(2), clause(3), {X: 2}, [s(2)])',
    'step(p(1), clause(3), {X: 1}, [s(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(p(A), [p(2), p(1)])',
    'called(all(A), [all([1, 2])])',
    'called(p(B), [p(2), p(1)])',
  ]),
])

conformance('a listing pattern with a repeated variable fails', [
  spec('LS-SPEC.10.3, LS-SPEC.11'),
  args('--check-proof proof.js program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:X"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'q(1, 1)',
    'step(q(1, 1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A, A), [q(1, 1)])',
    'called(q(A, A), [q(1, 1)])',
  ]),
])

conformance('a listing pattern with a constant fails', [
  spec('LS-SPEC.10.3, LS-SPEC.11'),
  args('--check-proof proof.js program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(1), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance('two call tables whose calls are identical up to renaming fail', [
  spec('LS-SPEC.10.3, LS-SPEC.11'),
  args('--check-proof proof.js program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
    'called(q(B), [q(1)])',
  ]),
])

conformance('two listings with the same pattern fail', [
  spec('LS-SPEC.10.3, LS-SPEC.11'),
  args('--check-proof proof.js program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
    'derived(q(B), [q(1)])',
  ]),
])

conformance('a named call is not answered by a table of an anonymous one', [
  spec('LS-SPEC.10.3, LS-SPEC.11.3'),
  args('--check-proof proof.js --goal "p(X)" program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": ["true"], "then": {"call": "p", "args": [{"@id": "var:_"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'p(A)',
    'called(p(_0), [p(_1)])',
  ]),
])
