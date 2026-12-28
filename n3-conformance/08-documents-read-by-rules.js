// N3-SPEC 8. Documents read by rules.

conformance("N3: a document is a formula and is not asserted", [
  spec("N3-SPEC.8"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{ <data.n3> log:semantics ?g. ?g log:includes { ?x a :Person } } => { ?x :found true }.",
    "{ ?x a :Person } => { :wrong :is ?x }.",
  ]),
  file("data.n3", [
    "@prefix : <http://example.org/>.",
    ":ann a :Person.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":ann :found true .",
  ]),
])

conformance("N3: a stated subject names a document, and one that is missing gives an error string", [
  spec("N3-SPEC.8"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":d :at <missing.n3>.",
    "{ :d :at ?d. ?d log:semanticsOrError ?e. ?e string:startsWith \"error(dereference_failed,\" } => { :d :failed true }.",
    "{ :d :at ?d. ?d log:semantics ?g } => { :wrong :is ?g }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":d :failed true .",
  ]),
])
