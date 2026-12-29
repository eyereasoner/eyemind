// LS-SPEC 6. Rule structure. Dependencies and stratification, inline rule templates, source rule inspection, chain stratification, and alternatives and cases.

// 6.1 Dependencies and stratification.
conformance('negation and collection wait for an enabled template to finish', [
  spec('LS-SPEC.6.1, LS-SPEC.6.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "item", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}], "then": {"call": "items", "args": [{"@id": "var:L"}]}},',
    '  {"@type": "Rule", "and": [{"call": "not", "args": [{"call": "item", "args": ["a"]}]}], "then": {"call": "missing", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "enabled", "args": ["yes"]}], "then": {"call": "implies", "args": [{"call": "seed", "args": [{"@id": "var:X"}]}, {"call": "item", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": ["true"], "then": {"call": "enabled", "args": ["yes"]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "enabled('yes')",
    "item('a')",
    "items(['a'])",
  ]),
])

conformance('a closed cycle through a forward template is rejected', [
  spec('LS-SPEC.6.1, LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "not", "args": [{"call": "p", "args": ["a"]}]}], "then": {"call": "implies", "args": ["true", {"call": "p", "args": ["a"]}]}}',
    ']}',
  ]),
  stdout([]),
  stderr(prefix('eyemind: unstratified negation or collection dependency')),
])

conformance('a closed cycle through a backward template is rejected', [
  spec('LS-SPEC.6.1, LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "p", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}], "then": {"call": "implied_by", "args": [{"call": "p", "args": ["a"]}, "true"]}}',
    ']}',
  ]),
  stdout([]),
  stderr(prefix('eyemind: unstratified negation or collection dependency')),
])

conformance('a forward rule with a variable body goal is rejected', [
  spec('LS-SPEC.6.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"call": "q", "args": ["a"]}]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:G"}]}, {"@id": "var:G"}], "then": {"call": "holds", "args": [{"@id": "var:G"}]}}',
    ']}',
  ]),
  stdout([]),
  stderr(prefix('eyemind: forward dependencies require statically named calls')),
])

conformance('a forward rule reaching a variable goal through a backward rule is rejected', [
  spec('LS-SPEC.6.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"call": "q", "args": ["a"]}]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": ["a"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:G"}]}, {"@id": "var:G"}], "then": {"call": "holds", "args": [{"@id": "var:G"}]}},',
    '  {"@type": "Rule", "and": [{"call": "holds", "args": [{"@id": "var:G"}]}], "then": {"call": "seen", "args": [{"@id": "var:G"}]}}',
    ']}',
  ]),
  stdout([]),
  stderr(prefix('eyemind: forward dependencies require statically named calls')),
])

conformance('a variable goal no forward rule reaches is allowed', [
  spec('LS-SPEC.6.1'),
  args('--to eyemind --goal "holds(G)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"call": "q", "args": ["a"]}]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"call": "r", "args": ["b"]}]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": ["a"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:G"}]}, {"@id": "var:G"}], "then": {"call": "holds", "args": [{"@id": "var:G"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "holds(q('a'))",
  ]),
])

conformance('negation through a cycle is unstratified', [
  spec('LS-SPEC.6.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "not", "args": ["q"]}], "then": {"call": "p"}},',
    '  {"@type": "Rule", "and": ["p"], "then": {"call": "q"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('collection through a cycle is unstratified', [
  spec('LS-SPEC.6.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "findall", "args": [{"@id": "var:Y"}, {"call": "p", "args": [{"@id": "var:Y"}]}, {"@id": "var:L"}]}], "then": {"call": "p", "args": [{"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a forward rule cannot reach a call of a variable', [
  spec('LS-SPEC.6.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "call", "args": [{"@id": "var:G"}]}], "then": {"call": "apply", "args": [{"@id": "var:G"}]}},',
    '  {"@type": "Rule", "and": [{"call": "apply", "args": [{"call": "p", "args": ["a"]}]}], "then": {"call": "q"}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a backward rule may call a variable goal when asked from outside', [
  spec('LS-SPEC.6.1'),
  args('--to eyemind program.jsonld --goal "apply(p(\'a\'))"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "call", "args": [{"@id": "var:G"}]}], "then": {"call": "apply", "args": [{"@id": "var:G"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "apply(p('a'))",
  ]),
])

conformance('negation runs after the closure it inspects', [
  spec('LS-SPEC.6.1, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "seed", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "blocked", "args": [{"@id": "var:X"}]}]}], "then": {"call": "clear", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "seed", "args": [{"@id": "var:X"}]}, {"call": "danger", "args": [{"@id": "var:X"}]}], "then": {"call": "blocked", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Fact", "then": {"call": "danger", "args": ["b"]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "blocked('b')",
    "clear('a')",
  ]),
])

conformance('strata compare whole terms, not just names', [
  spec('LS-SPEC.6.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "t", "args": ["a", "seed", "true"]}},',
    '  {"@type": "Rule", "and": [{"call": "t", "args": [{"@id": "var:X"}, "seed", "true"]}, {"call": "not", "args": [{"call": "t", "args": [{"@id": "var:X"}, "blocked", "true"]}]}], "then": {"call": "t", "args": [{"@id": "var:X"}, "allowed", "true"]}},',
    '  {"@type": "Rule", "and": [{"call": "t", "args": [{"@id": "var:X"}, "seed", "true"]}], "then": {"call": "t", "args": [{"@id": "var:X"}, "blocked", "true"]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "t('a', 'blocked', 'true')",
  ]),
])

conformance('an inactive nested generator cannot hide a collection dependency cycle', [
  spec('LS-SPEC.6.1, LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "enabled", "args": ["off"]}], "then": {"call": "implies", "args": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "p", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}, {"call": "implied_by", "args": [{"call": "p", "args": ["a"]}, "true"]}]}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('a positive forward cycle may sit below a negation', [
  spec('LS-SPEC.6.1, LS-SPEC.7.4'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "n", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "n", "args": [2]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "b", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "b", "args": [{"@id": "var:X"}]}], "then": {"call": "a", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "b", "args": [{"@id": "var:X"}]}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'b(1)',
    'c(2)',
  ]),
])

