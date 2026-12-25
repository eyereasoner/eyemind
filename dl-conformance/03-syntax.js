// DL-SPEC 3. Syntax.

conformance("DL: comments and escapes", [
  spec("DL-SPEC.3"),
  args("program.dl"),
  file("program.dl", [
    ".decl s(x:symbol) // line",
    "/* two",
    "lines */ s(\"a//b\\n\\\"\"). .output s",
  ]),
  stderr("empty"),
  stdout(["s(\"a//b\\n\\\"\")."]),
])

conformance("DL: exact negative integer", [
  spec("DL-SPEC.3"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p p(-9007199254740993).",
  ]),
  stderr("empty"),
  stdout(["p(-9007199254740993)."]),
])

conformance("DL: numbers are integers", [
  spec("DL-SPEC.3"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p p(1.2).",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: malformed quoted symbol", [
  spec("DL-SPEC.3"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p p(\"bad\\q\").",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: unknown column type", [
  spec("DL-SPEC.3"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:unsigned) .output p",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: no function terms", [
  spec("DL-SPEC.3"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p p(f(1)).",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: a fact needs a period", [
  spec("DL-SPEC.3"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p p(1)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: unterminated block comment", [
  spec("DL-SPEC.3"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p /* hello",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])
