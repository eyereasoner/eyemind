// LS-SPEC 17. JSON-LD Patterns. Graph patterns, variables and blank nodes, named graphs, goals, logical terms and graph terms.

// 17.1 Graph patterns.
conformance("JSON-LD: @reverse matches a triple from its object", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:b\", \"@reverse\": {\"p\": \"var:who\"}}, \"then\": {\"@id\": \"var:who\", \"q\": \"ex:b\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JSON-LD: a language-tagged literal matches only its tag", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"v\": {\"@value\": \"chat\", \"@language\": \"fr\"}}, \"then\": {\"@id\": \"var:s\", \"ex:fr\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/fr'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: a JSON number with a fraction matches an xsd:double", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"v\": 1.5}, \"then\": {\"@id\": \"var:s\", \"ex:double\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/double'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: a typed decimal matches by its lexical form", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"v\": {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}}, \"then\": {\"@id\": \"var:s\", \"ex:decimal\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/decimal'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: a boolean literal matches true", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"v\": true}, \"then\": {\"@id\": \"var:s\", \"ex:boolean\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/boolean'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: a plain string literal matches a JSON string", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"v\": \"x\"}, \"then\": {\"@id\": \"var:s\", \"ex:string\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/string'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: @type with a variable matches every type", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"@type\": \"var:c\"}, \"then\": {\"@id\": \"var:x\", \"ex:kind\": {\"@id\": \"var:c\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\"}, \"@graph\": [{\"@id\": \"ex:tom\", \"@type\": [\"ex:Cat\", \"ex:Pet\"]}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/rex'), iri('http://example.org/kind'), iri('http://example.org/Dog'), 'default_graph')", "result_rdf(iri('http://example.org/tom'), iri('http://example.org/kind'), iri('http://example.org/Cat'), 'default_graph')", "result_rdf(iri('http://example.org/tom'), iri('http://example.org/kind'), iri('http://example.org/Pet'), 'default_graph')"]),
])

conformance("JSON-LD: @type with a constant selects members", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"@type\": \"ex:Cat\"}, \"then\": {\"@id\": \"var:x\", \"ex:cat\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\"}, \"@graph\": [{\"@id\": \"ex:tom\", \"@type\": [\"ex:Cat\", \"ex:Pet\"]}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/tom'), iri('http://example.org/cat'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: two types in one node object must both hold", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"@type\": [\"ex:Cat\", \"ex:Pet\"]}, \"then\": {\"@id\": \"var:x\", \"ex:both\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\"}, \"@graph\": [{\"@id\": \"ex:tom\", \"@type\": [\"ex:Cat\", \"ex:Pet\"]}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/tom'), iri('http://example.org/both'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: an @list pattern matches the cells of a list", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:a\", \"ex:p\": {\"@list\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}, {\"@id\": \"var:c\"}]}}, \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}, {\"@id\": \"var:c\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\", \"@container\": \"@list\"}}, \"@id\": \"ex:a\", \"p\": [\"ex:x\", \"ex:y\", \"ex:z\"]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(iri('http://example.org/x'), iri('http://example.org/y'), iri('http://example.org/z')))"]),
])

conformance("JSON-LD: an @list pattern of another length does not match", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:a\", \"ex:p\": {\"@list\": [{\"@id\": \"var:a\"}]}}, \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:a\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\", \"@container\": \"@list\"}}, \"@id\": \"ex:a\", \"p\": [\"ex:x\", \"ex:y\", \"ex:z\"]}"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("JSON-LD: a named graph outside the statements is rejected", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@graph\": [{\"@type\": \"Program\", \"statements\": [{\"@type\": \"Fact\", \"then\": {\"call\": \"a\"}}]}, {\"@id\": \"ex:g\", \"@graph\": {\"@id\": \"ex:a\", \"q\": \"ex:b\"}}] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: patterns in the retired s, p, o form are rejected", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{\"@context\": {\"ls-jsonld\": \"https://eyereasoner.github.io/eyemind/logic-script#\"}, \"@type\": \"ls:Program\", \"ls:statements\": {\"@list\": [{\"@type\": \"ls:Rule\", \"ls:where\": {\"@list\": [{\"ls:subject\": {\"@id\": \"ls:var/x\"}}]}}]}}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: three nested node objects join three triples", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": {\"@id\": \"var:y\", \"p\": {\"@id\": \"var:z\", \"p\": \"var:w\"}}}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:w\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JSON-LD: node objects of an array form one basic graph pattern", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": [{\"@id\": \"var:y\", \"p\": \"var:z\"}, {\"@id\": \"var:x\", \"p\": \"var:y\"}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:z\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JSON-LD: a node object may repeat a subject with several properties", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:name\": {\"@id\": \"var:n\"}, \"ex:age\": {\"@id\": \"var:a\"}}, \"then\": {\"@id\": \"var:x\", \"ex:summary\": {\"@id\": \"var:a\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"@type\": [\"ex:Person\", \"ex:Pilot\"], \"ex:name\": \"Ann\", \"ex:age\": 41, \"ex:knows\": {\"@id\": \"ex:bob\"}}, {\"@id\": \"ex:bob\", \"@type\": \"ex:Person\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}, \"ex:age\": 17}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\", \"ex:name\": \"Rex\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/ann'), iri('http://example.org/summary'), 41, 'default_graph')", "result_rdf(iri('http://example.org/bob'), iri('http://example.org/summary'), 17, 'default_graph')"]),
])

conformance("JSON-LD: a ground pattern holds when its triple is present", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, \"then\": {\"@id\": \"ex:b\", \"ex:ok\": true}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:b\", \"p\": \"ex:a\"}, \"then\": {\"@id\": \"ex:a\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: @reverse in a head writes a triple from its object", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"@reverse\": {\"q\": \"var:y\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/d'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JSON-LD: @reverse with variables at both ends", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:y\", \"@reverse\": {\"p\": \"var:x\"}}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/d'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JSON-LD: @reverse nested in a forward path", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": {\"@id\": \"var:m\", \"@reverse\": {\"p\": \"var:y\"}}}, \"then\": {\"@id\": \"var:x\", \"ex:sibling\": {\"@id\": \"var:y\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:c\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/sibling'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/a'), iri('http://example.org/sibling'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/sibling'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/sibling'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JSON-LD: a plain string pattern does not match a language-tagged literal", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:name\": \"Bob\"}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:name\": \"Ann\"}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"@type\": [\"ex:Person\", \"ex:Pilot\"], \"ex:name\": \"Ann\", \"ex:age\": 41, \"ex:knows\": {\"@id\": \"ex:bob\"}}, {\"@id\": \"ex:bob\", \"@type\": \"ex:Person\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}, \"ex:age\": 17}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\", \"ex:name\": \"Rex\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/ann'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: a value object with @language matches the tagged literal", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"@type\": [\"ex:Person\", \"ex:Pilot\"], \"ex:name\": \"Ann\", \"ex:age\": 41, \"ex:knows\": {\"@id\": \"ex:bob\"}}, {\"@id\": \"ex:bob\", \"@type\": \"ex:Person\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}, \"ex:age\": 17}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\", \"ex:name\": \"Rex\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/bob'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: a JSON integer pattern matches an xsd:integer value", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:age\": 17}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"@type\": [\"ex:Person\", \"ex:Pilot\"], \"ex:name\": \"Ann\", \"ex:age\": 41, \"ex:knows\": {\"@id\": \"ex:bob\"}}, {\"@id\": \"ex:bob\", \"@type\": \"ex:Person\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}, \"ex:age\": 17}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\", \"ex:name\": \"Rex\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/bob'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: an integer pattern does not match the equal decimal", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:n\": 2}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:n\": {\"@value\": \"2.0\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:b\", \"ex:n\": 2}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: a typed value pattern matches a date by its lexical form", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}, \"xsd\": \"http://www.w3.org/2001/XMLSchema#\"}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:on\": {\"@value\": \"2026-12-10\", \"@type\": \"xsd:date\"}}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:on\": {\"@value\": \"2026-12-10\", \"@type\": \"http://www.w3.org/2001/XMLSchema#date\"}}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: an @list pattern binds every item", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:plan\", \"ex:steps\": {\"@list\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}, {\"@id\": \"var:c\"}]}}, \"then\": {\"@id\": \"var:a\", \"ex:before\": {\"@id\": \"var:c\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"ex:steps\": {\"@container\": \"@list\"}}, \"@id\": \"ex:plan\", \"ex:steps\": [{\"@id\": \"ex:s1\"}, {\"@id\": \"ex:s2\"}, {\"@id\": \"ex:s3\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/s1'), iri('http://example.org/before'), iri('http://example.org/s3'), 'default_graph')"]),
])

