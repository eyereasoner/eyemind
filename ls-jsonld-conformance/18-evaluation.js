// LS-SPEC 18. Evaluating the Loaded Program. Rules and queries, controls and primitives, and every RDF function.

// 4.1 Rules and queries.
conformance("Logic Script (JSON-LD input): a BackwardRule answers calls, tabled over a cycle", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"call\": \"edge\", \"args\": [\"a\", \"b\"]}, {\"call\": \"edge\", \"args\": [\"b\", \"a\"]}]},", "{\"@type\": \"Tabled\", \"call\": \"path\", \"arity\": 2},", "{\"@type\": \"BackwardRule\", \"and\": [{\"call\": \"edge\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"path\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}},", "{\"@type\": \"BackwardRule\", \"and\": [{\"call\": \"path\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:z\"}]}, {\"call\": \"edge\", \"args\": [{\"@id\": \"var:z\"}, {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"path\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"path\", \"args\": [\"a\", {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"path\", \"args\": [\"a\", {\"@id\": \"var:y\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "path('a', 'a')", "path('a', 'b')"]),
])

conformance("Logic Script (JSON-LD input): a triple head with an ineligible subject is not produced", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:s\"}, 42]}], \"then\": {\"@id\": \"var:s\", \"q\": \"ex:a\"}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("Logic Script (JSON-LD input): several heads of one rule are derived together", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": [{\"@id\": \"var:x\", \"ex:r\": {\"@id\": \"var:y\"}}, {\"@id\": \"var:y\", \"ex:s\": {\"@id\": \"var:x\"}}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://example.org/s'), iri('http://example.org/a'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://example.org/s'), iri('http://example.org/b'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/b'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/r'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): rules feed each other until nothing follows", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"ex:t\": {\"@id\": \"var:y\"}}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:t\": {\"@id\": \"var:y\", \"ex:t\": {\"@id\": \"var:z\"}}}, \"then\": {\"@id\": \"var:x\", \"ex:t\": {\"@id\": \"var:z\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/t'), iri('http://example.org/b'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/t'), iri('http://example.org/c'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://example.org/t'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a query does not add facts", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"q\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"ex:leak\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a query reports a triple and a logical term", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": [{\"@id\": \"var:x\", \"q\": \"var:y\"}, {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')", "ls_result(answer(iri('http://example.org/a')))", "ls_result(answer(iri('http://example.org/b')))"]),
])

conformance("Logic Script (JSON-LD input): a quad head with a literal subject from data is not produced", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:a\", \"v\": {\"@id\": \"var:o\"}}, \"then\": {\"@id\": \"var:o\", \"q\": \"ex:a\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("Logic Script (JSON-LD input): rules see facts from a second data file", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld more.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  file("more.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@id\": \"ex:c\", \"p\": \"ex:d\"}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/d'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): the triples of a pattern match triples given by a Fact", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": {\"@id\": \"var:y\", \"p\": \"var:z\"}}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:z\"}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a forward rule closes a relation transitively", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:y\"}},", "{\"@type\": \"Rule\", \"if\": [{\"@id\": \"var:x\", \"r\": \"var:y\"}, {\"@id\": \"var:y\", \"r\": \"var:z\"}], \"then\": {\"@id\": \"var:x\", \"r\": \"var:z\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/b'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/r'), iri('http://example.org/c'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://example.org/r'), iri('http://example.org/d'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/c'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/r'), iri('http://example.org/d'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a negation waits for the rules of the relation it tests", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"@type\": \"ex:Target\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"and\": [{\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"var:x\", \"@type\": \"ex:Target\"}}]}], \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Root\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Target'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Target'), 'default_graph')", "rdf(iri('http://example.org/d'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Target'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Root'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a negation stated before the rules it depends on still waits", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"and\": [{\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"var:x\", \"@type\": \"ex:Target\"}}]}], \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Root\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"@type\": \"ex:Target\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Target'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Target'), 'default_graph')", "rdf(iri('http://example.org/d'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Target'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Root'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a query sees the facts of every rule", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"r\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/d'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): rules never see the answers of a query", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"q\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:y\"}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"r\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"ex:seen\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): queries do not see each other", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"q\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"ex:twice\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a query reports the union of its heads", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:a\", \"p\": \"var:y\"}, \"then\": [{\"@id\": \"ex:a\", \"q\": \"var:y\"}, {\"@id\": \"var:y\", \"q\": \"ex:a\"}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a query head whose subject is a literal is skipped, its other heads kept", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:name\": {\"@id\": \"var:n\"}}, \"then\": [{\"@id\": \"var:n\", \"ex:of\": {\"@id\": \"var:x\"}}, {\"@id\": \"var:x\", \"ex:label\": {\"@id\": \"var:n\"}}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:name\": \"Ann\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/label'), literal('Ann', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a forward head whose subject is a literal is not derived", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:name\": {\"@id\": \"var:n\"}}, \"then\": [{\"@id\": \"var:n\", \"ex:of\": {\"@id\": \"var:x\"}}, {\"@id\": \"var:x\", \"ex:label\": {\"@id\": \"var:n\"}}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:name\": \"Ann\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/label'), literal('Ann', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a head with a literal predicate is not derived", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:rel\": {\"@id\": \"var:k\"}}, \"then\": {\"@id\": \"var:x\", \"var:k\": {\"@id\": \"ex:b\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:rel\": \"knows\"}]}"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("Logic Script (JSON-LD input): a head whose graph is a literal is not derived", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:in\": {\"@id\": \"var:g\"}}, \"then\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:x\", \"q\": \"ex:b\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:in\": \"box\"}]}"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("Logic Script (JSON-LD input): a literal object is eligible", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:name\": {\"@id\": \"var:n\"}}, \"then\": {\"@id\": \"var:x\", \"ex:label\": {\"@id\": \"var:n\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:name\": \"Ann\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/label'), literal('Ann', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a blank node subject from data is eligible", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:name\": \"Ann\"}, \"and\": [{\"call\": \"rdf\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"ex:name\"}, {\"@id\": \"var:_\"}, \"default_graph\"]}], \"then\": {\"call\": \"answer\", \"args\": [\"found\"]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"ex:name\": \"Ann\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('found'))"]),
])

