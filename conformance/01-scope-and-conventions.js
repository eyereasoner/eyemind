// LS-SPEC 1. Scope and Conventions. Terminology: canonical identity, which distinguishes signed zero.

conformance('canonical identity distinguishes signed zero inside terms', [
  spec('LS-SPEC.1.3, LS-SPEC.4.3, LS-SPEC.9.2'),
  file('program.js', [
    "query(identical(float(0), float(-0)))",
    "query(not_identical(f(float(0)), f(float(-0))))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'not_identical(f(0.0), f(-0.0))',
  ]),
])
