// JRL-SPEC Controls, primitives and RDF functions beyond the basics.

conformance("JRL: rdf_add of two integers is an integer", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [2, 3, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(5))"]),
])

conformance("JRL: rdf_add of an integer and a double is a double", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [1, {\"@value\": \"1.5E0\", \"@type\": \"xsd:double\"}, {\"@id\": \"var:r\"}]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:r\"}, {\"call\": \"literal\", \"args\": [{\"@id\": \"var:_\"}, {\"call\": \"datatype\", \"args\": [\"http://www.w3.org/2001/XMLSchema#double\"]}]}]}, {\"call\": \"rdf_equal\", \"args\": [{\"@id\": \"var:r\"}, {\"@value\": \"2.5E0\", \"@type\": \"xsd:double\"}, {\"@id\": \"var:t\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('true'))"]),
])

conformance("JRL: rdf_add of a decimal and a double is a double", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [{\"@value\": \"0.5\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"1.0E0\", \"@type\": \"xsd:double\"}, {\"@id\": \"var:r\"}]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:r\"}, {\"call\": \"literal\", \"args\": [{\"@id\": \"var:_\"}, {\"call\": \"datatype\", \"args\": [\"http://www.w3.org/2001/XMLSchema#double\"]}]}]}, {\"call\": \"rdf_equal\", \"args\": [{\"@id\": \"var:r\"}, {\"@value\": \"1.5E0\", \"@type\": \"xsd:double\"}, {\"@id\": \"var:t\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('true'))"]),
])

conformance("JRL: rdf_add to decimal zero writes 0.0", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [{\"@value\": \"-0.1\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"0.1\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('0.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("JRL: rdf_sub may give a negative decimal", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sub\", \"args\": [{\"@value\": \"1.0\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('-1.5', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("JRL: rdf_sub of two integers is an integer", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sub\", \"args\": [10, 4, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(6))"]),
])

conformance("JRL: rdf_mul of a decimal and an integer is exact", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_mul\", \"args\": [{\"@value\": \"0.1\", \"@type\": \"xsd:decimal\"}, 3, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('0.3', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("JRL: rdf_mul of two integers is an integer", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_mul\", \"args\": [6, 7, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(42))"]),
])

conformance("JRL: rdf_mul keeps every decimal digit", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_mul\", \"args\": [{\"@value\": \"1.5\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"1.5\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('2.25', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("JRL: rdf_div of a decimal by an integer is a decimal", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_div\", \"args\": [{\"@value\": \"1.0\", \"@type\": \"xsd:decimal\"}, 4, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('0.25', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("JRL: rdf_div of integers that divide evenly is still a decimal", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_div\", \"args\": [6, 3, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("JRL: rdf_div by integer zero has no answer", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_div\", \"args\": [1, 0, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("JRL: rdf_div by decimal zero has no answer", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_div\", \"args\": [{\"@value\": \"1.5\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"0.0\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("JRL: rdf_div of a double is a double", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_div\", \"args\": [{\"@value\": \"3.0E0\", \"@type\": \"xsd:double\"}, 2, {\"@id\": \"var:r\"}]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:r\"}, {\"call\": \"literal\", \"args\": [{\"@id\": \"var:_\"}, {\"call\": \"datatype\", \"args\": [\"http://www.w3.org/2001/XMLSchema#double\"]}]}]}, {\"call\": \"rdf_equal\", \"args\": [{\"@id\": \"var:r\"}, {\"@value\": \"1.5E0\", \"@type\": \"xsd:double\"}, {\"@id\": \"var:t\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('true'))"]),
])

conformance("JRL: rdf_add of an atom has no answer", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [\"a\", 1, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("JRL: rdf_add of a string literal has no answer", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_add\", \"args\": [{\"@value\": \"1\", \"@type\": \"String\"}, 1, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("JRL: rdf_equal of an integer and the equal decimal is true", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_equal\", \"args\": [1, {\"@value\": \"1.0\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('true'))"]),
])

