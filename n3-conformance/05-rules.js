// N3-SPEC 5. Rules.

conformance("N3: forward and backward rules work together", [
  spec("N3-SPEC.5"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":peter :slings :webs. :street :traffic :heavy.",
    "{ ?x :moves :flying } <= { ?x :slings :webs }.",
    "{ ?x :moves :flying. ?s :traffic :heavy } => { ?s :watch ?x }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":street :watch :peter .",
  ]),
])

conformance("N3: a premise that holds with the conclusion false is an error", [
  spec("N3-SPEC.5"),
  args("a.n3"),
  exit(65),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":x a :Cat, :Dog.",
    "{ ?x a :Cat, :Dog } => false.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("N3: a conclusion can be a formula found by the premise", [
  spec("N3-SPEC.5"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":simon :says { :birds :can :fly }.",
    "{ :simon :says ?g } => ?g.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":birds :can :fly .",
  ]),
])

conformance("N3: a rule can conclude a rule", [
  spec("N3-SPEC.5"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":likes a :Symmetric. :a :likes :b.",
    "{ ?p a :Symmetric } => { { ?x ?p ?y } => { ?y ?p ?x } }.",
    "{ ?x :likes :a } log:query { :found :is ?x }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":found :is :b .",
  ]),
])

conformance("N3: the order of a premise has no meaning", [
  spec("N3-SPEC.5"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{ (?x 1) math:sum ?y. :s :p ?x } => { :s :next ?y }.",
    ":s :p 4.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":s :next 5 .",
  ]),
])

conformance("N3: true and the empty formula are the same premise", [
  spec("N3-SPEC.5"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{} => { :a :is 1 }.",
    "true => { :b :is 2 }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":a :is 1 .",
    ":b :is 2 .",
  ]),
])

conformance("N3: a blank node is added only where nobody is known", [
  spec("N3-SPEC.5.1"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":ann a :Person. :jo a :Person; :father :bob.",
    "{ ?x a :Person } => { ?x :father _:f }.",
    "{ ?x :father ?f. ?f log:rawType log:Other } log:query { ?x :known ?f }.",
    "{ ?x :father ?f. ?f log:notEqualTo :bob } log:query { ?x :new true }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":jo :known :bob .",
    ":ann :new true .",
  ]),
])

conformance("N3: log:query selects the output", [
  spec("N3-SPEC.5.2"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":a :p 1. { ?x :p ?y } => { ?x :q ?y }.",
    "{ ?x :q ?y } log:query { ?x :answer ?y }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":a :answer 1 .",
  ]),
])

conformance("N3: a tabled relation can call itself first", [
  spec("N3-SPEC.5.2"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "[] log:table :path. :a :edge :b. :b :edge :a.",
    "{ ?x :path ?z } <= { ?x :path ?y. ?y :edge ?z }.",
    "{ ?x :path ?y } <= { ?x :edge ?y }.",
    "{ :a :path ?x } log:query { :a :reaches ?x }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":a :reaches :a .",
    ":a :reaches :b .",
  ]),
])

conformance("N3: what follows from every alternative is certain", [
  spec("N3-SPEC.5.3"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":b a :Car. { ?c a :Car } => { { ?c a :Green } log:or { ?c a :Blue } }.",
    "{ ?c a :Green } => { ?c a :Nice }. { ?c a :Blue } => { ?c a :Nice }.",
    "{ { ?c a :Nice } log:certain true } => { ?c :certainly :nice }.",
    "{ { ?c a :Green } log:certain true } => { ?c :certainly :green }.",
    "{ { ?c a :Green } log:openCase ?x } => { ?c :open :green }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":b :certainly :nice .",
    ":b :open :green .",
  ]),
])

conformance("N3: a triple that a case decides needs log:certain", [
  spec("N3-SPEC.5.3"),
  args("a.n3"),
  exit(1),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{ :b a :Green } log:or { :b a :Blue }.",
    "{ :b a ?x } log:query { :b :is ?x }.",
  ]),
  stderr("nonempty"),
  stdout([]),
])
