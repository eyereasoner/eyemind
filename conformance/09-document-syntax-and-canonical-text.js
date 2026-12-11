// LS-SPEC 9. Document Syntax and Canonical Text. Accepted document syntax, canonical text and variable scope in output, and documents that must never execute.

// The chapter as a whole.
conformance('canonical text reads back as the same term', [
  spec('LS-SPEC.9, LS-SPEC.9.1'),
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X))',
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
  file('program.js', [
    "fact(d(struct('undefined', 1)), d(struct('NaN', 1)), d(struct('Infinity', 1)))",
    'query(d(X))',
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
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X))',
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
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X))',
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
  args("program.js --goal 'same(1, 1)' --goal 'same(1, 2)' --goal 'any(1, 2)'"),
  file('program.js', [
    "facts_from('data.js')",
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
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "facts_from('data.js')",
  ]),
  file('data.js', [
    "__import__('os').system('echo executed > executed.txt')",
  ]),
  stdout([]),
])

conformance('a statement that is not an expression is rejected', [
  spec('LS-SPEC.9.1'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "facts_from('data.js')",
  ]),
  file('data.js', [
    'x = 1',
  ]),
  stdout([]),
])

conformance('a declaration is rejected', [
  spec('LS-SPEC.9.1'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "facts_from('data.js')",
  ]),
  file('data.js', [
    'const x = 1',
  ]),
  stdout([]),
])

conformance('two statements on one line need a semicolon', [
  spec('LS-SPEC.9.1'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "facts_from('data.js')",
  ]),
  file('data.js', [
    'd(1) d(2)',
  ]),
  stdout([]),
])

conformance('a syntax error is rejected', [
  spec('LS-SPEC.9.1'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "facts_from('data.js')",
  ]),
  file('data.js', [
    'd(1',
  ]),
  stdout([]),
])