conformance('a negation cycle through backward rules is rejected', [
  spec('LS-SPEC.6.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "q", "args": [1]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "q", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "r", "args": [{"@id": "var:X"}]}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('a collection cycle through backward rules is rejected', [
  spec('LS-SPEC.6.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "findall", "args": [{"@id": "var:X"}, {"call": "item", "args": [{"@id": "var:X"}]}, {"@id": "var:L"}]}], "then": {"call": "items", "args": [{"@id": "var:L"}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "items", "args": [{"@id": "var:X"}]}], "then": {"call": "item", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([]),
])

conformance('relations of different arity do not form a negation cycle', [
  spec('LS-SPEC.6.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "n", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "n", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "p", "args": [{"@id": "var:X"}]}]}], "then": {"call": "p", "args": [{"@id": "var:X"}, {"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'p(1, 1)',
  ]),
])

conformance('a restricted rule runs after the other rules of its stratum', [
  spec('LS-SPEC.6.1, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "human", "args": ["jo"]}},',
    '  {"@type": "Fact", "then": {"call": "parent", "args": ["jo", "bob"]}},',
    '  {"@type": "RestrictedRule", "and": [{"call": "human", "args": [{"@id": "var:X"}]}], "then": [{"call": "father", "args": [{"@id": "var:X"}, {"@id": "var:F"}]}, {"call": "man", "args": [{"@id": "var:F"}]}]},',
    '  {"@type": "Rule", "and": [{"call": "parent", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "father", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Rule", "and": [{"call": "father", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "man", "args": [{"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "father('jo', 'bob')",
    "man('bob')",
  ]),
])

// 6.2 Inline rule templates.
conformance('an inline forward template has local universal variables and direct generator evidence', [
  spec('LS-SPEC.6.2, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "cat", "args": ["minka"]}},',
    '  {"@type": "Fact", "then": {"call": "dog", "args": ["charly"]}},',
    '  {"@type": "Rule", "and": [{"call": "cat", "args": [{"@id": "var:X"}]}], "then": {"call": "implies", "args": [{"call": "dog", "args": [{"@id": "var:Y"}]}, {"call": "test", "args": ["yes"]}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "test('yes')",
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    "step(test('yes'), clause(4), {X: 'minka', Y: 'charly'}, [cat('minka'), dog('charly')])",
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    "derived(test(A), [test('yes')])",
    "called(test('yes'), [test('yes')])",
  ]),
])

conformance('a backward template captures inverse names and keeps endpoints local', [
  spec('LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "inverse", "args": ["parent", "child"]}},',
    '  {"@type": "Fact", "then": {"call": "t", "args": ["alice", "parent", "bob"]}},',
    '  {"@type": "Rule", "and": [{"call": "inverse", "args": [{"@id": "var:P"}, {"@id": "var:Q"}]}], "then": {"call": "implied_by", "args": [{"call": "t", "args": [{"@id": "var:X"}, {"@id": "var:Q"}, {"@id": "var:Y"}]}, {"call": "t", "args": [{"@id": "var:Y"}, {"@id": "var:P"}, {"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "t", "args": [{"@id": "var:X"}, "child", {"@id": "var:Y"}]}], "then": {"call": "parent", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "parent('bob', 'alice')",
  ]),
])

conformance('template bodies heads and generators support conjunctions', [
  spec('LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["b"]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": ["a"]}},',
    '  {"@type": "Rule", "and": ["true"], "then": [{"call": "ready", "args": ["yes"]}, {"call": "implies", "args": [{"list": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}, {"list": [{"call": "r", "args": [{"@id": "var:X"}]}, {"call": "s", "args": [{"@id": "var:X"}]}]}]}, {"call": "implied_by", "args": [{"list": [{"call": "u", "args": [{"@id": "var:X"}]}, {"call": "v", "args": [{"@id": "var:X"}]}]}, {"list": [{"call": "r", "args": [{"@id": "var:X"}]}, {"call": "s", "args": [{"@id": "var:X"}]}]}]}]},',
    '  {"@type": "Query", "and": [{"call": "u", "args": [{"@id": "var:X"}]}, {"call": "v", "args": [{"@id": "var:X"}]}], "then": {"call": "and", "args": [{"call": "u", "args": [{"@id": "var:X"}]}, {"call": "v", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "and(u('a'), v('a'))",
  ]),
])

conformance('a variable shared only by sibling templates is local to each', [
  spec('LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": ["b"]}},',
    '  {"@type": "Rule", "and": ["true"], "then": [{"call": "implies", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "r", "args": [{"@id": "var:X"}]}]}, {"call": "implied_by", "args": [{"call": "s", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}]},',
    '  {"@type": "Query", "and": [{"call": "r", "args": [{"@id": "var:X"}]}, {"call": "s", "args": [{"@id": "var:Y"}]}], "then": {"call": "and", "args": [{"call": "r", "args": [{"@id": "var:X"}]}, {"call": "s", "args": [{"@id": "var:Y"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "and(r('a'), s('b'))",
  ]),
])

conformance('an inactive generator supplies neither forward nor backward conclusions', [
  spec('LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "enabled", "args": ["yes"]}], "then": [{"call": "implies", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}, {"call": "implied_by", "args": [{"call": "r", "args": [{"@id": "var:X"}]}, {"call": "p", "args": [{"@id": "var:X"}]}]}]},',
    '  {"@type": "Query", "and": [{"call": "or", "args": [{"call": "q", "args": [{"@id": "var:X"}]}, {"call": "r", "args": [{"@id": "var:X"}]}]}], "then": {"call": "or", "args": [{"call": "q", "args": [{"@id": "var:X"}]}, {"call": "r", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no query() instance holds.',
  ]),
])

conformance('a variable call in a generated backward body is rejected', [
  spec('LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": ["true"], "then": {"call": "implied_by", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "call", "args": [{"@id": "var:G"}]}]}}',
    ']}',
  ]),
  stdout([]),
  stderr(prefix('eyemind: line 1: generated rule bodies require statically named calls')),
])

