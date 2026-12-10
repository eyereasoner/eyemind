// JRL-SPEC Graph patterns: nesting, @reverse, @list, @type, literals, blank nodes and named graphs.

conformance("JRL: three nested node objects join three triples", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": {\"@id\": \"var:y\", \"p\": {\"@id\": \"var:z\", \"p\": \"var:w\"}}}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:w\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JRL: node objects of an array form one basic graph pattern", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": [{\"@id\": \"var:y\", \"p\": \"var:z\"}, {\"@id\": \"var:x\", \"p\": \"var:y\"}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:z\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JRL: a node object may repeat a subject with several properties", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:name\": {\"@id\": \"var:n\"}, \"ex:age\": {\"@id\": \"var:a\"}}, \"then\": {\"@id\": \"var:x\", \"ex:summary\": {\"@id\": \"var:a\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"@type\": [\"ex:Person\", \"ex:Pilot\"], \"ex:name\": \"Ann\", \"ex:age\": 41, \"ex:knows\": {\"@id\": \"ex:bob\"}}, {\"@id\": \"ex:bob\", \"@type\": \"ex:Person\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}, \"ex:age\": 17}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\", \"ex:name\": \"Rex\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/ann'), iri('http://example.org/summary'), 41, 'default_graph')", "result_rdf(iri('http://example.org/bob'), iri('http://example.org/summary'), 17, 'default_graph')"]),
])

conformance("JRL: a repeated variable requires equal terms", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:x\"}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:a\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: a ground pattern holds when its triple is present", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, \"then\": {\"@id\": \"ex:b\", \"ex:ok\": true}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:b\", \"p\": \"ex:a\"}, \"then\": {\"@id\": \"ex:a\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: two var:_ occurrences do not join", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": [{\"@id\": \"var:x\", \"p\": \"var:_\"}, {\"@id\": \"var:_\", \"p\": \"var:y\"}], \"then\": {\"@id\": \"var:x\", \"ex:any\": {\"@id\": \"var:y\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/any'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/a'), iri('http://example.org/any'), iri('http://example.org/c'), 'default_graph')", "result_rdf(iri('http://example.org/a'), iri('http://example.org/any'), iri('http://example.org/d'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/any'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/any'), iri('http://example.org/c'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/any'), iri('http://example.org/d'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/any'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/any'), iri('http://example.org/c'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/any'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JRL: a blank node label used twice in a premise joins", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": [{\"@id\": \"var:x\", \"p\": \"_:mid\"}, {\"@id\": \"_:mid\", \"p\": \"var:y\"}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JRL: two blank node labels in a premise may match the same node", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": [{\"@id\": \"_:s\", \"p\": \"var:o\"}, {\"@id\": \"_:t\", \"p\": \"var:o\"}], \"then\": {\"@id\": \"var:o\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: @reverse in a head writes a triple from its object", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"@reverse\": {\"q\": \"var:y\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/d'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JRL: @reverse with variables at both ends", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:y\", \"@reverse\": {\"p\": \"var:x\"}}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/d'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JRL: @reverse nested in a forward path", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": {\"@id\": \"var:m\", \"@reverse\": {\"p\": \"var:y\"}}}, \"then\": {\"@id\": \"var:x\", \"ex:sibling\": {\"@id\": \"var:y\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:c\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/sibling'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/a'), iri('http://example.org/sibling'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/sibling'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/sibling'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: a variable predicate matches rdf:type from @type", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:rex\", \"var:pred\": {\"@id\": \"ex:Dog\"}}, \"then\": {\"@id\": \"ex:rex\", \"ex:via\": {\"@id\": \"var:pred\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"@type\": [\"ex:Person\", \"ex:Pilot\"], \"ex:name\": \"Ann\", \"ex:age\": 41, \"ex:knows\": {\"@id\": \"ex:bob\"}}, {\"@id\": \"ex:bob\", \"@type\": \"ex:Person\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}, \"ex:age\": 17}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\", \"ex:name\": \"Rex\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/rex'), iri('http://example.org/via'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')"]),
])

