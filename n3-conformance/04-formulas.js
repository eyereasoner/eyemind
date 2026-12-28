// N3-SPEC 4. Formulas.

conformance("N3: a formula does not state its triples", [
  spec("N3-SPEC.4"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":lois :believes { :superman :can :fly }.",
    "{ :superman :can ?x } => { :wrong :is ?x }.",
    "{ :lois :believes { ?s :can ?x } } => { ?s :believed ?x }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":superman :believed :fly .",
  ]),
])

conformance("N3: a formula is a set of triples", [
  spec("N3-SPEC.4"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":s :says { :a :b 1. :c :d 2. :a :b 1 }.",
    "{ :s :says { :c :d 2. :a :b 1 } } => { :same :is true }.",
    "{ :s :says { :a :b 1 } } => { :part :is true }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":same :is true .",
  ]),
])

conformance("N3: a blank node of a formula matches a blank node and nothing else", [
  spec("N3-SPEC.4"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":socrates :says { _:x a :Mortal }. :plato :says { :plato a :Mortal }.",
    "{ ?w :says { _:y a :Mortal } } => { ?w :first true }.",
    "{ ?w :says { ?y a :Mortal } } => { ?w :second ?y }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":socrates :first true .",
    ":plato :second :plato .",
  ]),
])

conformance("N3: equal individuals are not exchanged in a formula", [
  spec("N3-SPEC.4"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":superman = :clark. :lois :believes { :superman :can :fly }.",
    "{ :lois :believes { :clark :can :fly } } => { :wrong :is 1 }.",
    "{ :superman = ?x } => { ?x :same :superman }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":clark :same :superman .",
  ]),
])
