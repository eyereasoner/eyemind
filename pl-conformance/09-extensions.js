// PL-SPEC Evaluation, Grammar rules, Library predicates, Negation and findall, bagof and setof.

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

conformance("PL: library list predicates", [
  spec("PL-SPEC.6.1"),
  args("program.pl"),
  file("program.pl", [
    "?- append(X, [c], [a, b, c]).",
    "?- length([a, b, c], N), reverse([a, b, c], R), nth1(2, [a, b, c], E), last([a, b, c], L).",
    "?- sum_list([1, 2, 3], S), max_list([3, 7, 2], M), numlist(1, 3, NL), subtract([1, 2, 3], [2], D).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "append([a, b], [c], [a, b, c]).",
    "",
    "% Answer 2",
    "answer(2, [",
    "    binding(\"N\", 3),",
    "    binding(\"R\", [c, b, a]),",
    "    binding(\"E\", b),",
    "    binding(\"L\", c)",
    "]).",
    "",
    "% Answer 3",
    "sum_list([1, 2, 3], 6).",
    "max_list([3, 7, 2], 7).",
    "numlist(1, 3, [1, 2, 3]).",
    "subtract([1, 2, 3], [2], [1, 3]).",
  ]),
])

conformance("PL: library sorting and atom predicates", [
  spec("PL-SPEC.6.1"),
  args("program.pl"),
  file("program.pl", [
    "?- msort([b, a, b], M), sort([b, a, b], S), keysort([b-1, a-2, b-0], K).",
    "?- sub_atom(hello, 1, 3, A, Sub), atom_number('42', N), char_code(C, 97), succ(P, 4).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "answer(1, [",
    "    binding(\"M\", [a, b, b]),",
    "    binding(\"S\", [a, b]),",
    "    binding(\"K\", ['-'(a, 2), '-'(b, 1), '-'(b, 0)])",
    "]).",
    "",
    "% Answer 2",
    "answer(2, [",
    "    binding(\"A\", 1),",
    "    binding(\"Sub\", ell),",
    "    binding(\"N\", 42),",
    "    binding(\"C\", a),",
    "    binding(\"P\", 3)",
    "]).",
  ]),
])

conformance("PL: a program's own definition replaces the library's", [
  spec("PL-SPEC.6.1"),
  args("program.pl"),
  file("program.pl", [
    "member(x, _).",
    "?- member(x, [a]).",
    "?- member(a, [a]).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "member(x, [a]).",
    "",
    "% Answer 2",
    "no_answer(2).",
  ]),
])

conformance("PL: forall holds when every solution meets the action", [
  spec("PL-SPEC.8"),
  args("program.pl"),
  file("program.pl", [
    "parent(tom, bob).",
    "parent(tom, liz).",
    "parent(bob, ann).",
    "male(bob).",
    "all_daughters(X) :- parent(X, _), forall(parent(X, C), \\+ male(C)).",
    "?- all_daughters(X).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "all_daughters(bob).",
  ]),
])

conformance("PL: findall, bagof and setof collect solutions", [
  spec("PL-SPEC.9.1"),
  args("program.pl"),
  file("program.pl", [
    "parent(tom, liz).",
    "parent(tom, bob).",
    "parent(bob, ann).",
    "?- findall(C, parent(tom, C), L).",
    "?- findall(C, parent(ann, C), L).",
    "?- bagof(C, P^parent(P, C), L).",
    "?- bagof(C, parent(ann, C), L).",
    "?- setof(P, C^parent(P, C), L).",
  ]),
  stderr("empty"),
  stdout([
    "% Answer 1",
    "answer(1, [",
    "    binding(\"L\", [bob, liz])",
    "]).",
    "",
    "% Answer 2",
    "answer(2, [",
    "    binding(\"L\", [])",
    "]).",
    "",
    "% Answer 3",
    "answer(3, [",
    "    binding(\"L\", [ann, bob, liz])",
    "]).",
    "",
    "% Answer 4",
    "no_answer(4).",
    "",
    "% Answer 5",
    "answer(5, [",
    "    binding(\"L\", [bob, tom])",
    "]).",
  ]),
])
