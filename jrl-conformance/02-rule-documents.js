// JRL-SPEC 2. Rule Documents. Rule documents, the published context, programs, statements and their fields.

// The chapter as a whole.
conformance("JRL: a document @base resolves relative IRIs in patterns", [
  spec("JRL-SPEC.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"@base\": \"http://example.org/\", \"p\": {\"@id\": \"http://example.org/p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"http://example.org/q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"a\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"a\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')"]),
])

conformance("JRL: a document that is not JSON is rejected", [
  spec("JRL-SPEC.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": \"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", \"@type\": \"Program\", "]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

// 2.1 The context.
conformance("JRL: the published context is read without retrieving it", [
  spec("JRL-SPEC.2.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: a document @vocab expands property names in patterns", [
  spec("JRL-SPEC.2.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"@vocab\": \"http://example.org/\"}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": {\"@id\": \"var:y\"}}, \"then\": {\"@id\": \"var:y\", \"q\": {\"@id\": \"var:x\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: a scoped context on a statement adds terms there", [
  spec("JRL-SPEC.2.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@context\": {\"link\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"link\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: a JSON string under an @id term is an IRI, a value object a literal", [
  spec("JRL-SPEC.2.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"ex:b\"}, \"then\": {\"@id\": \"var:x\", \"ex:iri\": true}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": {\"@value\": \"ex:b\"}}, \"then\": {\"@id\": \"var:x\", \"ex:literal\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:c\", \"p\": {\"@value\": \"ex:b\"}}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/iri'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/literal'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: redefining a protected term is rejected", [
  spec("JRL-SPEC.2.1"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"then\": \"http://example.org/then\"}], \"@type\": \"Program\", \"statements\": [{\"@type\": \"Fact\", \"then\": {\"call\": \"a\"}}] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: jrl:quote written in full, with an explicit graph, is a graph term", [
  spec("JRL-SPEC.2.1"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"https://eyereasoner.github.io/eyemind/jsonld-rules#quote\": {\"@graph\": {\"@id\": \"ex:amy\", \"likes\": \"ex:pizza\"}}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"says\": {\"quote\": {\"@id\": \"var:who\", \"likes\": \"ex:pizza\"}}}, \"then\": {\"@id\": \"var:who\", \"ex:mentionedBy\": {\"@id\": \"var:s\"}}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/amy'), iri('http://example.org/mentionedBy'), iri('http://example.org/bob'), 'default_graph')"]),
])

// 2.2 Programs and statements.
conformance("JRL: a rule joins two triple patterns of JSON-LD data", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": {\"@id\": \"var:y\", \"p\": \"var:z\"}}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:z\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JRL: a program needs one Program node", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@graph\": [] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a rule needs a premise", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"then\": {\"@id\": \"ex:a\", \"q\": \"ex:b\"}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Fact states triples and logical facts", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:d\", \"p\": \"ex:e\"}, {\"call\": \"seen\", \"args\": [\"d\"]}]},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:s\", \"p\": \"var:o\"}, \"and\": [{\"call\": \"seen\", \"args\": [\"d\"]}], \"then\": {\"@id\": \"var:s\", \"q\": \"var:o\"}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/d'), iri('http://example.org/q'), iri('http://example.org/e'), 'default_graph')"]),
])

conformance("JRL: a Contradiction halts with false", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Contradiction\", \"if\": {\"@id\": \"ex:a\", \"p\": \"ex:b\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(65),
  stdout(["// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.", "'false'"]),
])

conformance("JRL: a RestrictedRule adds no witness when known values satisfy its heads", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"call\": \"human\", \"args\": [\"jo\"]}, {\"call\": \"father\", \"args\": [\"jo\", \"bob\"]}, {\"call\": \"human\", \"args\": [\"ann\"]}]},", "{\"@type\": \"RestrictedRule\", \"and\": [{\"call\": \"human\", \"args\": [{\"@id\": \"var:x\"}]}], \"then\": [{\"call\": \"father\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:f\"}]}]}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "father('ann', skolem(4, 'V_f', ['ann']))"]),
])

conformance("JRL: two Program nodes are rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@graph\": [{\"@type\": \"Program\", \"statements\": [{\"@type\": \"Fact\", \"then\": {\"call\": \"a\"}}]}, {\"@type\": \"Program\", \"statements\": [{\"@type\": \"Fact\", \"then\": {\"call\": \"b\"}}]}] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: an unknown statement type is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"jrl:Shape\", \"then\": {\"@id\": \"ex:a\", \"q\": \"ex:b\"}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a statement with two types is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": [\"Rule\", \"Query\"], \"and\": [{\"call\": \"true\", \"args\": []}], \"then\": {\"@id\": \"ex:a\", \"q\": \"ex:b\"}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a BackwardRule with two heads is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"BackwardRule\", \"and\": [{\"call\": \"true\", \"args\": []}], \"then\": [{\"call\": \"a\", \"args\": []}, {\"call\": \"b\", \"args\": []}]}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Fact with if is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"ex:a\", \"q\": \"ex:b\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Contradiction with then is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Contradiction\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"ex:a\", \"q\": \"ex:b\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a negative table arity is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Tabled\", \"call\": \"path\", \"arity\": -1}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: the Program node may stand in a top-level @graph", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@graph\": [{\"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "]}] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: the Program node may have an IRI", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@id\": \"ex:program\", \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: a statement may be a node described elsewhere in the default graph", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@graph\": [", "{\"@type\": \"Program\", \"statements\": [{\"@id\": \"ex:s1\"}]},", "{\"@id\": \"ex:s1\", \"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: statements may be written as an RDF list of cells", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@graph\": [", "{\"@type\": \"Program\", \"jrl:statements\": {\"@id\": \"_:c1\"}},", "{\"@id\": \"_:c1\", \"rdf:first\": {\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}, \"rdf:rest\": {\"@id\": \"rdf:nil\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: a comment on a statement is an annotation", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}, \"comment\": \"Reverse every p link.\"}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: any other property of a statement is an annotation", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}, \"ex:author\": \"someone\", \"ex:version\": 2}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: a comment on the Program is an annotation", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"comment\": \"Reverse links.\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: the order of statements is the order of clauses", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"item\", \"args\": [1]}},", "{\"@type\": \"Fact\", \"then\": {\"call\": \"item\", \"args\": [2]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"once\", \"args\": [{\"call\": \"item\", \"args\": [{\"@id\": \"var:x\"}]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(1))"]),
])

conformance("JRL: reordering statements reorders clauses", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"item\", \"args\": [2]}},", "{\"@type\": \"Fact\", \"then\": {\"call\": \"item\", \"args\": [1]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"once\", \"args\": [{\"call\": \"item\", \"args\": [{\"@id\": \"var:x\"}]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(2))"]),
])

