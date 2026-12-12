# Prolog with checked proofs

*Updated 12 December 2026*

![Quill hands Mind a Prolog card that asks who is mortal. Mind sends Checker a JavaScript proof, and Checker stamps it checked.](../assets/guides/prolog/01-prolog.svg)

<p aria-hidden="true"><em>Quill hands Mind a Prolog card that asks who is mortal. Mind sends Checker a JavaScript proof, and Checker stamps it checked.</em></p>

In a `.pl` file, the facts `type(socrates, human).` and
`subclass_of(human, mortal).` and the rule
`type(S, B) :- type(S, A), subclass_of(A, B).` let Mind answer
`?- type(socrates, Class).` with `type(socrates, human).` and
`type(socrates, mortal).` Mind compiles the program to Logic Script and runs it,
then gives Checker a JavaScript proof to verify against the compiled
program. The answer itself is still Prolog: a document of facts, one
section per question.
[Run Socrates in the playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates-pl) ·
[Prolog reference](https://eyereasoner.github.io/eyemind/PL-SPEC)

```sh
eyemind socrates.pl                     # the answers, as a Prolog document
eyemind --prove-and-check socrates.pl   # and the proof, checked
```

## Historical background

Prolog was created around 1972 by Alain Colmerauer with Philippe Roussel,
at the Faculty of Sciences of Luminy in Marseille. It was based on Robert
Kowalski's procedural interpretation of Horn clauses: a rule can be read
as a statement and run as a procedure. The ISO standard of its core,
ISO/IEC 13211-1, followed in 1995. eyemind reads a pure subset of it, with
set semantics, and checks each answer's proof.
[Prolog, Wikipedia](https://en.wikipedia.org/wiki/Prolog)

## Requests and answers

A `.pl` file is a program in a pure subset of Prolog with set semantics:
facts and rules over structural terms and lists, exact arithmetic,
stratified negation, `aggregate_all/3`, `fresh/1` witnesses and `table`
directives, and requests that ask queries and check goals.

```prolog
human(socrates).
mortal(Person) :- human(Person).

?- mortal(Who).
?- check(mortal(socrates)).
```

```text
% Answer 1
mortal(socrates).

% Goal check 2
check_result(2, true).
```

Use `aggregate_all(list(T), Goal, List)` to collect a list in a `.pl` program.
It collects one item per distinct tuple of the goal's local variables, in
unspecified order. For example, given `score(ana, 5)` and `score(ben, 5)`,
`aggregate_all(list(Value), score(Person, Value), Values)` gives `[5, 5]`.
Another derivation of `score(ana, 5)` adds no item. In Logic Script,
`findall/3` and `findall_sorted/3` collect each search solution, including
repeated derivations. The former uses search order and the latter uses term
order. [Prolog aggregates](https://eyereasoner.github.io/eyemind/PL-SPEC#9-aggregates) · [Logic Script controls](https://eyereasoner.github.io/eyemind/LS-SPEC#42-controls)

A rule that binds its head from its body normally runs forward. Unit
clauses with variables, rules that need the caller's bindings, and ordinary
rules of predicates declared with `:- table name/arity.` run on demand.
Recursive demand-driven calls generally share answers via demand facts.
In a rule that runs on demand, arithmetic, a comparison or `\+` written
before the goal that binds its input waits for it: `total(T) :- T is P + 1,
price(tea, P).` answers `total(4)` for `price(tea, 3).`, where ISO Prolog
would raise an instantiation error
([PL-SPEC §5.1](https://eyereasoner.github.io/eyemind/PL-SPEC#51-binding-modes)).
Several `.pl` files form one program, and companion RDF inputs supply
`rdf(S, P, O, G)` facts.

```sh
eyemind examples/socrates-pl.pl
eyemind --program examples/socrates-pl.pl
eyemind --proof examples/socrates-pl.pl > proof.js
eyemind --check-proof proof.js examples/socrates-pl.pl
```

The default answers are Prolog. `--program` prints the compiled Logic Script,
and `--proof` and `--check-proof` use JavaScript documents. A checked proof
certifies the answers to the compiled rules.
[Prolog reference](https://eyereasoner.github.io/eyemind/PL-SPEC)

## Answers are sets

eyemind reads a pure subset of Prolog whose relations and answers are sets.
If two derivations reach the same answer, it appears once, and the order of
the clauses does not change what is true. Rules can take apart lists and
records, compute with exact integers, test what is absent from a completed
relation with `\+` or `forall/2`, and count, sum or collect the answers they
find with `aggregate_all/3`, `findall/3`, `bagof/3` or `setof/3`. A body can
branch with `;`, grammar rules read lists with `-->` and `phrase/2`, and a
library supplies `append/3`, `member/2`, `length/2`, `between/3`, `sort/2`
and other pure list and atom predicates to programs that do not define them.
Cut, if-then-else and `assert/1` stay out, because their answers depend on
the order of a search. Rules
whose variables are all bound by their bodies run forward; other rules run
backward on demand, and recursive ones run forward behind the demand that
asks for them. Logical English documents can include a `.pl` file as a
resource, so a sentence rule can call predicates already written in Prolog.
[A family tree](https://eyereasoner.github.io/eyemind/examples/deck/family-tree-pl) ·
[An expression grammar](https://eyereasoner.github.io/eyemind/examples/deck/expression-grammar-pl) ·
[Five queens](https://eyereasoner.github.io/eyemind/examples/deck/five-queens-pl) ·
[Anagram groups](https://eyereasoner.github.io/eyemind/examples/deck/anagram-groups-pl) ·
[Aggregates](https://eyereasoner.github.io/eyemind/PL-SPEC#9-aggregates) ·
[Library predicates](https://eyereasoner.github.io/eyemind/PL-SPEC#61-library-predicates) ·
[Compilation to LS](https://eyereasoner.github.io/eyemind/PL-SPEC#12-compilation-to-ls) ·
[Embedded Prolog in Logical English](https://eyereasoner.github.io/eyemind/LE-SPEC#8-embedded-prolog)

Follow the same ideas across grammars, recursive list rules and checks on
program transformations. [From words to checked answers](reading-logic-programs.md)

## Both ways across

![Mind pilots a boat with the goat aboard. On the far bank, Checker holds two route cards, one with the wolf first and the other with the cabbage first. Both plans take seven crossings.](../assets/guides/prolog/02-crossing.svg)

<p aria-hidden="true"><em>Mind pilots a boat with the goat aboard. On the far bank, Checker holds two route cards, one with the wolf first and the other with the cabbage first. Both plans take seven crossings.</em></p>

The Prolog examples range from Socrates to scheduling jobs on a mill and a
lathe. In the wolf, goat and cabbage puzzle, each step moves between safe
states. A negated membership test keeps a route from revisiting a state,
and an aggregate finds the minimum number of crossings. Both shortest
routes take seven. The goat crosses first in both, then the farmer comes
back alone and chooses whether to take the wolf or the cabbage next. The
checked proof supports the minimum and both routes.
[River crossing](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-pl) ·
[Job shop scheduling](https://eyereasoner.github.io/eyemind/examples/deck/job-shop-scheduling-pl)

## Reusing an answer

![Two Fibonacci calls both point to the same F(298) card. Mind says to compute it once, and Checker follows the recorded links.](../assets/guides/prolog/03-fibonacci.svg)

<p aria-hidden="true"><em>Two Fibonacci calls both point to the same F(298) card. Mind says to compute it once, and Checker follows the recorded links.</em></p>

Computing F(300) calls for F(299) and F(298), and F(299) also needs F(298).
The Fibonacci example declares `:- table fibonacci/2.`, so recursive calls
share the answers for each index and the recursion takes time linear in
the index. The proof records each table once, and Checker follows its links
rather than computing anything again. The example computes F(300) exactly
and checks Cassini's identity with its neighbours. Logic Script has the
same declaration as `tabled(Name, Arity)`, and Logical English has
`--tabling`.
[Fibonacci numbers](https://eyereasoner.github.io/eyemind/examples/deck/fibonacci-pl) ·
[Rules that recur in Logical English](logical-english.md#rules-that-recur)

## Conformance

The Prolog conformance suite holds cases from the Prolog reference and
queries from ISO/IEC 13211-1, and runs on every `npm test`. It also runs in
the browser, beside the Logic Script and Logical English suites.
[Run the Prolog suite in your browser](https://eyereasoner.github.io/eyemind/playground/conformance?suite=pl) ·
[Prolog examples](https://eyereasoner.github.io/eyemind/examples/)