conformance('a rule value inside an ordinary body goal is rejected', [
  spec('LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"call": "box", "args": [{"call": "implies", "args": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "b", "args": [{"@id": "var:X"}]}]}]}]}], "then": {"call": "p", "args": [{"call": "box", "args": [{"call": "implies", "args": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "b", "args": [{"@id": "var:X"}]}]}]}]}}',
    ']}',
  ]),
  stdout([]),
  stderr(prefix('eyemind: line 2: ')),
])

conformance('a rule value as the template of findall is rejected', [
  spec('LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Query", "and": [{"call": "findall", "args": [{"call": "implies", "args": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "b", "args": [{"@id": "var:X"}]}]}, {"call": "p", "args": [{"@id": "var:Y"}]}, {"@id": "var:L"}]}], "then": {"call": "findall", "args": [{"call": "implies", "args": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "b", "args": [{"@id": "var:X"}]}]}, {"call": "p", "args": [{"@id": "var:Y"}]}, {"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([]),
  stderr(prefix('eyemind: line 2: ')),
])

conformance('a source program cannot state the reserved enabling predicate', [
  spec('LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "activated", "args": [2, {"list": []}]}}',
    ']}',
  ]),
  stdout([]),
  stderr(prefix('eyemind: line 1: activated/2 is reserved')),
])

conformance('pure template constructors have the same guarded behavior', [
  spec('LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Rule", "and": ["true"], "then": [{"call": "forward", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}, {"call": "backward", "args": [{"call": "r", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}]},',
    '  {"@type": "Query", "and": [{"call": "r", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "r('a')",
  ]),
])

conformance('a backward outer rule cannot generate a forward template', [
  spec('LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": ["enabled"], "then": {"call": "implies", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('a backward outer rule cannot generate a backward template', [
  spec('LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": ["enabled"], "then": {"call": "implied_by", "args": [{"call": "q", "args": [{"@id": "var:X"}]}, {"call": "p", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('generated witnesses distinguish captures omitted from the head', [
  spec('LS-SPEC.6.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "implies", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "witness", "args": [{"@id": "var:Y"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "witness(skolem(4, 'Y', [['a']]))",
    "witness(skolem(4, 'Y', [['b']]))",
  ]),
])

conformance('a backward caller cannot bind a generator before its binding-sensitive test', [
  spec('LS-SPEC.6.2, LS-SPEC.7.5'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "seed", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "not_unify", "args": [{"@id": "var:X"}, "a"]}], "then": {"call": "implied_by", "args": [{"call": "q", "args": [{"@id": "var:X"}]}, {"call": "seed", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Query", "and": [{"call": "q", "args": ["b"]}], "then": {"call": "q", "args": ["b"]}}',
    ']}',
  ]),
  stdout([
    "// No answers: no query() instance holds.",
  ]),
])

conformance('inspected universal captures are fresh across uses of forward instances', [
  spec('LS-SPEC.6.2, LS-SPEC.6.3, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "implies", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}], "then": {"call": "implies", "args": ["true", {"call": "pair", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}]}},',
    '  {"@type": "Query", "and": [{"call": "pair", "args": [{"call": "p", "args": ["a"]}, {"call": "q", "args": ["a"]}]}], "then": {"call": "pair", "args": [{"call": "p", "args": ["a"]}, {"call": "q", "args": ["a"]}]}},',
    '  {"@type": "Query", "and": [{"call": "pair", "args": [{"call": "p", "args": ["b"]}, {"call": "q", "args": ["b"]}]}], "then": {"call": "pair", "args": [{"call": "p", "args": ["b"]}, {"call": "q", "args": ["b"]}]}},',
    '  {"@type": "Query", "and": [{"call": "pair", "args": [{"call": "p", "args": ["a"]}, {"call": "q", "args": ["b"]}]}], "then": {"call": "pair", "args": [{"call": "p", "args": ["a"]}, {"call": "q", "args": ["b"]}]}},',
    '  {"@type": "Query", "and": [{"call": "not", "args": [{"call": "pair", "args": [{"call": "p", "args": ["a"]}, {"call": "q", "args": ["b"]}]}]}], "then": {"call": "not", "args": [{"call": "pair", "args": [{"call": "p", "args": ["a"]}, {"call": "q", "args": ["b"]}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "pair(p('a'), q('a'))",
    "pair(p('b'), q('b'))",
    "not(pair(p('a'), q('b')))",
  ]),
])

conformance('inspected universal captures are fresh across uses of backward instances', [
  spec('LS-SPEC.6.2, LS-SPEC.6.3, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  stderr('empty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "implies", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}], "then": {"call": "implied_by", "args": [{"call": "pair", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}, "true"]}},',
    '  {"@type": "Query", "and": [{"call": "pair", "args": [{"call": "p", "args": ["a"]}, {"call": "q", "args": ["a"]}]}], "then": {"call": "pair", "args": [{"call": "p", "args": ["a"]}, {"call": "q", "args": ["a"]}]}},',
    '  {"@type": "Query", "and": [{"call": "pair", "args": [{"call": "p", "args": ["b"]}, {"call": "q", "args": ["b"]}]}], "then": {"call": "pair", "args": [{"call": "p", "args": ["b"]}, {"call": "q", "args": ["b"]}]}},',
    '  {"@type": "Query", "and": [{"call": "pair", "args": [{"call": "p", "args": ["a"]}, {"call": "q", "args": ["b"]}]}], "then": {"call": "pair", "args": [{"call": "p", "args": ["a"]}, {"call": "q", "args": ["b"]}]}},',
    '  {"@type": "Query", "and": [{"call": "not", "args": [{"call": "pair", "args": [{"call": "p", "args": ["a"]}, {"call": "q", "args": ["b"]}]}]}], "then": {"call": "not", "args": [{"call": "pair", "args": [{"call": "p", "args": ["a"]}, {"call": "q", "args": ["b"]}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "pair(p('a'), q('a'))",
    "pair(p('b'), q('b'))",
    "not(pair(p('a'), q('b')))",
  ]),
])

