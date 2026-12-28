// N3-SPEC 9. Answers.

conformance("N3: an answer is a new triple", [
  spec("N3-SPEC.9"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":a :p 1; :q 1. :b :p 2.",
    "{ ?x :p ?y } => { ?x :q ?y }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":b :q 2 .",
  ]),
])

conformance("N3: log:outputString writes text ordered by subject", [
  spec("N3-SPEC.9"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "10 log:outputString \"c\\n\". 2 log:outputString \"a\\n\".",
    "{} => { 9.5 log:outputString \"b\\n\". :x :y :z }.",
  ]),
  stderr("empty"),
  stdout([
    "a",
    "b",
    "c",
  ]),
])
