// LE-SPEC 8. Embedded Prolog. Embedded Prolog.

conformance("LE: an embedded Prolog goal can test an atom and fail", [
  spec("LE-SPEC.8"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a number* has a label, *a value* is labeled.",
    "the knowledge base demo includes:",
    "dock has a label.",
    "5 has a label.",
    "a value V is labeled",
    "    if V has a label",
    "    and prolog atom(V).",
    "query q is: which value is labeled.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "dock is labeled.",
  ]),
])