conformance("JSON-LD: an @list pattern of literals matches values", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:scores\": {\"@list\": [1, {\"@id\": \"var:second\"}]}}, \"then\": {\"@id\": \"var:x\", \"ex:second\": {\"@id\": \"var:second\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"ex:scores\": {\"@container\": \"@list\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:scores\": [1, 2]}, {\"@id\": \"ex:b\", \"ex:scores\": [2, 1]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/second'), 2, 'default_graph')"]),
])

conformance("JSON-LD: an empty @list pattern matches rdf:nil", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:items\": {\"@list\": []}}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"ex:items\": {\"@container\": \"@list\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:items\": []}, {\"@id\": \"ex:b\", \"ex:items\": [1]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: rdf:first and rdf:rest walk a list cell by cell", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}, \"next\": {\"@id\": \"ex:next\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:c\", \"rdf:first\": {\"@id\": \"var:i\"}, \"rdf:rest\": {\"@id\": \"var:r\", \"rdf:first\": {\"@id\": \"var:j\"}}}, \"then\": {\"@id\": \"var:i\", \"next\": \"var:j\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"ex:items\": {\"@container\": \"@list\", \"@type\": \"@id\"}}, \"@id\": \"ex:a\", \"ex:items\": [\"ex:x\", \"ex:y\"]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/x'), iri('http://example.org/next'), iri('http://example.org/y'), 'default_graph')"]),
])

conformance("JSON-LD: a double pattern matches the canonical double", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"ex:x\": 2.5}, \"then\": {\"@id\": \"var:s\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:x\": 2.5}, {\"@id\": \"ex:b\", \"ex:x\": {\"@value\": \"2.5\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: a JSON false pattern matches the boolean false", [
  spec("LS-SPEC.17.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"ex:open\": false}, \"then\": {\"@id\": \"var:s\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:open\": false}, {\"@id\": \"ex:b\", \"ex:open\": true}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

// 17.2 Variables and blank nodes.
conformance("JSON-LD: a variable predicate is a var: key", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:a\", \"var:pred\": {\"@id\": \"var:o\"}}, \"then\": {\"@id\": \"var:o\", \"q\": \"ex:a\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')"]),
])

conformance("JSON-LD: a blank node in a premise is a local variable", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": {\"p\": \"var:z\"}}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:z\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JSON-LD: a blank node in a forward head is a fresh witness per firing", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": {\"@id\": \"_:w\", \"ex:of\": {\"@id\": \"var:y\"}}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/q'), skolem(3, 'W_1', [iri('http://example.org/a'), iri('http://example.org/b')]), 'default_graph')", "rdf(skolem(3, 'W_1', [iri('http://example.org/a'), iri('http://example.org/b')]), iri('http://example.org/of'), iri('http://example.org/b'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/q'), skolem(3, 'W_1', [iri('http://example.org/b'), iri('http://example.org/c')]), 'default_graph')", "rdf(skolem(3, 'W_1', [iri('http://example.org/b'), iri('http://example.org/c')]), iri('http://example.org/of'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JSON-LD: a blank node in premise and head is an error", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"_:n\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"_:n\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a query head may not introduce a blank node", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": {\"p\": \"var:y\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a logical head in a forward rule makes a witness of a free variable", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"call\": \"owner\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:w\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "owner(iri('http://example.org/a'), skolem(3, 'V_w', [iri('http://example.org/a')]))", "owner(iri('http://example.org/b'), skolem(3, 'V_w', [iri('http://example.org/b')]))"]),
])

conformance("JSON-LD: var:_1 is shared and anonymous to a negation", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"and\": [{\"call\": \"not\", \"args\": [{\"list\": [{\"@graph\": {\"@id\": \"var:y\", \"p\": \"var:_1\"}}, {\"@graph\": {\"@id\": \"var:_1\", \"p\": {\"@id\": \"var:_\"}}}]}]}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JSON-LD: a variable object binds every value", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall_sorted\", \"args\": [{\"@id\": \"var:o\"}, {\"@graph\": {\"@id\": \"ex:a\", \"v\": {\"@id\": \"var:o\"}}}, {\"@id\": \"var:all\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:all\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer([3, 4, literal('1.5E0', datatype('http://www.w3.org/2001/XMLSchema#double')), literal('2.5', datatype('http://www.w3.org/2001/XMLSchema#decimal')), literal('chat', lang('fr')), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), literal('x', datatype('http://www.w3.org/2001/XMLSchema#string'))]))"]),
])

conformance("JSON-LD: one witness is shared by the heads of a firing", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"ex:link\": {\"@id\": \"_:w\", \"ex:to\": {\"@id\": \"var:y\"}, \"ex:from\": {\"@id\": \"var:x\"}}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/link'), skolem(3, 'W_1', [iri('http://example.org/a'), iri('http://example.org/b')]), 'default_graph')", "rdf(skolem(3, 'W_1', [iri('http://example.org/a'), iri('http://example.org/b')]), iri('http://example.org/from'), iri('http://example.org/a'), 'default_graph')", "rdf(skolem(3, 'W_1', [iri('http://example.org/a'), iri('http://example.org/b')]), iri('http://example.org/to'), iri('http://example.org/b'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/link'), skolem(3, 'W_1', [iri('http://example.org/b'), iri('http://example.org/c')]), 'default_graph')", "rdf(skolem(3, 'W_1', [iri('http://example.org/b'), iri('http://example.org/c')]), iri('http://example.org/from'), iri('http://example.org/b'), 'default_graph')", "rdf(skolem(3, 'W_1', [iri('http://example.org/b'), iri('http://example.org/c')]), iri('http://example.org/to'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JSON-LD: a Fact with a variable holds for every value", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"same\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:x\"}]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"same\", \"args\": [3, {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:y\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(3))"]),
])

conformance("JSON-LD: a backward rule head may stay nonground", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"BackwardRule\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 1]}], \"then\": {\"call\": \"pair\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"pair\", \"args\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(1, A))"]),
])

