// LS-SPEC 11. Proof Checking. What a checked proof establishes, original questions, answering calls, replaying derived facts, deciding the claims and nothing unused.

// The chapter as a whole.
conformance('a generated proof checks and its report lists the checked answers', [
  spec('LS-SPEC.11, LS-SPEC.11.1, LS-SPEC.12'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    "fact(type('socrates', 'human'))",
    "fact(subclass_of('human', 'mortal'))",
    'implies([type(S, A), subclass_of(A, B)], type(S, B))',
    'query(type(X, Y))',
  ]),
  file('proof.js', [
    "type('socrates', 'mortal')",
    "type('socrates', 'human')",
    "step(type('socrates', 'mortal'), clause(3), {S: 'socrates', A: 'human', B: 'mortal'}, [type('socrates', 'human'), subclass_of('human', 'mortal')])",
    "step(type('socrates', 'human'), clause(1), {}, [])",
    "derived(type(A, B), [type('socrates', 'mortal')])",
    "called(type(A, B), [type('socrates', 'mortal'), type('socrates', 'human')])",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    "type('socrates', 'mortal')",
    "type('socrates', 'human')",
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

conformance('a step whose bindings are not an object fails', [
  spec('LS-SPEC.11'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), [1], [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance('a step whose uses are not an array fails', [
  spec('LS-SPEC.11'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), {X: 1}, p(1))',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance('a call table whose answers are not an array fails', [
  spec('LS-SPEC.11'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), q(1))',
  ]),
])

conformance('a listing whose facts are not an array fails', [
  spec('LS-SPEC.11'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), q(1))',
    'called(q(A), [q(1)])',
  ]),
])