conformance("JRL: rdf_equal of an integer and the equal double is true", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_equal\", \"args\": [2, {\"@value\": \"2.0E0\", \"@type\": \"xsd:double\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('true'))"]),
])

conformance("JRL: rdf_equal of different integers is false", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_equal\", \"args\": [1, 2, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('false'))"]),
])

conformance("JRL: rdf_equal of different strings is false", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_equal\", \"args\": [{\"@value\": \"a\", \"@type\": \"String\"}, {\"@value\": \"b\", \"@type\": \"String\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('false'))"]),
])

conformance("JRL: rdf_equal of equal strings is true", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_equal\", \"args\": [{\"@value\": \"a\", \"@type\": \"String\"}, {\"@value\": \"a\", \"@type\": \"String\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('true'))"]),
])

conformance("JRL: rdf_equal of equal dates is true", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_equal\", \"args\": [{\"@value\": \"2026-01-01\", \"@type\": \"xsd:date\"}, {\"@value\": \"2026-01-01\", \"@type\": \"xsd:date\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('true'))"]),
])

conformance("JRL: rdf_order orders strings by code point", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_order\", \"args\": [{\"@value\": \"apple\", \"@type\": \"String\"}, {\"@value\": \"banana\", \"@type\": \"String\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('<'))"]),
])

conformance("JRL: rdf_order of equal numbers of different types is =", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_order\", \"args\": [2, {\"@value\": \"2.0\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('='))"]),
])

conformance("JRL: rdf_order compares a double with an integer", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_order\", \"args\": [{\"@value\": \"1.0E1\", \"@type\": \"xsd:double\"}, 9, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('>'))"]),
])

conformance("JRL: rdf_order orders dates", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_order\", \"args\": [{\"@value\": \"2026-12-10\", \"@type\": \"xsd:date\"}, {\"@value\": \"2026-01-31\", \"@type\": \"xsd:date\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('>'))"]),
])

conformance("JRL: rdf_order orders negative values", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_order\", \"args\": [-3, {\"@value\": \"-2.5\", \"@type\": \"xsd:decimal\"}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('<'))"]),
])

conformance("JRL: rdf_count of the empty list is zero", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_count\", \"args\": [{\"list\": []}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(0))"]),
])

conformance("JRL: rdf_count_distinct counts equal integers once", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_count_distinct\", \"args\": [{\"list\": [1, 1, 2]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(2))"]),
])

conformance("JRL: rdf_count_distinct counts equal values of different terms twice", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_count_distinct\", \"args\": [{\"list\": [1, {\"@value\": \"1.0\", \"@type\": \"xsd:decimal\"}]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(2))"]),
])

conformance("JRL: rdf_count_distinct of the empty list is zero", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_count_distinct\", \"args\": [{\"list\": []}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(0))"]),
])

conformance("JRL: rdf_sum of an integer and a decimal is a decimal", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sum\", \"args\": [{\"list\": [1, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('3.5', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("JRL: rdf_sum of decimals is exact", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sum\", \"args\": [{\"list\": [{\"@value\": \"0.1\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"0.2\", \"@type\": \"xsd:decimal\"}, {\"@value\": \"0.3\", \"@type\": \"xsd:decimal\"}]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('0.6', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("JRL: rdf_sum with a double is a double", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sum\", \"args\": [{\"list\": [1, {\"@value\": \"0.5E0\", \"@type\": \"xsd:double\"}]}, {\"@id\": \"var:r\"}]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:r\"}, {\"call\": \"literal\", \"args\": [{\"@id\": \"var:_\"}, {\"call\": \"datatype\", \"args\": [\"http://www.w3.org/2001/XMLSchema#double\"]}]}]}, {\"call\": \"rdf_equal\", \"args\": [{\"@id\": \"var:r\"}, {\"@value\": \"1.5E0\", \"@type\": \"xsd:double\"}, {\"@id\": \"var:t\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('true'))"]),
])

conformance("JRL: rdf_sum of one item is that item", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_sum\", \"args\": [{\"list\": [5]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(5))"]),
])

