// DL-SPEC 4. Rules.

conformance("DL: fact variables are unsafe", [
  spec("DL-SPEC.4"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p p(x).",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: head variables must be bound", [
  spec("DL-SPEC.4"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number) p(y) :- q(x).",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: an anonymous head is unsafe", [
  spec("DL-SPEC.4"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number) p(_) :- q(x).",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: negation cannot supply a variable", [
  spec("DL-SPEC.4"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number) p(x) :- q(x), !q(y).",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: equality is a test", [
  spec("DL-SPEC.4"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number) p(x) :- q(y), x = y.",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: a comparison needs a positive atom", [
  spec("DL-SPEC.4"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p p(1) :- 1 < 2.",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: arity is checked", [
  spec("DL-SPEC.4"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p p(1,2).",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: undeclared atom", [
  spec("DL-SPEC.4"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p p(x) :- q(x).",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: constant type mismatch", [
  spec("DL-SPEC.4"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p p(\"1\").",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: join types must agree", [
  spec("DL-SPEC.4"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number) .decl s(a:symbol) p(x) :- q(x), s(x).",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: ordered comparisons need numbers", [
  spec("DL-SPEC.4"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl s(a:symbol) p(1) :- s(x), x < \"b\".",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: comparison types must agree", [
  spec("DL-SPEC.4"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number) p(x) :- q(x), x = \"1\".",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: integer filters can precede their bindings", [
  spec("DL-SPEC.4"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number) q(-1). q(1). q(2). p(x) :- x >= 0, q(x), x <= 2, x != 1, x > -1, x < 3, x = 2.",
  ]),
  stderr("empty"),
  stdout(["p(2)."]),
])

conformance("DL: repeated variables join columns", [
  spec("DL-SPEC.4"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl a(x:number,y:number) a(1,1). a(2,3). p(X) :- a(X,X).",
  ]),
  stderr("empty"),
  stdout(["p(1)."]),
])