conformance('generator variables a template omits do not split its instances', [
  spec('LS-SPEC.6.2, LS-SPEC.7.5'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "k", "args": [1, "a"]}},',
    '  {"@type": "Fact", "then": {"call": "k", "args": [1, "b"]}},',
    '  {"@type": "Rule", "and": [{"call": "k", "args": [{"@id": "var:X"}, {"@id": "var:Z"}]}], "then": {"call": "implied_by", "args": [{"call": "v", "args": [{"@id": "var:X"}]}, "true"]}},',
    '  {"@type": "Query", "and": [{"call": "findall", "args": [{"@id": "var:Y"}, {"call": "v", "args": [{"@id": "var:Y"}]}, {"@id": "var:L"}]}], "then": {"call": "findall", "args": [{"@id": "var:Y"}, {"call": "v", "args": [{"@id": "var:Y"}]}, {"@id": "var:L"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'findall(A, v(A), [1])',
  ]),
])

conformance('a generator\'s witness takes the captures of its scope projection', [
  spec('LS-SPEC.6.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "k", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "k", "args": [{"@id": "var:X"}]}], "then": [{"call": "implies", "args": [{"call": "u", "args": [{"@id": "var:Z"}]}, {"call": "w", "args": [{"@id": "var:Z"}, {"@id": "var:X"}]}]}, {"call": "m", "args": [{"@id": "var:W"}]}]}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "m(skolem(2, 'W', [1]))",
  ]),
])

conformance('a derived forward rule\'s witness takes its capture list first', [
  spec('LS-SPEC.6.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "k", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "u", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "k", "args": [{"@id": "var:X"}]}], "then": {"call": "implies", "args": [{"list": [{"call": "u", "args": [{"@id": "var:Z"}]}, {"call": "lt", "args": [{"@id": "var:X"}, 5]}]}, {"call": "w", "args": [{"@id": "var:Z"}, {"@id": "var:Y"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "w('a', skolem(4, 'Y', [[1], 'a']))",
  ]),
])

conformance('an empty capture list is still an argument of a derived rule\'s witness', [
  spec('LS-SPEC.6.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "go"}},',
    '  {"@type": "Rule", "and": ["go"], "then": {"call": "implies", "args": ["go", {"call": "w", "args": [{"@id": "var:Y"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "w(skolem(3, 'Y', [[]]))",
  ]),
])

conformance('derived forward rule instances run in the order they were created', [
  spec('LS-SPEC.6.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "k", "args": [2]}},',
    '  {"@type": "Fact", "then": {"call": "k", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "go"}},',
    '  {"@type": "Rule", "and": [{"call": "k", "args": [{"@id": "var:X"}]}], "then": {"call": "implies", "args": ["go", {"call": "out", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'out(2)',
    'out(1)',
  ]),
])

conformance('captured variables are listed in order of first occurrence in the template', [
  spec('LS-SPEC.6.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "s", "args": [1, 2]}},',
    '  {"@type": "Fact", "then": {"call": "t", "args": [9]}},',
    '  {"@type": "Rule", "and": [{"call": "s", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "implies", "args": [{"list": [{"call": "t", "args": [{"@id": "var:Z"}]}, {"call": "gt", "args": [{"@id": "var:Y"}, {"@id": "var:X"}]}]}, {"call": "u", "args": [{"@id": "var:Z"}, {"@id": "var:W"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'u(9, skolem(4, \'W\', [[2, 1], 9]))',
  ]),
])

conformance('captured variables follow the template, not the generator', [
  spec('LS-SPEC.6.2, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "s", "args": [1, 2]}},',
    '  {"@type": "Fact", "then": {"call": "t", "args": [9]}},',
    '  {"@type": "Rule", "and": [{"call": "s", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "implies", "args": [{"call": "t", "args": [{"@id": "var:Z"}]}, {"call": "u", "args": [{"@id": "var:Y"}, {"@id": "var:X"}, {"@id": "var:Z"}, {"@id": "var:W"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'u(2, 1, 9, skolem(4, \'W\', [[2, 1], 2, 1, 9]))',
  ]),
])

conformance('a forward template answers through the listing of its appended rule', [
  spec('LS-SPEC.6.2, LS-SPEC.11.3, LS-SPEC.11.4'),
  args('--to eyemind --check-proof proof.js program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "cat", "args": ["minka"]}},',
    '  {"@type": "Fact", "then": {"call": "dog", "args": ["charly"]}},',
    '  {"@type": "Rule", "and": [{"call": "cat", "args": [{"@id": "var:X"}]}], "then": {"call": "implies", "args": [{"call": "dog", "args": [{"@id": "var:Y"}]}, {"call": "test", "args": ["yes"]}]}}',
    ']}',
  ]),
  file('proof.js', [
    "test('yes')",
    "step(test('yes'), clause(4), {X: 'minka', Y: 'charly'}, [cat('minka'), dog('charly')])",
    "derived(test(A), [test('yes')])",
    "called(test('yes'), [test('yes')])",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    "test('yes')",
    '',
    "// Proof check (LS-SPEC 11.2-11.6):",
    "// Questions: every claim is an answer, and every required answer is claimed.",
    "// Call tables: every consulted table matches its one-level expansion against the program.",
    "// Derived listings: every consulted listing is closed under the forward rules.",
    "// Replay: every required firing replays from no bindings; primitives, controls and",
    "// Skolem witnesses are checked at the bindings where they run.",
    "// Evidence: every recorded step, call table and listing is used by the check.",
    '',
    "verdict('checked')",
  ]),
])

conformance('a backward template answers through its instances', [
  spec('LS-SPEC.6.2, LS-SPEC.11.3'),
  args('--to eyemind --check-proof proof.js --goal "pet(Y)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "cat", "args": ["minka"]}},',
    '  {"@type": "Rule", "and": [{"call": "cat", "args": [{"@id": "var:X"}]}], "then": {"call": "implied_by", "args": [{"call": "pet", "args": [{"@id": "var:X"}]}, "true"]}}',
    ']}',
  ]),
  file('proof.js', [
    "pet('minka')",
    "called(pet(A), [pet('minka')])",
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    "pet('minka')",
    '',
    "// Proof check (LS-SPEC 11.2-11.6):",
    "// Questions: every claim is an answer, and every required answer is claimed.",
    "// Call tables: every consulted table matches its one-level expansion against the program.",
    "// Derived listings: every consulted listing is closed under the forward rules.",
    "// Replay: every required firing replays from no bindings; primitives, controls and",
    "// Skolem witnesses are checked at the bindings where they run.",
    "// Evidence: every recorded step, call table and listing is used by the check.",
    '',
    "verdict('checked')",
  ]),
])

