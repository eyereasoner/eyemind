// PL-SPEC A first program, Documents, Syntax, Requests and Output.

conformance("PL: the first program", [
  spec("PL-SPEC.a-first-program"),
  args("program.pl"),
  file("program.pl", [
    "human(socrates).",
    "mortal(Person) :- human(Person).",
    "",
    "?- mortal(Who).",
    "?- why.",
    "?- check(mortal(socrates)).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "mortal(socrates).",
    "",
    "% Goal check 2",
    "check_result(2, true).",
  ]),
])

conformance("PL: a request uses rules that come after it", [
  spec("PL-SPEC.documents"),
  args("program.pl"),
  file("program.pl", [
    "?- grandparent(ada, Who).",
    "grandparent(X, Z) :- parent(X, Y), parent(Y, Z).",
    "parent(ada, bea).",
    "parent(bea, cy).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "grandparent(ada, cy).",
  ]),
])

conformance("PL: several files are one program", [
  spec("PL-SPEC.documents"),
  args("rules.pl facts.pl"),
  file("rules.pl", [
    "mortal(P) :- human(P).",
    ":- table mortal/1.",
  ]),
  file("facts.pl", [
    "human(socrates).",
    "?- mortal(Who).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "mortal(socrates).",
  ]),
])

conformance("PL: a table directive may name a predicate without clauses", [
  spec("PL-SPEC.documents"),
  args("program.pl"),
  file("program.pl", [
    ":- table unused/2.",
    "p(1).",
    "?- p(X).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "p(1).",
  ]),
])

