// LS-SPEC 9. Document Syntax and Canonical Text. Accepted document syntax, canonical text and variable scope in output, and documents that must never execute.

// The chapter as a whole.
conformance('canonical text reads back as the same term', [
  spec('LS-SPEC.9, LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    "d('plain')",
    "d('it\\'s')",
    'd([1, [2, 3], ...T])',
    "d(struct('hello world', 1))",
    'd(add(1, mul(2, 3)))',
    'd(mul(add(1, 2), 3))',
    'd(pow(2, -1))',
    'd(neg(pow(2, 2)))',
    'd(pow(-2, 2))',
    'd(neg(1))',
    "d(neg(neg('x')))",
    "d(or('a', and('b', 'c')))",
    'd(and(lt(1, 2), ge(3, 4)))',
    'd(1e+22)',
    'd(-0.5)',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('plain')",
    "d('it\\'s')",
    'd([1, [2, 3], ...A])',
    "d(struct('hello world', 1))",
    'd(add(1, mul(2, 3)))',
    'd(mul(add(1, 2), 3))',
    'd(pow(2, -1))',
    'd(neg(pow(2, 2)))',
    'd(pow(-2, 2))',
    'd(neg(1))',
    "d(neg(neg('x')))",
    "d(or('a', and('b', 'c')))",
    'd(and(lt(1, 2), ge(3, 4)))',
    'd(1e+22)',
    'd(-0.5)',
  ]),
])

// 9.1 Accepted document syntax.
conformance('a compound named undefined, NaN or Infinity is written with struct so it reads back', [
  spec('LS-SPEC.9.1, LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "undefined", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "NaN", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "Infinity", "args": [1]}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d(struct('undefined', 1))",
    "d(struct('NaN', 1))",
    "d(struct('Infinity', 1))",
  ]),
])

conformance('other spellings read as the same terms', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    'd("double")',
    "d('tab\\there')",
    'd("\\x41B\\u{1F600}")',
    'd(1e3)',
    'd(2.50)',
    'd(p())',
    "d(struct('x'))",
    'd((1))',
    'd([1, 2,])',
    'd(',
    "    'over several lines'",
    ')',
    '// a comment line',
    "d(/* a comment */ 'commented')",
    "d(  'spaces'  ,  ); d('two on a line')",
    "    d('indented')",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('double')",
    "d('tab\\there')",
    "d('AB😀')",
    'd(1000.0)',
    'd(2.5)',
    "d('p')",
    "d('x')",
    'd(1)',
    'd([1, 2])',
    "d('over several lines')",
    "d('commented')",
    "d('spaces')",
    "d('two on a line')",
    "d('indented')",
  ]),
])

conformance('a dictionary display reads as a list of = pairs', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    "d([struct('=', 'X', 1), struct('=', 'Y', f(2))])",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d([struct('=', 'X', 1), struct('=', 'Y', f(2))])",
  ]),
])

conformance('a name reads as a variable, and each _ as a new one', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld --goal "same(1, 1)" --goal "same(1, 2)" --goal "any(1, 2)"'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"}',
    ']}',
  ]),
  file('data.js', [
    'same(X, X)',
    'any(VAR____23_0, VAR____23_1)',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'same(1, 1)',
    'any(1, 2)',
  ]),
])

conformance('a document is not executed', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"}',
    ']}',
  ]),
  file('data.js', [
    "__import__('os').system('echo executed > executed.txt')",
  ]),
  stdout([]),
])

conformance('a statement that is not an expression is rejected', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"}',
    ']}',
  ]),
  file('data.js', [
    'x = 1',
  ]),
  stdout([]),
])

conformance('a declaration is rejected', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"}',
    ']}',
  ]),
  file('data.js', [
    'const x = 1',
  ]),
  stdout([]),
])

conformance('two statements on one line need a semicolon', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"}',
    ']}',
  ]),
  file('data.js', [
    'd(1) d(2)',
  ]),
  stdout([]),
])

conformance('a syntax error is rejected', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"}',
    ']}',
  ]),
  file('data.js', [
    'd(1',
  ]),
  stdout([]),
])

conformance('goal text rejects a property access', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal os.path'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a subscript', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "x[0]"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects an assignment', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "f(X = 1)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a method call', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "os.system(\'true\')"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a call of a call', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "f()()"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a spread call argument', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "f(...X)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a comma expression', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "(1, 2)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects an object spread', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "{...X}"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects true', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(true)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects undefined', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(undefined)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a regular expression', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(/x/)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a template literal', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(\\`\\${X}\\`)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a hexadecimal number', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(0x10)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects ===', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "X === Y"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects !==', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "X !== Y"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects in', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "X in Y"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects instanceof', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "X instanceof Y"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects !', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "!X"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects &&', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "X && Y"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects ||', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "X || Y"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects an operator', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "X + Y"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a comparison', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "1 < 2"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a spread item before the end of a list', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "[...X, 1]"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a numeric separator', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(1_000)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a conditional expression', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "X ? Y : Z"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects an arrow function', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "() => 1"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects struct without a name', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "struct()"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects struct with a name that is not a string', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "struct(1, 2)"'),
  exit(1),
  stderr('nonempty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('documents reject a null character in a string literal', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "document.js"}',
    ']}',
  ]),
  file('document.js', [
    'p(\'a\u0000b\')',
  ]),
  stdout([]),
])

