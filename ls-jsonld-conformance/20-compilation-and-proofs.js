// LS-SPEC 20. Loading Logic Script Files. Compilation: the order of goals and of rule documents.

conformance("Logic Script (JSON-LD input): a collection follows the order of the statement list", [
  spec("LS-SPEC.20"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": \"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"n\", \"args\": [3]}},", "{\"@type\": \"Fact\", \"then\": {\"call\": \"n\", \"args\": [1]}},", "{\"@type\": \"Fact\", \"then\": {\"call\": \"n\", \"args\": [2]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"n\", \"args\": [{\"@id\": \"var:x\"}]}, {\"@id\": \"var:all\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:all\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer([3, 1, 2]))"]),
])

conformance("Logic Script (JSON-LD input): two rule documents form one program in input order", [
  spec("LS-SPEC.20"),
  args("--to eyemind program.jsonld second.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  file("second.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"r\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("Logic Script (JSON-LD input): a guarded restricted witness cannot be certified", [
  spec("LS-SPEC.20"),
  args("--proof program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",{\"ex\":\"http://example.org/\",\"p\":{\"@id\":\"ex:p\",\"@type\":\"@id\"},\"says\":{\"@id\":\"ex:says\",\"@type\":\"@id\"},\"likes\":{\"@id\":\"ex:likes\",\"@type\":\"@id\"}}], \"@type\": \"Program\", \"statements\": [","{\"@type\":\"Fact\",\"then\":{\"@id\":\"ex:person\",\"p\":\"ex:license\"}},","{\"@type\":\"RestrictedRule\",\"if\":{\"@id\":\"var:x\",\"p\":\"ex:license\"},\"then\":{\"@id\":\"var:x\",\"ex:card\":{\"@id\":\"_:card\"}}}","] }"]),
  exit(1),
  stderr(prefix("eyemind: cannot certify this result")),
  stdout([]),
])
