// JRL-SPEC Evaluation: forward rounds, stratified negation, eligibility, witnesses, queries and conclusions.

conformance("JRL: a forward rule closes a relation transitively", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:y\"}},", "{\"@type\": \"Rule\", \"if\": [{\"@id\": \"var:x\", \"r\": \"var:y\"}, {\"@id\": \"var:y\", \"r\": \"var:z\"}], \"then\": {\"@id\": \"var:x\", \"r\": \"var:z\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/b'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/r'), iri('http://example.org/c'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://example.org/r'), iri('http://example.org/d'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/c'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/r'), iri('http://example.org/d'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JRL: a fact derived twice is one conclusion", [
  spec("JRL-SPEC.7"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"ex:a\", \"r\": \"ex:z\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:y\", \"@reverse\": {\"p\": \"var:x\"}}, \"then\": {\"@id\": \"ex:a\", \"r\": \"ex:z\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/z'), 'default_graph')"]),
])

conformance("JRL: a rule that derives a given triple adds no conclusion", [
  spec("JRL-SPEC.7"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"p\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("JRL: a program without rules or queries has no conclusions", [
  spec("JRL-SPEC.7"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"@id\": \"ex:z\", \"p\": \"ex:a\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("JRL: a negation waits for the rules of the relation it tests", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"@type\": \"ex:Target\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"and\": [{\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"var:x\", \"@type\": \"ex:Target\"}}]}], \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Root\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Target'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Target'), 'default_graph')", "rdf(iri('http://example.org/d'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Target'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Root'), 'default_graph')"]),
])

conformance("JRL: a negation stated before the rules it depends on still waits", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"and\": [{\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"var:x\", \"@type\": \"ex:Target\"}}]}], \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Root\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"@type\": \"ex:Target\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Target'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Target'), 'default_graph')", "rdf(iri('http://example.org/d'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Target'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Root'), 'default_graph')"]),
])

conformance("JRL: a query sees the facts of every rule", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"r\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/d'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JRL: rules never see the answers of a query", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"q\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:y\"}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"r\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"ex:seen\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JRL: queries do not see each other", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"q\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"ex:twice\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JRL: two queries that project the same triple report it once", [
  spec("JRL-SPEC.7"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:a\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"ex:a\", \"ex:ok\": true}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:y\", \"p\": \"ex:c\"}, \"then\": {\"@id\": \"ex:a\", \"ex:ok\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/ok'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: a query reports the union of its heads", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:a\", \"p\": \"var:y\"}, \"then\": [{\"@id\": \"ex:a\", \"q\": \"var:y\"}, {\"@id\": \"var:y\", \"q\": \"ex:a\"}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')"]),
])

conformance("JRL: a query head whose subject is a literal is skipped, its other heads kept", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:name\": {\"@id\": \"var:n\"}}, \"then\": [{\"@id\": \"var:n\", \"ex:of\": {\"@id\": \"var:x\"}}, {\"@id\": \"var:x\", \"ex:label\": {\"@id\": \"var:n\"}}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:name\": \"Ann\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/label'), literal('Ann', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')"]),
])

conformance("JRL: a forward head whose subject is a literal is not derived", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:name\": {\"@id\": \"var:n\"}}, \"then\": [{\"@id\": \"var:n\", \"ex:of\": {\"@id\": \"var:x\"}}, {\"@id\": \"var:x\", \"ex:label\": {\"@id\": \"var:n\"}}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:name\": \"Ann\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/label'), literal('Ann', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')"]),
])

conformance("JRL: a head with a literal predicate is not derived", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:rel\": {\"@id\": \"var:k\"}}, \"then\": {\"@id\": \"var:x\", \"var:k\": {\"@id\": \"ex:b\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:rel\": \"knows\"}]}"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("JRL: a head whose graph is a literal is not derived", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:in\": {\"@id\": \"var:g\"}}, \"then\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:x\", \"q\": \"ex:b\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:in\": \"box\"}]}"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("JRL: a literal object is eligible", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:name\": {\"@id\": \"var:n\"}}, \"then\": {\"@id\": \"var:x\", \"ex:label\": {\"@id\": \"var:n\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:name\": \"Ann\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/label'), literal('Ann', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')"]),
])