conformance("Logic Script (JSON-LD input): when one head of a witness group is ineligible none is derived", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:name\": {\"@id\": \"var:n\"}}, \"then\": [{\"@id\": \"_:w\", \"ex:for\": {\"@id\": \"var:x\"}}, {\"@id\": \"var:n\", \"ex:card\": {\"@id\": \"_:w\"}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:code\": {\"@id\": \"var:n\"}}, \"then\": [{\"@id\": \"_:w\", \"ex:for\": {\"@id\": \"var:x\"}}, {\"@id\": \"var:n\", \"ex:card\": {\"@id\": \"_:w\"}}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:name\": \"Ann\", \"ex:code\": {\"@id\": \"ex:c1\"}}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/c1'), iri('http://example.org/card'), skolem(4, 'W_1', [iri('http://example.org/c1'), iri('http://example.org/a')]), 'default_graph')", "rdf(skolem(4, 'W_1', [iri('http://example.org/c1'), iri('http://example.org/a')]), iri('http://example.org/for'), iri('http://example.org/a'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): witnesses take part in later matches", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"@type\": \"ex:Person\"}, \"then\": {\"@id\": \"var:x\", \"ex:parent\": {\"@id\": \"_:m\"}}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:parent\": {\"@id\": \"var:m\"}}, \"then\": {\"@id\": \"var:m\", \"@type\": \"ex:Parent\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"@type\": \"ex:Person\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/parent'), skolem(2, 'W_1', [iri('http://example.org/a')]), 'default_graph')", "rdf(skolem(2, 'W_1', [iri('http://example.org/a')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Parent'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a BackwardRule with a triple head answers a query", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"BackwardRule\", \"if\": {\"@id\": \"var:x\", \"p\": {\"@id\": \"var:y\", \"p\": \"var:z\"}}, \"then\": {\"@id\": \"var:x\", \"ex:two\": {\"@id\": \"var:z\"}}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:a\", \"ex:two\": {\"@id\": \"var:z\"}}, \"then\": {\"@id\": \"ex:a\", \"q\": \"var:z\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a forward rule can use a backward relation", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"BackwardRule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"call\": \"linked\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"and\": [{\"call\": \"linked\", \"args\": [{\"@id\": \"var:y\"}, {\"@id\": \"var:_\"}]}], \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a tabled backward relation handles left recursion", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Tabled\", \"call\": \"reach\", \"arity\": 2},", "{\"@type\": \"BackwardRule\", \"and\": [{\"call\": \"reach\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}, {\"@graph\": {\"@id\": \"var:y\", \"p\": \"var:z\"}}], \"then\": {\"call\": \"reach\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:z\"}]}},", "{\"@type\": \"BackwardRule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"call\": \"reach\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"reach\", \"args\": [{\"@id\": \"ex:a\"}, {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:y\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:a\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(iri('http://example.org/a')))", "ls_result(answer(iri('http://example.org/b')))", "ls_result(answer(iri('http://example.org/c')))"]),
])

conformance("Logic Script (JSON-LD input): a forward rule with a triple head and a logical premise", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"call\": \"edge\", \"args\": [{\"@id\": \"ex:a\"}, {\"@id\": \"ex:b\"}]}]},", "{\"@type\": \"Rule\", \"and\": [{\"call\": \"edge\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a triple head with an atom object is not derived", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"call\": \"edge\", \"args\": [{\"@id\": \"ex:a\"}, \"b\"]}]},", "{\"@type\": \"Rule\", \"and\": [{\"call\": \"edge\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("Logic Script (JSON-LD input): a triple head with an integer object writes an xsd:integer", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"call\": \"size\", \"args\": [{\"@id\": \"ex:a\"}, 3]}]},", "{\"@type\": \"Rule\", \"and\": [{\"call\": \"size\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:n\"}]}], \"then\": {\"@id\": \"var:x\", \"ex:size\": {\"@id\": \"var:n\"}}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/size'), 3, 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): rules join facts from data and from a Fact", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"@id\": \"ex:d\", \"p\": \"ex:e\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": {\"@id\": \"var:y\", \"p\": \"var:z\"}}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:z\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/c'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/r'), iri('http://example.org/d'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://example.org/r'), iri('http://example.org/e'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a fact derived by a rule enables a negation-free rule later", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"@type\": \"ex:Person\"}, \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Agent\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"@type\": \"ex:Student\"}, \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Person\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"@type\": \"ex:Student\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Person'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Agent'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a query with only goals and a triple head", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:n\"}, {\"call\": \"mul\", \"args\": [6, 7]}]}], \"then\": {\"@id\": \"ex:total\", \"ex:value\": {\"@id\": \"var:n\"}}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/total'), iri('http://example.org/value'), 42, 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a graph term is an eligible subject of a triple head", [
  spec("LS-SPEC.18.1"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"ex:amy\", \"likes\": \"ex:pizza\"}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"says\": {\"@id\": \"var:g\"}}, \"then\": {\"@id\": \"var:g\", \"ex:saidBy\": {\"@id\": \"var:s\"}}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(graph([rdf(iri('http://example.org/amy'), iri('http://example.org/likes'), iri('http://example.org/pizza'))]), iri('http://example.org/saidBy'), iri('http://example.org/bob'), 'default_graph')"]),
])