conformance("JSON-LD: a query triple head with an unbound variable is rejected", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:z\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a fresh node as a predicate is rejected", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"var:fresh\": {\"@id\": \"var:y\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: var:_ in a triple head is rejected", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:_\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: an invalid variable name is rejected", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:1y\"}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: an alias of the var: namespace still writes variables", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": \"https://eyereasoner.github.io/eyemind/logic-script#var/\"}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"v:x\", \"p\": \"v:y\"}, \"then\": {\"@id\": \"v:y\", \"q\": \"v:x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JSON-LD: a variable may be written as a full IRI", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"https://eyereasoner.github.io/eyemind/logic-script#var/x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"https://eyereasoner.github.io/eyemind/logic-script#var/x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JSON-LD: a repeated variable requires equal terms", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:x\"}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:a\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: two var:_ occurrences do not join", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": [{\"@id\": \"var:x\", \"p\": \"var:_\"}, {\"@id\": \"var:_\", \"p\": \"var:y\"}], \"then\": {\"@id\": \"var:x\", \"ex:any\": {\"@id\": \"var:y\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/any'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/any'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/any'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/a'), iri('http://example.org/any'), iri('http://example.org/c'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/any'), iri('http://example.org/c'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/any'), iri('http://example.org/c'), 'default_graph')", "result_rdf(iri('http://example.org/a'), iri('http://example.org/any'), iri('http://example.org/d'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/any'), iri('http://example.org/d'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/any'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JSON-LD: a blank node label used twice in a premise joins", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": [{\"@id\": \"var:x\", \"p\": \"_:mid\"}, {\"@id\": \"_:mid\", \"p\": \"var:y\"}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JSON-LD: two blank node labels in a premise may match the same node", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": [{\"@id\": \"_:s\", \"p\": \"var:o\"}, {\"@id\": \"_:t\", \"p\": \"var:o\"}], \"then\": {\"@id\": \"var:o\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JSON-LD: a variable predicate matches rdf:type from @type", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:rex\", \"var:pred\": {\"@id\": \"ex:Dog\"}}, \"then\": {\"@id\": \"ex:rex\", \"ex:via\": {\"@id\": \"var:pred\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"@type\": [\"ex:Person\", \"ex:Pilot\"], \"ex:name\": \"Ann\", \"ex:age\": 41, \"ex:knows\": {\"@id\": \"ex:bob\"}}, {\"@id\": \"ex:bob\", \"@type\": \"ex:Person\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}, \"ex:age\": 17}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\", \"ex:name\": \"Rex\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/rex'), iri('http://example.org/via'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')"]),
])

conformance("JSON-LD: a bound variable predicate in a head", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": [{\"@id\": \"var:x\", \"var:pred\": {\"@id\": \"var:y\"}}, {\"@id\": \"var:y\", \"var:pred\": {\"@id\": \"var:z\"}}], \"then\": {\"@id\": \"var:x\", \"var:pred\": {\"@id\": \"var:z\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/p'), iri('http://example.org/c'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/p'), iri('http://example.org/d'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://example.org/p'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JSON-LD: @type with a variable class in a head", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"@type\": \"ex:Pilot\", \"ex:knows\": {\"@id\": \"var:y\"}}, \"then\": {\"@id\": \"var:y\", \"@type\": \"ex:Contact\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"@type\": [\"ex:Person\", \"ex:Pilot\"], \"ex:name\": \"Ann\", \"ex:age\": 41, \"ex:knows\": {\"@id\": \"ex:bob\"}}, {\"@id\": \"ex:bob\", \"@type\": \"ex:Person\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}, \"ex:age\": 17}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\", \"ex:name\": \"Rex\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/bob'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Contact'), 'default_graph')"]),
])

conformance("JSON-LD: a variable binds a language-tagged literal and writes it back", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:bob\", \"ex:name\": {\"@id\": \"var:n\"}}, \"then\": {\"@id\": \"ex:bob\", \"ex:label\": {\"@id\": \"var:n\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"@type\": [\"ex:Person\", \"ex:Pilot\"], \"ex:name\": \"Ann\", \"ex:age\": 41, \"ex:knows\": {\"@id\": \"ex:bob\"}}, {\"@id\": \"ex:bob\", \"@type\": \"ex:Person\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}, \"ex:age\": 17}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\", \"ex:name\": \"Rex\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/bob'), iri('http://example.org/label'), literal('Bob', lang('en')), 'default_graph')"]),
])

conformance("JSON-LD: a blank node label in a Fact is one constant", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"@id\": \"_:k\", \"p\": \"ex:a\"}},", "{\"@type\": \"Fact\", \"then\": {\"@id\": \"_:k\", \"q\": \"ex:b\"}},", "{\"@type\": \"Query\", \"and\": [{\"@graph\": {\"@id\": \"var:x\", \"p\": \"ex:a\", \"q\": \"ex:b\"}}], \"then\": {\"call\": \"answer\", \"args\": [\"joined\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('joined'))"]),
])

conformance("JSON-LD: a blank node label of a Fact in a rule premise is a variable that matches any node", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"_:k\", \"p\": \"ex:a\", \"v\": \"one\"}, {\"@id\": \"ex:c\", \"p\": \"ex:a\", \"v\": \"two\"}]},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"_:k\", \"p\": \"ex:a\", \"v\": {\"@id\": \"var:w\"}}, \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:w\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('two', datatype('http://www.w3.org/2001/XMLSchema#string'))))", "ls_result(answer(literal('one', datatype('http://www.w3.org/2001/XMLSchema#string'))))"]),
])

conformance("JSON-LD: a blank node label of a Fact in a forward rule head is a new node, not the Fact's", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"_:k\", \"p\": \"ex:a\"}, {\"@id\": \"ex:b\", \"v\": \"x\"}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"v\": \"x\"}, \"then\": {\"@id\": \"_:k\", \"r\": \"var:s\"}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:x\"}, {\"@graph\": {\"@id\": \"var:x\", \"p\": \"ex:a\", \"r\": \"ex:b\"}}, {\"@id\": \"var:l\"}]}, {\"call\": \"rdf_count\", \"args\": [{\"@id\": \"var:l\"}, {\"@id\": \"var:n\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(0))"]),
])

conformance("JSON-LD: Facts of two rule documents never share a blank node, as when RDF merges documents", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind one.jsonld two.jsonld"),
  file("one.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"@id\": \"_:k\", \"p\": \"ex:a\"}}", "] }"]),
  file("two.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"@id\": \"_:k\", \"q\": \"ex:b\"}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:x\"}, {\"@graph\": {\"@id\": \"var:x\", \"p\": \"ex:a\", \"q\": \"ex:b\"}}, {\"@id\": \"var:l\"}]}, {\"call\": \"rdf_count\", \"args\": [{\"@id\": \"var:l\"}, {\"@id\": \"var:n\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(0))"]),
])

conformance("JSON-LD: a Fact and input data never share a blank node, as when RDF merges documents", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"@id\": \"_:k\", \"p\": \"ex:a\"}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:x\"}, {\"@graph\": {\"@id\": \"var:x\", \"p\": \"ex:a\", \"q\": \"ex:b\"}}, {\"@id\": \"var:l\"}]}, {\"call\": \"rdf_count\", \"args\": [{\"@id\": \"var:l\"}, {\"@id\": \"var:n\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}, \"@id\": \"_:k\", \"q\": \"ex:b\"}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(0))"]),
])