conformance("JRL: a bound variable predicate in a head", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": [{\"@id\": \"var:x\", \"var:pred\": {\"@id\": \"var:y\"}}, {\"@id\": \"var:y\", \"var:pred\": {\"@id\": \"var:z\"}}], \"then\": {\"@id\": \"var:x\", \"var:pred\": {\"@id\": \"var:z\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/p'), iri('http://example.org/c'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/p'), iri('http://example.org/d'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://example.org/p'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JRL: @type with a variable class in a head", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"@type\": \"ex:Pilot\", \"ex:knows\": {\"@id\": \"var:y\"}}, \"then\": {\"@id\": \"var:y\", \"@type\": \"ex:Contact\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"@type\": [\"ex:Person\", \"ex:Pilot\"], \"ex:name\": \"Ann\", \"ex:age\": 41, \"ex:knows\": {\"@id\": \"ex:bob\"}}, {\"@id\": \"ex:bob\", \"@type\": \"ex:Person\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}, \"ex:age\": 17}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\", \"ex:name\": \"Rex\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/bob'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Contact'), 'default_graph')"]),
])

conformance("JRL: a plain string pattern does not match a language-tagged literal", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:name\": \"Bob\"}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:name\": \"Ann\"}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"@type\": [\"ex:Person\", \"ex:Pilot\"], \"ex:name\": \"Ann\", \"ex:age\": 41, \"ex:knows\": {\"@id\": \"ex:bob\"}}, {\"@id\": \"ex:bob\", \"@type\": \"ex:Person\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}, \"ex:age\": 17}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\", \"ex:name\": \"Rex\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/ann'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: a value object with @language matches the tagged literal", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"@type\": [\"ex:Person\", \"ex:Pilot\"], \"ex:name\": \"Ann\", \"ex:age\": 41, \"ex:knows\": {\"@id\": \"ex:bob\"}}, {\"@id\": \"ex:bob\", \"@type\": \"ex:Person\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}, \"ex:age\": 17}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\", \"ex:name\": \"Rex\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/bob'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: a JSON integer pattern matches an xsd:integer value", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:age\": 17}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"@type\": [\"ex:Person\", \"ex:Pilot\"], \"ex:name\": \"Ann\", \"ex:age\": 41, \"ex:knows\": {\"@id\": \"ex:bob\"}}, {\"@id\": \"ex:bob\", \"@type\": \"ex:Person\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}, \"ex:age\": 17}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\", \"ex:name\": \"Rex\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/bob'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: an integer pattern does not match the equal decimal", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:n\": 2}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:n\": {\"@value\": \"2.0\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:b\", \"ex:n\": 2}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: a typed value pattern matches a date by its lexical form", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}, \"xsd\": \"http://www.w3.org/2001/XMLSchema#\"}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:on\": {\"@value\": \"2026-12-10\", \"@type\": \"xsd:date\"}}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:on\": {\"@value\": \"2026-12-10\", \"@type\": \"http://www.w3.org/2001/XMLSchema#date\"}}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: a JSON string under an @id term is an IRI, a value object a literal", [
  spec("JRL-SPEC.2.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"ex:b\"}, \"then\": {\"@id\": \"var:x\", \"ex:iri\": true}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": {\"@value\": \"ex:b\"}}, \"then\": {\"@id\": \"var:x\", \"ex:literal\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:c\", \"p\": {\"@value\": \"ex:b\"}}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/iri'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/literal'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: a variable binds a language-tagged literal and writes it back", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:bob\", \"ex:name\": {\"@id\": \"var:n\"}}, \"then\": {\"@id\": \"ex:bob\", \"ex:label\": {\"@id\": \"var:n\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"@type\": [\"ex:Person\", \"ex:Pilot\"], \"ex:name\": \"Ann\", \"ex:age\": 41, \"ex:knows\": {\"@id\": \"ex:bob\"}}, {\"@id\": \"ex:bob\", \"@type\": \"ex:Person\", \"ex:name\": {\"@value\": \"Bob\", \"@language\": \"en\"}, \"ex:age\": 17}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\", \"ex:name\": \"Rex\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/bob'), iri('http://example.org/label'), literal('Bob', lang('en')), 'default_graph')"]),
])

conformance("JRL: an @list pattern binds every item", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:plan\", \"ex:steps\": {\"@list\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}, {\"@id\": \"var:c\"}]}}, \"then\": {\"@id\": \"var:a\", \"ex:before\": {\"@id\": \"var:c\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"ex:steps\": {\"@container\": \"@list\"}}, \"@id\": \"ex:plan\", \"ex:steps\": [{\"@id\": \"ex:s1\"}, {\"@id\": \"ex:s2\"}, {\"@id\": \"ex:s3\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/s1'), iri('http://example.org/before'), iri('http://example.org/s3'), 'default_graph')"]),
])