conformance("JRL: rdf_min compares numbers of different types", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_min\", \"args\": [{\"list\": [3, {\"@value\": \"2.5\", \"@type\": \"xsd:decimal\"}, 10]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('2.5', datatype('http://www.w3.org/2001/XMLSchema#decimal'))))"]),
])

conformance("JRL: rdf_max of strings is the last in order", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_max\", \"args\": [{\"list\": [{\"@value\": \"pear\", \"@type\": \"String\"}, {\"@value\": \"apple\", \"@type\": \"String\"}, {\"@value\": \"fig\", \"@type\": \"String\"}]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('pear', datatype('http://www.w3.org/2001/XMLSchema#string'))))"]),
])

conformance("JRL: rdf_max of the empty list has no answer", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_max\", \"args\": [{\"list\": []}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("JRL: rdf_max of dates is the latest", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"rdf_max\", \"args\": [{\"list\": [{\"@value\": \"2026-01-31\", \"@type\": \"xsd:date\"}, {\"@value\": \"2026-12-10\", \"@type\": \"xsd:date\"}]}, {\"@id\": \"var:r\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:r\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(literal('2026-12-10', datatype('http://www.w3.org/2001/XMLSchema#date'))))"]),
])

conformance("JRL: RDF functions take operands matched by a pattern", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:height\": {\"@id\": \"var:h\"}}, \"and\": [{\"call\": \"rdf_mul\", \"args\": [{\"@id\": \"var:h\"}, 100, {\"@id\": \"var:cm\"}]}], \"then\": {\"@id\": \"var:x\", \"ex:cm\": {\"@id\": \"var:cm\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"ex:age\": 41, \"ex:height\": {\"@value\": \"1.70\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:bob\", \"ex:age\": 17, \"ex:height\": {\"@value\": \"1.85\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:cat\", \"ex:age\": 17}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/ann'), iri('http://example.org/cm'), literal('170.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')", "result_rdf(iri('http://example.org/bob'), iri('http://example.org/cm'), literal('185.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')"]),
])

conformance("JRL: rdf_order filters values matched by a pattern", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:age\": {\"@id\": \"var:a\"}}, \"and\": [{\"call\": \"rdf_order\", \"args\": [{\"@id\": \"var:a\"}, 18, \"<\"]}], \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Minor\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"ex:age\": 41, \"ex:height\": {\"@value\": \"1.70\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:bob\", \"ex:age\": 17, \"ex:height\": {\"@value\": \"1.85\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:cat\", \"ex:age\": 17}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/bob'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Minor'), 'default_graph')", "result_rdf(iri('http://example.org/cat'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Minor'), 'default_graph')"]),
])

conformance("JRL: a collection over records counts equal values once per record", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:a\"}, {\"@graph\": {\"@id\": \"var:_\", \"ex:age\": {\"@id\": \"var:a\"}}}, {\"@id\": \"var:l\"}]}, {\"call\": \"rdf_sum\", \"args\": [{\"@id\": \"var:l\"}, {\"@id\": \"var:s\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:s\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"ex:age\": 41, \"ex:height\": {\"@value\": \"1.70\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:bob\", \"ex:age\": 17, \"ex:height\": {\"@value\": \"1.85\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:cat\", \"ex:age\": 17}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(75))"]),
])

conformance("JRL: a collection of distinct values counts each value once", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:a\"}, {\"@graph\": {\"@id\": \"var:_\", \"ex:age\": {\"@id\": \"var:a\"}}}, {\"@id\": \"var:l\"}]}, {\"call\": \"rdf_count_distinct\", \"args\": [{\"@id\": \"var:l\"}, {\"@id\": \"var:n\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:ann\", \"ex:age\": 41, \"ex:height\": {\"@value\": \"1.70\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:bob\", \"ex:age\": 17, \"ex:height\": {\"@value\": \"1.85\", \"@type\": \"http://www.w3.org/2001/XMLSchema#decimal\"}}, {\"@id\": \"ex:cat\", \"ex:age\": 17}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(2))"]),
])

