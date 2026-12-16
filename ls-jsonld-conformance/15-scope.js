// LS-SPEC 15. JSON-LD Notation. Scope: any document that expands to the same dataset describes the same program.

conformance("Logic Script (JSON-LD input): an expanded document without a context describes the same program", [
  spec("LS-SPEC.15"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{\"@type\": [\"https://eyereasoner.github.io/eyemind/logic-script#Program\"], \"https://eyereasoner.github.io/eyemind/logic-script#statements\": [{\"@list\": [{\"@type\": [\"https://eyereasoner.github.io/eyemind/logic-script#Query\"], \"https://eyereasoner.github.io/eyemind/logic-script#if\": [{\"@graph\": [{\"@id\": \"https://eyereasoner.github.io/eyemind/logic-script#var/x\", \"http://example.org/p\": [{\"@id\": \"https://eyereasoner.github.io/eyemind/logic-script#var/y\"}]}]}], \"https://eyereasoner.github.io/eyemind/logic-script#then\": [{\"@graph\": [{\"@id\": \"https://eyereasoner.github.io/eyemind/logic-script#var/y\", \"http://example.org/q\": [{\"@id\": \"https://eyereasoner.github.io/eyemind/logic-script#var/x\"}]}]}]}]}]}"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a top-level Program node supplies the statements to load", [
  spec("LS-SPEC.15"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"@type\": \"var:t\"}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:t\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": \"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", \"@id\": \"http://example.org/doc\", \"@type\": \"Program\"}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])
