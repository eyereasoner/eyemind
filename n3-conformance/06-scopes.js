// N3-SPEC 6. Scopes and negation.

conformance("N3: a formula is a scope of its own, without rules", [
  spec("N3-SPEC.6"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":paper :reports { :a :beaten true }. :a :met :c. :b :met :c. :b :beaten true.",
    "{ ?x :beaten true } => { ?x a :Loser }.",
    "{ ?x :met :c. :paper :reports ?g. ?g log:notIncludes { ?x :beaten true } } => { ?x :unreported true }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":b a :Loser .",
    ":b :unreported true .",
  ]),
])

conformance("N3: a variable that nothing binds stands for the whole program", [
  spec("N3-SPEC.6"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":tux a :Penguin. :tweety a :Bird. { ?x a :Penguin } => { ?x a :Bird }.",
    "{ ?x a :Bird. ?SCOPE log:notIncludes { ?x a :Penguin } } => { ?x :can :fly }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":tux a :Bird .",
    ":tweety :can :fly .",
  ]),
])

conformance("N3: log:collectAllIn lists the values in its scope", [
  spec("N3-SPEC.6"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":q a :M. :s :says { :q a :K. :q a :L }.",
    "{ :s :says ?g. (?t { :q a ?t } ?l) log:collectAllIn ?g } => { :formula :has ?l }.",
    "{ (?t { :q a ?t } ?l) log:collectAllIn _:all } => { :program :has ?l }.",
    "{ (?t { :z a ?t } ?l) log:collectAllIn _:all } => { :nothing :has ?l }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":nothing :has () .",
    ":formula :has (:K :L) .",
    ":program :has (:M) .",
  ]),
])

conformance("N3: log:forAllIn checks each case in its scope", [
  spec("N3-SPEC.6"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":s :says { :x a :Task; :state :Done }. :t :says { :x a :Task }. :u :says { :x a :Other }.",
    "{ ?w :says ?g. ({ ?x a :Task } { ?x :state :Done }) log:forAllIn ?g } => { ?w :finished true }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":s :finished true .",
    ":u :finished true .",
  ]),
])

conformance("N3: a conclusion cannot depend on its own absence", [
  spec("N3-SPEC.6"),
  args("a.n3"),
  exit(1),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{ ?S log:notIncludes { :a :b 1 } } => { :a :b 1 }.",
  ]),
  stderr("nonempty"),
  stdout([]),
])
