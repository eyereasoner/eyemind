// JRL-SPEC Heads, statements, witnesses, named graphs and queries.

conformance("JRL: @type with a variable matches every type", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"@type\": \"var:c\"}, \"then\": {\"@id\": \"var:x\", \"ex:kind\": {\"@id\": \"var:c\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\"}, \"@graph\": [{\"@id\": \"ex:tom\", \"@type\": [\"ex:Cat\", \"ex:Pet\"]}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/rex'), iri('http://example.org/kind'), iri('http://example.org/Dog'), 'default_graph')", "result_rdf(iri('http://example.org/tom'), iri('http://example.org/kind'), iri('http://example.org/Cat'), 'default_graph')", "result_rdf(iri('http://example.org/tom'), iri('http://example.org/kind'), iri('http://example.org/Pet'), 'default_graph')"]),
])

conformance("JRL: @type with a constant selects members", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"@type\": \"ex:Cat\"}, \"then\": {\"@id\": \"var:x\", \"ex:cat\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\"}, \"@graph\": [{\"@id\": \"ex:tom\", \"@type\": [\"ex:Cat\", \"ex:Pet\"]}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/tom'), iri('http://example.org/cat'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: two types in one node object must both hold", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"@type\": [\"ex:Cat\", \"ex:Pet\"]}, \"then\": {\"@id\": \"var:x\", \"ex:both\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\"}, \"@graph\": [{\"@id\": \"ex:tom\", \"@type\": [\"ex:Cat\", \"ex:Pet\"]}, {\"@id\": \"ex:rex\", \"@type\": \"ex:Dog\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/tom'), iri('http://example.org/both'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')"]),
])

conformance("JRL: an @list pattern matches the cells of a list", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:a\", \"ex:p\": {\"@list\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}, {\"@id\": \"var:c\"}]}}, \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}, {\"@id\": \"var:c\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\", \"@container\": \"@list\"}}, \"@id\": \"ex:a\", \"p\": [\"ex:x\", \"ex:y\", \"ex:z\"]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(iri('http://example.org/x'), iri('http://example.org/y'), iri('http://example.org/z')))"]),
])

conformance("JRL: an @list pattern of another length does not match", [
  spec("JRL-SPEC.3.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:a\", \"ex:p\": {\"@list\": [{\"@id\": \"var:a\"}]}}, \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:a\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\", \"@container\": \"@list\"}}, \"@id\": \"ex:a\", \"p\": [\"ex:x\", \"ex:y\", \"ex:z\"]}"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("JRL: graph with an IRI matches only that graph", [
  spec("JRL-SPEC.3.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:g1\", \"graph\": {\"@id\": \"var:s\", \"p\": \"var:o\"}}, \"then\": {\"@id\": \"var:s\", \"q\": \"var:o\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": {\"@id\": \"ex:c\", \"p\": \"ex:d\"}}, {\"@id\": \"ex:g2\", \"@graph\": {\"@id\": \"ex:e\", \"p\": \"ex:f\"}}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JRL: a graph variable reports each named graph", [
  spec("JRL-SPEC.3.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:_\", \"p\": {\"@id\": \"var:_\"}}}, \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:g\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": {\"@id\": \"ex:c\", \"p\": \"ex:d\"}}, {\"@id\": \"ex:g2\", \"@graph\": {\"@id\": \"ex:e\", \"p\": \"ex:f\"}}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(iri('http://example.org/g1')))", "jrl_result(answer(iri('http://example.org/g2')))"]),
])

conformance("JRL: a head graph node writes into that graph", [
  spec("JRL-SPEC.3.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"p\": \"var:o\"}, \"then\": {\"@id\": \"ex:out\", \"graph\": {\"@id\": \"var:o\", \"q\": \"var:s\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), iri('http://example.org/out'))", "rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), iri('http://example.org/out'))"]),
])

conformance("JRL: several heads of one rule are derived together", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": [{\"@id\": \"var:x\", \"ex:r\": {\"@id\": \"var:y\"}}, {\"@id\": \"var:y\", \"ex:s\": {\"@id\": \"var:x\"}}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/b'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/r'), iri('http://example.org/c'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/s'), iri('http://example.org/a'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://example.org/s'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JRL: one witness is shared by the heads of a firing", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"ex:link\": {\"@id\": \"_:w\", \"ex:to\": {\"@id\": \"var:y\"}, \"ex:from\": {\"@id\": \"var:x\"}}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(skolem(3, 'W_1', [iri('http://example.org/a'), iri('http://example.org/b')]), iri('http://example.org/from'), iri('http://example.org/a'), 'default_graph')", "rdf(skolem(3, 'W_1', [iri('http://example.org/a'), iri('http://example.org/b')]), iri('http://example.org/to'), iri('http://example.org/b'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://example.org/link'), skolem(3, 'W_1', [iri('http://example.org/a'), iri('http://example.org/b')]), 'default_graph')", "rdf(skolem(3, 'W_1', [iri('http://example.org/b'), iri('http://example.org/c')]), iri('http://example.org/from'), iri('http://example.org/b'), 'default_graph')", "rdf(skolem(3, 'W_1', [iri('http://example.org/b'), iri('http://example.org/c')]), iri('http://example.org/to'), iri('http://example.org/c'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/link'), skolem(3, 'W_1', [iri('http://example.org/b'), iri('http://example.org/c')]), 'default_graph')"]),
])

conformance("JRL: rules feed each other until nothing follows", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"ex:t\": {\"@id\": \"var:y\"}}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:t\": {\"@id\": \"var:y\", \"ex:t\": {\"@id\": \"var:z\"}}}, \"then\": {\"@id\": \"var:x\", \"ex:t\": {\"@id\": \"var:z\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/t'), iri('http://example.org/b'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/t'), iri('http://example.org/c'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://example.org/t'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JRL: a query does not add facts", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"q\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"ex:leak\": true}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JRL: a query reports a triple and a logical term", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": [{\"@id\": \"var:x\", \"q\": \"var:y\"}, {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')", "jrl_result(answer(iri('http://example.org/a')))", "jrl_result(answer(iri('http://example.org/b')))"]),
])

