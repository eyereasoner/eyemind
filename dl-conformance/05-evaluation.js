// DL-SPEC 5. Evaluation.

conformance("DL: recursive paths through a cycle", [
  spec("DL-SPEC.5"),
  args("program.dl"),
  file("program.dl", [
    ".decl e(x:number,y:number) .decl p(x:number) .output p e(1,2). e(2,1). e(2,3). p(1). p(y) :- p(x), e(x,y).",
  ]),
  stderr("empty"),
  stdout(["p(1).", "p(2).", "p(3)."]),
])

conformance("DL: multiple derivations give one tuple", [
  spec("DL-SPEC.5"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number) q(1). q(2). p(1) :- q(_). p(1). p(1).",
  ]),
  stderr("empty"),
  stdout(["p(1)."]),
])

conformance("DL: mutually recursive relations", [
  spec("DL-SPEC.5"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number) q(5). p(x) :- q(x). q(x) :- p(x).",
  ]),
  stderr("empty"),
  stdout(["p(5)."]),
])

conformance("DL: derived exceptions are complete before negation", [
  spec("DL-SPEC.5"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number) .decl b(x:number) q(1). q(2). p(x) :- !b(x), q(x). b(x) :- q(x), x = 1.",
  ]),
  stderr("empty"),
  stdout(["p(2)."]),
])

conformance("DL: independent anonymous positions", [
  spec("DL-SPEC.5"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl e(x:number,y:number) e(1,2). p(1) :- e(_,_).",
  ]),
  stderr("empty"),
  stdout(["p(1)."]),
])

conformance("DL: negative wildcard tests absence", [
  spec("DL-SPEC.5"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number) .decl e(x:number,y:number) e(1,2). q(1). q(2). p(x) :- q(x), !e(x,_).",
  ]),
  stderr("empty"),
  stdout(["p(2)."]),
])

conformance("DL: direct negative cycle", [
  spec("DL-SPEC.5"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number) p(x) :- q(x), !p(x).",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: indirect negative cycle", [
  spec("DL-SPEC.5"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number) .decl a() a(). p(1) :- a(), !q(2). q(2) :- p(1).",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])