conformance("JSON-LD: nested node objects without @id in a Fact are distinct nodes", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:a\", \"p\": {\"q\": \"ex:b\"}}, {\"@id\": \"ex:a\", \"p\": {\"q\": \"ex:b\"}}]},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:x\"}, {\"@graph\": {\"@id\": \"ex:a\", \"p\": \"var:x\"}}, {\"@id\": \"var:l\"}]}, {\"call\": \"rdf_count\", \"args\": [{\"@id\": \"var:l\"}, {\"@id\": \"var:n\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(2))"]),
])

conformance("JSON-LD: a nested blank node in a premise matches a data blank node", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:o\", \"ex:line\": {\"ex:item\": {\"@id\": \"var:i\"}}}, \"then\": {\"@id\": \"var:o\", \"ex:has\": {\"@id\": \"var:i\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:order\", \"ex:line\": [{\"ex:item\": {\"@id\": \"ex:pen\"}}, {\"ex:item\": {\"@id\": \"ex:ink\"}}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/order'), iri('http://example.org/has'), iri('http://example.org/ink'), 'default_graph')", "result_rdf(iri('http://example.org/order'), iri('http://example.org/has'), iri('http://example.org/pen'), 'default_graph')"]),
])

conformance("JSON-LD: a witness is not reused across firings of different matches", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"ex:ticket\": {\"@id\": \"_:t\"}}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall_sorted\", \"args\": [{\"@id\": \"var:t\"}, {\"@graph\": {\"@id\": \"var:_\", \"ex:ticket\": {\"@id\": \"var:t\"}}}, {\"@id\": \"var:ts\"}]}, {\"call\": \"rdf_count_distinct\", \"args\": [{\"@id\": \"var:ts\"}, {\"@id\": \"var:n\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:c\", \"p\": \"ex:b\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(2))"]),
])

conformance("JSON-LD: a free variable in a forward triple head is a witness", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"@type\": \"ex:Person\"}, \"then\": [{\"@id\": \"var:x\", \"ex:account\": {\"@id\": \"var:acc\"}}, {\"@id\": \"var:acc\", \"@type\": \"ex:Account\"}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"@type\": \"ex:Person\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/account'), skolem(2, 'V_acc', [iri('http://example.org/a')]), 'default_graph')", "rdf(skolem(2, 'V_acc', [iri('http://example.org/a')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Account'), 'default_graph')"]),
])

conformance("JSON-LD: a forward rule with a logical head and a triple premise", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"call\": \"edge\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "edge(iri('http://example.org/a'), iri('http://example.org/b'))", "edge(iri('http://example.org/b'), iri('http://example.org/c'))", "edge(iri('http://example.org/c'), iri('http://example.org/d'))"]),
])

conformance("JSON-LD: a query head can hold a nonground logical answer", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"pair\", \"args\": [1, {\"@id\": \"var:any\"}]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"pair\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(1, A))"]),
])

conformance("JSON-LD: a Fact with an unbound variable answers any call", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"likes\", \"args\": [{\"@id\": \"var:who\"}, \"cake\"]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"likes\", \"args\": [\"ann\", \"cake\"]}, {\"call\": \"likes\", \"args\": [\"bob\", \"cake\"]}], \"then\": {\"call\": \"answer\", \"args\": [\"yes\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('yes'))"]),
])

conformance("JSON-LD: a BackwardRule with a blank node head is rejected", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"BackwardRule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": {\"p\": \"var:y\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a BackwardRule triple head with an unbound variable is rejected", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"BackwardRule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:z\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a blank node in an and goal and a head is rejected", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"and\": [{\"@graph\": {\"@id\": \"_:n\", \"p\": \"var:y\"}}], \"then\": {\"@id\": \"_:n\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: an @list in a Query head is rejected", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"ex:items\": {\"@list\": [{\"@id\": \"var:y\"}]}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a variable name starting with a digit is rejected", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:1x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:1x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: an underscore variable with letters is a variable, as in Logic Script", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:_x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"ex:a\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')"]),
])

conformance("JSON-LD: an empty variable name is rejected", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"ex:a\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: var:_ in a forward triple head is rejected", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:_\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a blank node in a graph argument is independent of a head witness", [
  spec("LS-SPEC.17.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{\"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\"}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:a\", \"ex:p\": 1}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"ex:p\": 1}, \"and\": [{\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"_:n\", \"ex:blocked\": {\"@id\": \"var:s\"}}}]}], \"then\": {\"@id\": \"var:s\", \"ex:ticket\": {\"@id\": \"_:n\"}}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"ex:ticket\": {\"@id\": \"var:_\"}}, \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:s\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(iri('http://example.org/a')))"]),
])

conformance('every var:_ in a statement is a variable of its own', [
  spec('LS-SPEC.17.2'),
  args('--to eyemind program.jsonld --goal "pair(1, 2)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "pair", "args": [{"@id": "var:_"}, {"@id": "var:_"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'pair(1, 2)',
  ]),
])

conformance('the names of var:_ variables restart in every statement', [
  spec('LS-SPEC.17.2, LS-SPEC.8.2, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:_"}, "x"]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:_"}, {"@id": "var:_"}]}], "then": {"call": "q", "args": [{"@id": "var:_"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(skolem(2, '_2', []))",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(q(skolem(2, '_2', [])), clause(2), {_0: A, _1: 'x', _2: skolem(2, '_2', [])}, [p(A, 'x')])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived(q(B), [q(skolem(2, '_2', []))])",
    "called(q(_0), [q(skolem(2, '_2', []))])",
  ]),
])

conformance('each var:_ of a statement is a variable named _0, _1, ... skipping names the statement uses', [
  spec('LS-SPEC.17.2'),
  args('--to eyemind --proof'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "unify", "args": [{"@id": "var:_0"}, {"@id": "var:_"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:_"}, {"list": [{"@id": "var:X"}], "tail": {"@id": "var:_"}}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "q(1, skolem(2, '_2', [1]), [1, ...skolem(2, '_3', [1])])",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(q(1, skolem(2, '_2', [1]), [1, ...skolem(2, '_3', [1])]), clause(2), {X: 1, _0: A, _1: A, _2: skolem(2, '_2', [1]), _3: skolem(2, '_3', [1])}, [p(1), unify(A, A)])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived(q(B, C, D), [q(1, skolem(2, '_2', [1]), [1, ...skolem(2, '_3', [1])])])",
    "called(q(A, _1, [A, ..._2]), [q(1, skolem(2, '_2', [1]), [1, ...skolem(2, '_3', [1])])])",
  ]),
])

conformance('an unused clause shows its anonymous variables as _0, _1', [
  spec('LS-SPEC.17.2, README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "z", "args": [{"@id": "var:_"}]}], "then": {"call": "r", "args": [{"@id": "var:_"}]}}',
    ']}',
  ]),
  stdout([
    "unused(line(3), implied_by(r(_0), z(_1)))",
  ]),
])

// 17.3 Named graphs.
conformance("JSON-LD: an anonymous graph name keeps all triples in one named graph", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{\"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\"}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:default\", \"ex:p\": 1, \"ex:q\": 2}, {\"@id\": \"ex:g\", \"graph\": {\"@id\": \"ex:yes\", \"ex:p\": 1, \"ex:q\": 2}}, {\"@id\": \"ex:h\", \"graph\": {\"@id\": \"ex:split\", \"ex:p\": 1}}, {\"@id\": \"ex:k\", \"graph\": {\"@id\": \"ex:split\", \"ex:q\": 2}}]},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:_\", \"graph\": {\"@id\": \"var:s\", \"ex:p\": 1, \"ex:q\": 2}}, \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:s\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(iri('http://example.org/yes')))"]),
])