conformance("JRL: a RestrictedRule fires where no value satisfies its heads", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"RestrictedRule\", \"if\": {\"@id\": \"var:x\", \"@type\": \"ex:Person\"}, \"then\": {\"@id\": \"var:x\", \"ex:mother\": {\"@id\": \"_:m\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"@type\": \"ex:Person\", \"ex:mother\": {\"@id\": \"ex:m\"}}, {\"@id\": \"ex:b\", \"@type\": \"ex:Person\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://example.org/mother'), skolem(4, 'W_1', [iri('http://example.org/b')]), 'default_graph')"]),
])

conformance("JRL: a RestrictedRule without witnesses derives like a Rule", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"RestrictedRule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "rdf(iri('http://example.org/d'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JRL: a Contradiction over a derived fact halts", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}},", "{\"@type\": \"Contradiction\", \"if\": {\"@id\": \"ex:d\", \"q\": \"var:_\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  exit(65),
  stdout(["// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.", "rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "rdf(iri('http://example.org/d'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')", "'false'"]),
])

conformance("JRL: a Contradiction whose premises fail does not halt", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}},", "{\"@type\": \"Contradiction\", \"if\": {\"@id\": \"ex:a\", \"q\": \"var:_\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "rdf(iri('http://example.org/d'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JRL: a Contradiction with only goals halts", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"balance\", \"args\": [-5]}},", "{\"@type\": \"Contradiction\", \"and\": [{\"call\": \"balance\", \"args\": [{\"@id\": \"var:b\"}]}, {\"call\": \"lt\", \"args\": [{\"@id\": \"var:b\"}, 0]}]}", "] }"]),
  exit(65),
  stdout(["// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.", "'false'"]),
])

conformance("JRL: a Contradiction with a negation halts when something is missing", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Contradiction\", \"if\": {\"@id\": \"var:x\", \"@type\": \"ex:Person\"}, \"and\": [{\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"var:x\", \"ex:name\": {\"@id\": \"var:_\"}}}]}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"@type\": \"ex:Person\", \"ex:name\": \"Ann\"}, {\"@id\": \"ex:b\", \"@type\": \"ex:Person\"}]}"]),
  exit(65),
  stdout(["// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.", "'false'"]),
])