conformance('documents reject a nonbreaking space outside a literal', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr('nonempty'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "document.js"}',
    ']}',
  ]),
  file('document.js', [
    'p(1) ',
  ]),
  stdout([]),
])

conformance('document syntax rejects \'p\\n(1)\'', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind --goal "p\n(1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('document syntax rejects \'-\\n1\'', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind --goal "-\n1"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('document syntax rejects \'007\'', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind --goal 007'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('document syntax rejects \'0x10\'', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind --goal 0x10'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('document syntax rejects \'1_000\'', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind --goal 1_000'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('document syntax rejects "\'\\\\a\'"', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind --goal "\'\\\\a\'"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('document syntax rejects "\'\\\\01\'"', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind --goal "\'\\\\01\'"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('document syntax rejects "\'\\\\u{110000}\'"', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind --goal "\'\\\\u{110000}\'"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('document syntax rejects "\'\\\\x4\'"', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind --goal "\'\\\\x4\'"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('document syntax rejects \'f(...X)\'', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind --goal "f(...X)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('document syntax rejects \'{...X}\'', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind --goal "{...X}"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('document syntax rejects \'f(X = 1)\'', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind --goal "f(X = 1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('document syntax rejects \'f()()\'', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind --goal "f()()"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
  ]),
])

conformance('comments trailing commas and layout are accepted in documents', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "unify(X, /* comment */ [1,\n2,])"'),
  stderr('empty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "unify([1, 2], [1, 2])",
  ]),
])

conformance('reserved object keys denote atoms rather than evaluated names', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "unify(X, {class: 1, true: 2})"'),
  stderr('empty'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "unify([struct('=', 'class', 1), struct('=', 'true', 2)], [struct('=', 'class', 1), struct('=', 'true', 2)])",
  ]),
])

conformance('every string escape reads as the character it denotes', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    "d('\\\\')",
    "d('\\'')",
    "d('\\\"')",
    'd("\\n\\r\\t")',
    "d('\\b\\f\\v')",
    "d('\\0')",
    "d('\\x41\\x7e\\xFF')",
    "d('\\u0041\\u00e9\\u00E9')",
    "d('\\u{41}\\u{1F600}\\u{10FFFF}')",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('\\\\')",
    "d('\\'')",
    "d('\"')",
    "d('\\n\\r\\t')",
    "d('\\b\\f\\v')",
    "d('\\u0000')",
    "d('A~\u00ff')",
    "d('A\u00e9\u00e9')",
    "d('A\u{1F600}\u{10FFFF}')",
  ]),
])

conformance('a \\u{...} escape takes up to six hexadecimal digits', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  file('data.js', [
    "d('\\u{000041}', '\\u{0}')",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('A', '\\u0000')",
  ]),
])

conformance('an escaped lone surrogate reads back as itself, an escaped pair as one character', [
  spec('LS-SPEC.9.1, LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    "d('\\ud800')",
    "d('\\ud800\\udc00')",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('\\ud800')",
    "d('\u{10000}')",
  ]),
])

conformance('a double-quoted string may hold a single quote unescaped', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  file('data.js', [
    "d(\"it's\", '\"')",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('it\\'s', '\"')",
  ]),
])

conformance('integer literals read with and without the n suffix', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    'd(0n)',
    'd(-5n)',
    'd(-0)',
    'd(123456789012345678901234567890)',
    'd(123456789012345678901234567891n)',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(0)',
    'd(-5)',
    'd(123456789012345678901234567890)',
    'd(123456789012345678901234567891)',
  ]),
])

conformance('float literals read in each decimal form', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    'd(.5)',
    'd(5.)',
    'd(1E3)',
    'd(1.5e+2)',
    'd(2e-3)',
    'd(-0.0)',
    'd(0.0)',
    'd(1e21)',
    'd(0.10)',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(0.5)',
    'd(5.0)',
    'd(1000.0)',
    'd(150.0)',
    'd(0.002)',
    'd(-0.0)',
    'd(0.0)',
    'd(1e+21)',
    'd(0.1)',
  ]),
])

conformance('a numeric minus may be separated from its literal by spaces', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "unify(X, - 1)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(-1, -1)',
  ]),
])

conformance('an object reads with string keys, variable values and a trailing comma', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    "d({'a b': 1, \"c\": [], d: 2,})",
    'd({})',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d([struct('=', 'a b', 1), struct('=', 'c', []), struct('=', 'd', 2)])",
    'd([])',
  ]),
])

conformance('object keys that mean something to JavaScript are only atoms', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    'd({__proto__: 1, constructor: 2, toString: 3, prototype: 4})',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d([struct('=', '__proto__', 1), struct('=', 'constructor', 2), struct('=', 'toString', 3), struct('=', 'prototype', 4)])",
  ]),
])

conformance('struct in a document builds reserved names, lists and long conjunctions', [
  spec('LS-SPEC.9.1, LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    "d(struct('class', 1))",
    "d(struct('.', 1, []))",
    "d(struct('and', 'a', 'b', 'c'))",
    "d(struct('p', 'q'))",
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d(struct('class', 1))",
    'd([1])',
    "d(struct('and', 'a', 'b', 'c'))",
    "d(p('q'))",
  ]),
])

