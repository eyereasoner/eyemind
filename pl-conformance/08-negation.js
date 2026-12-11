// PL-SPEC 8. Negation. Negation.

conformance("PL: a negation succeeds when its goal has no solution", [
  spec("PL-SPEC.8"),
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

conformance("PL: a negated conjunction holds when no solution meets every goal", [
  spec("PL-SPEC.8"),
  args("program.pl"),
  file("program.pl", [
    "q(a). q(b). r(a). r(b). s(b).",
    "p(X) :- q(X), \\+ (r(X), s(X)).",
    "?- p(X).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "p(a).",
  ]),
])

conformance("PL: a negation with an unbound variable is an error", [
  spec("PL-SPEC.8, PL-SPEC.5.1"),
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

conformance("PL: forall holds when every solution meets the action", [
  spec("PL-SPEC.8"),
  args("program.pl"),
  file("program.pl", [
    "parent(tom, bob).",
    "parent(tom, liz).",
    "parent(bob, ann).",
    "male(bob).",
    "all_daughters(X) :- parent(X, _), forall(parent(X, C), \\+ male(C)).",
    "?- all_daughters(X).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "all_daughters(bob).",
  ]),
])
