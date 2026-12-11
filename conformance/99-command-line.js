// The command-line guide. Options, standard input, errors, exit codes, unused clauses and JSON check reports.

// The command-line guide: Command line.
conformance("unused clauses of a program read from standard input", [
  spec("README.command-line, README.unused-clauses"),
  args("--unused"),
  stdin([
    "fact(p(1))",
    "fact(q(2))",
    "query(p(X))",
  ]),
  stdout([
    "unused(line(2), fact(q(2)))",
  ]),
])

conformance('without files the program is read from standard input', [
  spec('README.command-line'),
  args(''),
  stdin([
    'fact(p(1))',
    'implies(p(X), q(X))',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
  ]),
])

conformance('standard input can be one of several program files', [
  spec('README.command-line'),
  args("a.js - --goal 'q(X)'"),
  file('a.js', [
    'fact(p(1))',
  ]),
  stdin([
    'implied_by(q(X), p(X))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'q(1)',
  ]),
])

conformance('goals may be repeated', [
  spec('README.command-line'),
  args("program.js --goal 'p(X)' --goal 'q(X)'"),
  file('program.js', [
    'fact(p(1), q(2))',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(1)',
    'q(2)',
  ]),
])

conformance('errors are printed as eyemind: message and exit with 1', [
  spec('README.command-line'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'implies(not(q), p)',
    'implies(p, q)',
  ]),
  stdout([]),
])

conformance('a missing program file is an error', [
  spec('README.command-line'),
  args('missing.js'),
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
  args('--proof --check-proof proof.js program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', []),
  file('proof.js', []),
  stdout([]),
])

conformance('--unused cannot be combined with --proof', [
  spec('README.command-line'),
  args('--unused --proof program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', []),
  stdout([]),
])

conformance('--unused cannot be combined with --check-proof', [
  spec('README.command-line'),
  args('--unused --check-proof proof.js program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', []),
  file('proof.js', []),
  stdout([]),
])

conformance('--json requires a checking mode', [
  spec('README.command-line'),
  args('--json program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', []),
  stdout([]),
])

conformance('--json requires a checking mode even with --unused', [
  spec('README.command-line'),
  args('--json --unused program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', []),
  stdout([]),
])