conformance('a byte-order mark, carriage returns, empty statements and comments are layout', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    '\uFEFFd(1)\r',
    'd(2); ; d(3);;\r',
    '/* a comment\r',
    'over lines */ d(4) // trailing\r',
    '\t\td(5)',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(1)',
    'd(2)',
    'd(3)',
    'd(4)',
    'd(5)',
  ]),
])

conformance('a line feed inside a comment may separate a call name from its parenthesis', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    'd/* a comment',
    '*/(1)',
    'd (2)',
    'd(-/*',
    '*/3)',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(1)',
    'd(2)',
    'd(-3)',
  ]),
])

conformance('the last statement needs no line break', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "document.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('document.js', [
    'd(1)',
    'd(2)',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(1)',
    'd(2)',
  ]),
])

conformance('names of JavaScript functions and globals read as compounds and variables, never run', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "g", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "g", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  file('data.js', [
    "d(require('child_process'))",
    "d(eval('process.exit(3)'))",
    "d(Function('return 1'))",
    'g(globalThis, process)',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d(require('child_process'))",
    "d(eval('process.exit(3)'))",
    "d(Function('return 1'))",
    'g(A, B)',
  ]),
])

conformance('documents reject a raw line break in a string', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "document.js"}',
    ']}',
  ]),
  file('document.js', [
    'd(\'a',
    'b\')',
  ]),
  stdout([]),
])

conformance('documents reject a backslash line continuation in a string', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "document.js"}',
    ']}',
  ]),
  file('document.js', [
    'd(\'a\\',
    'b\')',
  ]),
  stdout([]),
])

conformance('documents reject an unterminated string', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"}',
    ']}',
  ]),
  file('data.js', [
    "d('abc)",
  ]),
  stdout([]),
])

conformance('goal text rejects a \\u{} escape without digits', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "unify(X, \'\\\\u{}\')"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a \\u{...} escape with seven digits', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "unify(X, \'\\\\u{0000041}\')"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a \\u escape with fewer than four digits', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "unify(X, \'\\\\u41\')"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a legacy octal escape', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "unify(X, \'\\\\1\')"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects null', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(null)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects this', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(this)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a reserved word as a call name', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "class(1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects undefined as a call name', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "undefined(1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects new', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "new p(1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects typeof', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(typeof X)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a BigInt suffix on a float', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(1.5n)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a BigInt with a leading zero', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(01n)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects 00', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(00)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects an exponent without digits', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(1e)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a unary plus', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(+1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a double minus', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(--1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a minus on a parenthesized number', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(-(1))"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a minus on a variable', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(-X)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a minus on a string', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(-\'a\')"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a numeric object key', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p({1: 2})"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a computed object key', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p({[X]: 1})"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a shorthand object property', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p({X})"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a call of a string', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "\'p\'(1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a call of a parenthesized name', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "(p)(1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects an empty call argument', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(1,,2)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a hole in an array', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p([1,,2])"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects two spreads in an array', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p([...X, ...Y])"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a non-ASCII name', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(café)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('goal text rejects a name with a dollar sign', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind --goal "p(\\$x)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('a float with a leading zero is rejected', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    'd(00.5)',
  ]),
  stdout([
  ]),
])

conformance('a float with a leading zero before its exponent is rejected', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    'd(05e1)',
  ]),
  stdout([
  ]),
])

conformance('zero before a point or exponent reads as a float', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    'd(0.5)',
    'd(0e1)',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(0.5)',
    'd(0.0)',
  ]),
])

conformance('a float literal that underflows reads as a zero of its sign', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    'd(1e-400)',
    'd(-1e-400)',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(0.0)',
    'd(-0.0)',
  ]),
])

conformance('a float literal too large for a finite float is rejected', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    'd(1e400)',
  ]),
  stdout([
  ]),
])

conformance('a raw carriage return in a string is rejected', [
  spec('LS-SPEC.9.1'),
  args('--to eyemind program.jsonld'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    'd(\'a\rb\')',
  ]),
  stdout([
  ]),
])

conformance('U+2028 and U+2029 are allowed in a string as themselves', [
  spec('LS-SPEC.9.1, LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('data.js', [
    'd(\'a\u2028b\u2029c\')',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(\'a\\u2028b\\u2029c\')',
  ]),
])

conformance('a decoded variable named _ is one named variable', [
  spec('LS-SPEC.9.1, LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "FactsFrom", "document": "data.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}}',
    ']}',
  ]),
  file('data.js', [
    'd(VAR___, VAR___)',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(A, A)',
  ]),
])

conformance('a proof that does not read fails the check', [
  spec('LS-SPEC.9.1, LS-SPEC.11'),
  args('--check-proof proof.js program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'q(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)]',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance('a proof with an assignment is rejected rather than run', [
  spec('LS-SPEC.9.1, LS-SPEC.11, LS-SPEC.14'),
  args('--check-proof proof.js program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'globalThis.checked = 1',
    'q(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance('a goal that does not read is an error', [
  spec('LS-SPEC.9.1, README.command-line'),
  args('--to eyemind program.jsonld --goal "p(X"'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
]),
])

