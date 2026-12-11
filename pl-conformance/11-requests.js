// PL-SPEC 11. Requests. Requests and their output.

// The chapter as a whole.
conformance("PL: the first program", [
  spec("PL-SPEC.11"),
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

conformance("PL: queries and goal checks share their numbers", [
  spec("PL-SPEC.11, PL-SPEC.11.1"),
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
  spec("PL-SPEC.11"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "?- why.",
    "p(a).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

// 11.1 Output.
conformance("PL: answers are facts or bindings", [
  spec("PL-SPEC.11.1"),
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
  spec("PL-SPEC.11.1, PL-SPEC.5.2"),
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
  spec("PL-SPEC.11.1"),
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
  spec("PL-SPEC.11.1"),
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
  spec("PL-SPEC.11.1"),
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
  spec("PL-SPEC.11.1"),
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
