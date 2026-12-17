// LS-SPEC 20. Loading Logic Script Files. Compilation: the order of goals and of rule documents.

conformance("JSON-LD: a collection follows the order of the statement list", [
  spec("LS-SPEC.20"),
  args("--to eyemind program.jsonld"),
  file("program.jsonld", ["{ \"@context\": \"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Fact\", \"then\": {\"call\": \"n\", \"args\": [3]}},", "{\"@type\": \"Fact\", \"then\": {\"call\": \"n\", \"args\": [1]}},", "{\"@type\": \"Fact\", \"then\": {\"call\": \"n\", \"args\": [2]}},", "{\"@type\": \"Query\", \"and\": [{\"call\": \"findall\", \"args\": [{\"@id\": \"var:x\"}, {\"call\": \"n\", \"args\": [{\"@id\": \"var:x\"}]}, {\"@id\": \"var:all\"}]}], \"then\": {\"call\": \"answer\", \"args\": [{\"@id\": \"var:all\"}]}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "ls_result(answer([3, 1, 2]))"]),
])

conformance("JSON-LD: two rule documents form one program in input order", [
  spec("LS-SPEC.20"),
  args("--to eyemind program.jsonld second.jsonld data.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Rule\", \"if\": {\"@id\": \"var:x\", \"p\": \"var:y\"}, \"then\": {\"@id\": \"var:x\", \"r\": \"var:y\"}}", "] }"]),
  file("data.jsonld", ["{\"@context\": {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}}, \"@graph\": [{\"@id\": \"ex:a\", \"p\": \"ex:b\"}, {\"@id\": \"ex:b\", \"p\": \"ex:c\"}]}"]),
  file("second.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\", {\"ex\": \"http://example.org/\", \"p\": {\"@id\": \"ex:p\", \"@type\": \"@id\"}, \"q\": {\"@id\": \"ex:q\", \"@type\": \"@id\"}, \"r\": {\"@id\": \"ex:r\", \"@type\": \"@id\"}}], \"@type\": \"Program\", \"statements\": [", "{\"@type\": \"Query\", \"if\": {\"@id\": \"var:x\", \"r\": \"var:y\"}, \"then\": {\"@id\": \"var:y\", \"q\": \"var:x\"}}", "] }"]),
  stdout(["// Answers: each instance of a query() that holds.", "result_rdf(iri('http://example.org/b'), iri('http://example.org/q'), iri('http://example.org/a'), 'default_graph')", "result_rdf(iri('http://example.org/c'), iri('http://example.org/q'), iri('http://example.org/b'), 'default_graph')"]),
])

conformance("JSON-LD: a guarded restricted witness cannot be certified", [
  spec("LS-SPEC.20"),
  args("--proof program.jsonld"),
  file("program.jsonld", ["{ \"@context\": [\"https://eyereasoner.github.io/eyemind/logic-script.jsonld\",{\"ex\":\"http://example.org/\",\"p\":{\"@id\":\"ex:p\",\"@type\":\"@id\"},\"says\":{\"@id\":\"ex:says\",\"@type\":\"@id\"},\"likes\":{\"@id\":\"ex:likes\",\"@type\":\"@id\"}}], \"@type\": \"Program\", \"statements\": [","{\"@type\":\"Fact\",\"then\":{\"@id\":\"ex:person\",\"p\":\"ex:license\"}},","{\"@type\":\"RestrictedRule\",\"if\":{\"@id\":\"var:x\",\"p\":\"ex:license\"},\"then\":{\"@id\":\"var:x\",\"ex:card\":{\"@id\":\"_:card\"}}}","] }"]),
  exit(1),
  stderr(prefix("eyemind: cannot certify this result")),
  stdout([]),
])

conformance('several Logic Script files form one program, numbered in order', [
  spec('LS-SPEC.20'),
  args('--to eyemind --proof a.jsonld b.jsonld'),
  file('a.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  file('b.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance('files are loaded in command-line order, not by name', [
  spec('LS-SPEC.20, LS-SPEC.3.5, LS-SPEC.8.2'),
  args('--to eyemind b.jsonld a.jsonld'),
  file('a.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}}',
    ']}',
  ]),
  file('b.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "w", "args": [{"@id": "var:X"}, {"@id": "var:V"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "w(1, skolem(1, 'V', [1]))",
  ]),
])

conformance('several files are numbered as one program in input order', [
  spec('LS-SPEC.20, LS-SPEC.3.5, README.command-line'),
  args('--to eyemind -p a.jsonld b.jsonld'),
  file('a.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  file('b.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance('JSON-LD: variables whose names differ only by the prefix V_ are two variables', [
  spec('LS-SPEC.20'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1, 2]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:x"}, {"@id": "var:V_x"}]}], "then": {"call": "q", "args": [{"@id": "var:V_x"}, {"@id": "var:x"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(2, 1)',
  ]),
])