conformance('a goal with an assignment is rejected rather than run', [
  spec('LS-SPEC.9.1, README.command-line, LS-SPEC.14'),
  args('--to eyemind program.jsonld --goal "X = 1"'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}}',
    ']}',
  ]),
  stdout([
]),
])

// 9.2 Canonical atoms, numbers, variables and lists.
conformance('atoms are written as single-quoted strings', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["plain"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["it\'s"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["say \\"hi\\""]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["both \' and \\""]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["tab\\there"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["new\\nline"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["back\\\\slash"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["café"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["😀"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["bell\\u0007"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["zero​width"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [""]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('plain')",
    "d('it\\'s')",
    'd(\'say "hi"\')',
    'd(\'both \\\' and "\')',
    "d('tab\\there')",
    "d('new\\nline')",
    "d('back\\\\slash')",
    "d('café')",
    "d('😀')",
    "d('bell\\u0007')",
    "d('zero​width')",
    "d('')",
  ]),
])

conformance('the empty list is written []', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": []}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": []}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": []}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd([])',
  ]),
])

conformance('integers are written in decimal', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [0]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [-7]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "10000000000000000000000000000000000000000", "@type": "xsd:integer"}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(0)',
    'd(-7)',
    'd(10000000000000000000000000000000000000000)',
  ]),
])

conformance('floats are written in their shortest round-trip form', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "0.1", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "2.0", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "-0.5", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "1e+22", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "1e-05", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "1e+17", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "123456789.0", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "1.7976931348623157e+308", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "-0.0", "@type": "Float"}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(0.1)',
    'd(2.0)',
    'd(-0.5)',
    'd(1e+22)',
    'd(1e-05)',
    'd(1e+17)',
    'd(123456789.0)',
    'd(1.7976931348623157e+308)',
    'd(-0.0)',
  ]),
])

conformance('a variable is written as its name', [
  spec('LS-SPEC.9.2, LS-SPEC.12'),
  args('--to eyemind --check-proof proof.js program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}, {"@id": "var:Y"}, {"@id": "var:Z"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:A"}, {"@id": "var:B"}, {"@id": "var:C"}]}], "then": {"call": "p", "args": [{"@id": "var:A"}, {"@id": "var:B"}, {"@id": "var:C"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'p(VAR_Some__Var1, VAR_lowercase, Kw)',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'p(Some_Var1, lowercase, Kw)',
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

conformance('a variable name starting with VAR_ is encoded', [
  spec('LS-SPEC.9.2, LS-SPEC.12'),
  args('--to eyemind --check-proof proof.js program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:A"}]}], "then": {"call": "p", "args": [{"@id": "var:A"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'p(VAR_VAR__X)',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'p(VAR_VAR__X)',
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

conformance('an encoded variable name reads back as the variable it encodes', [
  spec('LS-SPEC.9.2, LS-SPEC.9.1'),
  args('--to eyemind --goal "[unify(X, 1), unify(X, Y)]"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(unify(1, 1), unify(1, 1))',
  ]),
])

conformance('an identifier starting with VAR_ that encodes no name is rejected', [
  spec('LS-SPEC.9.2, LS-SPEC.9.1'),
  args('--to eyemind --goal "unify(VAR_a_b, 1)"'),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([]),
])

conformance('lists and open lists', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind --goal "unify(L, [1, [2, 3], []])" --goal "unify(M, [1, ...T])" --goal "unify(N, [1, ...\'b\'])"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify([1, [2, 3], []], [1, [2, 3], []])',
    'unify([1, ...A], [1, ...A])',
    "unify([1, ...'b'], [1, ...'b'])",
  ]),
])

conformance('a minus sign on a number is a negative number, and neg a compound', [
  spec('LS-SPEC.9.2, LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "neg", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [-1]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "neg", "args": [-1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "sub", "args": [1, -1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "-2.5", "@type": "Float"}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(neg(1))',
    'd(-1)',
    'd(neg(-1))',
    'd(sub(1, -1))',
    'd(-2.5)',
  ]),
])

conformance('an open list\'s tail may be any term', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": [1], "tail": {"call": "lt", "args": [1, 2]}}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": [1], "tail": {"call": "or", "args": ["a", "b"]}}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": [1, 2, 3]}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd([1, ...lt(1, 2)])',
    "d([1, ...or('a', 'b')])",
    'd([1, 2, 3])',
  ]),
])

conformance('floats take the exponent form from 1e16, and below 1e-4', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind --goal "is(A, float(10000000000000000))" --goal "is(B, float(1000000000000000))" --goal "is(C, div(1, 10000))" --goal "is(D, div(1, 100000))"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "is(1e+16, float(10000000000000000))",
    "is(1000000000000000.0, float(1000000000000000))",
    "is(0.0001, div(1, 10000))",
    "is(1e-05, div(1, 100000))",
  ]),
])

conformance('carriage return, backspace, form feed and vertical tab have short escapes', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["a\\rb"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["a\\bb"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["a\\fb"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["a\\u000bb"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\\r\\n"]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('a\\rb')",
    "d('a\\bb')",
    "d('a\\fb')",
    "d('a\\vb')",
    "d('\\r\\n')",
  ]),
])

conformance('other C0 control characters are written as lowercase \\u escapes', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\\u0001"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\\u001b"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\\u001f"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["a\\u0000b"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\\u000e"]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('\\u0001')",
    "d('\\u001b')",
    "d('\\u001f')",
    "d('a\\u0000b')",
    "d('\\u000e')",
  ]),
])