conformance("JSON-LD: a graph variable binds only named graphs", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:g\", \"graph\": {\"@id\": \"ex:d\", \"p\": \"ex:e\"}}]},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}, \"then\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:o\", \"q\": \"var:s\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/e'), iri('http://example.org/q'), iri('http://example.org/d'), iri('http://example.org/g'))"]),
])

conformance("JSON-LD: graph with an IRI matches only that graph", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:g1\", \"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}, \"then\": {\"@id\": \"var:s\", \"q\": \"var:o\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": {\"@id\": \"ex:c\", \"p\": \"ex:d\"}}, {\"@id\": \"ex:g2\", \"@graph\": {\"@id\": \"ex:e\", \"p\": \"ex:f\"}}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JSON-LD: a graph variable reports each named graph", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:_\", \"p\": {\"@id\": \"var:_\"}}}, \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:g\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": {\"@id\": \"ex:c\", \"p\": \"ex:d\"}}, {\"@id\": \"ex:g2\", \"@graph\": {\"@id\": \"ex:e\", \"p\": \"ex:f\"}}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(iri('http://example.org/g1')))", "ls_result(answer(iri('http://example.org/g2')))"]),
])

conformance("JSON-LD: a head graph node writes into that graph", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"p\": \"var:o\"}, \"then\": {\"@id\": \"ex:out\", \"graph\": {\"@id\": \"var:o\", \"q\": \"var:s\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), iri('http://example.org/out'))", "rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), iri('http://example.org/out'))"]),
])

conformance("JSON-LD: nested graph nodes are rejected", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:h\", \"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}}, \"then\": {\"@id\": \"ex:a\", \"q\": \"ex:b\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": {\"@id\": \"ex:c\", \"p\": \"ex:d\"}}, {\"@id\": \"ex:g2\", \"@graph\": {\"@id\": \"ex:e\", \"p\": \"ex:f\"}}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a graph pattern with a constant name ignores other graphs", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:g2\", \"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}, \"then\": {\"@id\": \"var:s\", \"q\": \"var:o\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/f'), 'default_graph')", "result_rdf(iri('http://example.org/e'), iri('http://example.org/q'), iri('http://example.org/f'), 'default_graph')"]),
])

conformance("JSON-LD: a default-graph pattern ignores named graphs", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"p\": \"var:o\"}, \"then\": {\"@id\": \"var:s\", \"q\": \"var:o\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JSON-LD: a graph variable joins two graphs that share it", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": [{\"@id\": \"var:g\", \"graph\": {\"@id\": \"ex:c\", \"p\": \"var:o\"}}, {\"@id\": \"var:g\", \"graph\": {\"@id\": \"ex:e\", \"p\": \"var:o\"}}], \"then\": {\"@id\": \"var:g\", \"ex:shared\": {\"@id\": \"var:o\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/g2'), iri('http://example.org/shared'), iri('http://example.org/f'), 'default_graph')"]),
])

conformance("JSON-LD: two graph variables match the same triple in different graphs", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": [{\"@id\": \"var:g\", \"graph\": {\"@id\": \"ex:c\", \"p\": \"var:o\"}}, {\"@id\": \"var:h\", \"graph\": {\"@id\": \"ex:c\", \"p\": \"var:o2\"}}], \"then\": {\"@id\": \"var:g\", \"ex:with\": {\"@id\": \"var:h\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/g1'), iri('http://example.org/with'), iri('http://example.org/g1'), 'default_graph')", "result_rdf(iri('http://example.org/g1'), iri('http://example.org/with'), iri('http://example.org/g2'), 'default_graph')", "result_rdf(iri('http://example.org/g2'), iri('http://example.org/with'), iri('http://example.org/g1'), 'default_graph')", "result_rdf(iri('http://example.org/g2'), iri('http://example.org/with'), iri('http://example.org/g2'), 'default_graph')"]),
])

conformance("JSON-LD: a blank graph name in a premise binds only named graphs", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}, \"then\": {\"@id\": \"var:s\", \"q\": \"var:o\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/f'), 'default_graph')", "result_rdf(iri('http://example.org/e'), iri('http://example.org/q'), iri('http://example.org/f'), 'default_graph')"]),
])

conformance("JSON-LD: a graph node and default triples mix in one premise", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": [{\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:s\", \"p\": \"ex:f\"}}, {\"@id\": \"ex:a\", \"p\": \"var:o\"}], \"then\": {\"@id\": \"var:s\", \"ex:in\": {\"@id\": \"var:g\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/c'), iri('http://example.org/in'), iri('http://example.org/g2'), 'default_graph')", "result_rdf(iri('http://example.org/e'), iri('http://example.org/in'), iri('http://example.org/g2'), 'default_graph')"]),
])

conformance("JSON-LD: a rule writes into the graph its premise binds", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}, \"then\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:o\", \"q\": \"var:s\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/d'), iri('http://example.org/q'), iri('http://example.org/c'), iri('http://example.org/g1'))", "rdf(iri('http://example.org/f'), iri('http://example.org/q'), iri('http://example.org/c'), iri('http://example.org/g2'))", "rdf(iri('http://example.org/f'), iri('http://example.org/q'), iri('http://example.org/e'), iri('http://example.org/g2'))"]),
])

conformance("JSON-LD: a rule copies a named graph triple into the default graph", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"ex:g1\", \"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}, \"then\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/c'), iri('http://example.org/p'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JSON-LD: named graphs in a Fact add quads", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"@id\": \"ex:g\", \"graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}, \"then\": {\"@id\": \"var:s\", \"q\": \"var:g\"}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/g'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/g'), 'default_graph')"]),
])

