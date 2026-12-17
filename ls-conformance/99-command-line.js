// The command-line guide. Options, standard input, errors, exit codes, unused clauses and JSON check reports.

// The command-line guide: Command line.
conformance('unused clauses of a program read from standard input', [
  spec('README.command-line, README.unused-clauses'),
  args('--unused'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [2]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "unused(line(2), fact(q(2)))",
  ]),
])

conformance('without files the program is read from standard input', [
  spec('README.command-line'),
  args('--to eyemind'),
  stdin([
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

conformance('standard input can be one of several program files', [
  spec('README.command-line'),
  args('--to eyemind a.jsonld - --goal "q(X)"'),
  file('a.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'q(1)',
  ]),
])

conformance('goals may be repeated', [
  spec('README.command-line'),
  args('--to eyemind program.jsonld --goal "p(X)" --goal "q(X)"'),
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

conformance('errors are printed as eyemind: message and exit with 1', [
  spec('README.command-line'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "not", "args": ["q"]}], "then": {"call": "p"}},',
    '  {"@type": "Rule", "and": ["p"], "then": {"call": "q"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a missing program file is an error', [
  spec('README.command-line'),
  args('missing.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdout([]),
])

conformance('a proof document given as a program says how to check it', [
  spec('README.command-line'),
  args('proof.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('proof.js', [
    'p(1)',
    '',
    'clause(1, fact(p(1)))',
    '',
    'step(p(1), clause(1), {}, [])',
  ]),
  stdout([]),
])

conformance('--check-proof cannot be combined with --proof', [
  spec('README.command-line'),
  args('--to eyemind --proof --check-proof proof.js program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  file('proof.js', []),
  stdout([]),
])

conformance('--unused cannot be combined with --proof', [
  spec('README.command-line'),
  args('--unused --proof program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('--unused cannot be combined with --check-proof', [
  spec('README.command-line'),
  args('--unused --check-proof proof.js program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  file('proof.js', []),
  stdout([]),
])

conformance('--json requires a checking mode', [
  spec('README.command-line'),
  args('--json program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('--json requires a checking mode even with --unused', [
  spec('README.command-line'),
  args('--json --unused program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('an unknown option is an error', [
  spec('README.command-line'),
  args('--to eyemind --frobnicate program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('an option missing its value is an error', [
  spec('README.command-line'),
  args('--to eyemind program.jsonld --goal'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('standard input can be read only once', [
  spec('README.command-line'),
  args('--to eyemind - -'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('a proof from standard input needs the program in files', [
  spec('README.command-line'),
  args('--check-proof -'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('--stats prints statistics as JSON to standard error', [
  spec('README.command-line'),
  args('--to eyemind --stats program.jsonld'),
  stderr('json'),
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

conformance('--help prints the usage', [
  spec('README.command-line'),
  args('--help'),
  stdout('nonempty'),
])

conformance('-h prints the usage', [
  spec('README.command-line'),
  args('-h'),
  stdout('nonempty'),
])

conformance('-c reads the input program from standard input', [
  spec('README.command-line'),
  args('--to eyemind -c'),
  stderr('empty'),
  stdin([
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

conformance('--version prints the version', [
  spec('README.command-line'),
  args('--version'),
  stdout('nonempty'),
])

conformance('--strict-proof is an unknown option', [
  spec('README.command-line'),
  args('--to eyemind --prove-and-check --strict-proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}}',
    ']}',
  ]),
  exit(1),
  stderr(prefix('eyemind:')),
  stdout([]),
])

conformance('--prove-and-check cannot be combined with --proof', [
  spec('README.command-line'),
  args('-c --proof'),
  exit(1), stderr(prefix('eyemind:')), stdout([]),
])

conformance('--prove-and-check cannot be combined with --check-proof', [
  spec('README.command-line'),
  args('-c --check-proof proof.js'),
  exit(1), stderr(prefix('eyemind:')), stdout([]),
])

conformance('--prove-and-check cannot be combined with --unused', [
  spec('README.command-line'),
  args('-c --unused'),
  exit(1), stderr(prefix('eyemind:')), stdout([]),
])

conformance('the program to check against may come from standard input', [
  spec('README.command-line'),
  args('--to eyemind --check-proof proof.js'),
  file('proof.js', [
    "q(1)",
    "",
    "step(q(1), clause(2), {X: 1}, [p(1)])",
    'derived(q(A), [q(1)])',
    'called(q(B), [q(1)])',
  ]),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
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

conformance('--stats with -c prints statistics to standard error and the report to standard output', [
  spec('README.command-line'),
  args('--to eyemind -c --stats program.jsonld'),
  stderr('json'),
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

conformance("-v prints the version", [
  spec("README.command-line"),
  args("-v"),
  stdout('nonempty'),
])

conformance('--json with --proof is an error', [
  spec('README.command-line'),
  args('--json --proof program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
]),
])

conformance('--strict-proof is not an option of any mode', [
  spec('README.command-line'),
  args('--to eyemind --strict-proof --check-proof proof.js program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
]),
])

conformance("a proof document on standard input is refused as a program", [
  spec("README.command-line"),
  args(""),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    "p(1)",
    "",
    "step(p(1), clause(1), {}, [])",
  ]),
  stdout([
]),
])

conformance('a missing proof file is an error', [
  spec('README.command-line'),
  args('--to eyemind --check-proof missing.js program.jsonld'),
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

// The command-line guide: JSON check reports.
conformance('--prove-and-check --json prints the report as JSON', [
  spec('README.json-check-reports, README.command-line'),
  args('--prove-and-check --json program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout_json([
    "{",
    "  \"valid\": true,",
    "  \"claims\": 1,",
    "  \"steps\": 0,",
    "  \"answers\": [",
    "    \"p(1)\"",
    "  ],",
    "  \"halted\": false,",
    "  \"failures\": []",
    "}",
  ]),
])

conformance('-c combines with --json', [
  spec('README.json-check-reports, README.command-line'),
  args('-c --json program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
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

conformance('--json reports an invalid proof with exit code 2', [
  spec('README.json-check-reports, README.command-line'),
  args('--json --check-proof proof.js program.jsonld'),
  exit(2),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  file("proof.js", [
    "p(2)",
  ]),
  stdout('nonempty'),
])

// The command-line guide: Unused clauses.
conformance('clauses no conclusion rests on are unused', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": ["b"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Fact", "then": {"call": "z", "args": ["c"]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": ["a"]}, {"call": "not", "args": [{"call": "s", "args": ["a"]}]}], "then": {"call": "ok"}}',
    ']}',
  ]),
  stdout([
    "unused(line(2), fact(q('b')))",
    'unused(line(3), implied_by(s(X), q(X)))',
    "unused(line(4), fact(z('c')))",
  ]),
])

conformance('a program whose every clause is used lists nothing', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "type", "args": ["socrates", "human"]}},',
    '  {"@type": "Fact", "then": {"call": "subclass_of", "args": ["human", "mortal"]}},',
    '  {"@type": "Rule", "and": [{"call": "type", "args": [{"@id": "var:S"}, {"@id": "var:A"}]}, {"call": "subclass_of", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}], "then": {"call": "type", "args": [{"@id": "var:S"}, {"@id": "var:B"}]}},',
    '  {"@type": "Query", "and": [{"call": "type", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "type", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a clause a negation consults is used when leaving it out changes the conclusions', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["b"]}},',
    '  {"@type": "Fact", "then": {"call": "blocked", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "blocked", "args": [{"@id": "var:X"}]}]}], "then": {"call": "ok", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "unused(line(2), fact(p('b')))",
  ]),
])

conformance('a clause a negation consults is unused when leaving it out changes nothing', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "blocked", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "blocked", "args": [{"@id": "var:X"}]}]}], "then": {"call": "ok", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "unused(line(2), fact(blocked('b')))",
  ]),
])

conformance('leaving a clause out keeps the numbers of the others and their Skolem terms', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "blocked", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "blocked", "args": [{"@id": "var:X"}]}]}], "then": {"call": "ok", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "has", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    "unused(line(2), fact(blocked('b')))",
  ]),
])

conformance('a clause a collection consults is used when leaving it out changes the conclusions', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [2]}},',
    '  {"@type": "Rule", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "p", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}, {"call": "length", "args": [{"@id": "var:L"}, {"@id": "var:N"}]}], "then": {"call": "count", "args": [{"@id": "var:N"}]}},',
    '  {"@type": "Fact", "then": {"call": "length", "args": [{"list": []}, 0]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "length", "args": [{"@id": "var:T"}, {"@id": "var:M"}]}, {"call": "is", "args": [{"@id": "var:N"}, {"call": "add", "args": [{"@id": "var:M"}, 1]}]}], "then": {"call": "length", "args": [{"list": [{"@id": "var:_"}], "tail": {"@id": "var:T"}}, {"@id": "var:N"}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('unused clauses are relative to the goals asked', [
  spec('README.unused-clauses'),
  args('--unused --goal "a(X)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "b", "args": [2]}}',
    ']}',
  ]),
  stdout([
    'unused(line(2), fact(b(2)))',
  ]),
])

conformance('a forward rule that concludes nothing is unused', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "s", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    'unused(line(3), implies(s(X), r(X)))',
  ]),
])