// 4.2 Controls and primitives.
conformance("Logic Script (JSON-LD input): findall_sorted over a graph collects every match", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall_sorted\", \"args\": [{\"@id\": \"var:o\"}, {\"@graph\": {\"@id\": \"var:_\", \"p\": \"var:o\"}}, {\"@id\": \"var:all\"}]}], \"then\": {\"call\": \"objects\", \"args\": [{\"@id\": \"var:all\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(objects([iri('http://example.org/b'), iri('http://example.org/c')]))"]),
])

conformance("Logic Script (JSON-LD input): or succeeds by either branch", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"or\", \"args\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 1]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 2]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(1))", "ls_result(answer(2))"]),
])

conformance("Logic Script (JSON-LD input): or takes a list of goals as a conjunction", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"or\", \"args\": [{\"list\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 1]}, {\"call\": \"gt\", \"args\": [{\"@id\": \"var:x\"}, 5]}]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 9]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(9))"]),
])

conformance("Logic Script (JSON-LD input): once keeps the first answer", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"once\", \"args\": [{\"call\": \"or\", \"args\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 1]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 2]}]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(1))"]),
])

conformance("Logic Script (JSON-LD input): not of a call", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"not\", \"args\": [{\"call\": \"rdf\", \"args\": [{\"@id\": \"ex:c\"}, {\"@id\": \"ex:p\"}, {\"@id\": \"var:_\"}, \"default_graph\"]}]}], \"then\": {\"call\": \"answer\", \"args\": [\"c_has_no_p\"]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('c_has_no_p'))"]),
])

conformance("Logic Script (JSON-LD input): findall keeps repeats in order of the goal", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"or\", \"args\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 2]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 2]}]}, {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer([2, 2]))"]),
])

conformance("Logic Script (JSON-LD input): findall of no match is the empty list", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"fail\", \"args\": []}, {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer([]))"]),
])

conformance("Logic Script (JSON-LD input): is evaluates add, sub, mul and max", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"max\", \"args\": [{\"call\": \"sub\", \"args\": [10, {\"call\": \"mul\", \"args\": [2, 3]}]}, {\"call\": \"add\", \"args\": [1, 1]}]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(4))"]),
])

conformance("Logic Script (JSON-LD input): comparisons decide numbers", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"lt\", \"args\": [1, 2]}, {\"call\": \"le\", \"args\": [2, 2]}, {\"call\": \"gt\", \"args\": [3, 2]}, {\"call\": \"ge\", \"args\": [3, 3]}, {\"call\": \"eq\", \"args\": [2, 2]}, {\"call\": \"ne\", \"args\": [1, 2]}], \"then\": {\"call\": \"answer\", \"args\": [\"compared\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('compared'))"]),
])

conformance("Logic Script (JSON-LD input): atom_concat joins atoms", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"atom_concat\", \"args\": [\"json\", \"ld\", {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('jsonld'))"]),
])

conformance("Logic Script (JSON-LD input): atom_length counts characters", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"atom_length\", \"args\": [\"Ἀριστοτέλης\", {\"@id\": \"var:n\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(11))"]),
])

conformance("Logic Script (JSON-LD input): regex_match tests an atom", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"regex_match\", \"args\": [\"^a.c$\", \"abc\"]}], \"then\": {\"call\": \"answer\", \"args\": [\"matched\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('matched'))"]),
])

conformance("Logic Script (JSON-LD input): a forward rule derives arithmetic over data values", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:age\": {\"@id\": \"var:n\"}}, \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:m\"}, {\"call\": \"add\", \"args\": [{\"@id\": \"var:n\"}, 1]}]}], \"then\": {\"@id\": \"var:x\", \"ex:next\": {\"@id\": \"var:m\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:age\": 41}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/next'), 42, 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): findall_sorted keeps repeats in standard order", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall_sorted\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"or\", \"args\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 2]}, {\"call\": \"or\", \"args\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 1]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 2]}]}]}, {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer([1, 2, 2]))"]),
])

conformance("Logic Script (JSON-LD input): findall_sorted orders atoms before compounds", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall_sorted\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"or\", \"args\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"f\", \"args\": [1]}]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, \"a\"]}]}, {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(['a', f(1)]))"]),
])