conformance('a backward template whose instance is forged fails', [
  spec('LS-SPEC.6.2, LS-SPEC.11.3'),
  args('--check-proof proof.js --goal "pet(Y)" program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "cat", "args": ["minka"]}},',
    '  {"@type": "Rule", "and": [{"call": "cat", "args": [{"@id": "var:X"}]}], "then": {"call": "implied_by", "args": [{"call": "pet", "args": [{"@id": "var:X"}]}, "true"]}}',
    ']}',
  ]),
  file('proof.js', [
    "pet('tom')",
    "called(pet(A), [pet('tom')])",
  ]),
])

conformance('a generated rule that never fires is unused and keeps the number of its generator', [
  spec('LS-SPEC.6.2, README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "enabled", "args": ["x"]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "enabled", "args": [{"@id": "var:N"}]}], "then": [{"call": "implies", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "r", "args": [{"@id": "var:N"}, {"@id": "var:X"}]}]}, {"call": "implies", "args": [{"call": "missing", "args": [{"@id": "var:X"}]}, {"call": "s", "args": [{"@id": "var:X"}]}]}]}',
    ']}',
  ]),
  stdout([
    'unused(line(3), implies([enabled(N), missing(X)], s(X)))',
  ]),
])

conformance('anonymous variables of nested rules do not capture the generator', [
  spec('LS-SPEC.6.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:_"}]}], "then": {"call": "implied_by", "args": [{"call": "r", "args": [{"@id": "var:_"}]}, {"call": "q", "args": [{"@id": "var:_"}]}]}},',
    '  {"@type": "Query", "and": [{"call": "r", "args": ["z"]}], "then": {"call": "r", "args": ["z"]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "r('z')",
  ]),
])

// 6.3 Source rule inspection.
conformance('source rule inspection excludes its own inspecting rule', [
  spec('LS-SPEC.6.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "implies", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "test", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Query", "and": [{"call": "test", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "test", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'test(a(A), c(A))',
  ]),
])

conformance('backward rule inspection preserves a conjunction and shared variables', [
  spec('LS-SPEC.6.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "b", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "implied_by", "args": [{"@id": "var:H"}, {"@id": "var:B"}]}], "then": {"call": "inspected", "args": [{"@id": "var:H"}, {"@id": "var:B"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'inspected(c(A), and(a(A), b(A)))',
  ]),
])

conformance('a derived inspection pattern can be instantiated independently twice', [
  spec('LS-SPEC.6.3, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "implies", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "test", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Rule", "and": [{"call": "test", "args": [{"call": "a", "args": [{"@id": "var:X"}]}, {"call": "c", "args": [{"@id": "var:X"}]}]}], "then": {"call": "seen", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "seen", "args": ["one"]}, {"call": "seen", "args": ["two"]}], "then": {"call": "and", "args": [{"call": "seen", "args": ["one"]}, {"call": "seen", "args": ["two"]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "and(seen('one'), seen('two'))",
  ]),
])

conformance('bound inspection values can supply an existential firing', [
  spec('LS-SPEC.6.3, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "implies", "args": [{"call": "a", "args": ["b"]}, {"@id": "var:Y"}]}], "then": {"call": "found", "args": [{"@id": "var:Y"}, {"@id": "var:W"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "found(c('b'), skolem(2, 'W', [c('b')]))",
  ]),
])

conformance('open inspection variables cannot share an existential witness', [
  spec('LS-SPEC.6.3, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "implies", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "found", "args": [{"@id": "var:X"}, {"@id": "var:Y"}, {"@id": "var:W"}]}}',
    ']}',
  ]),
  exit(1),
  stderr(prefix('eyemind: bind inspected rule variables before deriving existential witnesses')),
  stdout([]),
])

conformance('derived rule instances are not in the inspection catalogue', [
  spec('LS-SPEC.6.3, LS-SPEC.8.6'),
  args('--to eyemind --goal "implied_by(H, B)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "k", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "k", "args": [{"@id": "var:X"}]}], "then": {"call": "implied_by", "args": [{"call": "v", "args": [{"@id": "var:X"}]}, "true"]}}',
    ']}',
  ]),
  stdout([
    '// No answers: no instance of a goal holds.',
  ]),
])

conformance('inspection evidence cites the source rule without solving its premise', [
  spec('LS-SPEC.6.3, LS-SPEC.10.2, LS-SPEC.11.4'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "a", "args": ["b"]}},',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "implies", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "test", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Query", "and": [{"call": "test", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "test", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'test(a(A), c(A))',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(test(a(B), c(B)), clause(3), {X: a(B), Y: c(B)}, [implies(a(B), c(B))])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(test(C, D), [test(a(B), c(B))])',
    'called(test(A, B), [test(a(C), c(C))])',
  ]),
])

conformance('inspecting a backward rule gives a derived pattern', [
  spec('LS-SPEC.6.3, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": [{"call": "s", "args": [{"@id": "var:X"}]}], "then": {"call": "r", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "implied_by", "args": [{"@id": "var:H"}, {"@id": "var:B"}]}], "then": {"call": "rule", "args": [{"@id": "var:H"}, {"@id": "var:B"}]}},',
    '  {"@type": "Query", "and": [{"call": "rule", "args": [{"@id": "var:H"}, {"@id": "var:B"}]}], "then": {"call": "rule", "args": [{"@id": "var:H"}, {"@id": "var:B"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'rule(r(A), s(A))',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(rule(r(B), s(B)), clause(2), {H: r(B), B: s(B)}, [implied_by(r(B), s(B))])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(rule(C, D), [rule(r(B), s(B))])',
    'called(rule(A, B), [rule(r(C), s(C))])',
  ]),
])

