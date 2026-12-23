// LS-SPEC 12. Check Reports. Check reports, in JSON too, and the exit codes of checks.

conformance('a check report is written as JSON with --json', [
  spec('LS-SPEC.12, README.json-check-reports'),
  args('--json --check-proof proof.js program.jsonld'),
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
  ]),
  stdout_json([
    "{",
    "  \"valid\": true,",
    "  \"claims\": 1,",
    "  \"steps\": 1,",
    "  \"answers\": [",
    "    \"q(1)\"",
    "  ],",
    "  \"halted\": false,",
    "  \"failures\": []",
    "}",
  ]),
])

conformance('a check without a contradiction notes that the program can derive one', [
  spec('LS-SPEC.12, README.json-check-reports'),
  args('--json --check-proof proof.js program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Contradiction", "and": [{"call": "p", "args": [1]}]}',
    ']}',
  ]),
  file('proof.js', []),
  stdout_json([
    "{",
    "  \"valid\": true,",
    "  \"claims\": 0,",
    "  \"steps\": 0,",
    "  \"answers\": [],",
    "  \"halted\": false,",
    "  \"note\": \"This check does not show whether the program derives a contradiction.\",",
    "  \"failures\": []",
    "}",
  ]),
])

conformance('an invalid proof exits with 2 and prints its report', [
  spec('LS-SPEC.12, README.command-line'),
  args('--to eyemind --check-proof proof.js program.jsonld'),
  exit(2),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  file('proof.js', [
    "p(2)",
  ]),
  stdout('nonempty'),
])

conformance('-c generates a proof and checks it against the program', [
  spec('LS-SPEC.12, README.command-line'),
  args('--to eyemind -c program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'p(1)',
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

conformance('--prove-and-check generates answers for an external goal', [
  spec('LS-SPEC.12, README.command-line'),
  args('--to eyemind --prove-and-check --goal "p(2)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}}',
    ']}',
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

conformance('--check-proof checks a saved proof against the program', [
  spec('LS-SPEC.12, README.command-line'),
  args('--to eyemind --check-proof proof.js program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('proof.js', [
    "q(1)",
    "",
    "step(q(1), clause(2), {X: 1}, [p(1)])",
    'derived(q(A), [q(1)])',
    'called(q(B), [q(1)])',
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