conformance("Logic Script (JSON-LD input): findall collects a compound template", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"call\": \"pair\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}, {\"call\": \"or\", \"args\": [{\"list\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 1]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:y\"}, \"a\"]}]}, {\"list\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 2]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:y\"}, \"b\"]}]}]}, {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer([pair(1, 'a'), pair(2, 'b')]))"]),
])

conformance("Logic Script (JSON-LD input): or of two graph objects matches either", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"or\", \"args\": [{\"@graph\": {\"@id\": \"var:x\", \"ex:mail\": {\"@id\": \"var:_\"}}}, {\"@graph\": {\"@id\": \"var:x\", \"ex:phone\": {\"@id\": \"var:_\"}}}]}], \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Reachable\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:mail\": \"a@x\"}, {\"@id\": \"ex:b\", \"ex:phone\": \"123\"}, {\"@id\": \"ex:c\", \"ex:fax\": \"9\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Reachable'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Reachable'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): once over a graph goal keeps one match", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"once\", \"args\": [{\"@graph\": {\"@id\": \"ex:a\", \"p\": \"var:y\"}}]}, {\"call\": \"is_ground\", \"args\": [{\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"answer\", \"args\": [\"one\"]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": [\"ex:b\", \"ex:c\"]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('one'))"]),
])

conformance("Logic Script (JSON-LD input): not of a graph with a bound variable tests that node", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:t\", \"@type\": \"ex:Task\"}, \"and\": [{\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"var:t\", \"ex:done\": true}}]}], \"then\": {\"@id\": \"var:t\", \"@type\": \"ex:Open\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"@type\": \"ex:Task\", \"ex:done\": true}, {\"@id\": \"ex:b\", \"@type\": \"ex:Task\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Open'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a nested negation needs both of its patterns", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"or\", \"args\": [{\"@graph\": {\"@id\": \"var:x\", \"ex:inspected\": {}}}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"ex:c\"}]}]}, {\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"var:x\", \"ex:inspected\": {\"ex:result\": \"pass\"}}}]}], \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Unsafe\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:inspected\": {\"ex:result\": \"pass\"}}, {\"@id\": \"ex:b\", \"ex:inspected\": {\"ex:result\": \"fail\"}}, {\"@id\": \"ex:c\", \"ex:inspected\": []}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Unsafe'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Unsafe'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): is evaluates floordiv, mod and pow exactly", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:a\"}, {\"call\": \"floordiv\", \"args\": [17, 5]}]}, {\"call\": \"is\", \"args\": [{\"@id\": \"var:b\"}, {\"call\": \"mod\", \"args\": [-7, 3]}]}, {\"call\": \"is\", \"args\": [{\"@id\": \"var:c\"}, {\"call\": \"pow\", \"args\": [2, 70]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}, {\"@id\": \"var:c\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(3, 2, 1180591620717411303424))"]),
])

conformance("Logic Script (JSON-LD input): is evaluates gcd, abs and min", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:a\"}, {\"call\": \"gcd\", \"args\": [12, 18]}]}, {\"call\": \"is\", \"args\": [{\"@id\": \"var:b\"}, {\"call\": \"abs\", \"args\": [-4]}]}, {\"call\": \"is\", \"args\": [{\"@id\": \"var:c\"}, {\"call\": \"min\", \"args\": [3, 1, 2]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}, {\"@id\": \"var:c\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(6, 4, 1))"]),
])

conformance("Logic Script (JSON-LD input): a Float operand gives a binary64 result", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"mul\", \"args\": [{\"@value\": \"0.5\", \"@type\": \"Float\"}, 3]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(1.5))"]),
])

conformance("Logic Script (JSON-LD input): eq compares an integer and a float by value", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"eq\", \"args\": [2, {\"@value\": \"2.0\", \"@type\": \"Float\"}]}], \"then\": {\"call\": \"answer\", \"args\": [\"yes\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('yes'))"]),
])

conformance("Logic Script (JSON-LD input): ne fails for equal values", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"ne\", \"args\": [3, 3]}], \"then\": {\"call\": \"answer\", \"args\": [\"no\"]}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("Logic Script (JSON-LD input): compare orders terms in the standard order", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"compare\", \"args\": [{\"@id\": \"var:o1\"}, 1, \"a\"]}, {\"call\": \"compare\", \"args\": [{\"@id\": \"var:o2\"}, \"b\", \"a\"]}, {\"call\": \"compare\", \"args\": [{\"@id\": \"var:o3\"}, {\"call\": \"f\", \"args\": [1]}, {\"call\": \"f\", \"args\": [1]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:o1\"}, {\"@id\": \"var:o2\"}, {\"@id\": \"var:o3\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('<', '>', '='))"]),
])

conformance("Logic Script (JSON-LD input): identical distinguishes an integer from a float", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"not\", \"args\": [{\"call\": \"identical\", \"args\": [1, {\"@value\": \"1.0\", \"@type\": \"Float\"}]}]}], \"then\": {\"call\": \"answer\", \"args\": [\"distinct\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('distinct'))"]),
])