conformance("JRL: a Fact with a variable holds for every value", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"same\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:x\"}]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"same\", \"args\": [3, {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:y\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(3))"]),
])

conformance("JRL: a backward rule head may stay nonground", [
  spec("JRL-SPEC.3.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"BackwardRule\", \"and\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 1]}], \"then\": {\"call\": \"pair\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"pair\", \"args\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(1, A))"]),
])

conformance("JRL: a RestrictedRule adds no witness when known values satisfy its heads", [
  spec("JRL-SPEC.2.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"call\": \"human\", \"args\": [\"jo\"]}, {\"call\": \"father\", \"args\": [\"jo\", \"bob\"]}, {\"call\": \"human\", \"args\": [\"ann\"]}]},", "{\"@type\": \"RestrictedRule\", \"and\": [{\"call\": \"human\", \"args\": [{\"@id\": \"var:x\"}]}], \"then\": [{\"call\": \"father\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:f\"}]}]}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "father('ann', skolem(4, 'V_f', ['ann']))"]),
])

conformance("JRL: Tabled rdf at arity four tables triple patterns", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Tabled\", \"call\": \"rdf\", \"arity\": 4},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JRL: a quad head with a literal subject from data is not produced", [
  spec("JRL-SPEC.4.1"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"ex:a\", \"v\": {\"@id\": \"var:o\"}}, \"then\": {\"@id\": \"var:o\", \"q\": \"ex:a\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("JRL: a call to rdf/4 as a goal matches any graph", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf\", \"args\": [{\"@id\": \"var:s\"}, {\"@id\": \"ex:p\"}, {\"@id\": \"var:o\"}, {\"@id\": \"var:g\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:s\"}, {\"@id\": \"var:g\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:g1\", \"@graph\": {\"@id\": \"ex:c\", \"p\": \"ex:d\"}}, {\"@id\": \"ex:g2\", \"@graph\": {\"@id\": \"ex:e\", \"p\": \"ex:f\"}}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(iri('http://example.org/a'), 'default_graph'))", "jrl_result(answer(iri('http://example.org/c'), iri('http://example.org/g1')))", "jrl_result(answer(iri('http://example.org/e'), iri('http://example.org/g2')))"]),
])

conformance("JRL: a rule template in a head states a rule", [
  spec("JRL-SPEC.3.5"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"ex:a\", \"p\": \"ex:b\"}, \"then\": {\"call\": \"implies\", \"args\": [{\"list\": [{\"call\": \"rdf\", \"args\": [{\"@id\": \"var:s\"}, {\"@id\": \"ex:p\"}, {\"@id\": \"var:o\"}, \"default_graph\"]}]}, {\"call\": \"rdf\", \"args\": [{\"@id\": \"var:o\"}, {\"@id\": \"ex:q\"}, {\"@id\": \"var:s\"}, \"default_graph\"]}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])
