// N3-SPEC 3. Syntax.

conformance("N3: keywords can have a leading @", [
  spec("N3-SPEC.3"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":s @a :C; @has :p @true.",
    ":x @is :q @of :y.",
    "{ ?s a :C; :p true. ?y :q ?x } => { ?s :ok ?x, ?y }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":s :ok :x .",
    ":s :ok :y .",
  ]),
])

conformance("N3: an arrow to the left inverts a statement", [
  spec("N3-SPEC.3"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":x <- :q :y.",
    "{ :y :q ?x } => { :ok :is ?x }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":ok :is :x .",
  ]),
])

conformance("N3: a path is read from left to right", [
  spec("N3-SPEC.3"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":joe :mother :ann. :ann :office :o. :sue :mother :ann.",
    "{ :joe!:mother!:office :is ?x } => { ?x :wrong 1 }.",
    "{ :joe!:mother :office ?o } => { :office :is ?o }.",
    "{ :joe!:mother^:mother :likes ?x } => { :liked :is ?x }. :sue :likes :tea.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":office :is :o .",
    ":liked :is :tea .",
  ]),
])

conformance("N3: a subject can stand alone", [
  spec("N3-SPEC.3"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":s. [ id :x :p :o ]. [ :p :o2 ].",
    "{ ?s :p ?o } => { :found :is ?o }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":found :is :o .",
    ":found :is :o2 .",
  ]),
])

conformance("N3: a carriage return ends a comment", [
  spec("N3-SPEC.3"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "# comment\r:s :p 1.",
    "{ ?s :p ?o } => { ?s :q ?o }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":s :q 1 .",
  ]),
])

conformance("N3: a statement needs its period", [
  spec("N3-SPEC.3"),
  args("a.n3"),
  exit(1),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":s :p 1",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("N3: an undeclared prefix is an error", [
  spec("N3-SPEC.3"),
  args("a.n3"),
  exit(1),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":s ex:p 1.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("N3: rdf:nil and () are one term", [
  spec("N3-SPEC.3.1"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":s :p rdf:nil. :t :p ().",
    "{ ?s :p () } => { ?s :a 1 }.",
    "{ ?s :p rdf:nil } => { ?s :b 1 }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":s :a 1 .",
    ":t :a 1 .",
    ":s :b 1 .",
    ":t :b 1 .",
  ]),
])

conformance("N3: a collection can be taken apart, and one described by triples is a list", [
  spec("N3-SPEC.3.1"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":s :l (1 2). :t :l _:c. _:c rdf:first 7; rdf:rest rdf:nil.",
    "{ :s :l ?l. ?l rdf:first ?x; rdf:rest ?r } => { :s :parts (?x ?r) }.",
    "{ :t :l ?l. ?l list:length ?n } => { :t :length ?n }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":s :parts (1 (2)) .",
    ":t :length 1 .",
  ]),
])

conformance("N3: the rest of a list is never the list itself, also beside a list described by triples", [
  spec("N3-SPEC.3.1"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":s :l (1 2), (2). :t :l _:c. _:c rdf:first 7; rdf:rest rdf:nil.",
    "{ (1 2) list:rest (1 2) } => { :itself :is true }.",
    "{ :s :l ?a, ?b. ?a list:rest ?b } => { ?a :rest ?b }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    "(1 2) :rest (2) .",
  ]),
])

conformance("N3: literals, formulas and collections can stand anywhere", [
  spec("N3-SPEC.3.1"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "1 (2) { :a :b :c }.",
    "{ ?s (?p) ?o } => { :found :is (?s ?p ?o) }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":found :is (1 2 { :a :b :c }) .",
  ]),
])

conformance("N3: numbers of different types are different terms with one value", [
  spec("N3-SPEC.3.2"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{ 1 log:notEqualTo 1.0. 1.0 log:notEqualTo 1e0. 1 math:equalTo 1.0. 1.0 math:equalTo 1e0 } => { :ok :is 1 }.",
    "{ 1.10 log:equalTo 1.1. 1.0e0 log:equalTo 1e0 } => { :ok :is 2 }.",
    "{ \"1\"^^xsd:boolean log:equalTo true } => { :wrong :is 1 }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":ok :is 1 .",
    ":ok :is 2 .",
  ]),
])

conformance("N3: an integer has any size", [
  spec("N3-SPEC.3.2"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{ (123456789012345678901234567890 1) math:sum ?x } => { :sum :is ?x }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":sum :is 123456789012345678901234567891 .",
  ]),
])

conformance("N3: declared variables, triple terms and standard prefixes", [
  spec("N3-SPEC.3.3"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "@forAll :v.",
    ":s :says <<( :a :b :c )>>; :n 4.",
    "{ :s :says <<( ?x :b ?y )>> } => { ?x :to ?y }.",
    "{ :s :n :v } => { :n :is :v }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":a :to :c .",
    ":n :is 4 .",
  ]),
])