conformance('goal text rejects a property access', [
  spec('LS-SPEC.9.1'),
  args('--goal os.path'),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a subscript', [
  spec('LS-SPEC.9.1'),
  args("--goal 'x[0]'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects an assignment', [
  spec('LS-SPEC.9.1'),
  args("--goal 'f(X = 1)'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a method call', [
  spec('LS-SPEC.9.1'),
  args('--goal \'os.system(\'"\'"\'true\'"\'"\')\''),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a call of a call', [
  spec('LS-SPEC.9.1'),
  args("--goal 'f()()'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a spread call argument', [
  spec('LS-SPEC.9.1'),
  args("--goal 'f(...X)'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a comma expression', [
  spec('LS-SPEC.9.1'),
  args("--goal '(1, 2)'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects an object spread', [
  spec('LS-SPEC.9.1'),
  args("--goal '{...X}'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects true', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(true)'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects undefined', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(undefined)'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a regular expression', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(/x/)'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a template literal', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(`${X}`)'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a hexadecimal number', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(0x10)'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects ===', [
  spec('LS-SPEC.9.1'),
  args("--goal 'X === Y'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects !==', [
  spec('LS-SPEC.9.1'),
  args("--goal 'X !== Y'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects in', [
  spec('LS-SPEC.9.1'),
  args("--goal 'X in Y'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects instanceof', [
  spec('LS-SPEC.9.1'),
  args("--goal 'X instanceof Y'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects !', [
  spec('LS-SPEC.9.1'),
  args("--goal '!X'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects &&', [
  spec('LS-SPEC.9.1'),
  args("--goal 'X && Y'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects ||', [
  spec('LS-SPEC.9.1'),
  args("--goal 'X || Y'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects an operator', [
  spec('LS-SPEC.9.1'),
  args("--goal 'X + Y'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a comparison', [
  spec('LS-SPEC.9.1'),
  args("--goal '1 < 2'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a spread item before the end of a list', [
  spec('LS-SPEC.9.1'),
  args("--goal '[...X, 1]'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a numeric separator', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(1_000)'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a conditional expression', [
  spec('LS-SPEC.9.1'),
  args("--goal 'X ? Y : Z'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects an arrow function', [
  spec('LS-SPEC.9.1'),
  args("--goal '() => 1'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects struct without a name', [
  spec('LS-SPEC.9.1'),
  args("--goal 'struct()'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects struct with a name that is not a string', [
  spec('LS-SPEC.9.1'),
  args("--goal 'struct(1, 2)'"),
  exit(1),
  stderr('nonempty'),
  stdin([]),
  stdout([]),
])

conformance('documents reject a null character in a string literal', [
  spec('LS-SPEC.9.1'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "facts_from({text: 'p(\\'a\\u0000b\\')'})",
  ]),
  stdout([]),
])

conformance('documents reject a nonbreaking space outside a literal', [
  spec('LS-SPEC.9.1'),
  exit(1),
  stderr('nonempty'),
  file('program.js', [
    "facts_from({text: 'p(1) '})",
  ]),
  stdout([]),
])

conformance("document syntax rejects 'p\\n(1)'", [
  spec("LS-SPEC.9.1, LS-SPEC.14"),
  args("--goal 'p\n(1)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("document syntax rejects '-\\n1'", [
  spec("LS-SPEC.9.1, LS-SPEC.14"),
  args("--goal '-\n1'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("document syntax rejects '007'", [
  spec("LS-SPEC.9.1, LS-SPEC.14"),
  args("--goal 007"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("document syntax rejects '0x10'", [
  spec("LS-SPEC.9.1, LS-SPEC.14"),
  args("--goal 0x10"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("document syntax rejects '1_000'", [
  spec("LS-SPEC.9.1, LS-SPEC.14"),
  args("--goal 1_000"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("document syntax rejects \"'\\\\a'\"", [
  spec("LS-SPEC.9.1, LS-SPEC.14"),
  args("--goal ''\"'\"'\\a'\"'\"''"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("document syntax rejects \"'\\\\01'\"", [
  spec("LS-SPEC.9.1, LS-SPEC.14"),
  args("--goal ''\"'\"'\\01'\"'\"''"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("document syntax rejects \"'\\\\u{110000}'\"", [
  spec("LS-SPEC.9.1, LS-SPEC.14"),
  args("--goal ''\"'\"'\\u{110000}'\"'\"''"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("document syntax rejects \"'\\\\x4'\"", [
  spec("LS-SPEC.9.1, LS-SPEC.14"),
  args("--goal ''\"'\"'\\x4'\"'\"''"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("document syntax rejects 'f(...X)'", [
  spec("LS-SPEC.9.1, LS-SPEC.14"),
  args("--goal 'f(...X)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("document syntax rejects '{...X}'", [
  spec("LS-SPEC.9.1, LS-SPEC.14"),
  args("--goal '{...X}'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("document syntax rejects 'f(X = 1)'", [
  spec("LS-SPEC.9.1, LS-SPEC.14"),
  args("--goal 'f(X = 1)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("document syntax rejects 'f()()'", [
  spec("LS-SPEC.9.1, LS-SPEC.14"),
  args("--goal 'f()()'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([
  ]),
  stdout([
  ]),
])

conformance("comments trailing commas and layout are accepted in documents", [
  spec("LS-SPEC.9.1"),
  args("--goal 'unify(X, /* comment */ [1,\n2,])'"),
  stderr('empty'),
  stdin([
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "unify([1, 2], [1, 2])",
  ]),
])

conformance("reserved object keys denote atoms rather than evaluated names", [
  spec("LS-SPEC.9.1"),
  args("--goal 'unify(X, {class: 1, true: 2})'"),
  stderr('empty'),
  stdin([
  ]),
  stdout([
    "// Answers: each instance of a goal that holds.",
    "unify([struct('=', 'class', 1), struct('=', 'true', 2)], [struct('=', 'class', 1), struct('=', 'true', 2)])",
  ]),
])

conformance('every string escape reads as the character it denotes', [
  spec('LS-SPEC.9.1'),
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X))',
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
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X, Y))',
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
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X))',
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
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X, Y))',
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
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X))',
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
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X))',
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
  args("--goal 'unify(X, - 1)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(-1, -1)',
  ]),
])

conformance('an object reads with string keys, variable values and a trailing comma', [
  spec('LS-SPEC.9.1'),
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X))',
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
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X))',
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
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X))',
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
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X))',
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
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X))',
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
  file('program.js', [
    "facts_from({text: 'd(1)\\nd(2)'})",
    'query(d(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd(1)',
    'd(2)',
  ]),
])

conformance('names of JavaScript functions and globals read as compounds and variables, never run', [
  spec('LS-SPEC.9.1, LS-SPEC.14'),
  file('program.js', [
    "facts_from('data.js')",
    'query(d(X))',
    'query(g(X, Y))',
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
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "facts_from({text: 'd(\\'a\\nb\\')'})",
  ]),
  stdout([]),
])

conformance('documents reject a backslash line continuation in a string', [
  spec('LS-SPEC.9.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "facts_from({text: 'd(\\'a\\\\\\nb\\')'})",
  ]),
  stdout([]),
])

conformance('documents reject an unterminated string', [
  spec('LS-SPEC.9.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    "facts_from('data.js')",
  ]),
  file('data.js', [
    "d('abc)",
  ]),
  stdout([]),
])

conformance('goal text rejects a \\u{} escape without digits', [
  spec('LS-SPEC.9.1'),
  args("--goal \"unify(X, '\\u{}')\""),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a \\u{...} escape with seven digits', [
  spec('LS-SPEC.9.1'),
  args("--goal \"unify(X, '\\u{0000041}')\""),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a \\u escape with fewer than four digits', [
  spec('LS-SPEC.9.1'),
  args("--goal \"unify(X, '\\u41')\""),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a legacy octal escape', [
  spec('LS-SPEC.9.1'),
  args("--goal \"unify(X, '\\1')\""),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects null', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(null)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects this', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(this)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a reserved word as a call name', [
  spec('LS-SPEC.9.1'),
  args("--goal 'class(1)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects undefined as a call name', [
  spec('LS-SPEC.9.1'),
  args("--goal 'undefined(1)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects new', [
  spec('LS-SPEC.9.1'),
  args("--goal 'new p(1)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects typeof', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(typeof X)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a BigInt suffix on a float', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(1.5n)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a BigInt with a leading zero', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(01n)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects 00', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(00)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects an exponent without digits', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(1e)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a unary plus', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(+1)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a double minus', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(--1)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a minus on a parenthesized number', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(-(1))'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a minus on a variable', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(-X)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a minus on a string', [
  spec('LS-SPEC.9.1'),
  args("--goal \"p(-'a')\""),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a numeric object key', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p({1: 2})'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a computed object key', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p({[X]: 1})'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a shorthand object property', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p({X})'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a call of a string', [
  spec('LS-SPEC.9.1'),
  args("--goal \"'p'(1)\""),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a call of a parenthesized name', [
  spec('LS-SPEC.9.1'),
  args("--goal '(p)(1)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects an empty call argument', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(1,,2)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a hole in an array', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p([1,,2])'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects two spreads in an array', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p([...X, ...Y])'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a non-ASCII name', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p(café)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('goal text rejects a name with a dollar sign', [
  spec('LS-SPEC.9.1'),
  args("--goal 'p($x)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('a float with a leading zero is rejected', [
  spec('LS-SPEC.9.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'facts_from(\'data.js\')',
    'query(d(X))',
  ]),
  file('data.js', [
    'd(00.5)',
  ]),
  stdout([
  ]),
])

conformance('a float with a leading zero before its exponent is rejected', [
  spec('LS-SPEC.9.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'facts_from(\'data.js\')',
    'query(d(X))',
  ]),
  file('data.js', [
    'd(05e1)',
  ]),
  stdout([
  ]),
])

conformance('zero before a point or exponent reads as a float', [
  spec('LS-SPEC.9.1'),
  file('program.js', [
    'facts_from(\'data.js\')',
    'query(d(X))',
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
  file('program.js', [
    'facts_from(\'data.js\')',
    'query(d(X))',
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
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'facts_from(\'data.js\')',
    'query(d(X))',
  ]),
  file('data.js', [
    'd(1e400)',
  ]),
  stdout([
  ]),
])

conformance('a raw carriage return in a string is rejected', [
  spec('LS-SPEC.9.1'),
  exit(1),
  stderr(prefix('eyemind:')),
  file('program.js', [
    'facts_from(\'data.js\')',
    'query(d(X))',
  ]),
  file('data.js', [
    'd(\'a\rb\')',
  ]),
  stdout([
  ]),
])

conformance('U+2028 and U+2029 are allowed in a string as themselves', [
  spec('LS-SPEC.9.1, LS-SPEC.9.2'),
  file('program.js', [
    'facts_from(\'data.js\')',
    'query(d(X))',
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
  file('program.js', [
    'facts_from(\'data.js\')',
    'query(d(X, Y))',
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
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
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
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
  ]),
  file('proof.js', [
    'globalThis.checked = 1',
    'q(1)',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])

conformance("a goal that does not read is an error", [
  spec("LS-SPEC.9.1, README.command-line"),
  args("program.js --goal 'p(X'"),
  exit(1),
  stderr(prefix('eyemind:')),
  file("program.js", [
    "fact(p(1))",
  ]),
  stdout([
]),
])

conformance("a goal with an assignment is rejected rather than run", [
  spec("LS-SPEC.9.1, README.command-line, LS-SPEC.14"),
  args("program.js --goal 'X = 1'"),
  exit(1),
  stderr(prefix('eyemind:')),
  file("program.js", [
    "fact(p(1))",
  ]),
  stdout([
]),
])

// 9.2 Canonical atoms, numbers, variables and lists.
conformance('atoms are written as single-quoted strings', [
  spec('LS-SPEC.9.2'),
  file('program.js', [
    'fact(d(\'plain\'), d(\'it\\\'s\'), d(\'say "hi"\'), d(\'both \\\' and "\'), d(\'tab\\there\'), d(\'new\\nline\'))',
    "fact(d('back\\\\slash'), d('café'), d('😀'), d('bell\\u0007'), d('zero​width'), d(''))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d([]), d('[]'), d(struct('[]')))",
    'query(d(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd([])',
  ]),
])

conformance('integers are written in decimal', [
  spec('LS-SPEC.9.2'),
  file('program.js', [
    'fact(d(0), d(-7), d(10n ** 40n))',
    'query(d(X))',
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
  file('program.js', [
    'fact(',
    '  d(0.1),',
    '  d(float(2)),',
    '  d(-0.5),',
    '  d(float(1e+22)),',
    '  d(1e-05),',
    '  d(float(1e+17)),',
    '  d(float(123456789)),',
    '  d(float(1.7976931348623157e+308)),',
    '  d(float(-0)),',
    ')',
    'query(d(X))',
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
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(X, Y, Z))',
    'query(p(A, B, C))',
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
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(X))',
    'query(p(A))',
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
  args("--goal '[unify(X, 1), unify(X, Y)]'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'and(unify(1, 1), unify(1, 1))',
  ]),
])

conformance('an identifier starting with VAR_ that encodes no name is rejected', [
  spec('LS-SPEC.9.2, LS-SPEC.9.1'),
  args("--goal 'unify(VAR_a_b, 1)'"),
  exit(1),
  stderr(prefix('eyemind:')),
  stdin([]),
  stdout([]),
])

conformance('lists and open lists', [
  spec('LS-SPEC.9.2'),
  args('--goal \'unify(L, [1, [2, 3], []])\' --goal \'unify(M, [1, ...T])\' --goal \'unify(N, [1, ...\'"\'"\'b\'"\'"\'])\''),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify([1, [2, 3], []], [1, [2, 3], []])',
    'unify([1, ...A], [1, ...A])',
    "unify([1, ...'b'], [1, ...'b'])",
  ]),
])

conformance('a minus sign on a number is a negative number, and neg a compound', [
  spec('LS-SPEC.9.2, LS-SPEC.9.3'),
  file('program.js', [
    'fact(d(neg(1)), d(-1), d(neg(-1)), d(sub(1, -1)), d(-2.5))',
    'query(d(X))',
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

conformance("an open list's tail may be any term", [
  spec('LS-SPEC.9.2'),
  file('program.js', [
    "fact(d([1, ...lt(1, 2)]), d([1, ...or('a', 'b')]), d([1, ...[2, 3]]))",
    'query(d(X))',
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
  args("--goal 'is(A, float(10000000000000000))' --goal 'is(B, float(1000000000000000))' --goal 'is(C, div(1, 10000))' --goal 'is(D, div(1, 100000))'"),
  stdin([]),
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
  file('program.js', [
    "fact(d('a\\rb'), d('a\\bb'), d('a\\fb'), d('a\\vb'), d('\\r\\n'))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d('\\x01'), d('\\x1B'), d('\\x1f'), d('a\\0b'), d('\\x0e'))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d('\\x7f'), d('\\x80'), d('\\x85'), d('\\x9F'))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d(' '), d('~'), d('\\xa0'), d('\\xa1'), d('\\xff'))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d('a\\u2028b'), d('\\u2029'), d('\\u2027'), d('\\u202a'))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d('\\uD800'), d('\\uDBFF'), d('\\uDC00'), d('x\\uDFFFy'))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d('\\uD834\\uDD1E'), d('\\uDC00\\uD800'), d('\\u{10FFFF}'))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d('e\\u0301'), d('\\uFEFF'), d('日本語'), d('Ωμέγα'), d('\\u200d'))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d('a\\\\nb'), d('\\\\\\''), d('\\\\u0041'), d('\\\\'))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d('42'), d('-1'), d('2.0'), d('X'), d('_'), d('f(1)'), d('true'))",
    "fact(d('[1]'), d('[ ]'), d('{}'), d('...'), d('struct'))",
    'query(d(X))',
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
  file('program.js', [
    'fact(p)',
    "implies(p, 'odd name')",
    "implies(p, 'it\\'s')",
    'implies(p, plain)',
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
  file('program.js', [
    'fact(d(9007199254740993n), d(-(2n ** 64n)), d(10n ** 30n + 1n), d(-9007199254740993n))',
    'query(d(X))',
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
  file('program.js', [
    'fact(d(float(1234567890123456)), d(float(9007199254740992)), d(float(-5e15)))',
    'fact(d(0.00012345), d(-0.0001), d(0.0009999))',
    'query(d(X))',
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
  file('program.js', [
    'fact(d(float(12345678901234568)), d(float(-1e16)), d(0.000099), d(-1.5e-5), d(1e-7))',
    'query(d(X))',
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
  file('program.js', [
    'fact(d(float(1e100)), d(-1e-100), d(float(5e-324)), d(2.2250738585072014e-308))',
    'fact(d(float(-1.7976931348623157e308)), d(float(1.5e300)))',
    'query(d(X))',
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
  file('program.js', [
    'fact(d(float(0.1 + 0.2)), d(float(1 / 3)), d(float(2 / 3)), d(100.5), d(float(1.50)), d(float(100)))',
    'query(d(X))',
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
  file('program.js', [
    'fact(d([[]]), d([[], []]), d([[[]]]), d([[1], [[2]], []]))',
    'query(d(X))',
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
  file('program.js', [
    'fact(d([[1, ...T], ...U]))',
    'query(d(X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'd([[1, ...A], ...B])',
  ]),
])

conformance('a variable name with other characters is encoded with their hexadecimal code points', [
  spec('LS-SPEC.9.2, LS-SPEC.9.1, LS-SPEC.12'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(X, Y))',
    'query(p(A, B))',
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
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(X, Y))',
    'query(p(A, B))',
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
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(W, X, Y, Z))',
    'query(p(A, B, C, D))',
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
  file('program.js', [
    "fact(d(struct('it\\'s', 1)), d(struct('a\\nb', 1)), d(struct('\\\\', 1)), d(struct('\\x01', 1)))",
    'query(d(X))',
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
  args("--proof --goal 't(X, Y, Z)' program.js"),
  file('program.js', [
    "fact(t('a\\'b', float(0.5), struct('class', 1)))",
  ]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    "t('a\\'b', 0.5, struct('class', 1))",
  ]),
])

conformance('a variable whose name contains # fails the check', [
  spec('LS-SPEC.9.2, LS-SPEC.9.4, LS-SPEC.11'),
  args('--check-proof proof.js program.js'),
  exit(2),
  file('program.js', [
    'fact(p(X, Y))',
    'query(p(A, B))',
  ]),
  file('proof.js', [
    'p(VAR_A_23_1, VAR_A_23_2)',
  ]),
])

conformance('a variable with an encoded name of other characters is an ordinary variable', [
  spec('LS-SPEC.9.2, LS-SPEC.11, LS-SPEC.11.5'),
  args('--check-proof proof.js program.js'),
  file('program.js', [
    'fact(p(X, Y))',
    'query(p(A, B))',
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
  file('program.js', [
    "fact(d(struct('Upper', 1)), d(struct('café', 'x')), d(struct('_hidden', 2)))",
    'query(d(X))',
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
  file('program.js', [
    'fact(',
    "  d(struct('hello world', 1)),",
    "  d(struct('from', 1)),",
    "  d(struct('struct', 1)),",
    "  d(struct('=', 1, 2)),",
    ')',
    "fact(d(struct('+', 1, 2, 3)), d(struct('.', 1)), d(struct('9lives', 0)))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d(neg('x')), d(pos(1)), d(not('g')), d(neg(neg('x'))), d(neg(add(1, 2))))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d(and('a', 'b', 'c')), d(and('a', and('b', 'c'))), d(['a', 'b']))",
    "fact(d(or('a', and('b', 'c'))), d(and(or('a', 'b'), 'c')), d(or('a', 'b', 'c')))",
    "fact(d(not(and('a', 'b'))), d(and(not('a'), 'b')), d(struct('and', 'a', 'b', 'c')))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d(struct('class', 1)), d(struct('if', 1)), d(struct('true', 1)), d(struct('null', 1)))",
    "fact(d(struct('this', 1)), d(struct('let', 1)), d(struct('await', 1)), d(struct('enum', 1)))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d(struct('eval', 1)), d(struct('constructor', 1)), d(struct('__proto__', 1)), d(struct('Object', 1)))",
    "fact(d(struct('Struct', 1)), d(struct('VAR_x', 1)), d(struct('_', 1)), d(struct('p2', 1)))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d(struct('$x', 1)), d(struct('a-b', 1)), d(struct('', 1)), d(struct('1', 1)), d(struct('[]', 1)))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d(struct('and', 'a')), d(struct('or', 'a')), d(struct('not', 'a', 'b')))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d(and('a', 'b', 'c', 'd')), d(struct('and', struct('and', 'a', 'b', 'c'), 'd')))",
    "fact(d(and(and('a', 'b'), and('c', 'd'))), d(struct('and', 'a', struct('and', 'b', 'c', 'd'))))",
    'query(d(X))',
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
  file('program.js', [
    "fact(d(and(or('a', 'b', 'c'), 'd')), d(or(and('a', 'b', 'c'), 'd')))",
    "fact(d(and(and(or('a', 'b'), 'c'), 'd')), d(or(or('a', 'b'), and('c', 'd'))))",
    'query(d(X))',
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
  args("--goal 'unify(f(Y, X, Y), Z)' --goal 'unify(g(P), Q)'"),
  stdin([]),
  stdout([
    '// Answers: each instance of a goal that holds.',
    'unify(f(A, B, A), f(A, B, A))',
    'unify(g(C), g(C))',
  ]),
])

conformance('the variable after Z is A1, then B1', [
  spec('LS-SPEC.9.4'),
  file('program.js', [
    'fact(p(V1, V2, V3, V4, V5, V6, V7, V8, V9, V10, V11, V12, V13, V14, V15, V16, V17, V18, V19, V20, V21, V22, V23, V24, V25, V26, V27, V28))',
    'query(p(W1, W2, W3, W4, W5, W6, W7, W8, W9, W10, W11, W12, W13, W14, W15, W16, W17, W18, W19, W20, W21, W22, W23, W24, W25, W26, W27, W28))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z, A1, B1)',
  ]),
])

conformance('variables of different query answers have different names', [
  spec('LS-SPEC.9.4'),
  file('program.js', [
    'fact(p(X), q(X, Y))',
    'query(p(X))',
    'query(q(X, X))',
  ]),
  stdout([
    '// Answers: each instance of a query() that holds.',
    'p(A)',
    'q(B, B)',
  ]),
])

conformance('bindings keep the program names while their values are renamed', [
  spec('LS-SPEC.9.4, LS-SPEC.10.2'),
  args('--proof program.js'),
  file('program.js', [
    'fact(r(1))',
    'fact(p(X, Y))',
    'implies([r(N), p(B, A)], q(N))',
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
  args('--proof program.js'),
  file('program.js', [
    'fact(p(X))',
    'fact(r(1))',
    'implies([r(N), p(Z)], s(N))',
    'query(p(W), s(N))',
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
  args("--proof --goal 'p(X)' --goal 'p(_)' program.js"),
  file('program.js', [
    "implied_by(p(_), 'true')",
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