conformance("JRL: a blank node subject from data is eligible", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:name\": \"Ann\"}, \"and\": [{\"call\": \"rdf\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"ex:name\"}, {\"@id\": \"var:_\"}, \"default_graph\"]}], \"then\": {\"call\": \"answer\", \"args\": [\"found\"]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"ex:name\": \"Ann\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('found'))"]),
])

conformance("JRL: when one head of a witness group is ineligible none is derived", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:name\": {\"@id\": \"var:n\"}}, \"then\": [{\"@id\": \"_:w\", \"ex:for\": {\"@id\": \"var:x\"}}, {\"@id\": \"var:n\", \"ex:card\": {\"@id\": \"_:w\"}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:code\": {\"@id\": \"var:n\"}}, \"then\": [{\"@id\": \"_:w\", \"ex:for\": {\"@id\": \"var:x\"}}, {\"@id\": \"var:n\", \"ex:card\": {\"@id\": \"_:w\"}}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:name\": \"Ann\", \"ex:code\": {\"@id\": \"ex:c1\"}}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(skolem(4, 'W_1', [iri('http://example.org/a'), iri('http://example.org/c1')]), iri('http://example.org/for'), iri('http://example.org/a'), 'default_graph')", "rdf(iri('http://example.org/c1'), iri('http://example.org/card'), skolem(4, 'W_1', [iri('http://example.org/a'), iri('http://example.org/c1')]), 'default_graph')"]),
])

conformance("JRL: a witness is not reused across firings of different matches", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"ex:ticket\": {\"@id\": \"_:t\"}}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall_sorted\", \"args\": [{\"@id\": \"var:t\"}, {\"@graph\": {\"@id\": \"var:_\", \"ex:ticket\": {\"@id\": \"var:t\"}}}, {\"@id\": \"var:ts\"}]}, {\"call\": \"rdf_count_distinct\", \"args\": [{\"@id\": \"var:ts\"}, {\"@id\": \"var:n\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:c\", \"p\": \"ex:b\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(2))"]),
])

conformance("JRL: witnesses take part in later matches", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"@type\": \"ex:Person\"}, \"then\": {\"@id\": \"var:x\", \"ex:parent\": {\"@id\": \"_:m\"}}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:parent\": {\"@id\": \"var:m\"}}, \"then\": {\"@id\": \"var:m\", \"@type\": \"ex:Parent\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"@type\": \"ex:Person\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/parent'), skolem(2, 'W_1', [iri('http://example.org/a')]), 'default_graph')", "rdf(skolem(2, 'W_1', [iri('http://example.org/a')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Parent'), 'default_graph')"]),
])

conformance("JRL: a free variable in a forward triple head is a witness", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"@type\": \"ex:Person\"}, \"then\": [{\"@id\": \"var:x\", \"ex:account\": {\"@id\": \"var:acc\"}}, {\"@id\": \"var:acc\", \"@type\": \"ex:Account\"}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"@type\": \"ex:Person\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/account'), skolem(2, 'V_acc', [iri('http://example.org/a')]), 'default_graph')", "rdf(skolem(2, 'V_acc', [iri('http://example.org/a')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Account'), 'default_graph')"]),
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

