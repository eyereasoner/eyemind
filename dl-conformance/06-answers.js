// DL-SPEC 6. Answers.

conformance("DL: outputs follow directive order", [
  spec("DL-SPEC.6"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number) .output q q(10). q(-2). p(1).",
  ]),
  stderr("empty"),
  stdout(["p(1).", "q(-2).", "q(10)."]),
])

conformance("DL: symbol order uses code points", [
  spec("DL-SPEC.6"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:symbol) .output p p(\"😀\"). p(\"\").",
  ]),
  stderr("empty"),
  stdout(["p(\"\").", "p(\"😀\")."]),
])

conformance("DL: nullary relations", [
  spec("DL-SPEC.6"),
  args("program.dl"),
  file("program.dl", [
    ".decl yes() .decl no() yes(). .output no .output yes",
  ]),
  stderr("empty"),
  stdout(["yes()."]),
])

conformance("DL: primitive names remain relations", [
  spec("DL-SPEC.6"),
  args("program.dl"),
  file("program.dl", [
    ".decl not(x:symbol) .output not not(\"true\").",
  ]),
  stderr("empty"),
  stdout(["not(\"true\")."]),
])

conformance("DL: a tuple sorts by later columns too", [
  spec("DL-SPEC.6"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:symbol,y:number) .output p p(\"a\",10). p(\"a\",2).",
  ]),
  stderr("empty"),
  stdout(["p(\"a\", 2).", "p(\"a\", 10)."]),
])
