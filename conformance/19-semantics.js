// LS-SPEC 19. Meaning of the Loaded Program. Datasets, term identity, opaque graph terms, merged inputs, solutions, negation, witnesses per frontier, eligibility, models, quoted triples and answers.

// 19.1 Documents and their datasets.
conformance("JSON-LD: expanded and compact files describe the same program", [
  spec("LS-SPEC.19.1"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{\"@type\": \"https://eyereasoner.github.io/eyemind/logic-script#Program\", \"https://eyereasoner.github.io/eyemind/logic-script#statements\": {\"@list\": [", "{\"@type\": \"https://eyereasoner.github.io/eyemind/logic-script#Rule\", \"https://eyereasoner.github.io/eyemind/logic-script#if\": {\"@graph\": {\"@id\": \"https://eyereasoner.github.io/eyemind/logic-script#var/x\", \"http://example.org/p\": {\"@id\": \"https://eyereasoner.github.io/eyemind/logic-script#var/y\"}}}, \"https://eyereasoner.github.io/eyemind/logic-script#then\": {\"@graph\": {\"@id\": \"https://eyereasoner.github.io/eyemind/logic-script#var/y\", \"http://example.org/q\": {\"@id\": \"https://eyereasoner.github.io/eyemind/logic-script#var/x\"}}}}", "]}}"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')"]),
])

// 19.2 Terms and interpretations.
conformance("JSON-LD: a pattern matches terms, not values", [
  spec("LS-SPEC.19.2"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"v\": 1}, \"then\": {\"@id\": \"var:x\", \"r\": \"ex:one\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\"}, \"@graph\": [{\"@id\": \"ex:m\", \"ex:v\": 1}, {\"@id\": \"ex:n\", \"ex:v\": {\"@value\": \"01\", \"@type\": \"xsd:integer\"}}, {\"@id\": \"ex:o\", \"ex:v\": {\"@value\": \"1.0\", \"@type\": \"xsd:decimal\"}}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/m'), iri('http://example.org/r'), iri('http://example.org/one'), 'default_graph')"]),
])

conformance("JSON-LD: the blank nodes of two inputs differ under one label", [
  spec("LS-SPEC.19.2"),
  args("--to eyemind program.jsonld a.jsonld b.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"ex:c\", \"q\": \"ex:d\"}, \"then\": {\"@id\": \"ex:both\", \"r\": \"var:x\"}}", "] }"]),
  file("a.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"_:b\", \"p\": \"ex:c\"}]}"]),
  file("b.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"_:b\", \"q\": \"ex:d\"}]}"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("JSON-LD: the default graph is not the union of the named graphs", [
  spec("LS-SPEC.19.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"@id\": \"ex:g\", \"graph\": {\"@id\": \"ex:a\", \"p\": \"ex:b\"}}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"r\": \"ex:default\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:g\", \"graph\": {\"@id\": \"var:x\", \"p\": \"var:y\"}}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:g\"}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/g'), 'default_graph')"]),
])

conformance("JSON-LD: graph terms are opaque to what their names denote", [
  spec("LS-SPEC.19.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:superman\", \"http://www.w3.org/2002/07/owl#sameAs\": {\"@id\": \"ex:clarkKent\"}}, {\"@id\": \"ex:lois\", \"ex:believes\": {\"quote\": {\"@id\": \"ex:superman\", \"ex:can\": {\"@id\": \"ex:fly\"}}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"ex:believes\": {\"quote\": {\"@id\": \"ex:clarkKent\", \"ex:can\": {\"@id\": \"ex:fly\"}}}}, \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:InTheKnow\"}}", "] }"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

// 19.3 Solutions.
conformance("JSON-LD: the order of premise patterns does not change the solutions", [
  spec("LS-SPEC.19.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": [{\"@id\": \"var:x\", \"p\": \"var:y\"}, {\"@id\": \"var:y\", \"p\": \"var:z\"}], \"then\": {\"@id\": \"var:x\", \"q\": \"var:z\"}},", "{\"@type\": \"Rule\", \"if\": [{\"@id\": \"var:y\", \"p\": \"var:z\"}, {\"@id\": \"var:x\", \"p\": \"var:y\"}], \"then\": {\"@id\": \"var:x\", \"r\": \"var:z\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": [\"ex:c\", \"ex:d\"]}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/c'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://example.org/q'), iri('http://example.org/d'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/c'), 'default_graph')", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/d'), 'default_graph')"]),
])

conformance("JSON-LD: negation holds when the model has no match", [
  spec("LS-SPEC.19.3"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"ex:hub\"}, \"then\": {\"@id\": \"var:x\", \"r\": \"ex:linked\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"q\": \"var:y\"}, \"and\": [{\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"var:x\", \"r\": \"ex:linked\"}}]}], \"then\": {\"@id\": \"var:x\", \"r\": \"ex:alone\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:hub\", \"q\": \"ex:x\"}, {\"@id\": \"ex:b\", \"q\": \"ex:y\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/linked'), 'default_graph')", "rdf(iri('http://example.org/b'), iri('http://example.org/r'), iri('http://example.org/alone'), 'default_graph')"]),
])

// 19.4 Statements as sentences.
conformance("JSON-LD: a rule makes one witness per frontier", [
  spec("LS-SPEC.19.4"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"r\": {\"q\": \"var:x\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": [\"ex:b\", \"ex:c\"]}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), skolem(3, 'W_1', [iri('http://example.org/a')]), 'default_graph')", "rdf(skolem(3, 'W_1', [iri('http://example.org/a')]), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')"]),
])

conformance("JSON-LD: an ineligible head instance is left out", [
  spec("LS-SPEC.19.4"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"v\": {\"@id\": \"var:l\"}}, \"then\": [{\"@id\": \"var:l\", \"r\": \"var:x\"}, {\"@id\": \"var:x\", \"r\": \"ex:valued\"}]}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\"}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:v\": \"text\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/valued'), 'default_graph')"]),
])

conformance("JSON-LD: a backward rule states what a forward rule states", [
  spec("LS-SPEC.19.4"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"q\": \"var:y\"}},", "{\"@type\": \"BackwardRule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:y\"}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"q\": \"var:y\"}, \"and\": [{\"@graph\": {\"@id\": \"var:x\", \"r\": \"var:y\"}}], \"then\": {\"@id\": \"var:y\", \"p\": \"var:x\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": [\"ex:b\", \"ex:c\"]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/p'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/p'), iri('http://example.org/a'), 'default_graph')"]),
])

conformance("JSON-LD: unquoting one graph term twice makes the same new node", [
  spec("LS-SPEC.19.4"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"_:a\", \"likes\": \"ex:pizza\"}}}, {\"@id\": \"ex:ann\", \"says\": {\"quote\": {\"@id\": \"_:b\", \"likes\": \"ex:pizza\"}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"says\": {\"@id\": \"var:claim\"}}, \"then\": {\"unquote\": \"var:claim\"}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(bnode('<Logic Script unquoted>', '04543e0584a5b0c78210d663bf9508268166b3b094cac969a379238823a7a6fb'), iri('http://example.org/likes'), iri('http://example.org/pizza'), 'default_graph')"]),
])

// 19.5 Models.
conformance("JSON-LD: the model does not depend on the order of the rules", [
  spec("LS-SPEC.19.5"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": [{\"@id\": \"var:x\", \"r\": \"var:y\"}, {\"@id\": \"var:y\", \"p\": \"var:z\"}], \"then\": {\"@id\": \"var:x\", \"r\": \"var:z\"}},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:bob\", \"p\": \"ex:carol\"}, {\"@id\": \"ex:alice\", \"p\": \"ex:bob\"}]}"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/alice'), iri('http://example.org/r'), iri('http://example.org/bob'), 'default_graph')", "rdf(iri('http://example.org/bob'), iri('http://example.org/r'), iri('http://example.org/carol'), 'default_graph')", "rdf(iri('http://example.org/alice'), iri('http://example.org/r'), iri('http://example.org/carol'), 'default_graph')"]),
])

conformance("JSON-LD: a quoted triple does not hold", [
  spec("LS-SPEC.19.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"says\": {\"quote\": {\"@id\": \"ex:amy\", \"likes\": \"ex:pizza\"}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:who\", \"likes\": \"ex:pizza\"}, \"then\": {\"@id\": \"var:who\", \"@type\": \"ex:PizzaLover\"}}", "] }"]),
  stdout(["// No conclusions: the program derives no facts."]),
])

conformance("JSON-LD: a rule makes a quoted claim hold by stating its triples", [
  spec("LS-SPEC.19.5"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"says\": {\"@id\": \"ex:says\", \"@type\": \"@id\"}, \"likes\": {\"@id\": \"ex:likes\", \"@type\": \"@id\"}, \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": [{\"@id\": \"ex:bob\", \"@type\": \"ex:Trusted\", \"says\": {\"quote\": {\"@id\": \"ex:amy\", \"likes\": \"ex:pizza\"}}}]},", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:s\", \"@type\": \"ex:Trusted\", \"says\": {\"quote\": {\"@id\": \"var:who\", \"likes\": \"var:food\"}}}, \"then\": {\"@id\": \"var:who\", \"likes\": \"var:food\"}}", "] }"]),
  stdout(["// Conclusions: the facts the program derives, in the order derived.", "rdf(iri('http://example.org/amy'), iri('http://example.org/likes'), iri('http://example.org/pizza'), 'default_graph')"]),
])

// 19.6 Answers and conclusions.
conformance("JSON-LD: the answers of two queries form their union", [
  spec("LS-SPEC.19.6"),
  args("--to eyemind program.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:y\"}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:y\", \"@reverse\": {\"p\": \"var:x\"}}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:y\"}},", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"q\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\", \"q\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/b'), 'default_graph')", "result_rdf(iri('http://example.org/a'), iri('http://example.org/r'), iri('http://example.org/c'), 'default_graph')"]),
])

conformance("JSON-LD: once and findall read a forward RDF value array in canonical order", [
  spec("LS-SPEC.19.1"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",{\"ex\":\"http://example.org/\",\"p\":{\"@id\":\"ex:p\",\"@type\":\"@id\"},\"says\":{\"@id\":\"ex:says\",\"@type\":\"@id\"},\"likes\":{\"@id\":\"ex:likes\",\"@type\":\"@id\"}}], \"@type\": \"Program\", \"statements\": [","{\"@type\":\"Fact\",\"then\":{\"@id\":\"ex:root\",\"p\":[\"ex:b\",\"ex:c\"]}},","{\"@type\":\"Query\",\"and\":[{\"call\":\"once\",\"args\":[{\"@graph\":{\"@id\":\"ex:root\",\"p\":\"var:x\"}}]}],\"then\":{\"call\":\"first\",\"args\":[{\"@id\":\"var:x\"}]}},","{\"@type\":\"Query\",\"and\":[{\"call\":\"findall\",\"args\":[{\"@id\":\"var:x\"},{\"@graph\":{\"@id\":\"ex:root\",\"p\":\"var:x\"}},{\"@id\":\"var:items\"}]}],\"then\":{\"call\":\"all\",\"args\":[{\"@id\":\"var:items\"}]}}","] }"]),
  stdout(["// Answers: each instance of a query() that holds.","ls_result(first(iri('http://example.org/b')))","ls_result(all([iri('http://example.org/b'), iri('http://example.org/c')]))"]),
])

conformance("JSON-LD: once and findall read a reversed RDF value array in canonical order", [
  spec("LS-SPEC.19.1"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",{\"ex\":\"http://example.org/\",\"p\":{\"@id\":\"ex:p\",\"@type\":\"@id\"},\"says\":{\"@id\":\"ex:says\",\"@type\":\"@id\"},\"likes\":{\"@id\":\"ex:likes\",\"@type\":\"@id\"}}], \"@type\": \"Program\", \"statements\": [","{\"@type\":\"Fact\",\"then\":{\"@id\":\"ex:root\",\"p\":[\"ex:c\",\"ex:b\"]}},","{\"@type\":\"Query\",\"and\":[{\"call\":\"once\",\"args\":[{\"@graph\":{\"@id\":\"ex:root\",\"p\":\"var:x\"}}]}],\"then\":{\"call\":\"first\",\"args\":[{\"@id\":\"var:x\"}]}},","{\"@type\":\"Query\",\"and\":[{\"call\":\"findall\",\"args\":[{\"@id\":\"var:x\"},{\"@graph\":{\"@id\":\"ex:root\",\"p\":\"var:x\"}},{\"@id\":\"var:items\"}]}],\"then\":{\"call\":\"all\",\"args\":[{\"@id\":\"var:items\"}]}}","] }"]),
  stdout(["// Answers: each instance of a query() that holds.","ls_result(first(iri('http://example.org/b')))","ls_result(all([iri('http://example.org/b'), iri('http://example.org/c')]))"]),
])

conformance('logical heads are stated in the order of their canonical texts', [
  spec('LS-SPEC.19.1, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": [{"call": "r", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
    'r(1)',
  ]),
])

conformance("JSON-LD: isomorphic quotes in separate facts join through one variable", [
  spec("LS-SPEC.19.2"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",{\"ex\":\"http://example.org/\",\"p\":{\"@id\":\"ex:p\",\"@type\":\"@id\"},\"says\":{\"@id\":\"ex:says\",\"@type\":\"@id\"},\"likes\":{\"@id\":\"ex:likes\",\"@type\":\"@id\"}}], \"@type\": \"Program\", \"statements\": [","{\"@type\":\"Fact\",\"then\":{\"@id\":\"ex:alice\",\"says\":{\"quote\":{\"@id\":\"_:a\",\"likes\":[\"ex:tea\",\"ex:toast\"]}}}},","{\"@type\":\"Fact\",\"then\":{\"@id\":\"ex:bob\",\"says\":{\"quote\":{\"@id\":\"_:b\",\"likes\":[\"ex:toast\",\"ex:tea\"]}}}},","{\"@type\":\"Query\",\"if\":[{\"@id\":\"ex:alice\",\"says\":\"var:claim\"},{\"@id\":\"ex:bob\",\"says\":\"var:claim\"}],\"then\":{\"call\":\"same_claim\",\"args\":[]}}","] }"]),
  stdout(["// Answers: each instance of a query() that holds.","ls_result('same_claim')"]),
])

conformance("JSON-LD: unquoting isomorphic quotes from separate facts shares their witness", [
  spec("LS-SPEC.19.4"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",{\"ex\":\"http://example.org/\",\"p\":{\"@id\":\"ex:p\",\"@type\":\"@id\"},\"says\":{\"@id\":\"ex:says\",\"@type\":\"@id\"},\"likes\":{\"@id\":\"ex:likes\",\"@type\":\"@id\"}}], \"@type\": \"Program\", \"statements\": [","{\"@type\":\"Fact\",\"then\":{\"@id\":\"ex:alice\",\"says\":{\"quote\":{\"@id\":\"_:a\",\"likes\":[\"ex:tea\",\"ex:toast\"]}}}},","{\"@type\":\"Fact\",\"then\":{\"@id\":\"ex:bob\",\"says\":{\"quote\":{\"@id\":\"_:b\",\"likes\":[\"ex:toast\",\"ex:tea\"]}}}},","{\"@type\":\"Rule\",\"if\":{\"@id\":\"var:who\",\"says\":\"var:claim\"},\"then\":{\"unquote\":\"var:claim\"}},","{\"@type\":\"Query\",\"and\":[{\"call\":\"findall_sorted\",\"args\":[{\"@id\":\"var:x\"},{\"@graph\":{\"@id\":\"var:x\",\"likes\":\"ex:tea\"}},{\"@id\":\"var:items\"}]},{\"call\":\"rdf_count\",\"args\":[{\"@id\":\"var:items\"},{\"@id\":\"var:count\"}]}],\"then\":{\"call\":\"tea_drinkers\",\"args\":[{\"@id\":\"var:count\"}]}}","] }"]),
  stdout(["// Answers: each instance of a query() that holds.","ls_result(tea_drinkers(1))"]),
])
