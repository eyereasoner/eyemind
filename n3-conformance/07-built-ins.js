// N3-SPEC 7. Built-ins.

conformance("N3: an argument of the wrong type makes a built-in false", [
  spec("N3-SPEC.7"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{ (\"a\" 1) math:sum ?x } => { :wrong :is ?x }.",
    "{ (1 0) math:quotient ?x } => { :wrong :is ?x }.",
    "{ (1 2) math:sum 3.0 } => { :right :is true }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":right :is true .",
  ]),
])

conformance("N3: list built-ins", [
  spec("N3-SPEC.7.1"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{ ((1 2) ?x) list:append (1 2 3) } => { :append :is ?x }.",
    "{ (:a :b) list:iterate (?i :b) } => { :iterate :is ?i }.",
    "{ ((:a :b) 0) list:memberAt ?x } => { :memberAt :is ?x }.",
    "{ ((1 2 1) 1) list:remove ?x } => { :remove :is ?x }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":append :is (3) .",
    ":iterate :is 1 .",
    ":memberAt :is :a .",
    ":remove :is (2) .",
  ]),
])

conformance("N3: string and crypto built-ins", [
  spec("N3-SPEC.7.1"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{ (\"a\" 1 :b) string:concatenation ?x } => { :concatenation :is ?x }.",
    "{ (\"banana\" \"(an)\" \"$1-\") string:replace ?x } => { :replace :is ?x }.",
    "{ (\"x=5;\" \"=([0-9])\") string:scrape ?x } => { :scrape :is ?x }.",
    "{ \"hello world\" crypto:sha ?x } => { :sha :is ?x }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":concatenation :is \"a1http://example.org/b\" .",
    ":replace :is \"ban-an-a\" .",
    ":scrape :is \"5\" .",
    ":sha :is \"2aae6c35c94fcfb415dbe95f408b9ce91ee846ed\" .",
  ]),
])

conformance("N3: time and rounding built-ins", [
  spec("N3-SPEC.7.1"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{ \"2026-12-28T10:20:30.5+01:00\"^^xsd:dateTime time:second ?s; time:timeZone ?z; time:year ?y } => { :time :is (?y ?s ?z) }.",
    "{ 2.5 math:rounded ?x. -2.5 math:rounded ?y. (-7 2) math:remainder ?z } => { :numbers :is (?x ?y ?z) }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":numbers :is (3 -2 -1) .",
    ":time :is (2026 30 \"+01:00\") .",
  ]),
])

conformance("N3: log built-ins", [
  spec("N3-SPEC.7.1"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{ { :a :b :c. { :a :b ?x } => { :d :e ?x } } log:conclusion ?g. ?g log:includes { :d :e ?y } } => { :conclusion :is ?y }.",
    "{ ({ :a :b 1 } { :a :b 1. :c :d 2 }) log:conjunction ?g. ?g log:equalTo { :c :d 2. :a :b 1 } } => { :conjunction :is true }.",
    "{ (:a) log:skolem ?x. (:a) log:skolem ?x. (:b) log:skolem ?y. ?x log:notEqualTo ?y } => { :skolem :is true }.",
    "{ \":a\" log:parsedAsN3 ?g } => { :wrong :is ?g }.",
    "{ :a log:uri ?x } => { :uri :is ?x }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":conclusion :is :c .",
    ":conjunction :is true .",
    ":uri :is \"http://example.org/a\" .",
    ":skolem :is true .",
  ]),
])

conformance("N3: operands are promoted to a common numeric type", [
  spec("N3-SPEC.7.2"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{ (1 2) math:sum ?x } => { :integer :is ?x }.",
    "{ (1 2.5) math:sum ?x } => { :decimal :is ?x }.",
    "{ (1 2.5e0) math:sum ?x } => { :double :is ?x }.",
    "{ (4 2) math:quotient ?x. (1 4) math:quotient ?y } => { :quotient :is (?x ?y) }.",
    "{ (0.1 0.2) math:sum ?x } => { :exact :is ?x }.",
    "{ 0e0 math:cos ?x. 2.6e0 math:rounded ?y } => { :functions :is (?x ?y) }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":integer :is 3 .",
    ":decimal :is 3.5 .",
    ":double :is 3.5e0 .",
    ":quotient :is (2 0.25) .",
    ":exact :is 0.3 .",
    ":functions :is (1.0e0 3) .",
  ]),
])

conformance("N3: additional built-ins", [
  spec("N3-SPEC.7.3"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    ":a :age 3. :b :age 4.",
    "{ ((:a :b) :age) list:map ?x } => { :map :is ?x }.",
    "{ (\"hello\" 2 3) string:substring ?x. (\"hello\" 0) string:charAt ?y } => { :text :is (?x ?y) }.",
    "{ (3 1 3) list:sort ?x. (3 1 3) list:unique ?y. (3 1 3) math:max ?z } => { :lists :is (?x ?y ?z) }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":text :is (\"ell\" \"h\") .",
    ":map :is (3 4) .",
    ":lists :is ((1 3) (3 1) 3) .",
  ]),
])

conformance("N3: a clock is not supported", [
  spec("N3-SPEC.7.3"),
  args("a.n3"),
  exit(1),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{ \"\" time:currentTime ?t } => { :now :is ?t }.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("N3: decimals are exact", [
  spec("N3-SPEC.7.2"),
  args("a.n3"),
  file("a.n3", [
    "@prefix : <http://example.org/>.",
    "{ (12345678901234567890.123 0.001) math:sum ?x } => { :sum :is ?x }.",
    "{ (1.1 1.1) math:product ?x. (1.1 2) math:exponentiation ?y } => { :product :is (?x ?y) }.",
    "{ (1 3) math:quotient ?x. (-2 3) math:quotient ?y } => { :quotient :is (?x ?y) }.",
    "{ 0.1 math:lessThan 0.10000000000000000001 } => { :less :is true }.",
    "{ (0.1 0.2) math:sum 0.30000000000000004 } => { :wrong :is true }.",
  ]),
  stderr("empty"),
  stdout([
    "@prefix : <http://example.org/> .",
    "",
    ":sum :is 12345678901234567890.124 .",
    ":product :is (1.21 1.21) .",
    ":quotient :is (0.3333333333333333333333333333333333 -0.6666666666666666666666666666666667) .",
    ":less :is true .",
  ]),
])
