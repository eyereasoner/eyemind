// Errors that ISO/IEC 13211-1 and its corrigenda require, and input outside
// the subset: the run fails and writes no answers.

conformance("PL ISO rejects: arithmetic type", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Atoms cannot be coerced to numeric inputs.",
    "?- X is a + 1.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: arithmetic unbound", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Evaluation cannot solve an expression backward.",
    "?- X is Y + 1.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: atan2 origin", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO arithmetic error condition, including Corrigenda 1-3.",
    "?- X is atan2(0, 0).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: atom codes domain", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Negative character codes are outside the supported character set.",
    "?- atom_codes(Atom,[-1]).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: atom codes type", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Numeric values are not atoms.",
    "?- atom_codes(42,Codes).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: atom codes unbound", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% At least one conversion direction must supply an input.",
    "?- atom_codes(Atom,Codes).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: atom concat type", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Numeric values are not atoms.",
    "?- atom_concat(1,b,A).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: ceiling integer", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO arithmetic error condition, including Corrigenda 1-3.",
    "?- X is ceiling(3).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: chained real power", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "?- X is 2 ** 3 ** 2.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: division zero", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO arithmetic error condition; diagnostic follows eyepl's API.",
    "?- X is 1 / 0.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: float fractional part integer", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO arithmetic error condition, including Corrigenda 1-3.",
    "?- X is float_fractional_part(3).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: float integer part integer", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO arithmetic error condition, including Corrigenda 1-3.",
    "?- X is float_integer_part(3).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: float overflow", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Finite real arithmetic must reject an overflowing result.",
    "?- X is exp(1000).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: floor division zero", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Flooring division must reject a zero divisor too.",
    "?- X is 1 div 0.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: floor integer", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO arithmetic error condition, including Corrigenda 1-3.",
    "?- X is floor(3).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: integer type", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Integer-only operations reject even integral real values.",
    "?- X is 3.0 // 2.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: log domain", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% A real logarithm requires a positive input.",
    "?- X is log(0).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: mixed power priorities", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "?- X is 2 ** 3 ^ 2.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: modulo zero", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Flooring remainder must reject a zero divisor too.",
    "?- X is 1 mod 0.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: negative big integer power", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO arithmetic error condition, including Corrigenda 1-3.",
    "?- X is 9007199254740993 ^ (-2).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: negative fractional power", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO arithmetic error condition, including Corrigenda 1-3.",
    "?- X is (-2) ^ 0.5.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: negative integer power", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO arithmetic error condition, including Corrigenda 1-3.",
    "?- X is 2 ^ (-1).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: negative real power exponent", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO arithmetic error condition, including Corrigenda 1-3.",
    "?- X is (-2) ** 3.0.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: non evaluable", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Unsupported evaluable functors must name their indicator.",
    "?- X is unknown(1).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: power underflow", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO arithmetic error condition, including Corrigenda 1-3.",
    "?- X is 2.0 ^ (-2000).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: quotient zero", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Integer division must raise an error, not fail or produce an answer.",
    "?- X is 1 // 0.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: remainder zero", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Integer remainder must reject a zero divisor.",
    "?- X is 1 rem 0.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: round integer", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO arithmetic error condition, including Corrigenda 1-3.",
    "?- X is round(3).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: sqrt domain", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% A real square root requires a nonnegative input.",
    "?- X is sqrt(-1).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: truncate integer", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO arithmetic error condition, including Corrigenda 1-3.",
    "?- X is truncate(3).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: unclosed quote", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% A lexical error must not be treated as an empty relation.",
    "?- X = 'unfinished.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: univ empty", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% The parts list cannot be empty.",
    "?- Term =.. [].",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: univ functor", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Compound functors must be atoms.",
    "?- Term =.. [42,a].",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: univ unbound", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% =../2 requires a term or a parts list.",
    "?- Term =.. Parts.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: unparenthesized power plus", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "?- X is 2 ** +3.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: unparenthesized power prefix", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "?- X is 2 ** -pi.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: zero negative power", [
  spec("PL-SPEC.arithmetic"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO arithmetic error condition, including Corrigenda 1-3.",
    "?- X is 0 ^ (-1).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: cut", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Cut is outside eyepl's declarative execution model.",
    "?- !.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: disjunction", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Disjunction is outside eyepl's control syntax.",
    "?- (true; true).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: general term order", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% eyepl's lexical comparisons do not implement ISO general term order.",
    "?- 1 @< a.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: improper constructor", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% The canonical constructor has the same list-tail restriction.",
    "?- X = '.'(a,b).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: improper list", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% ISO permits improper lists; eyepl requires proper/partial lists.",
    "?- X = [a|b].",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: improper runtime", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Unification cannot turn a partial list into an improper list.",
    "?- Tail = b, List = [a|Tail].",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: negative cycle", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Closed-world negation requires a stratified dependency graph.",
    "p :- \\+ q.",
    "q :- p.",
    "?- p.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: non ground answer", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% eyepl requires displayed answers to be ground.",
    "?- X = Y.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: non ground decision", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Non-unifiability can succeed with free variables in ISO Prolog, but eyepl",
    "% cannot record this successful decision as ground built-in evidence.",
    "?- f(X,a) \\= f(b,X).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: non ground negation", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Negated relations require earlier bindings even if the relation is empty.",
    "?- \\+ missing(X).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: operator directive", [
  spec("PL-SPEC.not-supported"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Only table declarations are supported, not op/3 directives.",
    ":- op(500,xfx,custom).",
  ]),
  stderr("nonempty"),
  stdout([]),
])