conformance('a source rule an inspection cites is used', [
  spec('LS-SPEC.6.3, README.unused-clauses'),
  args('--unused program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "a", "args": [{"@id": "var:X"}]}], "then": {"call": "c", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "implies", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "implies", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  stdout([
]),
])

// 6.4 Chain stratification.
conformance('a program whose negation cycle every chain breaks is chain-stratified', [
  spec('LS-SPEC.6.4'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "participant", {"@id": "var:P"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "teacher", {"@id": "var:P"}]}, {"call": "not", "args": [{"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}]}], "then": {"call": "rdf", "args": [{"@id": "var:C"}, "examiner", {"@id": "var:P"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:Q"}, "spo", {"@id": "var:R"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:R"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:P"}, {"@id": "var:Y"}]}], "then": {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:Q"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "participant"]}]},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "spo"]}]},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "type"]}]}',
    ']}',
  ]),
  stdout([
    '// No conclusions: the program derives no facts.',
  ]),
])

conformance('a test, a relation fixed before any rule fires, counts as a primitive in chains', [
  spec('LS-SPEC.6.4'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "rdf", "args": ["c1", "participant", "ann"]}},',
    '  {"@type": "Fact", "then": {"call": "rdf", "args": ["c1", "teacher", "ann"]}},',
    '  {"@type": "Fact", "then": {"call": "rdf", "args": ["c1", "teacher", "tim"]}},',
    '  {"@type": "Fact", "then": {"call": "name", "args": ["ann"]}},',
    '  {"@type": "Fact", "then": {"call": "name", "args": ["tim"]}},',
    '  {"@type": "Fact", "then": {"call": "name", "args": ["c1"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "or", "args": [{"call": "name", "args": [{"@id": "var:X"}]}, {"call": "unify", "args": [{"@id": "var:X"}, "Student"]}]}], "then": {"call": "term", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "participant", {"@id": "var:P"}]}, {"call": "term", "args": [{"@id": "var:P"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "teacher", {"@id": "var:P"}]}, {"call": "not", "args": [{"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}]}, {"call": "term", "args": [{"@id": "var:C"}]}], "then": {"call": "rdf", "args": [{"@id": "var:C"}, "examiner", {"@id": "var:P"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:Q"}, "spo", {"@id": "var:R"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:R"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:P"}, {"@id": "var:Y"}]}], "then": {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:Q"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "participant"]}]},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "spo"]}]},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "type"]}]}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "rdf('ann', 'type', 'Student')",
    "rdf('c1', 'examiner', 'tim')",
  ]),
])

conformance('a relation that rests on a derived fact is no test: its rule with or is not chain-stratified', [
  spec('LS-SPEC.6.4'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "name", "args": ["ann"]}},',
    '  {"@type": "Fact", "then": {"call": "name", "args": ["tim"]}},',
    '  {"@type": "Fact", "then": {"call": "name", "args": ["c1"]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "or", "args": [{"call": "name", "args": [{"@id": "var:X"}]}, {"call": "rdf", "args": [{"@id": "var:X"}, "type", "Student"]}]}], "then": {"call": "term", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "participant", {"@id": "var:P"}]}, {"call": "term", "args": [{"@id": "var:P"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "teacher", {"@id": "var:P"}]}, {"call": "not", "args": [{"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}]}, {"call": "term", "args": [{"@id": "var:C"}]}], "then": {"call": "rdf", "args": [{"@id": "var:C"}, "examiner", {"@id": "var:P"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:Q"}, "spo", {"@id": "var:R"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:R"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:P"}, {"@id": "var:Y"}]}], "then": {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:Q"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "participant"]}]},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "spo"]}]},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "type"]}]}',
    ']}',
  ]),
  stdout([]),
])

conformance('without the contradiction on participant, a chain makes the negation fail', [
  spec('LS-SPEC.6.4'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "participant", {"@id": "var:P"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "teacher", {"@id": "var:P"}]}, {"call": "not", "args": [{"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}]}], "then": {"call": "rdf", "args": [{"@id": "var:C"}, "examiner", {"@id": "var:P"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:Q"}, "spo", {"@id": "var:R"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:R"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:P"}, {"@id": "var:Y"}]}], "then": {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:Q"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "spo"]}]},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "type"]}]}',
    ']}',
  ]),
  stdout([]),
])

conformance('without the contradiction on spo, a chain makes the negation fail', [
  spec('LS-SPEC.6.4'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "participant", {"@id": "var:P"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "teacher", {"@id": "var:P"}]}, {"call": "not", "args": [{"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}]}], "then": {"call": "rdf", "args": [{"@id": "var:C"}, "examiner", {"@id": "var:P"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:Q"}, "spo", {"@id": "var:R"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:R"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:P"}, {"@id": "var:Y"}]}], "then": {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:Q"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "participant"]}]},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "type"]}]}',
    ']}',
  ]),
  stdout([]),
])

conformance('without the contradiction on type, a chain makes the negation fail', [
  spec('LS-SPEC.6.4'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "participant", {"@id": "var:P"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "teacher", {"@id": "var:P"}]}, {"call": "not", "args": [{"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}]}], "then": {"call": "rdf", "args": [{"@id": "var:C"}, "examiner", {"@id": "var:P"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:Q"}, "spo", {"@id": "var:R"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:R"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:P"}, {"@id": "var:Y"}]}], "then": {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:Q"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "participant"]}]},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "spo"]}]}',
    ']}',
  ]),
  stdout([]),
])

conformance('chain strata run a higher rank only when every lower rank adds nothing', [
  spec('LS-SPEC.6.4, LS-SPEC.8.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "rdf", "args": ["c1", "participant", "ann"]}},',
    '  {"@type": "Fact", "then": {"call": "rdf", "args": ["c1", "teacher", "ann"]}},',
    '  {"@type": "Fact", "then": {"call": "rdf", "args": ["c1", "teacher", "tim"]}},',
    '  {"@type": "Fact", "then": {"call": "rdf", "args": ["teacher", "spo", "staff"]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "participant", {"@id": "var:P"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "teacher", {"@id": "var:P"}]}, {"call": "not", "args": [{"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}]}], "then": {"call": "rdf", "args": [{"@id": "var:C"}, "examiner", {"@id": "var:P"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:Q"}, "spo", {"@id": "var:R"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:R"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:P"}, {"@id": "var:Y"}]}], "then": {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:Q"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "participant"]}]},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "spo"]}]},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "type"]}]}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "rdf('ann', 'type', 'Student')",
    "rdf('c1', 'staff', 'ann')",
    "rdf('c1', 'staff', 'tim')",
    "rdf('c1', 'examiner', 'tim')",
  ]),
])

