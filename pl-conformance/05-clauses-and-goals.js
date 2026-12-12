// PL-SPEC 5. Clauses and Goals. Clauses and goals, binding modes, evaluation and grammar rules.

// The chapter as a whole.
conformance("PL ISO: ISO 7.8: true, conjunction, and ground negation of single goals", [
  spec("PL-SPEC.5, PL-SPEC.8"),
  args("program.pl"),
  file("program.pl", [
    "% ISO 7.8: true, conjunction, and ground negation of single goals.",
    "present(a).",
    "?- true.",
    "?- true, true.",
    "?- (X = a, (Y = b, true)).",
    "?- \\+ present(b).",
    "?- \\+ present(a).",
    "?- \\+ (1 = 2).",
    "?- \\+ (1 = 1).",
    "?- X = a, \\+ (X = b).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "answer(1, []).",
    "",
    "% Answer 2",
    "answer(2, []).",
    "",
    "% Answer 3",
    "answer(3, [",
    "    binding(\"X\", a),",
    "    binding(\"Y\", b)",
    "]).",
    "",
    "% Answer 4",
    "answer(4, []).",
    "",
    "% Answer 5",
    "no_answer(5).",
    "",
    "% Answer 6",
    "answer(6, []).",
    "",
    "% Answer 7",
    "no_answer(7).",
    "",
    "% Answer 8",
    "answer(8, [",
    "    binding(\"X\", a)",
    "]).",
  ]),
])

conformance("PL: names without a built-in meaning are ordinary predicates", [
  spec("PL-SPEC.5"),
  args("program.pl"),
  file("program.pl", [
    "call(ada).",
    "fail.",
    "?- call(X).",
    "?- fail.",
    "?- atomic_list_concat([a, b], N).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "call(ada).",
    "",
    "% Answer 2",
    "fail.",
    "",
    "% Answer 3",
    "no_answer(3).",
  ]),
])