conformance("JSON-LD: a graph node nested in a graph goal is rejected", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"@graph\": {\"@id\": \"ex:g\", \"graph\": {\"@id\": \"ex:h\", \"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}}}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:s\"}]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a graph node nested in a head is rejected", [
  spec("LS-SPEC.17.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"p\": \"var:o\"}, \"then\": {\"@id\": \"ex:g\", \"graph\": {\"@id\": \"ex:h\", \"graph\": {\"@id\": \"var:s\", \"q\": \"var:o\"}}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

// 17.4 Goals.
conformance("JSON-LD: an RDF function waits for a later goal to bind its inputs", [
  spec("LS-SPEC.17.4, LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:tea\", \"v\": 3}, {\"@id\": \"ex:cake\", \"v\": 4}]},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [{\"@id\": \"var:p\"}, 1, {\"@id\": \"var:t\"}]}, {\"@graph\": {\"@id\": \"var:x\", \"v\": {\"@id\": \"var:p\"}}}], \"then\": {\"call\": \"total\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(total(iri('http://example.org/cake'), 5))", "ls_result(total(iri('http://example.org/tea'), 4))"]),
])

conformance("JSON-LD: arithmetic and a negation wait for a later goal to bind their variables", [
  spec("LS-SPEC.17.4, LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:tea\", \"v\": 3}, {\"@id\": \"ex:cake\", \"v\": 4}, {\"@id\": \"ex:cake\", \"ex:sold\": true}]},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:t\"}, {\"call\": \"mul\", \"args\": [{\"@id\": \"var:p\"}, 2]}]}, {\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"var:x\", \"ex:sold\": true}}]}, {\"@graph\": {\"@id\": \"var:x\", \"v\": {\"@id\": \"var:p\"}}}], \"then\": {\"call\": \"double\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(double(iri('http://example.org/tea'), 6))"]),
])

conformance("JSON-LD: an RDF function whose inputs no goal binds is an error", [
  spec("LS-SPEC.17.4, LS-SPEC.18.3"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [{\"@id\": \"var:p\"}, 1, {\"@id\": \"var:t\"}]}], \"then\": {\"call\": \"total\", \"args\": [{\"@id\": \"var:t\"}]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a call in if is an error", [
  spec("LS-SPEC.17.4"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": [{\"@id\": \"var:x\", \"p\": \"var:y\"}, {\"call\": \"seen\", \"args\": [\"d\"]}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: and runs goals in order after if", [
  spec("LS-SPEC.17.4"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"and\": [{\"call\": \"not_identical\", \"args\": [{\"@id\": \"var:y\"}, {\"@id\": \"ex:c\"}]}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JSON-LD: not of a graph succeeds when the pattern has no match", [
  spec("LS-SPEC.17.4"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"and\": [{\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"var:y\", \"p\": {\"@id\": \"var:_\"}}}]}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JSON-LD: a graph pattern as a head argument is rejected", [
  spec("LS-SPEC.17.4"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"true\", \"args\": []}], \"then\": {\"call\": \"keep\", \"args\": [{\"@graph\": {\"@id\": \"ex:a\", \"q\": \"ex:b\"}}]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a graph goal in and matches named graphs at its point", [
  spec("LS-SPEC.17.4"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"@graph\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:s\", \"p\": \"ex:d\"}}}], \"then\": {\"@id\": \"var:s\", \"ex:in\": {\"@id\": \"var:g\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/c'), iri('http://example.org/in'), iri('http://example.org/g1'), 'default_graph')"]),
])

conformance("JSON-LD: not of a graph with a blank node is an existence test", [
  spec("LS-SPEC.17.4"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:name\": {\"@id\": \"var:_\"}}, \"and\": [{\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"_:parent\", \"ex:child\": {\"@id\": \"var:x\"}}}]}], \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Root\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:child\": {\"@id\": \"ex:b\"}}, {\"@id\": \"ex:c\", \"ex:name\": \"C\"}, {\"@id\": \"ex:b\", \"ex:name\": \"B\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/c'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Root'), 'default_graph')"]),
])

conformance("JSON-LD: a call nested in a pattern of if is rejected", [
  spec("LS-SPEC.17.4"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": {\"call\": \"f\", \"args\": [1]}}, \"then\": {\"call\": \"a\", \"args\": []}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a list node in if is rejected", [
  spec("LS-SPEC.17.4"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": [{\"@id\": \"var:x\", \"p\": \"var:y\"}, {\"list\": [1]}], \"then\": {\"call\": \"a\", \"args\": []}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

// 17.5 Logical terms.
conformance("JSON-LD: a call to rdf/4 states a quad as written", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"call\": \"rdf\", \"args\": [{\"@id\": \"var:y\"}, {\"@id\": \"ex:q\"}, {\"@id\": \"var:x\"}, \"default_graph\"]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JSON-LD: a string argument is an atom", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, \"hello\"]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('hello'))"]),
])

conformance("JSON-LD: a JSON integer beyond 2^53 is rejected, since JSON may have rounded it", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"add\", \"args\": [9007199254740993, 1]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind: program.jsonld: the JSON number 9007199254740992 is an integer beyond 2^53")),
  stdout([]),
])

conformance("JSON-LD: an xsd:integer value keeps every digit", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"@value\": \"123456789012345678901234567890\", \"@type\": \"xsd:integer\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(123456789012345678901234567890))"]),
])

conformance("JSON-LD: a Float value is a binary64 number", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"mul\", \"args\": [{\"@value\": \"0.5\", \"@type\": \"Float\"}, 3]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(1.5))"]),
])

conformance("JSON-LD: a String value is an xsd:string literal", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"@value\": \"hi\", \"@type\": \"String\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('hi', datatype('http://www.w3.org/2001/XMLSchema#string'))))"]),
])

conformance("JSON-LD: an @id argument is an IRI term", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"ex:a\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(iri('http://example.org/a')))"]),
])

conformance("JSON-LD: a call with no args is an atom", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"nothing\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('nothing'))"]),
])

conformance("JSON-LD: a list node is an LS list", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"list\": [1, \"b\", {\"list\": []}]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer([1, 'b', []]))"]),
])

conformance("JSON-LD: a list with a tail matches a longer list", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"list\": [{\"@id\": \"var:h\"}], \"tail\": {\"@id\": \"var:t\"}}, {\"list\": [1, 2, 3]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:h\"}, {\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(1, [2, 3]))"]),
])

conformance("JSON-LD: a compound can be built and taken apart", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"call\": \"point\", \"args\": [{\"@id\": \"var:x\"}, 2]}, {\"call\": \"point\", \"args\": [1, {\"@id\": \"var:y\"}]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(1, 2))"]),
])

conformance("JSON-LD: a literal in an argument keeps its RDF form", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"@value\": \"chat\", \"@language\": \"fr\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(literal('chat', lang('fr'))))"]),
])

conformance("JSON-LD: Tabled rdf at arity four tables triple patterns", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Tabled\", \"call\": \"rdf\", \"arity\": 4},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JSON-LD: a call to rdf/4 as a goal matches any graph", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf\", \"args\": [{\"@id\": \"var:s\"}, {\"@id\": \"ex:p\"}, {\"@id\": \"var:o\"}, {\"@id\": \"var:g\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:s\"}, {\"@id\": \"var:g\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": {\"@id\": \"ex:c\", \"p\": \"ex:d\"}}, {\"@id\": \"ex:g2\", \"@graph\": {\"@id\": \"ex:e\", \"p\": \"ex:f\"}}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(iri('http://example.org/a'), 'default_graph'))", "ls_result(answer(iri('http://example.org/c'), iri('http://example.org/g1')))", "ls_result(answer(iri('http://example.org/e'), iri('http://example.org/g2')))"]),
])

conformance("JSON-LD: a rule template in a head states a rule", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"ex:a\", \"p\": \"ex:b\"}, \"then\": {\"call\": \"implies\", \"args\": [{\"list\": [{\"call\": \"rdf\", \"args\": [{\"@id\": \"var:s\"}, {\"@id\": \"ex:p\"}, {\"@id\": \"var:o\"}, \"default_graph\"]}]}, {\"call\": \"rdf\", \"args\": [{\"@id\": \"var:o\"}, {\"@id\": \"ex:q\"}, {\"@id\": \"var:s\"}, \"default_graph\"]}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JSON-LD: a reserved ls_ name is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"ls_secret\", \"args\": []}], \"then\": {\"call\": \"answer\", \"args\": [\"x\"]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: result_rdf/4 is reserved", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"result_rdf\", \"args\": [1, 2, 3, 4]}], \"then\": {\"call\": \"answer\", \"args\": [\"x\"]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: an RDF function as a head is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"call\": \"rdf_add\", \"args\": [1, 2, 3]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: tabling an RDF function is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Tabled\", \"call\": \"rdf_sum\", \"arity\": 2}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a srl_ name beside an RDF function is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"srl_mine\", \"args\": []}, {\"call\": \"rdf_add\", \"args\": [1, 2, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a call and a list in one node are rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"p\", \"list\": [1]}], \"then\": {\"call\": \"answer\", \"args\": [\"x\"]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a list tail without items is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"list\": [], \"tail\": {\"@id\": \"var:t\"}}]}], \"then\": {\"call\": \"answer\", \"args\": [\"x\"]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a Float that is not a finite number is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"@value\": \"1e999\", \"@type\": \"Float\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a srl_ name is allowed when no RDF function is called", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"srl_note\", \"args\": [1]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"srl_note\", \"args\": [{\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(1))"]),
])

