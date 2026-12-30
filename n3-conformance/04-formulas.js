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

conformance("N3: a variable takes formulas that are equal up to their blank nodes", [
  spec("N3-SPEC.4"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":ann :says { _:x :likes :tea }. :bob :says { _:y :likes :tea }. :carl :says { :dan :likes :tea }.",
    "{ :ann :says ?f. ?w :says ?f } => { ?w :agrees true }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":ann :agrees true .",
    ":bob :agrees true .",
  ]),
])

conformance("N3: equality of formulas renames blank nodes one to one", [
  spec("N3-SPEC.4"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "@prefix log: <http://www.w3.org/2000/10/swap/log#>.",
    ":a :says { _:x :knows _:y }. :b :says { _:z :knows _:z }. :c :says { _:u :knows _:v }.",
    "{ :a :says ?f. :b :says ?g. ?f log:notEqualTo ?g } => { :b :differs true }.",
    "{ :a :says ?f. :c :says ?g. ?f log:notEqualTo ?g } => { :c :differs true }.",
    "{ :a :says ?f. :c :says ?g. ?f log:equalTo ?g } => { :c :same true }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":c :same true .",
    ":b :differs true .",
  ]),
])