conformance("PL: a built-in predicate cannot be defined", [
  spec("PL-SPEC.5"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "is(1, 2).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

// 5.1 Binding modes.
conformance("PL: arithmetic waits for a later goal of its clause to bind its expression", [
  spec("PL-SPEC.5.1, PL-SPEC.5.2"),
  args("program.pl"),
  file("program.pl", ["price(tea, 3).", "total(T) :- T is P + 1, price(tea, P).", "?- total(T)."]),
  stderr("empty"),
  stdout(["% Answer 1", "total(4)."]),
])

conformance("PL: a comparison waits for later goals of its clause to bind both sides", [
  spec("PL-SPEC.5.1, PL-SPEC.5.2"),
  args("program.pl"),
  file("program.pl", ["val(1).", "val(2).", "bigger(X) :- X > Y, val(Y), val(X).", "?- bigger(X)."]),
  stderr("empty"),
  stdout(["% Answer 1", "bigger(2)."]),
])

conformance("PL: a negation waits for a later goal of its clause to bind its variable", [
  spec("PL-SPEC.5.1, PL-SPEC.5.2"),
  args("program.pl"),
  file("program.pl", ["person(ann).", "person(bob).", "married(ann).", "single(X) :- \\+ married(X), person(X).", "?- single(X)."]),
  stderr("empty"),
  stdout(["% Answer 1", "single(bob)."]),
])

conformance("PL: arithmetic whose expression no goal of its clause binds is an error", [
  spec("PL-SPEC.5.1, PL-SPEC.5.2"),
  args("program.pl"),
  exit(1),
  file("program.pl", ["next(X) :- X is Y + 1.", "?- next(X)."]),
  stderr("nonempty"),
])

conformance("PL: \\= fails while its variable is unbound", [
  spec("PL-SPEC.5.1, PL-SPEC.6"),
  args("program.pl"),
  file("program.pl", [
    "?- X \\= a.",
    "?- X = b, X \\= a.",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "no_answer(1).",
    "",
    "% Answer 2",
    "answer(2, [",
    "    binding(\"X\", b)",
    "]).",
  ]),
])

// 5.2 Evaluation.
conformance("PL ISO: ISO clauses: compare finite ground answer sets, without solution order", [
  spec("PL-SPEC.5.2"),
  args("program.pl"),
  file("program.pl", [
    "% ISO clauses: compare finite ground answer sets, without solution order.",
    "parent(ada,bea).",
    "parent(bea,cy).",
    "ancestor(X,Y) :- parent(X,Y).",
    "ancestor(X,Z) :- parent(X,Y), ancestor(Y,Z).",
    "append([],Tail,Tail).",
    "append([Head|Tail],Suffix,[Head|Result]) :- append(Tail,Suffix,Result).",
    "?- ancestor(ada,bea), ancestor(ada,cy), aggregate_all(count, ancestor(ada,_), 2).",
    "?- ancestor(cy,ada).",
    "?- append([a,b],[c],Result).",
    "?- append([],[a,b],[a,b]), append([a],[b],[a,b]), append([a,b],[],[a,b]), aggregate_all(count, append(_,_,[a,b]), 3).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "answer(1, []).",
    "",
    "% Answer 2",
    "no_answer(2).",
    "",
    "% Answer 3",
    "append([a, b], [c], [a, b, c]).",
    "",
    "% Answer 4",
    "answer(4, []).",
  ]),
])

conformance("PL: a table directive still lets a witness rule use known facts", [
  spec("PL-SPEC.5.2, PL-SPEC.10"),
  args("program.pl"),
  file("program.pl", [
    ":- table ticket/2.",
    "registered(ada).",
    "registered(bea).",
    "ticket(ada, t1).",
    "ticket(P, T) :- registered(P), fresh(T).",
    "?- ticket(ada, T).",
    "?- check(aggregate_all(count, ticket(bea, _), 1)).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "ticket(ada, t1).",
    "",
    "% Goal check 2",
    "check_result(2, true).",
  ]),
])

conformance("PL: facts and answers are sets", [
  spec("PL-SPEC.5.2"),
  args("program.pl"),
  file("program.pl", [
    "p(a).",
    "p(a).",
    "q(X) :- p(X).",
    "?- q(X).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "q(a).",
  ]),
])

conformance("PL: a recursive demand-driven call is answered once per call", [
  spec("PL-SPEC.5.2"),
  args("program.pl"),
  file("program.pl", [
    ":- table fib/2.",
    "fib(0, 0).",
    "fib(1, 1).",
    "fib(N, F) :- N > 1, A is N - 1, fib(A, X), B is N - 2, fib(B, Y), F is X + Y.",
    "?- fib(100, F).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "fib(100, 354224848179261915075).",
  ]),
])

conformance("PL: an answer that is not ground is an error", [
  spec("PL-SPEC.5.2"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "p(X, Y) :- q(X).",
    "q(1).",
    "?- p(1, Y).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("PL: a disjunction has the solutions of each branch", [
  spec("PL-SPEC.5.2"),
  args("program.pl"),
  file("program.pl", [
    "parent(tom, bob).",
    "parent(bob, ann).",
    "person(X) :- (parent(X, _) ; parent(_, X)).",
    "?- person(X).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "person(tom).",
    "person(bob).",
    "person(ann).",
  ]),
])

// 5.3 Grammar rules.
conformance("PL: a grammar rule reads a list from left to right", [
  spec("PL-SPEC.5.3"),
  args("program.pl"),
  file("program.pl", [
    "greeting --> [hello], name.",
    "name --> [world].",
    "name --> [prolog], { true }.",
    "?- phrase(greeting, [hello, prolog]).",
    "?- phrase(greeting, [hello, there]).",
    "?- phrase(name, [world, again], Rest).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "answer(1, []).",
    "",
    "% Answer 2",
    "no_answer(2).",
    "",
    "% Answer 3",
    "answer(3, [",
    "    binding(\"Rest\", [again])",
    "]).",
  ]),
])

conformance("PL: a string is not a grammar terminal", [
  spec("PL-SPEC.5.3"),
  args("program.pl"),
  exit(1),
  file("program.pl", [
    "word --> \"hi\".",
  ]),
  stderr("nonempty"),
  stdout([]),
])