conformance('delete and the C1 control characters are written as \\u escapes', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\u007f"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\u0080"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\u0085"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\u009f"]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('\\u007f')",
    "d('\\u0080')",
    "d('\\u0085')",
    "d('\\u009f')",
  ]),
])

conformance('characters next to the control ranges are written literally', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [" "]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["~"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [" "]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["¡"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["ÿ"]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d(' ')",
    "d('~')",
    "d(' ')",
    "d('¡')",
    "d('ÿ')",
  ]),
])

conformance('line and paragraph separators are written as \\u escapes', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["a\u2028b"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\u2029"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["‧"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["‪"]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('a\\u2028b')",
    "d('\\u2029')",
    "d('‧')",
    "d('‪')",
  ]),
])

conformance('a lone surrogate is written as a lowercase \\u escape', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\\ud800"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\\udbff"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\\udc00"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["x\\udfffy"]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('\\ud800')",
    "d('\\udbff')",
    "d('\\udc00')",
    "d('x\\udfffy')",
  ]),
])

conformance('a surrogate pair is one character written literally, a reversed pair two escapes', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["𝄞"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\\udc00\\ud800"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["􏿿"]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('\u{1D11E}')",
    "d('\\udc00\\ud800')",
    "d('\u{10FFFF}')",
  ]),
])

conformance('combining marks, a byte-order mark and other scripts are written literally', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["é"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["﻿"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["日本語"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["Ωμέγα"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["‍"]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('é')",
    "d('﻿')",
    "d('日本語')",
    "d('Ωμέγα')",
    "d('‍')",
  ]),
])

conformance('a backslash before a letter or a quote is escaped on its own', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["a\\\\nb"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\\\\\'"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\\\\u0041"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["\\\\"]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('a\\\\nb')",
    "d('\\\\\\'')",
    "d('\\\\u0041')",
    "d('\\\\')",
  ]),
])

conformance('atom text that looks like another term is still quoted', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["42"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["-1"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["2.0"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["X"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["_"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["f(1)"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["true"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["[1]"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["[ ]"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["{}"]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["..."]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": ["struct"]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d('42')",
    "d('-1')",
    "d('2.0')",
    "d('X')",
    "d('_')",
    "d('f(1)')",
    "d('true')",
    "d('[1]')",
    "d('[ ]')",
    "d('{}')",
    "d('...')",
    "d('struct')",
  ]),
])

conformance('an atom concluded on its own is written quoted', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p"}},',
    '  {"@type": "Rule", "and": ["p"], "then": {"call": "odd name"}},',
    '  {"@type": "Rule", "and": ["p"], "then": {"call": "it\'s"}},',
    '  {"@type": "Rule", "and": ["p"], "then": {"call": "plain"}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    "'odd name'",
    "'it\\'s'",
    "'plain'",
  ]),
])

conformance('integers beyond the exact range of a double are written exactly', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "9007199254740993", "@type": "xsd:integer"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "-18446744073709551616", "@type": "xsd:integer"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "1000000000000000000000000000001", "@type": "xsd:integer"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "-9007199254740993", "@type": "xsd:integer"}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(9007199254740993)',
    'd(-18446744073709551616)',
    'd(1000000000000000000000000000001)',
    'd(-9007199254740993)',
  ]),
])

conformance('floats with decimal exponents 15 and -4 keep the fixed-point form', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "1234567890123456.0", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "9007199254740992.0", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "-5000000000000000.0", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "0.00012345", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "-0.0001", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "0.0009999", "@type": "Float"}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(1234567890123456.0)',
    'd(9007199254740992.0)',
    'd(-5000000000000000.0)',
    'd(0.00012345)',
    'd(-0.0001)',
    'd(0.0009999)',
  ]),
])

conformance('floats just outside the fixed-point range take a signed two-digit exponent', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "1.2345678901234568e+16", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "-1e+16", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "9.9e-05", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "-1.5e-05", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "1e-07", "@type": "Float"}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(1.2345678901234568e+16)',
    'd(-1e+16)',
    'd(9.9e-05)',
    'd(-1.5e-05)',
    'd(1e-07)',
  ]),
])

conformance('floats with three-digit exponents and the extremes of binary64', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "1e+100", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "-1e-100", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "5e-324", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "2.2250738585072014e-308", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "-1.7976931348623157e+308", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "1.5e+300", "@type": "Float"}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(1e+100)',
    'd(-1e-100)',
    'd(5e-324)',
    'd(2.2250738585072014e-308)',
    'd(-1.7976931348623157e+308)',
    'd(1.5e+300)',
  ]),
])

conformance('a float uses the fewest digits that recover it', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "0.30000000000000004", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "0.3333333333333333", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "0.6666666666666666", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "100.5", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "1.5", "@type": "Float"}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"@value": "100.0", "@type": "Float"}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(0.30000000000000004)',
    'd(0.3333333333333333)',
    'd(0.6666666666666666)',
    'd(100.5)',
    'd(1.5)',
    'd(100.0)',
  ]),
])

