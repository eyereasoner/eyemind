// PL-SPEC Clauses and goals, Evaluation, Negation, Aggregates and Witnesses.

conformance("PL: a negation succeeds when its goal has no solution", [
  spec("PL-SPEC.negation"),
  args("program.pl"),
  file("program.pl", [
    "bird(tweety).",
    "bird(pingu).",
    "penguin(pingu).",
    "flies(X) :- bird(X), \\+ penguin(X).",
    "?- flies(X).",
    "?- check(\\+ flies(pingu)).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "flies(tweety).",
    "",
    "% Goal check 2",
    "check_result(2, true).",
  ]),
])

conformance("PL: a negated conjunction is rejected", [
  spec("PL-SPEC.negation"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p(X) :- q(X), \\+ (r(X), s(X)).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: a negation with an unbound variable is an error", [
  spec("PL-SPEC.negation, PL-SPEC.binding-modes"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p(X) :- \\+ q(X).",
    "q(a).",
    "?- p(X).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: aggregates count distinct tuples, and min and max fail on none", [
  spec("PL-SPEC.aggregates"),
  args("program.pl"),
  file("program.pl", [
    "p(a, 1).",
    "p(a, 1).",
    "p(b, 2).",
    "p(c, 2).",
    "?- aggregate_all(count, p(_, _), N).",
    "?- aggregate_all(sum(V), p(_, V), S).",
    "?- aggregate_all(min(V), p(_, V), Min), aggregate_all(max(V), p(_, V), Max).",
    "?- aggregate_all(count, p(z, _), N).",
    "?- aggregate_all(sum(V), p(z, V), S).",
    "?- aggregate_all(max(V), p(z, V), M).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "answer(1, [",
    "    binding(\"N\", 3)",
    "]).",
    "",
    "% Answer 2",
    "answer(2, [",
    "    binding(\"S\", 5)",
    "]).",
    "",
    "% Answer 3",
    "answer(3, [",
    "    binding(\"Min\", 1),",
    "    binding(\"Max\", 2)",
    "]).",
    "",
    "% Answer 4",
    "answer(4, [",
    "    binding(\"N\", 0)",
    "]).",
    "",
    "% Answer 5",
    "answer(5, [",
    "    binding(\"S\", 0)",
    "]).",
    "",
    "% Answer 6",
    "no_answer(6).",
  ]),
])

conformance("PL: only the goals before an aggregate group it", [
  spec("PL-SPEC.aggregates"),
  args("program.pl"),
  file("program.pl", [
    "p(a).",
    "p(b).",
    "q(a).",
    "total(X, N) :- aggregate_all(count, p(X), N), q(X).",
    "group(X, N) :- q(X), aggregate_all(count, p(X), N).",
    "?- total(a, N).",
    "?- group(a, N).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "total(a, 2).",
    "",
    "% Answer 2",
    "group(a, 1).",
  ]),
])

conformance("PL: the producer must bind the template", [
  spec("PL-SPEC.aggregates"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "?- aggregate_all(list(Y), p(X), L).",
    "p(1).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: a witness is made only where no known value fits", [
  spec("PL-SPEC.witnesses"),
  args("program.pl"),
  file("program.pl", [
    "registered(ada).",
    "registered(bea).",
    "ticket(ada, t1).",
    "ticket(P, T) :- registered(P), fresh(T).",
    "?- check(aggregate_all(count, ticket(ada, _), 1)).",
    "?- check(aggregate_all(count, ticket(bea, _), 1)).",
    "?- check(ticket(ada, t1)).",
  ]),
  stderr("empty"),
  stdout([
    "% Goal check 1",
    "check_result(1, true).",
    "",
    "% Goal check 2",
    "check_result(2, true).",
    "",
    "% Goal check 3",
    "check_result(3, true).",
  ]),
])

conformance("PL: fresh/1 must be the last goal", [
  spec("PL-SPEC.witnesses"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p(X, W) :- q(X), fresh(W), r(X).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: a table directive still lets a witness rule use known facts", [
  spec("PL-SPEC.evaluation, PL-SPEC.witnesses"),
  args("program.pl"),
  file("program.pl", [
    ":- table ticket/2.",
    "registered(ada).",
    "registered(bea).",
    "ticket(ada, t1).",
    "ticket(P, T) :- registered(P), fresh(T).",
    "?- ticket(ada, T).",
    "?- check(aggregate_all(count, ticket(bea, _), 1)).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "ticket(ada, t1).",
    "",
    "% Goal check 2",
    "check_result(2, true).",
  ]),
])

conformance("PL: fresh/1 needs a variable in the rule head", [
  spec("PL-SPEC.witnesses"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "ready :- fresh(W).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: fresh/1 cannot be queried", [
  spec("PL-SPEC.witnesses"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "?- fresh(W).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: a bound concatenation supplies all splits in a forward rule", [
  spec("PL-SPEC.built-in-predicates, PL-SPEC.binding-modes"),
  args("program.pl"),
  file("program.pl", [
    "split(A, B) :- atom_concat(A, B, ab).",
  ]),
  stderr("empty"),
  stdout([
    "split('', ab).",
    "split(a, b).",
    "split(ab, '').",
  ]),
])

conformance("PL: facts and answers are sets", [
  spec("PL-SPEC.evaluation"),
  args("program.pl"),
  file("program.pl", [
    "p(a).",
    "p(a).",
    "q(X) :- p(X).",
    "?- q(X).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "q(a).",
  ]),
])

conformance("PL: a recursive demand-driven call is answered once per call", [
  spec("PL-SPEC.evaluation"),
  args("program.pl"),
  file("program.pl", [
    ":- table fib/2.",
    "fib(0, 0).",
    "fib(1, 1).",
    "fib(N, F) :- N > 1, A is N - 1, fib(A, X), B is N - 2, fib(B, Y), F is X + Y.",
    "?- fib(100, F).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "fib(100, 354224848179261915075).",
  ]),
])

conformance("PL: an answer that is not ground is an error", [
  spec("PL-SPEC.evaluation"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p(X, Y) :- q(X).",
    "q(1).",
    "?- p(1, Y).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: \\= fails while its variable is unbound", [
  spec("PL-SPEC.binding-modes, PL-SPEC.built-in-predicates"),
  args("program.pl"),
  file("program.pl", [
    "?- X \\= a.",
    "?- X = b, X \\= a.",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "no_answer(1).",
    "",
    "% Answer 2",
    "answer(2, [",
    "    binding(\"X\", b)",
    "]).",
  ]),
])

conformance("PL: names without a built-in meaning are ordinary predicates", [
  spec("PL-SPEC.clauses-and-goals"),
  args("program.pl"),
  file("program.pl", [
    "call(ada).",
    "fail.",
    "?- call(X).",
    "?- fail.",
    "?- atom_length(abc, N).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "call(ada).",
    "",
    "% Answer 2",
    "fail.",
    "",
    "% Answer 3",
    "no_answer(3).",
  ]),
])

conformance("PL: a built-in predicate cannot be defined", [
  spec("PL-SPEC.clauses-and-goals"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "is(1, 2).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: string predicates", [
  spec("PL-SPEC.built-in-predicates"),
  args("program.pl"),
  file("program.pl", [
    "?- X = \"café\", string_length(X, N), string_concat(X, \"!\", Y), contains_text(\"Grand Café\", \"CAFÉ\").",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "answer(1, [",
    "    binding(\"X\", \"café\"),",
    "    binding(\"N\", 4),",
    "    binding(\"Y\", \"café!\")",
    "]).",
  ]),
])

conformance("PL: @< compares two atoms or two strings", [
  spec("PL-SPEC.built-in-predicates"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "?- \"a\" @< b.",
  ]),
  stderr("nonempty"),
  stdout([]),
])
