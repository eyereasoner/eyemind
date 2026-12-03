// PL-SPEC Compilation to LS: the compiled program, its proofs and its names.

conformance("PL: a proof of the answers checks", [
  spec("PL-SPEC.compilation-to-ls"),
  args("--prove-and-check program.pl"),
  file("program.pl", [
    "human(socrates).",
    "mortal(P) :- human(P).",
    "?- mortal(Who).",
  ]),
  stderr("empty"),
  stdout("nonempty"),
])

conformance("PL: the compiled program prints", [
  spec("PL-SPEC.compilation-to-ls"),
  args("--program program.pl"),
  file("program.pl", [
    "p(1).",
    "?- p(X).",
  ]),
  stderr("empty"),
  stdout("nonempty"),
])

conformance("PL: terms named as LS rules stay data", [
  spec("PL-SPEC.compilation-to-ls"),
  args("program.pl"),
  file("program.pl", [
    "rule(implies(a, b)).",
    "rule(forward(x, y)).",
    "?- rule(R).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "rule(implies(a, b)).",
    "rule(forward(x, y)).",
  ]),
])

conformance("PL: a negation inside a recursion over its demand is decided", [
  spec("PL-SPEC.compilation-to-ls"),
  args("program.pl"),
  file("program.pl", [
    ":- table member/2.",
    "member(X, [X | _]).",
    "member(X, [_ | T]) :- member(X, T).",
    "edge(a, b).",
    "edge(b, c).",
    "edge(c, a).",
    "path(X, X, _, [X]).",
    "path(X, Y, Seen, [X | P]) :- edge(X, Z), \\+ member(Z, Seen), path(Z, Y, [Z | Seen], P).",
    "?- path(a, c, [a], P).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "path(a, c, [a], [a, b, c]).",
  ]),
])