conformance("PL: a directive other than table is rejected", [
  spec("PL-SPEC.documents"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    ":- dynamic p/1.",
    "p(1).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: RDF data states rdf/4 facts", [
  spec("PL-SPEC.documents"),
  args("program.pl data.ttl"),
  file("program.pl", [
    "name(S, N) :- rdf(S, iri('http://example.org/name'), literal(N, _), default_graph).",
    "?- name(S, N).",
  ]),
  file("data.ttl", [
    "<http://example.org/ada> <http://example.org/name> \"Ada\" .",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "name(iri('http://example.org/ada'), 'Ada').",
  ]),
])

conformance("PL: comments and a full stop before a comment", [
  spec("PL-SPEC.layout-and-comments"),
  args("program.pl"),
  file("program.pl", [
    "% A line comment.",
    "p(1). /* a block comment,",
    "   over two lines */ p(2).%",
    "p(3).",
    "?- p(3).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "p(3).",
  ]),
])

conformance("PL: an unclosed block comment is rejected", [
  spec("PL-SPEC.layout-and-comments"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p(1).",
    "/* not closed",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: quoted atoms, strings, reals and escapes", [
  spec("PL-SPEC.names-variables-and-quotes"),
  args("program.pl"),
  file("program.pl", [
    "p('red-fox', \"text\", 'it''s', 0.5, 1.0e3, 'a\\nb', '\\u00e9').",
    "?- p(A, B, C, D, E, F, G).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "p('red-fox', \"text\", 'it\\'s', 0.5, 1000.0, 'a\\nb', 'é').",
  ]),
])

conformance("PL: a quoted atom that needs no quotes is the same atom", [
  spec("PL-SPEC.names-variables-and-quotes, PL-SPEC.terms"),
  args("program.pl"),
  file("program.pl", [
    "?- socrates = 'socrates', '[]' = [].",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "answer(1, []).",
  ]),
])

conformance("PL: a real needs digits before its point", [
  spec("PL-SPEC.names-variables-and-quotes"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p(.5).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: a negative number binds tightest and ^ groups to the right", [
  spec("PL-SPEC.operators"),
  args("program.pl"),
  file("program.pl", [
    "?- X is 2 ** -2, Y is -2 ^ 2, Z is 2 ^ 3 ^ 2.",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "answer(1, [",
    "    binding(\"X\", 0.25),",
    "    binding(\"Y\", -4),",
    "    binding(\"Z\", 512)",
    "]).",
  ]),
])

conformance("PL: a comparison is a goal, not a term", [
  spec("PL-SPEC.syntax, PL-SPEC.operators"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p(X = Y).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: functional notation writes a comparison term", [
  spec("PL-SPEC.syntax, PL-SPEC.terms"),
  args("program.pl"),
  file("program.pl", [
    "?- X = '='(a, b), X =.. L.",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "answer(1, [",
    "    binding(\"X\", '='(a, b)),",
    "    binding(\"L\", ['=', a, b])",
    "]).",
  ]),
])

conformance("PL: queries and goal checks share their numbers", [
  spec("PL-SPEC.requests, PL-SPEC.output"),
  args("program.pl"),
  file("program.pl", [
    "p(a).",
    "?- p(X).",
    "?- p(b).",
    "?- check(p(a)).",
    "?- check(p(b)).",
    "?- why(p(a)).",
    "?- check.",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "p(a).",
    "",
    "% Answer 2",
    "no_answer(2).",
    "",
    "% Goal check 3",
    "check_result(3, true).",
    "",
    "% Goal check 4",
    "check_result(4, false).",
    "",
    "% Answer 5",
    "p(a).",
  ]),
])

conformance("PL: why needs a query before it", [
  spec("PL-SPEC.requests"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "?- why.",
    "p(a).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: answers are facts or bindings", [
  spec("PL-SPEC.output"),
  args("program.pl"),
  file("program.pl", [
    "score(ada, 7).",
    "score(bea, 4).",
    "?- score(P, S), S > 5.",
    "?- score(_, 4).",
    "?- score(P, _Hidden).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "answer(1, [",
    "    binding(\"P\", ada),",
    "    binding(\"S\", 7)",
    "]).",
    "",
    "% Answer 2",
    "answer(2, []).",
    "",
    "% Answer 3",
    "score(ada, 7).",
    "score(bea, 4).",
  ]),
])

conformance("PL: a program without requests writes what its rules derive", [
  spec("PL-SPEC.output, PL-SPEC.evaluation"),
  args("program.pl"),
  file("program.pl", [
    "p(1).",
    "q(X) :- p(X).",
    "r(X) :- q(X), X > 0.",
  ]),
  stderr("empty"),
  stdout([
    "q(1).",
    "r(1).",
  ]),
])

conformance("PL: reals keep a fraction or an exponent", [
  spec("PL-SPEC.output"),
  args("program.pl"),
  file("program.pl", [
    "?- X is 10.0 ** 21, Y is 4.8 / 100000, Z is 15 * 1.0.",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "answer(1, [",
    "    binding(\"X\", 1e21),",
    "    binding(\"Y\", 4.8e-5),",
    "    binding(\"Z\", 15.0)",
    "]).",
  ]),
])

conformance("PL: a record longer than 88 columns puts each argument on a line", [
  spec("PL-SPEC.output"),
  args("program.pl"),
  file("program.pl", [
    "record(alpha_beta_gamma_delta, [one, two, three, four, five, six, seven, eight, nine, ten, eleven]).",
    "?- record(A, B).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "record(",
    "    alpha_beta_gamma_delta,",
    "    [one, two, three, four, five, six, seven, eight, nine, ten, eleven]",
    ").",
  ]),
])

conformance("PL: a list too long for its line fills lines", [
  spec("PL-SPEC.output"),
  args("program.pl"),
  file("program.pl", [
    "numbers([1000001, 1000002, 1000003, 1000004, 1000005, 1000006, 1000007, 1000008, 1000009, 1000010, 1000011, 1000012]).",
    "?- numbers(L).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "numbers([",
    "    1000001, 1000002, 1000003, 1000004, 1000005, 1000006, 1000007, 1000008, 1000009,",
    "    1000010, 1000011, 1000012",
    "]).",
  ]),
])

conformance("PL: quotes and control characters are escaped", [
  spec("PL-SPEC.output"),
  args("program.pl"),
  file("program.pl", [
    "p(\"a\\\"b\", 'tab\\there').",
    "?- p(X, Y).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "p(\"a\\\"b\", 'tab\\there').",
  ]),
])