conformance('an unknown option is an error', [
  spec('README.command-line'),
  args('--frobnicate program.js'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', []),
  stdout([]),
])

conformance('an option missing its value is an error', [
  spec('README.command-line'),
  args('program.js --goal'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', []),
  stdout([]),
])

conformance('standard input can be read only once', [
  spec('README.command-line'),
  args('- -'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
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
  args('--stats program.js'),
  stderr('json'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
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
  args('-c'),
  stderr('empty'),
  stdin([
    'fact(p(1))',
    'query(p(X))',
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
  args('--prove-and-check --strict-proof program.js'),
  file('program.js', ['fact(a(1))']),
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

conformance("the program to check against may come from standard input", [
  spec("README.command-line"),
  args("--check-proof proof.js"),
  file('proof.js', [
    "q(1)",
    "",
    "step(q(1), clause(2), {X: 1}, [p(1)])",
    'derived(q(A), [q(1)])',
    'called(q(B), [q(1)])',
  ]),
  stdin([
    "fact(p(1))",
    "implies(p(X), q(X))",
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

conformance("--stats with -c prints statistics to standard error and the report to standard output", [
  spec("README.command-line"),
  args("-c --stats program.js"),
  stderr('json'),
  file('program.js', [
    "fact(p(1))",
    "query(p(X))",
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

conformance("--json with --proof is an error", [
  spec("README.command-line"),
  args("--json --proof program.js"),
  exit(1),
  stderr(prefix('eyemind:')),
  file("program.js", [
]),
  stdout([
]),
])

conformance("--strict-proof is not an option of any mode", [
  spec("README.command-line"),
  args("--strict-proof --check-proof proof.js program.js"),
  exit(1),
  stderr(prefix('eyemind:')),
  file("program.js", [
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

conformance("a missing proof file is an error", [
  spec("README.command-line"),
  args("--check-proof missing.js program.js"),
  exit(1),
  stderr(prefix('eyemind:')),
  file("program.js", [
    "fact(p(1))",
  ]),
  stdout([
]),
])

// The command-line guide: JSON check reports.
conformance("--prove-and-check --json prints the report as JSON", [
  spec("README.json-check-reports, README.command-line"),
  args("--prove-and-check --json program.js"),
  file('program.js', [
    "fact(p(1))",
    "query(p(X))",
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

conformance("-c combines with --json", [
  spec("README.json-check-reports, README.command-line"),
  args("-c --json program.js"),
  file('program.js', [
    "fact(p(1))",
    "implies(p(X), q(X))",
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

conformance("--json reports an invalid proof with exit code 2", [
  spec("README.json-check-reports, README.command-line"),
  args("--json --check-proof proof.js program.js"),
  exit(2),
  stderr('empty'),
  file("program.js", [
    "fact(p(1))",
  ]),
  file("proof.js", [
    "p(2)",
  ]),
  stdout('nonempty'),
])

// The command-line guide: Unused clauses.
conformance('clauses no conclusion rests on are unused', [
  spec('README.unused-clauses'),
  args('--unused program.js'),
  file('program.js', [
    "fact(p('a'))",
    "fact(q('b'))",
    'implied_by(s(X), q(X))',
    "fact(z('c'))",
    "implies([p('a'), not(s('a'))], 'ok')",
  ]),
  stdout([
    "unused(line(2), fact(q('b')))",
    'unused(line(3), implied_by(s(X), q(X)))',
    "unused(line(4), fact(z('c')))",
  ]),
])

conformance('a program whose every clause is used lists nothing', [
  spec('README.unused-clauses'),
  args('--unused program.js'),
  file('program.js', [
    "fact(type('socrates', 'human'))",
    "fact(subclass_of('human', 'mortal'))",
    'implies([type(S, A), subclass_of(A, B)], type(S, B))',
    'query(type(X, Y))',
  ]),
  stdout([]),
])

conformance('a clause a negation consults is used when leaving it out changes the conclusions', [
  spec('README.unused-clauses'),
  args('--unused program.js'),
  file('program.js', [
    "fact(p('a'), p('b'))",
    "fact(blocked('b'))",
    'implies([p(X), not(blocked(X))], ok(X))',
  ]),
  stdout([
    "unused(line(1), fact(p('b')))",
  ]),
])

conformance('a clause a negation consults is unused when leaving it out changes nothing', [
  spec('README.unused-clauses'),
  args('--unused program.js'),
  file('program.js', [
    "fact(p('a'))",
    "fact(blocked('b'))",
    'implies([p(X), not(blocked(X))], ok(X))',
  ]),
  stdout([
    "unused(line(2), fact(blocked('b')))",
  ]),
])

conformance('leaving a clause out keeps the numbers of the others and their Skolem terms', [
  spec('README.unused-clauses'),
  args('--unused program.js'),
  file('program.js', [
    "fact(p('a'))",
    "fact(blocked('b'))",
    'implies([p(X), not(blocked(X))], ok(X))',
    'implies(p(X), has(X, Y))',
  ]),
  stdout([
    "unused(line(2), fact(blocked('b')))",
  ]),
])

conformance('a clause a collection consults is used when leaving it out changes the conclusions', [
  spec('README.unused-clauses'),
  args('--unused program.js'),
  file('program.js', [
    'fact(p(1), p(2))',
    'implies([findall(X, p(X), L), length(L, N)], count(N))',
    'fact(length([], 0))',
    'implied_by(length([_, ...T], N), [length(T, M), is(N, add(M, 1))])',
  ]),
  stdout([]),
])

conformance('a multi-line clause is reported with its first line', [
  spec('README.unused-clauses'),
  args('--unused program.js'),
  file('program.js', [
    'fact(p(1))',
    'implied_by(never(X), q(X))',
    'query(p(X))',
  ]),
  stdout([
    'unused(line(2), implied_by(never(X), q(X)))',
  ]),
])

conformance('unused clauses are relative to the goals asked', [
  spec('README.unused-clauses'),
  args("--unused --goal 'a(X)' program.js"),
  file('program.js', [
    'fact(a(1))',
    'fact(b(2))',
  ]),
  stdout([
    'unused(line(2), fact(b(2)))',
  ]),
])

conformance('a forward rule that concludes nothing is unused', [
  spec('README.unused-clauses'),
  args('--unused program.js'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
    'implies(s(X), r(X))',
  ]),
  stdout([
    'unused(line(3), implies(s(X), r(X)))',
  ]),
])

conformance("a duplicate rule that offers only a second derivation is unused", [
  spec("README.unused-clauses"),
  args("--unused program.js"),
  file("program.js", [
    "fact(p(1))",
    "implies(p(X), q(X))",
    "implies(p(X), q(X))",
  ]),
  stdout([
    "unused(line(3), implies(p(X), q(X)))",
  ]),
])

conformance("a duplicate fact is unused", [
  spec("README.unused-clauses"),
  args("--unused program.js"),
  file("program.js", [
    "fact(p(1))",
    "fact(p(1))",
    "implies(p(X), q(X))",
  ]),
  stdout([
    "unused(line(2), fact(p(1)))",
  ]),
])

conformance("a contradiction that never fires is unused", [
  spec("README.unused-clauses"),
  args("--unused program.js"),
  file("program.js", [
    "fact(p(1))",
    "implies(p(X), q(X))",
    "contradiction(r(X))",
  ]),
  stdout([
    "unused(line(3), contradiction(r(X)))",
  ]),
])

conformance("a fact no query answer rests on is unused", [
  spec("README.unused-clauses"),
  args("--unused program.js"),
  file("program.js", [
    "fact(p(1))",
    "fact(r(2))",
    "implies(p(X), q(X))",
    "query(q(X))",
  ]),
  stdout([
    "unused(line(2), fact(r(2)))",
  ]),
])

conformance("a negation consults clauses it reaches through backward rules", [
  spec("README.unused-clauses"),
  args("--unused program.js"),
  file("program.js", [
    "fact(p('a'), p('b'))",
    "fact(banned('b'))",
    "implied_by(blocked(X), banned(X))",
    "implies([p(X), not(blocked(X))], ok(X))",
  ]),
  stdout([
    "unused(line(1), fact(p('b')))",
  ]),
])

conformance("a collection consults only clauses of the same name and arity", [
  spec("README.unused-clauses"),
  args("--unused program.js"),
  file("program.js", [
    "fact(p(1))",
    "fact(p(1, 2))",
    "implies(findall(X, p(X), L), all_of(L))",
  ]),
  stdout([
    "unused(line(2), fact(p(1, 2)))",
  ]),
])

conformance('--unused lists nothing and exits 0 for a program that halts', [
  spec('README.unused-clauses'),
  args('--unused program.js'),
  file('program.js', [
    'fact(a)',
    'implies(a, b)',
    'contradiction(b)',
  ]),
  stdout([
  ]),
])

conformance('--unused gives each clause its line in its own script', [
  spec('README.unused-clauses'),
  args('--unused a.js b.js'),
  file('a.js', [
    'fact(a)',
    '',
    'fact(z)',
  ]),
  file('b.js', [
    '',
    'fact(y)',
    'query(a)',
  ]),
  stdout([
    'unused(line(3), fact(\'z\'))',
    'unused(line(2), fact(\'y\'))',
  ]),
])

conformance('clauses only a contradiction that never fires consults are unused', [
  spec('README.unused-clauses'),
  args('--unused program.js'),
  file('program.js', [
    'fact(a)',
    'fact(g)',
    'contradiction([a, not(g)])',
    'query(a)',
  ]),
  stdout([
    'unused(line(2), fact(\'g\'))',
    'unused(line(3), contradiction(\'a\', not(\'g\')))',
  ]),
])