conformance("JRL: a BackwardRule with a triple head answers a query", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"BackwardRule\", \"if\": {\"@id\": \"var:x\", \"p\": {\"@id\": \"var:y\", \"p\": \"var:z\"}}, \"then\": {\"@id\": \"var:x\", \"ex:two\": {\"@id\": \"var:z\"}}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:a\", \"ex:two\": {\"@id\": \"var:z\"}}, \"then\": {\"@id\": \"ex:a\", \"q\": \"var:z\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JRL: a BackwardRule triple head is not a conclusion", [
  spec("JRL-SPEC.7"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"BackwardRule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("JRL: a forward rule can use a backward relation", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"BackwardRule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"call\": \"linked\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"and\": [{\"call\": \"linked\", \"args\": [{\"@id\": \"var:y\"}, {\"@id\": \"var:_\"}]}], \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: a tabled backward relation handles left recursion", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Tabled\", \"call\": \"reach\", \"arity\": 2},", "{\"@type\": \"BackwardRule\", \"and\": [{\"call\": \"reach\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}, {\"@graph\": {\"@id\": \"var:y\", \"p\": \"var:z\"}}], \"then\": {\"call\": \"reach\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:z\"}]}},", "{\"@type\": \"BackwardRule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"call\": \"reach\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"reach\", \"args\": [{\"@id\": \"ex:a\"}, {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:y\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:a\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(iri('http://example.org/a')))", "jrl_result(answer(iri('http://example.org/b')))", "jrl_result(answer(iri('http://example.org/c')))"]),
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

conformance("JRL: a forward rule with a logical head and a triple premise", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"call\": \"edge\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "edge(iri('http://example.org/a'), iri('http://example.org/b'))", "edge(iri('http://example.org/b'), iri('http://example.org/c'))", "edge(iri('http://example.org/c'), iri('http://example.org/d'))"]),
])

conformance("JRL: a forward rule with a triple head and a logical premise", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"call\": \"edge\", \"args\": [{\"@id\": \"ex:a\"}, {\"@id\": \"ex:b\"}]}]},", "{\"@type\": \"Rule\", \"and\": [{\"call\": \"edge\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: a triple head with an atom object is not derived", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"call\": \"edge\", \"args\": [{\"@id\": \"ex:a\"}, \"b\"]}]},", "{\"@type\": \"Rule\", \"and\": [{\"call\": \"edge\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("JRL: a triple head with an integer object writes an xsd:integer", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"call\": \"size\", \"args\": [{\"@id\": \"ex:a\"}, 3]}]},", "{\"@type\": \"Rule\", \"and\": [{\"call\": \"size\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:n\"}]}], \"then\": {\"@id\": \"var:x\", \"ex:size\": {\"@id\": \"var:n\"}}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/size'), 3, 'default_graph')"]),
])

conformance("JRL: a forward rule derives arithmetic over data values", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:age\": {\"@id\": \"var:n\"}}, \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:m\"}, {\"call\": \"add\", \"args\": [{\"@id\": \"var:n\"}, 1]}]}], \"then\": {\"@id\": \"var:x\", \"ex:next\": {\"@id\": \"var:m\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:age\": 41}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/next'), 42, 'default_graph')"]),
])

conformance("JRL: rules join facts from data and from a Fact", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"@id\": \"ex:d\", \"p\": \"ex:e\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": {\"@id\": \"var:y\", \"p\": \"var:z\"}}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:z\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}, {\"@id\": \"ex:c\", \"p\": \"ex:d\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/c'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/r'), iri('http://example.org/d'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://example.org/r'), iri('http://example.org/e'), 'default_graph')"]),
])

conformance("JRL: a fact derived by a rule enables a negation-free rule later", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"@type\": \"ex:Person\"}, \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Agent\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"@type\": \"ex:Student\"}, \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Person\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"@type\": \"ex:Student\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Person'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Agent'), 'default_graph')"]),
])

conformance("JRL: a query with only goals and a triple head", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:n\"}, {\"call\": \"mul\", \"args\": [6, 7]}]}], \"then\": {\"@id\": \"ex:total\", \"ex:value\": {\"@id\": \"var:n\"}}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/total'), iri('http://example.org/value'), 42, 'default_graph')"]),
])

conformance("JRL: a query head can hold a nonground logical answer", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"pair\", \"args\": [1, {\"@id\": \"var:any\"}]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"pair\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(1, A))"]),
])

conformance("JRL: a Fact with an unbound variable answers any call", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"likes\", \"args\": [{\"@id\": \"var:who\"}, \"cake\"]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"likes\", \"args\": [\"ann\", \"cake\"]}, {\"call\": \"likes\", \"args\": [\"bob\", \"cake\"]}], \"then\": {\"call\": \"answer\", \"args\": [\"yes\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('yes'))"]),
])
