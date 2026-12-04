// PL-SPEC Not supported: syntax and directives outside the subset.

conformance("PL rejects: cut", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p :- q, !.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: disjunction", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p :- q ; r.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: if-then-else", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p :- (q -> r).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: a variable as a goal", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p :- X.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: a curly term", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p({a}).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: an operator declaration", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    ":- op(700, xfx, ===).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: an improper list", [
  spec("PL-SPEC.not-supported, PL-SPEC.terms"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p([a | b]).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: a hexadecimal number", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p(0x1F).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: a statement without its full stop", [
  spec("PL-SPEC.syntax"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p(1)",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: a predicate name beginning with $", [
  spec("PL-SPEC.terms"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "'$own'(1).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: a compound name beginning with $ inside a term", [
  spec("PL-SPEC.terms"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p('$string'(abc)).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: a negative arity in a table directive", [
  spec("PL-SPEC.documents"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    ":- table p/-1.",
  ]),
  stderr("nonempty"),
  stdout([]),
])