conformance('nested empty lists are written as brackets', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": [{"list": []}]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": [{"list": []}, {"list": []}]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": [{"list": [{"list": []}]}]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": [{"list": [1]}, {"list": [{"list": [2]}]}, {"list": []}]}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd([[]])',
    'd([[], []])',
    'd([[[]]])',
    'd([[1], [[2]], []])',
  ]),
])

conformance('open lists nested in a list keep their own tails', [
  spec('LS-SPEC.9.2'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": [{"list": [1], "tail": {"@id": "var:T"}}], "tail": {"@id": "var:U"}}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd([[1, ...A], ...B])',
  ]),
])

conformance('a variable name with other characters is encoded with their hexadecimal code points', [
  spec('LS-SPEC.9.2, LS-SPEC.9.1, LS-SPEC.12'),
  args('--to eyemind --check-proof proof.js program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}], "then": {"call": "p", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'p(VAR_A_2d_B, VAR_a_20_b)',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'p(VAR_A_2d_B, VAR_a_20_b)',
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

conformance('a variable named by a reserved word is encoded', [
  spec('LS-SPEC.9.2, LS-SPEC.9.1, LS-SPEC.12'),
  args('--to eyemind --check-proof proof.js program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}], "then": {"call": "p", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'p(VAR_class, VAR_if)',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'p(VAR_class, VAR_if)',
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

conformance('variable names with non-ASCII characters, a leading digit or an underscore are encoded', [
  spec('LS-SPEC.9.2, LS-SPEC.9.1, LS-SPEC.12'),
  args('--to eyemind --check-proof proof.js program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:W"}, {"@id": "var:X"}, {"@id": "var:Y"}, {"@id": "var:Z"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:A"}, {"@id": "var:B"}, {"@id": "var:C"}, {"@id": "var:D"}]}], "then": {"call": "p", "args": [{"@id": "var:A"}, {"@id": "var:B"}, {"@id": "var:C"}, {"@id": "var:D"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'p(VAR_caf_e9_, VAR__1f600_, VAR_1x, VAR_a__b_2d_c)',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'p(VAR_caf_e9_, VAR__1f600_, VAR_1x, VAR_a__b_2d_c)',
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

conformance('a struct name is escaped as an atom is', [
  spec('LS-SPEC.9.2, LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "it\'s", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "a\\nb", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "\\\\", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "\\u0001", "args": [1]}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d(struct('it\\'s', 1))",
    "d(struct('a\\nb', 1))",
    "d(struct('\\\\', 1))",
    "d(struct('\\u0001', 1))",
  ]),
])

conformance('claims are written in canonical text', [
  spec('LS-SPEC.9.2, LS-SPEC.9.3, LS-SPEC.10.1'),
  args('--to eyemind --proof --goal "t(X, Y, Z)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "t", "args": ["a\'b", {"@value": "0.5", "@type": "Float"}, {"call": "class", "args": [1]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "t('a\\'b', 0.5, struct('class', 1))",
  ]),
])

conformance('a variable whose name contains # fails the check', [
  spec('LS-SPEC.9.2, LS-SPEC.9.4, LS-SPEC.11'),
  args('--check-proof proof.js program.jsonld'),
  exit(2),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}], "then": {"call": "p", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'p(VAR_A_23_1, VAR_A_23_2)',
  ]),
])

conformance('a variable with an encoded name of other characters is an ordinary variable', [
  spec('LS-SPEC.9.2, LS-SPEC.11, LS-SPEC.11.5'),
  args('--to eyemind --check-proof proof.js program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}], "then": {"call": "p", "args": [{"@id": "var:A"}, {"@id": "var:B"}]}}',
    ']}',
  ]),
  file('proof.js', [
    'p(VAR_A_2d_1, VAR_A_2d_2)',
  ]),
  stdout([
    '// Checked answers: these follow from the input program and are every answer of its questions.',
    'p(VAR_A_2d_1, VAR_A_2d_2)',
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

// 9.3 Canonical compounds.
conformance('a compound named by an identifier is written as a call', [
  spec('LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "Upper", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "café", "args": ["x"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "_hidden", "args": [2]}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(Upper(1))',
    "d(struct('café', 'x'))",
    'd(_hidden(2))',
  ]),
])

conformance('any other compound is written with struct', [
  spec('LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "hello world", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "from", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "struct", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "=", "args": [1, 2]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "+", "args": [1, 2, 3]}]}},',
    '  {"@type": "FactsFrom", "document": "document.js"},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "9lives", "args": [0]}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('document.js', [
    'd(struct(\'.\', 1))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d(struct('hello world', 1))",
    'd(from(1))',
    "d(struct('struct', 1))",
    "d(struct('=', 1, 2))",
    "d(struct('+', 1, 2, 3))",
    "d(struct('.', 1))",
    "d(struct('9lives', 0))",
  ]),
])

conformance('negation and the unary arithmetic terms are calls', [
  spec('LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "neg", "args": ["x"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "pos", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "not", "args": ["g"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "neg", "args": [{"call": "neg", "args": ["x"]}]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "neg", "args": [{"call": "add", "args": [1, 2]}]}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d(neg('x'))",
    'd(pos(1))',
    "d(not('g'))",
    "d(neg(neg('x')))",
    'd(neg(add(1, 2)))',
  ]),
])

conformance('a chain of conjunctions or disjunctions is written as one call', [
  spec('LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "and", "args": [{"call": "and", "args": ["a", "b"]}, "c"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "and", "args": ["a", {"call": "and", "args": ["b", "c"]}]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"list": ["a", "b"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "or", "args": ["a", {"call": "and", "args": ["b", "c"]}]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "and", "args": [{"call": "or", "args": ["a", "b"]}, "c"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "or", "args": [{"call": "or", "args": ["a", "b"]}, "c"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "not", "args": [{"call": "and", "args": ["a", "b"]}]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "and", "args": [{"call": "not", "args": ["a"]}, "b"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "and", "args": ["a", "b", "c"]}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d(and('a', 'b', 'c'))",
    "d(and('a', and('b', 'c')))",
    "d(['a', 'b'])",
    "d(or('a', and('b', 'c')))",
    "d(and(or('a', 'b'), 'c'))",
    "d(or('a', 'b', 'c'))",
    "d(not(and('a', 'b')))",
    "d(and(not('a'), 'b'))",
    "d(struct('and', 'a', 'b', 'c'))",
  ]),
])