conformance("JRL: an aggregate per group joins a collection to an outer match", [
  spec("JRL-SPEC.4.3"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:o\", \"ex:line\": {}}, \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:a\"}, {\"@graph\": {\"@id\": \"var:o\", \"ex:line\": {\"ex:amount\": {\"@id\": \"var:a\"}}}}, {\"@id\": \"var:l\"}]}, {\"call\": \"rdf_sum\", \"args\": [{\"@id\": \"var:l\"}, {\"@id\": \"var:t\"}]}], \"then\": {\"@id\": \"var:o\", \"ex:total\": {\"@id\": \"var:t\"}}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:o1\", \"ex:line\": [{\"ex:amount\": 10}, {\"ex:amount\": 10}]}, {\"@id\": \"ex:o2\", \"ex:line\": [{\"ex:amount\": 5}]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/o1'), iri('http://example.org/total'), 20, 'default_graph')", "result_rdf(iri('http://example.org/o2'), iri('http://example.org/total'), 5, 'default_graph')"]),
])

conformance("JRL: findall_sorted keeps repeats in standard order", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall_sorted\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"or\", \"args\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 2]}, {\"call\": \"or\", \"args\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 1]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 2]}]}]}, {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer([1, 2, 2]))"]),
])

conformance("JRL: findall_sorted orders atoms before compounds", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall_sorted\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"or\", \"args\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"f\", \"args\": [1]}]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, \"a\"]}]}, {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(['a', f(1)]))"]),
])

conformance("JRL: findall collects a compound template", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"call\": \"pair\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"var:y\"}]}, {\"call\": \"or\", \"args\": [{\"list\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 1]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:y\"}, \"a\"]}]}, {\"list\": [{\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, 2]}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:y\"}, \"b\"]}]}]}, {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer([pair(1, 'a'), pair(2, 'b')]))"]),
])

conformance("JRL: or of two graph objects matches either", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"or\", \"args\": [{\"@graph\": {\"@id\": \"var:x\", \"ex:mail\": {\"@id\": \"var:_\"}}}, {\"@graph\": {\"@id\": \"var:x\", \"ex:phone\": {\"@id\": \"var:_\"}}}]}], \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Reachable\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:mail\": \"a@x\"}, {\"@id\": \"ex:b\", \"ex:phone\": \"123\"}, {\"@id\": \"ex:c\", \"ex:fax\": \"9\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/a'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Reachable'), 'default_graph')", "result_rdf(iri('http://example.org/b'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Reachable'), 'default_graph')"]),
])

conformance("JRL: once over a graph goal keeps one match", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"once\", \"args\": [{\"@graph\": {\"@id\": \"ex:a\", \"p\": \"var:y\"}}]}, {\"call\": \"is_ground\", \"args\": [{\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"answer\", \"args\": [\"one\"]}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": [\"ex:b\", \"ex:c\"]}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('one'))"]),
])

conformance("JRL: not of a graph with a bound variable tests that node", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:t\", \"@type\": \"ex:Task\"}, \"and\": [{\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"var:t\", \"ex:done\": true}}]}], \"then\": {\"@id\": \"var:t\", \"@type\": \"ex:Open\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"@type\": \"ex:Task\", \"ex:done\": true}, {\"@id\": \"ex:b\", \"@type\": \"ex:Task\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Open'), 'default_graph')"]),
])

conformance("JRL: not of a graph with a blank node is an existence test", [
  spec("JRL-SPEC.3.4"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"ex:name\": {\"@id\": \"var:_\"}}, \"and\": [{\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"_:parent\", \"ex:child\": {\"@id\": \"var:x\"}}}]}], \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Root\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:child\": {\"@id\": \"ex:b\"}}, {\"@id\": \"ex:c\", \"ex:name\": \"C\"}, {\"@id\": \"ex:b\", \"ex:name\": \"B\"}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/c'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Root'), 'default_graph')"]),
])