conformance("Logic Script (JSON-LD input): not_unify succeeds when terms clash", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"not_unify\", \"args\": [{\"call\": \"f\", \"args\": [{\"@id\": \"var:x\"}, 1]}, {\"call\": \"f\", \"args\": [2, 2]}]}], \"then\": {\"call\": \"answer\", \"args\": [\"clash\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('clash'))"]),
])

conformance("Logic Script (JSON-LD input): type tests classify terms", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is_atom\", \"args\": [\"a\"]}, {\"call\": \"is_int\", \"args\": [3]}, {\"call\": \"is_float\", \"args\": [{\"@value\": \"1.0\", \"@type\": \"Float\"}]}, {\"call\": \"is_compound\", \"args\": [{\"call\": \"f\", \"args\": [1]}]}, {\"call\": \"is_compound\", \"args\": [{\"list\": [1]}]}, {\"call\": \"is_var\", \"args\": [{\"@id\": \"var:free\"}]}], \"then\": {\"call\": \"answer\", \"args\": [\"typed\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('typed'))"]),
])

conformance("Logic Script (JSON-LD input): an IRI term is a compound, not an atom", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is_compound\", \"args\": [{\"@id\": \"ex:a\"}]}, {\"call\": \"not\", \"args\": [{\"call\": \"is_atom\", \"args\": [{\"@id\": \"ex:a\"}]}]}], \"then\": {\"call\": \"answer\", \"args\": [\"iri\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('iri'))"]),
])

conformance("Logic Script (JSON-LD input): functor and arg take a term apart", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"functor\", \"args\": [{\"call\": \"point\", \"args\": [3, 4]}, {\"@id\": \"var:n\"}, {\"@id\": \"var:a\"}]}, {\"call\": \"arg\", \"args\": [2, {\"call\": \"point\", \"args\": [3, 4]}, {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}, {\"@id\": \"var:a\"}, {\"@id\": \"var:y\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('point', 2, 4))"]),
])

conformance("Logic Script (JSON-LD input): univ builds a term from a list", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"univ\", \"args\": [{\"@id\": \"var:t\"}, {\"list\": [\"edge\", \"a\", \"b\"]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(edge('a', 'b')))"]),
])

conformance("Logic Script (JSON-LD input): atom_chars splits an atom", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"atom_chars\", \"args\": [\"abc\", {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(['a', 'b', 'c']))"]),
])

conformance("Logic Script (JSON-LD input): atom_codes gives code points", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"atom_codes\", \"args\": [\"AZ\", {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer([65, 90]))"]),
])

conformance("Logic Script (JSON-LD input): atom_upper and atom_lower change case", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"atom_upper\", \"args\": [\"Ann\", {\"@id\": \"var:u\"}]}, {\"call\": \"atom_lower\", \"args\": [\"Ann\", {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:u\"}, {\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('ANN', 'ann'))"]),
])

conformance("Logic Script (JSON-LD input): atom_concat splits an atom every way", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"list\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}]}, {\"call\": \"atom_concat\", \"args\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}, \"ab\"]}, {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer([['', 'ab'], ['a', 'b'], ['ab', '']]))"]),
])

conformance("Logic Script (JSON-LD input): number_chars reads a number", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"number_chars\", \"args\": [{\"@id\": \"var:n\"}, {\"list\": [\"4\", \"2\"]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(42))"]),
])

conformance("Logic Script (JSON-LD input): term_text writes canonical text", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"term_text\", \"args\": [{\"call\": \"f\", \"args\": [\"A b\", 1, {\"list\": []}]}, {\"@id\": \"var:t\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('f(\\'A b\\', 1, [])'))"]),
])

conformance("Logic Script (JSON-LD input): regex_find gives each match", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:g\"}, {\"call\": \"regex_find\", \"args\": [\"[0-9]+\", \"a1b22c333\", {\"@id\": \"var:g\"}]}, {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer([['1'], ['22'], ['333']]))"]),
])

conformance("Logic Script (JSON-LD input): regex_replace replaces every match", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"regex_replace\", \"args\": [\"[aeiou]\", \"banana\", \"_\", {\"@id\": \"var:u\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:u\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('b_n_n_'))"]),
])

conformance("Logic Script (JSON-LD input): a String argument is not an atom", [
  spec("LS-SPEC.18.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"not\", \"args\": [{\"call\": \"is_atom\", \"args\": [{\"@value\": \"x\", \"@type\": \"String\"}]}]}, {\"call\": \"not\", \"args\": [{\"call\": \"identical\", \"args\": [{\"@value\": \"x\", \"@type\": \"String\"}, \"x\"]}]}], \"then\": {\"call\": \"answer\", \"args\": [\"distinct\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('distinct'))"]),
])