conformance('a compound named by a reserved word is written with struct', [
  spec('LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "class", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "if", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "true", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "null", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "this", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "let", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "await", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "enum", "args": [1]}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d(struct('class', 1))",
    "d(struct('if', 1))",
    "d(struct('true', 1))",
    "d(struct('null', 1))",
    "d(struct('this', 1))",
    "d(struct('let', 1))",
    "d(struct('await', 1))",
    "d(struct('enum', 1))",
  ]),
])

conformance('identifiers that are not reserved words name calls, whatever they mean to JavaScript', [
  spec('LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "eval", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "constructor", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "__proto__", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "Object", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "Struct", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "VAR_x", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "_", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "p2", "args": [1]}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(eval(1))',
    'd(constructor(1))',
    'd(__proto__(1))',
    'd(Object(1))',
    'd(Struct(1))',
    'd(VAR_x(1))',
    'd(_(1))',
    'd(p2(1))',
  ]),
])

conformance('a compound named by a non-identifier is written with struct', [
  spec('LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "$x", "args": [1]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "a-b", "args": [1]}]}},',
    '  {"@type": "FactsFrom", "document": "document.js"},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "1", "args": [1]}]}},',
    '  {"@type": "FactsFrom", "document": "document1.js"},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  file('document.js', [
    'd(struct(\'\', 1))',
  ]),
  file('document1.js', [
    'd(struct(\'[]\', 1))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d(struct('$x', 1))",
    "d(struct('a-b', 1))",
    "d(struct('', 1))",
    "d(struct('1', 1))",
    "d(struct('[]', 1))",
  ]),
])

conformance('and and or with one argument are written as calls', [
  spec('LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "and", "args": ["a"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "or", "args": ["a"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "not", "args": ["a", "b"]}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d(and('a'))",
    "d(or('a'))",
    "d(not('a', 'b'))",
  ]),
])

conformance('a left chain of four conjunctions is one call, and an and/3 inside it is not part of it', [
  spec('LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "and", "args": [{"call": "and", "args": [{"call": "and", "args": ["a", "b"]}, "c"]}, "d"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "and", "args": [{"call": "and", "args": ["a", "b", "c"]}, "d"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "and", "args": [{"call": "and", "args": ["a", "b"]}, {"call": "and", "args": ["c", "d"]}]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "and", "args": ["a", {"call": "and", "args": ["b", "c", "d"]}]}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d(and('a', 'b', 'c', 'd'))",
    "d(and(struct('and', 'a', 'b', 'c'), 'd'))",
    "d(and('a', 'b', and('c', 'd')))",
    "d(and('a', struct('and', 'b', 'c', 'd')))",
  ]),
])

conformance('a chain of disjunctions inside a chain of conjunctions is written as two calls', [
  spec('LS-SPEC.9.3'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "and", "args": [{"call": "or", "args": [{"call": "or", "args": ["a", "b"]}, "c"]}, "d"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "or", "args": [{"call": "and", "args": [{"call": "and", "args": ["a", "b"]}, "c"]}, "d"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "and", "args": [{"call": "and", "args": [{"call": "or", "args": ["a", "b"]}, "c"]}, "d"]}]}},',
    '  {"@type": "Fact", "then": {"call": "d", "args": [{"call": "or", "args": [{"call": "or", "args": ["a", "b"]}, {"call": "and", "args": ["c", "d"]}]}]}},',
    '  {"@type": "Query", "and": [{"call": "d", "args": [{"@id": "var:X"}]}], "then": {"call": "d", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    "d(and(or('a', 'b', 'c'), 'd'))",
    "d(or(and('a', 'b', 'c'), 'd'))",
    "d(and(or('a', 'b'), 'c', 'd'))",
    "d(or('a', 'b', and('c', 'd')))",
  ]),
])

// 9.4 Variable scope in output.
conformance('variables in conclusions are named A, B, ... in order of first occurrence', [
  spec('LS-SPEC.9.4'),
  args('--to eyemind --goal "unify(f(Y, X, Y), Z)" --goal "unify(g(P), Q)"'),
  stdin([
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": []}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(f(A, B, A), f(A, B, A))',
    'unify(g(C), g(C))',
  ]),
])