conformance("JRL: a nested negation needs both of its patterns", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl data.jsonld"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"or\", \"args\": [{\"@graph\": {\"@id\": \"var:x\", \"ex:inspected\": {}}}, {\"call\": \"unify\", \"args\": [{\"@id\": \"var:x\"}, {\"@id\": \"ex:c\"}]}]}, {\"call\": \"not\", \"args\": [{\"@graph\": {\"@id\": \"var:x\", \"ex:inspected\": {\"ex:result\": \"pass\"}}}]}], \"then\": {\"@id\": \"var:x\", \"@type\": \"ex:Unsafe\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"ex:inspected\": {\"ex:result\": \"pass\"}}, {\"@id\": \"ex:b\", \"ex:inspected\": {\"ex:result\": \"fail\"}}, {\"@id\": \"ex:c\", \"ex:inspected\": []}]}"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Unsafe'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Unsafe'), 'default_graph')"]),
])

conformance("JRL: is evaluates floordiv, mod and pow exactly", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:a\"}, {\"call\": \"floordiv\", \"args\": [17, 5]}]}, {\"call\": \"is\", \"args\": [{\"@id\": \"var:b\"}, {\"call\": \"mod\", \"args\": [-7, 3]}]}, {\"call\": \"is\", \"args\": [{\"@id\": \"var:c\"}, {\"call\": \"pow\", \"args\": [2, 70]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}, {\"@id\": \"var:c\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(3, 2, 1180591620717411303424))"]),
])

conformance("JRL: is evaluates gcd, abs and min", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:a\"}, {\"call\": \"gcd\", \"args\": [12, 18]}]}, {\"call\": \"is\", \"args\": [{\"@id\": \"var:b\"}, {\"call\": \"abs\", \"args\": [-4]}]}, {\"call\": \"is\", \"args\": [{\"@id\": \"var:c\"}, {\"call\": \"min\", \"args\": [3, 1, 2]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}, {\"@id\": \"var:c\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(6, 4, 1))"]),
])

conformance("JRL: a Float operand gives a binary64 result", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"mul\", \"args\": [{\"@value\": \"0.5\", \"@type\": \"Float\"}, 3]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:x\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(1.5))"]),
])

conformance("JRL: eq compares an integer and a float by value", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"eq\", \"args\": [2, {\"@value\": \"2.0\", \"@type\": \"Float\"}]}], \"then\": {\"call\": \"answer\", \"args\": [\"yes\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('yes'))"]),
])

conformance("JRL: ne fails for equal values", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"ne\", \"args\": [3, 3]}], \"then\": {\"call\": \"answer\", \"args\": [\"no\"]}}", "] }"]),
  stdout(["// No answers: no query() instance holds."]),
])

conformance("JRL: compare orders terms in the standard order", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"compare\", \"args\": [{\"@id\": \"var:o1\"}, 1, \"a\"]}, {\"call\": \"compare\", \"args\": [{\"@id\": \"var:o2\"}, \"b\", \"a\"]}, {\"call\": \"compare\", \"args\": [{\"@id\": \"var:o3\"}, {\"call\": \"f\", \"args\": [1]}, {\"call\": \"f\", \"args\": [1]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:o1\"}, {\"@id\": \"var:o2\"}, {\"@id\": \"var:o3\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('<', '>', '='))"]),
])

conformance("JRL: identical distinguishes an integer from a float", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"not\", \"args\": [{\"call\": \"identical\", \"args\": [1, {\"@value\": \"1.0\", \"@type\": \"Float\"}]}]}], \"then\": {\"call\": \"answer\", \"args\": [\"distinct\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('distinct'))"]),
])

conformance("JRL: not_unify succeeds when terms clash", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"not_unify\", \"args\": [{\"call\": \"f\", \"args\": [{\"@id\": \"var:x\"}, 1]}, {\"call\": \"f\", \"args\": [2, 2]}]}], \"then\": {\"call\": \"answer\", \"args\": [\"clash\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('clash'))"]),
])

conformance("JRL: type tests classify terms", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is_atom\", \"args\": [\"a\"]}, {\"call\": \"is_int\", \"args\": [3]}, {\"call\": \"is_float\", \"args\": [{\"@value\": \"1.0\", \"@type\": \"Float\"}]}, {\"call\": \"is_compound\", \"args\": [{\"call\": \"f\", \"args\": [1]}]}, {\"call\": \"is_compound\", \"args\": [{\"list\": [1]}]}, {\"call\": \"is_var\", \"args\": [{\"@id\": \"var:free\"}]}], \"then\": {\"call\": \"answer\", \"args\": [\"typed\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('typed'))"]),
])

