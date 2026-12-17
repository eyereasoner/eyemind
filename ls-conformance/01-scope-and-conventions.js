// LS-SPEC 1. Scope and Conventions. Terminology: canonical identity, which distinguishes signed zero.

conformance('canonical identity distinguishes signed zero inside terms', [
  spec('LS-SPEC.1.3, LS-SPEC.4.3, LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Query", "and": [{"call": "identical", "args": [{"@value": "0.0", "@type": "Float"}, {"@value": "-0.0", "@type": "Float"}]}], "then": {"call": "identical", "args": [{"@value": "0.0", "@type": "Float"}, {"@value": "-0.0", "@type": "Float"}]}},',
    '  {"@type": "Query", "and": [{"call": "not_identical", "args": [{"call": "f", "args": [{"@value": "0.0", "@type": "Float"}]}, {"call": "f", "args": [{"@value": "-0.0", "@type": "Float"}]}]}], "then": {"call": "not_identical", "args": [{"call": "f", "args": [{"@value": "0.0", "@type": "Float"}]}, {"call": "f", "args": [{"@value": "-0.0", "@type": "Float"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'not_identical(f(0.0), f(-0.0))',
  ]),
])
