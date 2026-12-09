// JRL-SPEC Goals, logical terms and evaluation.

conformance("JRL: and runs goals in order after if", [
  spec("JRL-SPEC.3.4"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"and\": [{\"call\": \"not_identical\", \"args\": [{\"@id\": \"var:y\"}, {\"@id\": \"ex:c\"}]}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: not of a graph succeeds when the pattern has no match", [
  spec("JRL-SPEC.3.4"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"and\": [{\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"var:y\", \"p\": {\"@id\": \"var:_\"}}}]}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JRL: findall_sorted over a graph collects every match", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall_sorted\", \"args\": [{\"@id\": \"var:o\"}, {\"@graph\": {\"@id\": \"var:_\", \"p\": \"var:o\"}}, {\"@id\": \"var:all\"}]}], \"then\": {\"call\": \"objects\", \"args\": [{\"@id\": \"var:all\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(objects([iri('http://example.org/b'), iri('http://example.org/c')]))"]),
])

conformance("JRL: a logical head in a forward rule makes a witness of a free variable", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"call\": \"owner\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:w\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "owner(iri('http://example.org/a'), skolem(3, 'V_w', [iri('http://example.org/a')]))", "owner(iri('http://example.org/b'), skolem(3, 'V_w', [iri('http://example.org/b')]))"]),
])

conformance("JRL: var:_1 is shared and anonymous to a negation", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"and\": [{\"call\": \"not\", \"args\": [{\"list\": [{\"@graph\": {\"@id\": \"var:y\", \"p\": \"var:_1\"}}, {\"@graph\": {\"@id\": \"var:_1\", \"p\": {\"@id\": \"var:_\"}}}]}]}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JRL: a BackwardRule answers calls, tabled over a cycle", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"call\": \"edge\", \"args\": [\"a\", \"b\"]}, {\"call\": \"edge\", \"args\": [\"b\", \"a\"]}]},", "{\"@type\": \"Tabled\", \"call\": \"path\", \"arity\": 2},", "{\"@type\": \"BackwardRule\", \"and\": [{\"call\": \"edge\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"path\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}},", "{\"@type\": \"BackwardRule\", \"and\": [{\"call\": \"path\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:z\"}]}, {\"call\": \"edge\", \"args\": [{\"@id\": \"var:z\"}, {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"path\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"path\", \"args\": [\"a\", {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"path\", \"args\": [\"a\", {\"@id\": \"var:y\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(path('a', 'a'))", "jrl_result(path('a', 'b'))"]),
])

conformance("JRL: a Contradiction halts with false", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Contradiction\", \"if\": {\"@id\": \"ex:a\", \"p\": \"ex:b\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(65),
  stdout(["// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.", "'false'"]),
])

conformance("JRL: rdf_add adds decimals exactly", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [{\"@value\": \"0.1\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"0.2\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:s\"}]}], \"then\": {\"@id\": \"ex:sum\", \"q\": \"var:s\"}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/sum'), iri('http://example.org/q'), literal('0.3', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')"]),
])

conformance("JRL: a call to rdf/4 states a quad as written", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"call\": \"rdf\", \"args\": [{\"@id\": \"var:y\"}, {\"@id\": \"ex:q\"}, {\"@id\": \"var:x\"}, \"default_graph\"]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: a triple head with an ineligible subject is not produced", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:s\"}, 42]}], \"then\": {\"@id\": \"var:s\", \"q\": \"ex:a\"}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])