conformance('a duplicate rule that offers only a second derivation is unused', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "unused(line(3), implies(p(X), q(X)))",
  ]),
])

conformance('a duplicate fact is unused', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "unused(line(2), fact(p(1)))",
  ]),
])

conformance('a contradiction that never fires is unused', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "r", "args": [{"@id": "var:X"}]}]}',
    ']}',
  ]),
  stdout([
    "unused(line(3), contradiction(r(X)))",
  ]),
])

conformance('a fact no query answer rests on is unused', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "r", "args": [2]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "unused(line(2), fact(r(2)))",
  ]),
])

conformance('a negation consults clauses it reaches through backward rules', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["b"]}},',
    '  {"@type": "Fact", "then": {"call": "banned", "args": ["b"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "banned", "args": [{"@id": "var:X"}]}], "then": {"call": "blocked", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "blocked", "args": [{"@id": "var:X"}]}]}], "then": {"call": "ok", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    "unused(line(2), fact(p('b')))",
  ]),
])

conformance('a collection consults only clauses of the same name and arity', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1, 2]}},',
    '  {"@type": "Rule", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "p", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}], "then": {"call": "all_of", "args": [{"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    "unused(line(2), fact(p(1, 2)))",
  ]),
])

conformance('--unused lists nothing and exits 0 for a program that halts', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a"}},',
    '  {"@type": "Rule", "and": ["a"], "then": {"call": "b"}},',
    '  {"@type": "Contradiction", "and": ["b"]}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('--unused gives each clause its statement number in its own file', [
  spec('README.unused-clauses'),
  args('--unused a.jsonld b.jsonld'),
  file('a.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a"}},',
    '  {"@type": "Fact", "then": {"call": "z"}}',
    ']}',
  ]),
  file('b.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "y"}},',
    '  {"@type": "Query", "and": ["a"], "then": {"call": "a"}}',
    ']}',
  ]),
  stdout([
    'unused(line(2), fact(\'z\'))',
    'unused(line(1), fact(\'y\'))',
  ]),
])

conformance('clauses only a contradiction that never fires consults are unused', [
  spec('README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a"}},',
    '  {"@type": "Fact", "then": {"call": "g"}},',
    '  {"@type": "Contradiction", "and": ["a", {"call": "not", "args": ["g"]}]},',
    '  {"@type": "Query", "and": ["a"], "then": {"call": "a"}}',
    ']}',
  ]),
  stdout([
    'unused(line(2), fact(\'g\'))',
    'unused(line(3), contradiction(\'a\', not(\'g\')))',
  ]),
])