conformance("JRL: a Program without statements is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\" }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: an empty statements list is a program with no conclusions", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [] }"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("JRL: a Program with two statements lists is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [{\"@type\": \"Fact\", \"then\": {\"call\": \"a\"}}], \"jrl:statements\": {\"@list\": [{\"@type\": \"Fact\", \"then\": {\"call\": \"b\"}}]} }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: statements that are not a list are rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"jrl:statements\": {\"@type\": \"Fact\", \"then\": {\"call\": \"a\"}} }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a list cell with two first items is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@graph\": [{\"@type\": \"Program\", \"jrl:statements\": {\"@id\": \"_:c1\"}}, {\"@id\": \"_:c1\", \"rdf:first\": [{\"@type\": \"Fact\", \"then\": {\"call\": \"a\"}}, {\"@type\": \"Fact\", \"then\": {\"call\": \"b\"}}], \"rdf:rest\": {\"@id\": \"rdf:nil\"}}] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a list cell without a rest is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@graph\": [{\"@type\": \"Program\", \"jrl:statements\": {\"@id\": \"_:c1\"}}, {\"@id\": \"_:c1\", \"rdf:first\": {\"@type\": \"Fact\", \"then\": {\"call\": \"a\"}}}] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a list that does not end at rdf:nil is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@graph\": [{\"@type\": \"Program\", \"jrl:statements\": {\"@id\": \"_:c1\"}}, {\"@id\": \"_:c1\", \"rdf:first\": {\"@type\": \"Fact\", \"then\": {\"call\": \"a\"}}, \"rdf:rest\": {\"@id\": \"ex:end\"}}] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a list that revisits a cell is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@graph\": [{\"@type\": \"Program\", \"jrl:statements\": {\"@id\": \"_:c1\"}}, {\"@id\": \"_:c1\", \"rdf:first\": {\"@type\": \"Fact\", \"then\": {\"call\": \"a\"}}, \"rdf:rest\": {\"@id\": \"_:c2\"}}, {\"@id\": \"_:c2\", \"rdf:first\": {\"@type\": \"Fact\", \"then\": {\"call\": \"b\"}}, \"rdf:rest\": {\"@id\": \"_:c1\"}}] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Program in a named graph only is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@id\": \"ex:g\", \"@graph\": [{\"@type\": \"Program\", \"statements\": [{\"@type\": \"Fact\", \"then\": {\"call\": \"a\"}}]}] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a statement without a type is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"then\": {\"call\": \"a\", \"args\": []}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Rule without then is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Query without then is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Fact without then is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\"}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Query without a premise is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"then\": {\"call\": \"answer\", \"args\": [\"x\"]}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a RestrictedRule without a premise is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"RestrictedRule\", \"then\": {\"call\": \"a\", \"args\": []}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a BackwardRule without a premise is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"BackwardRule\", \"then\": {\"call\": \"a\", \"args\": []}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Contradiction without a premise is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Contradiction\"}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: an empty and is no premise", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"and\": [], \"then\": {\"call\": \"a\", \"args\": []}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Fact with and is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"and\": [{\"call\": \"true\", \"args\": []}], \"then\": {\"call\": \"a\", \"args\": []}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Tabled declaration without call is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Tabled\", \"arity\": 2}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Tabled declaration without arity is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Tabled\", \"call\": \"path\"}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Tabled arity that is not an integer is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Tabled\", \"call\": \"path\", \"arity\": 2.5}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Tabled arity given as a string is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Tabled\", \"call\": \"path\", \"arity\": \"2\"}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a Tabled declaration with then is rejected", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Tabled\", \"call\": \"path\", \"arity\": 2, \"then\": {\"call\": \"a\", \"args\": []}}", "] }"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: a required program is missing", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind client.jrl"),
  file("client.jrl", ["{\"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\"}], \"@id\": \"ex:client\", \"@type\": \"Program\", \"jrl:requires\": {\"@id\": \"ex:policy\"}, \"statements\": []}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])

conformance("JRL: two programs with the required IRI are ambiguous", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind client.jrl a.jrl b.jrl"),
  file("client.jrl", ["{\"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\"}], \"@id\": \"ex:client\", \"@type\": \"Program\", \"jrl:requires\": {\"@id\": \"ex:policy\"}, \"statements\": []}"]),
  file("a.jrl", ["{\"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\"}], \"@id\": \"ex:policy\", \"@type\": \"Program\", \"statements\": []}"]),
  file("b.jrl", ["{\"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\"}], \"@id\": \"ex:policy\", \"@type\": \"Program\", \"statements\": []}"]),
  exit(1),
  stderr(prefix("eyemind:")),
  stdout([]),
])
