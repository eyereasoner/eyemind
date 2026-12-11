// PL-SPEC 13. Not Supported. Input that is not supported, and its errors.

conformance("PL rejects: cut", [
  spec("PL-SPEC.13"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p :- q, !.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: if-then-else inside a disjunction", [
  spec("PL-SPEC.13"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p :- ( q ; r -> s ).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: if-then-else", [
  spec("PL-SPEC.13"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p :- (q -> r).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: a variable as a goal", [
  spec("PL-SPEC.13"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p :- X.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: a curly term", [
  spec("PL-SPEC.13"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p({a}).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: an operator declaration", [
  spec("PL-SPEC.13"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    ":- op(700, xfx, ===).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: an improper list", [
  spec("PL-SPEC.13, PL-SPEC.4"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p([a | b]).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL rejects: a hexadecimal number", [
  spec("PL-SPEC.13"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p(0x1F).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: cut", [
  spec("PL-SPEC.13"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% The Prolog subset rejects cut.",
    "?- !.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: if-then-else", [
  spec("PL-SPEC.13"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% The Prolog subset rejects if-then-else, which commits to the first solution of its condition.",
    "?- (true -> true ; true).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: general term order", [
  spec("PL-SPEC.13"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% The subset's lexical comparisons require two atoms or two strings.",
    "?- 1 @< a.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: improper constructor", [
  spec("PL-SPEC.13"),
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
  spec("PL-SPEC.13"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% The subset requires a list tail to be a list or a variable.",
    "?- X = [a|b].",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: improper runtime", [
  spec("PL-SPEC.13"),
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
  spec("PL-SPEC.13"),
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
  spec("PL-SPEC.13"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Displayed answers must be ground.",
    "?- X = Y.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: non ground decision", [
  spec("PL-SPEC.13"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% The displayed binding for X would be unbound.",
    "?- f(X,a) \\= f(b,X).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL ISO rejects: non ground negation", [
  spec("PL-SPEC.13"),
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
  spec("PL-SPEC.13"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "% Only table declarations are supported, not op/3 directives.",
    ":- op(500,xfx,custom).",
  ]),
  stderr("nonempty"),
  stdout([]),
])
