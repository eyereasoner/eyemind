// DL-SPEC 2. Documents.

conformance("DL: several files form one program", [
  spec("DL-SPEC.2"),
  args("rules.dl facts.dl"),
  file("rules.dl", [
    ".output p p(x) :- q(x).",
  ]),
  file("facts.dl", [
    ".decl q(n:number) q(2). .decl p(n:number)",
  ]),
  stderr("empty"),
  stdout(["p(2)."]),
])

conformance("DL: an empty output has no rows", [
  spec("DL-SPEC.2"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p ",
  ]),
  stderr("empty"),
  stdout([]),
])

conformance("DL: output is required", [
  spec("DL-SPEC.2"),
  args("program.dl"),
  file("program.dl", [
    ".decl p() p().",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: output must be declared", [
  spec("DL-SPEC.2"),
  args("program.dl"),
  file("program.dl", [
    ".output p",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: outputs cannot repeat", [
  spec("DL-SPEC.2"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .output p",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: declarations cannot repeat", [
  spec("DL-SPEC.2"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl p(y:symbol)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: column names are unique", [
  spec("DL-SPEC.2"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .decl q(x:number,x:number)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: mixed inputs are refused", [
  spec("DL-SPEC.2"),
  args("p.dl a.ttl"),
  file("p.dl", [
    ".decl p(x:number) .output p ",
  ]),
  file("a.ttl", [
    "<urn:a> <urn:b> <urn:c> .",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("DL: file directives are refused", [
  spec("DL-SPEC.2"),
  args("program.dl"),
  file("program.dl", [
    ".decl p(x:number) .output p .input p",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])