conformance("JRL: an @list pattern of literals matches values", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:scores\": {\"@list\": [1, {\"@id\": \"var:second\"}]}}, \"then\": {\"@id\": \"var:x\", \"ex:second\": {\"@id\": \"var:second\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"ex:scores\": {\"@container\": \"@list\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:scores\": [1, 2]}, {\"@id\": \"ex:b\", \"ex:scores\": [2, 1]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/second'), 2, 'default_graph')"]),
])

conformance("JRL: an empty @list pattern matches rdf:nil", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:items\": {\"@list\": []}}, \"then\": {\"@id\": \"var:x\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"ex:items\": {\"@container\": \"@list\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:items\": []}, {\"@id\": \"ex:b\", \"ex:items\": [1]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: rdf:first and rdf:rest walk a list cell by cell", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}, \"next\": {\"@id\": \"ex:next\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:c\", \"rdf:first\": {\"@id\": \"var:i\"}, \"rdf:rest\": {\"@id\": \"var:r\", \"rdf:first\": {\"@id\": \"var:j\"}}}, \"then\": {\"@id\": \"var:i\", \"next\": \"var:j\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"ex:items\": {\"@container\": \"@list\", \"@type\": \"@id\"}}, \"@id\": \"ex:a\", \"ex:items\": [\"ex:x\", \"ex:y\"]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/x'), iri('http://example.org/next'), iri('http://example.org/y'), 'default_graph')"]),
])

conformance("JRL: a graph pattern with a constant name ignores other graphs", [
  spec("JRL-SPEC.3.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:g2\", \"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}, \"then\": {\"@id\": \"var:s\", \"q\": \"var:o\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/f'), 'default_graph')", "result_rdf(iri('http://example.org/e'), iri('http://example.org/q'), iri('http://example.org/f'), 'default_graph')"]),
])

