// N3-SPEC 2. Documents.

conformance("N3: blank node labels belong to their document", [
  spec("N3-SPEC.2"),
  args("a.n3 b.n3 r.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "_:x :p 1.",
  ]),
  file("b.n3", [
    "@prefix : <http://example.org/>.",
    "_:x :q 2.",
  ]),
  file("r.n3", [
    "@prefix : <http://example.org/>.",
    "{ ?x :p 1; :q 2 } => { :same :is true }.",
    "{ ?x :p 1 } => { :first :is 1 }.",
    "{ ?x :q 2 } => { :second :is 2 }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":first :is 1 .",
    ":second :is 2 .",
  ]),
])

conformance("N3: a named graph of RDF data is a formula and is not asserted", [
  spec("N3-SPEC.2"),
  args("d.trig r.n3"),
  file("d.trig", [
    "@prefix : <http://example.org/>.",
    ":g { :a :b :c }",
  ]),
  file("r.n3", [
    "@prefix : <http://example.org/>.",
    "@prefix graph: <https://eyereasoner.github.io/eyemind/graph#>.",
    "{ ?g graph:content { ?s :b ?o } } => { ?g :holds ?o }.",
    "{ ?s :b ?o } => { :wrong :is ?o }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":g :holds :c .",
  ]),
])

conformance("N3: a relative reference is resolved against the last base", [
  spec("N3-SPEC.2"),
  args("a.n3"),
  file("a.n3", [
    "@base <http://example.org/x/>.",
    "@prefix : <http://example.org/>.",
    "BASE <y/>",
    "<z> :p <#f>.",
    "{ ?s :p ?o } => { ?s :q ?o }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    "<http://example.org/x/y/z> :q <http://example.org/x/y/#f> .",
  ]),
])
