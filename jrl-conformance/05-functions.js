// JRL-SPEC Controls, primitives and RDF functions.

conformance("JRL: or succeeds by either branch", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"or\", \"args\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 1]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 2]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(1))", "jrl_result(answer(2))"]),
])

conformance("JRL: or takes a list of goals as a conjunction", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"or\", \"args\": [{\"list\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 1]}, {\"call\": \"gt\", \"args\": [{\"@id\": \"var:x\"}, 5]}]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 9]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(9))"]),
])

conformance("JRL: once keeps the first answer", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"once\", \"args\": [{\"call\": \"or\", \"args\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 1]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 2]}]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(1))"]),
])

conformance("JRL: not of a call", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"not\", \"args\": [{\"call\": \"rdf\", \"args\": [{\"@id\": \"ex:c\"}, {\"@id\": \"ex:p\"}, {\"@id\": \"var:_\"}, \"default_graph\"]}]}], \"then\": {\"call\": \"answer\", \"args\": [\"c_has_no_p\"]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('c_has_no_p'))"]),
])

conformance("JRL: findall keeps repeats in order of the goal", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"or\", \"args\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 2]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 2]}]}, {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer([2, 2]))"]),
])

conformance("JRL: findall of no match is the empty list", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"fail\", \"args\": []}, {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer([]))"]),
])

conformance("JRL: is evaluates add, sub, mul and max", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"max\", \"args\": [{\"call\": \"sub\", \"args\": [10, {\"call\": \"mul\", \"args\": [2, 3]}]}, {\"call\": \"add\", \"args\": [1, 1]}]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(4))"]),
])

conformance("JRL: comparisons decide numbers", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"lt\", \"args\": [1, 2]}, {\"call\": \"le\", \"args\": [2, 2]}, {\"call\": \"gt\", \"args\": [3, 2]}, {\"call\": \"ge\", \"args\": [3, 3]}, {\"call\": \"eq\", \"args\": [2, 2]}, {\"call\": \"ne\", \"args\": [1, 2]}], \"then\": {\"call\": \"answer\", \"args\": [\"compared\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('compared'))"]),
])

conformance("JRL: atom_concat joins atoms", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"atom_concat\", \"args\": [\"json\", \"ld\", {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('jsonld'))"]),
])

conformance("JRL: atom_length counts characters", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"atom_length\", \"args\": [\"Ἀριστοτέλης\", {\"@id\": \"var:n\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(11))"]),
])

conformance("JRL: regex_match tests an atom", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"regex_match\", \"args\": [\"^a.c$\", \"abc\"]}], \"then\": {\"call\": \"answer\", \"args\": [\"matched\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('matched'))"]),
])

conformance("JRL: rdf_sub subtracts decimals exactly", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sub\", \"args\": [{\"@value\": \"1.0\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"0.9\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('0.1', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("JRL: rdf_mul multiplies decimals exactly", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_mul\", \"args\": [{\"@value\": \"1.1\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"1.1\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('1.21', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("JRL: rdf_div of integers is a decimal", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_div\", \"args\": [1, 8, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('0.125', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("JRL: rdf_add of an integer and a decimal is a decimal", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [1, {\"@value\": \"0.5\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('1.5', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("JRL: rdf_equal compares values across datatypes", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_equal\", \"args\": [1, {\"@value\": \"1.0\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('true'))"]),
])

conformance("JRL: rdf_order orders values", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_order\", \"args\": [{\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 3, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('<'))"]),
])

conformance("JRL: rdf_count counts items with repeats", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_count\", \"args\": [{\"list\": [1, 1, 2]}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(3))"]),
])

conformance("JRL: rdf_count_distinct counts distinct terms", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_count_distinct\", \"args\": [{\"list\": [1, 1, 2]}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(2))"]),
])

conformance("JRL: rdf_sum adds a list", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sum\", \"args\": [{\"list\": [1, 2, {\"@value\": \"0.5\", \"@type\": \"xsd:decimal\"}]}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('3.5', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("JRL: rdf_sum of the empty list is zero", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sum\", \"args\": [{\"list\": []}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(0))"]),
])

conformance("JRL: rdf_min and rdf_max select in RDF order", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_min\", \"args\": [{\"list\": [3, 1, 2]}, {\"@id\": \"var:lo\"}]}, {\"call\": \"rdf_max\", \"args\": [{\"list\": [3, 1, 2]}, {\"@id\": \"var:hi\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:lo\"}, {\"@id\": \"var:hi\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(1, 3))"]),
])

conformance("JRL: rdf_min of the empty list has no answer", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_min\", \"args\": [{\"list\": []}, {\"@id\": \"var:x\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("JRL: a collection over a pattern counts each distinct triple once", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:o\"}, {\"@graph\": {\"@id\": \"ex:a\", \"v\": {\"@id\": \"var:o\"}}}, {\"@id\": \"var:all\"}]}, {\"call\": \"rdf_count\", \"args\": [{\"@id\": \"var:all\"}, {\"@id\": \"var:n\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"xsd\": \"http://www.w3.org/2001/XMLSchema#\", \"v\": {\"@id\": \"ex:v\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"v\": [3, 4, 4, true, \"x\", {\"@value\": \"chat\", \"@language\": \"fr\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 1.5]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(7))"]),
])
