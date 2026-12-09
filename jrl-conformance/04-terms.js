// JRL-SPEC Logical terms and the RDF terms of patterns.

conformance("JRL: a string argument is an atom", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, \"hello\"]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('hello'))"]),
])

conformance("JRL: a JSON integer argument is an exact integer", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"add\", \"args\": [9007199254740993, 1]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(9007199254740993))"]),
])

conformance("JRL: an xsd:integer value keeps every digit", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"@value\": \"123456789012345678901234567890\", \"@type\": \"xsd:integer\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(123456789012345678901234567890))"]),
])

conformance("JRL: a Float value is a binary64 number", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"mul\", \"args\": [{\"@value\": \"0.5\", \"@type\": \"Float\"}, 3]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(1.5))"]),
])

conformance("JRL: a String value is an xsd:string literal", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"@value\": \"hi\", \"@type\": \"String\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('hi', datatype('http://www.w3.org/2001/XMLSchema#string'))))"]),
])

conformance("JRL: an @id argument is an IRI term", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"ex:a\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(iri('http://example.org/a')))"]),
])

conformance("JRL: a call with no args is an atom", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"nothing\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('nothing'))"]),
])

conformance("JRL: a list node is an LS list", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"list\": [1, \"b\", {\"list\": []}]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer([1, 'b', []]))"]),
])

conformance("JRL: a list with a tail matches a longer list", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"list\": [{\"@id\": \"var:h\"}], \"tail\": {\"@id\": \"var:t\"}}, {\"list\": [1, 2, 3]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:h\"}, {\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(1, [2, 3]))"]),
])

conformance("JRL: a compound can be built and taken apart", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"call\": \"point\", \"args\": [{\"@id\": \"var:x\"}, 2]}, {\"call\": \"point\", \"args\": [1, {\"@id\": \"var:y\"}]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(1, 2))"]),
])

conformance("JRL: a language-tagged literal matches only its tag", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"v\": {\"@value\": \"chat\", \"@language\": \"fr\"}}, \"then\": {\"@id\": \"var:s\", \"ex:fr\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/fr'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: a JSON number with a fraction matches an xsd:double", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"v\": 1.5}, \"then\": {\"@id\": \"var:s\", \"ex:double\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/double'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: a typed decimal matches by its lexical form", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"v\": {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}}, \"then\": {\"@id\": \"var:s\", \"ex:decimal\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/decimal'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: a boolean literal matches true", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"v\": true}, \"then\": {\"@id\": \"var:s\", \"ex:boolean\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/boolean'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: a plain string literal matches a JSON string", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"v\": \"x\"}, \"then\": {\"@id\": \"var:s\", \"ex:string\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/string'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: a variable object binds every value", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall_sorted\", \"args\": [{\"@id\": \"var:o\"}, {\"@graph\": {\"@id\": \"ex:a\", \"v\": {\"@id\": \"var:o\"}}}, {\"@id\": \"var:all\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:all\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer([3, 4, literal('1.5E0', datatype('http://www.w3.org/2001/XMLSchema#double')), literal('2.5', datatype('http://www.w3.org/2001/XMLSchema#decimal')), literal('chat', lang('fr')), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), literal('x', datatype('http://www.w3.org/2001/XMLSchema#string'))]))"]),
])

conformance("JRL: a literal in an argument keeps its RDF form", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"@value\": \"chat\", \"@language\": \"fr\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('chat', lang('fr'))))"]),
])