conformance("JRL: a default-graph pattern ignores named graphs", [
  spec("JRL-SPEC.3.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"p\": \"var:o\"}, \"then\": {\"@id\": \"var:s\", \"q\": \"var:o\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: a graph variable joins two graphs that share it", [
  spec("JRL-SPEC.3.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": [{\"@id\": \"var:g\", \"graph\": {\"@id\": \"ex:c\", \"p\": \"var:o\"}}, {\"@id\": \"var:g\", \"graph\": {\"@id\": \"ex:e\", \"p\": \"var:o\"}}], \"then\": {\"@id\": \"var:g\", \"ex:shared\": {\"@id\": \"var:o\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/g2'), iri('http://example.org/shared'), iri('http://example.org/f'), 'default_graph')"]),
])

conformance("JRL: two graph variables match the same triple in different graphs", [
  spec("JRL-SPEC.3.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": [{\"@id\": \"var:g\", \"graph\": {\"@id\": \"ex:c\", \"p\": \"var:o\"}}, {\"@id\": \"var:h\", \"graph\": {\"@id\": \"ex:c\", \"p\": \"var:o2\"}}], \"then\": {\"@id\": \"var:g\", \"ex:with\": {\"@id\": \"var:h\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/g1'), iri('http://example.org/with'), iri('http://example.org/g1'), 'default_graph')", "result_rdf(iri('http://example.org/g1'), iri('http://example.org/with'), iri('http://example.org/g2'), 'default_graph')", "result_rdf(iri('http://example.org/g2'), iri('http://example.org/with'), iri('http://example.org/g1'), 'default_graph')", "result_rdf(iri('http://example.org/g2'), iri('http://example.org/with'), iri('http://example.org/g2'), 'default_graph')"]),
])

conformance("JRL: a blank graph name in a premise binds only named graphs", [
  spec("JRL-SPEC.3.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}, \"then\": {\"@id\": \"var:s\", \"q\": \"var:o\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/f'), 'default_graph')", "result_rdf(iri('http://example.org/e'), iri('http://example.org/q'), iri('http://example.org/f'), 'default_graph')"]),
])

conformance("JRL: a graph node and default triples mix in one premise", [
  spec("JRL-SPEC.3.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": [{\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:s\", \"p\": \"ex:f\"}}, {\"@id\": \"ex:a\", \"p\": \"var:o\"}], \"then\": {\"@id\": \"var:s\", \"ex:in\": {\"@id\": \"var:g\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/c'), iri('http://example.org/in'), iri('http://example.org/g2'), 'default_graph')", "result_rdf(iri('http://example.org/e'), iri('http://example.org/in'), iri('http://example.org/g2'), 'default_graph')"]),
])

conformance("JRL: a rule writes into the graph its premise binds", [
  spec("JRL-SPEC.3.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}, \"then\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:o\", \"q\": \"var:s\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/d'), iri('http://example.org/q'), iri('http://example.org/c'), iri('http://example.org/g1'))", "rdf(iri('http://example.org/f'), iri('http://example.org/q'), iri('http://example.org/c'), iri('http://example.org/g2'))", "rdf(iri('http://example.org/f'), iri('http://example.org/q'), iri('http://example.org/e'), iri('http://example.org/g2'))"]),
])

conformance("JRL: a rule copies a named graph triple into the default graph", [
  spec("JRL-SPEC.3.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"ex:g1\", \"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}, \"then\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/c'), iri('http://example.org/p'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JRL: a graph goal in and matches named graphs at its point", [
  spec("JRL-SPEC.3.4"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"@graph\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:s\", \"p\": \"ex:d\"}}}], \"then\": {\"@id\": \"var:s\", \"ex:in\": {\"@id\": \"var:g\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": [{\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}, {\"@id\": \"ex:g2\", \"@graph\": [{\"@id\": \"ex:e\", \"p\": \"ex:f\"}, {\"@id\": \"ex:c\", \"p\": \"ex:f\"}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/c'), iri('http://example.org/in'), iri('http://example.org/g1'), 'default_graph')"]),
])

conformance("JRL: named graphs in a Fact add quads", [
  spec("JRL-SPEC.3.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"@id\": \"ex:g\", \"graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}, \"then\": {\"@id\": \"var:s\", \"q\": \"var:g\"}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/g'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/g'), 'default_graph')"]),
])

conformance("JRL: the triples of a pattern match triples given by a Fact", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": {\"@id\": \"var:y\", \"p\": \"var:z\"}}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:z\"}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JRL: a blank node label in a Fact is one constant", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"@id\": \"_:k\", \"p\": \"ex:a\"}},", "{\"@type\": \"Fact\", \"then\": {\"@id\": \"_:k\", \"q\": \"ex:b\"}},", "{\"@type\": \"Query\", \"and\": [{\"@graph\": {\"@id\": \"var:x\", \"p\": \"ex:a\", \"q\": \"ex:b\"}}], \"then\": {\"call\": \"answer\", \"args\": [\"joined\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('joined'))"]),
])

conformance("JRL: nested node objects without @id in a Fact are distinct nodes", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:a\", \"p\": {\"q\": \"ex:b\"}}, {\"@id\": \"ex:a\", \"p\": {\"q\": \"ex:b\"}}]},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:x\"}, {\"@graph\": {\"@id\": \"ex:a\", \"p\": \"var:x\"}}, {\"@id\": \"var:l\"}]}, {\"call\": \"rdf_count\", \"args\": [{\"@id\": \"var:l\"}, {\"@id\": \"var:n\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(2))"]),
])

conformance("JRL: a nested blank node in a premise matches a data blank node", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:o\", \"ex:line\": {\"ex:item\": {\"@id\": \"var:i\"}}}, \"then\": {\"@id\": \"var:o\", \"ex:has\": {\"@id\": \"var:i\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:order\", \"ex:line\": [{\"ex:item\": {\"@id\": \"ex:pen\"}}, {\"ex:item\": {\"@id\": \"ex:ink\"}}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/order'), iri('http://example.org/has'), iri('http://example.org/pen'), 'default_graph')", "result_rdf(iri('http://example.org/order'), iri('http://example.org/has'), iri('http://example.org/ink'), 'default_graph')"]),
])

conformance("JRL: a double pattern matches the canonical double", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"ex:x\": 2.5}, \"then\": {\"@id\": \"var:s\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:x\": 2.5}, {\"@id\": \"ex:b\", \"ex:x\": {\"@value\": \"2.5\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: a JSON false pattern matches the boolean false", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"ex:open\": false}, \"then\": {\"@id\": \"var:s\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:open\": false}, {\"@id\": \"ex:b\", \"ex:open\": true}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])