conformance('a contradiction a chain-stratified program relies on still halts it', [
  spec('LS-SPEC.6.4, LS-SPEC.8.5'),
  args('--to eyemind program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "rdf", "args": ["c1", "participant", "ann"]}},',
    '  {"@type": "Fact", "then": {"call": "rdf", "args": ["c1", "teacher", "ann"]}},',
    '  {"@type": "Fact", "then": {"call": "rdf", "args": ["c1", "teacher", "tim"]}},',
    '  {"@type": "Fact", "then": {"call": "rdf", "args": ["teacher", "spo", "staff"]}},',
    '  {"@type": "Fact", "then": {"call": "rdf", "args": ["examiner", "spo", "participant"]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "participant", {"@id": "var:P"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:C"}, "teacher", {"@id": "var:P"}]}, {"call": "not", "args": [{"call": "rdf", "args": [{"@id": "var:P"}, "type", "Student"]}]}], "then": {"call": "rdf", "args": [{"@id": "var:C"}, "examiner", {"@id": "var:P"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:Q"}, "spo", {"@id": "var:R"}]}], "then": {"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:R"}]}},',
    '  {"@type": "Rule", "and": [{"call": "rdf", "args": [{"@id": "var:P"}, "spo", {"@id": "var:Q"}]}, {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:P"}, {"@id": "var:Y"}]}], "then": {"call": "rdf", "args": [{"@id": "var:X"}, {"@id": "var:Q"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "participant"]}]},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "spo"]}]},',
    '  {"@type": "Contradiction", "and": [{"call": "rdf", "args": ["examiner", "spo", "type"]}]}',
    ']}',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "rdf('ann', 'type', 'Student')",
    "rdf('c1', 'staff', 'ann')",
    "rdf('c1', 'staff', 'tim')",
    "'false'",
  ]),
])

// 6.5 Alternatives and cases.
conformance('what each alternative gives is certain, and no alternative is', [
  spec('LS-SPEC.6.5'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "green", "args": [{"@id": "var:X"}]}], "then": {"call": "inspect", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "blue", "args": [{"@id": "var:X"}]}], "then": {"call": "inspect", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "certain", "args": [{"call": "inspect", "args": [{"@id": "var:X"}]}]}], "then": {"call": "certain", "args": [{"call": "inspect", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Query", "and": [{"call": "certain", "args": [{"call": "green", "args": [{"@id": "var:X"}]}]}], "then": {"call": "certain", "args": [{"call": "green", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "certain(inspect('a'))",
  ]),
])

conformance('two independent alternatives are split together', [
  spec('LS-SPEC.6.5'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "matte", "args": [{"@id": "var:X"}]}, {"call": "glossy", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "matte", "args": [{"@id": "var:X"}]}], "then": {"call": "inspect", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "glossy", "args": [{"@id": "var:X"}]}], "then": {"call": "inspect", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "blue", "args": [{"@id": "var:X"}]}, {"call": "matte", "args": [{"@id": "var:X"}]}], "then": {"call": "inspect", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "blue", "args": [{"@id": "var:X"}]}, {"call": "glossy", "args": [{"@id": "var:X"}]}], "then": {"call": "inspect", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "certain", "args": [{"call": "inspect", "args": [{"@id": "var:X"}]}]}], "then": {"call": "certain", "args": [{"call": "inspect", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "certain(inspect('a'))",
  ]),
])

conformance('a case without a rule leaves the question open', [
  spec('LS-SPEC.6.5'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "green", "args": [{"@id": "var:X"}]}], "then": {"call": "inspect", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "certain", "args": [{"call": "inspect", "args": [{"@id": "var:X"}]}]}], "then": {"call": "certain", "args": [{"call": "inspect", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Query", "and": [{"call": "open_case", "args": [{"call": "inspect", "args": [{"@id": "var:X"}]}, {"@id": "var:C"}]}], "then": {"call": "open_case", "args": [{"call": "inspect", "args": [{"@id": "var:X"}]}, {"@id": "var:C"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "open_case(inspect('a'), [blue('a'), never(green('a')), never(inspect('a'))])",
  ]),
])

conformance('a denial excludes an alternative through a rule', [
  spec('LS-SPEC.6.5'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "green", "args": [{"@id": "var:X"}]}], "then": {"call": "bright", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Fact", "then": {"call": "never", "args": [{"call": "bright", "args": ["a"]}]}},',
    '  {"@type": "Query", "and": [{"call": "certain", "args": [{"call": "blue", "args": [{"@id": "var:X"}]}]}], "then": {"call": "certain", "args": [{"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Query", "and": [{"call": "certain", "args": [{"call": "never", "args": [{"call": "green", "args": [{"@id": "var:X"}]}]}]}], "then": {"call": "certain", "args": [{"call": "never", "args": [{"call": "green", "args": [{"@id": "var:X"}]}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "certain(blue('a'))",
    "certain(never(green('a')))",
  ]),
])

conformance('three alternatives and a denied one', [
  spec('LS-SPEC.6.5'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "or", "args": [{"call": "p", "args": ["a"]}, {"call": "q", "args": ["a"]}, {"call": "never", "args": [{"call": "r", "args": ["a"]}]}]}},',
    '  {"@type": "Fact", "then": {"call": "r", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "q", "args": [{"@id": "var:X"}]}], "then": {"call": "s", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "certain", "args": [{"call": "s", "args": [{"@id": "var:X"}]}]}], "then": {"call": "certain", "args": [{"call": "s", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "certain(s('a'))",
  ]),
])

