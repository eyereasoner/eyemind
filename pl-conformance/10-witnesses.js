// PL-SPEC 10. Witnesses. Witnesses.

conformance("PL: a witness is made only where no known value fits", [
  spec("PL-SPEC.10"),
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
  spec("PL-SPEC.10"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p(X, W) :- q(X), fresh(W), r(X).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: fresh/1 needs a variable in the rule head", [
  spec("PL-SPEC.10"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "ready :- fresh(W).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: fresh/1 cannot be queried", [
  spec("PL-SPEC.10"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "?- fresh(W).",
  ]),
  stderr("nonempty"),
  stdout([]),
])