// 4.3 RDF functions.
conformance("Logic Script (JSON-LD input): rdf_add adds decimals exactly", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [{\"@value\": \"0.1\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"0.2\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:s\"}]}], \"then\": {\"@id\": \"ex:sum\", \"q\": \"var:s\"}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/sum'), iri('http://example.org/q'), literal('0.3', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): rdf_sub subtracts decimals exactly", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sub\", \"args\": [{\"@value\": \"1.0\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"0.9\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('0.1', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_mul multiplies decimals exactly", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_mul\", \"args\": [{\"@value\": \"1.1\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"1.1\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('1.21', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_div of integers is a decimal", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_div\", \"args\": [1, 8, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('0.125', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_add of an integer and a decimal is a decimal", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [1, {\"@value\": \"0.5\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('1.5', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_equal compares values across datatypes", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_equal\", \"args\": [1, {\"@value\": \"1.0\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('true'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_order orders values", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_order\", \"args\": [{\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 3, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('<'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_count counts items with repeats", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_count\", \"args\": [{\"list\": [1, 1, 2]}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(3))"]),
])

conformance("Logic Script (JSON-LD input): rdf_count_distinct counts distinct terms", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_count_distinct\", \"args\": [{\"list\": [1, 1, 2]}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(2))"]),
])

conformance("Logic Script (JSON-LD input): rdf_sum adds a list", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sum\", \"args\": [{\"list\": [1, 2, {\"@value\": \"0.5\", \"@type\": \"xsd:decimal\"}]}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('3.5', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_sum of the empty list is zero", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sum\", \"args\": [{\"list\": []}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(0))"]),
])

conformance("Logic Script (JSON-LD input): rdf_min and rdf_max select in RDF order", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_min\", \"args\": [{\"list\": [3, 1, 2]}, {\"@id\": \"var:lo\"}]}, {\"call\": \"rdf_max\", \"args\": [{\"list\": [3, 1, 2]}, {\"@id\": \"var:hi\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:lo\"}, {\"@id\": \"var:hi\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(1, 3))"]),
])

conformance("Logic Script (JSON-LD input): rdf_min of the empty list has no answer", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_min\", \"args\": [{\"list\": []}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("Logic Script (JSON-LD input): a collection over a pattern counts each distinct triple once", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:o\"}, {\"@graph\": {\"@id\": \"ex:a\", \"v\": {\"@id\": \"var:o\"}}}, {\"@id\": \"var:all\"}]}, {\"call\": \"rdf_count\", \"args\": [{\"@id\": \"var:all\"}, {\"@id\": \"var:n\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(7))"]),
])

conformance("Logic Script (JSON-LD input): an RDF function with the wrong arity is rejected", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [1, 2]}], \"then\": {\"call\": \"answer\", \"args\": [\"x\"]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("Logic Script (JSON-LD input): rdf_add of two integers is an integer", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [2, 3, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(5))"]),
])

conformance("Logic Script (JSON-LD input): rdf_add of an integer and a double is a double", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [1, {\"@value\": \"1.5E0\", \"@type\": \"xsd:double\"}, {\"@id\": \"var:r\"}]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:r\"}, {\"call\": \"literal\", \"args\": [{\"@id\": \"var:_\"}, {\"call\": \"datatype\", \"args\": [\"http://www.w3.org/2001/XMLSchema#double\"]}]}]}, {\"call\": \"rdf_equal\", \"args\": [{\"@id\": \"var:r\"}, {\"@value\": \"2.5E0\", \"@type\": \"xsd:double\"}, {\"@id\": \"var:t\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('true'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_add of a decimal and a double is a double", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [{\"@value\": \"0.5\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"1.0E0\", \"@type\": \"xsd:double\"}, {\"@id\": \"var:r\"}]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:r\"}, {\"call\": \"literal\", \"args\": [{\"@id\": \"var:_\"}, {\"call\": \"datatype\", \"args\": [\"http://www.w3.org/2001/XMLSchema#double\"]}]}]}, {\"call\": \"rdf_equal\", \"args\": [{\"@id\": \"var:r\"}, {\"@value\": \"1.5E0\", \"@type\": \"xsd:double\"}, {\"@id\": \"var:t\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('true'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_add to decimal zero writes 0.0", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [{\"@value\": \"-0.1\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"0.1\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('0.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_sub may give a negative decimal", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sub\", \"args\": [{\"@value\": \"1.0\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('-1.5', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_sub of two integers is an integer", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sub\", \"args\": [10, 4, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(6))"]),
])

conformance("Logic Script (JSON-LD input): rdf_mul of a decimal and an integer is exact", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_mul\", \"args\": [{\"@value\": \"0.1\", \"@type\": \"xsd:decimal\"}, 3, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('0.3', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_mul of two integers is an integer", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_mul\", \"args\": [6, 7, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(42))"]),
])

conformance("Logic Script (JSON-LD input): rdf_mul keeps every decimal digit", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_mul\", \"args\": [{\"@value\": \"1.5\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"1.5\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('2.25', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_div of a decimal by an integer is a decimal", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_div\", \"args\": [{\"@value\": \"1.0\", \"@type\": \"xsd:decimal\"}, 4, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('0.25', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_div of integers that divide evenly is still a decimal", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_div\", \"args\": [6, 3, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_div by integer zero has no answer", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_div\", \"args\": [1, 0, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("Logic Script (JSON-LD input): rdf_div by decimal zero has no answer", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_div\", \"args\": [{\"@value\": \"1.5\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"0.0\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("Logic Script (JSON-LD input): rdf_div of a double is a double", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_div\", \"args\": [{\"@value\": \"3.0E0\", \"@type\": \"xsd:double\"}, 2, {\"@id\": \"var:r\"}]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:r\"}, {\"call\": \"literal\", \"args\": [{\"@id\": \"var:_\"}, {\"call\": \"datatype\", \"args\": [\"http://www.w3.org/2001/XMLSchema#double\"]}]}]}, {\"call\": \"rdf_equal\", \"args\": [{\"@id\": \"var:r\"}, {\"@value\": \"1.5E0\", \"@type\": \"xsd:double\"}, {\"@id\": \"var:t\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('true'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_add of an atom has no answer", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [\"a\", 1, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("Logic Script (JSON-LD input): rdf_add of a string literal has no answer", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [{\"@value\": \"1\", \"@type\": \"String\"}, 1, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("Logic Script (JSON-LD input): rdf_equal of an integer and the equal decimal is true", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_equal\", \"args\": [1, {\"@value\": \"1.0\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('true'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_equal of an integer and the equal double is true", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_equal\", \"args\": [2, {\"@value\": \"2.0E0\", \"@type\": \"xsd:double\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('true'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_equal of different integers is false", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_equal\", \"args\": [1, 2, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('false'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_equal of different strings is false", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_equal\", \"args\": [{\"@value\": \"a\", \"@type\": \"String\"}, {\"@value\": \"b\", \"@type\": \"String\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('false'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_equal of equal strings is true", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_equal\", \"args\": [{\"@value\": \"a\", \"@type\": \"String\"}, {\"@value\": \"a\", \"@type\": \"String\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('true'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_equal of equal dates is true", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_equal\", \"args\": [{\"@value\": \"2026-01-01\", \"@type\": \"xsd:date\"}, {\"@value\": \"2026-01-01\", \"@type\": \"xsd:date\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('true'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_order orders strings by code point", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_order\", \"args\": [{\"@value\": \"apple\", \"@type\": \"String\"}, {\"@value\": \"banana\", \"@type\": \"String\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('<'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_order of equal numbers of different types is =", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_order\", \"args\": [2, {\"@value\": \"2.0\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('='))"]),
])

conformance("Logic Script (JSON-LD input): rdf_order compares a double with an integer", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_order\", \"args\": [{\"@value\": \"1.0E1\", \"@type\": \"xsd:double\"}, 9, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('>'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_order orders dates", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_order\", \"args\": [{\"@value\": \"2026-12-10\", \"@type\": \"xsd:date\"}, {\"@value\": \"2026-01-31\", \"@type\": \"xsd:date\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('>'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_order orders negative values", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_order\", \"args\": [-3, {\"@value\": \"-2.5\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('<'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_count of the empty list is zero", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_count\", \"args\": [{\"list\": []}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(0))"]),
])