conformance("JRL: an IRI term is a compound, not an atom", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"is_compound\", \"args\": [{\"@id\": \"ex:a\"}]}, {\"call\": \"not\", \"args\": [{\"call\": \"is_atom\", \"args\": [{\"@id\": \"ex:a\"}]}]}], \"then\": {\"call\": \"answer\", \"args\": [\"iri\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('iri'))"]),
])

conformance("JRL: functor and arg take a term apart", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"functor\", \"args\": [{\"call\": \"point\", \"args\": [3, 4]}, {\"@id\": \"var:n\"}, {\"@id\": \"var:a\"}]}, {\"call\": \"arg\", \"args\": [2, {\"call\": \"point\", \"args\": [3, 4]}, {\"@id\": \"var:y\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}, {\"@id\": \"var:a\"}, {\"@id\": \"var:y\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('point', 2, 4))"]),
])

conformance("JRL: univ builds a term from a list", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"univ\", \"args\": [{\"@id\": \"var:t\"}, {\"list\": [\"edge\", \"a\", \"b\"]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(edge('a', 'b')))"]),
])

conformance("JRL: atom_chars splits an atom", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"atom_chars\", \"args\": [\"abc\", {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(['a', 'b', 'c']))"]),
])

conformance("JRL: atom_codes gives code points", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"atom_codes\", \"args\": [\"AZ\", {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer([65, 90]))"]),
])

conformance("JRL: atom_upper and atom_lower change case", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"atom_upper\", \"args\": [\"Ann\", {\"@id\": \"var:u\"}]}, {\"call\": \"atom_lower\", \"args\": [\"Ann\", {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:u\"}, {\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('ANN', 'ann'))"]),
])

conformance("JRL: atom_concat splits an atom every way", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"list\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}]}, {\"call\": \"atom_concat\", \"args\": [{\"@id\": \"var:a\"}, {\"@id\": \"var:b\"}, \"ab\"]}, {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer([['', 'ab'], ['a', 'b'], ['ab', '']]))"]),
])

conformance("JRL: number_chars reads a number", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"number_chars\", \"args\": [{\"@id\": \"var:n\"}, {\"list\": [\"4\", \"2\"]}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:n\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer(42))"]),
])

conformance("JRL: term_text writes canonical text", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"term_text\", \"args\": [{\"call\": \"f\", \"args\": [\"A b\", 1, {\"list\": []}]}, {\"@id\": \"var:t\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:t\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('f(\\'A b\\', 1, [])'))"]),
])

conformance("JRL: regex_find gives each match", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:g\"}, {\"call\": \"regex_find\", \"args\": [\"[0-9]+\", \"a1b22c333\", {\"@id\": \"var:g\"}]}, {\"@id\": \"var:l\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:l\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer([['1'], ['22'], ['333']]))"]),
])

conformance("JRL: regex_replace replaces every match", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"regex_replace\", \"args\": [\"[aeiou]\", \"banana\", \"_\", {\"@id\": \"var:u\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:u\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('b_n_n_'))"]),
])

conformance("JRL: a String argument is not an atom", [
  spec("JRL-SPEC.4.2"),
  args("--to eyemind program.jrl"),
  file("program.jrl", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}, \"v\": {\"@id\": \"ex:v\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"and\": [{\"call\": \"not\", \"args\": [{\"call\": \"is_atom\", \"args\": [{\"@value\": \"x\", \"@type\": \"String\"}]}]}, {\"call\": \"not\", \"args\": [{\"call\": \"identical\", \"args\": [{\"@value\": \"x\", \"@type\": \"String\"}, \"x\"]}]}], \"then\": {\"call\": \"answer\", \"args\": [\"distinct\"]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "jrl_result(answer('distinct'))"]),
])