conformance('a contradiction rule excludes a case', [
  spec('LS-SPEC.6.5, LS-SPEC.8.5'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Fact", "then": {"call": "wet", "args": ["a"]}},',
    '  {"@type": "Contradiction", "and": [{"call": "blue", "args": [{"@id": "var:X"}]}, {"call": "wet", "args": [{"@id": "var:X"}]}]},',
    '  {"@type": "Query", "and": [{"call": "certain", "args": [{"call": "green", "args": [{"@id": "var:X"}]}]}], "then": {"call": "certain", "args": [{"call": "green", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "certain(green('a'))",
  ]),
])

conformance('alternatives that are all denied halt the run', [
  spec('LS-SPEC.6.5, LS-SPEC.8.5'),
  args('--to eyemind program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "never", "args": [{"call": "green", "args": ["a"]}]}},',
    '  {"@type": "Fact", "then": {"call": "never", "args": [{"call": "blue", "args": ["a"]}]}},',
    '  {"@type": "Fact", "then": {"call": "or", "args": [{"call": "green", "args": ["a"]}, {"call": "blue", "args": ["a"]}]}},',
    '  {"@type": "Query", "and": [{"call": "certain", "args": [{"call": "green", "args": [{"@id": "var:X"}]}]}], "then": {"call": "certain", "args": [{"call": "green", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "'false'",
  ]),
])

conformance('an atom and its denial halt the run', [
  spec('LS-SPEC.6.5, LS-SPEC.8.5'),
  args('--to eyemind program.jsonld'),
  exit(65),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": ["a"]}},',
    '  {"@type": "Fact", "then": {"call": "never", "args": [{"call": "p", "args": ["a"]}]}}',
    ']}',
  ]),
  stdout([
    "// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.",
    "'false'",
  ]),
])

conformance('absence is not denial', [
  spec('LS-SPEC.6.5, LS-SPEC.4.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "certain", "args": [{"call": "green", "args": [{"@id": "var:X"}]}]}]}], "then": {"call": "unsure", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "unsure", "args": [{"@id": "var:X"}]}], "then": {"call": "unsure", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "certain", "args": [{"call": "never", "args": [{"call": "green", "args": [{"@id": "var:X"}]}]}]}], "then": {"call": "certain", "args": [{"call": "never", "args": [{"call": "green", "args": [{"@id": "var:X"}]}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "unsure('a')",
  ]),
])

conformance('a denied premise gives an alternative', [
  spec('LS-SPEC.6.5'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}, {"call": "never", "args": [{"call": "old", "args": [{"@id": "var:X"}]}]}], "then": {"call": "new", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "old", "args": [{"@id": "var:X"}]}], "then": {"call": "sold", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Rule", "and": [{"call": "new", "args": [{"@id": "var:X"}]}], "then": {"call": "sold", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "certain", "args": [{"call": "sold", "args": [{"@id": "var:X"}]}]}], "then": {"call": "certain", "args": [{"call": "sold", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "certain(sold('a'))",
  ]),
])

conformance('what holds of a relation no case decides is certain', [
  spec('LS-SPEC.6.5'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Query", "and": [{"call": "certain", "args": [{"call": "car", "args": [{"@id": "var:X"}]}]}], "then": {"call": "certain", "args": [{"call": "car", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Query", "and": [{"call": "open_case", "args": [{"call": "car", "args": [{"@id": "var:X"}]}, {"@id": "var:C"}]}], "then": {"call": "open_case", "args": [{"call": "car", "args": [{"@id": "var:X"}]}, {"@id": "var:C"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "certain(car('a'))",
  ]),
])

conformance('conclusions leave out the relations that decide cases', [
  spec('LS-SPEC.6.5, LS-SPEC.8.6'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "vehicle", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "vehicle('a')",
  ]),
])

conformance('a query on an open relation is rejected', [
  spec('LS-SPEC.6.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Query", "and": [{"call": "green", "args": [{"@id": "var:X"}]}], "then": {"call": "green", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('negation as absence of an open relation is rejected', [
  spec('LS-SPEC.6.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}, {"call": "not", "args": [{"call": "green", "args": [{"@id": "var:X"}]}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('a backward rule cannot use an open relation', [
  spec('LS-SPEC.6.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "BackwardRule", "and": [{"call": "green", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('alternatives beside another head are rejected', [
  spec('LS-SPEC.6.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": [{"call": "or", "args": [{"call": "p", "args": [{"@id": "var:X"}]}, {"call": "q", "args": [{"@id": "var:X"}]}]}, {"call": "r", "args": [{"@id": "var:X"}]}]}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('a rule cannot conclude certainty', [
  spec('LS-SPEC.6.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "certain", "args": [{"call": "green", "args": [{"@id": "var:X"}]}]}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('certainty cannot feed an alternative it depends on', [
  spec('LS-SPEC.6.5'),
  args('--to eyemind program.jsonld'),
  exit(1),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "car", "args": ["a"]}},',
    '  {"@type": "Rule", "and": [{"call": "car", "args": [{"@id": "var:X"}]}], "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"call": "blue", "args": [{"@id": "var:X"}]}]}},',
    '  {"@type": "Rule", "and": [{"call": "certain", "args": [{"call": "green", "args": [{"@id": "var:X"}]}]}], "then": {"call": "blue", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
  ]),
])

conformance('an atom that is certainly false is open', [
  spec('LS-SPEC.6.5'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "or", "args": [{"call": "green", "args": ["a"]}, {"call": "blue", "args": ["a"]}]}},',
    '  {"@type": "Fact", "then": {"call": "never", "args": [{"call": "green", "args": ["a"]}]}},',
    '  {"@type": "Query", "and": [{"call": "open_case", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"@id": "var:C"}]}], "then": {"call": "open_case", "args": [{"call": "green", "args": [{"@id": "var:X"}]}, {"@id": "var:C"}]}},',
    '  {"@type": "Query", "and": [{"call": "open_case", "args": [{"call": "blue", "args": [{"@id": "var:X"}]}, {"@id": "var:C"}]}], "then": {"call": "open_case", "args": [{"call": "blue", "args": [{"@id": "var:X"}]}, {"@id": "var:C"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "open_case(green('a'), [blue('a'), never(green('a'))])",
  ]),
])