conformance('the variable after Z is A1, then B1', [
  spec('LS-SPEC.9.4'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:V1"}, {"@id": "var:V2"}, {"@id": "var:V3"}, {"@id": "var:V4"}, {"@id": "var:V5"}, {"@id": "var:V6"}, {"@id": "var:V7"}, {"@id": "var:V8"}, {"@id": "var:V9"}, {"@id": "var:V10"}, {"@id": "var:V11"}, {"@id": "var:V12"}, {"@id": "var:V13"}, {"@id": "var:V14"}, {"@id": "var:V15"}, {"@id": "var:V16"}, {"@id": "var:V17"}, {"@id": "var:V18"}, {"@id": "var:V19"}, {"@id": "var:V20"}, {"@id": "var:V21"}, {"@id": "var:V22"}, {"@id": "var:V23"}, {"@id": "var:V24"}, {"@id": "var:V25"}, {"@id": "var:V26"}, {"@id": "var:V27"}, {"@id": "var:V28"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:W1"}, {"@id": "var:W2"}, {"@id": "var:W3"}, {"@id": "var:W4"}, {"@id": "var:W5"}, {"@id": "var:W6"}, {"@id": "var:W7"}, {"@id": "var:W8"}, {"@id": "var:W9"}, {"@id": "var:W10"}, {"@id": "var:W11"}, {"@id": "var:W12"}, {"@id": "var:W13"}, {"@id": "var:W14"}, {"@id": "var:W15"}, {"@id": "var:W16"}, {"@id": "var:W17"}, {"@id": "var:W18"}, {"@id": "var:W19"}, {"@id": "var:W20"}, {"@id": "var:W21"}, {"@id": "var:W22"}, {"@id": "var:W23"}, {"@id": "var:W24"}, {"@id": "var:W25"}, {"@id": "var:W26"}, {"@id": "var:W27"}, {"@id": "var:W28"}]}], "then": {"call": "p", "args": [{"@id": "var:W1"}, {"@id": "var:W2"}, {"@id": "var:W3"}, {"@id": "var:W4"}, {"@id": "var:W5"}, {"@id": "var:W6"}, {"@id": "var:W7"}, {"@id": "var:W8"}, {"@id": "var:W9"}, {"@id": "var:W10"}, {"@id": "var:W11"}, {"@id": "var:W12"}, {"@id": "var:W13"}, {"@id": "var:W14"}, {"@id": "var:W15"}, {"@id": "var:W16"}, {"@id": "var:W17"}, {"@id": "var:W18"}, {"@id": "var:W19"}, {"@id": "var:W20"}, {"@id": "var:W21"}, {"@id": "var:W22"}, {"@id": "var:W23"}, {"@id": "var:W24"}, {"@id": "var:W25"}, {"@id": "var:W26"}, {"@id": "var:W27"}, {"@id": "var:W28"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z, A1, B1)',
  ]),
])

conformance('variables of different query answers have different names', [
  spec('LS-SPEC.9.4'),
  args('--to eyemind program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Fact", "then": {"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Query", "and": [{"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}, {"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(A)',
    'q(B, B)',
  ]),
])

conformance('bindings keep the program names while their values are renamed', [
  spec('LS-SPEC.9.4, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "r", "args": [1]}},',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}, {"@id": "var:Y"}]}},',
    '  {"@type": "Rule", "and": [{"call": "r", "args": [{"@id": "var:N"}]}, {"call": "p", "args": [{"@id": "var:B"}, {"@id": "var:A"}]}], "then": {"call": "q", "args": [{"@id": "var:N"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(q(1), clause(3), {N: 1, B: A, A: B}, [r(1), p(A, B)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(q(C), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance('a variable first shown in a step is named after those of the conclusions', [
  spec('LS-SPEC.9.4, LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [{"@id": "var:X"}]}},',
    '  {"@type": "Fact", "then": {"call": "r", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "r", "args": [{"@id": "var:N"}]}, {"call": "p", "args": [{"@id": "var:Z"}]}], "then": {"call": "s", "args": [{"@id": "var:N"}]}},',
    '  {"@type": "Query", "and": [{"call": "p", "args": [{"@id": "var:W"}]}, {"call": "s", "args": [{"@id": "var:N"}]}], "then": {"call": "and", "args": [{"call": "p", "args": [{"@id": "var:W"}]}, {"call": "s", "args": [{"@id": "var:N"}]}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'and(p(A), s(1))',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(s(1), clause(3), {N: 1, Z: B}, [r(1), p(B)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(s(C), [s(1)])',
    'called(s(A), [s(1)])',
  ]),
])

conformance('a call table keeps anonymous variables apart from named ones', [
  spec('LS-SPEC.9.4, LS-SPEC.10.3'),
  args('--to eyemind --proof --goal "p(X)" --goal "p(_)" program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "BackwardRule", "and": ["true"], "then": {"call": "p", "args": [{"@id": "var:_"}]}}',
    ']}',
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'p(A)',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'called(p(A), [p(_1)])',
    'called(p(_2), [p(_3)])',
  ]),
])