conformance("Logic Script (JSON-LD input): rdf_count_distinct counts equal integers once", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_count_distinct\", \"args\": [{\"list\": [1, 1, 2]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(2))"]),
])

conformance("Logic Script (JSON-LD input): rdf_count_distinct counts equal values of different terms twice", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_count_distinct\", \"args\": [{\"list\": [1, {\"@value\": \"1.0\", \"@type\": \"xsd:decimal\"}]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(2))"]),
])

conformance("Logic Script (JSON-LD input): rdf_count_distinct of the empty list is zero", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_count_distinct\", \"args\": [{\"list\": []}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(0))"]),
])

conformance("Logic Script (JSON-LD input): rdf_sum of an integer and a decimal is a decimal", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sum\", \"args\": [{\"list\": [1, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('3.5', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_sum of decimals is exact", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sum\", \"args\": [{\"list\": [{\"@value\": \"0.1\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"0.2\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"0.3\", \"@type\": \"xsd:decimal\"}]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('0.6', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_sum with a double is a double", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sum\", \"args\": [{\"list\": [1, {\"@value\": \"0.5E0\", \"@type\": \"xsd:double\"}]}, {\"@id\": \"var:r\"}]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:r\"}, {\"call\": \"literal\", \"args\": [{\"@id\": \"var:_\"}, {\"call\": \"datatype\", \"args\": [\"http://www.w3.org/2001/XMLSchema#double\"]}]}]}, {\"call\": \"rdf_equal\", \"args\": [{\"@id\": \"var:r\"}, {\"@value\": \"1.5E0\", \"@type\": \"xsd:double\"}, {\"@id\": \"var:t\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('true'))"]),
])

conformance("Logic Script (JSON-LD input): rdf_sum of one item is that item", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sum\", \"args\": [{\"list\": [5]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(5))"]),
])

conformance("Logic Script (JSON-LD input): rdf_min compares numbers of different types", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_min\", \"args\": [{\"list\": [3, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 10]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('2.5', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_max of strings is the last in order", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_max\", \"args\": [{\"list\": [{\"@value\": \"pear\", \"@type\": \"String\"}, {\"@value\": \"apple\", \"@type\": \"String\"}, {\"@value\": \"fig\", \"@type\": \"String\"}]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('pear', datatype('http://www.w3.org/2001/XMLSchema#string'))))"]),
])

conformance("Logic Script (JSON-LD input): rdf_max of the empty list has no answer", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_max\", \"args\": [{\"list\": []}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("Logic Script (JSON-LD input): rdf_max of dates is the latest", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_max\", \"args\": [{\"list\": [{\"@value\": \"2026-01-31\", \"@type\": \"xsd:date\"}, {\"@value\": \"2026-12-10\", \"@type\": \"xsd:date\"}]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('2026-12-10', datatype('http://www.w3.org/2001/XMLSchema#date'))))"]),
])