conformance('a question is not instantiated with the final bindings', [
  spec('LS-SPEC.11, LS-SPEC.11.2, LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'q(X)' program.js"),
  file('program.js', [
    "fact(value('a'), value('b'))",
    'implied_by(p(X), value(X))',
    'implied_by(q(X), once(p(X)))',
  ]),
  file('proof.js', [
    "q('a')",
    "called(q(A), [q('a')])",
    "called(p(B), [p('a'), p('b')])",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    "q('a')",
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

conformance('a claim that only the specialized call of once answers fails', [
  spec('LS-SPEC.11, LS-SPEC.11.2, LS-SPEC.11.5'),
  args("--check-proof proof.js --goal 'q(X)' program.js"),
  exit(2),
  file('program.js', [
    "fact(value('a'), value('b'))",
    'implied_by(p(X), value(X))',
    'implied_by(q(X), once(p(X)))',
  ]),
  file('proof.js', [
    "q('b')",
    "called(q(A), [q('a')])",
    "called(p(B), [p('a'), p('b')])",
  ]),
])

// 11.1 What a checked proof establishes.
conformance('a check report of a valid proof without claims says the questions have no answers', [
  spec('LS-SPEC.11.1, LS-SPEC.12'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
    "query(r('c'))",
  ]),
  file('proof.js', [
    "called(r('c'), [])",
  ]),
  stdout([
    '// No answers: the original questions have none.',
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

conformance('a question without answers is shown by its empty call table', [
  spec('LS-SPEC.11.1, LS-SPEC.11.5, LS-SPEC.12'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
    "query(r('c'))",
  ]),
  file('proof.js', [
    "called(r('c'), [])",
  ]),
  stdout([
    '// No answers: the original questions have none.',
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

conformance('a halted proof need not claim every derived fact', [
  spec('LS-SPEC.11.1, LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(1), p(2))',
    'implies(p(X), q(X))',
    'contradiction(q(2))',
  ]),
  file('proof.js', [
    "'false'",
    "step('false', clause(4), {}, [q(2)])",
    'step(q(2), clause(3), {X: 2}, [p(2)])',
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

// 11.2 Original questions.
conformance('the external goals are the original questions', [
  spec('LS-SPEC.11.2, LS-SPEC.11.5'),
  args("--check-proof proof.js --goal 'r(X)' program.js"),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
    'query(p(X))',
  ]),
  file('proof.js', [
    "r('a')",
    "r('b')",
    "called(r(A), [r('a'), r('b')])",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    "r('a')",
    "r('b')",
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

conformance('a proof of goals checked without them answers other questions', [
  spec('LS-SPEC.11.2, LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
    'query(p(X))',
  ]),
  file('proof.js', [
    "r('a')",
    "r('b')",
    "called(r(A), [r('a'), r('b')])",
  ]),
])

conformance('a proof checked with other goals than it answers fails', [
  spec('LS-SPEC.11.2, LS-SPEC.11.5'),
  args("--check-proof proof.js --goal 'r('\"'\"'a'\"'\"')' program.js"),
  exit(2),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
  ]),
  file('proof.js', [
    "r('a')",
    "r('b')",
    "called(r(A), [r('a'), r('b')])",
  ]),
])

conformance('without goals, the bodies of queries are the original questions', [
  spec('LS-SPEC.11.2, LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(1), p(2), q(2))',
    'query(p(X), q(X))',
  ]),
  file('proof.js', [
    'and(p(2), q(2))',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'and(p(2), q(2))',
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

conformance('without goals or queries, the forward heads are the original questions', [
  spec('LS-SPEC.11.2, LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), [q(X), r(X)])',
  ]),
  file('proof.js', [
    'q(1)',
    'r(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'step(r(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'derived(r(A), [r(1)])',
    'called(q(A), [q(1)])',
    'called(r(B), [r(1)])',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'q(1)',
    'r(1)',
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

conformance('questions identical up to renaming count once', [
  spec('LS-SPEC.11.2'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'implies(p(Y), q(Y))',
  ]),
  file('proof.js', [
    'q(1)',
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

conformance('a halted proof has no original questions', [
  spec('LS-SPEC.11.2, LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'contradiction(q(X))',
    'query(p(X))',
  ]),
  file('proof.js', [
    'q(1)',
    "'false'",
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    "step('false', clause(3), {X: 1}, [q(1)])",
  ]),
  stdout([
    '// Checked claims: these follow from the input program, which halted.',
    'q(1)',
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

// 11.3 Answering calls.
conformance('a call table equal to its expansion checks', [
  spec('LS-SPEC.11.3, LS-SPEC.12'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
    'query(r(X))',
  ]),
  file('proof.js', [
    "r('a')",
    "r('b')",
    "called(r(A), [r('a'), r('b')])",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    "r('a')",
    "r('b')",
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

conformance('a call table that leaves out an answer fails', [
  spec('LS-SPEC.11.3'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
    'query(r(X))',
  ]),
  file('proof.js', [
    "r('a')",
    "called(r(A), [r('a')])",
  ]),
])

conformance('a call table with an answer its expansion lacks fails', [
  spec('LS-SPEC.11.3'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
    'query(r(X))',
  ]),
  file('proof.js', [
    "r('a')",
    "r('b')",
    "called(r(A), [r('a'), r('b'), r('c')])",
  ]),
])

conformance('a call table with its answers reordered fails', [
  spec('LS-SPEC.11.3'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
    'query(r(X))',
  ]),
  file('proof.js', [
    "r('a')",
    "r('b')",
    "called(r(A), [r('b'), r('a')])",
  ]),
])

conformance('a call table that drops a repeated answer fails', [
  spec('LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'q(1)' program.js"),
  exit(2),
  file('program.js', [
    'fact(p(1), s(1))',
    'implied_by(q(X), p(X))',
    'implied_by(q(X), s(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'called(q(1), [q(1)])',
  ]),
])

conformance('a call table keeps the repeated answers of its expansion', [
  spec('LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'q(1)' program.js"),
  file('program.js', [
    'fact(p(1), s(1))',
    'implied_by(q(X), p(X))',
    'implied_by(q(X), s(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'called(q(1), [q(1), q(1)])',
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

conformance('a call without a call table cannot be established', [
  spec('LS-SPEC.11.3'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
    'query(r(X))',
  ]),
  file('proof.js', [
    "r('a')",
    "r('b')",
  ]),
])

conformance('a call table answers only a call identical to its own', [
  spec('LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'r('\"'\"'a'\"'\"')' program.js"),
  exit(2),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
  ]),
  file('proof.js', [
    "r('a')",
    "called(r(A), [r('a'), r('b')])",
  ]),
])

conformance('a call to a relation defined by source facts needs no table', [
  spec('LS-SPEC.11.3, LS-SPEC.12'),
  args("--check-proof proof.js --goal 'p(X)' program.js"),
  file('program.js', [
    'fact(p(1), p(2))',
  ]),
  file('proof.js', [
    'p(1)',
    'p(2)',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'p(1)',
    'p(2)',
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

conformance('a table of a relation defined by source facts is unused', [
  spec('LS-SPEC.11.3, LS-SPEC.11.6'),
  args("--check-proof proof.js --goal 'p(X)' program.js"),
  exit(2),
  file('program.js', [
    'fact(p(1), p(2))',
  ]),
  file('proof.js', [
    'p(1)',
    'p(2)',
    'called(p(A), [p(1), p(2)])',
  ]),
])

conformance('a call table that depends on itself fails', [
  spec('LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'p(1)' program.js"),
  exit(2),
  file('program.js', [
    'implied_by(p(X), p(X))',
  ]),
  file('proof.js', [
    'called(p(1), [])',
  ]),
])

conformance('call tables that depend on each other in a cycle fail', [
  spec('LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'p(1)' program.js"),
  exit(2),
  file('program.js', [
    'implied_by(p(X), q(X))',
    'implied_by(q(X), p(X))',
  ]),
  file('proof.js', [
    'called(p(1), [])',
    'called(q(1), [])',
  ]),
])

conformance('a listing that leaves out a derived fact is not closed', [
  spec('LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'r(X)' program.js"),
  exit(2),
  file('program.js', [
    'fact(p(1), p(2))',
    'implies(p(X), q(X))',
    'implied_by(r(X), q(X))',
  ]),
  file('proof.js', [
    'r(1)',
    'step(q(1), clause(3), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(r(A), [r(1)])',
    'called(q(B), [q(1)])',
  ]),
])

conformance('a listed fact that is not ground fails without inspection', [
  spec('LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'r(X)' program.js"),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'implied_by(r(X), q(X))',
  ]),
  file('proof.js', [
    'r(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), [q(1), q(B)])',
    'called(r(A), [r(1)])',
    'called(q(B), [q(1)])',
  ]),
])

conformance('a listed fact of another relation fails', [
  spec('LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'r(X)' program.js"),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'implied_by(r(X), q(X))',
  ]),
  file('proof.js', [
    'r(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), [q(1), s(1)])',
    'called(r(A), [r(1)])',
    'called(q(B), [q(1)])',
  ]),
])

conformance('once over a derived relation with one answer has certified answer order', [
  spec('LS-SPEC.11.3, LS-SPEC.11.4'),
  args("--check-proof proof.js --goal 'first(X)' program.js"),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'implied_by(first(X), once(q(X)))',
  ]),
  file('proof.js', [
    'first(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(first(A), [first(1)])',
    'called(q(B), [q(1)])',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'first(1)',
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

conformance('a sorted collection of ground items over derived facts checks', [
  spec('LS-SPEC.11.3'),
  args("--check-proof proof.js --goal 'all(L)' program.js"),
  file('program.js', [
    'fact(s(2), s(1))',
    'implies(s(X), p(X))',
    'implied_by(all(L), findall_sorted(X, p(X), L))',
  ]),
  file('proof.js', [
    'all([1, 2])',
    'step(p(2), clause(3), {X: 2}, [s(2)])',
    'step(p(1), clause(3), {X: 1}, [s(1)])',
    'derived(p(A), [p(2), p(1)])',
    'called(all(A), [all([1, 2])])',
    'called(p(B), [p(2), p(1)])',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'all([1, 2])',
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

conformance('a table of a tabled call may consult itself', [
  spec('LS-SPEC.11.3'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    "tabled('path', 2)",
    "fact(edge('a', 'b'), edge('b', 'a'), edge('c', 'c'))",
    'implied_by(path(X, Y), [path(X, Z), edge(Z, Y)])',
    'implied_by(path(X, Y), edge(X, Y))',
    "query(path('a', Y))",
  ]),
  file('proof.js', [
    "path('a', 'a')",
    "path('a', 'b')",
    "step(path('a', 'a'), clause(4), {X: 'a', Y: 'a', Z: 'b'}, [path('a', 'b'), edge('b', 'a')])",
    "step(path('a', 'b'), clause(5), {X: 'a', Y: 'b'}, [edge('a', 'b')])",
    "called(path('a', A), [path('a', 'a'), path('a', 'b')])",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    "path('a', 'a')",
    "path('a', 'b')",
    '',
    '// Proof check (LS-SPEC 11.2-11.6):',
    '// Questions: every claim is an answer, and every required answer is claimed.',
    '// Call tables: every consulted table matches its one-level expansion against the program.',
    '// Derived listings: every consulted listing is closed under the forward rules.',
    '// Replay: every required firing replays from no bindings; primitives, controls and',
    '// Skolem witnesses are checked at the bindings where they run.',
    '// Evidence: every recorded step, call table and listing is used by the check.',
    '',
    "verdict('checked')",
  ]),
])

conformance('an answer of a tabled call that rests only on itself fails', [
  spec('LS-SPEC.11.3, LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "tabled('path', 2)",
    "fact(edge('a', 'b'), edge('b', 'a'), edge('c', 'c'))",
    'implied_by(path(X, Y), [path(X, Z), edge(Z, Y)])',
    'implied_by(path(X, Y), edge(X, Y))',
    "query(path('a', Y))",
  ]),
  file('proof.js', [
    "path('a', 'a')",
    "path('a', 'b')",
    "path('a', 'c')",
    "step(path('a', 'a'), clause(4), {X: 'a', Y: 'a', Z: 'b'}, [path('a', 'b'), edge('b', 'a')])",
    "step(path('a', 'b'), clause(5), {X: 'a', Y: 'b'}, [edge('a', 'b')])",
    "step(path('a', 'c'), clause(4), {X: 'a', Y: 'c', Z: 'c'}, [path('a', 'c'), edge('c', 'c')])",
    "called(path('a', A), [path('a', 'a'), path('a', 'b'), path('a', 'c')])",
  ]),
])

conformance('a table of a tabled call that leaves out an answer fails', [
  spec('LS-SPEC.11.3'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "tabled('path', 2)",
    "fact(edge('a', 'b'), edge('b', 'a'), edge('c', 'c'))",
    'implied_by(path(X, Y), [path(X, Z), edge(Z, Y)])',
    'implied_by(path(X, Y), edge(X, Y))',
    "query(path('a', Y))",
  ]),
  file('proof.js', [
    "path('a', 'b')",
    "step(path('a', 'a'), clause(4), {X: 'a', Y: 'a', Z: 'b'}, [path('a', 'b'), edge('b', 'a')])",
    "step(path('a', 'b'), clause(5), {X: 'a', Y: 'b'}, [edge('a', 'b')])",
    "called(path('a', A), [path('a', 'b')])",
  ]),
])

conformance('a table of a tabled call out of the standard order fails', [
  spec('LS-SPEC.11.3'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "tabled('path', 2)",
    "fact(edge('a', 'b'), edge('b', 'a'), edge('c', 'c'))",
    'implied_by(path(X, Y), [path(X, Z), edge(Z, Y)])',
    'implied_by(path(X, Y), edge(X, Y))',
    "query(path('a', Y))",
  ]),
  file('proof.js', [
    "path('a', 'a')",
    "path('a', 'b')",
    "step(path('a', 'a'), clause(4), {X: 'a', Y: 'a', Z: 'b'}, [path('a', 'b'), edge('b', 'a')])",
    "step(path('a', 'b'), clause(5), {X: 'a', Y: 'b'}, [edge('a', 'b')])",
    "called(path('a', A), [path('a', 'b'), path('a', 'a')])",
  ]),
])

conformance('a table of a tabled call that repeats an answer fails', [
  spec('LS-SPEC.11.3'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "tabled('path', 2)",
    "fact(edge('a', 'b'), edge('b', 'a'), edge('c', 'c'))",
    'implied_by(path(X, Y), [path(X, Z), edge(Z, Y)])',
    'implied_by(path(X, Y), edge(X, Y))',
    "query(path('a', Y))",
  ]),
  file('proof.js', [
    "path('a', 'a')",
    "path('a', 'b')",
    "step(path('a', 'a'), clause(4), {X: 'a', Y: 'a', Z: 'b'}, [path('a', 'b'), edge('b', 'a')])",
    "step(path('a', 'b'), clause(5), {X: 'a', Y: 'b'}, [edge('a', 'b')])",
    "called(path('a', A), [path('a', 'a'), path('a', 'a'), path('a', 'b')])",
  ]),
])

conformance('the table of a ground tabled call that lists only the call is established by replay', [
  spec('LS-SPEC.11.3, LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    "tabled('r', 1)",
    'fact(r(0))',
    'implied_by(r(N), [r(M), is(N, add(M, 1))])',
    'query(r(3))',
  ]),
  file('proof.js', [
    'r(3)',
    'step(r(3), clause(2), {N: 3, M: 2}, [r(2), is(3, add(2, 1))])',
    'step(r(2), clause(2), {N: 2, M: 1}, [r(1), is(2, add(1, 1))])',
    'step(r(1), clause(2), {N: 1, M: 0}, [r(0), is(1, add(0, 1))])',
    'step(r(0), clause(1), {}, [])',
    'called(r(3), [r(3)])',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'r(3)',
    '',
    '// Proof check (LS-SPEC 11.2-11.6):',
    '// Questions: every claim is an answer, and every required answer is claimed.',
    '// Call tables: every consulted table matches its one-level expansion against the program.',
    '// Derived listings: every consulted listing is closed under the forward rules.',
    '// Replay: every required firing replays from no bindings; primitives, controls and',
    '// Skolem witnesses are checked at the bindings where they run.',
    '// Evidence: every recorded step, call table and listing is used by the check.',
    '',
    "verdict('checked')",
  ]),
])

conformance('the table of a ground tabled call whose answer rests on itself fails', [
  spec('LS-SPEC.11.3, LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "tabled('p', 1)",
    'implied_by(p(X), p(X))',
    "query(p('a'))",
  ]),
  file('proof.js', [
    "p('a')",
    "step(p('a'), clause(1), {X: 'a'}, [p('a')])",
    "called(p('a'), [p('a')])",
  ]),
])

conformance('the table of a ground tabled call whose answer has no step fails', [
  spec('LS-SPEC.11.3, LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "tabled('p', 1)",
    'implied_by(p(X), p(X))',
    "query(p('a'))",
  ]),
  file('proof.js', [
    "p('a')",
    "called(p('a'), [p('a')])",
  ]),
])

conformance('overlapping questions each need their own call table', [
  spec('LS-SPEC.11.3, LS-SPEC.11.5'),
  args("--check-proof proof.js --goal 'r(X)' --goal 'r('\"'\"'a'\"'\"')' program.js"),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
  ]),
  file('proof.js', [
    "r('a')",
    "r('b')",
    "called(r(A), [r('a'), r('b')])",
    "called(r('a'), [r('a')])",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    "r('a')",
    "r('b')",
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

conformance('an overlapping question without its own call table fails', [
  spec('LS-SPEC.11.3, LS-SPEC.11.5'),
  args("--check-proof proof.js --goal 'r(X)' --goal 'r('\"'\"'a'\"'\"')' program.js"),
  exit(2),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
  ]),
  file('proof.js', [
    "r('a')",
    "r('b')",
    "called(r(A), [r('a'), r('b')])",
  ]),
])

conformance('a proof without claims needs the call table of its question', [
  spec('LS-SPEC.11.3, LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
    "query(r('c'))",
  ]),
  file('proof.js', [
  ]),
])

conformance("-c checks a collection over a derived relation with one answer", [
  spec("LS-SPEC.11.3, LS-SPEC.12, README.command-line"),
  args("-c program.js"),
  file('program.js', [
    "fact(a(1))",
    "implies(a(X), b(X))",
    "implies(findall(X, b(X), L), all(L))",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'b(1)',
    'all([1])',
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

// 11.4 Replaying derived facts.
conformance('each listed fact replays its recorded firing', [
  spec('LS-SPEC.11.4, LS-SPEC.12'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'implies(q(X), r(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'r(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'step(r(1), clause(3), {X: 1}, [q(1)])',
    'derived(q(A), [q(1)])',
    'derived(r(A), [r(1)])',
    'called(q(A), [q(1)])',
    'called(r(B), [r(1)])',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'q(1)',
    'r(1)',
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

conformance('a step citing another rule fails', [
  spec('LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'implies(p(X), r(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'r(1)',
    'step(q(1), clause(3), {X: 1}, [p(1)])',
    'step(r(1), clause(3), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'derived(r(A), [r(1)])',
    'called(q(A), [q(1)])',
    'called(r(B), [r(1)])',
  ]),
])

conformance('a step of a listed fact citing a backward rule fails', [
  spec('LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'implied_by(q(X), p(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(3), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1), q(1)])',
  ]),
])

conformance('a step whose uses are not the body instance fails', [
  spec('LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1), p(2))',
    'implies(p(X), q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'q(2)',
    'step(q(1), clause(3), {X: 1}, [p(2)])',
    'step(q(2), clause(3), {X: 2}, [p(2)])',
    'derived(q(A), [q(1), q(2)])',
    'called(q(A), [q(1), q(2)])',
  ]),
])

conformance('a step whose bindings give a variable another value fails', [
  spec('LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), {X: 2}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance('a step whose bindings name a variable the rule lacks fails', [
  spec('LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), {Y: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance('a variable shared by two goals cannot take two values', [
  spec('LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1), r(1), r(2))',
    'implies([p(X), r(X)], q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(4), {X: 1}, [p(1), r(2)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance('derived facts supporting each other only through a cycle fail', [
  spec('LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(s(1))',
    'implies(s(X), p(X))',
    'implies(p(X), q(X))',
    'implies(q(X), p(X))',
  ]),
  file('proof.js', [
    'p(1)',
    'q(1)',
    'p(2)',
    'q(2)',
    'step(p(1), clause(2), {X: 1}, [s(1)])',
    'step(q(1), clause(3), {X: 1}, [p(1)])',
    'step(p(2), clause(4), {X: 2}, [q(2)])',
    'step(q(2), clause(3), {X: 2}, [p(2)])',
    'derived(p(A), [p(1), p(2)])',
    'derived(q(A), [q(1), q(2)])',
    'called(p(A), [p(1), p(2)])',
    'called(q(B), [q(1), q(2)])',
  ]),
])

conformance('once replays its first answer', [
  spec('LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(go(1), p(1), p(2))',
    'implies([go(N), once(p(X))], first(X))',
  ]),
  file('proof.js', [
    'first(1)',
    'step(first(1), clause(4), {N: 1, X: 1}, [go(1), once(p(1))])',
    'derived(first(A), [first(1)])',
    'called(first(A), [first(1)])',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'first(1)',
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

conformance('once that uses a later answer fails', [
  spec('LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(go(1), p(1), p(2))',
    'implies([go(N), once(p(X))], first(X))',
  ]),
  file('proof.js', [
    'first(1)',
    'step(first(1), clause(4), {N: 1, X: 1}, [go(1), once(p(1))])',
    'derived(first(A), [first(1), first(2)])',
    'called(first(A), [first(1), first(2)])',
    'first(2)',
    'step(first(2), clause(4), {N: 1, X: 2}, [go(1), once(p(2))])',
  ]),
])

conformance('a negation that does not hold fails', [
  spec('LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1), q(1))',
    'implies([p(X), not(q(X))], ok(X))',
  ]),
  file('proof.js', [
    'ok(1)',
    'step(ok(1), clause(3), {X: 1}, [p(1), not(q(1))])',
    'derived(ok(A), [ok(1)])',
    'called(ok(A), [ok(1)])',
  ]),
])

conformance('arithmetic is computed, not accepted', [
  spec('LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(n(4))',
    'implies([n(X), is(Y, mul(X, 2))], double(X, Y))',
  ]),
  file('proof.js', [
    'double(4, 8)',
    'step(double(4, 8), clause(2), {X: 4, Y: 8}, [n(4), is(8, mul(4, 2))])',
    'derived(double(A, B), [double(4, 8), double(4, 9)])',
    'called(double(A, B), [double(4, 8), double(4, 9)])',
    'double(4, 9)',
    'step(double(4, 9), clause(2), {X: 4, Y: 9}, [n(4), is(9, mul(4, 2))])',
  ]),
])

conformance('a control step replays the side of the disjunction it uses', [
  spec('LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(a(1))',
    'implies(a(X), b(X))',
    'implies([a(X), or(q(X), b(X))], c(X))',
  ]),
  file('proof.js', [
    'b(1)',
    'c(1)',
    'step(b(1), clause(2), {X: 1}, [a(1)])',
    'step(c(1), clause(3), {X: 1}, [a(1), or(q(1), b(1))])',
    "step(or(q(1), b(1)), 'control', {}, [b(1)])",
    'derived(b(A), [b(1)])',
    'derived(c(A), [c(1)])',
    'called(b(A), [b(1)])',
    'called(c(B), [c(1)])',
    'called(b(1), [b(1)])',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'b(1)',
    'c(1)',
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

conformance('a control step using a side that does not hold fails', [
  spec('LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(a(1))',
    'implies(a(X), b(X))',
    'implies([a(X), or(q(X), b(X))], c(X))',
  ]),
  file('proof.js', [
    'b(1)',
    'c(1)',
    'step(b(1), clause(2), {X: 1}, [a(1)])',
    'step(c(1), clause(3), {X: 1}, [a(1), or(q(1), b(1))])',
    "step(or(q(1), b(1)), 'control', {}, [q(1)])",
    'derived(b(A), [b(1)])',
    'derived(c(A), [c(1)])',
    'called(b(A), [b(1)])',
    'called(c(B), [c(1)])',
    'called(b(1), [b(1)])',
  ]),
])

conformance('a disjunction over derived facts without its control step fails', [
  spec('LS-SPEC.11.4'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(a(1))',
    'implies(a(X), b(X))',
    'implies([a(X), or(q(X), b(X))], c(X))',
  ]),
  file('proof.js', [
    'b(1)',
    'c(1)',
    'step(b(1), clause(2), {X: 1}, [a(1)])',
    'step(c(1), clause(3), {X: 1}, [a(1), or(q(1), b(1))])',
    'derived(b(A), [b(1)])',
    'derived(c(A), [c(1)])',
    'called(b(A), [b(1)])',
    'called(c(B), [c(1)])',
    'called(b(1), [b(1)])',
  ]),
])

conformance('a halted claim with a forged step fails', [
  spec('LS-SPEC.11.4, LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1), p(2))',
    'implies(p(X), q(X))',
    'contradiction(q(1))',
  ]),
  file('proof.js', [
    'q(2)',
    "'false'",
    'step(q(2), clause(3), {X: 2}, [p(1)])',
    "step('false', clause(4), {}, [q(1)])",
    'step(q(1), clause(3), {X: 1}, [p(1)])',
  ]),
])

// 11.5 Deciding the claims.
conformance('a check report of a valid halted proof says its claims follow from a halted program', [
  spec('LS-SPEC.11.5, LS-SPEC.12'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'contradiction(q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    "'false'",
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    "step('false', clause(3), {X: 1}, [q(1)])",
  ]),
  stdout([
    '// Checked claims: these follow from the input program, which halted.',
    'q(1)',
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

conformance('a claim that is no answer fails', [
  spec('LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
    'query(r(X))',
  ]),
  file('proof.js', [
    "r('a')",
    "r('b')",
    "called(r(A), [r('a'), r('b')])",
    "r('c')",
  ]),
])

conformance('a claim that is no instance of a question fails', [
  spec('LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
    'query(r(X))',
  ]),
  file('proof.js', [
    "r('a')",
    "r('b')",
    "called(r(A), [r('a'), r('b')])",
    "p('a')",
  ]),
])

conformance('a proof that leaves out an answer fails, though the claims follow', [
  spec('LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'query(p(X))',
  ]),
  file('proof.js', [
    "p('a')",
  ]),
])

conformance('a claim may repeat an answer', [
  spec('LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'query(p(X))',
  ]),
  file('proof.js', [
    "p('a')",
    "p('b')",
    "p('a')",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    "p('a')",
    "p('b')",
    "p('a')",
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

conformance('claims may come in another order than the answers', [
  spec('LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'query(p(X))',
  ]),
  file('proof.js', [
    "p('b')",
    "p('a')",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    "p('b')",
    "p('a')",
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

conformance('a specialization of a universal answer fails', [
  spec('LS-SPEC.11.5'),
  args("--check-proof proof.js --goal 'p(X)' program.js"),
  exit(2),
  file('program.js', [
    "implied_by(p(X), 'true')",
  ]),
  file('proof.js', [
    "p('a')",
    'called(p(A), [p(B)])',
  ]),
])

conformance('a universal claim for a specific answer fails', [
  spec('LS-SPEC.11.5'),
  args("--check-proof proof.js --goal 'p(X)' program.js"),
  exit(2),
  file('program.js', [
    "fact(p('a'))",
  ]),
  file('proof.js', [
    'p(A)',
  ]),
])

conformance('a universal claim identical up to renaming to its answer checks', [
  spec('LS-SPEC.11.5'),
  args("--check-proof proof.js --goal 'p(X, Y)' program.js"),
  file('program.js', [
    "implied_by(p(X, Y), 'true')",
  ]),
  file('proof.js', [
    'p(Q, R)',
    'called(p(A, B), [p(C, D)])',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'p(Q, R)',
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

conformance('when the conclusions are derived facts, a source fact is no required answer', [
  spec('LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(1), s(2))',
    'implies(s(X), p(X))',
  ]),
  file('proof.js', [
    'p(2)',
    'step(p(2), clause(3), {X: 2}, [s(2)])',
    'derived(p(A), [p(2)])',
    'called(p(A), [p(2), p(1)])',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'p(2)',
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

conformance('when the conclusions are derived facts, a derived fact left out fails', [
  spec('LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1), s(2), s(3))',
    'implies(s(X), p(X))',
  ]),
  file('proof.js', [
    'p(2)',
    'step(p(2), clause(4), {X: 2}, [s(2)])',
    'step(p(3), clause(4), {X: 3}, [s(3)])',
    'derived(p(A), [p(2), p(3)])',
    'called(p(A), [p(2), p(3), p(1)])',
  ]),
])

conformance('a proof without claims fails when the question has answers', [
  spec('LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    "fact(p('a'), p('b'))",
    'implied_by(r(X), p(X))',
    'query(r(X))',
  ]),
  file('proof.js', [
    "called(r(A), [r('a'), r('b')])",
  ]),
])

conformance('a halted proof replays each claim', [
  spec('LS-SPEC.11.5, LS-SPEC.12'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'contradiction(q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    "'false'",
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    "step('false', clause(3), {X: 1}, [q(1)])",
  ]),
  stdout([
    '// Checked claims: these follow from the input program, which halted.',
    'q(1)',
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

conformance("a halted proof's false without its step fails", [
  spec('LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'contradiction(q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    "'false'",
    'step(q(1), clause(2), {X: 1}, [p(1)])',
  ]),
])

conformance("a halted proof's false citing an ordinary rule fails", [
  spec('LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'contradiction(q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    "'false'",
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    "step('false', clause(2), {X: 1}, [q(1)])",
  ]),
])

conformance('a halted claim that is not derived fails', [
  spec('LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'contradiction(q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'p(1)',
    "'false'",
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    "step('false', clause(3), {X: 1}, [q(1)])",
  ]),
])

// 11.6 Nothing unused.
conformance('a step the check does not follow fails', [
  spec('LS-SPEC.11.6'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
    'step(p(1), clause(1), {}, [])',
  ]),
])

conformance('a call table the check does not consult fails', [
  spec('LS-SPEC.11.6'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
    'called(q(2), [])',
  ]),
])

conformance('a listing the check does not consult fails', [
  spec('LS-SPEC.11.6'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'implies(p(X), s(X))',
    'query(q(X))',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
    'derived(s(A), [s(1)])',
    'step(s(1), clause(3), {X: 1}, [p(1)])',
  ]),
])