conformance("JSON-LD: a name that is a JavaScript reserved word is an ordinary name", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"class\", \"args\": [\"new\", \"delete\"]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"class\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer('new', 'delete'))"]),
])

conformance("JSON-LD: a call value that is not a string is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": 5, \"args\": [1]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a call with two names is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": [\"f\", \"g\"], \"args\": [1]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a call name given as an IRI is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": {\"@id\": \"ex:f\"}, \"args\": [1]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: args that are not a list are rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"f\", \"ls:args\": 1}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a list node with two tails is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"f\", \"args\": [{\"list\": [1], \"tail\": [{\"@id\": \"var:t\"}, {\"@id\": \"var:u\"}]}]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a term that refers to itself is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"f\", \"args\": [{\"@id\": \"_:t\", \"call\": \"g\", \"args\": [{\"@id\": \"_:t\"}]}]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: the name . is reserved", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \".\", \"args\": [1, {\"list\": []}]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: ls_result/1 is reserved", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"ls_result\", \"args\": [1]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: an ls_ goal is reserved", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"ls_pattern1\", \"args\": [{\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a reserved ls: property in a pattern is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ls:term\": {\"@id\": \"var:y\"}}, \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a ls: property in a head is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"ls:term\": {\"@id\": \"var:y\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: an RDF function head in a BackwardRule is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"BackwardRule\", \"and\": [{\"call\": \"true\", \"args\": []}], \"then\": {\"call\": \"rdf_sum\", \"args\": [{\"@id\": \"var:l\"}, 0]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: an RDF function stated as a Fact is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"rdf_add\", \"args\": [1, 1, 3]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a srl_ head beside an RDF function call is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"srl_mine\", \"args\": [1]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [1, 2, {\"@id\": \"var:s\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:s\"}]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a Float with a non-numeric form is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"f\", \"args\": [{\"@value\": \"abc\", \"@type\": \"Float\"}]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a Float that overflows binary64 is rejected", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"f\", \"args\": [{\"@value\": \"1e400\", \"@type\": \"Float\"}]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: a client inspects the head of a required rule without firing it", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind client.jsonld policy.jsonld"),
  file("client.jsonld", ["{\"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\"}], \"@id\": \"ex:client\", \"@type\": \"Program\", \"ls:requires\": {\"@id\": \"ex:policy\"}, \"statements\": [{\"@type\": \"Query\", \"and\": [{\"call\": \"ls_statement\", \"args\": [{\"@id\": \"ex:policy\"}, {\"@id\": \"var:n\"}, {\"@id\": \"var:r\"}, {\"@id\": \"ls:Rule\"}]}, {\"call\": \"ls_source\", \"args\": [{\"@id\": \"ex:policy\"}, {\"@id\": \"var:r\"}, {\"@id\": \"ls:then\"}, {\"@id\": \"var:g\"}, \"default_graph\"]}, {\"call\": \"ls_source\", \"args\": [{\"@id\": \"ex:policy\"}, {\"@id\": \"var:s\"}, {\"@id\": \"var:p\"}, 2, {\"@id\": \"var:g\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}, {\"@id\": \"var:r\"}, {\"@id\": \"var:p\"}]}}]}"]),
  file("policy.jsonld", ["{\"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\"}], \"@id\": \"ex:policy\", \"@type\": \"Program\", \"statements\": [{\"@type\": \"Rule\", \"@id\": \"ex:r\", \"if\": {\"@id\": \"var:x\", \"ex:p\": 1}, \"then\": {\"@id\": \"var:x\", \"ex:q\": 2}}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer(1, iri('http://example.org/r'), iri('http://example.org/q')))"]),
])

conformance("JSON-LD: a fact cannot add a source statement", [
  spec("LS-SPEC.17.5"),
  args("--to eyemind bad.jsonld"),
  file("bad.jsonld", ["{\"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\"}], \"@id\": \"ex:bad\", \"@type\": \"Program\", \"statements\": [{\"@type\": \"Fact\", \"then\": {\"call\": \"ls_statement\", \"args\": [{\"@id\": \"ex:policy\"}, 1, {\"@id\": \"ex:r\"}, {\"@id\": \"ls:Rule\"}]}}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

// 17.6 Graph terms.
conformance("JSON-LD: a graph term matches a graph term with the same triples in another order", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": [{\"@id\": \"ex:amy\", \"likes\": \"ex:pasta\"}, {\"@id\": \"ex:amy\", \"likes\": \"ex:pizza\"}]}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"says\": {\"quote\": {\"@id\": \"var:who\", \"likes\": [\"ex:pizza\", \"ex:pasta\"]}}}, \"then\": {\"@id\": \"var:who\", \"@type\": \"ex:Gourmet\"}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/amy'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Gourmet'), 'default_graph')"]),
])

conformance("JSON-LD: a blank node of a graph term pattern matches a blank node of the matched graph term", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"_:x\", \"likes\": [\"ex:pasta\", \"ex:pizza\"]}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"says\": {\"quote\": {\"@id\": \"_:y\", \"likes\": [\"ex:pizza\", \"ex:pasta\"]}}}, \"then\": {\"@id\": \"var:s\", \"@type\": \"ex:Gourmet\"}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/bob'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Gourmet'), 'default_graph')"]),
])