conformance("Logic Script (JSON-LD input): RDF functions take operands matched by a pattern", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:height\": {\"@id\": \"var:h\"}}, \"and\": [{\"call\": \"rdf_mul\", \"args\": [{\"@id\": \"var:h\"}, 100, {\"@id\": \"var:cm\"}]}], \"then\": {\"@id\": \"var:x\", \"ex:cm\": {\"@id\": \"var:cm\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"ex:age\": 41, \"ex:height\": {\"@value\": \"1.70\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:bob\", \"ex:age\": 17, \"ex:height\": {\"@value\": \"1.85\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:cat\", \"ex:age\": 17}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/ann'), iri('http://example.org/cm'), literal('170.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')", "result_rdf(iri('http://example.org/bob'), iri('http://example.org/cm'), literal('185.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): rdf_order filters values matched by a pattern", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:age\": {\"@id\": \"var:a\"}}, \"and\": [{\"call\": \"rdf_order\", \"args\": [{\"@id\": \"var:a\"}, 18, \"<\"]}], \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Minor\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"ex:age\": 41, \"ex:height\": {\"@value\": \"1.70\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:bob\", \"ex:age\": 17, \"ex:height\": {\"@value\": \"1.85\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:cat\", \"ex:age\": 17}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/bob'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Minor'), 'default_graph')", "result_rdf(iri('http://example.org/cat'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Minor'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a collection over records counts equal values once per record", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:a\"}, {\"@graph\": {\"@id\": \"var:_\", \"ex:age\": {\"@id\": \"var:a\"}}}, {\"@id\": \"var:l\"}]}, {\"call\": \"rdf_sum\", \"args\": [{\"@id\": \"var:l\"}, {\"@id\": \"var:s\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:s\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"ex:age\": 41, \"ex:height\": {\"@value\": \"1.70\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:bob\", \"ex:age\": 17, \"ex:height\": {\"@value\": \"1.85\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:cat\", \"ex:age\": 17}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(75))"]),
])

conformance("Logic Script (JSON-LD input): a collection of distinct values counts each value once", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:a\"}, {\"@graph\": {\"@id\": \"var:_\", \"ex:age\": {\"@id\": \"var:a\"}}}, {\"@id\": \"var:l\"}]}, {\"call\": \"rdf_count_distinct\", \"args\": [{\"@id\": \"var:l\"}, {\"@id\": \"var:n\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"ex:age\": 41, \"ex:height\": {\"@value\": \"1.70\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:bob\", \"ex:age\": 17, \"ex:height\": {\"@value\": \"1.85\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:cat\", \"ex:age\": 17}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(2))"]),
])

conformance("Logic Script (JSON-LD input): an aggregate per group joins a collection to an outer match", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:o\", \"ex:line\": {}}, \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:a\"}, {\"@graph\": {\"@id\": \"var:o\", \"ex:line\": {\"ex:amount\": {\"@id\": \"var:a\"}}}}, {\"@id\": \"var:l\"}]}, {\"call\": \"rdf_sum\", \"args\": [{\"@id\": \"var:l\"}, {\"@id\": \"var:t\"}]}], \"then\": {\"@id\": \"var:o\", \"ex:total\": {\"@id\": \"var:t\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:o1\", \"ex:line\": [{\"ex:amount\": 10}, {\"ex:amount\": 10}]}, {\"@id\": \"ex:o2\", \"ex:line\": [{\"ex:amount\": 5}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/o1'), iri('http://example.org/total'), 20, 'default_graph')", "result_rdf(iri('http://example.org/o2'), iri('http://example.org/total'), 5, 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): RDF function names are reserved across rule files", [
  spec("LS-SPEC.18.3"),
  args("--to eyemind collisions.jsonld functions.jsonld"),
  file("collisions.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",{\"ex\":\"http://example.org/\",\"p\":{\"@id\":\"ex:p\",\"@type\":\"@id\"},\"says\":{\"@id\":\"ex:says\",\"@type\":\"@id\"},\"likes\":{\"@id\":\"ex:likes\",\"@type\":\"@id\"}}], \"@type\": \"Program\", \"statements\": [","{\"@type\":\"Fact\",\"then\":{\"call\":\"srl_add\",\"args\":[1,2,99]}}","] }"]),
  file("functions.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",{\"ex\":\"http://example.org/\",\"p\":{\"@id\":\"ex:p\",\"@type\":\"@id\"},\"says\":{\"@id\":\"ex:says\",\"@type\":\"@id\"},\"likes\":{\"@id\":\"ex:likes\",\"@type\":\"@id\"}}], \"@type\": \"Program\", \"statements\": [","{\"@type\":\"Query\",\"and\":[{\"call\":\"rdf_add\",\"args\":[1,2,{\"@id\":\"var:x\"}]}],\"then\":{\"call\":\"sum\",\"args\":[{\"@id\":\"var:x\"}]}}","] }"]),
  exit(1),
  stderr(prefix("eyemind: collisions.jsonld: uses reserved predicate name srl_add beside an RDF function")),
  stdout([]),
])