conformance("JSON-LD: a variable never takes a blank node that belongs to the matched graph term", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"_:x\", \"likes\": \"ex:pizza\"}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"says\": {\"quote\": {\"@id\": \"var:who\", \"likes\": \"ex:pizza\"}}}, \"then\": {\"@id\": \"var:s\", \"ex:names\": {\"@id\": \"var:who\"}}}", "] }"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("JSON-LD: a graph term pattern matches a whole graph term, not a part of it", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"ex:amy\", \"likes\": [\"ex:pasta\", \"ex:pizza\"]}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"says\": {\"quote\": {\"@id\": \"var:who\", \"likes\": \"ex:pizza\"}}}, \"then\": {\"@id\": \"var:who\", \"@type\": \"ex:PizzaLover\"}}", "] }"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("JSON-LD: a blank node belongs to the innermost graph term that holds all its occurrences", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:ann\", \"says\": {\"quote\": [{\"@id\": \"_:a\", \"p\": \"ex:c\"}, {\"@id\": \"ex:bob\", \"ex:believes\": {\"quote\": {\"@id\": \"_:a\", \"q\": \"ex:d\"}}}]}}, {\"@id\": \"ex:cid\", \"says\": {\"quote\": [{\"@id\": \"ex:bob\", \"ex:believes\": {\"quote\": {\"@id\": \"_:b\", \"q\": \"ex:d\"}}}, {\"@id\": \"_:b\", \"p\": \"ex:c\"}]}}, {\"@id\": \"ex:dan\", \"says\": {\"quote\": [{\"@id\": \"_:e\", \"p\": \"ex:c\"}, {\"@id\": \"ex:bob\", \"ex:believes\": {\"quote\": {\"@id\": \"_:f\", \"q\": \"ex:d\"}}}]}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"says\": {\"quote\": [{\"@id\": \"_:u\", \"p\": \"ex:c\"}, {\"@id\": \"ex:bob\", \"ex:believes\": {\"quote\": {\"@id\": \"_:u\", \"q\": \"ex:d\"}}}]}}, \"then\": {\"@id\": \"var:s\", \"@type\": \"ex:Shared\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"says\": {\"quote\": [{\"@id\": \"_:u\", \"p\": \"ex:c\"}, {\"@id\": \"ex:bob\", \"ex:believes\": {\"quote\": {\"@id\": \"_:w\", \"q\": \"ex:d\"}}}]}}, \"then\": {\"@id\": \"var:s\", \"@type\": \"ex:Separate\"}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/ann'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Shared'), 'default_graph')", "rdf(iri('http://example.org/cid'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Shared'), 'default_graph')", "rdf(iri('http://example.org/dan'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Separate'), 'default_graph')"]),
])

conformance("JSON-LD: a graph term can be the subject of a triple", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"quote\": {\"@id\": \"ex:amy\", \"likes\": \"ex:pizza\"}, \"ex:source\": {\"@id\": \"ex:survey\"}}]},", "{\"@type\": \"Rule\", \"if\": {\"quote\": {\"@id\": \"var:who\", \"likes\": \"var:food\"}, \"ex:source\": {\"@id\": \"var:src\"}}, \"then\": {\"@id\": \"var:src\", \"ex:mentions\": {\"@id\": \"var:who\"}}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/survey'), iri('http://example.org/mentions'), iri('http://example.org/amy'), 'default_graph')"]),
])

conformance("JSON-LD: a forward rule states a graph term with the values of its variables and its own blank nodes", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:amy\", \"likes\": \"ex:pizza\"}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:who\", \"likes\": \"var:food\"}, \"then\": {\"@id\": \"ex:survey\", \"ex:records\": {\"quote\": {\"@id\": \"_:n\", \"ex:about\": {\"@id\": \"var:who\"}, \"likes\": \"var:food\"}}}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/survey'), iri('http://example.org/records'), graph([rdf(qbnode('c14n2'), iri('http://example.org/about'), iri('http://example.org/amy')), rdf(qbnode('c14n2'), iri('http://example.org/likes'), iri('http://example.org/pizza'))]), 'default_graph')"]),
])

conformance("JSON-LD: reject a graph term as an argument of a premise goal", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"p\": \"ex:c\"}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"p\": \"var:o\"}, \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:o\"}, {\"quote\": {\"@id\": \"ex:a\", \"p\": \"ex:b\"}}]}], \"then\": {\"@id\": \"var:s\", \"q\": \"ex:z\"}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: reject a named graph in a graph term", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"ex:g\", \"graph\": {\"@id\": \"ex:a\", \"p\": \"ex:b\"}}}}]}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: reject a call in a graph term", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"call\": \"f\", \"args\": [1]}}}]}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: reject a graph term that is no subject, object or argument", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"quote\": {\"@id\": \"ex:a\", \"p\": \"ex:b\"}}]}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: reject a node with quote and call", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"ex:a\", \"p\": \"ex:b\"}, \"call\": \"f\"}}]}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: unquoting states the triples of the graph term a variable is bound to", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"ex:amy\", \"likes\": [\"ex:pizza\", \"ex:pasta\"]}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"ex:bob\", \"says\": {\"@id\": \"var:claim\"}}, \"then\": {\"unquote\": \"var:claim\"}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/amy'), iri('http://example.org/likes'), iri('http://example.org/pasta'), 'default_graph')", "rdf(iri('http://example.org/amy'), iri('http://example.org/likes'), iri('http://example.org/pizza'), 'default_graph')"]),
])

conformance("JSON-LD: unquoting makes one new node for each blank node of the graph term", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"_:someone\", \"likes\": [\"ex:pizza\", \"ex:pasta\"]}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"ex:bob\", \"says\": {\"@id\": \"var:claim\"}}, \"then\": {\"unquote\": \"var:claim\"}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(bnode('<Logic Script unquoted>', '2b8082f8aec1a1b534e4150948ede738b27d9376053891244f88fc2e10abc924'), iri('http://example.org/likes'), iri('http://example.org/pasta'), 'default_graph')", "rdf(bnode('<Logic Script unquoted>', '2b8082f8aec1a1b534e4150948ede738b27d9376053891244f88fc2e10abc924'), iri('http://example.org/likes'), iri('http://example.org/pizza'), 'default_graph')"]),
])

conformance("JSON-LD: unquoting inside a graph node states the triples in that graph", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"ex:amy\", \"likes\": \"ex:pizza\"}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"says\": {\"@id\": \"var:claim\"}}, \"then\": {\"@id\": \"ex:heard\", \"graph\": {\"unquote\": \"var:claim\"}}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/amy'), iri('http://example.org/likes'), iri('http://example.org/pizza'), iri('http://example.org/heard'))"]),
])

conformance("JSON-LD: unquoting a value that is no graph term states nothing", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"@id\": \"ex:nothing\"}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"ex:bob\", \"says\": {\"@id\": \"var:claim\"}}, \"then\": {\"unquote\": \"var:claim\"}}", "] }"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("JSON-LD: reject unquoting in a query", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"ex:amy\", \"likes\": \"ex:pizza\"}}}]},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:bob\", \"says\": {\"@id\": \"var:claim\"}}, \"then\": {\"unquote\": \"var:claim\"}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: reject unquoting a variable the premises do not bind", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"ex:amy\", \"likes\": \"ex:pizza\"}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"ex:bob\", \"says\": {\"@id\": \"var:claim\"}}, \"then\": {\"unquote\": \"var:other\"}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: reject an unquoting node with other fields", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"ex:amy\", \"likes\": \"ex:pizza\"}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"ex:bob\", \"says\": {\"@id\": \"var:claim\"}}, \"then\": {\"unquote\": \"var:claim\", \"likes\": \"ex:tea\"}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: reject an unquoting node as the object of a triple", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"ex:amy\", \"likes\": \"ex:pizza\"}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"ex:bob\", \"says\": {\"@id\": \"var:claim\"}}, \"then\": {\"@id\": \"ex:bob\", \"ex:meant\": {\"unquote\": \"var:claim\"}}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JSON-LD: one blank node label in two graph terms of a statement is a blank node of the statement", [
  spec("LS-SPEC.17.6"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"_:someone\", \"likes\": \"ex:pizza\"}}}, {\"@id\": \"ex:ann\", \"says\": {\"quote\": {\"@id\": \"_:someone\", \"likes\": \"ex:pasta\"}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"says\": {\"quote\": {\"@id\": \"_:who\", \"likes\": \"var:food\"}}}, \"then\": {\"@id\": \"var:s\", \"ex:quotesAnyone\": {\"@id\": \"var:food\"}}}", "] }"]),
  stdout(["// No conclusions: the program derives no facts."]),
])
